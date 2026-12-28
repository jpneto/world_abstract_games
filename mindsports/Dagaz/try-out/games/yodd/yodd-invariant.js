(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "yodd-invariant") {
     checkVersion(design, name, value);
  }
}

/*	(local) getGroups( design, board)
	returns the list[by player] of the lists[by group idx] of grouppositions on the board
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  //	instead of allPositions we only want to look at positions from the board-zone = full hex board
  //	it's the same for both players
  _.each( design.zonePositions( design.getZone( "board-zone"), board.player), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
//			if ((p === null) || (_.indexOf(group, p) >= 0) || !design.inZone( design.getZone( "board-zone"), piece.player, p)) return;
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
      groups[ piece.player].push(group);
  });
  return groups;
}

/*	returns the total number of groups
*/
var countGroups = function( groups) {
	var grpCnt = 0;
	_.each( Dagaz.Model.getDesign().allPlayers(), function(plr) { grpCnt += groups[plr].length; });
	return grpCnt;
}

/*	(local) countNeighbouringGroups( groups, player, pos)
	input	groups	list[by player] of lists[by group idx] of grouppositions: 
	returns the number of unique groups (of player) that the given pos touches
*/
var countNeighbouringGroups = function( groups, player, pos) {
	var design = Dagaz.Model.getDesign();
	var touching = [];
	_.each( design.allDirections(), function(dir) {
		var p = design.navigate( player, pos, dir);
		if (p !== null) {
			_.each( groups[ player], function(posList, grpId) {
				if (_.indexOf( posList, p) >= 0)	touching.push( grpId);
			});
		}
	});
	return _.unique( touching).length;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();
//	var sessionManager = Dagaz.Controller.getSessionManager();	//	V: It is undesirable to call the session-manager within the game logic.
//	if (sessionManager !== null 
//		&& !_.isUndefined( sessionManager.current) && !_.isUndefined( sessionManager.current.parent)
//		&& sessionManager.current.board.player == sessionManager.current.parent.board.player) {
	if ((board.parent !== null) && (board.parent.player == board.player)) {
		//	current board is for the second drop of a player, so
		//	check now if a move leaves an odd number of groups
		var groups = getGroups( design, board);
		var grpCnt = countGroups( groups);

		_.each(board.moves, function(move) {
			  if (move.isDropMove()) {
			  		if (move.mode == 0)	{	//	nopass-type
						var posTo = move.actions[0][1][0];
						var player = move.actions[move.actions.length-1][2][0].player;	//	take player from piece in final drop
						var nbGrpCnt = countNeighbouringGroups( groups, player, posTo);
						//	this move connects nbGrpCnt groups, leaving 1, so 
						if ((grpCnt + 1 - nbGrpCnt) % 2 == 0) move.failed = true;	
						//	if resulting group count is even then the move isn't legal
					}
					else {					//	pass-type
						if (grpCnt % 2 == 0) move.failed = true;	
					}
			  }
		});
	}  

	CheckInvariants(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var groups = getGroups( app.design, app.board);
	var isOdd = (countGroups( groups) % 2 == 1);
	
	if (document.getElementById( "BlackCounter") != null) BlackCounter.innerHTML = groups[1].length;
	if (document.getElementById( "WhiteCounter") != null) WhiteCounter.innerHTML = groups[2].length;
//	if (document.getElementById( "SubmitMove") != null && !_.isUndefined( disableSubmitMove)) {
//		var board = app.board;
//		if ((board.parent !== null) && (board.parent.player == board.player)) {
//			//	current board is before the second drop of a player; for now always disable
//			disableSubmitMove( true);
//		}
//		else {	//	before first drop: should always be enabled, except on Black's very first turn
//			disableSubmitMove( isOdd ? false : true);
//		}
//	} 
	if (document.getElementById( "CheckMark") != null) {
		if (isOdd) {
			CheckMark.innerHTML = "&#10004;";
			CheckMark.style.color = "green";
		}
		else {
			CheckMark.innerHTML = "&#10008;";
			CheckMark.style.color = "red";
		}
	} 
	
	var toMoveText = "to place";
	var tipText = Dagaz.Controller.mousewheelOff ? "tip: first choose stone to place" : "tip: turn mouse wheel to choose which stone to place";
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
	
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	board.generate(design);
	if (board.moves.length == 0) {
		var groups = getGroups( design, board);
		var oppon = opponent( player);
		if (groups[ player].length > groups[ oppon].length)	return -1;
		if (groups[ player].length < groups[ oppon].length)	return 1;
		return 0;
	}
	return checkGoals( design, board, player);
}

})();
