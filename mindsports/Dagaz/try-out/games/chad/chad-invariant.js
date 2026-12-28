(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chad-invariant") {
      checkVersion(design, name, value);
  }
}

//Dagaz.Model.allow3foldKo = true;	//	3-fold Ko is allowed, but results in draw - see checkGoals()

var findPiece = function( design, board, player, type) {
  for (var p = 0; p < design.positions.length; p++) {
       var piece = board.getPiece( p);
       if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
           return p;
       }
  }
  return null;
}

var isAttackedFrom = function( design, board, player, pos, dir, riders) {
  var p = design.navigate( player, pos, dir);
  while (p !== null) {
      piece = board.getPiece( p);
      if (piece !== null) {
          if (piece.player == player) return false;
          return _.indexOf( riders, +piece.type) >= 0;
      }
      p = design.navigate( player, p, dir);
  }
  return false;
}

//	returns true if pos is attacked by a piece of player's opponent
//	walls and castles are not considered
var isAttacked = function( design, board, player, pos) {
	var attacked = false;
	
	var n  = design.getDirection("n");  var w  = design.getDirection("w");
	var s  = design.getDirection("s");  var e  = design.getDirection("e");
	var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
	var ne = design.getDirection("ne"); var se = design.getDirection("se");
	var rook = design.getPieceType("Rook");
	var queen = design.getPieceType("Queen");
	
	if (isAttackedFrom( design, board, player, pos, n, [ rook, queen]) ||
	   isAttackedFrom( design, board, player, pos, s, [ rook, queen]) ||
	   isAttackedFrom( design, board, player, pos, w, [ rook, queen]) ||
	   isAttackedFrom( design, board, player, pos, e, [ rook, queen]) ||
	   isAttackedFrom( design, board, player, pos, nw, [ queen]) ||
	   isAttackedFrom( design, board, player, pos, ne, [ queen]) ||
	   isAttackedFrom( design, board, player, pos, sw, [ queen]) ||
	   isAttackedFrom( design, board, player, pos, se, [ queen])) {
	   attacked = true;
	}
	return attacked;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      if ((move.actions.length > 0) && (move.actions[0][0] !== null)) {
//          var pos = move.actions[0][0][0];
//          var target = move.actions[0][1][0];
//          var piece = board.getPiece(pos);
          var b = board.apply(move);
          var kingp = findPiece( design, b, board.player, design.getPieceType("King"));
          if (kingp === null) {
              move.failed = true;
              return;
          }
		  if (isAttacked( design, b, board.player, kingp)) {
              move.failed = true;
              return;
		  }
      }
  });
  CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
//	if (board.parent && !_.isUndefined( board.parent.ko)) {
//		if (board.move && board.move.actions.length > 0 && board.move.actions[0][1] !== null) {
//			if (_.indexOf( board.parent.ko, board.move.actions[0][1][0]) >= 0) {
//				//	3-fold was detected and played
//				return 0;
//			}
//		}
//	}
	board.generate(design);
	if (board.moves.length == 0) {
		var pos = findPiece(design, board, board.player, design.getPieceType("King"));
//		if (pos === null) return 1;
		return (pos === null || isAttacked( design, board, board.player, pos)) ? (board.player == player ? -1 : 1) : 0;
	}
	return checkGoals(design, board, player);
}

})();
