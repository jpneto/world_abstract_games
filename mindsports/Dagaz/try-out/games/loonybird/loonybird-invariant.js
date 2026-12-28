(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "loonybird-invariant") {
      checkVersion(design, name, value);
  }
}

//	flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;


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

var notPlayZonePoss;

var isNotInPlayZone = function( design, player, pos) {
	if (_.isUndefined( notPlayZonePoss)) {
		notPlayZonePoss = _.difference( design.allPositions(), Array.from( design.zonePositions( design.getZone( "play-zone"), player)));
	}
	return _.indexOf( notPlayZonePoss, pos) >= 0;
}

var checkDirection = function(design, board, player, pos, dir, leapers, riders) {
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  if (isNotInPlayZone( design, player, p)) return false;
  var piece = board.getPiece(p);
  if (piece !== null) {
      if (piece.player == player) return false;
      return (_.indexOf(leapers, +piece.type) >= 0) || (_.indexOf(riders, +piece.type) >= 0);
  }
  while (piece === null) {
      p = design.navigate(player, p, dir);
      if (p === null) return false;
	  if (isNotInPlayZone( design, player, p)) return false;
      piece = board.getPiece(p);
  }
  if (piece.player == player) return false;
  return _.indexOf(riders, +piece.type) >= 0;
}

var checkLeap = function(design, board, player, pos, o, d, knights) {
  var p = design.navigate(player, pos, o);
  if (p === null) return false;
  if (isNotInPlayZone( design, player, p)) return false;
  p = design.navigate(player, p, d);
  if (p === null) return false;
  if (isNotInPlayZone( design, player, p)) return false;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  return (piece.player != player) && (_.indexOf(knights, +piece.type) >= 0);
}

Dagaz.Model.checkPositions = function(design, board, player, positions) {
  var king   = design.getPieceType("King");
  var pawn   = design.getPieceType("Pawn");
  var knightrook   = design.getPieceType("KnightRook");
  var bishoprook   = design.getPieceType("BishopRook");
  var bishopknight = design.getPieceType("BishopKnight");
  var rookknight = design.getPieceType("RookKnight");
  var knightbishop = design.getPieceType("KnightBishop");
  var rookbishop = design.getPieceType("RookBishop");
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  for (var i = 0; i < positions.length; i++) {
       var pos = positions[i];
       if (checkDirection(design, board, player, pos, n,  [king], [knightrook, bishoprook])) return true;
       if (checkDirection(design, board, player, pos, s,  [king], [knightrook, bishoprook])) return true;
       if (checkDirection(design, board, player, pos, w,  [king], [knightrook, bishoprook])) return true;
       if (checkDirection(design, board, player, pos, e,  [king], [knightrook, bishoprook])) return true;
       if (checkDirection(design, board, player, pos, nw, [king, pawn], [knightbishop, rookbishop])) return true;
       if (checkDirection(design, board, player, pos, ne, [king, pawn], [knightbishop, rookbishop])) return true;
       if (checkDirection(design, board, player, pos, sw, [king], [knightbishop, rookbishop])) return true;
       if (checkDirection(design, board, player, pos, se, [king], [knightbishop, rookbishop])) return true;
       if (checkLeap(design, board, player, pos, n, nw, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, n, ne, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, s, sw, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, s, se, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, w, nw, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, w, sw, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, e, ne, [bishopknight, rookknight])) return true;
       if (checkLeap(design, board, player, pos, e, se, [bishopknight, rookknight])) return true;
  }
  return false;
}

/*	not needed, because there's no castling
var changePieces = function(design, board, move) {
  _.each(move.actions, function(action) {
      var piece = null;
      if (action[0] !== null) {
          piece = board.getPiece(action[0][0]);
      } else {
          piece = board.getPiece(action[1][0]);
      }
      if (action[2] !== null) {
          piece = action[2][0];
      }
      if (piece !== null) {
          piece = piece.setValue(0, true);
      }
      action[2] = [ piece ];
  });
}
*/

var getPiece = function(board, action) {
  if (action[0] === null) return null;
  if (action[1] === null) return null;
  return board.getPiece(action[0][0]);
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  var king = design.getPieceType("King");
  board.generate(design);
  if (board.moves.length == 0) {
      var pos = Dagaz.Model.findPiece(design, board, board.player, king);
//      if (pos === null) return 1;
      if (pos === null || Dagaz.Model.checkPositions(design, board, board.player, [pos])) {
          return board.player == player ? -1 : 1;
      } else {
          return 0;
      }
  }
  return checkGoals(design, board, player);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  var king   = design.getPieceType("King");
//  var rook   = design.getPieceType("Rook");
  _.each(board.moves, function(move) {
      var b = board.apply(move);
      var list = [];
      var pos  = Dagaz.Model.findPiece(design, b, board.player, king);
      if (pos !== null) {
          list.push(pos);
      }
//	there's no castling
//      if (move.actions.length == 2) {
//          var k = getPiece(board, move.actions[0]);
//          var r = getPiece(board, move.actions[1]);
//          if ((k !== null) && (k.type == king) &&
//              (r !== null) && (r.type == rook)) {
//              if (k.getValue(0) || r.getValue(0)) {
//                  move.failed = true;
//              }
//              list.push(move.actions[0][0][0]);
//              list.push(move.actions[1][1][0]);
//          }
//      }
//
      if (Dagaz.Model.checkPositions(design, b, board.player, list)) {
          move.failed = true;
          return;
      }
//      changePieces(design, board, move);
  });
  CheckInvariants(board);
}

})();
