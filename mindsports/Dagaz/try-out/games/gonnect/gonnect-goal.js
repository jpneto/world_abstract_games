(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "gonnect-goal") {
     checkVersion(design, name, value);
  }
}
  

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var allGgroups = Dagaz.Model.getGroups( design, board);
	
	var winner = _.find( design.allPlayers(), function( plr) { 
					return _.some( allGgroups[ plr], function( group) {
						return (_.intersection( group, design.zonePositions( design.getZone( "n-zone"), plr)).length > 0 
								&& _.intersection( group, design.zonePositions( design.getZone( "s-zone"), plr)).length > 0)
							||	(_.intersection( group, design.zonePositions( design.getZone( "e-zone"), plr)).length > 0 
								&& _.intersection( group, design.zonePositions( design.getZone( "w-zone"), plr)).length > 0
								);
						});
				});
	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}

	return checkGoals(design, board, player);
}

})();
