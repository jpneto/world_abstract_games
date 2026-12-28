(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "glassbeadgame-invariant") {
      checkVersion(design, name, value);
  }
}

//	determine full south and north zones, and complete board zone (index 0)
var fullZone = [];

//	return the full zone of given player, or the full board zone without one
var getFullZone = function( plr) {
	var design = Dagaz.Model.getDesign();
	
	if (_.isUndefined( plr) || plr < 0) plr = 0;
	
	if (_.isUndefined( fullZone[ 0])) {
		fullZone[ 0] = [];
	
		_.each( design.allPlayers(), function( pl) {
			if (_.isUndefined( fullZone[ pl])) {
				fullZone[ pl] = Array.from( design.zonePositions( design.getZone( "pit-a-zone"), pl)).concat( 
								Array.from( design.zonePositions( design.getZone( "pit-b-zone"), pl)), 
								Array.from( design.zonePositions( design.getZone( "pit-c-zone"), pl)),
								Array.from( design.zonePositions( design.getZone( "pit-d-zone"), pl)),
								Array.from( design.zonePositions( design.getZone( "pit-e-zone"), pl)),
								Array.from( design.zonePositions( design.getZone( "cup-zone"), pl))
								);
			}
			fullZone[ 0] = fullZone[ 0].concat( fullZone[ pl]);
		});
	}
	
	return fullZone[ plr];
}
//	make global
Dagaz.Model.getFullZone = getFullZone;

//	returns the position where the player's piece of given type can be found
//	or null if not found
Dagaz.Model.findPiece = function(design, board, player, type) {
  var pcePos = null;
  if (_.some( board.pieces, function (pce, pos) {
			if (!_.isUndefined( pce) && (pce !== null) && (pce.type == type) && (pce.player == player)) {
				pcePos = pos;
				return true;
			}
  	})) {
		return pcePos;
  	}
  
	return null;
}

//	returns the bead count for each type/value in given bowl(Pos)
var beadCount = function( design, board, player, bowlPos) {
	if (_.isUndefined( board.allBeadCount))	{
		board.allBeadCount = [];
		_.each( design.allPlayers(), function( plr) {
			board.allBeadCount[ plr] = [];
		});
	}
	if (_.isUndefined( board.allBeadCount[ player][ bowlPos])) {
		var bdCnt = [ 0, 0, 0, 0, 0, 0];
		var	bowlNxt = design.getDirection("bowl-nxt");
		var bdPce;
						//	goes to the top layer
		for (var bp = design.navigate( player, bowlPos, bowlNxt) 
			; bp !== null 
			; bp = design.navigate( player, bp, bowlNxt)) {
			bdPce = board.getPiece( bp);
			if (bdPce !== null && bdPce.type < 6) {
				bdCnt[ bdPce.type]++;
			}
		}
		board.allBeadCount[ player][ bowlPos] = bdCnt;
	}
	return board.allBeadCount[ player][ bowlPos];
}
//	make global
Dagaz.Model.beadCount = beadCount;

//	returns the total number of beads (stones + gems), excluding the cup, owned by given player.
//	with "shared-pieces" count the beads in the given player's pits.
var getPitsBeadCount = function( design, board, player) {
	if (_.isUndefined( board.allPitsBeadCount)) {
		board.allPitsBeadCount = [];
		_.each( design.allPlayers(), function( plr) {
			board.allPitsBeadCount[ plr] = [];
			var bc = 0;
			_.each( _.keys( board.pieces), function( pos) {
				var pce = board.pieces[ pos];
				if (pce.type < 6
					&& (Dagaz.Model.sharedPieces ? _.indexOf( getFullZone( plr), +pos) >= 0 : pce.player == plr)
					&& !design.inZone( design.getZone( "cup-zone"), plr, +pos)) {
					bc++;
				}
				board.allPitsBeadCount[ plr] =  bc;
			});
		});
	}
	return board.allPitsBeadCount[ player];
}

//	returns the total number of gems owned by given player.
var getGemCount = function( design, board, player) {
	if (_.isUndefined( board.allGemCount)) {
		board.allGemCount = [];
		var gc = 0;
		_.each( design.allPlayers(), function( plr) {
			_.each( _.keys( board.pieces), function( pos) {
				var pce = board.pieces[ pos];
				if ((Dagaz.Model.sharedPieces ? _.indexOf( getFullZone( plr), +pos) >= 0 : pce.player == plr)
					&& pce.type > 0 && pce.type < 6) {
					gc++;
				}
			});
			board.allGemCount[ plr] = gc;
		});
	}
	return board.allGemCount[ player];
}

