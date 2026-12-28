(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "qascade-invariant") {
     checkVersion(design, name, value);
  }
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;

	if (board.move && board.move.mode == 4) {		//	played move is of twist type = drop
		//	the (final) capture of the arrow wasn't effectuated on-screen, so use this re-display trick
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	even 250 was too short when checkGoals() does a generate (some, unrelated, Stones isn't drawn then)
	}
	
	_.each( board.moves, function(move) {
		if (move.mode == 4) {	//	opt-twist-type
			//	add a final capture
			//	ms-mobile-manager's MousewheelOffUI doesn't work properly with this move.capturePiece():
			//		MoveList.prototype.setPosition() will include all twist moves because of their capture's position,
			//		while only the moves of chosen type (ac/cc) should be included.
			//		In effect, ac is always dropped (first in the list), even if cc is chosen in the no-mouse UI.
//			move.capturePiece( move.actions[0][1][0]);	//	first action is the twist-arrow drop
			//	replace with exec trick, so setPosition() doesn't recognize the action as a capture
			move.actions.push([ null, null, [{
								  exec: function(obj) {
									  if (!_.isUndefined( obj.reserve)) { 	//	obj is a board
											obj.capturePiece( move, move.actions[0][1][0])	//	first action is the twist-arrow drop
									  }
								  }
							  }], 1]);
		}
	});

	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when current player has no moves = board is full on placement
//	board.generate( design);					//	takes (too much) time
//	if (board.moves && board.moves.length == 0) {
	//	look for an empty spot, but only when previous move wasn't a placement
	if (board.move && board.move.mode > 2
		&& !_.some( Dagaz.Model.getAllTopBoardPositions( design), function( pos) { return board.getPiece( pos) === null})) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

})();
