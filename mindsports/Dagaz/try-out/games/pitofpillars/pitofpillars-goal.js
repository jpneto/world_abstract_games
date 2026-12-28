(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pitofpillars-goal") {
     checkVersion(design, name, value);
  }
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (board.move && board.move.mode > 1) {		//	otherwise too early in the game
	
		var winner = _.find( design.allPlayers(), function( plr) { 
						var oppon = design.nextPlayer( plr);
						var opponCnt = 0;
						_.each( design.zonePositions( design.getZone( "board-zone"), plr), function( pos) {
							if (design.inZone( design.getZone( "inhand-zones"), plr, pos)) return;	//	exclude this part
							var pce = board.getPiece( pos);
							if (pce !== null && pce.player == oppon && pce.type == 0) opponCnt++;	//	count opponent's stacks
						});
	
						return opponCnt == 0;
					});

		if (!_.isUndefined( winner)) {
			return winner == player ? 1 : -1;
		}
	}
	return checkGoals(design, board, player);
}

})();
