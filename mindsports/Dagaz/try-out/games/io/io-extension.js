(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "io-extension") {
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



/*	also extend updateMSGameInfo() to show the scores
*/

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	_.each( design.allPlayers(), function( plr) { scores[ plr] = 0; });
	var piece;
	
	//	simply count the stones on the board for each player
	_.each( design.allPositions(), function( pos) {
		piece = board.getPiece( pos);
		if (piece === null) return;
		scores[ piece.player] += 1;
	});
		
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


/*	implement reversi-style capture
*/
var checkDirection = function(design, board, pos, dir, captured) {
  while (pos !== null) {
      pos = design.navigate(board.player, pos, dir);
      if (pos !== null) {
          var piece = board.getPiece(pos);
          if (piece === null) return false;
          if (piece.player == board.player) return captured.length > 0;
          captured.push(pos);
      }
  }
  return false;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      if (move.isDropMove()) {
          var pos = move.actions[0][1][0];
          _.each(design.allDirections(), function(dir) {
              var captured = [];
              if (checkDirection(design, board, pos, dir, captured)) {
                  _.each(captured, function(pos) {
                      var piece = board.getPiece(pos);
                      if (piece !== null) {
                          piece = piece.changeOwner(board.player);
                          move.movePiece(pos, pos, piece);
                      }
                  });
              }
          });
      }
  });
  CheckInvariants(board);
}

})();
