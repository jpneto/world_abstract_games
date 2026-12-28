(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "xiago-turncontinuation") {
     checkVersion(design, name, value);
  }
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	
	if (!board.parent || board.player != board.parent.player) {		//	at start of ply ...
		_.each(board.moves, function(move) {
			if (!move.failed) {
				if (move.actions[0][0] === null) {					//	on drop move (can also be a pass) ...
					move.goTo( board.player == 1 ? 2 : 0);			//	skip the next drop
				}
			}
		});
	}

	CheckInvariants(board);
}

})();
