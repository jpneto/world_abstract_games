(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "wedgelock-extension") {
     checkVersion(design, name, value);
  }
}

//Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


/*	extend moveToSaveString()
*/
//var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) { 
	//	look for proper piece move action (not the Cell one, nor the move up within in-hand)
	var pceAct = _.find( move.actions, function( act) {
					return isProperPiece( act[2][0]) && isProperPos( act[1][0]);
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
		if (piece.player != board.player || !isProperPiece( piece)) return true;		//	because of helper pieces
		return !notation.match( new RegExp( "^" + piece.type + "[a-z]", "i")) && notation != "";		
	}
}


//	override to mark double pieces of both players
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawDoubleMarkers( view, ctx);
	showMarks( view, ctx);
}

var drawDoubleMarkers = function( view, ctx) {
	var design = view.controller.design;
	var doubles = getDoubles( design, view.controller.getBoard());
	_.each( design.allPlayers(), function( plr) { 		//	soften the display a tad with some transparency
		Dagaz.View.getViewExt( view).drawMarkers( ctx, design.playerNames[ plr] + " Mark2", doubles[ plr], 0.95);
	});
//	view.drawKo(ctx);		//	was drawn before Dagaz.View.showMarks(), but we want it above territory markers
}

//	returns, for each player, the list of positions on which two (proper) pieces are stacked
var getDoubles = function( design, board) {
	if (_.isUndefined( board.allDoubles)) {
		var doubles = [];
		var dw = design.getDirection( "dw");
		_.each( design.allPlayers(), function( plr) {
			doubles[ plr] = _.filter( design.zonePositions( design.getZone( "in-hand-zone"), plr), function( pos) {		//	is top layer only
								var ihBotPos = design.navigate( board.player, pos, dw);
								return isProperPiece( board.getPiece( ihBotPos));		//	when bottom in-hand pos holds a proper piece, there's a double
							});
		
		});
	
		board.allDoubles = doubles;
	}
	return board.allDoubles;
}


//	returns the (right) rotated type
//	given type runs from 0 to 7 !
var rotateType = function( type, steps) {
	if (_.isUndefined( steps)) steps = 1;
	//	does a right-shift of the bits, and tacks the ones 'fallen off' on the high part
	var carry = type & ((1 << steps) - 1);
	return (carry << (3 - steps)) + (type >> steps);
}
Dagaz.Model.rotateType = rotateType;

//	returns true if given piece is a true wedgelock one (so not a helper 'piece')
var isProperPiece = function( piece) {
	return piece != null && isProperPieceType( piece.type);
}
Dagaz.Model.isProperPiece = isProperPiece;

//	returns true if given pos is a true wedgelock-board one (so not an in-hand pos)
var isProperPos = function( pos) {
	return pos != null && pos < Dagaz.View.getViewExt().viewLayers[0].pos.length;		//	should be in first layer
}
Dagaz.Model.isProperPos = isProperPos;

var flipPos = function( pos) {
	return isProperPos( pos) ? (Dagaz.View.getViewExt().viewLayers[0].pos.length - 1 - pos) : null;
}
Dagaz.Model.flipPos = flipPos;


var cellType;
//	returns true if given type denotes a true wedgelock piece
var isProperPieceType = function( type) {
	if (_.isUndefined( cellType)) {
		cellType = Dagaz.Model.getDesign().getPieceType( "Cell");	//	the Pieces sheet 'piece' must be defined immediately following the true pieces
	}
	return type < cellType;
}


//	returns list[by player] of piece count that are still in hand
var countInHand = function( design, board) {
	if (_.isUndefined( board.allInHandCounts)) {
		var cnts = [];
		_.each( design.allPlayers(), function( plr) {
			cnts[ plr] = 0;
			_.each( design.zonePositions( design.getZone( "in-hand-zone"), plr), function( pos) {
				var pce = board.getPiece( pos);
				if (isProperPiece( pce) && pce.player == plr) cnts[ plr]++;
			});
		});
		board.allInHandCounts = cnts;
	}
	return board.allInHandCounts;
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	board.generate( design);
	if (board.moves.length == 0) {
		var ihCnts = countInHand( design, board);
		if (ihCnts[ 0] + ihCnts[ 1] == 0) return 0;		//	draw when all pieces placed => board is full
		return board.player == player ? -1 : 1;			//	otherwise, Last player to make a move (= opponent of board.player) wins
	}
	return checkGoals( design, board, player);
}

})();
