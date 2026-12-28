(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "multiplicity-goal") {
     checkVersion(design, name, value);
  }
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for the last empty spot (was: none); count empty spots
	//	mod: stop when count > 1
	var freeCnt = 0;
	if (!_.some( Dagaz.Model.getAllBoardPositions( design), function( pos) { 
					if (board.getPiece( pos) === null) freeCnt++;
					return freeCnt > 1;
				})
		) {
		//	found 1 (or less) free spots
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

})();
