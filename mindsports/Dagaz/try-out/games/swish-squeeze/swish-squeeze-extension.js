(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "swish-squeeze-extension") {
      checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()

var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
	var savStr = "";
	var bead = Dagaz.Model.getDesign().getPieceType("Bead");
	switch (move.mode) {
		case 0:			//	setup-type
			savStr = moveToSaveString( move, board);		//	save all to distinguish between White and Black rook
			break;
		case 1:			//	first-or-color-type
			if (move.actions[0][2][0].type == bead) {	//	Black chose first move
				savStr = "First";
				break;	//	only when Black did _not_ chose color
			}
		case 2:			//	color-type
			savStr = board.getPiece( move.actions[0][1][0]).getOwner();		//	the color dropped on
			break;
		case 3:			//	regular-type		-> game specific invariant
			savStr = moveToSaveString( move, board, 0);		//	save first action (0) only
			break;
	}
	return savStr;
}


//	returns for each player the piece type count on given board
var getPieceCount = function( design, board) {
	var pceCnt = [];
	_.each( design.allPlayers(), function( plr) {
		pceCnt[ plr] = [];
		_.each( _.range( design.pieceNames.length), function( type) { pceCnt[ plr][ type] = 0; });
	});
	var pce;
	_.each( _.keys( board.pieces), function( pos) {
		pce = board.pieces[ pos];
		pceCnt[ pce.player][ pce.type]++;
	});
	return pceCnt;
}


//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	//	display shows ghosting on the first true move of each piece, after using dropPiece() to do all flipping
	//	it seems using movePiece() resolves that issue, _and_ prevents the move-list to get confused
	//	still some display lagging occurs, so ... 
	if (board.move && _.contains( [ 1, 2], board.move.mode)) {		//	played move is of (first-or-)color-type => possible flipping
		//	limiting this trick to specific moves prevents display flicker on others.
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 250);		//	well, reInit and invalidate together seems to do the trick :-!
	}
	
	var design = Dagaz.Model.design;

	var rook = design.getPieceType("Rook");
	var rook2 = design.getPieceType("Rook2");
	var bead = design.getPieceType("Bead");
		
	_.each( board.moves, function( move) {
		if (!move.failed) {
			switch (move.mode) {
				case 0:			//	setup-type
					var piece = move.actions[0][2][0];
					if (move.actions.length == 1) {		//	move is not already extended
						var pos = move.actions[0][1][0];
						if (piece !== null && piece.type == rook2) {
							piece = Dagaz.Model.createPiece( rook, design.nextPlayer( piece.player));
							move.dropPiece( pos, piece);
						}
					}
					var brd = board.apply( move);
					var nxtPieceCnt = getPieceCount( design, brd);
					if ((nxtPieceCnt[ 1][ rook] > 3) || (nxtPieceCnt[ 2][ rook] > 3) || (nxtPieceCnt[ 1][ bead] > 19)) {
						move.failed = true;
					}
					else if ((nxtPieceCnt[ 1][ rook] < 3) || (nxtPieceCnt[ 2][ rook] < 3) || (nxtPieceCnt[ 1][ bead] < 19)) {
						move.goTo( 0);	//	continue setup
					}
					break;

				case 1:			//	first-or-color-type
					if (move.actions[0][2][0].type == rook) {	//	Black chose color
						move.goTo( 4);		//	White (to move first with) regular-type
						//	make sure Black's reserve bead count starts off at 0
						move.actions.push([ null, null, [{
								  exec: function(obj) {
									  if (!_.isUndefined( obj.reserve)) Dagaz.Model.decReserve( obj, Dagaz.Model.createPiece( bead, board.player));
								  }
							  }], 1]);
					}
					else {
						break;	//	only when Black did _not_ chose color
					}

				case 2:			//	color-type
					var target = move.actions[0][1][0];
					var piece = board.getPiece( target);	
					if (piece.player != board.player) {
						//	flip all rooks
						_.each( _.keys( board.pieces), function( pos) {
							piece = board.pieces[ pos];
							if (piece.type == rook && pos != target) {	//	target is already 'flipped'
								move.movePiece( +pos, +pos, piece.flip(), 1);		//	dropPiece() interferes with the key move drop
							}
						});
					}
					break;

//				case 3:			//	regular-type		-> game specific invariant
//					break;
			}
		}
	});

	CheckInvariants(board);
}


var getReserve = function( board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined( board.reserve[ piece])) {
		if (!_.isUndefined( board.reserve[ piece][ player])) {
			return board.reserve[ piece][ player];
		}
	}
	return null;
}


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	var scores = [ 0];	//	dummy value for player 0
	var bead = design.getPieceType("Bead");
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = getReserve( board, bead, plr);
	});
	
	return scores;
}
//	make global
Dagaz.Model.getScores = getScores;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var design = app.design;
	var board = app.board;
	
	if (document.getElementById( "ScoresWrap") != null) {
		if (board.move && board.move.mode > 0) {		//	make sure we're past setup
			var scores = getScores( design, board);

			if (document.getElementById( "WhiteScore") != null) {
				WhiteScore.innerHTML = scores[ 1];
				WhiteScore.style.color = scores[ 1] < 10 ? "#ffcc66" :  "#66ff66";
				WhiteScore.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/swish-squeeze/images/bead.png)";
			}
			if (document.getElementById( "BlackScore") != null) {
				BlackScore.innerHTML = scores[ 2];
				BlackScore.style.color = scores[ 2] < 10 ? "#bbbbbb" :  "#66ff66";
				BlackScore.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/swish-squeeze/images/bead.png)";
			}
			ScoresWrap.style.visibility = "visible";
		}
		else {
			ScoresWrap.style.visibility = "hidden";
		}
	}
	
	var toMoveText = "to move";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 0:			//	setup-type
				toMoveText = "to setup";
				tipText = "tip: turn mouse wheel to choose which rook to drop.";
				break;
			case 1:			//	first-or-color-type
				toMoveText = "to choose<br />color or<br />first move";
				tipText = "tip: click a bead to choose first to move, or a rook to choose that color.<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(actually, your color never changes, instead positions will be swapped)";
				break;
			case 2:			//	color-type
				toMoveText = "to choose<br />color";
				tipText = "tip: click a rook to choose that color.<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(actually, your color never changes, instead positions will be swapped)";
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	if (board.move && board.move.mode > 0) {		//	make sure we're past setup
		var scores = Dagaz.Model.getScores( design, board);
		if (scores[ player] >= 10) {
			return 1;
		} else if (scores[ design.nextPlayer( player)] >= 10) {
			return -1;
		}
	}
	return checkGoals(design, board, player);
}


})();
