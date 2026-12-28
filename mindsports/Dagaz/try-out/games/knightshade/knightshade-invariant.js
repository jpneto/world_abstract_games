(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "knightshade-invariant") {
     checkVersion(design, name, value);
  }
}



//	override if present
if (Dagaz.Model.skipDropsGenerationOnLoad) {
	skipDropsGenerationOnLoad = Dagaz.Model.skipDropsGenerationOnLoad;
	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
		//	return true (skip generation for pos) if notation doesn't start with the type of piece on pos, nor is a pass
		if (notation == "Swap") return board.getPiece( pos) === null;	//	only generate for the on-board pos that holds a piece!
		return skipDropsGenerationOnLoad( design, board, pos, notation);
	}
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching swap & pass
	var mvStr = "";
	switch (move.mode) {
		case 2:				//	swap-type
			mvStr = "Swap";
			break;
		case 3:				//	pass-type
			mvStr = "";
			break;
		default:
			mvStr = moveToSaveString( move, board, 0);
			break;
	}
	return mvStr;
}


var allKnightDirections;
var getAllKnightDirections = function( design) {
	if (_.isUndefined( allKnightDirections)) {
		allKnightDirections = [ 
					design.getDirection( "n-nnw"),	design.getDirection( "n-nne"), 
				design.getDirection( "nw-nnw"),			design.getDirection( "ne-nne"),
			design.getDirection( "nw-ww"),					design.getDirection( "ne-ee"),
			design.getDirection( "sw-ww"),					design.getDirection( "se-ee"),
				design.getDirection( "sw-ssw"),			design.getDirection( "se-sse"),
					design.getDirection( "s-ssw"),	design.getDirection( "s-sse")
		];
	}
	return allKnightDirections;
}

var allOrthoDirections;
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.difference( design.allDirections(), getAllKnightDirections( design));
	}
	return allOrthoDirections;
}



//	returns the number of pieces (of (optional) player or board.player) that can be 'seen' a knight's move away from pos
var countFriendsInSight = function( design, board, pos, player) {
	if (_.isUndefined( board.friendsInSight)) board.friendsInSight = [];
	if (_.isUndefined( board.friendsInSight[ pos])) {
		if (_.isUndefined( player)) player = board.player;
		board.friendsInSight[ pos] = 0;
		_.each( getAllKnightDirections( design), function( dir) {
//			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = null) {	//	end after only one step
				var npce = board.getPiece( npos);
				if (npce !== null) {
					if (npce.player == player) board.friendsInSight[ pos]++;
					break;
				}
			}
		});
	}
	return board.friendsInSight[ pos];
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.mode == 2) {		//	played move is of swap-type = drop on enemy stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display might be off, so use this ugly brute force method to clear up.)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();
	
	var stone = design.getPieceType("Stone");
	var stone_axe = design.getPieceType("Stone-n-Axe");

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
				
			case 0:		//	setup-type (freely place a stone)
				var onBoardCnt = _.keys( board.pieces).length;
				if (board.player == 1 && onBoardCnt == 1) {		//	Black has swapped earlier, and White drops his first knight now
					move.goTo( 3);		//	Black normal
				}
				break;
		
			case 1:		//	drop-type (drops)
				if (move.isDropMove()) {		//	defensive
					var friendsInSight = countFriendsInSight( design, board, move.actions[0][1][0]);
					//	stone drop: only if a friendly piece is a knight's move away
					//	stone-n-axe drop: at least 3 friendly pieces a knight's move away
					if (friendsInSight > 2) {
						if (move.actions[0][2][0].type == stone) {
							move.failed = true;
						}
					}
					else if (friendsInSight > 0) {
						if (move.actions[0][2][0].type != stone) {
							move.failed = true;
						}
					}
					else {
						move.failed = true;
					}
				}
				break;
				
			case 2:		//	swap-type (drop on enemy stone)
				move.goTo( 0);		//	another White setup
				break;
		
			case 3:		//	pass-type - move in-place
				break;
				
			case 4:		//	throw-type (axe throw)
				if (!move.isDropMove()) {		//	defensive
					//	leave a Stone behind
					move.dropPiece( move.actions[0][0][0], Dagaz.Model.createPiece( stone, board.player));
				}
				break;
		}
		
	});

	CheckInvariants( board);
}


//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	if (_.isUndefined( board.allScores)) {
		var scores = [];
	
		_.each( design.allPlayers(), function( plr) {
			var borderingPoss = getBorderingNegativePositions( design, board, plr);
			var totalArea = _.flatten( getContainedAreas( design, board, plr));
			//	exclude area positions occupied by opponent
			totalArea = _.filter( totalArea, function( pos) {
							var pce = board.getPiece( pos);
							return pce === null || pce.player == plr;
						});
			scores[ plr] = borderingPoss.length + totalArea.length;
		});
	
		board.allScores = scores;
	}
	return board.allScores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];
	
}


var getZonePositions = function( design, zname) {
	return Array.from( design.zonePositions( design.getZone( zname), 1));	//	same for any player
}

var borderPoss;
var getBorderPositions = function( design) {
	if (_.isUndefined( borderPoss)) {
		borderPoss = getZonePositions( design, "outer-ring-zone");
	}
	return borderPoss;
}

var centerPoss;
var getCenterPositions = function( design) {
	if (_.isUndefined( centerPoss)) {
		centerPoss = getZonePositions( design, "center-zone");
	}
	return centerPoss;
}

var penultimatePoss;
var getPenultimatePositions = function( design) {
	if (_.isUndefined( penultimatePoss)) {
		penultimatePoss = getZonePositions( design, "penul-ring-zone");
	}
	return penultimatePoss;
}

//	starting from the outer ring, returns the group of (connected) positions without a piece of given player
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
				_.each( getAllOrthoDirections( design), function(dir) {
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
				_.each( getAllOrthoDirections( design), function(dir) {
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


//	returns true if given move is a pass
Dagaz.Model.isPass = function( move) {
	if (_.isUndefined( move)) return false;
	return move.mode == 3;
}

//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null && !_.isUndefined( board.parent.move)) {
		ssPass = Dagaz.Model.isPass( board.move) && Dagaz.Model.isPass( board.parent.move);
	}
	return ssPass;
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {

//	for the time being
//	if (getContainedAreas( design, board, player).length > 0) return 1;
//	if (getContainedAreas( design, board, opponent( player)).length > 0) return -1;

	if (subsequentPass( board)) {	//	two passes in a row - typically when neither player succeeds in creating a winning loop
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	
	var winner = _.find( design.allPlayers(), function( plr) { 
					return _.some( getContainedAreas( design, board, plr), function( area) {
								return _.intersection( area, getCenterPositions( design)).length > 0
									&& _.intersection( area, getPenultimatePositions( design)).length > 0;
							});
				});
	
	return _.isUndefined( winner) ? checkGoals( design, board, player) : (winner == player ? 1 : -1);
}

})();
