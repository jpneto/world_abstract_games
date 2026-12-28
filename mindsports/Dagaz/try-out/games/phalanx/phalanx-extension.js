(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "phalanx-extension") {
     checkVersion(design, name, value);
  }
}


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass move
	return Dagaz.Model.isPass( move) ? "" 
			: move.mode == 0 ? moveToSaveString( move, board)		//	setup is saved fully
				: moveToSaveString( move, board, 0);				//	rest: limit to first action only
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

//	returns list[by player] of Wall count
var countWalls = function( design, board) {
	var cnts = [];
	_.each( design.allPlayers(), function( plr) { cnts[ plr] = 0; });
	var wall = design.getPieceType("Wall");
	_.each( _.keys( board.pieces), function( pos) {
		var pce = board.pieces[ pos];
		if (pce.type == wall) cnts[ pce.player]++;
	});
	return cnts;
}

//	returns a list[by player] of lists[by areaIdx] of empty board positions that form one area surrounded by men of that player
//	undecided area's are returned for player 0.
var getTerritories = function( design, board) {
	if (_.isUndefined( board.territories)) {
		var man = design.getPieceType("Man");
		var done = [];
		var territories = [];
		_.each( design.allPlayers(), function( plr) { territories[ plr] = []; });
		territories[ 0] = [];
	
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
						if (x.type == man) {
							if (_.isUndefined( surroundingPlr)) surroundingPlr = x.player;
							else if (surroundingPlr != x.player) surroundingPlr = 0;
						}
					}
					else {
						areaGrp.push(p); done.push(p);
					}
				});
			}
			territories[ _.isUndefined( surroundingPlr) ? 0 : surroundingPlr].push(areaGrp);
		});
		board.territories = territories;
	}
	return board.territories;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
//	var groups = Dagaz.Model.getGroups( design, board);
//	var groupCnt = countGroups( groups);
	var wallCnt = countWalls( design, board);
	var territories = getTerritories( design, board);
	var terrCnt = countPositions( territories);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = terrCnt[ plr] - wallCnt[ design.nextPlayer( plr)];
	});
	
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = Dagaz.Model.getScores( app.design, board);

	if (document.getElementById( "YellowScore") != null) YellowScore.innerHTML = scores[ 1];
	if (document.getElementById( "RedScore") != null) RedScore.innerHTML = scores[ 2];

	var toMoveText = "to move";
	var tipText = "";
	if (board.moves) {
		var modes = _.uniq( _.map( board.moves, function( move) { return move.mode; }));
		modes = _.difference( modes, [ 3, 5]);		//	ignore pass-types
		if (modes.length > 1) modes = _.difference( modes, [ 0]);		//	ignore setup-type
		if (modes.length > 0) {
			switch (modes[0]) {
				case 0:			//	setup-type
					toMoveText = "to setup";
					if (_.uniq( _.map( board.moves, function( move) { return move.actions[0][2][0].type; })).length > 1) {
						tipText = "tip: turn mouse wheel to choose which man to drop.";
					}
					break;
				case 1:			//	balance-type
					toMoveText = "to balance";
					tipText = "tip: drop a Red man to accept the position, or click a Yellow man to swap positions.";
					break;
				case 2:			//	grow-type
					toMoveText = "to grow";
					tipText = "tip: drop a man next to a group, or click an existing man to pass on (further) growing.";
					break;
				case 4:			//	phalanx-type
					toMoveText = "to move";
					tipText = "tip: play the tail to move a phalanx, or 'move in-place' to pass on (further) moving.";
					break;
			}
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}

})();
