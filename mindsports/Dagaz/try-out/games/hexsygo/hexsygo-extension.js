(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexsygo-extension") {
     checkVersion(design, name, value);
  }
}


//	holds all valid positions
//var allBoardPositions;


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

/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass move
	return (move.mode == 2) ? "" : moveToSaveString( move, board, 0);	//	and limit to first action only
}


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

//	returns list[by player] of positions count
var countPositions = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		cnts[ plr] = 0;
		_.each( grpList, function( posList) {
			cnts[ plr] += posList.length;
		});
	});
	return cnts;
}

//	returns a list[by player] of lists[by areaIdx] of empty board positions that form one area surrounded by that player
//	undecided area's are returned for player 0.
var getTerritories = function( design, board) {
	var done = [];
	var territories = [];
	_.each( design.allPlayers(), function( plr) { territories[ plr] = []; });
	territories[ 0] = [];
	
//	var iBoardZone = design.getZone( "board-zone");
//	if (_.isUndefined( allBoardPositions)) allBoardPositions = design.zonePositions( iBoardZone, 1);

//  _.each(design.allPositions(), function(pos) {
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var surroundingPlr;
	  var piece = board.getPiece(pos);
      if (piece !== null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var areaGrp = [pos];
      for (var i = 0; i < areaGrp.length; i++) {
		_.each(design.allDirections(), function(dir) {
			var p = design.navigate( 1, areaGrp[i], dir);	//	navigation is the same for both players
			if ((p === null) || (_.indexOf( areaGrp, p) >= 0)) return;
			var x = board.getPiece(p);
			if (x !== null) { 
				if (_.isUndefined( surroundingPlr)) surroundingPlr = x.player;
				else if (surroundingPlr != x.player) surroundingPlr = 0;
				return;
			}
			areaGrp.push(p); done.push(p);
		});
      }
      territories[ _.isUndefined( surroundingPlr) ? 0 : surroundingPlr].push(areaGrp);
  });
  return territories;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	var groups = Dagaz.Model.getGroups( design, board);
//	var groupCnt = countGroups( groups);
	var stoneCnt = countPositions( groups);
	var territories = getTerritories( design, board);
	var terrCnt = countPositions( territories);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = stoneCnt[ plr] + terrCnt[ plr];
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
