(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexsygo-goal") {
     checkVersion(design, name, value);
  }
}
  
/*	Dagaz.Model.isPass( move, board)
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
	returns true if given move constitutes a pass (of a turn) == a drop on one of the player's own pieces (as the first move in a turn)
					don't consider a pass on further growing as passing a turn
*/
Dagaz.Model.isPass = function( move, board) {             //     catch 'pass' move
	if (_.isUndefined( move) || !move.isDropMove()) return false; 		//	this excludes the forced pass (new-type w/o actions) ending each growing turn
	if (_.isUndefined( board)) return move.isPass();
	var piece = board.getPiece( move.actions[0][1][0]);
	return (piece !== null && piece.player == board.player 		//	drop on one of player's own pieces
			&& (board.parent == null || board.player != board.parent.player));	//	as first move in a turn
}

//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null && board.parent.parent !== null) {
		ssPass = Dagaz.Model.isPass( board.move, board.parent) && Dagaz.Model.isPass( board.parent.move, board.parent.parent);
	}
	return ssPass;
}


//	holds all valid positions
//var allBoardPositions;

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	
//	var iBoardZone = design.getZone( "board-zone");
//	if (_.isUndefined( allBoardPositions)) allBoardPositions = design.zonePositions( iBoardZone, 1);

	//	look for an empty spot
	if (subsequentPass( board)	//	two passes in a row
//		|| _.isUndefined( _.find( allBoardPositions, function( pos) { return board.getPiece( pos) === null}))
//			//	or board is full - impossible in HexSygo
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
