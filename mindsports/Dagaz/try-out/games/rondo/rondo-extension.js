(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rondo-extension") {
      checkVersion(design, name, value);
  }
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	the final jump (from a multiple) isn't shown, so try this ugly brute force method to clear up.
//	setTimeout( function() { 
//					var view = Dagaz.View.getView(); 
//					view.reInit( view.controller.getBoard()); 
//					view.invalidate();
//						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!
	//	it's even better to code multiple jumps myself (see below), so add-partial is avoided (single jump is all right)

	var design = Dagaz.Model.getDesign();
	
	_.each(board.moves, function(move) {
		if (move.mode == 0) {		//	jump-type
			//	see if player can continue with another jump
			var jumpdir = design.getDirection( "cw");		//	for White; symmetries will translate to proper Black direction
			var nxPos = design.navigate( board.player, move.actions[0][1][0], jumpdir);		//	circular direction, so always good
			var pce = board.getPiece( nxPos);
			if (pce !== null && pce.player != board.player) {	//	opponent's piece
				nxPos = design.navigate( board.player, nxPos, jumpdir);
				if (board.getPiece( nxPos) === null) {	//	so, yes, player can continue with another jump
					move.goTo( board.player - 1);		//	same player takes the next turn
				}
			}
			//	of course, continuation is only allowed with the same piece
			if (board.parent && board.parent.player == board.player) {
				//	move allowed only if it moves the man on the destination of previous move
				if (move.actions[0][0][0] != board.move.actions[0][1][0]) {
					move.failed = true;
				}
				else {		//	allowed, but ...
					//	have we gone round-about?
					for (var brd = board.parent ; brd.parent && brd.parent.player == board.player ; brd = brd.parent) {
						//	_.isEqual() can't compare functions (like in 2nd action's goTo-result), so compare only the 1st action
						if (_.isEqual( brd.move.actions[0], move.actions[0])) {		//	player has done this before in the same ply
							move.failed = true;			//	so we've come around fully which means he'll lose
							break;
						}
					}
					
				}
			}
		}
	});
		
	CheckInvariants(board);
}

})();

