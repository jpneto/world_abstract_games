(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "multiplicity-turncontinuation") {
     checkVersion(design, name, value);
  }
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();

	//	This is a new trick to control the order of the turns.
	//	It requires a recent zrf-model.js (later than July 15, 2019)
  
	_.each(board.moves, function(move) {
		if (move.failed) return;
		if (move.mode == 0) {	//	bound-type
			//	check if there's room for a free-type move after this one.
			var nextBrd = board.apply( move);
			if (_.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {
					//	look for an occupied neighbor position - if none found, we have a good spot for a free-type move
					return !_.some( design.allDirections(), function( dir) {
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
				if (board.player == 2) {	//	Red
					move.goTo( 5);	//	White play
				}
			}
		}
		else if (move.mode == 1) {	//	free-type
			if (Dagaz.Model.getRulesVariant() == 'nosof') {		//	no one-sticking-one-free
				move.goTo( 4);		//	Red play
			}
		}
	});

  CheckInvariants(board);
}

})();
