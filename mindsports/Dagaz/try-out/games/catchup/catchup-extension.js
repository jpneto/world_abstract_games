(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "catchup-extension") {
     checkVersion(design, name, value);
  }
}
 


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	
	if (Dagaz.Model.countDropsInPly( board) == 1) {	//	so about to drop a second
		_.each(board.moves, function(move) {
			if (move.mode == 0) {	//	second drop (not pass)
				var firstBrd = Dagaz.Model.getBoardExt( board).firstBoard;
				if (firstBrd.parent && firstBrd.parent.move		//	there is a previous ply, that's not the very first
					&& Dagaz.Model.maxGroupSize( Dagaz.Model.getGroups( design, firstBrd)) > Dagaz.Model.maxGroupSize( Dagaz.Model.getGroups( design, Dagaz.Model.getBoardExt( firstBrd.parent).firstBoard))
					) {
					//	previous player increased max group size in his turn
					move.goTo( board.player == 1 ? 4 : 2);		//	current player may drop a third
				}
			}
		});
	}
	CheckInvariants(board);
}


})();
