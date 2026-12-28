(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chess960-invariant") {
      checkVersion(design, name, value);
  }
}

//	flags to include some indicators in saved move string
Dagaz.Model.savePromotion = true;

//	override
Dagaz.Model.pieceToSaveString = function( piece) {
	var name = piece.getType();
	if (name == "Knight") name = "Night";
	return name.charAt(0);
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

var checkLeap = function(design, board, player, pos, o, d, knight) {
  var p = design.navigate(player, pos, o);
  if (p === null) return false;
  p = design.navigate(player, p, d);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  return (piece.player != player) && (piece.type == knight);
}

Dagaz.Model.checkPositions = function(design, board, player, positions) {
  var king   = design.getPieceType("King");
  var pawn   = design.getPieceType("Pawn");
  var rook   = design.getPieceType("Rook");
  var knight = design.getPieceType("Knight");
  var bishop = design.getPieceType("Bishop");
  var queen  = design.getPieceType("Queen");
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  for (var i = 0; i < positions.length; i++) {
       var pos = positions[i];
       if (checkDirection(design, board, player, pos, n,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, s,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, w,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, e,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, nw, [king, pawn], [bishop, queen])) return true;
       if (checkDirection(design, board, player, pos, ne, [king, pawn], [bishop, queen])) return true;
       if (checkDirection(design, board, player, pos, sw, [king], [bishop, queen])) return true;
       if (checkDirection(design, board, player, pos, se, [king], [bishop, queen])) return true;
       if (checkLeap(design, board, player, pos, n, nw, knight)) return true;
       if (checkLeap(design, board, player, pos, n, ne, knight)) return true;
       if (checkLeap(design, board, player, pos, s, sw, knight)) return true;
       if (checkLeap(design, board, player, pos, s, se, knight)) return true;
       if (checkLeap(design, board, player, pos, w, nw, knight)) return true;
       if (checkLeap(design, board, player, pos, w, sw, knight)) return true;
       if (checkLeap(design, board, player, pos, e, ne, knight)) return true;
       if (checkLeap(design, board, player, pos, e, se, knight)) return true;
  }
  return false;
}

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

var getPiece = function(board, action) {
	if (_.isUndefined( action)) return null;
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
	var rook   = design.getPieceType("Rook");
	var kingPresent = Dagaz.Model.findPiece(design, board, board.player, king) !== null;
	_.each(board.moves, function(move) {
		if (!kingPresent) {	//	no King
			move.failed = true;
			return;
		}
		var b = board.apply(move);
		var list = [];
		var pos  = Dagaz.Model.findPiece(design, b, board.player, king);
		if (pos !== null) {
			list.push(pos);
		}
		if (move.actions.length == 2) {
			var k_action = _.find( move.actions, function( action) { return action[ 1] !== null && action[ 2][ 0].type == king; });
			var r_action = _.find( move.actions, function( action) { return action[ 1] !== null && action[ 2][ 0].type == rook; });
			var k = getPiece(board, k_action);
			var r = getPiece(board, r_action);
			if ((k !== null) && (k.type == king) &&
				(r !== null) && (r.type == rook)) {
				if (k.getValue(0) || r.getValue(0)) {
					move.failed = true;
					return;
				}
				list.push( k_action[0][0]);
				list.push( r_action[1][0]);
				
				var pce;
				var dir = pos - k_action[0][0];
				if (dir != 0) {
					dir = dir / Math.abs( dir);		//	unity
					//	all squares between the King's start and end positions (s&e are already in list) must not be attacked
					for (var p = k_action[0][0] + dir ; p != pos ; p += dir) {
						list.push( p);
					}
					//	all squares between the King's start and end positions must be empty or hold the Rook
					for (var p = k_action[0][0] + dir ; p != pos ; p += dir) {
						pce = board.getPiece( p);
						if (pce !== null && pce.type != rook) {
							move.failed = true;
							return;
						}
					}
					//	check King's destination (if actually moving)
					pce = board.getPiece( pos);
					if (pce !== null && pce.type != rook) {
						move.failed = true;
						return;
					}
				}
				//	all squares between the Rook's start and end positions must be empty or hold the King
				pos = r_action[1][0];
				dir = pos - r_action[0][0];
				if (dir != 0) {
					dir = dir / Math.abs( dir);		//	unity
					for (var p = r_action[0][0] + dir ; p != pos ; p += dir) {
						pce = board.getPiece( p);
						if (pce !== null && pce.type != king) {
							move.failed = true;
							return;
						}
					}
					//	check Rook's destination (if actually moving)
					pce = board.getPiece( pos);
					if (pce !== null && pce.type != king) {
						move.failed = true;
						return;
					}
				}
			}
		}
		if (Dagaz.Model.checkPositions(design, b, board.player, list)) {
			move.failed = true;
			return;
		}
		changePieces(design, board, move);
	});
	CheckInvariants(board);
}


//	show seed, if applicable

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	if (document.getElementById( "setupSeedWrap") != null) {
		if (Dagaz.Model.setupSeed !== null) {
			document.getElementById( "setupSeed").innerHTML = "" + Dagaz.Model.setupSeed;
			setupSeedWrap.style.visibility = 'visible';
		}
		else {
			setupSeedWrap.style.visibility = 'hidden';
		}
	}
}



})();
