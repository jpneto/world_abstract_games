(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "cannons-n-bullets-invariant") {
     checkVersion(design, name, value);
  }
}


Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions
	return moveToSaveString( move, board, 0);
}


var centerPos;

var getCenter = function( design, board) {
	if (_.isUndefined( centerPos)) centerPos = +design.zonePositions( design.getZone( "center-zone"), board.player)[ 0];
	return centerPos;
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
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();
	
	var cannon = design.getPieceType("Cannon");
	var bullet = design.getPieceType("Bullet");

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
		
			case 1:		//	setup-type
				if (move.actions[0][1][0] == getCenter( design, board)) {
					move.failed = true;
				}
				else {
					if (_.some( _.keys( board.pieces), function( pos) {
							return board.pieces[ pos].player == opponent( board.player);
						})) {
						move.goTo( 3);		//	Black normal
					}
				}
				break;
		
			case 2:		//	swap-type
				if (move.actions[0][1][0] == getCenter( design, board)) {
					move.failed = true;
				}
				else {
					if (board.getPiece( move.actions[0][1][0]) !== null) {		//	true swap
						move.goTo( 0);		//	another White setup
					}
				}
				break;
				
			case 0:		//	normal-type
				if (move.isDropMove()) {
					if (move.actions[0][1][0] == getCenter( design, board)) {
						//	drop on center is only allowed after a fired cannon i.e. when a bullet piece exists
						if (!_.some( _.keys( board.pieces), function( pos) {
								return board.pieces[ pos].type == bullet;
							})) {
							move.failed = true;
							break;
						}
					}
					
					var friendsInSight = countFriendsInSight( design, board, move.actions[0][1][0]);
					//	cannon drop: only if a friendly piece is in sight
					//	cannon-n-bullet drop: at least 3 friendly pieces in sight
					if (friendsInSight > 2) {
						if (move.actions[0][2][0].type == cannon) {
							move.failed = true;
						}
					}
					else if (friendsInSight > 0) {
						if (move.actions[0][2][0].type != cannon) {
							move.failed = true;
						}
					}
					else {
						move.failed = true;
					}
				}
				else {		//	fire
					//	leave a Cannon behind
					move.dropPiece( move.actions[0][0][0], Dagaz.Model.createPiece( cannon, board.player));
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

//	returns true if two (forced) passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass();
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (subsequentPass( board)) {	//	two passes in a row
		var scores = getScores( design, board);
		var oppon = opponent( player);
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

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];
	
	var toMoveText = "to move";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 1:			//	setup-type
				toMoveText = "to setup";
				break;
			case 2:			//	swap-type
				toMoveText = "to setup/swap";
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}

})();
