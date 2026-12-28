(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "loops-n-leaps-invariant") {
     checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);			//	limit to first actions
}


//	returns the number of pieces (of (optional) player or board.player) that can be 'seen' from pos
var countFriendsInSight = function( design, board, pos, player) {
	if (_.isUndefined( board.friendsInSight)) {
		board.friendsInSight = [];
		_.each( design.allPlayers(), function( plr) { board.friendsInSight[ plr] = []; });
	} 
	if (_.isUndefined( player)) player = board.player;
	if (_.isUndefined( board.friendsInSight[ player][ pos])) {
		board.friendsInSight[ player][ pos] = 0;
		_.each( getSightLineDirs( design, pos), function( dir) {
			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
				var npce = board.getPiece( npos);
				if (npce !== null) {
					if (npce.player == player) board.friendsInSight[ player][ pos]++;
					break;
				}
			}
		});
	}
	return board.friendsInSight[ player][ pos];
}

//	returns the list of sight line directions of given pos
//	or undefined if pos isn't a play position
var getSightLineDirs = function( design, pos) {
	if (_.isUndefined( design.allSightLineDirs)) {
		design.allSightLineDirs = [];
		pilPoss = getPillarPositions( design);
		_.each( getPlayPositions( design), function( bp) {
			design.allSightLineDirs[ bp] = [];
			_.each( design.allDirections(), function( dir) {
				for (var npos = design.navigate( 1, bp, dir) ; npos !== null ; npos = null) {		//	any player will do; only direct neighbours
					if (!_.contains( pilPoss, npos))	design.allSightLineDirs[ bp].push( dir);
				}
			});
		});
	}

	return design.allSightLineDirs[ pos];
}

//	returns the number of adjacent play cells (= sight lines) of given pos
//	or undefined if pos isn't a play position
var countSightLines = function( design, pos) {
	if (_.isUndefined( design.allSightLineCount)) {
		design.allSightLineCount = [];
		_.each( getPlayPositions( design), function( bp) {
			design.allSightLineCount[ bp] = getSightLineDirs( design, bp).length;
		});
	}

	return design.allSightLineCount[ pos];
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.mode == 1) {		//	played move is of swap-type = drop on enemy man
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display might be off, so use this ugly brute force method to clear up.)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();
	
	var man = design.getPieceType("Man");
	var leaper = design.getPieceType("Leaper");

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
		
			case 0:		//	drop-type (drops)
				var target = move.actions[0][1][0];
				//	man drop: only if it's not a leaper drop
				//	leaper drop: only if friendly pieces are 'seen' along the _majority_ of its cardinal sight lines
				if (countFriendsInSight( design, board, target) > (countSightLines( design, target) / 2)) {
					//	leaper drop
					if (move.actions[0][2][0].type != leaper)	move.failed = true;
				}
				else {	//	man drop
					if (move.actions[0][2][0].type != man)	move.failed = true;
				}
				break;
				
			case 1:		//	swap-type (drop on enemy man)
				break;
				
			case 2:		//	leap-type
				var manPce = Dagaz.Model.createPiece( man, board.player);
				//	leave a Man behind
				move.dropPiece( move.actions[0][0][0], manPce);
				//	custodian capture? direct capture allowed?
				var target = move.actions[0][1][0];
				if (board.getPiece( target) === null) {		//	target is empty - possible custodian capture
					_.each( getSightLineDirs( design, target), function( dir) {
						_.each( getEnclosedPoss( design, board, target, dir), function( pos) {
							move.movePiece( pos, pos, manPce);
						});
					});
				}
				else {		//	is the target's occupant safe from direct capture?
					if (_.some( getEnclosingGroups( design, board, opponent( board.player)), function( enclGrp) {
								return _.contains( enclGrp, target);
						})) {
//	old/incorrect rule:
//	If a player completes a loop, then all friendly men connected to it are safe from direct capture, ...
//						move.failed = true;		//	yes
						
//	new/intended rule:
//	If a player completes a loop, then all pieces that are part of it are safe from direct capture, ... A piece is part of a loop if its removal breaks the loop.
						var oppon = opponent( board.player);
						if (getScores( design, board)[ oppon] != getScores( design, board.apply( move))[ oppon]) {		//	opponent's looped pillars count has changed, so a loop has been broken
							move.failed = true;		//	yes
						}
					}
				}
				break;
		}
		
	});

	CheckInvariants( board);
}


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	if (_.isUndefined( board.allScores)) {
		var scores = [];
	
		_.each( design.allPlayers(), function( plr) {
			scores[ plr] = _.intersection( _.flatten( getContainedAreas( design, board, plr)), getPillarPositions( design)).length;
		});
	
		board.allScores = scores;
	}
	return board.allScores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];
	
	if (document.getElementById( "targetSelect") != null) {
		if (scores[ 1] > 2 || scores[ 2] > 2) {
			targetSelect.disabled = true;		//	immutable after more than 3 pillars are looped
		}
	}
}


