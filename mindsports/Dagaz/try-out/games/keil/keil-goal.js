(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "keil-goal") {
     checkVersion(design, name, value);
  }
}
  
/*	Dagaz.Model.isPass( move, board)
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
	returns true if given move constitutes a pass == a drop on one of the player's own piece
*/
Dagaz.Model.isPass = function( move, board) {             //     catch 'pass' move - important for ko-mod!
	if (_.isUndefined( move) || !move.isDropMove()) return false;
	if (_.isUndefined( board)) return move.isPass();
	var piece = board.getPiece( move.actions[0][1][0]);
	return (piece !== null && piece.player == board.player);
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
	if (subsequentPass( board)	//	two passes in a row
		|| _.isUndefined( _.find( Dagaz.Model.getAllBoardPositions( design), function( pos) { return board.getPiece( pos) === null}))
			//	or board is full
		) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

})();
