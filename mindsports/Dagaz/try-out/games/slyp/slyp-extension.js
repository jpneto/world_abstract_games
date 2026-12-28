(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "slyp-extension") {
     checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
       return moveToSaveString( move, board, 0);		//	save only key move
}


/*	(local) getGroups( design, board)
	returns the list[by player] of the lists[by group idx] of grouppositions on the board
*/
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {		//	calculate only once for each board
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( design.allDirections(), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push(group);
		});
		
		board.allGroups = groups;
	}
	return board.allGroups;
}
Dagaz.Model.getGroups = getGroups;


//	returns the list[by player] of the group count for each
var getGroupCount = function( design, board) {
	if (_.isUndefined( board.allGroupCounts)) {		//	calculate only once for each board
		board.allGroupCounts = [];
		var groups = getGroups( design, board);
		_.each( design.allPlayers(), function( plr) {
			board.allGroupCounts[ plr] = groups[ plr].length;
		});
	}
	return board.allGroupCounts;
}


/*
var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();
	
	_.each( board.moves, function( move) {
		switch (move.mode) {
			case 0:				//	slide-type 
				break;
		}
	});

	CheckInvariants(board);
}
*/


/*
var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);				maybe group count is useful info
	var boardVar = Dagaz.Model.getBoardVariantFolder('\\d+x\\d+');
	
	_.each( [ "WhiteCounter", "BlackCounter"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		var plr = i + 1;
		if (cntrElem != null) {
			cntrElem.innerHTML = scores[ plr];
			cntrElem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/slyp/images" + boardVar + "/" + cntrName.charAt(0).toLowerCase() + "man.png)";
		} 
	});
	
}
*/

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when one player's pieces are unified 
	var grpCnt = getGroupCount( design, board);
	
	//	try last mover first, since he'll win if both players are unified
	var winner = _.find( [ design.nextPlayer( board.player), board.player], function( plr) { return grpCnt[ plr] == 1; });
	
	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}
	return checkGoals(design, board, player);
}



//	*** AI ***
//	with uct-ai-v4 (stupid):
//	doesn't appear to look beyond the next ply, so it doesn't see a subsequent winning move by the human/opponent
//	try slyp-ai.htm?setup=0e6;0f6;0b5;0e5;0a4;0c4;0d4;0b3;0c3;0d3;0f3;0c2;0d2;0e2;0f2;0c1;0d1;0e1;-0a6;0b6;0c6;0d6;0a5;0c5;0d5;0f5;0b4;0e4;0f4;0a3;0e3;0a2;0b2;0a1;0b1;0f1;&turn=0
//	play b5-d5
//	I've seen the AI play e3-b3 next (losing with my a4-b4), but
//	on a fresh page/reload it didn't anymore, opting to increase my group count.
//	Could the first experience/mistake be a cache thing? No, after some 10-20 reloads there's the mistake again. Among other mistakes.
//
//	with uct-ai-v5 the AI appears even more stupid, even with KING-stuff disabled and CHECK_GOALS enabled
//
//	with uct-ai-v3: endless loop, or at least too slow
//
//	uct-ai-v2 seems clever enough, but not very fast on 8x8 (20 secs) and esp. 10x10 (2 mins 40 secs); seems to loop when navigating to other page(!?)
//
//	maxmin-ai-v3 seemed promising, but shows even worse performance as uct-ai-v2
//	
//	maxmin-ai-v2 needs checkGoals() below, and still misses a win by opponent
//
//	conclusion: use uct-ai-v2 for 6x6, and uct-ai-v4 for 8x8 and 10x10 (just for fun)

Dagaz.AI.AI_FRAME     = 3000;
Dagaz.AI.MIN_DEEP     = 5;			//	uct-ai-v2: AI takes rather long on 10x10, but setting it lower here, doesn't have any effect
									//	MIN_DEEP doesn't come into play at all!?!

Dagaz.AI.getEval = function( design, board) {

  if (_.isUndefined( board.eval)) {
      var grpCnt = getGroupCount( design, board);

//	only needed with uct-ai-v4.js, others have checkGoals() incorporated, though not always as needed (like maxmin-ai-v2)
      var goal = Dagaz.Model.checkGoals( design, board, board.player);		//	is 1, -1 or null

      //	does cubing help to prevent the mistake above?
//      board.eval = goal ? goal * 1000 : grpCnt[ design.nextPlayer( board.player)]**2 - grpCnt[ board.player]**2;
      //	maybe, but the AI misses another win in 1 !?! And plays more stupid overall.
//		cubing prefers 4-3 (eval 7) over 3-2 (eval 5), and 2-3 (eval -5) over 3-4 (eval -7) - seems not quite right
//		without cubing the evals are equal, which might be better
      board.eval = goal ? goal * 10000 : grpCnt[ design.nextPlayer( board.player)] - grpCnt[ board.player];

//      board.eval = grpCnt[ design.nextPlayer( board.player)] - grpCnt[ board.player];
  }
  return board.eval;
}

Dagaz.AI.eval = function( design, params, board, player) {
  var r = Dagaz.AI.getEval(design, board);
  if (!Dagaz.AI.isFriend(player, board.player)) {
      r = -r;
  }
  return r;
}


})();