var getZonePositions = function( design, zname) {
	return Array.from( design.zonePositions( design.getZone( zname), 1));	//	same for any player
}

//var borderPoss;
var getBorderPositions = function( design) {
	if (_.isUndefined( design.borderPoss)) {
		design.borderPoss = getZonePositions( design, "outer-ring-zone");
	}
	return design.borderPoss;
}

//var pillarPoss;
var getPillarPositions = function( design) {
	if (_.isUndefined( design.pillarPoss)) {
		design.pillarPoss = getZonePositions( design, "pillar-zone");
	}
	return design.pillarPoss;
}

//var playPoss;
var getPlayPositions = function( design) {
	if (_.isUndefined( design.playPoss)) {
		design.playPoss = getZonePositions( design, "play-zone");
	}
	return design.playPoss;
}

//	override
Dagaz.Model.getAllBoardPositions = function( design) {
	if (_.isUndefined( design.allBoardPoss)) {
		design.allBoardPoss = _.union( getPlayPositions( design), getPillarPositions( design));
	}
	return design.allBoardPoss;
}

//	starting from the outer ring, returns the group of (connected) positions without a piece of given player
//	note that pillar positions count too!
//	note that all positions on the outer ring are considered to be connected
//
//	at the same time determine which group of player's pieces are next to the negative group
var getNegativePositions = function( design, board, player) {
	if (_.isUndefined( board.allNegativePositions)) {
		board.allNegativePositions = [];
		board.allBorderingNegativePositions = [];
	}
	if (_.isUndefined( board.allNegativePositions[ player])) {
		var neggroup = [];
		var borderingGroup = [];
		//	negative group grows from the outer ring
		_.each( getBorderPositions( design), function( pos) {
			if (_.indexOf( neggroup, pos) >= 0) return;		//	ignore positions already in neggroup
			var pce = board.getPiece( pos);
			if (pce && pce.player == player) {
				borderingGroup.push( pos);		//	catch bordering positions with a piece of player
				return;
			}
			neggroup.push( pos);
			
			for (var i = 0; i < neggroup.length; i++) {
				_.each( design.allDirections(), function(dir) {
					var p = design.navigate( player, neggroup[i], dir);
					if (p === null || _.indexOf( neggroup, p) >= 0) return;	//	ignore already visited
					pce = board.getPiece( p);
					if (pce && pce.player == player) {
						borderingGroup.push( p);		//	catch bordering positions with a piece of player
						return;
					}
					neggroup.push( p);
				});
			}
		});
		board.allNegativePositions[ player] = neggroup;
		board.allBorderingNegativePositions[ player] = _.uniq( borderingGroup);
	}

	return board.allNegativePositions[ player];
}

var getBorderingNegativePositions = function( design, board, player) {
	getNegativePositions( design, board, player);
	return board.allBorderingNegativePositions[ player];
}

