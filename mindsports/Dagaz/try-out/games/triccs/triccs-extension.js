(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "triccs-extension") {
     checkVersion(design, name, value);
  }
}

/*	trying to make (friend? <dir>), (not-friend? <dir>) or (last-to? <dir>) work - see Dagaz-notes.
	the trick is not to end generating moves when going off-board, but continue with a proper result for the test that follows.
	(last-to? <dir>) -> false 
	we need to extend zrf-model and create a custom zrf function
	
	for (empty? <dir>) we need another result when going off-board:
	(empty? <dir>) -> true
	
	Now in mindsports-manager

var function_ZRF_NAVIGATE_PRETEST	= function(gen, offBoardResult) {
   if (gen.stack.length == 0) {
       return null;
   }
   var dir = gen.stack.pop();
   var player = gen.board.player;
   var pos = gen.pos;
   if (pos === null) {
       return null;
   }
   pos = gen.design.navigate(player, pos, dir);
   if (pos === null) {
//       return null;
		gen.stack.push( offBoardResult);	//	pre-put result (false, true) of next test-command (assumed resp. friend?, empty?) on the stack
		return 1;				//	skip next test-command in move template commands list
   }
   if (pos < gen.design.positions.length) {
      gen.pos = pos;
      return 0;
   } else {
      return null;
   }
}

Dagaz.Model.ZRF_NAVIGATE_PRETEST_false  = _.max( _.keys( Dagaz.Model.functions)) + 1;
Dagaz.Model.ZRF_NAVIGATE_PRETEST_true  = Dagaz.Model.ZRF_NAVIGATE_PRETEST_false + 1;

Dagaz.Model.functions[Dagaz.Model.ZRF_NAVIGATE_PRETEST_false] = function(gen) {
	return function_ZRF_NAVIGATE_PRETEST( gen, false);
}

Dagaz.Model.functions[Dagaz.Model.ZRF_NAVIGATE_PRETEST_true] = function(gen) {
	return function_ZRF_NAVIGATE_PRETEST( gen, true);
}
*/


var allHexDirections;

var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = _.without( design.allDirections(), design.getDirection( "next"));
	}
	return allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;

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
		_.each( getAllHexDirections( design), function(dir) {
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


//	returns the score from the given groups = list[ by grpIdx] of grouppositions on the board
var groups2score = function( groups) {
	return groups.length > 0 ? _.reduce( groups, function( memo, group){ return memo + group.length; }, 0) : 0;
}


/*	also extend updateMSGameInfo() to show the scores
*/

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var groups = getGroups( design, board);
	var scores = [];
	_.each( design.allPlayers(), function( plr) { scores[ plr] = groups2score( groups[ plr]); });
		
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];
}


})();
