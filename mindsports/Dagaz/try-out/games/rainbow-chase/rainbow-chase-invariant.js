(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rainbow-chase-invariant") {
      checkVersion(design, name, value);
  }
}

var getChooseCapturePos = function( design) {
	if (_.isUndefined( design.chooseCapturePos)) {
		design.chooseCapturePos = Array.from( design.zonePositions( design.getZone( "choose-capture"), 1))[0];
	}
	return design.chooseCapturePos;
}

//	returns the list[by player] of the pit('s top positions) that correspond to a given type/color
var getColorPitZones = function( design, type) {
	if (_.isUndefined( design.allColorPitZones)) {
		design.allColorPitZones = [];
		_.each( design.pieceNames, function( pceName, pceType) {
			if (pceType > 5) return;	//	ignore non-bead pieces
			var color = pceName.match( /^[a-z]+/);		//	get the starting lowercase part
			if (!color) return;		//	defensive
			design.allColorPitZones[ pceType] = [];
			_.each( design.allPlayers(), function( pl) {
				design.allColorPitZones[ pceType][ pl] = Array.from( design.zonePositions( design.getZone( "pit-" + color + "-zone"), pl));
			});
		});
	}

	return design.allColorPitZones[ type];
}

//	returns the (bottom) positions of both pits that correspond to a given type/color
//	note the index of each bowl is 1 less than the player code
var getColorPits = function( design, type) {
	if (_.isUndefined( design.allColorPits)) {
		design.allColorPits = [];
		var	down = design.getDirection("down");
		_.each( _.range( 6), function( color) {
			design.allColorPits[ color] = [];
			_.each( design.allPlayers(), function( plr) {
				design.allColorPits[ color].push( design.navigate( plr, getColorPitZones( design, color)[ plr][ 0], down));	//	any pos from the colorzone will do
			});
		});
	}

	return design.allColorPits[ type];
}

//	returns the bowl position of the given player's pit that correspond to a given type/color
var getColorPit = function( design, type, player) {
	return getColorPits( design, type)[ player - 1];
}

//	returns the color of the given bowl
var getBowlType = function( design, bowl) {
	if (_.isUndefined( design.allBowlTypes)) design.allBowlTypes = [];
	if (_.isUndefined( design.allBowlTypes[ bowl])) {
		design.allBowlTypes[ bowl] = _.find( _.range( 6), function( color) {
										return _.contains( getColorPits( design, color), bowl);
									});
	}
	return design.allBowlTypes[ bowl];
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
//				fullZone[ pl] = Array.from( design.zonePositions( design.getZone( "pit-red-zone"), pl)).concat( 
//								Array.from( design.zonePositions( design.getZone( "pit-orange-zone"), pl)), 
//								Array.from( design.zonePositions( design.getZone( "pit-yellow-zone"), pl)),
//								Array.from( design.zonePositions( design.getZone( "pit-green-zone"), pl)),
//								Array.from( design.zonePositions( design.getZone( "pit-blue-zone"), pl)),
//								Array.from( design.zonePositions( design.getZone( "pit-purple-zone"), pl)),
//								Array.from( design.zonePositions( design.getZone( "cup-zone"), pl))
//								);
				fullZone[ pl] = Array.from( design.zonePositions( design.getZone( "cup-zone"), pl));
				_.each( _.range( 6), function( type) {
					fullZone[ pl] = fullZone[ pl].concat( getColorPitZones( design, type)[ pl]);
				});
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
	var pcePos = _.find( _.keys( board.pieces), function (pos) {
					var pce = board.pieces[ pos];
					return (pce.type == type) && (pce.player == player);
				});
	return _.isUndefined( pcePos) ? null : +pcePos;
}

//	returns the list[by color] of the list of beads positions in the given bowl
var getBowlBeads = function( design, board, bowl) {
	if (_.isUndefined( board.allBowlBeads)) board.allBowlBeads = [];
	if (_.isUndefined( board.allBowlBeads[ bowl])) {		
		board.allBowlBeads[ bowl] = [];
		_.each( _.range( 6), function( type) {
			board.allBowlBeads[ bowl][ type] = []
		});

		var	bowlNxt = design.getDirection("bowl-nxt");
		var bdPce;
		
		for (var bp = design.navigate( board.player, bowl, bowlNxt) 		//	goes to the top layer first
			; bp !== null 
			; bp = design.navigate( board.player, bp, bowlNxt)) {				//	then through all the bowl's top positions
			bdPce = board.getPiece( bp);
			if (bdPce !== null && bdPce.type < 6) {
				board.allBowlBeads[ bowl][ bdPce.type].push( bp);
			}
		}
	}
	
	return board.allBowlBeads[ bowl];
}

