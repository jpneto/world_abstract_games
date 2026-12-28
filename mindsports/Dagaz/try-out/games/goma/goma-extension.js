(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "goma-extension") {
     checkVersion(design, name, value);
  }
}

// Dagaz.Model.isSkipTurnComposite = true;		//	handle (multiple) forced pass properly - NOT
Dagaz.Model.passForcedDraw  = false;		//	for app-v2: do NOT declare subsequent forced passes a draw

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catching a move-in-place pass
	return (move.isPass() || move.actions[0][0][0] == move.actions[0][1][0]) 
			? "" 
			: moveToSaveString( move, board, 0);	//	first action only
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
	var design = Dagaz.Model.getDesign();
	
	_.each(board.moves, function(move) {
	
		switch (move.mode) {
			case 1:		//	sideways step or pass
				//	pass not allowed as first part
				if (board.parent) {
					if (board.player != board.parent.player) {	//	so first part now
						if (move.actions[0][0][0] == move.actions[0][1][0]) {	//	pass
							move.failed = true;
							return;
						}
						
						//	skip sideways step as second part (superfluous if this _is_ the second part, but no harm)
						if (board.player == 1) {	//	White player
							move.goTo( 2);	//	Black play
						}
						else {						//	Black player
							move.goTo( 0);	//	White play
						}
					}
					else {		//	second part
						if (board.move.isPass()) {		//	first part was (forced) pass
							move.failed = true;			//	force pass second part too -> finish game
							return;
						}
					}
				}
				break;
		}
	});
	
	CheckInvariants(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	
	var toMoveText = "to step";

	if (_.every( app.board.moves, function( move) { return move.mode == 1;}) )	//	sidestep or pass
		toMoveText += "<br />sideways";
	else 
		toMoveText += "/capt<br />forwards";

	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;

}


//	returns list[by player] of piece count on their last rank
var countLastRank = function( design, board) {
	if (_.isUndefined( board.allLastRankCounts)) {
		var cnts = [];
		_.each( design.allPlayers(), function( plr) {
	//	_.each( [ 1, 2], function( plr) {
			cnts[ plr] = 0;
			_.each( design.zonePositions( design.getZone( "last-rank"), plr), function( pos) {
				var pce = board.getPiece( pos);
				if (pce !== null && pce.player == plr) cnts[ plr]++;
			});
		});
		board.allLastRankCounts = cnts;
	}
	return board.allLastRankCounts;
}

var opponent = function( plr) {
	return 3 - plr;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	game ends when board.player has more pieces on his last-rank than his opponent
	//					^^^^^^^^ => implies on his turn (not quite)
	
	//	Note: checkGoals wasn't called (properly) for the new board after a forcedPass
	//		modified app-v2 (and -v5, -auto) to fix that
	
	if (board.parent && board.parent.player !== board.player) {	//	so start of board.player's turn
		
		//	Since it becomes a mess after a player can't move at all (the skip turn trick only
		//	caters for a single forced pass per turn), we add another goal.
		//	If a player couldn't move at all, he loses (Christian agrees):
		if (board.move.isPass() && board.parent.move && board.parent.move.isPass()) 
			return player == board.player ? 1 : -1;

		//	regular goal
		var curPlrScore = countLastRank( design, board)[ board.player];
		var opponScore = countLastRank( design, board)[ opponent( board.player)];
		
		if (curPlrScore > opponScore) return player == board.player ? 1 : -1;
		
		//	if all pieces are on the last ranks without a result, we call it a draw
		if (curPlrScore == opponScore && curPlrScore + opponScore == _.keys( board.pieces).length) return 0;
	}

	return checkGoals( design, board, player);
}

})();
