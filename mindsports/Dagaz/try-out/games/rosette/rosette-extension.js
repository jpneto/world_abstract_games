(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rosette-extension") {
     checkVersion(design, name, value);
  }
}

/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass move
	return (move.mode == 1) ? "" : moveToSaveString( move, board, 0);	//	and limit to first action only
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
	
  _.each(design.allPositions(), function(pos) {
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

//	returns the number of handicap stones Black can play as his first move
var getHandicap = function( design) {
//  var str = window.location.search.toString();
  var str = Dagaz.Model.getHtmlSearch();
  var result = str.match(/[?&]handicap=(\d+)/);
  if (result) {
      return Math.max( 0, Math.min( +result[1] | 0, 9));
  } else {
      return 0;
  }
}

Dagaz.Model.getKomi = function( design) {
	return getHandicap( design) > 0 ? 0 : 4.5;		//	as per Christian's "consensus on the internet", like Go
//	return 0;		//	forget komi for now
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
	scores[ 2] += Dagaz.Model.getKomi( design);
	
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 1];
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 2];
}

//	returns the number of stones the first player has played so far
//	or null if the first ply has passed.
var getFirstStonesPlayed = function( design, board) {
	var boardExt = Dagaz.Model.getBoardExt( board);
	if (boardExt.firstBoard.parent) return null;	//	not the first ply
	var stones = 0;
	for (var brd = board ; brd.parent ; brd = brd.parent) {
		stones++;
	}
	return stones;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		  if (move.isDropMove() && board.player == 1) {
				if (move.mode != 1)	{	//	not pass-type
					var handicap = getHandicap( design);
					var firstStonesPlayed = getFirstStonesPlayed( design, board);
					if (firstStonesPlayed !== null && firstStonesPlayed < handicap) {
						move.goTo( 0);		//	Black can continue
					}
				}
		  }
	});

	CheckInvariants(board);
}


})();
