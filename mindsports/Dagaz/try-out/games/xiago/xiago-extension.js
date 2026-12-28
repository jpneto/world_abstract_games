(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
	if (name == "xiago-extension") {
	} 
	else if (name == "komi") {
		Dagaz.Model.komiValue = +value;
	} 
	else {
		checkVersion(design, name, value);
	}
}


/*	extend moveToSaveString()
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {             //     catch pass move
       return (Dagaz.Model.isPass( move, board)) ? "" : moveToSaveString( move, board, 0);		//	limit to first action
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
	
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
//  _.each( Dagaz.Model.getAllPlayPositions( design), function(pos) {
      var surroundingPlr;
      if (_.indexOf(done, pos) >= 0) return;
      if (board.getPiece(pos) !== null) return;
      var areaGrp = [pos];
      for (var i = 0; i < areaGrp.length; i++) {
		_.each( Dagaz.Model.getAllHexDirections( design, areaGrp[i]), function(dir) {
			var p = design.navigate( 1, areaGrp[i], dir);	//	navigation is the same for both players
			if ((p === null) || (_.indexOf( areaGrp, p) >= 0)) return;
			var x = board.getPiece(p);
			if (x !== null) {
				if (x.player < 3) { 		//	ignore neutral pieces
					if (_.isUndefined( surroundingPlr)) surroundingPlr = x.player;
					else if (surroundingPlr != x.player) surroundingPlr = 0;
				}
				done.push(p);
				return;
			}
			areaGrp.push(p); done.push(p);
		});
      }
      territories[ _.isUndefined( surroundingPlr) ? 0 : surroundingPlr].push( areaGrp);
  });
  return territories;
}

Dagaz.Model.getKomi = function( design) {
	return _.isUndefined( Dagaz.Model.komiValue) ? 4.5 : Dagaz.Model.komiValue;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	var groups = Dagaz.Model.getGroups( design, board);
	var onBoardCnt = countPositions( groups);
	var territories = getTerritories( design, board);
	var terrCnt = countPositions( territories);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = onBoardCnt[ plr] + terrCnt[ plr];
	});
	scores[ 2] += Dagaz.Model.getKomi( design);
	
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


//	returns true if both players passed in succession, e.g.  two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null && !_.isUndefined( board.parent.move)) {
		ssPass = Dagaz.Model.isPass( board.move, board.parent) && Dagaz.Model.isPass( board.parent.move, board.parent.parent);
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for an empty spot
	if (subsequentPass( board)	//	both players passed in succession
		|| _.every( Dagaz.Model.getAllBoardPositions( design), function( pos) { return board.getPiece( pos) !== null})
			//	or board is full
		) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = Dagaz.Model.opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

})();
