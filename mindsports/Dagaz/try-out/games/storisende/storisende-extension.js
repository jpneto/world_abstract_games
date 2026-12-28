(function() {

//	modifies the MoveList.prototype.getDrops() method to include only the first drop action in the result, in move-list-v3-mod.js (disabled, doesn't work right)
//Dagaz.Model.getFirstDropsOnly = true;		//	pick only the pos('s) from the first drop action into the getDrops() result

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "storisende-extension") {
     checkVersion(design, name, value);
  }
}

// Dagaz.Model.compositeMove = "regular";		//	forget skip-turn logic - it interferes with the pass-move - no need anymore

//	flag to let a random turn NOT pick randomly, but chooses the first available move
//	should be a tad quicker on load
Dagaz.Model.randomPicksFirst = true;

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {
	return moveToSaveString( move, board, 0);             //	save the first action (0) only, even for the random drop to be quick on load.
}


var pieVariant;		//	default undefined: fixed pie - drop 1 double
Dagaz.Model.getPieVariant = function() {
	if (pieVariant && document.getElementById( "pieSelect") != null) {
		pieVariant = +pieSelect.options[ pieSelect.selectedIndex].value;
	} 
	return pieVariant;
}

if (document.getElementById( "pieVariant") != null || document.getElementById( "pieSelect") != null) {
	var piVar;
	if (document.getElementById( "pieVariant") != null) {		//	for backwards compatibility
		piVar = document.getElementById( "pieVariant").value;
	}
	pieVariant = piVar ? +piVar : 3;		//	drop piVar singles (default 3), optionally stacking them; serves as flag for getPieVariant()
}

var getReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return board.reserve[piece][player];
		}
	}
	return null;
}


//	holds all valid positions for each layer
var allBotBoardPositions;
var getAllBotBoardPositions = function( design) {
	if (_.isUndefined( allBotBoardPositions)) allBotBoardPositions = Array.from( design.zonePositions( design.getZone( "bot-board-zone"), 1));	//	 player doesn't matter
	return allBotBoardPositions;
}
Dagaz.Model.getAllBotBoardPositions = getAllBotBoardPositions;

var allMidBoardPositions;
var getAllMidBoardPositions = function( design) {
	if (_.isUndefined( allMidBoardPositions)) allMidBoardPositions = Array.from( design.zonePositions( design.getZone( "mid-board-zone"), 1));	//	 player doesn't matter
	return allMidBoardPositions;
}
Dagaz.Model.getAllMidBoardPositions = getAllMidBoardPositions;


var allPlaneDirections;
var getAllPlaneDirections = function( design) {
	if (_.isUndefined( allPlaneDirections)) {
		allPlaneDirections = _.map( [ "ne", "nw", "se", "sw", "e", "w"], function( dirName) {
									return design.getDirection( dirName);
								});
	}
	return allPlaneDirections;
}
Dagaz.Model.getAllPlaneDirections = getAllPlaneDirections;


//	returns the list of positions covered by a segment(s) on given (center)positions[]
//	suitable for getting the true coverage of one or multiple segments by giving the center position(s)
//	or the fringe coverage when applied to the true coverage
var segCoverage = function( design, positions) {
	var coverage = _.uniq( positions);
	var segPos;
	_.each( positions, function( centerPos) {
		_.each( getAllPlaneDirections( design), function( dir) {
			segPos = design.navigate( 1, centerPos, dir);		//	player doesn't matter, as long as it's Red or Purple
			if (segPos !== null && _.indexOf( coverage, segPos) < 0) coverage.push( segPos);
		});
	});
	return coverage;
}

var getFullSegCoverage = function( design, board) {
	//	get full coverage of all existing segments
	var fullSegCoverage = [];
	var pce;
	_.each( Dagaz.Model.getAllBotBoardPositions( design), function( pos) {
		pce = board.getPiece( pos);
		if (pce === null
			|| pce.type != design.getPieceType( "Segment")) return;	//	defensive
		fullSegCoverage = fullSegCoverage.concat( segCoverage( design, [pos]));
	});
	return _.uniq( fullSegCoverage);	//	with fixed hexhex boards the segments might overlap
}


