(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "yarishogi-invariant") {
      checkVersion(design, name, value);
  }
}

//	flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;

//	adjust common shogi invariant
Dagaz.Model.setImmobilesOnBackrank( [ "Pawn", "Bishop", "Knight"]);
Dagaz.Model.setImmobilesOnSecondBackrank( []);	//	none


var findPiece = function(design, board, player, type) {
  for (var p = 0; p < design.positions.length; p++) {
       var piece = board.getPiece(p);
       if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
           return p;
       }
  }
  return null;
}

var isDefined = function(board, pos, target) {
  var r = false;
  _.each(board.moves, function(move) {
      if (!r && (move.actions.length > 0) && (move.actions[0][0] !== null) && (move.actions[0][1] !== null)) {
          if ((move.actions[0][0][0] != pos) && (move.actions[0][1][0] == target)) r = true;
      }
  });
  return r;
}

var notPlayZonePoss;

var isNotInPlayZone = function( design, player, pos) {
	if (_.isUndefined( notPlayZonePoss)) {
		notPlayZonePoss = _.difference( design.allPositions(), Array.from( design.zonePositions( design.getZone( "play-zone"), player)));
	}
	return _.indexOf( notPlayZonePoss, pos) >= 0;
}

var isAttackedFrom = function(design, board, player, pos, dir, steppers, riders) {
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  if (isNotInPlayZone( design, player, p)) return false;
  var piece = board.getPiece(p);
  if (piece !== null) {
      if (piece.player == player) return false;
      if (_.indexOf(steppers, +piece.type) >= 0) return true;
      if (_.indexOf(riders, +piece.type) >= 0) return true;
      return false;
  }
  p = design.navigate(player, p, dir);
  while (p !== null && !isNotInPlayZone( design, player, p)) {
      piece = board.getPiece(p);
      if (piece !== null) {
          if (piece.player == player) return false;
          return _.indexOf(riders, +piece.type) >= 0;
      }
      p = design.navigate(player, p, dir);
  }
  return false;
}

var isKnightAttacked = function(design, board, player, pos, o, d, leapers) {
  var p = design.navigate(player, pos, o);
  if (p === null) return false;
  if (isNotInPlayZone( design, player, p)) return false;
  p = design.navigate(player, p, d);
  if (p === null) return false;
  if (isNotInPlayZone( design, player, p)) return false;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  if (piece.player == player) return false;
  return _.indexOf(leapers, +piece.type) >= 0;
}

//	returns true if pos is attacked by a piece of player's opponent
//	if doKing, then add check on attack from (opponent's) King, otherwise do not
var isAttacked = function(design, board, player, pos, doKing) {
	var attacked = false;
	if (_.isUndefined( doKing)) doKing = false;
	
	var n  = design.getDirection("n");  var w  = design.getDirection("w");
	var s  = design.getDirection("s");  var e  = design.getDirection("e");
	var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
	var ne = design.getDirection("ne"); var se = design.getDirection("se");
	
	if (isAttackedFrom(design, board, player, pos, n, [ (doKing ? design.getPieceType("King") : -1), design.getPieceType("Pawn"), design.getPieceType("PawnP"), design.getPieceType("KnightP"), design.getPieceType("BishopP")], [ design.getPieceType("Knight"), design.getPieceType("Bishop"), design.getPieceType("Rook"), design.getPieceType("RookP")]) ||
	   isAttackedFrom(design, board, player, pos, s, [ (doKing ? design.getPieceType("King") : -1)], [ design.getPieceType("PawnP"), design.getPieceType("KnightP"), design.getPieceType("BishopP"), design.getPieceType("RookP")]) ||
	   isAttackedFrom(design, board, player, pos, w, [ (doKing ? design.getPieceType("King") : -1), design.getPieceType("KnightP"), design.getPieceType("BishopP")], [design.getPieceType("Rook"), design.getPieceType("RookP")]) ||
	   isAttackedFrom(design, board, player, pos, e, [ (doKing ? design.getPieceType("King") : -1), design.getPieceType("KnightP"), design.getPieceType("BishopP")], [design.getPieceType("Rook"), design.getPieceType("RookP")]) ||
	   isAttackedFrom(design, board, player, pos, nw, [ (doKing ? design.getPieceType("King") : -1), design.getPieceType("Bishop"), design.getPieceType("PawnP"), design.getPieceType("KnightP"), design.getPieceType("BishopP")], []) ||
	   isAttackedFrom(design, board, player, pos, ne, [ (doKing ? design.getPieceType("King") : -1), design.getPieceType("Bishop"), design.getPieceType("PawnP"), design.getPieceType("KnightP"), design.getPieceType("BishopP")], []) ||
	   isAttackedFrom(design, board, player, pos, sw, [ (doKing ? design.getPieceType("King") : -1)], []) ||
	   isAttackedFrom(design, board, player, pos, se, [ (doKing ? design.getPieceType("King") : -1)], [])) {
	   attacked = true;
	}
	if (isKnightAttacked(design, board, player, pos, n, nw, [design.getPieceType("Knight")]) ||
	   isKnightAttacked(design, board, player, pos, n, ne, [design.getPieceType("Knight")])) {
	   attacked = true;
	}
	return attacked;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      if ((move.actions.length > 0) && (move.actions[0][0] !== null)) {
          var pos = move.actions[0][0][0];
          var target = move.actions[0][1][0];
          var piece = board.getPiece(pos);
          var b = board.apply(move);
          var king = findPiece(design, b, board.player, design.getPieceType("King"));
          if (king === null) {
              move.failed = true;
              return;
          }
		  if (isAttacked( design, b, board.player, king, true)) {
              move.failed = true;
              return;
		  }
      }
  });
  CheckInvariants(board);
}

})();
