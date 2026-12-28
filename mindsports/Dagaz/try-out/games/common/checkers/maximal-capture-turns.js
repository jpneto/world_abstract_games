//	maximal-capture-turns
//	suitable for column checkers, in which every turn captures/jumps one piece only
//	the code allows for multiple capture actions per move, though
//	ply continuation might be implemented using the skip turn trick, but could also be done with goTo()
//
//	note that a 'capturing' action might not be a regular capture action, nor is the position in the actions list known
//	assumption/default: it is a regular capture or a move in-place
//	override Dagaz.Model.countCapturingActions() to customize that

(function() {

var checkVersion = Dagaz.Model.checkVersion;
var mode = 0;

Dagaz.Model.checkVersion = function(design, name, value) {
	if (name == "maximal-capture-turns") {
		if (value == "false") {
			 mode = 0;
		}
		if (value == "true") {		//	count every capture action in every turn (could replace regular maximal-captures.js)
			 mode = 1;
		}
		if (value == "turn") {		//	count every capture turn (so ignore multiple capture actions in a turn)
			 mode = 2;
		}
		if (mode === null) {
			 design.failed = true;
		}
	} else {
		checkVersion(design, name, value);
	}
}

var PostActions = Dagaz.Model.PostActions;

Dagaz.Model.PostActions = function(board) {
	PostActions(board);
	if (mode > 0) {
		var design = Dagaz.Model.getDesign();

		var maxCaptCount  = getMaxCapturedCount( design, board);

		if (maxCaptCount > 0) {
			board.moves = _.filter( board.moves, function( move) {
							return move.maxCaptCnt && move.maxCaptCnt >= maxCaptCount;
						});
		}
	}
}

//	to be overridden, when desired
//	returns the capture count for given move, which is assumed to be applicable to the given board
Dagaz.Model.countCapturingActions = function( board, move) {
	if (_.isUndefined( move.captActionsCnt)) {
		move.captActionsCnt = _.filter( move.actions, function( action) {
									return action[0] !== null && 
											(action[1] === null					//	regular capture
											|| (action[0][0] == action[1][0] && (action[2] === null || action[2][0] != board.getPiece( action[0][0])))		//	move in-place, resulting in different piece (which will exclude a pass protocol)
											);
								}).length;
		if (mode == 2 && move.captActionsCnt > 0) move.captActionsCnt = 1;
	}
	return move.captActionsCnt;
}

//	returns the maximum captured count (over all the moves) from the given board
var getMaxCapturedCount = function( design, board) {
	if (_.isUndefined( board.maxCaptureCount)) {
		var maxCnt = 0;
		var capturingMoves = _.filter( board.moves, function( move) {
								return Dagaz.Model.countCapturingActions( board, move) > 0;
							});
		
		_.each( capturingMoves, function( move) {
			var newBrd = board.apply( move);
			if (newBrd.player != board.player && Dagaz.Model.isSkipTurnComposite) {
				//	see if newBrd will skip the turn
				//	however, if a capturing cycle can occur, generate()-ing would go on forever (esp. without skip-turns).
				//	simply break generating any further if the last call was for checking a skip turn
				//	if newBrd really would yield a skip-turn there won't be any capturingMoves generated on it (so we won't get here on recursion), 
				//	but if it actually would not, then we might get here again without any need, since the check for a skip turn should/will fail anyway (so break the recursive calling now)
				if (!board.checkingForSkipTurn) {			//	if board is _not_ newBrd in the previous call
					newBrd.checkingForSkipTurn = true;		//	set the flag
					newBrd.generate( design);
					delete newBrd.checkingForSkipTurn;		//	clean up (defensive)
					if (newBrd.moves.length == 1 && newBrd.moves[0].isPass()) {
						newBrd = newBrd.apply( newBrd.moves[0]);						//	skip turn
					}
				}
			}
			
			move.maxCaptCnt = Dagaz.Model.countCapturingActions( board, move);		//	it _is_ a capturing move
			if (newBrd.player == board.player) {
				newBrd.generate( design);
				move.maxCaptCnt += getMaxCapturedCount( design, newBrd);			//	add max captured from continuation
			}
			if (move.maxCaptCnt > maxCnt) {
				maxCnt = move.maxCaptCnt;
			} 
		});
	
		board.maxCaptureCount = maxCnt;
	}
	return board.maxCaptureCount;
}

})();
