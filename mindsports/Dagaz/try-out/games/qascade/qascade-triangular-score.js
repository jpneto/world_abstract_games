(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "permute-triangular-score") {
     checkVersion(design, name, value);
  }
}

//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	var scores = [];	
	var groups = Dagaz.Model.getGroups( design, board);

	_.each( design.allPlayers(), function( plr) { 
		scores[ plr] = 0;
		_.each( groups[ plr], function( group) {
			var cnt = group.length;
			scores[ plr] += (cnt * (cnt - 1)) / 2 | 0; 		//	sigma( cnt-1)		
		});
	});
	return scores;
}
Dagaz.Model.getTriangularScores = getScores;

})();
