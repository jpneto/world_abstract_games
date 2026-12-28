(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "inertia-invariant") {
     checkVersion(design, name, value);
  }
}


/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
	
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
      groups[ piece.player].push( group);
  });
  return groups;
}

//	make available globally
Dagaz.Model.getGroups = getGroups;

//	returns the total number of groups, given the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var totalGroupCount = function( groups) {
	return _.reduce( groups, function( memo, plrGrps){ return memo + (plrGrps ? plrGrps.length : 0); }, 0);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var oldGrpCnt = totalGroupCount( getGroups( design, board));
	_.each( board.moves, function( move) {
		if (!move.isDropMove() && !move.failed) {
			var newBrd = board.apply( move);
			if (totalGroupCount( getGroups( design, newBrd)) > oldGrpCnt) move.failed = true;
		}
	});
	CheckInvariants(board);
}

})();
