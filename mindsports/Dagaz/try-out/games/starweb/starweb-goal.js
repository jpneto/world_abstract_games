(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "starweb-goal") {
     checkVersion(design, name, value);
  }
}

//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null && board.parent.parent !== null) {
		ssPass = Dagaz.Model.isPass( board.move, board.parent) && Dagaz.Model.isPass( board.parent.move, board.parent.parent);
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for an empty spot
	if (subsequentPass( board)	//	two passes in a row
		|| _.isUndefined( _.find( Dagaz.Model.getAllBoardPositions( design), function( pos) { return board.getPiece( pos) === null}))
			//	or board is full
		) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		//	If scores are equal, the player who placed the second stone on the board wins.
		return (player == (Dagaz.Model.hasSwapped ? 1 : 2)) ? 1 : -1;
	}
	return checkGoals(design, board, player);
}

})();
