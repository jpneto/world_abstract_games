(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "grand-chess-invariant") {
      checkVersion(design, name, value);
  }
}


/*	replace moveToSaveString() - NOT, now generalized
*/
/*
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	add promotion indicator, but only on actual promotion
	var r = moveToSaveString( move, board, 1);	//	take only first 2 actions into the move string
	//	GC usually has only one, but en passant move has two, with the first being a capture, which won't be included in the move string
	var finalAction = move.actions[ move.actions.length - 1];
	if (finalAction[0] !== null && finalAction[1] !== null && finalAction[2] !== null) {
		//	now see if it's an actual promotion
		var pce = board.getPiece( finalAction[0][0]);
		if (pce === null) {		//	the move has been played, so we're in save mode
			if (board.parent !== null) pce = board.parent.getPiece( finalAction[0][0]);
		}
		else {		//	the move has NOT been played, so we're in load mode
		}
		if (pce !== null && pce.type != finalAction[2][0].type) {
			r = r + ":" + finalAction[2][0].getType().charAt(0);
		}
	}
	return r;
}
*/

//	simply flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;


/*	Dagaz.Model.findPiece(design, board, player, type)
	returns the (first) position where a piece of given type and player is found; or null if no such piece
*/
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

/*	(local) checkDirection(design, board, player, pos, dir, leapers, riders)
	starting from given pos, looks for a piece in the given direction dir, 
	and returns true if one is found that's an opponent and is of type given in leapers or riders.
	I.o.w. is the given pos attacked by any of the given leapers or riders.
	It's up to the caller to make sure that dir is actually fitting for the given leapers and riders.
*/
var checkDirection = function(design, board, player, pos, dir, leapers, riders) {
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece !== null) {
      if (piece.player == player) return false;
      return (_.indexOf(leapers, +piece.type) >= 0) || (_.indexOf(riders, +piece.type) >= 0);
  }
  while (piece === null) {
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  if (piece.player == player) return false;
  return _.indexOf(riders, +piece.type) >= 0;
}

/*	(local) checkDirection(design, board, player, pos, o, d, knights)
	starting from given pos, looks for a piece in the given direction o plus d, 
	and returns true if one is found that's an opponent and is of type given in knights.
	I.o.w. is the given pos attacked by any of the given knights.
	It's up to the caller to make sure that o+d is actually fitting for the given knights.
*/
var checkLeap = function(design, board, player, pos, o, d, knights) {
  var p = design.navigate(player, pos, o);
  if (p === null) return false;
  p = design.navigate(player, p, d);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  return (piece.player != player) && (_.indexOf(knights, +piece.type) >= 0);
}

/*	Dagaz.Model.checkPositions(design, board, player, positions)
	returns true if any of the given positions is attacked by any of the opponent's pieces; false otherwise
*/
Dagaz.Model.checkPositions = function(design, board, player, positions) {
  var king   = design.getPieceType("King");
  var pawn   = design.getPieceType("Pawn");
  var rook   = design.getPieceType("Rook");
  var knight = design.getPieceType("Knight");
  var bishop = design.getPieceType("Bishop");
  var queen  = design.getPieceType("Queen");
  var cardinal  = design.getPieceType("Cardinal");
  var marshall  = design.getPieceType("Marshall");
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  for (var i = 0; i < positions.length; i++) {
       var pos = positions[i];
       if (checkDirection(design, board, player, pos, n,  [king], [rook, queen, marshall])) return true;
       if (checkDirection(design, board, player, pos, s,  [king], [rook, queen, marshall])) return true;
       if (checkDirection(design, board, player, pos, w,  [king], [rook, queen, marshall])) return true;
       if (checkDirection(design, board, player, pos, e,  [king], [rook, queen, marshall])) return true;
       if (checkDirection(design, board, player, pos, nw, [king, pawn], [bishop, queen, cardinal])) return true;
       if (checkDirection(design, board, player, pos, ne, [king, pawn], [bishop, queen, cardinal])) return true;
       if (checkDirection(design, board, player, pos, sw, [king], [bishop, queen, cardinal])) return true;
       if (checkDirection(design, board, player, pos, se, [king], [bishop, queen, cardinal])) return true;
       if (checkLeap(design, board, player, pos, n, nw, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, n, ne, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, s, sw, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, s, se, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, w, nw, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, w, sw, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, e, ne, [knight, cardinal, marshall])) return true;
       if (checkLeap(design, board, player, pos, e, se, [knight, cardinal, marshall])) return true;
  }
  return false;
}

/*	(local) changePieces(design, board, move)
	Modifies all actions in the given move in such a way that they all end with a 'promotion'
		to (the same or promotion) piece that has its value '0' set to true.
	(i.o.w. it flags the piece as having moved)
	That's necessary for the castling code, which doesn't apply to Grand Chess anyway.
*/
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

/*	(local) getPiece(board, action)
	returns the piece that's on the given action's from-position, provided it's a move action; null otherwise.
*/
var getPiece = function(board, action) {
  if (action[0] === null) return null;
  if (action[1] === null) return null;
  return board.getPiece(action[0][0]);
}

var checkGoals = Dagaz.Model.checkGoals;

/*	Weird: if the given board doesn't generate a (legal) move, then the current player wins or draws !??!
*/
Dagaz.Model.checkGoals = function(design, board, player) {
  var king = design.getPieceType("King");
  board.generate(design);
  if (board.moves.length == 0) {												//	when no legal moves
      var pos = Dagaz.Model.findPiece(design, board, board.player, king);
//      if (pos === null) return 1;		//	defensive (shouldn't occur), but weird: no King: you win (!?)
      if (pos === null || Dagaz.Model.checkPositions(design, board, board.player, [pos])) {		//	King is attacked?
          return board.player == player ? -1 : 1;
      } else {
          return 0;																//	draw
      }
  }
  return checkGoals(design, board, player);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

  var design = Dagaz.Model.design;
  var king   = design.getPieceType("King");
  var rook   = design.getPieceType("Rook");
  _.each(board.moves, function(move) {
      var b = board.apply(move);
      var list = [];
      var pos  = Dagaz.Model.findPiece(design, b, board.player, king);
      if (pos !== null) {
          list.push(pos);
      }
/* this has to do with castling (rokade) which Grand Chess doesn't have
      if (move.actions.length == 2) {
          var k = getPiece(board, move.actions[0]);
          var r = getPiece(board, move.actions[1]);
          if ((k !== null) && (k.type == king) &&
              (r !== null) && (r.type == rook)) {
              if (k.getValue(0) || r.getValue(0)) {
                  move.failed = true;
              }
              list.push(move.actions[0][0][0]);
              list.push(move.actions[1][1][0]);
          }
      }
      changePieces(design, board, move);
*/
      if (Dagaz.Model.checkPositions(design, b, board.player, list)) {
          move.failed = true;
          return;
      }
  });
  CheckInvariants(board);
}

})();
