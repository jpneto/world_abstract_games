(function() {

Dagaz.Model.WIDTH  = 8;

Dagaz.View.SHIFT_X = 2;
Dagaz.View.SHIFT_Y = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "squareoff-extension") {
      checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return move.mode == 3 ? moveToSaveString( move, board, 1)		//	for drop-sym-type include second action too
				: moveToSaveString( move, board, 0);				//	rest: limit to first action only
}


var allQuadrants;
//	returns the list of quadrants (= list of positions)
var getAllQuadrants = function( design) {
	if (_.isUndefined( allQuadrants)) {
		allQuadrants =	[ Array.from( design.zonePositions( design.getZone( "tl-zone"), 1))
						, Array.from( design.zonePositions( design.getZone( "tr-zone"), 1))
						, Array.from( design.zonePositions( design.getZone( "br-zone"), 1))
						, Array.from( design.zonePositions( design.getZone( "bl-zone"), 1))
						];
	}
	return allQuadrants;
}

var allHalvesVert;
//	returns the list of HalvesVert (top-bottom) (= list of positions)
var getAllHalvesVert = function( design) {
	if (_.isUndefined( allHalvesVert)) {
		allHalvesVert =	[ getAllQuadrants( design)[0].concat( getAllQuadrants( design)[1])		//	tl- & tr-zone
						, getAllQuadrants( design)[3].concat( getAllQuadrants( design)[2])		//	bl- & br-zone
						];
	}
	return allHalvesVert;
}

var allHalvesHori;
//	returns the list of HalvesHori (left-right) (= list of positions)
var getAllHalvesHori = function( design) {
	if (_.isUndefined( allHalvesHori)) {
		allHalvesHori =	[ getAllQuadrants( design)[0].concat( getAllQuadrants( design)[3])		//	tl- & bl-zone
						, getAllQuadrants( design)[1].concat( getAllQuadrants( design)[2])		//	tr- & br-zone
						];
	}
	return allHalvesHori;
}

//	returns true if given sqr falls completely in 1 quadrant or spans all 4 quadrants
var isValidSquare = function( design, sqr) {
	var qCnt = 0;
	_.each( getAllQuadrants( design), function( quadrant) {
		if (_.intersection( quadrant, sqr).length > 0) qCnt++;
	});

	return qCnt == 1 || qCnt == 4;
}

//	returns the list[by square idx] of valid squares (list of positions) formed by dir1 and dir2 of which cornerPos is a part
var getQuartSquares = function( design, cornerPos, dir1, dir2) {
	var sqrs = [];
	
	var cp1 = design.navigate( 1, cornerPos, dir1);
	var cp2 = design.navigate( 1, cornerPos, dir2);
	var cp12 = cp1;		//	temp
	while (cp1 !== null && cp2 !== null) {
		cp12 = design.navigate( 1, cp12, dir2);		//	is good when cp1 && cp2 are good
		var sqr = [ cornerPos, cp1, cp2, cp12];
		
		if (isValidSquare( design, sqr)) sqrs.push( sqr);
		
		cp1 = design.navigate( 1, cp1, dir1);
		cp2 = design.navigate( 1, cp2, dir2);
		cp12 = design.navigate( 1, cp12, dir1);		//	temp
	}

	return sqrs;
}

var allSquares = [];	//	holds, for each pos, the list[by square idx] of valid squares (list of positions) of which pos is a part

//	returns the list[by square idx] of all valid squares (list of positions) of which cornerPos is a part
var getAllSquares = function( design, cornerPos) {
	if (_.isUndefined( allSquares[ cornerPos])) {
		var n = design.getDirection( "n");
		var w = design.getDirection( "w");
		var s = design.getDirection( "s");
		var e = design.getDirection( "e");
		allSquares[ cornerPos] = [].concat( getQuartSquares( design, cornerPos, n, w)
										,	getQuartSquares( design, cornerPos, w, s)
										,	getQuartSquares( design, cornerPos, s, e)
										,	getQuartSquares( design, cornerPos, e, n)
										);
	}
	return allSquares[ cornerPos];
}

//	returns the list[by square idx] of valid squares (list of positions) that are complete(d)
//	assuming cornerPiece gets dropped on cornerPos
var getCompletedSquares = function( design, board, cornerPos, cornerPiece) {
	var complSqrs = [];
	
	_.each( getAllSquares( design, cornerPos), function( sqr) {
		if (_.every( sqr, function( pos) {
				if (pos == cornerPos) return true;
				var pce = board.getPiece( pos);
				if (pce !== null && pce.player == cornerPiece.player) return true;
				return false;
			})) {
			complSqrs.push( sqr);
		}
	});
	
	return complSqrs;
}

//	returns true if the whole board shows mirrored positions between players, in any of three symmetries
//	optional mirDir may limit to a specific mirror direction
//	optional positions may limit the board positions that are checked
var isSymmetrical = function( design, board, mirDir, positions) {

	if (_.isUndefined( mirDir)) {
		if (_.isUndefined( board.isSymmetrical)) {		//	determine only once for each board
			//	only check the (proper) half of the board for each symmetrie
			board.isSymmetrical = isSymmetrical( design, board, design.getDirection( "mir-hor"), getAllHalvesHori( design)[0]) 
								|| isSymmetrical( design, board, design.getDirection( "mir-ver"), getAllHalvesVert( design)[0]) 
								|| isSymmetrical( design, board, design.getDirection( "mir-dia"), getAllHalvesHori( design)[0]);
		}
		return board.isSymmetrical;
	}

	if (_.isUndefined( positions)) {
		positions = Dagaz.Model.getAllBoardPositions( design);
	}
	
	return _.every( positions, function( pos) {
				var pce = board.getPiece( pos);
				var mPce = board.getPiece( design.navigate( 1, pos, mirDir));
				return	(pce === null && mPce === null)
					||	(pce !== null && mPce !== null && pce.player == design.nextPlayer( mPce.player) && pce.type == mPce.type);
			});
}


//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display lags behind sometimes
//	setTimeout( function() { 
//					var view = Dagaz.View.getView(); 
//					view.reInit( view.controller.getBoard()); 
//					view.invalidate();
//						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();

	var man = design.getPieceType( "Man");
	var marked = design.getPieceType( "ManMarked");
	var man2 = design.getPieceType( "Man2");

	_.each(board.moves, function(move) {
		if (!move.failed) {
			switch (move.mode) {
				case 0:				//	swap-type 
					break;
				
				case 1:				//	drop-type
					if (board.move && board.move.mode == 2) {		//	continuation from swap-sym-type is not allowed
						move.failed = true;
						break;
					}
					var to = move.actions[0][1][0];
					var complSqrs = getCompletedSquares( design, board, to, move.actions[0][2][0]);
					if (complSqrs.length > 0) {
						var markedPce = move.actions[0][2][0].promote( marked);
						move.actions[0][2][0] = markedPce;
						_.each( complSqrs, function( sqr) {
							_.each( sqr, function( pos) {
								if (pos != to) {
									move.movePiece( pos, pos, markedPce);	//	dropPiece() adds unintended drop options
								}
							});
						});
					}
					break;
				
				case 2:				//	swap-sym-type
					//	verify that the board position is symmetrical (1 point symmetrie and 2 line symmetries are possibilities)
					if (!isSymmetrical( design, board)) {
						move.failed = true;
						break;
					}
					move.goTo( board.player + 1);	//	same player continues (with drop-sym-type only!)
					break;
				
				case 3:				//	drop-sym-type
					//	verify previous move was of swap-sym-type
					if (!board.move || board.move.mode != 2) {
						move.failed = true;
						break;
					}
					//	drop an opponents Man after the Man2 drop
					var pos = move.actions[0][1][0];
					var piece = move.actions[0][2][0];
					if (piece !== null && piece.type == man2) {
						move.dropPiece( pos, Dagaz.Model.createPiece( man, design.nextPlayer( piece.player)));
					}
					break;
			}
		}
	
	});
	CheckInvariants(board);
}



//	returns the list[by player] of the score for each = # marked men
var getScores = function( design, board) {
	var scores = [];	
	_.each( design.allPlayers(), function( plr) { scores[ plr] = 0; });
	
	var marked = design.getPieceType( "ManMarked");
	_.each( _.keys( board.pieces), function (pos) {
		var pce = board.pieces[ pos];
		if (pce.type == marked) scores[ pce.player]++;
	});
	
	return scores;
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);
	
	_.each( [ "WhiteCounter", "BlackCounter"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		var plr = i + 1;
		if (cntrElem != null) {
			cntrElem.innerHTML = scores[ plr];
			cntrElem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/squareoff/images/" + cntrName.charAt(0).toLowerCase() + "man.png)";
		} 
	});
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when current player has no moves
	board.generate( design);
	if (board.moves && board.moves.length == 0) {
		var scores = getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon]) return 1;
		if (scores[ player] < scores[ oppon]) return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}


})();
