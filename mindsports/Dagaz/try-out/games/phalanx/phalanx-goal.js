(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "phalanx-goal") {
     checkVersion(design, name, value);
  }
}
  
/*	Dagaz.Model.isPass( move, board)
	input	move		ZrfMove object
	returns true if given move constitutes a pass
*/
Dagaz.Model.isPass = function( move) {             //     catch 'pass' move
	if (!move) return false;
	return move.isPass() || _.indexOf( [ 3, 5], move.mode) >= 0;
}

//	returns true if both players passed in succession
//	which means four(!) passes in a row were made, since both the grow and move phase must be passed
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.parent && board.parent.parent && board.parent.parent.parent && board.parent.parent.parent.parent && board.parent.parent.parent.parent.parent) {
		ssPass = Dagaz.Model.isPass( board.move) && Dagaz.Model.isPass( board.parent.move) && board.parent.player == board.parent.parent.player 	//	last player's ply (remember: board.parent.player has played board.move)
				&& Dagaz.Model.isPass( board.parent.parent.move) && Dagaz.Model.isPass( board.parent.parent.parent.move) && board.parent.parent.parent.player == board.parent.parent.parent.parent.player	//	other player's ply
				&& board.parent.parent.parent.parent.player != board.parent.parent.parent.parent.parent.player;	//	no other moves in other player's ply 
	}
	return ssPass;
}



var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {

	if (subsequentPass( board)) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon]) return 1;
		if (scores[ player] < scores[ oppon]) return -1;
		return 0;
	}

	return checkGoals(design, board, player);
}

})();