//	returns the list[by color] of the number of pieces of that color that are still in play (for either player)
var getBeadsInPlay = function( design, board) {
	if (_.isUndefined( board.allBeadsInPlay)) {
		board.allBeadsInPlay = [];
		_.each( _.range( 6), function( color) {
			board.allBeadsInPlay[ color] = 0;
		});
		_.each( _.range( 6), function( color) {
			_.each( getColorPits( design, color), function( pitBowl) {
				_.each( beadCount( design, board, 1, pitBowl), function( cnt, clr) {
					board.allBeadsInPlay[ clr] += cnt;
				});
			});
		});
	}
	
	return board.allBeadsInPlay;
}


//	returns the list of bead counts for each type/value in given bowl(Pos)
var beadCount = function( design, board, player, bowlPos) {
	if(_.isUndefined( board.allBowlsBeadCount)) {
		board.allBowlsBeadCount = [];
	}
	if (_.isUndefined( board.allBowlsBeadCount[ bowlPos])) {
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
		board.allBowlsBeadCount[ bowlPos] = bdCnt;	
	}
	return board.allBowlsBeadCount[ bowlPos];
}
//	make global
Dagaz.Model.beadCount = beadCount;

/*
//	returns the total number of beads (stones + gems), excluding the cup, owned by given player.
//	with "shared-pieces" count the beads in the given player's pits.
var getPitsBeadCount = function( design, board, player) {
	var bc = 0;
	_.each( board.pieces, function( pce, pos) {
		if (!_.isUndefined( pce) && pce !== null && pce.type < 6
			&& (Dagaz.Model.sharedPieces ? _.indexOf( getFullZone( player), pos) >= 0 : pce.player == player)
			&& !design.inZone( design.getZone( "cup-zone"), player, pos)) {
			bc++;
		}
	});
	return bc;
}

//	returns the total number of gems owned by given player.
var getGemCount = function( design, board, player) {
	var gc = 0;
	_.each( board.pieces, function( pce, pos) {
		if (!_.isUndefined( pce) && pce !== null && pce.player == player && pce.type > 0 && pce.type < 6) {
			gc++;
		}
	});
	return gc;
}
*/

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
	var properBeadAction = findProperMoveAction( move);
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

