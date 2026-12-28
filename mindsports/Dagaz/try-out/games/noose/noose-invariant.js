(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "noose-invariant") {
     checkVersion(design, name, value);
  }
}

//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);			//	limit to first actions
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


//	returns the hex directions, ordered clockwise
var getAllHexDirections = function( design) {
	if (_.isUndefined( design.allHexDirections)) {
		design.allHexDirections = [ design.getDirection( "n"), design.getDirection( "ne"), design.getDirection( "se"), design.getDirection( "s"), design.getDirection( "sw"), design.getDirection( "nw")];
	}
	return design.allHexDirections;
}

//	returns the given dir rotated by steps * 60 degrees clockwise
var turnDir = function( design, dir, steps) {
	if (_.isUndefined( design.allDirTurns)) {
		//	create all, only once
		design.allDirTurns = [];	//	for every dir a list[by steps] of turned ones
		_.each( getAllHexDirections( design), function( hd) {
			design.allDirTurns[ hd] = [];
			_.each( _.range( 6), function( stps) {
				design.allDirTurns[ hd][ stps] = getAllHexDirections( design)[ (_.indexOf( getAllHexDirections( design), hd) + stps) % 6];
			});
		});
	} 
	return design.allDirTurns[ dir][ steps];
}

//	returns the directions in which walking an arc can continue, given the direction of the previous step
//	when prevDir is absent or null, all hex directions are returned
var getArcContDirs = function( design, prevDir) {
	return prevDir == null ? getAllHexDirections( design) : [ prevDir, turnDir( design, prevDir, 1)];
}

//	returns the list[by idx] of arcs that all begin with the given arc
//	prevDir is the direction of the last step (could be derived from the last two positions in the arc)
//	player is the owner of the given arc (could be derived too)
var getArcContinuations = function( design, board, arc, prevDir, player) {
	var arcConts = [ arc];		//	given arc is part of the collection!
	_.each( getArcContDirs( design, prevDir), function( nextDir) {
		var nextPos = design.navigate( player, _.last( arc), nextDir);
		if (nextPos !== null && !_.contains( arc, nextPos)) {		//	don't loop!
			var nextPce = board.getPiece( nextPos);
			if (nextPce !== null && nextPce.player == player) {
				//	we got a continuation!
				arcConts = arcConts.concat( getArcContinuations( design, board, arc.concat( [ nextPos]), nextDir, player))
			}
		}
	});
	return arcConts;
}

//	returns a list[by player] of all arcs (lists of positions) fully owned by that player
//	Single stone arcs are included! Even though an arc is defined as a "line of stones" and a "chain of adjacent pieces".
//	There is no talk about single stones in the rules, 
//	except in BGG thread https://boardgamegeek.com/thread/2680591/noose-elusive-partisan-monocolored-true-loop-game
//	with examples that show a single stone is to be considered an arc too.
var getAllOwnedArcs = function( design, board) {
	if (_.isUndefined( board.allOwnedArcs)) {
		var allArcs = [];
		_.each( design.allPlayers(), function( player) {
//			allArcs[ player] = _.map( getStoneCells( design, board)[ player], function( pos) { return [ pos]; });		//	every single stone constitutes an arc (by definition?)
			//	_.chunk() requires a recent underscore-umd-min (at least 1.9.0 — April 18, 2018) !
			allArcs[ player] = _.chunk( getStoneCells( design, board)[ player], 1);		//	every single stone constitutes an arc (by definition)
		});
		
//		_.each( Dagaz.Model.getAllBoardPositions( design), function( firstPos) {
		_.each( _.keys( board.pieces), function( firstPos) {
//			var firstPce = board.getPiece( firstPos);
			var firstPce = board.pieces[ firstPos];
			if (firstPce !== null) {			
				_.each( getAllHexDirections( design), function( firstDir) {
					var nextPos = design.navigate( firstPce.player, firstPos, firstDir);
					if (nextPos !== null) {
						var nextPce = board.getPiece( nextPos);
						if (nextPce !== null && nextPce.player == firstPce.player) {
							//	we got an arc of length 2!
							var arcs = getArcContinuations( design, board, [ +firstPos, nextPos], firstDir, firstPce.player);
				
							allArcs[ firstPce.player] = allArcs[ firstPce.player].concat( arcs);
						}
					}
				});
			}
		});
		
		board.allOwnedArcs = allArcs;
	}
	return board.allOwnedArcs;
}

