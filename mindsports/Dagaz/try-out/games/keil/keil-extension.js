(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "keil-extension") {
     checkVersion(design, name, value);
  }
}

/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass move
	return (move.mode == 1) ? "" : moveToSaveString( move, board, 0);	//	and limit to first action only
//	return (Dagaz.Model.isPass( move, board)) ? "" : moveToSaveString( move, board, 0);	//	and limit to first action only
}


//	override to exclude button-zone from allBoardPositions
//	holds all valid positions (on the hexhex board), assuming it's the same for all players
var getAllBoardPositions = Dagaz.Model.getAllBoardPositions;
var allBoardPositions;

Dagaz.Model.getAllBoardPositions = function( design) {
	if (_.isUndefined( allBoardPositions)) {
		var iButtonZone = design.getZone( "button-zone");
		allBoardPositions = getAllBoardPositions( design);
		if (iButtonZone !== null) {
			allBoardPositions = _.difference( allBoardPositions, Array.from( design.zonePositions( iButtonZone, 1)));
		}
	}
	return allBoardPositions;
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
	if (_.isUndefined( board.allTerritories)) {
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
					if (Dagaz.Model.isLinkedDirection( design, board, areaGrp[i], dir)) {
						var p = design.navigate( 1, areaGrp[i], dir);	//	navigation is the same for both players
						if ((p === null) || (_.indexOf( areaGrp, p) >= 0)) return;
						var x = board.getPiece(p);
						if (x !== null) { 
							if (_.isUndefined( surroundingPlr)) surroundingPlr = x.player;
							else if (surroundingPlr != x.player) surroundingPlr = 0;
							return;
						}
						areaGrp.push(p); done.push(p);
					}
				});
			}
			territories[ _.isUndefined( surroundingPlr) ? 0 : surroundingPlr].push(areaGrp);
		});
		board.allTerritories = territories;
	}
	return board.allTerritories;
}

//	returns the number of handicap stones Black can play as his first move
//	functionality comes from Go - it's not in the rules of Keil
var getHandicap = function( design) {
//  var str = window.location.search.toString();
  var str = Dagaz.Model.getHtmlSearch();
  var result = str.match(/\?handicap=([^&]+)/);
  if (result) {
      return Math.max( 0, Math.min( +result[1] | 0, 9));
  } else {
      return 0;
  }
}

Dagaz.Model.getKomi = function( design) {
	var komi = 7;	//	default
	if (document.getElementById( "KomiSelect") != null) {
		komi = parseInt( KomiSelect.options[ KomiSelect.selectedIndex].value);
	} 
	return getHandicap( design) > 0 ? 0 : komi;
}

//	returns list[by player] of button value (0.5 for the first player to pass)
Dagaz.Model.getButtonVals = function( design, board) {
	var butvals = [];
	_.each( design.allPlayers(), function( plr) { butvals[ plr] = 0; });
	var butPce = board.getPiece( Dagaz.Model.stringToPos( "btn", design));
	if (butPce !== null) {
		butvals[ butPce.player] = 0.5;
	}
	
	return butvals;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	var groups = Dagaz.Model.getGroups( design, board);
//	var groupCnt = countGroups( groups);
	var stoneCnt = countPositions( groups);
	var territories = getTerritories( design, board);
	var terrCnt = countPositions( territories);
	
	var butVals = Dagaz.Model.getButtonVals( design, board);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = stoneCnt[ plr] + terrCnt[ plr] + butVals[ plr];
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

	if (board.move && board.move.mode == 1) {		//	played move is of pass-type = drop on friendly stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	display can be off when a passed on stone is captured later, so use this ugly brute force method to clear up.
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		  if (move.isDropMove() && board.player == 1) {
				if (move.mode == 0)	{	//	normal-type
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


//	override to mark territory of both players
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawTerritoryMarkers( view, ctx);
	showMarks( view, ctx);
}

var drawTerritoryMarkers = function( view, ctx) {
	if (showTerritoryOff) return;
	var design = view.controller.design;
	var territories = getTerritories( design, view.controller.getBoard());
	_.each( design.allPlayers(), function( plr) { 		//	soften the display with some transparency
		Dagaz.View.getViewExt( view).drawMarkers( ctx, design.playerNames[ plr] + " Territory", _.flatten( territories[ plr]), 0.8);
	});
	view.drawKo(ctx);		//	was drawn before Dagaz.View.showMarks(), but we want it above territory markers
}


var showTerritoryOff = true;		//	default
var showTerritoryText = "Territory";

//	toggler, assumed to be called (only) by "showTerritory" element
Dagaz.Controller.showTerritory = function() {
    if (showTerritoryOff) {
		showTerritory.innerHTML = "no " + showTerritoryText;
        showTerritoryOff = false;
        localStorage.setItem('dagaz.showTerritory', 'on');
    } else {
        showTerritory.innerHTML = showTerritoryText;
        showTerritoryOff = true;
        localStorage.setItem('dagaz.showTerritory', 'off');
    }
}

Dagaz.Controller.checkShowTerritory = function() {
	if (document.getElementById( "showTerritory") != null) {
		var result = localStorage.getItem('dagaz.showTerritory');
		if (result == 'on') {
			showTerritory.innerHTML = "no " + showTerritoryText;
			showTerritoryOff = false;
		} else {		//	default Off
			showTerritory.innerHTML = showTerritoryText;
			showTerritoryOff = true;
		}
	}
	else {		//	never show Territory marks when toggler is absent
		showTerritoryOff = true;
	}
}

Dagaz.Controller.checkShowTerritory();


})();

