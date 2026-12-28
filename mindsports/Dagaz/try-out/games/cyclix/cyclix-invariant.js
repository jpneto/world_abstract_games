(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "cyclix-invariant") {
      checkVersion(design, name, value);
  }
}

var findPiece = function(design, board, player, type) {
  var positions = design.allPositions();
  for (var i = 0; i < positions.length; i++) {
       var piece = board.getPiece(positions[i]);
       if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
           return positions[i];
       }
  }
  return null;
}

var checkDirection = function(design, board, player, pos, dir, leapers, riders) {
  var hole = design.getPieceType("Hole");
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  var piece = board.getPiece(p);
  while (piece !== null && piece.type == hole) {	//	skip holes
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  if (piece !== null) {
      if (piece.player == player) return false;
      return (_.indexOf(leapers, +piece.type) >= 0) || (_.indexOf(riders, +piece.type) >= 0);
  }
  while ((piece === null) || (piece.type == hole)) {	//	skip empty
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  if (piece.player == player) return false;
  return _.indexOf(riders, +piece.type) >= 0;
}

var checkLeap = function(design, board, player, pos, o, d, leaper) {
  var p = design.navigate(player, pos, o);
  if (p === null) return false;
  p = design.navigate(player, p, d);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  return (piece.player != player) && (piece.type == leaper);
}

var isAttacked = function(design, board, pos, player) {
  var design = Dagaz.Model.design;
  var king  = design.getPieceType("King");
  var rook   = design.getPieceType("Rook");
  var bishop = design.getPieceType("Bishop");
  var knight = design.getPieceType("Knight");
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  if (checkDirection(design, board, player, pos, n,  [king],  [rook])) return true;
  if (checkDirection(design, board, player, pos, s,  [king],  [rook])) return true;
  if (checkDirection(design, board, player, pos, w,  [king],  [rook])) return true;
  if (checkDirection(design, board, player, pos, e,  [king],  [rook])) return true;
  if (checkDirection(design, board, player, pos, nw, [king], [bishop])) return true;
  if (checkDirection(design, board, player, pos, ne, [king], [bishop])) return true;
  if (checkDirection(design, board, player, pos, sw, [king], [bishop])) return true;
  if (checkDirection(design, board, player, pos, se, [king], [bishop])) return true;
  if (checkLeap(design, board, player, pos, n, nw, knight)) return true;
  if (checkLeap(design, board, player, pos, n, ne, knight)) return true;
  if (checkLeap(design, board, player, pos, s, sw, knight)) return true;
  if (checkLeap(design, board, player, pos, s, se, knight)) return true;
  if (checkLeap(design, board, player, pos, w, nw, knight)) return true;
  if (checkLeap(design, board, player, pos, w, sw, knight)) return true;
  if (checkLeap(design, board, player, pos, e, ne, knight)) return true;
  if (checkLeap(design, board, player, pos, e, se, knight)) return true;
  return false;
}
//	make global
Dagaz.Model.isAttacked = isAttacked;


Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var king  = design.getPieceType("King");
	var kingInCheck = false;
	var pos = findPiece( design, board, board.player, king);
	if (pos !== null && isAttacked(design, board, pos, board.player)) {
		kingInCheck = true;
		_.each(board.moves, function(move) {
			if (move.mode == 2) {		//	disallow sliding over holes
				move.failed = true;
			}
		});
	}
	_.each(board.moves, function(move) {
		if (_.isUndefined( move.failed) || !move.failed) {
			if (move.actions.length > 0) {
				if ((board.parent && board.parent.player == board.player)
						&& board.move.actions[0][2][0].type == king) {		//	last move was my King's
					if (move.mode != 0) {		//	only in-hand-type move allowed (re-enter or drop hole)
						move.failed = true;
						return;
					}
				}
				else if ((move.actions[0][0] !== null) && (move.actions[0][1] !== null)) {
					var b = board.apply(move);
					pos = findPiece(design, b, board.player, king);
					if ((pos === null) || isAttacked(design, b, pos, board.player)) {
						move.failed = true;
						return;
					}
				} 
				else if (move.mode == 0) {		//	defensive; in-hand-type move only allowed when last move was my King's
					move.failed = true;
					return;
				}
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
	board.generate(design);
//	if (board.moves.length == 1 && board.moves[ 0].isPass()) {		//	forced pass - not always anymore
	if (board.moves.length == 0) {		//	can only happen when king in check
		var pos = findPiece(design, board, board.player, design.getPieceType("King"));
//		if (pos === null) return 1;
		if (pos === null || isAttacked( design, board, board.player, pos)) return board.player == player ? -1 : 1;	//	defensive; stalemate doesn't exist
	}
	return checkGoals(design, board, player);
}

})();
