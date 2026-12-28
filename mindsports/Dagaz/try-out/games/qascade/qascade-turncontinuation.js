(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "qascade-turncontinuation") {
     checkVersion(design, name, value);
  }
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();

	//	This is a new trick to control the order of the turns.
	//	It requires a recent zrf-model.js (later than July 15, 2019)
  
	_.each(board.moves, function(move) {
		if (move.mode == 0 && !move.failed) {	//	bound-type
			//	check if there's room for a free-type move after this one.
			var nextBrd = board.apply( move);
			if (_.some( Dagaz.Model.getAllTopBoardPositions( design), function( pos) {
					//	look for an occupied neighbor position - if none found, we have a good spot for a free-type move
					return !_.some( Dagaz.Model.getAllHexDirections( design), function( dir) {
							var p = design.navigate( board.player, pos, dir);
							if (p === null) return false;
							return nextBrd.getPiece( p) !== null;
						});
				})) {
				//	good spot for a free-type move
				if (board.player == 1) {	//	White
					move.goTo( 0);	//	White free
				}
			}
			else {
				//	NO good spot for a free-type move
				if (board.player == 2) {	//	Black
					move.goTo( 6);	//	White place
				}
			}
		}
	});

  CheckInvariants(board);
}

})();
