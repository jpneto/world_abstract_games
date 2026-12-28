(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "inertia-extension") {
     checkVersion(design, name, value);
  }
}

/*	trying to make (friend? <dir>), (not-friend? <dir>) or (last-to? <dir>) work - see Dagaz-notes.
	the trick is not to end generating moves when going off-board, but continue with a proper result for the test that follows.
	(last-to? <dir>) -> false 
	we need to extend zrf-model and create a custom zrf function
	
	for (empty? <dir>) we need another result when going off-board:
	(empty? <dir>) -> true
*/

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


})();
