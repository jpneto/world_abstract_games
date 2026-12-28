(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "query-invariant") {
      checkVersion(design, name, value);
  }
}


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);	//	limit to first action only
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
	var design = Dagaz.Model.design;
	var c4Zone = design.getZone( "c4-zone");
	
	if (board.parent) {
		_.each( board.moves, function(move) {
			var target = move.actions[0][1][0];
			if (board.player == board.parent.player) {		//	second drop in a row, so the first must have been in c4zone
				//	limit to (empty!) c4 positions only; 
				if (!design.inZone( c4Zone, board.player, target)) {
					move.failed = true;
				}
			}
			else {
				if (move.mode == 1) {		//	swap-type
					//	look for a (possible) other stone of opponent and flip it
					var otherOppPos = _.find( _.keys( board.pieces), function( pos) {
											return pos != target;
										});
					if (!_.isUndefined( otherOppPos)) {
						move.movePiece( +otherOppPos, +otherOppPos, board.pieces[ otherOppPos].flip());
					}
				}
				else {
					//	continue with a second drop if this is in c4Zone
					if (design.inZone( c4Zone, board.player, target)) {
						move.goTo( board.player + 1);
					}
				}
			}
		});
	}
	else {	//	very first drop
		_.each( board.moves, function(move) {
			//	continue with a second drop if this is in c4Zone
			var target = move.actions[0][1][0];
			if (design.inZone( c4Zone, board.player, target)) {
				move.goTo( 0);
			}
		});
	}
	CheckInvariants(board);
}

})();
