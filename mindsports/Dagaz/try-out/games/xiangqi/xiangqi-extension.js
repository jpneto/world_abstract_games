(function() {

Dagaz.AI.AI_FRAME      = 3000;
Dagaz.AI.getForcedMove = Dagaz.AI.getChessForcedMove;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "xiangqi-extension") {
     checkVersion(design, name, value);
  }
}

var flipBoard = Dagaz.View.flipBoard;

Dagaz.View.flipBoard = function() {
	flipBoard();
	
	if (Dagaz.View.boardIsFlipped !== null) {
		//	flip all piece images too
		var view = Dagaz.View.getView();
		var design = Dagaz.Model.getDesign();
		var done = [];
		_.each( _.keys( view.piece), function( vwPceName) {
			if (_.indexOf( done, vwPceName) >= 0) return;
			var pceNameParts = vwPceName.match( /(.+) (.+)/);	//	result[0] holds complete match
			var playerName = pceNameParts[ 1];
			var typeName = pceNameParts[ 2];
			if (typeName) {
				var flipTypeName = Dagaz.Model.getFlipTypeName( design, typeName);
				if (typeName != flipTypeName) {
					var vwFlipPceName = playerName + " " + flipTypeName;
					//	now swap image elements
					var tmph = view.piece[ vwPceName].h;
					view.piece[ vwPceName].h = view.piece[ vwFlipPceName].h;
					view.piece[ vwFlipPceName].h = tmph;
					done.push( vwFlipPceName);
				}
				done.push( vwPceName);
			}
		});

		Dagaz.Controller.updateMSGameInfo();
	}
}


Dagaz.Model.allow3foldKo = true;	//	3-fold Ko is allowed, but results in draw - see checkGoals()

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (board.parent && !_.isUndefined( board.parent.ko)) {
		if (board.move && board.move.actions.length > 0 && board.move.actions[0][1] !== null) {
			if (_.indexOf( board.parent.ko, board.move.actions[0][1][0]) >= 0) {
				//	3-fold was detected and played
				return 0;
			}
		}
	}
	board.generate(design);
	if (board.moves.length == 0) {
		return board.player == player ? -1 : 1;		//	stalemate always a loss for the stalemated player
	}
	return checkGoals(design, board, player);
}

//	--- original ---

Dagaz.AI.eval = function(design, params, board, player) {
  var r = 0;
  var pawn = design.getPieceType("Pawn");
  var cannon  = design.getPieceType("Cannon");
  var enemy   = design.getZone("enemy");
  positions = _.filter(design.allPositions(), function(pos) {
      return board.getPiece(pos) !== null;
  });
  _.each(positions, function(pos) {
      var piece = board.getPiece(pos);
      var v = design.price[piece.type];
      if ((piece.type == cannon) && (positions.length > 16)) {
          v++;
      }
      if ((piece.type == pawn) && design.inZone(enemy, piece.player, pos)) {
          v++;
      }
      if (piece.player != player) {
         v = -v;
      }
      r += v;
  });
  return r;
}

var findGeneral = function(design, board, player) {
  var general   = design.getPieceType("General");
  var fortress  = design.getZone("fortress");
  if (fortress !== null) {
      var positions = design.zones[fortress][player];
      for (var i = 0; i < positions.length; i++) {
           var piece = board.getPiece(positions[i]);
           if ((piece !== null) && (piece.type == general) && (piece.player == player)) {
               return positions[i];
           }
      }
  }
  return null;
}

var checkDirection = function(design, board, player, pos, dir, pawn, rook, general, cannon) {
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if ((piece !== null) && (piece.type == pawn) && (piece.player != player)) return true;
  while (piece == null) {
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  if ((piece.player != player) && ((piece.type == rook) || (piece.type == general))) return true;
  p = design.navigate(player, p, dir);
  if (p === null) return false;
  piece = board.getPiece(p);
  while (piece == null) {
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  return (piece.player != player) && (piece.type == cannon);
}

var checkKnight = function(design, board, player, pos, d, o, knight) {
  var p = design.navigate(player, pos, d);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece !== null) return false;
  p = design.navigate(player, p, o);
  if (p === null) return false;
  piece = board.getPiece(p);
  if (piece == null) return false;
  return (piece.player != player) && (piece.type == knight);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design  = board.game.design;
  var general = design.getPieceType("General");
  var pawn = design.getPieceType("Pawn");
  var knight   = design.getPieceType("Knight");
  var rook = design.getPieceType("Rook");
  var cannon  = design.getPieceType("Cannon");
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  _.each(board.moves, function(move) {
      var b = board.apply(move);
      var pos = findGeneral(design, b, board.player);
      if ((pos === null) ||
          checkDirection(design, b, board.player, pos, n, pawn, rook, general, cannon) ||
          checkDirection(design, b, board.player, pos, w, pawn, rook, general, cannon) ||
          checkDirection(design, b, board.player, pos, e, pawn, rook, general, cannon) ||
          checkDirection(design, b, board.player, pos, s, null, rook, general, cannon) ||
          checkKnight(design, b, board.player, pos, nw, n, knight) ||
          checkKnight(design, b, board.player, pos, nw, w, knight) ||
          checkKnight(design, b, board.player, pos, ne, n, knight) ||
          checkKnight(design, b, board.player, pos, ne, e, knight) ||
          checkKnight(design, b, board.player, pos, se, s, knight) ||
          checkKnight(design, b, board.player, pos, se, e, knight) ||
          checkKnight(design, b, board.player, pos, sw, s, knight) ||
          checkKnight(design, b, board.player, pos, sw, w, knight)) {
          move.failed = true;
      }
  });
  CheckInvariants(board);
}

})();
