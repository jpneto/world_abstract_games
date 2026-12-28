(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "congo-extension") {
     checkVersion(design, name, value);
  }
}

/*	trying to make (empty? <dir>) work - see Dagaz-notes.
	we need to extend zrf-model and create a custom zrf function
	
	In Congo's case off-board is _not_ empty
	
	Now in mindsports-manager

Dagaz.Model.ZRF_NAVIGATE_PRETEST  = _.max( _.keys( Dagaz.Model.functions)) + 1;

Dagaz.Model.functions[Dagaz.Model.ZRF_NAVIGATE_PRETEST] = function(gen) {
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
		gen.stack.push(false);	//	pre-put result of next test-command (congo: empty?) on the stack
		return 1;				//	skip next test-command (congo: empty?) in move template commands list
   }
   if (pos < gen.design.positions.length) {
      gen.pos = pos;
      return 0;
   } else {
      return null;
   }
}
*/

})();
