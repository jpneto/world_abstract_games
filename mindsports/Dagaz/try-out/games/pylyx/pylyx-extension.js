(function() {

Dagaz.Model.WIDTH  = 12;

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pylyx-extension") {
     checkVersion(design, name, value);
  }
}

//	Pylyx: key actions may differ for piece only (and other actions) - let player choose
Dagaz.Model.chooseFromEqualMoves = true;	//	flag for move-list-v3-mod & app-v5-mod

//	--- helpers for popup-dialog ---

var popupPosCnt = 2;	//	max number of positions in a movement choice popup

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

Dagaz.Model.defPopups = function( view) {
	var dialogY = (12 + (396 - 55) / 2) | 0;	//	55 = height of dialog
	//	create all popups from 2 and up to popupPosCnt positions
	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions 
		view.defPopup( "Promote" + posCnt, 24 + (396 - (10 + posCnt*(40+2) + 8))/2, dialogY);		//	center on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			view.defPopupPosition( "X" + ip, 10 + ip*(40+2), 8, 40, 40);
		});
	});
}

//	--- end of helpers for popup-dialog ---


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	var postfix = "";
	if (move.actions.length > 1) {
		postfix += ":" + getStackHeight( move.actions[0][2][0]);	//	size of moving part
	}
	return moveToSaveString( move, board, 0) + postfix;	//	limit to first action only
}


//	returns height of the given piece
var getStackHeight = function( piece) {
	return piece.type + 1;
}

var nextPlayer = function(player) {
  if (player == 1) {
      return 2;
  } else {
      return 1;
  }
}


//	returns the resulting piece
var pushToBottom = function( piece, cnt) {
  if (_.isUndefined( cnt)) cnt = 1;
	return Dagaz.Model.createPiece( piece.type + cnt, +piece.player);
}

//	returns the popped part, or null if piece isn't big enough
var popFromTop = function( piece, cnt) {
	if (_.isUndefined( cnt)) cnt = 1;
	return piece.type < cnt-1 ? null : Dagaz.Model.createPiece( cnt-1, +piece.player);
}


var noReserve = Dagaz.Model.noReserve;

Dagaz.Model.noReserve = function(board, piece, player) {
	if (!player) return noReserve( board, piece);	//	take standard one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return (board.reserve[piece][player] <= 0);
		}
	}
	return false;
}

var getReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return board.reserve[piece][player];
		}
	}
	return null;
}

var clearReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			board.reserve[piece][player] = 0;
		}
	}
}



var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display sometimes lags behind (showing the piece just jumped on, instead of the resulting piece which flashes briefly in sight), 
	//	so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!
	//	flashing still occurs - new pce, old pce, new pce - but now the end result is correct

	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {		//	slide (drops don't need special attention)

			var piece  = board.getPiece(move.actions[0][0][0]);
			var target = board.getPiece(move.actions[0][1][0]);
			if ((piece !== null)) {		
				var len = getStackHeight( piece);
				if (_.indexOf( [2,3,4], move.mode) >= 0) {	//	resp. top1-, top2-, top3-type
					   piece = popFromTop( piece, move.mode - 1);
					   if (piece !== null) {	//	defensive
						   var p = Dagaz.Model.createPiece( len - move.mode, +piece.player);
						   move.dropPiece( move.actions[0][0][0], p);	//	leave behind remaining stack
					   }
					   
				}
				//	merge with target now done here
				if (target !== null) {
					piece = pushToBottom( piece, getStackHeight( target));
				}
				move.actions[0][2] = [ piece ];
			}
		}
	});
	CheckInvariants(board);
}


//	returns the list[by player] of the pieces in hand for each
var getInHand = function( design, board) {
	var inHand = [];
	
	_.each( design.allPlayers(), function( plr) {
		inHand[ plr] = getReserve( board, 0, plr);
	});
	
	return inHand;
}

var drawInHand = function( ctx, plrName, cnt) {
	var stack = Dagaz.View.getView().piece[ plrName + " Man" + (cnt > 1 ? cnt : "")];
	ctx.drawImage( stack.h, 0, 0, stack.dx, stack.dy);
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var inHand = getInHand( app.design, app.board);

	if (document.getElementById( "WhiteInHand") != null) {
		if (inHand[ 1] > 0) {
			drawInHand( WhiteInHand.getContext('2d'), "White", inHand[ 1])
			WhiteInHand.style.visibility = 'visible';
		}
		else {
			WhiteInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "BlackInHand") != null) {
		if (inHand[ 2] > 0) {
			drawInHand( BlackInHand.getContext('2d'), "Black", inHand[ 2])
			BlackInHand.style.visibility = 'visible';
		}
		else {
			BlackInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "AllInHand") != null) {
		AllInHand.style.visibility = (inHand[ 1] <= 0 && inHand[ 2] <= 0) ? 'hidden' : 'visible';
	}
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var winner = _.find( design.allPlayers(), function( plr) { 
					//	look for a single piece,including off pieces
					if (getReserve( board, 0, plr) == 0) {
						var pce;
						var pceCnt = 0;
						if (!_.some( design.allPositions(), function( pos) { 
									pce = board.getPiece( pos); 
									if (pce !== null && pce.player == plr) pceCnt++;
									return pceCnt > 1;
								})) {
							//	not found more than 1 piece for this plr
							return true;	//	so he wins
						}
					}
					return false;
				});

	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}

	return checkGoals( design, board, player);
}


})();