//	returns the (first) action that constitutes a proper move
var findProperMoveAction = function( move) {
	return _.find( move.actions, function( action) { 
				return action[0] !== null && action[1] !== null; 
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
	
	var design = Dagaz.Model.design;
	
	var pitStartType = design.getPieceType("PitStart");
	var pitStartPos = Dagaz.Model.findPiece( design, board, board.player, pitStartType);
	var pitType = design.getPieceType("Pit");
	var pitOutType = design.getPieceType("PitOut");
	var pitCaptType = design.getPieceType("PitCapt");
	var	down = design.getDirection("down");
	var	nextPit = design.getDirection("next-pit");
	var	prevPit = design.getDirection("prev-pit");
	var	toCup = design.getDirection("to-cup");
	var	bowlNxt = design.getDirection("bowl-nxt");

	var oppon = opponent( board.player);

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
	else {
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 20);		//	with shared pieces, is this enough? (for when pitstart is dropped on a pitout)
	}
	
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
						var beadsFrom = beadCount( design, board, board.player, fromBowl);
						var bdCnt = sum( beadsFrom);

						//	if a player holds a color corresponding to the next pit, they must play it
						var inHandBeadsPos = getBowlBeads( design, board, fromBowl);
						var nextPitColor = getBowlType( design, toBowl);
						if (inHandBeadsPos[ nextPitColor].length != 0) {
							//	disallow all others
							_.each( inHandBeadsPos, function( beadsPos, color) {
								if (color != nextPitColor) {
									if (_.contains( beadsPos, action[0][0])) {		//	defensive? no, essential
										move.failed = true;
										collectKo( board, action[0][0]);
									}
								}
							});
						}

						if (_.isUndefined( move.failed)) {
							if (bdCnt == 1) {	//	... which is now the last to be played
								//	cleanup
								if (pitStartPos !== null) move.capturePiece( pitStartPos);
								for (var pit = design.navigate( board.player, fromBowl, nextPit) 
									; pit != fromBowl 
									; pit = design.navigate( board.player, pit, nextPit)) {
									var pce = board.getPiece( pit);
									if (pce !== null && pce.type !== pitOutType) move.capturePiece( pit);	//	keep pit out indicators
								}
							}
							else if (bdCnt > 1) {
								//	drop some state flags
								var nextPitStartPos = pitStartPos;	//	startPos after this move has been applied
								if (pitStartPos === null) {
									nextPitStartPos = fromBowl;
									move.dropPiece( fromBowl, Dagaz.Model.createPiece( pitStartType, board.player));
								}
								var nextFreePit = design.navigate( board.player, toBowl, nextPit);
								//	skip PitOuts, but not PitStart
								while (board.getPiece( nextFreePit) !== null && nextFreePit != nextPitStartPos) {
									nextFreePit = design.navigate( board.player, nextFreePit, nextPit);
								}
								if (nextFreePit != nextPitStartPos) {
									move.dropPiece( toBowl, Dagaz.Model.createPiece( pitType, board.player));
								}	//	otherwise: sown around the pits completely, so don't drop one, since it must get cleaned up (by zrf) 
								//	current player continues until the bowl is empty
								move.goTo( board.player - 1);	
							}
							
							if (!Dagaz.Model.sharedPieces) {
								//	with option "shared-pieces", owners don't need to be changed
								if (_.indexOf( getFullZone( oppon), action[1][0]) >= 0) {
									//	move into opponent's zone, so toggle ownership
									action[2] = [ action[2][0].flip() ];
								}
							}
							
							//	look for capture
							var movedColor = action[2][0].type;
							var autoPart = 2;	//	part for auto-complete
							if (getColorPit( design, movedColor, oppon) == toBowl) {
								if (beadCount( design, board, board.player, toBowl)[ movedColor] == 0) {
									if (verifyCaptureAllowed( board, toBowl)) {
										//	check for other possible captures
										var otherCapt = false;
										if (!isHasCaptured( board)) {	//	otherwise no other capture allowed
											var inHandBeadCount = beadCount( design, board, board.player, fromBowl);
											//	walk further down the opponent's pits
											var dist = 0;
											for (var step = 1, pit = design.navigate( board.player, toBowl, nextPit)
												; step + movedColor < 6 
												; step++, pit = design.navigate( board.player, pit, nextPit)
												) {
												if (board.getPiece( pit) !== null) continue;	//	skip flagged pit
												dist++;
												var pitColor = step + movedColor;
												if (inHandBeadCount[ pitColor] != 0				//	corresponding color bead in-hand
													&& sum( inHandBeadCount) - 1 >= dist				//	new pit reachable ... (minus 1, because the moving bead is still in-hand here)
													&& beadCount( design, board, board.player, pit)[ pitColor] == 0	//	and not containing beads of its own color
													) {		//	other capture possible, so let player choose what to do
														otherCapt = true;
														setPlyMustCapture( board, move, autoPart);
														move.actions.push([ null, null, [{
																	  exec: function(obj) {
																		  if (!_.isUndefined( obj.reserve)) obj.chooseCapture = true;		//	instead of move.goTo()
																	  }
																  }], autoPart++]);
														//	occupy the corresponding flag position on the board - it will be removed by any next move (in the zrf)
														move.dropPiece( getChooseCapturePos( design), Dagaz.Model.createPiece( pitType, board.player), autoPart);	//	pitType has a transparent image
														//	also indicate the pit itself
														move.dropPiece( toBowl, Dagaz.Model.createPiece( pitCaptType, oppon), autoPart);	//	pitCaptType has a 'target' image

														//	move.goTo( <capt-type>);	NO - move types are not separated
												}
											}
										}
									
										if (!otherCapt) {
											//	capture full contents immediately
											//	first find a free position in the player's cup
											var beadToPos = findFreeSpot( design, board, design.navigate( board.player, fromBowl, toCup));		//	find first free cup spot
											move.movePiece( action[1][0], beadToPos, action[2][0].flip(), autoPart++);		//	move the bead just dropped
											_.each( getColorPitZones( design, movedColor)[ oppon], function( zPos) {
												var zPce = board.getPiece( zPos);
												if (zPce !== null) {
													beadToPos = findFreeSpot( design, board, beadToPos);			//	next free cup spot
													move.movePiece( zPos, beadToPos, zPce.flip(), autoPart++);
												}
											});
											//	flag this ply has captured
											setMoveHasCaptured( board, move, toBowl, autoPart);
										}
									}
								}
							}
							
							if (bdCnt == 1) {
								//	last bead to be played, so capture flag needs to be cleared (as the last part) in next board
								clearMoveHasCaptured( board, move, autoPart);
							}
							
							if (isMustCapture( board)) {
								//	check if a capture is still obligatory and possible after this move
								var nextBrd = board.apply( move);
								if (isMustCapture( nextBrd)) {		//	still obligatory
									var otherCapt = false;
									if (!isHasCaptured( nextBrd)) {	//	otherwise no other capture allowed - superfluous here
										var inHandBeadCount = beadCount( design, nextBrd, nextBrd.player, fromBowl);
										var nextToBowl = design.navigate( nextBrd.player, findProperMoveAction( nextBrd.move)[1][0], down);	
										var nextToBowlColor = getBowlType( design, nextToBowl);
										//	walk further down the opponent's pits
										var dist = 0;
										for (var step = 1, pit = design.navigate( nextBrd.player, nextToBowl, nextPit)
											; step + nextToBowlColor < 6 
											; step++, pit = design.navigate( nextBrd.player, pit, nextPit)
											) {
											if (board.getPiece( pit) !== null) continue;	//	skip flagged pit
											dist++;
											var pitColor = step + nextToBowlColor;
											if (inHandBeadCount[ pitColor] != 0				//	corresponding color bead in-hand
												&& sum( inHandBeadCount) >= dist			//	new pit reachable ... (NO decrement now, move(ing bead) has been applied)
												&& beadCount( design, nextBrd, nextBrd.player, pit)[ pitColor] == 0	//	and not containing beads of its own color
												) {		//	other capture possible
													otherCapt = true;
													break;
											}
										}
									}
									if (!otherCapt) {		//	no capture possible
										move.failed = true;
										collectKo( board, action[0][0]);
									}
								}
							}
							//	in any case replace PitCaptType with PitType, if present in board
							var pitCaptPos = Dagaz.Model.findPiece( design, board, oppon, pitCaptType);
							if (pitCaptPos !== null) {
								move.movePiece( pitCaptPos, pitCaptPos, board.getPiece( pitCaptPos).promote( pitType), 1);	//	part = 1 to prevent display ghosting
							}
						}
					}
					
					return true;	//	only one proper move action expected (or at least must be first)
				}
				return false;
			});
		}
		else {		//	capture choice: either click a bead in the target pit of previous move to capture (this move-type), or continue sowing
			if (!board.chooseCapture) {
				move.failed = true;
				return;
			}
			_.some( board.move.actions, function( prevAction) {
				if (prevAction[0] !== null && prevAction[1] !== null) {		//	proper previous move action
					var captBowl = design.navigate( board.player, prevAction[1][0], down);
					if (design.navigate( board.player, findProperMoveAction( move)[0][0], down) != captBowl) {		//	allow click on any bead in the opponent's pit to be captured
						move.failed = true;
					}
					else {
						//	capture full contents 
						var movedColor = prevAction[2][0].type;
						var autoPart = 2;	//	part for auto-complete
						var beadToPos = design.navigate( board.player, design.navigate( board.player, prevAction[0][0], down), toCup);	//	set to cup spot
						//	later find a free position in the player's cup
						_.each( getColorPitZones( design, movedColor)[ oppon], function( zPos) {
							var zPce = board.getPiece( zPos);
							if (zPce !== null) {
								beadToPos = findFreeSpot( design, board, beadToPos);			//	next free cup spot
								move.movePiece( zPos, beadToPos, zPce.flip(), autoPart++);
							}
						});
						//	flag this ply has captured
						setMoveHasCaptured( board, move, captBowl, autoPart++);
						//	change background back to regular
						move.movePiece( captBowl, captBowl, board.getPiece( captBowl).promote( pitType), 1);

						//	current player continues until (remaining) sowing is done)
						move.goTo( board.player - 1);	
					}
					return true;	//	only one proper previous move action expected (or at least must be first)
				}
				return false;
			});
		}
		
		if (!move.failed) {							
			//	Block color pits for which no corresponding bead is in play, after this move.
			//		at first, the cleanup above removes these too, even when they're dropped afterwards
			//		so drop these in the next phase (that works!), but take care not to replace pitStart
			//			this should work with the round-about cleanup within the zrf too (?)
			//	MUST BE EXECUTED AFTER CAPTURE TOO (!)
			var nextBrd = board.apply( move);
			var nextPitStartPos = Dagaz.Model.findPiece( design, nextBrd, nextBrd.player, pitStartType);
			var beadsInPlay = getBeadsInPlay( design, nextBrd);
			_.each( beadsInPlay, function( beadCnt, color) {
				if (beadCnt == 0) {
					_.each( getColorPits( design, color), function( pitBowl, side) {	//	side is 1 less than player
						if (nextPitStartPos === null || pitBowl != nextPitStartPos) {
							var bowlPce = nextBrd.getPiece( pitBowl);
							if (bowlPce === null || bowlPce.type != pitOutType) {		//	prevent doubling up (otherwise force refresh is necessary)
								//	put these in the next level, auto-complete should make it automatic
								move.dropPiece( pitBowl, Dagaz.Model.createPiece( pitOutType, side + 1), 2);
							}
						}
					});
				}
			});
		}
	});

	CheckInvariants(board);
}


