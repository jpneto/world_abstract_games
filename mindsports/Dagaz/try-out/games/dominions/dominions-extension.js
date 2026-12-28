(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "dominions-extension") {
     checkVersion(design, name, value);
  }
}


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {             //     catch pass move
	if (Dagaz.Model.isPass( move)) return "";
	//	look for proper piece move action (not the Cell one and not the flips (= move in-place))
	var pceAct = _.find( move.actions, function( act) {
					return isProperPiece( act[2][0]) && act[0][0] != act[1][0];
				});
   return pceAct[2][0].getType() + Dagaz.Model.posToString( pceAct[1][0]);
}


//	override if present
if (Dagaz.Model.skipMovesGenerationOnLoad) {
	Dagaz.Model.skipMovesGenerationOnLoad = function( design, board, pos, notation) {
		//	return true (skip generation for pos) if notation doesn't start with the type name of piece on pos, nor is a pass
		var piece = board.getPiece( pos);
		if (!piece) return false;			//	defensive
		if (piece.player != board.player || piece.type > 63) return true;		//	because of shared pieces == true and helper pieces
		return !notation.match( new RegExp( "^" + piece.getType() + "[a-z]", "i")) && notation != "";		
	}
}


//	returns the piece type that signifies a 180 degree turn 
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
		piecesSheetType = Dagaz.Model.getDesign().getPieceType( "Pieces");	//	the Pieces sheet 'piece' must be immediately following the true pieces
	}
	return type < piecesSheetType;
}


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
	if (model && isProperPiece( model)) {
		//	determine piece type to show == to offset x in images sheet
		var displayType = Dagaz.View.boardIsFlipped ? flipType( model.type) : model.type;
		var top = 0;	//	only 1 row in sheet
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


//	returns list[by player 1 and 2] of piece count that are still in hand
var countInHand = function( design, board) {
	if (_.isUndefined( board.allInHandCounts)) {
		var cnts = [];
	//	_.each( design.allPlayers(), function( plr) {
		_.each( [ 1, 2], function( plr) {
			cnts[ plr] = 0;
			_.each( design.zonePositions( design.getZone( "in-hand-zone"), plr), function( pos) {
				var pce = board.getPiece( pos);
				if (pce !== null && pce.player == plr) cnts[ plr]++;
			});
		});
		board.allInHandCounts = cnts;
	}
	return board.allInHandCounts;
}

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

//	returns the list[by player 1 and 2] of the score for each
Dagaz.Model.getScores = function( design, board) {
	if (_.isUndefined( board.allScores)) {
		var scores = [];
		var groups = Dagaz.Model.getGroups( design, board);
		var onBoardCnt = countPositions( groups);
		var inHandCnt = countInHand( design, board);
	
	//	_.each( design.allPlayers(), function( plr) {
		_.each( [ 1, 2], function( plr) {
			scores[ plr] = onBoardCnt[ plr] - inHandCnt[ plr] + 63;		//	baseline to 0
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
	//	look for an empty spot
	if (subsequentPass( board)	//	two passes in a row
		|| (!_.some( countInHand( design, board), function( cnt) { return cnt > 0; }))	//	nothing in hand
		) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = Dagaz.Model.opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

})();
