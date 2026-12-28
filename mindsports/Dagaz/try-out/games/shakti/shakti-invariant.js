(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "shakti-invariant") {
      checkVersion(design, name, value);
  }
}

Dagaz.Model.findPiece = function(design, board, player, type) {
  var positions = design.allPositions();
  for (var i = 0; i < positions.length; i++) {
       var piece = board.getPiece(positions[i]);
       if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
           return positions[i];
       }
  }
  return null;
}

//	returns true if given pos is 'seen' by an enemy piece
var isChecked = function(design, board, player, pos) {
	if (pos === null) return false;
	var hole = design.getPieceType("Hole");
	//	look for a neighboring (skipping over holes) enemy piece in any direction
	return _.some( design.allDirections(), function(dir) {
			var p = design.navigate(player, pos, dir);
			while (p !== null) {
				var piece = board.getPiece( p);
				if (piece === null) return false;
				if (piece.type != hole) return piece.player != player;
				p = design.navigate(player, p, dir);
			}
			return false;
		});
}


Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var king = design.getPieceType("King");
	var kingInCheck = false;
	var pos = Dagaz.Model.findPiece( design, board, board.player, king);
	if (pos !== null && isChecked(design, board, board.player, pos)) {
		kingInCheck = true;
		_.each(board.moves, function(move) {
			if (move.mode == 1) {		//	slide-king
				move.failed = true;
			}
		});
	}
	_.each(board.moves, function(move) {
		if (_.isUndefined( move.failed) || !move.failed) {
			var nxBoard = board.apply( move);
			pos = Dagaz.Model.findPiece( design, nxBoard, board.player, king);
			if (pos === null || isChecked( design, nxBoard, board.player, pos)) {
				move.failed = true;		//	can't leave my King in check (or absent)
			}
		}
	});
	if (!kingInCheck && _.every( board.moves, function( move) { return move.failed; })) {
		//	no valid move, but king not in check
		board.moves = [ Dagaz.Model.createMove( 0)];	//	force pass, which in effect skips turn
	}
	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  var king = design.getPieceType("King");
  board.generate(design);
//  if (board.moves.length == 0 || (board.moves.length == 1 && board.moves[0].isPass())) {		//	pass-turn forced, remember - not always anymore
  if (board.moves.length == 0) {		//	can only happen when king in check
      var pos = Dagaz.Model.findPiece(design, board, board.player, king);
//      if (pos === null) return 1;
      if (pos === null || isChecked( design, board, board.player, pos)) {		//	defensive
          return board.player == player ? -1 : 1;
      } else {
//          return 0;		stalemate does not apply in Shakti
      }
  }
  return checkGoals(design, board, player);
}

})();
