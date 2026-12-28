(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "migong-extension") {
     checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


/*	extend moveToSaveString()
*/
//var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {             //     catch pass move; catch swap move
	if (Dagaz.Model.isPass( move)) return "";
	if (move.mode == 1) return "Swap";
	//	look for proper piece move action (not the Cell one)
	var pceAct = _.find( move.actions, function( act) {
					return isProperPiece( act[2][0]);
				});
	//	piece.getType() returns its full name, like "P23", which here always equals 'P'+type! So forget the 'P'.
	return pceAct[2][0].type + Dagaz.Model.posToString( pceAct[1][0]);
}


//	override if present
if (Dagaz.Model.skipMovesGenerationOnLoad) {
	Dagaz.Model.skipMovesGenerationOnLoad = function( design, board, pos, notation) {
		//	return true (skip generation for pos) if notation doesn't start with the type of piece on pos, nor is a pass
		var piece = board.getPiece( pos);
		if (!piece) return false;			//	defensive
//		if (notation == "Swap") return piece.type > 63;	//	works, but ...
		if (notation == "Swap") return piece.type > 63 || _.indexOf( Dagaz.Model.getAllPlayPositions( design), +pos) < 0;	//	only generate for the one in-play!
		if (piece.player != board.player || piece.type > 63) return true;		//	because of shared pieces == true and helper pieces
//		return !notation.startsWith( piece.type) && notation != "";		
		return !notation.match( new RegExp( "^" + piece.type + "[a-z]", "i")) && notation != "";	//	marginally quicker
	}
}

////	override if present
//if (Dagaz.Model.skipDropsGenerationOnLoad) {
//	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
//		//	return true (skip generation for pos) if (swap-)notation doesn't start with the opponent's type of piece on pos, nor is a pass
//
//		return false;	//	only the swap is a drop move, so simply don't skip any drop, 
//						//	or (when swap isn't catched in moveToSaveString()) ...
//
////		var piece = board.getPiece( pos);
////		return piece !== null && !notation.startsWith( Dagaz.Model.invertType( piece.type)) && notation != "";
//	}
//}


//	returns the piece type that signifies a 180 degree turn 
//	given type runs from 0 to 63 !
var flipType = function( type) {
//	var swapPt = 1 << 3;
	return ((type / 8) | 0) + (type % 8) * 8;
}
Dagaz.Model.flipType = flipType;


//	returns true if given piece is a true Migong one (so not a helper 'piece')
var isProperPiece = function( piece) {
	return piece != null && isProperPieceType( piece.type);
}
Dagaz.Model.isProperPiece = isProperPiece;

var piecesSheetType;
//	returns true if given type denotes a true Migong piece
var isProperPieceType = function( type) {
	if (_.isUndefined( piecesSheetType)) {
		piecesSheetType = Dagaz.Model.getDesign().getPieceType( "Pieces");	//	the Pieces sheet 'piece' must be defined immediately following the true pieces
	}
	return type < piecesSheetType;
}


const ZSHIFT = 6;		//	# bit positions to shift left for the z-pieces bit to store in piece.type
const TYPEBITS = (1 << ZSHIFT) - 1;		//	bit mask for type (0-63) part in piece.type

/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/
Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
	var isSaved = false;
	if (_.indexOf(view.threat, pos) >= 0) {
	  ctx.save();
	  ctx.globalAlpha = Dagaz.View.THREAT_ALPHA;
	  isSaved = true;
	}
	
	var dx = 0;
	var value = null;
	if (Dagaz.Model.showBlink && (_.indexOf(view.current, pos) >= 0)) {
		dx = blink;
		blink = -blink;
	}
	if (isProperPiece( model)) {
//		var top = 0;	//	only 1 row in sheet
		var top = model.type >> ZSHIFT;	//	2 rows in sheet: regular pieces and z/border-pieces
		//	determine piece type to show == to offset x in images sheet
		var displayType = model.type & TYPEBITS;	//	trim z-piece bit
		if (Dagaz.View.boardIsFlipped) displayType = flipType( displayType);
		//	clip the proper piece image from the sheet attached to the Pieces 'piece'
		var piecesSheet = view.piece[ model.getOwner() + " Pieces"];
		ctx.drawImage( piecesSheet.h, displayType * piece.dx, top * piece.dy, piece.dx, piece.dy, x + dx, y, piece.dx, piece.dy);
	}
	else {
		ctx.drawImage( piece.h, x + dx, y, piece.dx, piece.dy);
	}
	
	if (isSaved) {
	  ctx.restore();
	}
}

/*
//	returns list[by player] of piece count that are still in hand
var countInHand = function( design, board) {
	var cnts = [];
	_.each( design.allPlayers(), function( plr) {
		cnts[ plr] = 0;
		_.each( design.zonePositions( design.getZone( "in-hand-zone"), plr), function( pos) {
			var pce = board.getPiece( pos);
			if (pce !== null && pce.player == plr) cnts[ plr]++;
		});
	});
	return cnts;
}
*/

//	returns list[by player] of positions count
var countPositions = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		cnts[ plr] = 0;
		_.each( grpList, function( posList) {
			cnts[ plr] += posList.length;
		});
	});
	return cnts;
}

/*	now in migong-cascading-score.js
//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	var groups = Dagaz.Model.getGroups( design, board);
	var onBoardCnt = countPositions( groups);
	var inHandCnt = countInHand( design, board);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = onBoardCnt[ plr] - inHandCnt[ plr] + 63;		//	baseline to 0 (Dominions)
	});
	
	return scores;
}
*/

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	if (document.getElementById( "BlueScore") != null) BlueScore.innerHTML = scores[ 1];
	if (document.getElementById( "YellowScore") != null) YellowScore.innerHTML = scores[ 2];
}


//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null && !_.isUndefined( board.parent.move)) {
		ssPass = Dagaz.Model.isPass( board.move) && Dagaz.Model.isPass( board.parent.move);
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	if (subsequentPass( board)) {	//	two passes in a row		
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = Dagaz.Model.opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		//	if tied, whoever made the last move loses.
		return board.player == player ? 1 : -1;
	}
	return checkGoals( design, board, player);
}

})();
