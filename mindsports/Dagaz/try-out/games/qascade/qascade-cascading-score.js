(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "qascade-cascading-score") {
     checkVersion(design, name, value);
  }
}

/*	(local) getGroupSizes( groups)
	input	groups	lists[by group idx] of grouppositions: 
	returns the list of group sizes, in descending order
*/
var getGroupSizes = function( groups) {
	return _.sortBy( _.map( groups, function( group) { return group.length;}), function( sz) { return -sz;});
}
Dagaz.Model.getGroupSizes = getGroupSizes;

//	returns the deciding group size for each player, 
//	given the list[by player] of lists[by group idx] of grouppositions
var getDecidingSizes = function( design, groups) {
	var deciderSize = [];
	var grpSizes = [];
	_.each( design.allPlayers(), function( plr) {
		grpSizes[ plr] = Dagaz.Model.getGroupSizes( groups[ plr]);
	});
	var decidingGrp = Math.min( grpSizes[ 1].length, grpSizes[ 2].length);
	for (var i = 0 ; i < decidingGrp ; i++) {
		if (grpSizes[ 1][ i] != grpSizes[ 2][ i]) {
			decidingGrp = i;	//	will break the loop too
		}
	}
	_.each( design.allPlayers(), function( plr) {
		deciderSize[ plr] = _.isUndefined( grpSizes[ plr][ decidingGrp]) ? 0 : grpSizes[ plr][ decidingGrp];
	});
	return deciderSize;
}

var getScores = function( design, board) {
	return getDecidingSizes( design,  Dagaz.Model.getGroups( design, board));
}
Dagaz.Model.getCascadingScores = getScores;

})();