//	returns a list[by player] of arcs that are flanked by that player
//	note that such arcs can be owned by the player or by the opponent
var getFlankedArcs = function( design, board) {
	if (_.isUndefined( board.allFlankedArcs)) {
		board.allFlankedArcs = [];
		_.each( design.allPlayers(), function( player) { board.allFlankedArcs[ player] = []});
		
		_.each( design.allPlayers(), function( plr) {
			_.each( getAllOwnedArcs( design, board)[ plr], function( arc) {		//	can't _.flatten(), so do each plr separately
				_.each( design.allPlayers(), function( player) {
					//	can the arc be extended by given player?
					var prevPos = arc[ arc.length - 1];
					var prevDir = arc.length > 1 ? design.findDirection( arc[ arc.length - 2], prevPos) : null;
					var goodExtDirs = _.filter( getArcContDirs( design, prevDir), function( nextDir) {
											var nextPos = design.navigate( player, prevPos, nextDir);
											if (nextPos === null) return false;
											var nextPce = board.getPiece( nextPos);
											return nextPce !== null && nextPce.player == player
										});
					
					_.each( goodExtDirs, function( nextDir) {
						var nextPos = design.navigate( player, prevPos, nextDir);

						//	can the arc also be _oppositely_ prepended by given player, i.e. at the start of the chain?
						var firstPos = arc[ 0];
						var firstDir = design.findDirection( firstPos, arc.length > 1 ? arc[ 1] : nextPos);		//	take the extended position if arc is a single stone
						//	now look for a neighbouring piece of player that fits to prepend the given arc
						if (_.some( getAllHexDirections( design), function( tryDir) {
								if (!_.contains( getArcContDirs( design, design.opposite( tryDir)), firstDir)) return false;	//	improper prepend direction
								var prePos = design.navigate( player, firstPos, tryDir);
								if (prePos === null || prePos == nextPos) return false;		//	flanking requires 2 different stones
								var prePce = board.getPiece( prePos);
								return prePce !== null && prePce.player == player;
						})) {
							board.allFlankedArcs[ player].push( arc);
						}
					});
				});
			});
		});
		//	now, for any straight arc the 'reverse' is flanked too, but might not be catched yet (since it can be flanked counter-clockwise)
		_.each( design.allPlayers(), function( plr) {
			var straightFlankedArcs = _.filter( board.allFlankedArcs[ plr], function( arc) {
											if (arc.length < 2) return false;	//	the reverse of a single stone arc is the same arc
											//	every direction in the arc is the same
											var fDir = design.findDirection( arc[ 0], arc[ 1]);
											for (var i = 1 ; i <= arc.length - 2 ; i++) {
												if (design.findDirection( arc[ i], arc[ i + 1]) != fDir) return false;
											}
											return true;
										});
			_.each( straightFlankedArcs, function( strArc) {
				var revArc = strArc.slice().reverse();			//	reverse a copy! or the original arc will be modified
				//	search for the equal existing arc - important to add the same object!
				var existRevArc;
				if (_.some( design.allPlayers(), function( pl) {
							existRevArc = _.find( getAllOwnedArcs( design, board)[ pl], function( ownArc) {
												return _.isEqual( revArc, ownArc);
											});
							return !_.isUndefined( existRevArc);
						})															//	equal existing reverse arc found
//					&& !_.contains( board.allFlankedArcs[ plr], existRevArc)		//	and not already present - done below
					) {
					board.allFlankedArcs[ plr].push( existRevArc);
				}
			});
			board.allFlankedArcs[ plr] = _.uniq( board.allFlankedArcs[ plr]);		//	some arcs could be flanked in several ways
		});		
	}
	return board.allFlankedArcs;
}

//	compares the given arcs, disregarding the order of positions
var isEquivalentArcs = function( arc1, arc2) {
	return _.difference( arc1, arc2).length == 0 && _.difference( arc2, arc1).length == 0;
}

