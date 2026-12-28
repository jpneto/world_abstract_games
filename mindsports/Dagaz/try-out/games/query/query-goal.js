(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "query-goal") {
     checkVersion(design, name, value);
  }
}


var c4Directions;
var c4Zone;

var posDirections = [];
//	returns the directions that are valid for the given position
var getPosDirections = function( design, pos) {
	if (_.isUndefined( posDirections[ pos])) {
		if (_.isUndefined( c4Directions)) c4Directions = [ design.getDirection( "n"), design.getDirection( "s") , design.getDirection( "e"), design.getDirection( "w")];
		if (_.isUndefined( c4Zone)) c4Zone = design.getZone( "c4-zone");

		posDirections[ pos] = _.filter( (design.inZone( c4Zone, 1, pos) ? c4Directions : design.allDirections()), function( dir) {
									return design.navigate( 1, pos, dir) !== null;
								});
	}		
	return posDirections[ pos];
}
//	make available globally
Dagaz.Model.getPosDirections = getPosDirections;


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var winner = _.find( design.allPlayers(), function( plr) { 
					var group = [];
					_.each( design.zonePositions( design.getZone( "start-zone"), plr), function(pos) {
						var piece = board.getPiece(pos);
						if ((piece !== null) && (piece.player == plr)) {
							group.push(pos);
						}
					});
					var stopZone = design.getZone( "stop-zone");
					for (var i = 0; i < group.length; i++) {
						if (_.some( design.allDirections(), function(dir) {
								var pos = design.navigate(plr, group[i], dir);
								if ((pos !== null) && (_.indexOf(group, pos) < 0)) {
									var piece = board.getPiece(pos);
									if ((piece !== null) && (piece.player == plr)) {
										group.push(pos);
										if (design.inZone( stopZone, plr, pos)) {
											return true;
										}
									}
								}
								return false;
							})
						) {
							return true;
						}
					}
					return false;
				});

	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}

	return checkGoals(design, board, player);
}

})();
