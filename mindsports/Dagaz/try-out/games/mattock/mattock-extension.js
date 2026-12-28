(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "mattock-extension") {
      checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);	//	limit to first action only
}


var Extension = Dagaz.Model.Extension;

Dagaz.Model.Extension = function( board) {
	var design = Dagaz.Model.design;
	_.each(board.moves, function( move) {
		if (!move.failed) {
			if (move.mode == 2) {
				var pos = move.actions[0][0][0];
				var target = move.actions[0][1][0];
				if (pos !== target) {
					//	replace source with a Tile
					move.dropPiece( pos, Dagaz.Model.createPiece( 1, board.player));
					//	or: swap places - target must always hold a tile piece - works, but not visually better
//					move.movePiece( target, pos, board.getPiece( target));
				}
			}
		}
	});
	Extension( board);
}

//	*** AI *** not very smart

Dagaz.AI.getEval = function( design, board) {

	if (_.isUndefined( board.eval)) {
		board.generate( design);
		if (board.moves.length == 0) {
			board.eval = -10000;
		}
		else {
			if (board.moves[ 0].mode == 2) {	//	movement-type
				board.eval = board.parent.eval;		//	?? to-do ??
			}
			if (board.moves[ 0].mode == 3) {	//	setup-type
				board.eval = board.parent ? board.parent.eval : 0;		//	?? to-do !!
			}
			else {		//	place...-types: compare number of possible placements - too stupid, although it does like to capture.
				var brdCopy = board.copy();
				brdCopy.player = design.nextPlayer( board.player);		//	simulate the opponent must move
				brdCopy.generate( design);
				board.eval = board.moves.length - brdCopy.moves.length;
			}
		}
	}
	return board.eval;
}

Dagaz.AI.eval = function( design, params, board, player) {
	var r = Dagaz.AI.getEval(design, board);
	if (!Dagaz.AI.isFriend(player, board.player)) {
		r = -r;
	}
	return r;
}


Dagaz.Model.WIDTH  = 13;	//	first dimension!

var boardCenter;
var getBoardCenter = function( design) {
	if (_.isUndefined( boardCenter)) {
		boardCenter = Dagaz.Model.stringToPos( "g7", design)
	}
	return boardCenter;
}

//	returns the distance between two given positions
var getDistance = function( p1, p2) {
	var dx = Dagaz.Model.getX( p1) - Dagaz.Model.getX( p2);
	var dy = Dagaz.Model.getY( p1) - Dagaz.Model.getY( p2);
	return Math.max( Math.abs( dx), Math.abs( dy));
}

Dagaz.AI.heuristic = function( ai, design, board, move) {
	var r = 1;
	if (move.mode != 2) {	//	not movement-type, so place...-types
		//	prefer placing near the center - still stupid play
		r += Dagaz.Model.WIDTH - getDistance( getBoardCenter( design), move.actions[0][1][0]);
	}	
	return r;
}


})();
