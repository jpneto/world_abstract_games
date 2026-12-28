(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "knightvision-invariant") {
     checkVersion(design, name, value);
  }
}


Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching the swap move (whose target is ignored, so its notation equals that of a drop-swap)
	return move.mode == 2 ? Dagaz.Model.posToString( move.actions[0][0][0]) : moveToSaveString( move, board, 0);
}


var allKnightDirections;

var getAllKnightDirections = function( design) {
	if (_.isUndefined( allKnightDirections)) {
		allKnightDirections = [ 
					design.getDirection( "n-nnw"),	design.getDirection( "n-nne"), 
				design.getDirection( "nw-nnw"),			design.getDirection( "ne-nne"),
			design.getDirection( "nw-ww"),					design.getDirection( "ne-ee"),
			design.getDirection( "sw-ww"),					design.getDirection( "se-ee"),
				design.getDirection( "sw-ssw"),			design.getDirection( "se-sse"),
					design.getDirection( "s-ssw"),	design.getDirection( "s-sse")
		];
	}
	return allKnightDirections;
}


//	returns the number of pieces (of board.player) that can be 'seen' a Knight's move away from pos
var countFriendsInSight = function( design, board, pos) {
	if (_.isUndefined( board.friendsInSight)) board.friendsInSight = [];
	if (_.isUndefined( board.friendsInSight[ pos])) {
		board.friendsInSight[ pos] = 0;
		_.each( getAllKnightDirections( design), function( dir) {
//			for (var npos = design.navigate( board.player, pos, dir) ; npos !== null ; npos = design.navigate( board.player, npos, dir)) {
			for (var npos = design.navigate( board.player, pos, dir) ; npos !== null ; npos = null) {	//	end after only one step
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

//	if (board.move && board.move.mode == 2) {		//	played move is of swap-type = drop on enemy stone - NOT needed now it's a move
//		//	limiting this trick to specific moves prevents display flicker on others.
//		//	(display can be off when a dropped on stone is moved later, so use this ugly brute force method to clear up.()
//		setTimeout( function() { 
//						var view = Dagaz.View.getView(); 
//						view.reInit( view.controller.getBoard()); 
//						view.invalidate();
//							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!
//
//	}

	var design = Dagaz.Model.getDesign();
	
	var knight = design.getPieceType("Knight");

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
		
			case 1:		//	setup-type
				var onBoardCnt = _.keys( board.pieces).length;
				if (board.player == 1 && onBoardCnt == 1) {		//	Black has swapped earlier, and White drops his first knight now
					move.goTo( 3);		//	Black normal
				}
				break;
		
			case 2:		//	swap-type (now a move instead of a drop)
				//	find equivalent position: swap X <-> Y and flip the piece
				Dagaz.Model.WIDTH = Math.sqrt( design.positions.length);		//	square board
				var pos = move.actions[0][0][0];
				move.actions[0][1][0] = Dagaz.Model.getY( pos) + Dagaz.Model.getX( pos) * Dagaz.Model.WIDTH;		//	X <-> Y !
				move.actions[0][2][0] = move.actions[0][2][0].flip();
				
				move.goTo( 0);		//	another White setup
				break;
				
			case 0:		//	normal-type
				if (move.isDropMove()) {

					var friendsInSight = countFriendsInSight( design, board, move.actions[0][1][0]);
					//	knight drop: only if a friendly piece is a Knight's move away
					//	knight-n-axe drop: at least 3 friendly pieces a Knight's move away
					if (friendsInSight > 2) {
						if (move.actions[0][2][0].type == knight) {
							move.failed = true;
						}
					}
					else if (friendsInSight > 0) {
						if (move.actions[0][2][0].type != knight) {
							move.failed = true;
						}
					}
					else {
						move.failed = true;
					}
				}
				else {		//	fire
					//	leave a Knight behind
					move.dropPiece( move.actions[0][0][0], Dagaz.Model.createPiece( knight, board.player));
				}
				break;
		}
		
	});

	CheckInvariants( board);
}


//	returns true if two (forced) passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass();
	}
	return ssPass;
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	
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
