(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pitofpillars-turncontinuation") {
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
			//	instead of allPositions we only want to look at positions from the board-zone = full hex board
			//	it's the same for both players
			if (!_.some( design.zonePositions( design.getZone( "board-zone"), board.player), function( pos) {
					//	look for an occupied neighbor position - if none found, we have a good spot for a free-type move
					if (design.inZone( design.getZone( "inhand-zones"), board.player, pos)) return false;	//	exclude this part
					return !_.some( Dagaz.Model.allOrthoDirections( design), function( dir) {
							var p = design.navigate( board.player, pos, dir);
							if (p === null) return false;
							return nextBrd.getPiece( p) !== null;
						});
				})) {
				//	NO good spot for a free-type move
				if (board.player == 2) {	//	Red
					move.goTo( 6);	//	White play
				}
			}
			else {
				//	good spot for a free-type move
				if (board.player == 1) {	//	White
					move.goTo( 0);	//	White free
				}
			}
		}
		else if (move.mode == 2 || move.mode == 3) {	//	play-type or inhand-type
			//	see if there's a pillar of current player on the board (after playing this move); if not, skip that move
			var nextBrd = board.apply( move);
			if (!_.some( design.zonePositions( design.getZone( "board-zone"), board.player), function( pos) {
					var pce = nextBrd.getPiece( pos);
					return pce !== null && pce.type == 1 && pce.player == board.player;
				})) {
				move.goTo( board.player == 1 ? 4 : 6);
			}				
		}
	});

  CheckInvariants(board);
}

})();
