(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "inertia-goal") {
     checkVersion(design, name, value);
  }
}

//Dagaz.Model.allow3foldKo = true;	//	3-fold Ko is allowed, but results in draw - see checkGoals()


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	
	if (board.move && !board.move.isDropMove()) {	//	otherwise not past the placement phase
		var groups  = Dagaz.Model.getGroups( design, board);
		var grpCnt = [];
		_.each( design.allPlayers(), function( plr) { grpCnt[ plr] = groups[ plr].length});
		
		var playerCnt = grpCnt[ player];
		var opponCnt = grpCnt[ design.nextPlayer( player)];
		
		if (playerCnt == 1) {
			return opponCnt == 1 ? 0 : 1;
		}
		else {
			if (opponCnt == 1) return -1;
		}

//		if (board.parent && !_.isUndefined( board.parent.ko)) {
//			if (board.move && board.move.actions.length > 0 && board.move.actions[0][1] !== null) {
//				if (_.indexOf( board.parent.ko, board.move.actions[0][1][0]) >= 0) {
//					//	3-fold was detected and played
//					return 0;
//				}
//			}
//		}

	}
	
	return checkGoals(design, board, player);
}

})();
