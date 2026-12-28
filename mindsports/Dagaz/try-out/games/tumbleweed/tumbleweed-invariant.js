(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "tumbleweed-invariant") {
     checkVersion(design, name, value);
  }
}


//Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass move (mode 3) and swap (mode = 2)
	return (move.mode == 3) ? "" : (move.mode == 2) ? moveToSaveString( move, board, 0) : moveToSaveString( move, board);
}


//	returns the number of pieces (of board.player) that can be 'seen' from pos
var countFriendsInSight = function( design, board, pos) {
	if (_.isUndefined( board.friendsInSight)) board.friendsInSight = [];
	if (_.isUndefined( board.friendsInSight[ pos])) {
		board.friendsInSight[ pos] = 0;
		_.each( design.allDirections(), function( dir) {
			for (var npos = design.navigate( board.player, pos, dir) ; npos !== null ; npos = design.navigate( board.player, npos, dir)) {
				var npce = board.getPiece( npos);
				if (npce !== null) {
					if (npce.player == board.player) board.friendsInSight[ pos]++;
					break;
				}
			}
		});
	}
	return board.friendsInSight[ pos];
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.mode == 2) {		//	played move is of swap-type = drop on enemy stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off when a dropped on stone is moved later, so use this ugly brute force method to clear up.()
		//	in tumbleweed the other flipped piece sometimes doesn't refresh
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
		
			case 1:		//	setup-type
				break;
		
			case 2:		//	swap-type
				var target = move.actions[0][1][0];
				var droppedOnPce = board.getPiece( target);
				if (droppedOnPce != null) {			//	target is not empty, so proper swap
					//	flip my existing piece(s) too
					_.each( _.keys( board.pieces), function( pos) {
						piece = board.pieces[ pos];
						if (piece.player == board.player && pos != target) {	//	target is already 'flipped'
							move.movePiece( +pos, +pos, piece.changeOwner( opponent( piece.player)), 1);		//	dropPiece() interferes with the key move drop
						}
					});
					break;
				}
				//	continue to normal-type when no swap
				
			case 0:		//	normal-type
				//	number of friendly pieces in sight must equal the dropped stack height (== piece type)
				if (move.actions[0][2][0].type != countFriendsInSight( design, board, move.actions[0][1][0])) {
					move.failed = true;
					break;
				}
				break;
		
			case 3:		//	pass-type
				move.failed = true;		//	for the moment - the way of passing doesn't go well with growing your own stacks
				break;
		
			case 4:		//	setup-opponent-type
				var pos = move.actions[0][1][0];
				var piece = move.actions[0][2][0];
				if (piece !== null && piece.getType() == "Stack1-opp") {
					move.dropPiece( pos, Dagaz.Model.createPiece( Dagaz.find( design.pieceNames, "Stack1"), opponent( piece.player)));
				}
				break;
		}
		
	});

	CheckInvariants( board);
}


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
		board.scores = [];
		_.each( design.allPlayers(), function( plr) {	board.scores[ plr] = 0;	});
		_.each (_.keys( board.pieces), function( pos) {
			if (board.pieces[ pos]) board.scores[ board.pieces[ pos].player]++;
		});	
	}
	
	return board.scores;
}

//	Dagaz.Model.isPass( move, board)
//	input	move		ZrfMove object
//			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
//	returns true if given move constitutes a pass == a drop on one of the player's own piece
Dagaz.Model.isPass = function( move, board) {             //     catch 'pass' move
	return move.isPass();		//	fall back to standard pass, at least temporarily, because ...
	
	//	the code below returns true when a stack is grown, so WRONG!
	if (_.isUndefined( move) || !move.isDropMove()) return false;
	if (_.isUndefined( board)) return move.isPass();
	var piece = board.getPiece( move.actions[0][1][0]);
	return (piece !== null && piece.player == board.player);
}

//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null && board.parent.parent !== null) {
		ssPass = Dagaz.Model.isPass( board.move, board.parent) && Dagaz.Model.isPass( board.parent.move, board.parent.parent);
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (subsequentPass( board)	//	two passes in a row
		|| _.isUndefined( _.find( Dagaz.Model.getAllBoardPositions( design), function( pos) { return board.getPiece( pos) === null}))
			//	or board is full
		) {
		var scores = getScores( design, board);
		var oppon = player == 1 ? 2 : 1;
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	
	return checkGoals( design, board, player);
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = getScores( app.design, board);

	if (document.getElementById( "RedScore") != null) RedScore.innerHTML = scores[ 1];
	if (document.getElementById( "PurpleScore") != null) PurpleScore.innerHTML = scores[ 2];
	
	var toMoveText = "to move";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 1:			//	setup-type
			case 4:			//	setup-opponent-type
				toMoveText = "to setup";
				break;
			case 2:			//	swap-type
				toMoveText += "/swap";
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}

})();