//	returns the sum of all the count-values in given list
var sum = function( list) {
	return _.reduce( list, function( memo, val){ return memo + val; }, 0);
}


var opponent = function( player) {
	return 3 - player;	//	only 2 players
}

//	in preparation of indirect captures (as well as after) toggle the ownership of all beads (if not shared) 
//	and will kill the sow move too
//	after this, the gems of the opponent are now mine to move (to my cup)
//	the togglers will be added to the given move, but as a subsequent part (otherwise the combo smart-moves and complete-partial get confused)
var toggleAllBeadsOwner = function( design, board, move) {
	var properBeadAction = _.find( move.actions, function( action) {
				if (action[0] !== null && action[1] !== null) {		//	proper move action
					return true;	//	only one proper move action expected (or at least must be first)
				}
				return false;
			});
	var nextPart = _.max( _.map( move.actions, function( action) { return action[ 3]; })) + 1;
			
	_.each( board.pieces, function( pce, pos) {
		if (!_.isUndefined( pce) && pce !== null && pce.type < 6) {
			if (!_.isUndefined( properBeadAction) && properBeadAction[0][0] == pos) {
				//	don't change the move, only the owner
				//	with option "shared-pieces", owners don't need to be changed
				if (!Dagaz.Model.sharedPieces) {
					properBeadAction[2] = [ properBeadAction[2][0].flip()];
				}
			}
			else {
				move.movePiece( pos, pos, pce.flip(), nextPart);
			}
		}
	});
}

//	returns (next) free spot (top pos) in given bowl (bottom (or top) pos)
var findFreeSpot = function( design, board, bowl) {
	var	bowlNxt = design.getDirection("bowl-nxt");
	var fp = design.navigate( board.player, bowl, bowlNxt);		//	up (or next)
	while (board.getPiece( fp) !== null) fp = design.navigate( board.player, fp, bowlNxt);
	return fp;
}