//	(re)initialises the reserve of man and virgin pieces
Dagaz.Model.initManReserve = function( board, manRsrv) {
	_.each( [ 1, 2], function( plr) {
		var pce = Dagaz.Model.createPiece( 0, plr);	//	Man
		for (var rsrv = getReserve( board, 0, plr) ; rsrv < manRsrv ; rsrv++) {
			Dagaz.Model.incReserve( board, pce);
		}
		for (var rsrv = getReserve( board, 0, plr) ; rsrv > manRsrv ; rsrv--) {
			Dagaz.Model.decReserve( board, pce);
		}
	});
	if (getReserve( board, 3, 1) == 0) {	//	check/set virgin reserve too
		var pce = Dagaz.Model.createPiece( 3, 1);	//	Virgin, Red
		Dagaz.Model.incReserve( board, pce);
	}
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (move.isDropMove()) {
			//	turn order is all rather complicated, because the behavior without a pieVariant must remain the same as before
			if (move.mode == 1) {	//	swap - for Purple only: give Red another Man to drop - or pieVariant men.
				board.add2RedReserve = 1;
				var pieVar = Dagaz.Model.getPieVariant();
				if (pieVar && pieVar > 1) {
					//	pieVar singles have been dropped, optionally stacking them	- now they all need to change owner				
					board.add2RedReserve = pieVar;
							
					var target = move.actions[0][1][0];
					var piece = board.getPiece( target);	
					if (piece.player != board.player) {		//	defensive
						//	flip all Man
						//	first adjust the dropping piece to the height it dropped on
						var pceHght = Dagaz.Model.getStackHeight( piece);
						if (pceHght > 1) move.actions[0][2][0] = Dagaz.Model.pushToBottom( move.actions[0][2][0], pceHght - 1);
						//	flip the rest
						_.each( _.keys( board.pieces), function( pos) {
							piece = board.pieces[ pos];
							if (piece && piece.type == 0 && pos != target) {	//	target is already taken care of
								pceHght = Dagaz.Model.getStackHeight( piece);
								piece = piece.flip();	//	which creates a single Man, so restore stack if necessary 
								if (pceHght > 1) piece = Dagaz.Model.pushToBottom( piece, pceHght - 1);
								move.movePiece( +pos, +pos, piece, 1);		//	dropPiece() interferes with the key move drop
							}
						});
					}
				}
				else {
					//	drop a stack of two
					move.actions[0][2][0] = Dagaz.Model.pushToBottom( move.actions[0][2][0], 1);
				}
				move.goTo( 2);		//	continue with Red setup
				//	make sure Red has another one/some to drop after this swap
				//	and empty out Purple's reserve
				move.actions.push([ null, null, [{
								  exec: function(obj) {
									  if (!_.isUndefined( obj.reserve)) {
										var pce = Dagaz.Model.createPiece( 0, 1);	//	Man, Red
//										while (obj.parent.add2RedReserve-- > 0) Dagaz.Model.incReserve( obj, pce);
										while (getReserve( obj, 0, 1) < obj.parent.add2RedReserve) Dagaz.Model.incReserve( obj, pce);
										pce = Dagaz.Model.createPiece( 0, 2);	//	Man, Purple
										while (getReserve( obj, 0, 2) > 0) Dagaz.Model.decReserve( obj, pce);
									  }
								  }
							  }], 1]);
				
			}
			if (move.mode == 3) {	//	segment drop
				if (board.player == 1		//	allowed by Red only
					&& move.actions[0][2][0].type == design.getPieceType( "Segment")) {	//	defensive
					var newPos = move.actions[0][1][0];
					var newCoverage = segCoverage( design, [newPos]);
					var pce;
					//	get full coverage of all existing segments
					var fullSegCoverage = getFullSegCoverage( design, board);
					if (newCoverage.length != 7) {
						//	segments must fall completely on the board - segCoverage() disregards off-board positions
						move.failed = true;
					}
					else if (_.intersection( fullSegCoverage, newCoverage).length > 0) {
						//	segments must not overlap
						move.failed = true;
					}
					else if (fullSegCoverage.length > 0 	//	there is existing coverage
							&& _.intersection( segCoverage( design, fullSegCoverage), newCoverage).length < 2) {
						//	segment to drop must touch existing segments with 2 of its cells
						//	i.o.w. the new segment must intersect the fringe on at least 2 positions
						move.failed = true;
					}
					else {	
						move.actions[0][2][0] = move.actions[0][2][0].changeOwner( 3);		//	make the segment owned by Tile
						//	a (valid) segment drop is followed by another - it ends when a Man is dropped instead
						move.goTo( 0);
					}
				}
			}
			if (move.mode == 0) {	//	man drop (not pass, but that doesn't work this way, since reserve will be depleted)
				if (move.actions[0][2][0].type == design.getPieceType( "Man")) {	//	defensive
					var newPos = move.actions[0][1][0];
					var fullSegCoverage = getFullSegCoverage( design, board);
					var botPos = design.navigate( board.player, newPos, design.getDirection( "dw"));
					botPos = design.navigate( board.player, botPos, design.getDirection( "dw"));	//	2x down
					if (_.indexOf( fullSegCoverage, botPos) < 0) {
						move.failed = true;	//	only drop on a segment
					}
					else {
						var pieVar = Dagaz.Model.getPieVariant();
						if (pieVar && pieVar > 1) {
							//	drop pieVar singles, optionally stacking them
							if (getReserve( board, 0, 1) == 1 && getReserve( board, 0, 2) == 1) {		//	can only happen once at the start of the game
								//	proper reserve hasn't been set yet
								Dagaz.Model.initManReserve( board, pieVar)
//								_.each( [ 1, 2], function( plr) {
//									var pce = Dagaz.Model.createPiece( 0, plr);	//	Man
//									for (var rsrv = getReserve( board, 0, plr) ; rsrv < pieVar ; rsrv++) {
//										Dagaz.Model.incReserve( board, pce);
//									}
//								});
//								if (getReserve( board, 3, 1) == 0) {	//	check/set virgin reserve too
//									var pce = Dagaz.Model.createPiece( 3, 1);	//	Virgin, Red
//									Dagaz.Model.incReserve( board, pce);
//								}
							}
							
							var target = move.actions[0][1][0];
							var piece = board.getPiece( target);	
							if (piece && piece.player == board.player) {		//	stacking
								var pceHght = Dagaz.Model.getStackHeight( piece);
								move.actions[0][2][0] = Dagaz.Model.pushToBottom( move.actions[0][2][0], pceHght);
							}
							
							if (getReserve( board, 0, board.player) > 1) {
								if (_.some( board.pieces, function( pce) {
											return pce && pce.type == 0;
										})
									) {		//	someone has dropped a man before
									move.goTo( board.player == 1 ? 2 : 4);	//	do more setup
								}
								//	else simply continue -> virgin-type -> more setup
							}
							else {
								if (board.player == 1 && _.some( board.pieces, function( pce) {
																return pce && pce.player == 2 && pce.type == 0;
															})
									) {
									move.goTo( 6);	//	red's setup done && purple man present -> purple normal
								}
							}
						}
						else {	//	no pieVar
							//	drop a stack of two
							move.actions[0][2][0] = Dagaz.Model.pushToBottom( move.actions[0][2][0], 1);
							if (board.player == 1 && _.some( board.pieces, function( pce) {
															return pce && pce.player == 2;
														})
								) {
								move.goTo( 6);	//	red's setup done && purple present -> purple normal
							}
							else {
								move.goTo( board.player == 1 ? 3 : 5)		//	continue normally
							}
							//	fill middle layer with virgin tiles on top of the segments
							//	assuming the tile layer is either completely filled or completely empty ...
							if (board.getPiece( design.navigate( 1, move.actions[0][1][0], design.getDirection( "dw"))) === null) {	//	otherwise already done
								//	make sure this happens on Red's final drop
								if (getReserve( board, 0, board.player) == 1) {	//	the last man is about to get dropped
									var tileType = design.getPieceType( "Virgin");
									var up = design.getDirection( "up");
									_.each( fullSegCoverage, function( pos) {
										move.dropPiece( design.navigate( 1, pos, up), Dagaz.Model.createPiece( tileType, 3), 2);	//	all tiles are 'owned' by Tile
									});
									//	Setting the 'part' to 2 makes the Red Man drop properly,
									//	but it also requires another user action to have all tiles actually drop.
									//	With 'part' is 1, which is the regular way, the drop preview shows the virgin tile 
									//	and the Red Man gets dropped elsewhere :-( which is worse.
									//	Using getFirstDropPiecesOnly/getFirstDropsOnly = true doesn't help.
									//	Putting the Red Man drop last doesn't help.
									//
									//	Adding a (separate) 'random' turn might be better, but would break existing saved games.
									//	Did do 'random' on introducing the pieVariant
								}
							}
						}
					}
				}
			}
			if (move.mode == 4) {	//	virgin drop - only occurs when pieVariant is defined and > 1
				if (move.actions[0][2][0].type == design.getPieceType( "Virgin")) {	//	defensive
					var newPos = move.actions[0][1][0];
					var fullSegCoverage = getFullSegCoverage( design, board);
					var botPos = design.navigate( board.player, newPos, design.getDirection( "dw"));	//	1x down
					if (_.indexOf( fullSegCoverage, botPos) < 0) {
						move.failed = true;	//	only drop on a segment
					}
					else {
						//	fill middle layer with virgin tiles on top of the segments
						//	even the one dropped by Red gets another dropped on
						var tileType = design.getPieceType( "Virgin");
						var up = design.getDirection( "up");
						_.each( fullSegCoverage, function( pos) {
							move.dropPiece( design.navigate( 1, pos, up), Dagaz.Model.createPiece( tileType, 3), 2);	//	all tiles are 'owned' by Tile
						});
					}
				}
			}
		}
	});
	CheckInvariants(board);
}

})();
