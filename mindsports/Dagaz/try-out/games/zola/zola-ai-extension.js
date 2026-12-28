(function() {

Dagaz.AI.AI_FRAME      = 2000;
Dagaz.AI.MIN_DEEP      = 6;

var MAX_FORCED_FACTOR  = 2;

var strictMode = false;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "zola-ai-extension") {
     checkVersion(design, name, value);
  }
}


Dagaz.AI.heuristic = function(ai, design, board, move) {
  var r = 1;
  var piece = null;
  _.each(move.actions, function(a) {
      if (a[0] !== null) {
          if (piece === null) {
              piece = board.getPiece(a[0][0]);
          }
          if (a[1] !== null) {
//	Loca:              if ((piece.type == 0) && design.inZone(0, board.player, a[1][0])) r += 1000;
				//	some position scoring, like the further away one is from the center, the better (?)
				//	however, one shouldn't prevent all capturing
				//	So carefully, see how this goes first:
              var target = board.getPiece(a[0][0]);
              if (target !== null) {
                  r += design.price[target.type];
			  }
          } else {		//	can't occur in Zola
              var target = board.getPiece(a[0][0]);
              if (target !== null) {
                  r += design.price[target.type];
              }
          }
      }
  });
  return r;
}

/*
var allForwardDirections;
var getForwardDirections = function( design) {
	if (_.isUndefined( allForwardDirections)) allForwardDirections = [ design.getDirection( "nw"), design.getDirection( "ne")];
	return allForwardDirections;
}

//	slows AI down terribly !?!
Dagaz.AI.isForced = function(design, board, move) {

  if (_.isUndefined(move.isForced)) {
      move.isForced = false;
      var b = board.apply(move);	//	?? so isForced() determines if the next move will be forced
      var c = 0;
//      _.each(design.allPositions(), function(pos) {
      _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
          var piece = b.getPiece(pos);
          if ((piece !== null) && (piece.player == b.player)) {
              _.each( piece.type == 0 ? getForwardDirections( design) : design.allDirections(), function(dir) {
              		var p;
              		//	skip empty positions, since it's all long capture
                   for (p = design.navigate( b.player, pos, dir) ; p !== null && b.getPiece( p) === null ; p = design.navigate( b.player, p, dir)) ;
                   if (p !== null) {
                       piece = b.getPiece(p);
                       if ((piece !== null) && (piece.player != b.player)) {
                            p = design.navigate(b.player, p, dir);
                            if ((p !== null) && (b.getPiece(p) === null)) {
                            	//	forced only if no choice after jump, i.o.w. empty spot is followed by occupied spot (or board edge)
	                            p = design.navigate(b.player, p, dir);
	                            if ((p === null) || (b.getPiece(p) !== null)) c++;
                            };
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
*/

var allPositionBonuses;

var getPositionBonus = function( design, pos) {
	if (_.isUndefined( allPositionBonuses)) {
		allPositionBonuses = [];
		_.each( Dagaz.Model.getAllBoardPositions( design), function( p) {
//			allPositionBonuses[ p] = Math.sqrt( Dagaz.Model.getCDist( design, p));
			allPositionBonuses[ p] = Dagaz.Model.getCDist( design, p);
		});
	}
	
	return allPositionBonuses[ pos];
}

Dagaz.AI.getEval = function(design, board) {

	if (_.isUndefined(board.eval)) {
		board.eval = 0;
		//      _.each(design.allPositions(), function(pos) {
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece !== null) {
				var v = design.price[piece.type];
				var bonus = 6;
				var posStr = Dagaz.Model.posToString( +pos, design);
				//	maybe this is the place to score the position as a whole
				bonus += getPositionBonus( design, pos);
		  
				v += bonus;
				if (!Dagaz.AI.isFriend( board.player, piece.player)) {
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


})();
