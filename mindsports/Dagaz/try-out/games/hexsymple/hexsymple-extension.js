(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexsymple-extension") {
     checkVersion(design, name, value);
  }
}

/*	trying to make (not-friend? <dir>) work - see Dagaz-notes.
	we need to extend zrf-model and create a custom zrf function
	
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
		gen.stack.push(false);	//	pre-put result of next test-command (assumed: friend?) on the stack
		return 1;				//	skip next test-command (assumed: friend?) in move template commands list
   }
   if (pos < gen.design.positions.length) {
      gen.pos = pos;
      return 0;
   } else {
      return null;
   }
}
*/


/*	also extend updateMSGameInfo() to show the scores
*/

//	returns list[by player] of group count
var countGroups = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		if (!_.isUndefined( grpList)) {
			cnts[ plr] = grpList.length;
		}
	});
	return cnts;
}

//	returns list[by player] of stone count
var countStones = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		cnts[ plr] = 0;
		_.each( grpList, function( posList) {
			cnts[ plr] += posList.length;
		});
	});
	return cnts;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	var groups = Dagaz.Model.getGroups( design, board);
	var groupCnt = countGroups( groups);
	var stoneCnt = countStones( groups);
	
	var grpPen = 6;	//	default
	if (document.getElementById( "GroupPenalty") != null) {
		grpPen = parseInt( GroupPenalty.options[ GroupPenalty.selectedIndex].value);
	} 
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = stoneCnt[ plr] - groupCnt[ plr] * grpPen;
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

})();
