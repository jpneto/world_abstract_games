(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "desdemona-extension") {
      checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly

var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 2);				//	limit to three actions only (ignore flipping)
}


//	returns the direction that slides between from and to
//			or null if not found
var findSlideDirection = function( design, board, from, to) {
	var dir = null;
//	if (from != null && to != null) {		//	superfluous
		dir = _.find( design.allDirections(), function( d) {
					for (var p = design.navigate( board.player, from, d) ; p !== null ; p = design.navigate( board.player, p, d)) {
						if (p == to) return true;
					}
					return false;
				});
		if (_.isUndefined( dir)) dir = null;
//	}
	return dir;
}

//	returns the direction that slides between the move's from and to positions of the continuation/trapping part
//			or null if not found
var findTrapDirection = function( design, board, move) {
	var trapAction = _.find( move.actions, function( action) {
							return action[ 3] == 2 && action[ 0] !== null && action[ 1] !== null;
						});
	return trapAction
			? findSlideDirection( design, board, trapAction[0][0], trapAction[1][0])
			: null;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	_.each( board.moves, function( move) {
		if (board.move) {	//	otherwise it's the very first move, which is supposed to exclude a shoot part
			if (!_.some( move.actions, function( act) { return act[3] > 1})) {		//	fail if no shoot part present (needed for latest/ditched forbidden-border rule)
				move.failed = true;
				return;
			}
		}
		var trapDir = findTrapDirection( design, board, move);
		if (trapDir !== null) {
			//	flip all enemy pieces between trapping from and to
			var trapFrom = move.actions[0][1][0];		//	target of first move part
			var trapPos = design.navigate( board.player, trapFrom, trapDir);
			var trapPce = board.getPiece( trapPos);
			var trapped = false;
			while (trapPce !== null && trapPce.player != board.player) {
				trapped = true;
				move.movePiece( trapPos, trapPos, trapPce.flip(), 2);
				trapPos = design.navigate( board.player, trapPos, trapDir);
				trapPce = board.getPiece( trapPos);
			}
			if (!trapped) {		//	nothing trapped, so shoot opponent's stone
				var shootAction = _.find( move.actions, function( action) {
										return action[ 3] == 2 && action[ 0] !== null && action[ 1] !== null;
									});
				shootAction[ 2][ 0] = shootAction[ 2][ 0].flip();
			}
		}
	});
	CheckInvariants(board);
}


//	returns the list[by player] of each score = stones on the board
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	_.each( design.allPlayers(), function( plr) { scores[ plr] = 0});

	_.each( _.keys( board.pieces), function( pos) {
		var piece = board.pieces[ pos];
		if (piece && piece.type == 1) scores[ piece.player]++;
	});
	return scores;
}

//	returns true if two (forced) passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass();
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

//	since we use forced passes, app-v5-mod has got a custom handler to make this work

//		a recent app-v2 simply skips the draw when ...
Dagaz.Model.passForcedDraw  = false;

//		unfortunately, Dagaz doesn't stop passing then, 
//	so I applied my handler to app-v2-mod, since it features better blinking,
//	and the flag now actually works properly :-)

Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for an empty spot
	if (subsequentPass( board)	//	two passes in a row
		) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	_.each( [ "BlackScore", "WhiteScore"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) {
			cntrElem.innerHTML = scores[ i + 1];
		} 
	});
}

})();
