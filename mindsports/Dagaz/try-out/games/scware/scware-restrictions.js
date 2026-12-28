(function() {

Dagaz.Model.WIDTH  = 16;


var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "scware-restrictions") {
     checkVersion(design, name, value);
  }
}

var allOrthoDirections;

Dagaz.Model.allOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		var center = Dagaz.Model.stringToPos( "i9", design);
		allOrthoDirections = _.map( [ "i10", "j9", "i8", "h9"], function( toPos) {
				return design.findDirection( center, Dagaz.Model.stringToPos( toPos, design)); 
			});
	}
	return allOrthoDirections;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
    
	if (_.isUndefined( board.noRestrictionCheck)) {	//	flag to prevent infinite loop
		_.each(board.moves, function(move) {
			if (move.isDropMove() && !move.failed) {
				var newBrd = board.apply( move);
				var normalGroups = Dagaz.Model.getGroups( design, newBrd);
				var alldirsGroups = Dagaz.Model.getGroups( design, newBrd, design.allDirections());
				if (normalGroups[ board.player].length != alldirsGroups[ board.player].length) {
					//	there are diagonal neighbours that don't belong to the same group
					//	we'll allow it only if there's a next move in the turn that makes it legal again
					if (move.mode == 0) {	//	new-type: no next move exists
						move.failed = true;
					}
					else {					//	grow-type
//						newBrd.player = board.player;	//	generate move for current player - should be the case on grow-type
						newBrd.noRestrictionCheck = true;	//	define flag to prevent infinite loop
						newBrd.generate( design);		//	this will call CheckInvariants() again! So danger of infinite loop!
						delete newBrd.noRestrictionCheck;
						//	now look for a move that makes things legal again
						if (_.isUndefined( _.find( newBrd.moves, function(mov2) {
								if (mov2.isDropMove() && !mov2.failed) {
									var newBrd2 = newBrd.apply( mov2);
									var normalGroups2 = Dagaz.Model.getGroups( design, newBrd2);
									var alldirsGroups2 = Dagaz.Model.getGroups( design, newBrd2, design.allDirections());
									if (normalGroups2[ board.player].length == alldirsGroups2[ board.player].length) {
										return true;
									}
								}
								return false;
							}))) move.failed = true;
					}
				}
			}
		});
	}

	CheckInvariants(board);
}

})();