//	now determine and return the contained areas - a list[ by areaIdx] of groups (every one signifies a loop) for player
//	again note that pillar positions count too!
var getContainedAreas = function( design, board, player) {
	if (_.isUndefined( board.allContainedAreas)) {
		board.allContainedAreas = [];
	}
	if (_.isUndefined( board.allContainedAreas[ player])) {
		var negPoss = getNegativePositions( design, board, player);
		var borderingPoss = getBorderingNegativePositions( design, board, player);
		var done = negPoss.concat( borderingPoss);		//	all of these can't be contained
		var groups = [];

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			if (_.contains( done, pos)) return;
			var group = [ pos];
			for (var i = 0; i < group.length; i++) {
				_.each( design.allDirections(), function(dir) {
					var p = design.navigate( player, group[i], dir);
					if (p === null || _.contains( group, p)) return;
					if (_.contains( borderingPoss, p)) return;	//	can only bump into the bordering positions
					group.push( p); 
					done.push( p);
				});
			}
			groups.push( group);
		});
		board.allContainedAreas[ player] = groups;
	}
	return board.allContainedAreas[ player];
}

//	returns the list of positions that holds enclosed (enemy) pieces in the given dir
//	(it is assumed that) the given pos is the target of the current player's move
//	if nothing is enclosed, returns an empty list
var getEnclosedPoss = function( design, board, pos, dir) {
	var enclosed = [];
	while (pos !== null) {
		pos = design.navigate( board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece( pos);
			if (piece === null) break;
			if (piece.player == board.player) return enclosed;
			enclosed.push( pos);
		}
	}
	return [];
}

//	return the list of full groups that encloses a contained area - a list[ by areaIdx] of groups (one for each loop) for player
//	note that the same group can occur multiple times for several contained areas
var getEnclosingGroups = function( design, board, player) {
	if (_.isUndefined( board.allEnclosingGroups)) {
		board.allEnclosingGroups = [];
	}
	if (_.isUndefined( board.allEnclosingGroups[ player])) {
		board.allEnclosingGroups[ player] = [];
		
		var borderingPoss = getBorderingNegativePositions( design, board, player);
		_.each( getContainedAreas( design, board, player), function( area) {
			var bordAr;			//	will hold a pos bordering a negative pos, that is part of the group that encloses area
			if (_.some( area, function( pos) {		//	note the area contains pillars that have no sight lines set!
					return _.some( design.allDirections(), function( dir) {	//	so take all directions
								for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
									if (_.contains( borderingPoss, npos)) {
										bordAr = npos;
										return true;
									}
								}
								return false;	//	defensive - the first dir tried will find a bordering pos for the first pos
							});
				})) {
				//	the one bordAr will generate the full enclosing group
				var group = [ bordAr];
				for (var i = 0; i < group.length; i++) {
					_.each( getSightLineDirs( design, group[i]), function( dir) {
						var p = design.navigate( player, group[i], dir);
						if (p === null || _.contains( group, p)) return;
						var pce = board.getPiece( p);
						if (pce === null || pce.player != player) return;
						group.push( p); 
					});
				}
				board.allEnclosingGroups[ player].push( group);			//	each area will result in exactly 1 enclosing group
			}
		});
	}
	return board.allEnclosingGroups[ player];
}


var loopedPillarsToWin = 3;		//	default

var getTargetToWin = function() {
	if (document.getElementById( "targetSelect") != null) {
		loopedPillarsToWin = +targetSelect.value;
	} 
	return loopedPillarsToWin;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var scores = getScores( design, board);
	var target = getTargetToWin();
	var winner = _.find( design.allPlayers(), function( plr) { 
					return scores[ plr] >= target;
				});
				
	if (_.isUndefined( winner)) {
		board.generate(design);
		if (board.moves.length == 0) {
			var oppon = opponent( player);
			if (scores[ player] > scores[ oppon])	return 1;
			if (scores[ player] < scores[ oppon])	return -1;
			return 0;
		}
	}
	else {
		return winner == player ? 1 : -1;
	}
	
	return checkGoals( design, board, player);
}

})();
