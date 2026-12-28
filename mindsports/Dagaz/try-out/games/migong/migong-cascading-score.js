(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "migong-cascading-score") {
     checkVersion(design, name, value);
  }
}

//	(local) getGroupSizes( groups)
//	input	groups	lists[by group idx] of (group wedge-)positions: 
//	returns the list of group sizes, in descending order
var getGroupSizes = function( groups) {
	return _.sortBy( _.map( groups, function( group) { return group.length;}), function( sz) { return -sz;});
}
Dagaz.Model.getGroupSizes = getGroupSizes;

//	returns the number of groups of given size
var countSize = function( grpSizes, size) {
	return _.filter( grpSizes, function( sz) { return sz == size; }).length;
}


//	returns the deciding group size for each player, 
//	given the list[by player] of lists[by group idx] of grouppositions
var getDecidingSizes = function( design, groups) {
	var deciderSize = [];
	var grpSizes = [];
	_.each( design.allPlayers(), function( plr) {
		grpSizes[ plr] = Dagaz.Model.getGroupSizes( groups[ plr]);
	});
//	pure cascading: the first unequal size decides for both players
//	var decidingGrp = Math.min( grpSizes[ 1].length, grpSizes[ 2].length);
//	for (var i = 0 ; i < decidingGrp ; i++) {
//		if (grpSizes[ 1][ i] != grpSizes[ 2][ i]) {
//			decidingGrp = i;	//	will break the loop too
//		}
//	}
//	_.each( design.allPlayers(), function( plr) {
//		deciderSize[ plr] = _.isUndefined( grpSizes[ plr][ decidingGrp]) ? 0 : grpSizes[ plr][ decidingGrp];
//	});
	//	slightly different from pure cascading: "Your score is the biggest group size in which you have the greater number of groups."
	_.each( design.allPlayers(), function( plr) {
		var uniqSizes = _.unique( grpSizes[ plr]);
		var oppon = Dagaz.Model.opponent( plr);
		deciderSize[ plr] = _.find( uniqSizes, function( size) { 
								return countSize( grpSizes[ plr], size) > countSize( grpSizes[ oppon], size)
							});
		if (_.isUndefined( deciderSize[ plr])) deciderSize[ plr] = 0;
	});
	
	return deciderSize;
}

var getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
//		board.scores = getDecidingSizes( design,  Dagaz.Model.getWedgeGroups( design, board));
		board.scores = getDecidingSizes( design,  Dagaz.Model.getPieceGroups( design, board));
	}
	return board.scores;
}
Dagaz.Model.getScores = getScores;

})();
