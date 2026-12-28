(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "cyclix-extension") {
      checkVersion(design, name, value);
  }
}

//	flags to include some indicators in saved move string
Dagaz.Model.saveDroppedType = true;

//	override
Dagaz.Model.pieceToSaveString = function( piece) {
	var name = piece.getType();
	if (name == "Knight") name = "Night";
	return name.charAt(0);
}

//	override if present - OBSOLETE
//if (Dagaz.Model.skipDropsGenerationOnLoad) {
//	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
//				//	ignore first character = dropped type
//		return notation.slice( 1) != Dagaz.Model.posToString( pos, design) && notation != "";
//	}
//}

var getReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return board.reserve[piece][player];
		}
	}
	return null;
}

//	returns the list[by player] of the pieces in hand for each
var getInHand = function( design, board) {
	var inHand = [];
	
	_.each( design.allPlayers(), function( plr) {
		inHand[ plr] = [];
		_.each( _.keys( design.pieceNames), function( type) {
			inHand[ plr][ type] = getReserve( board, type, plr);
		});
	});
	
	return inHand;
}

//	returns true if cnts holds some non-0/null value
var someNotNul = function( cnts) {
	return _.some( cnts , function( cnt) { return cnt;});
}

var Extension = Dagaz.Model.Extension;

Dagaz.Model.Extension = function(board) {
	var design = Dagaz.Model.design;
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {
			var pos = move.actions[0][0][0];
			var piece = board.getPiece(pos);
			if (piece !== null) {
				if (piece.type == 1) {
					//	if can drop from in-hand and not capturing and not moving out of check
					//		give drop move
					if (someNotNul( getInHand( design, board)[ board.player])
						&& board.getPiece( move.actions[0][1][0]) === null
						&& !Dagaz.Model.isAttacked( design, board, pos, board.player)
						) {
						move.goTo( board.player - 1);	//	same player continues with option to re-enter
					}
					else {
						move.dropPiece( pos, Dagaz.Model.createPiece(0, board.player));
					}
				} 
				else {
					piece = board.getPiece( move.actions[0][1][0]);
					if ((piece !== null) && (piece.type == 0)) {		//	target piece is a hole
						move.dropPiece( pos, piece);					//	make a hole on from
					}
				}
			}
			//	have the reserve incremented if a piece gets captured
			pos = move.actions[0][1][0];
			piece = board.getPiece(pos);
			if (piece !== null && piece.type != 0) {
			//          	move.capturePiece( pos);		//	do this in the zrf - doesn't work correctly either
				move.actions.push([ null, null, [{
							  exec: function(obj) {
								  if (!_.isUndefined( obj.reserve)) Dagaz.Model.incReserve( obj, piece);
							  }
						  }], 1]);
			}
		}
	});
	Extension(board);
}


//	---- show in-hand pieces ----

//	cnts lists the in-hand count of each piece
//	if rightAlign, well, align right in the ctx.canvas. otherwise align left
var drawInHand = function( ctx, plrName, cnts, rightAlign) {
	
	var design = Dagaz.Model.getDesign();
	var view = Dagaz.View.getView();
	var x = 0;
	var y = -9;	//	piece images include a big (transparent) border
	if (_.isUndefined(rightAlign)) rightAlign = false;
	
	ctx.clearRect( 0, 0, ctx.canvas.width, ctx.canvas.height);
	
	for (var type = 2 ; type < cnts.length ; type++) {		//	skip hole (0) and king (1) type
		var vwPce = view.piece[ plrName + " " + design.pieceNames[ type]];
		if (rightAlign) {
			x = ctx.canvas.width - vwPce.dx;
		}
		if (cnts[ type]) {
			if (cnts[ type] > 1) {
				ctx.save();
				ctx.globalAlpha = 0.5;
				ctx.drawImage( vwPce.h, x + (rightAlign ? -1 : 1) * 10, y, vwPce.dx, vwPce.dy);
				ctx.restore();
			}
			ctx.drawImage( vwPce.h, x, y, vwPce.dx, vwPce.dy);
		}
		y += vwPce.dy + 1 - 10;		//	piece images include a big (transparent) border
	}
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var inHand = getInHand( app.design, app.board);

	if (document.getElementById( "WhiteInHand") != null) {
		if (someNotNul( inHand[ 1])) {
			drawInHand( WhiteInHand.getContext('2d'), "White", inHand[ 1], true)
			WhiteInHand.style.visibility = 'visible';
		}
		else {
			WhiteInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "BlackInHand") != null) {
		if (someNotNul( inHand[ 2])) {
			drawInHand( BlackInHand.getContext('2d'), "Black", inHand[ 2])
			BlackInHand.style.visibility = 'visible';
		}
		else {
			BlackInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "AllInHand") != null) {
		AllInHand.style.visibility = (someNotNul( inHand[ 1]) || someNotNul( inHand[ 2])) ? 'visible' : 'hidden';

		if (document.getElementById( "MousewheelOffUI") !== null && AllInHand.style.visibility == 'visible') {
			//	keep AllInHand element in place - derived from html values
			AllInHand.style.marginTop = MousewheelOffUI.style.display == 'none' ? '73px' : '12px';
		}
	}
	
	var toMoveText = "to move";
	var tipText = "";
	if (app.board.moves && app.board.moves.length > 0) {
		switch (app.board.moves[0].mode) {
			case 0:		//	in-hand-type
				toMoveText = "to clear/drop";
				tipText = (Dagaz.Controller.mousewheelOff ? "tip: first choose wether to drop (which) in-hand piece" : "tip: turn mouse wheel to choose wether to drop (which) in-hand piece");
				break;
				
			default:
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


})();
