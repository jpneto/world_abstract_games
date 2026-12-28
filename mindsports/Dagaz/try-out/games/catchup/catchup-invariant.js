(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "catchup-invariant") {
     checkVersion(design, name, value);
  }
}

//	returns true if given move is a pass
Dagaz.Model.isPass = function( move, board) {
	if (_.isUndefined( move)) return false;
	return move.mode == 1;
}

/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {             //     catch pass move
       return Dagaz.Model.isPass( move, board) ? "" : moveToSaveString( move, board);
}


/*	(local) getGroups( design, board)
	returns the list[by player] of the lists[by group idx] of grouppositions on the board
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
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
Dagaz.Model.getGroups = getGroups;


/*	returns the total number of groups
var countGroups = function( groups) {
	var grpCnt = 0;
	_.each( Dagaz.Model.getDesign().allPlayers(), function(plr) { grpCnt += groups[plr].length; });
	return grpCnt;
}
*/

/*	(local) countNeighbouringGroups( groups, player, pos)
	input	groups	list[by player] of lists[by group idx] of grouppositions: 
	returns the number of unique groups (of player) that the given pos touches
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
*/

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

//	var design = Dagaz.Model.getDesign();

	CheckInvariants(board);
}

/*	(local) getGroupSizes( groups)
	input	groups	lists[by group idx] of grouppositions: 
	returns the list of group sizes, in descending order
*/
var getGroupSizes = function( groups) {
	return _.sortBy( _.map( groups, function( group) { return group.length;}), function( sz) { return -sz;});
}

//	returns the size of the largest group, regardless of player
var maxGroupSize = function( groups) {
	var grpSizes = [];
	_.each( Dagaz.Model.getDesign().allPlayers(), function( plr) {
		grpSizes[ plr] = getGroupSizes( groups[ plr]);
	});
	return _.max( _.map( grpSizes, function( sizes) {
						return (_.isUndefined( sizes) || sizes.length == 0) ? 0 : sizes[ 0];
					}));
}
Dagaz.Model.maxGroupSize = maxGroupSize;


//	returns the deciding group size for each player, 
//	given the list[by player] of lists[by group idx] of grouppositions
var getDecidingSizes = function( design, groups) {
	var deciderSize = [];
	var grpSizes = [];
	_.each( design.allPlayers(), function( plr) {
		grpSizes[ plr] = getGroupSizes( groups[ plr]);
	});
	var decidingGrp = Math.min( grpSizes[ 1].length, grpSizes[ 2].length);
	for (var i = 0 ; i < decidingGrp ; i++) {
		if (grpSizes[ 1][ i] != grpSizes[ 2][ i]) {
			decidingGrp = i;	//	will break the loop too
		}
	}
	_.each( design.allPlayers(), function( plr) {
		deciderSize[ plr] = _.isUndefined( grpSizes[ plr][ decidingGrp]) ? 0 : grpSizes[ plr][ decidingGrp];
	});
	return deciderSize;
}
Dagaz.Model.getDecidingSizes = getDecidingSizes;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var deciderSize = getDecidingSizes( app.design, getGroups( app.design, app.board));
	
	_.each( [ "WhiteCounter", "BlackCounter"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		var plr = i + 1;
		if (cntrElem != null) {
			cntrElem.innerHTML = deciderSize[ plr];
			cntrElem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/catchup/images/" + cntrName.charAt(0).toLowerCase() + "stone.png)";
		} 
	});
	
//	if (document.getElementById( "SubmitMove") != null && !_.isUndefined( disableSubmitMove)) {
//		var board = app.board;
//		if ((board.parent !== null) && (board.parent.player == board.player)) {
//			//	current board is before the second drop of a player; for now always disable
//			disableSubmitMove( true);
//		}
//		else {	//	before first drop: should always be enabled, except on White's very first turn
//			disableSubmitMove( isOdd ? false : true);
//		}
//	} 
	
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when the board is full
	if (_.every( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			return board.getPiece( pos) !== null;
		})) {
		var deciderSize = getDecidingSizes( design, getGroups( design, board));
		var oppon = design.nextPlayer( player);
		if (deciderSize[ player] > deciderSize[ oppon]) return 1;
		if (deciderSize[ player] < deciderSize[ oppon]) return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

//	returns the number of (true) moves done in this ply
var countDropsInPly = function( board) {
	var dropCnt = 0;
	var firstBrd = Dagaz.Model.getBoardExt( board).firstBoard;
	for (var brd = board
		; brd != firstBrd && brd.parent
		; brd = brd.parent
		) {
		if (brd.move.mode == 0) dropCnt++;
	}
	
	return dropCnt;
}
Dagaz.Model.countDropsInPly = countDropsInPly;


})();
