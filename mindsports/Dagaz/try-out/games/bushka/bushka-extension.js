(function() {

Dagaz.AI.AI_FRAME      = 2000;
Dagaz.AI.MAX_DEEP      = 1;

var MAX_FORCED_FACTOR  = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "bushka-extension") {
     checkVersion(design, name, value);
  }
}

/*	from Fanorona: 

Dagaz.AI.heuristic = function(ai, design, board, move) {
  var r = 1;
  _.each(move.actions, function(a) {
      if ((a[0] !== null) && (a[1] === null)) {
           var piece = board.getPiece(a[0][0]);
           if (piece !== null) {
               r += design.price[piece.type];
           }
      }
  });
  return r;
}

Dagaz.AI.isForced = function(design, board, move) {
  if (_.isUndefined(move.isForced)) {
      move.isForced = false;
      var b = board.apply(move);
      var c = 0;
      _.each(design.allPositions(), function(pos) {
          var piece = b.getPiece(pos);
          if ((piece !== null) && (piece.player == b.player)) {
              _.each(design.allDirections(), function(dir) {
                   var p = design.navigate(b.player, pos, dir);
                   if (p !== null) {
                       piece = b.getPiece(p);
                       if (piece === null) {
                           p = design.navigate(b.player, p, dir);
                           if (p !== null) {
                               piece = b.getPiece(p);
                               if ((piece !== null) && (piece.player != b.player)) c++;
                           }
                       } else {
                           p = design.navigate(0, pos, dir);
                           if ((p !== null) && (piece.player != b.player) && (b.getPiece(p) === null)) c++;                       
                       }
                   }
              });
          }
      });
      if ((c > 0) && (c <= MAX_FORCED_FACTOR)) {
          move.isForced = true;
      }
  }
  return move.isForced;
}

Dagaz.AI.getEval = function(design, board) {
  if (_.isUndefined(board.eval)) {
      board.eval = 0;
      _.each(design.allPositions(), function(pos) {
          var piece = board.getPiece(pos);
          if (piece !== null) {
              var v = design.price[piece.type];
              var bonus = 8;
              if (_.indexOf([19, 29, 11, 21, 31, 13, 23, 33, 15, 25], +pos) >= 0) {
                  bonus -= 4;
              }
              if (_.indexOf([27, 9, 37, 39, 41, 43, 1, 3, 5, 7, 35, 17], +pos) >= 0) {
                  bonus -= 3;
              }
              if (_.indexOf([36, 0, 44, 8], +pos) >= 0) {
                  bonus -= 5;
              }
              v += bonus;
              if (!Dagaz.AI.isFriend(board.player, piece.player)) {
                  v = -v;
              }
              board.eval += v;
          }
      });
  }
  return board.eval;
}

Dagaz.AI.eval = function(design, params, board, player) {
  var r = Dagaz.AI.getEval(design, board);
  if (!Dagaz.AI.isFriend(player, board.player)) {
      r = -r;
  }
  return r;
}
*/


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;

	_.each( board.moves, function( move) {
		if (move.mode == 0) {		// phalanx-bump-type - has no parts
			var from = null;
			var to   = null;
			var pos  = null;
			_.each( move.actions, function( action) {		//	assuming there's one of each
				if ((action[0] !== null) && (action[1] !== null)) {
					from = action[0][0];
					to = action[1][0];
				}
				if ((action[0] !== null) && (action[1] === null)) {
					pos = action[0][0];
				}
			});
			var dir = design.findDirection( to, pos);	//	should be next to each other
			if ((pos === null) || (dir === null)) {		//	defensive - should not occur
				move.failed = true;
				return;
			}
			var piece = board.getPiece( pos);			//	first/regular captured piece
			if (piece !== null && piece.type == 0) {	//	only Man can be head of phalanx
				while (pos !== null) {
					pos = design.navigate( 1, pos, dir);		//	take care not to use symmetry direction of Black
					if (pos !== null) {
						piece = board.getPiece( pos);
						if (piece === null || piece.player == board.player || piece.type != 0) {		//	looking for opponent's Man only
							pos = null;
							break;
						}
						move.capturePiece( pos);
					}
				}
			}
		}
	});
	CheckInvariants(board);
}

})();
