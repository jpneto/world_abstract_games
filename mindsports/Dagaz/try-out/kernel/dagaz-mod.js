var Dagaz  = {
  Model:      {},
  View:       {},
  AI:         {},
  KPI:        {},
  Controller: {}
};

(function () {
	//	EvZ: set Dagaz.scriptRoot
	var scripts = document.getElementsByTagName('script');
	Dagaz.scriptRoot = scripts[ scripts.length -1].src.split('/').slice( 0, -2).join('/') + '/'; 	
	//	assuming this script is located one level deeper than the root, slice off 2 (1 level, script name)
//	console.log('Dagaz.scriptRoot', Dagaz.scriptRoot);
	
	//	EvZ: add Dagaz.Util object
	Dagaz.Util = {};
	
	Dagaz.Util.getScriptRoot = function() { return Dagaz.scriptRoot;}
	
})();

Dagaz.Controller.persistense = "none";
Dagaz.Controller.loseRefresh = true;
Dagaz.Controller.randomized  = false;
Dagaz.Controller.noDropIndex = false;
Dagaz.Controller.cyclicDropIndex = false;

Dagaz.Controller.Done = function(board) {}

Dagaz.Controller.go = function(url) {
  window.location = url;
}

Dagaz.KPI.open  = function(scope, stage) {}
Dagaz.KPI.stage = function(stage, scope) {}
Dagaz.KPI.close = function(scope, stage) {}
Dagaz.KPI.set   = function(name, value, scope, stage) {}
Dagaz.KPI.dump  = function() {}

Dagaz.AI.findBot = function(type, params, parent) {
  return parent;
}

Dagaz.AI.isFriend = function(player, opponent) {
  return player == opponent;
}

Dagaz.AI.createContext = function(design) {
  return {
     design: design
  };
}

Dagaz.Model.Determinate = function(moves) {
  return _.chain(moves)
   .map(function(move) {
       return move.determinate();
    })
   .flatten()
   .value();
}

Dagaz.AI.generate = function(ctx, board) {
  if (!_.isUndefined(board.moves)) {
      return board.moves;
  }
  board.generate(ctx.design);
  board.moves = Dagaz.Model.Determinate(board.moves);
  if (!_.isUndefined(Dagaz.Model.PostProcessing)) {
      Dagaz.Model.PostProcessing(board, board.moves);
  }
  return board.moves;
}

Dagaz.AI.reject = function(ctx, move) {
  ctx.childs = _.filter(ctx.childs, function(child) {
      return child.move.toString() != move.toString();
  });
}