var collectKo = function( board, pos) {
	if (_.isUndefined( board.ko)) board.ko = [];
	board.ko.push( pos);
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display can be messed up (beads disappearing)
	//	(it appears to happen (only) when playing quickly - no - well, I've seen a gem hurrying towards the cup and jumping back)
	//	(it seems the display is repainted with a board that is used in the MoveGenerator, i.o.w. some possible future state is shown - no, probably)
	//	more likely it has to do with the changing of ownership; 
	//	disappearing typically happens at the start & end of indirect capture
	//	und/redo always corrects the display; this ugly brute force method too (hopefully always)
	//	with option "shared-pieces", hopefully the display doesn't mess up anymore - Yes! looks like it's working properly!
	if (!Dagaz.Model.sharedPieces) {
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 750);		//	well, reInit and invalidate together seems to do the trick :-!
		//	timeout must be pretty long this time (Explocus needs just 250 ms)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 2000);		//	and it's not even enough in some cases
	}
	
	var design = Dagaz.Model.design;
	
	var pitStartType = design.getPieceType("PitStart");
	var pitStartPos = Dagaz.Model.findPiece( design, board, board.player, pitStartType);
	var	down = design.getDirection("down");
	var	nextPit = design.getDirection("next-pit");
	var	prevPit = design.getDirection("prev-pit");
	var	toCup = design.getDirection("to-cup");
	var	bowlNxt = design.getDirection("bowl-nxt");
	
	_.each(board.moves, function(move) {
		if (move.mode == 0) {		//	sow-type
			if (!_.isUndefined( board.indirectCnt)) {	//	defensive - essential with "shared-pieces"
				move.failed = true;
				return;
			}
			_.some( move.actions, function( action) {
				if (action[0] !== null && action[1] !== null) {		//	proper move action
					var fromBowl = design.navigate( board.player, action[0][0], down);
					var toBowl = design.navigate( board.player, action[1][0], down);
					//	; verify that PitStart isn't present anywhere, or the moving bead is in it
					if (fromBowl === null || (pitStartPos !== null && fromBowl != pitStartPos)) {
						move.failed = true;
					}
					else {
						var oppon = opponent( board.player);
						var beadsFrom = beadCount( design, board, board.player, fromBowl);
						var bdCnt = sum( beadsFrom);
						
						if (pitStartPos === null) {		//	otherwise the turn has already started, and force-feed checking has been done (and would need taking into account what has been played)
							if (sum( Dagaz.Model.getScores( design, board)) < 30) {	//	still gems in play
								if (getPitsBeadCount( design, board, opponent( board.player)) == 0) {	//	but opponent has no beads in his pits
									//	player must force feed
									var dist = 1;
									for (var nxP = design.navigate( board.player, fromBowl, nextPit) 
										; _.indexOf( getFullZone( opponent( board.player)), design.navigate( board.player, nxP, bowlNxt)) < 0
										; nxP = design.navigate( board.player, nxP, nextPit)
										) {
										dist++;
									}
									if (dist > bdCnt) {
										move.failed = true;
										collectKo( board, action[0][0]);
									}
								}
							}
						}
						if (_.isUndefined( move.failed)) {
							if (bdCnt == 1) {	//	... which is now the last to be played
								//	cleanup
								if (pitStartPos !== null) move.capturePiece( pitStartPos);
								for (var pit = design.navigate( board.player, fromBowl, nextPit) 
									; pit != fromBowl 
									; pit = design.navigate( board.player, pit, nextPit)) {
									if (board.getPiece( pit) !== null) move.capturePiece( pit);
								}
								//	look for capture
								var beadsTo = beadCount( design, board, oppon, toBowl);
								if (beadsFrom[ 0] == 1		//	last one is a stone
									&& sum( beadsTo) == 1	//	falling next to 1 bead
									&& _.indexOf( getFullZone( oppon), design.navigate( oppon, toBowl, bowlNxt)) >= 0	//	in opponent's bowl
									) {
									//	capture
									if (beadsTo[ 0] == 1) {		//	falling in a pit with 1 stone: indirect capture
										var gemCount = getGemCount( design, board, oppon);
										if (gemCount > 0) {		//	otherwise no gem to capture
											var indirectCnt = 1;
											//	now step back and see if there are more gems to capture direct
											var didCapt = true;
											for (var prevBoard = board, prevToBowl = design.navigate( board.player, toBowl, prevPit) 
												; prevBoard !== null && didCapt 
												; prevBoard = prevBoard.parent, prevToBowl = design.navigate( board.player, prevToBowl, prevPit)
												) {
												didCapt = false;
												var prevMove = prevBoard.move;
												if (prevMove.actions[0][0] !== null && prevMove.actions[0][1] !== null) {		//	proper move action
													beadsTo = beadCount( design, board, oppon, prevToBowl);
													if (prevMove.actions[0][2][0].type == 0		//	prev one is a stone
														&& sum( beadsTo) == 2	//	fell next to 1 bead (since total now is 2)
														&& beadsTo[ 0] == 2		//	which must be a stone (since there are 2 stones now)
														&& _.indexOf( getFullZone( oppon), design.navigate( oppon, prevToBowl, bowlNxt)) >= 0	//	in opponent's bowl
														) {
														indirectCnt++;
														didCapt = true;
													}
												}
											}
											indirectCnt = Math.min( indirectCnt, gemCount);	//	limit indirect captures to gemCount
											//	set board counter for indirect capture
											move.actions.push([ null, null, [{
														  exec: function(obj) {
															  if (!_.isUndefined( obj.reserve)) obj.indirectCnt = indirectCnt;
														  }
													  }], 1]);
											toggleAllBeadsOwner( design, board, move);	//	prep for indirect captures
											move.goTo( board.player - 1);
										}
									}
									else {			//	falling in a pit with 1 gem: direct capture (the gem)
										var gemPos = design.navigate( board.player, toBowl, bowlNxt);	//	up
										var gem = board.getPiece( gemPos);
										while (gem === null) {
											gemPos = design.navigate( board.player, gemPos, bowlNxt);
											gem = board.getPiece( gemPos);
										}
										var autoPart = 2;	//	part for auto-complete
										var gemToPos = findFreeSpot( design, board, design.navigate( board.player, fromBowl, toCup));		//	find first free cup spot
										move.movePiece( gemPos, gemToPos, gem.flip(), autoPart);
										var didCapt = true;
										//	now step back and see if there are more gems to capture direct
										for (var prevBoard = board, prevToBowl = design.navigate( board.player, toBowl, prevPit) 
											; prevBoard !== null && didCapt 
											; prevBoard = prevBoard.parent, prevToBowl = design.navigate( board.player, prevToBowl, prevPit)
											) {
											didCapt = false;
											var prevMove = prevBoard.move;
											if (prevMove) {		//	it might not be defined in case of a setup
												if (prevMove.actions[0][0] !== null && prevMove.actions[0][1] !== null) {		//	proper move action
													beadsTo = beadCount( design, board, oppon, prevToBowl);
													if (prevMove.actions[0][2][0].type == 0		//	prev one is a stone
														&& sum( beadsTo) == 2	//	fell next to 1 bead (since total now is 2)
														&& beadsTo[ 0] == 1		//	which must be a gem (since there's only 1 stone)
														&& _.indexOf( getFullZone( oppon), design.navigate( oppon, prevToBowl, bowlNxt)) >= 0	//	in opponent's bowl
														) {
														gemPos = design.navigate( board.player, prevToBowl, bowlNxt);	//	up
														gem = board.getPiece( gemPos);
														while (gem === null || gem.type == 0) {
															gemPos = design.navigate( board.player, gemPos, bowlNxt);
															gem = board.getPiece( gemPos);
														}
														gemToPos = findFreeSpot( design, board, gemToPos);			//	next free cup spot
														move.movePiece( gemPos, gemToPos, gem.flip(), ++autoPart);	//	next part for auto-complete
														didCapt = true;
													}
												}
											}
										}
									}
								}
							}
							else if (bdCnt > 1) {
								//	drop some state flags
								if (pitStartPos === null) move.dropPiece( fromBowl, Dagaz.Model.createPiece( pitStartType, board.player));
								if (design.navigate( board.player, toBowl, nextPit) != pitStartPos) {
									move.dropPiece( toBowl, Dagaz.Model.createPiece( design.getPieceType("Pit"), board.player));
								}	//	otherwise: sown around the pits completely, so don't drop one, since it must get cleaned up (by zrf) 
								//	current player continues until the bowl is empty
								move.goTo( board.player - 1);	
							}
							
							if (_.indexOf( getFullZone( oppon), action[1][0]) >= 0) {
								//	move into opponent's zone, so toggle ownership
								//	with option "shared-pieces", owners don't need to be changed
								if (!Dagaz.Model.sharedPieces) {
									action[2] = [ action[2][0].flip() ];
								}
							}
						}
					}
					
					return true;	//	only one proper move action expected (or at least must be first)
				}
				return false;
			});
		}
		else {		//	indirect capture: capt-pit-type or capt-cup-type
			if (_.isUndefined( board.indirectCnt)) {	//	defensive - essential with "shared-pieces"
				move.failed = true;
				return;
			}
			if (_.indexOf( getFullZone( opponent( board.player)), move.actions[0][0][0]) < 0) {
				//	indirect capture can only be from opponent's pits or cup
				move.failed = true;
				return;
			}
			//	moving my stone from an enemy bowl to my cup, so the ownership must change
			//	with option "shared-pieces", owners don't need to be changed
			if (!Dagaz.Model.sharedPieces) {
				_.some( move.actions, function( action) {
					if (action[0] !== null && action[1] !== null) {		//	proper move action
						action[2] = [ action[2][0].flip() ];
						return true;	//	only one proper move action expected (or at least must be first)
					}
					return false;
				});
			}
			var indirectCnt = board.indirectCnt - 1;
			if (indirectCnt > 0) {		//	indirectCnt was already properly limited
				move.actions.push([ null, null, [{
							  exec: function(obj) {
								  if (!_.isUndefined( obj.reserve)) obj.indirectCnt = indirectCnt;	//	obj is a board
							  }
						  }], 1]);
				move.goTo( board.player - 1);
			}
			else {
				toggleAllBeadsOwner( design, board, move);	//	finalize indirect captures: restore proper ownership
			}
		}
	});
	
	//	move priorities: capt-pit-type capt-cup-type
	if (_.some( board.moves, function( move) {
			return _.isUndefined( move.failed) && move.mode == 1;	//	a valid capt-pit-type move exists
		}) ) {
		//	disable all capt-cup-type moves
		_.each( board.moves, function( move) {
			if (move.mode == 2) move.failed = true;
		});
	}

	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
  board.generate(design);
  if (board.moves.length == 0) {
	  var scores = Dagaz.Model.getScores( design, board);
      if (scores[ player] >= scores[ opponent( player)]) {
          return 1;
      } else {
          return -1;
      }
  }
  return checkGoals(design, board, player);
}


})();