const boardCapt_key = "boardCapt";

//	stores the bowl that was captured by the given move as a board value (so next boards inherit it automatically)
var setMoveHasCaptured = function( board, move, captBowl, part) {
	if (!part) part = 1;
	move.actions.push([ null, null, [{
				  exec: function(obj) {
					  if (!_.isUndefined( obj.reserve)) obj.setValue( boardCapt_key, captBowl);
				  }
			  }], part]);
	clearPlyMustCapture( board, move, part);		//	it just has
}

//	to be called when the final bead is sown
var clearMoveHasCaptured = function( board, move, part) {
	setMoveHasCaptured( board, move, null, part)
}

//	returns true if capture of captBowl is allowed
var verifyCaptureAllowed = function( board, captBowl) {
	var prevCaptBowl = board.getValue( boardCapt_key);
	return prevCaptBowl === null || prevCaptBowl == captBowl;		//	no previous capture or of the same bowl
}

//	returns true if capture has taken place in the running ply
var isHasCaptured = function( board) {
	var hc = board.getValue( boardCapt_key);
	return hc !== null;		//	flag is set
}

const boardMustCapt_key = "MustCapt";

//	remember that a capture must occur lateron, by the given move as a board value (so next boards inherit it automatically)
var setPlyMustCapture = function( board, move, part, value) {
	if (!part) part = 1;
	if (_.isUndefined( value)) value = true;
	move.actions.push([ null, null, [{
				  exec: function(obj) {
					  if (!_.isUndefined( obj.reserve)) obj.setValue( boardMustCapt_key, value);
				  }
			  }], part]);
}

//	to be called when the final bead is sown or a capture is performed
var clearPlyMustCapture = function( board, move, part) {
	setPlyMustCapture( board, move, part, null)
}

//	returns true if capture must occur in the ply
var isMustCapture = function( board) {
	var mc = board.getValue( boardMustCapt_key);
	return mc !== null && mc;		//	flag is set and true
}
//	make global
Dagaz.Model.isMustCapture = isMustCapture;


//	returns true if two (forced) passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass();
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
  if (subsequentPass( board)) {		//	if and only if all beads are captured
	  var scores = Dagaz.Model.getScores( design, board);
	  plrScore = scores[ player];
	  oppScore = scores[ opponent( player)];
      if (plrScore > oppScore) return 1;
      if (plrScore < oppScore) return -1;
      return 0;
  }
  return checkGoals(design, board, player);
}


})();