//	returns a list of arcs that can be flipped by the given player
//	i.e. the player is the only one flanking the arc, owned by the opponent
var getFlippableArcs = function( design, board, player) {
	if (_.isUndefined( board.allFlippableArcs)) {
		board.allFlippableArcs = [];
	}
	if (_.isUndefined( board.allFlippableArcs[ player])) {
		var flankedOpponentArcs = _.intersection( getAllOwnedArcs( design, board)[ opponent( player)], getFlankedArcs( design, board)[ player]);
		board.allFlippableArcs[ player] = _.difference( flankedOpponentArcs, getFlankedArcs( design, board)[ opponent( player)])
	}
	return board.allFlippableArcs[ player];
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.mode == 1) {		//	played move is of flip-type = drop on enemy stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display might be off, so use this ugly brute force method to clear up.)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	var stonePce = Dagaz.Model.createPiece( design.getPieceType( "Stone"), board.player);
	var touchedTyp = design.getPieceType( "Touched");
	var touchedPce = Dagaz.Model.createPiece( touchedTyp, opponent( board.player));

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
		
			case 0:		//	place-type (drops)
				if (board.eligibleArcs) move.failed = true;		//	no free dropping when busy picking an arc to flip
				break;
				
			case 1:		//	flip-type (drop on enemy stone - Noose2: can be touched)
				//	the majority of this logic is for picking the desired arc from all eligibles
				var target = move.actions[0][1][0];
				var eligibleArcs = board.eligibleArcs;		//	continuing arc selection?
				if (!eligibleArcs) {						//	if not, get all flippable arcs
					//	but remove 'duplicate' arcs (disregarding the order of positions in each)
					eligibleArcs = [];
					_.each( getFlippableArcs( design, board, board.player), function( flipArc) {
						if (!_.some( eligibleArcs, function( candArc) {
								return isEquivalentArcs( flipArc, candArc);
							})
						) {
							eligibleArcs.push( flipArc);
						}
					});
				}
				else {		//	continuing arc selection!
					if (board.getPiece( target).type == touchedTyp) {		//	Noose2: can only happen on continuing arc selection
						var allTouched = [];
						_.each( _.keys( board.pieces), function( bp) {
							if (board.pieces[ bp].type == touchedTyp) allTouched.push( +bp);	//	previously touched
						});
						var completeArc = _.find( eligibleArcs, function( eligArc) {
												return isEquivalentArcs( eligArc, allTouched);
											});
						if (completeArc) {
							eligibleArcs = [ completeArc];		//	restrict to clicked on completed arc
						}
						else {		//	no completeArc found while clicking a touched stone
							move.failed = true;
							break;
						}
					}
				}
				//	restrict to the ones containing current target
				//	also takes care of creating a new object, so board.eligibleArcs won't be modified later on 
				eligibleArcs = _.filter( eligibleArcs, function( arc) {
									return _.contains( arc, target);
								});
								
				if (eligibleArcs.length == 0) {
					move.failed = true;
					break;
				}
				
				var commonEligibles = _.reduce( eligibleArcs, function( common, arc) { return _.intersection( common, arc)});
//				var commonEligibles = [ target];	//	Noose1: take only the new target to determine if an eligible arc is completed (or a larger arc may not be flippable)! 
													//	(*) ditto to touch later on (or a small arc can get touched fully, without being flipped)!
//	Noose1: immediately flip a completed arc
//				if (eligibleArcs.length > 1) {		//	otherwise no need to check if an eligible arc is completed
//					//	if the current touched pieces plus the target completes an eligible arc, then take that one
//					var allTouched = commonEligibles.slice();		//	about to be touched
//					_.each( _.keys( board.pieces), function( bp) {
//						if (board.pieces[ bp].type == touchedTyp) allTouched.push( +bp);	//	previously touched
//					});
//					var completeArc = _.find( eligibleArcs, function( eligArc) {
//											return isEquivalentArcs( eligArc, allTouched);
//										});
//					if (completeArc) eligibleArcs = [ completeArc];		//	restrict to completed arc
//				}
				
				if (eligibleArcs.length == 1) {
					_.each( eligibleArcs[ 0], function( arcPos) {
						move.movePiece( arcPos, arcPos, stonePce);		//	drops here may interfere with other playable drops
					});
				}
				else {	//	a single arc isn't decided yet
					//	touch all pieces that are common among the eligibles - Noose1: not quite, see remark (*) above
					_.each( commonEligibles, function( arcPos) {
						if (board.getPiece( arcPos).type != touchedTyp)	{	//	Noose2: no unnecessary drops, otherwise interference with re-touching
							if (arcPos == target) {
								move.dropPiece( arcPos, touchedPce);			//	must drop to replace the first drop
							}
							else {
								move.movePiece( arcPos, arcPos, touchedPce);	//	prevent interference with other playable drops
							}
						}
					});
					//	store all current eligible arcs for ply continuation
					move.actions.push([ null, null, [{
								  exec: function(obj) {
									  if (!_.isUndefined( obj.reserve)) obj.eligibleArcs = eligibleArcs;
								  }
							  }], 1]);
					//	and same player continues
					move.goTo( board.player - 1);
				}
				break;
		}
		
	});

	CheckInvariants( board);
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

//	returns list[by player] of occupied positions
var getStoneCells = function( design, board) {
	if (_.isUndefined( board.stonePositions)) {
		var poss = [];
		_.each( design.allPlayers(), function( plr) {
			poss[ plr] = [];
		});
		_.each( _.keys( board.pieces), function( pos) {
			poss[ board.pieces[ pos].player].push( +pos);
		});
		board.stonePositions = poss;
	}
	return board.stonePositions;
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

//	now determine and return the _true_ contained areas - a list[ by areaIdx] of groups (every one signifies a _true_ loop) for player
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
			group = _.difference( group, getStoneCells( design, board)[ player]);		//	true loop: exclude player's stones
			if (group.length > 0) {
				groups.push( group);
			}
		});
		board.allContainedAreas[ player] = groups;
	}
	return board.allContainedAreas[ player];
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var winner = _.find( design.allPlayers(), function( plr) { 
					return getContainedAreas( design, board, plr).length > 0;
				});
				
	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}
	
	return checkGoals( design, board, player);
}

})();
