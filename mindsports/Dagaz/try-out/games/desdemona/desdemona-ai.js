(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "desdemona-ai") {
      checkVersion(design, name, value);
  }
}

function Ai(params, parent) {
  this.params = params;
  this.parent = parent;
}

var findBot = Dagaz.AI.findBot;

Dagaz.AI.findBot = function(type, params, parent) {
  if (type == "common") {
      return new Ai(params, parent);
  } else {
      return findBot(type, params, parent);
  }
}

Dagaz.AI.eval = function(design, params, board, player) {
  var r = 0;
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece !== null) {
		   if (piece.type == 0) {		//	pawn/queen
			  //	from Amazons: (relative) mobility - scaled down a bit
			 _.each(design.allDirections(), function(dir) {
				  var p = design.navigate(player, pos, dir);
				  while (p !== null) {
					  if (board.getPiece(p) !== null) break;
					  if (piece.player == player) {
						  r += 0.6;
					  } else {
						  r -= 0.6;
					  }
					  p = design.navigate(player, p, dir);
				  }
			 });
		  }
		  else {						//	stone
		  	//	Desdemona 2021: capturable lines
		  	 var doneOpposites = [];
			 _.each(design.allDirections(), function(dir) {
				  if (_.contains( doneOpposites, dir)) return;		//	otherwise lines get counted twice
				  doneOpposites.push( design.opposite( dir));
				  
				  var p = design.navigate(player, pos, design.opposite( dir));
				  var nxtPce = board.getPiece(p);
//				  if (p === null || (nxtPce !== null && nxtPce.type == 1)) return;		//	pos is not start of a capturable line in direction dir
				  if (p === null || nxtPce !== null) return;		//	pos is not start of a (potentionally) capturable line in direction dir
				  
				  var lineCnt = 1;
				  p = design.navigate(player, pos, dir);
				  while (p !== null) {
					  nxtPce = board.getPiece(p);
					  if (nxtPce === null || nxtPce.type == 0) {	//	end of the capturable line, potentionally
//					  if (nxtPce === null) {	//	end of the capturable line
						  if (piece.player == player) {
							  if (!trappedOpponent( design, board, player))
								  r -= lineCnt;
						  } else {
							  r += lineCnt;
						  }					  	
						  break;
					  }
					  if (nxtPce.player != piece.player) return;	//	end of non-capturable line
//					  lineCnt++;		//	this seems to prevent/discourage actual capture, so just count whole line as 1
					  p = design.navigate(player, p, dir);
				  }
			 });
		  }
      }
  });
  //	Desdemona: include (relative) scores, (not) amplified
  var scores = Dagaz.Model.getScores( design, board);
  r += 1 * (scores[ player] - scores[ design.nextPlayer( player)]);
  return r;
}

//	return true if opponent is completely trapped
var trappedOpponent = function( design, board, player) {
	return !_.some( _.keys( board.pieces), function( pos) {
				var pce = board.pieces[ pos];
				if (pce.player == player || pce.type == 1) return false;		//	looking for opponent's queen 
				return _.some( design.allDirections(), function( dir) {			//	with a liberty
							var npos = design.navigate( player, pos, dir);
							return npos !== null && board.getPiece( npos) === null;
						});
			});
}


Ai.prototype.setContext = function(ctx, board) {
  if (this.parent) {
      this.parent.setContext(ctx, board);
  }
  ctx.board     = board;
  ctx.timestamp = Date.now();
}

Ai.prototype.getMove = function(ctx) {
  ctx.board.moves = Dagaz.AI.generate(ctx, ctx.board);
  if (ctx.board.moves.length == 0) {
      return { done: true, ai: "nothing" };
  }
  if (ctx.board.moves.length == 1) {
      var r = {
           done: true,
           move: ctx.board.moves[0],
           time: Date.now() - ctx.timestamp,
           ai:  "once"
      };
      return r;
  }
  var best = null; var move = null;
  _.each(ctx.board.moves, function(m) {
      var b = ctx.board.apply(m);
      var e = Dagaz.AI.eval(ctx.design, this.params, b, ctx.board.player) * 10;
      e += _.random(0, 9);
      if ((best === null) || (best < e)) {
          best = e;
          move = m;
      }
  });
  if (move !== null) {
      console.log("Move: " + move + "; Eval = " + best);
      return {
           done: true,
           move: move,
           time: Date.now() - ctx.timestamp,
           ai:  "heuristic"
      };
  }
  if (this.parent) {
      return this.parent.getMove(ctx);
  }
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	//	display lags behind after AI's shot or trap, so ...
	if (board.player == 1) {		//	AI has just moved
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	can be fast
	}

	CheckInvariants(board);
}


})();
