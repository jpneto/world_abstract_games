(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "zumo-extension") {
     checkVersion(design, name, value);
  }
}

// Dagaz.Model.isSkipTurnComposite = true;		//	handle (theoretical) forced pass properly - now automatic

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first action only (so pulls are not saved, since they're automatic)
	return moveToSaveString( move, board, 0);
}


//	holds all valid positions (from play-zone), assuming it's the same for all players
var getAllPlayPositions = function( design) {
	if (_.isUndefined( design.allPlayPositions)) {
		var iPlayZone = design.getZone( "play-zone");
		design.allPlayPositions = iPlayZone === null ? [] : Array.from( design.zonePositions( iPlayZone, 1));
	}
	return design.allPlayPositions;
}

var getAllOuterPositions = function( design) {
	if (_.isUndefined( design.allOuterPositions)) {
		var iOuterZone = design.getZone( "outer-zone");
		design.allOuterPositions = iOuterZone === null ? [] : Array.from( design.zonePositions( iOuterZone, 1));
	}
	return design.allOuterPositions;
}

//	override
//	returns all positions (play-zone + outer-zone)
Dagaz.Model.getAllBoardPositions = function( design) {
	if (_.isUndefined( design.allBoardPositions)) {
		design.allBoardPositions = _.union( getAllPlayPositions( design), getAllOuterPositions( design));
	}
	return design.allBoardPositions;
}


//	returns lists[by player] of {position, piece, direction} that can be 'seen' from pos
var getPiecesInSight = function( design, board, pos) {
	if (_.isUndefined( board.piecesInSight)) board.piecesInSight = [];
	if (_.isUndefined( board.piecesInSight[ pos])) {
		board.piecesInSight[ pos] = [];
		_.each( design.allPlayers(), function( plr) {	board.piecesInSight[ pos][ plr] = [];	});
		_.each( design.allDirections(), function( dir) {
			for (var npos = design.navigate( board.player, pos, dir) ; npos !== null ; npos = design.navigate( board.player, npos, dir)) {
				var npce = board.getPiece( npos);
				if (npce !== null) {
					board.piecesInSight[ pos][ npce.player].push( { position:npos, piece:npce, direction:dir});
					break;
				}
			}
		});
	}
	return board.piecesInSight[ pos];
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && _.contains( [ 0, 1], board.move.mode)) {	//	played move is of swap-/pull-type = drop on/move to enemy/friendly stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off when a dropped on stone is moved later, so use this ugly brute force method to clear up.()
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	_.each( board.moves, function( move) {
		var target = move.actions[0][1][0];
		
		switch (move.mode) {
				
			case 0:		//	place-type
				var pcsInSight = getPiecesInSight( design, board, target);
				var friendsInSight = pcsInSight[ board.player];
				if (friendsInSight.length > 0) {
					_.each( friendsInSight, function( pceInSi) {
						//	pull my pieces towards me
						var to = design.navigate( board.player, pceInSi.position, design.opposite( pceInSi.direction));
						move.movePiece( pceInSi.position, to, pceInSi.piece);
					});
					//	check for opponents in sight _after_ applying this move (so far), or a pulled stone may block a sight line
					//	we could have refrained from this check here and let the push-type handler conclude there's nothing to push
					//	but that's a bit lazy, really
					var opponentsInSight = getPiecesInSight( design, board.apply( move), target)[ opponent( board.player)];
					if (opponentsInSight.length > 0) {
						//	set board counter for energy units = number of pushes allowed
						move.actions.push([ null, null, [{
										exec: function(obj) {
													if (!_.isUndefined( obj.reserve)) {
														obj.pushCnt = friendsInSight.length;
														obj.pushFrom = target;
													}
												}
									}], 1]);
					}
					else {		//	no opponents in sight
						//	skip push-type
						move.goTo( 6 - board.player*2);		//	Black -> 4, White -> 2
					}
				}
				else {		//	no friends in sight - allowed only on the very first move of each player
					if (board.move) {		//	at least 1 move played
						if (_.keys( board.pieces).length > 1) {		//	at least 2 stones on the board
							move.failed = true;
						}
						else {		//	special case: after a swap, Black must place his first piece (again), so ...
							//	skip push-type
							move.goTo( 6 - board.player*2);		//	Black -> 4, White -> 2
						}
					}
				}
				break;
		
			case 1:		//	swap-type
				break;
		
			case 2:		//	push-type
				if (board.pushCnt) {		//	defensive
					var pcsInSight = getPiecesInSight( design, board, board.pushFrom);
					var opponentsInSight = pcsInSight[ opponent( board.player)];
					var oppInSi = _.findWhere( opponentsInSight, { position: move.actions[0][0][0]});
					if (!oppInSi) {
						move.failed = true;
						break;
					}
					if (move.actions[0][0][0] != target) {	//	otherwise it's a skip-push - fine, but ends all pushes
						//	only allow proper push direction, assuming a single step
//						if (design.findDirection( move.actions[0][0][0], target) != oppInSi.direction) {
//							move.failed = true;
//							break;
//						}
						//	alternatively, allow for multiple unit steps in one go
						var stepPos = design.navigate( board.player, move.actions[0][0][0], oppInSi.direction);
						var stepCnt = 1;
						for ( ; stepPos !== null && stepPos != target && stepCnt < board.pushCnt
								 ; stepPos = design.navigate( board.player, stepPos, oppInSi.direction), stepCnt++) {
							if (board.getPiece( stepPos) !== null) move.capturePiece( stepPos);
						}
						if (stepPos === null || stepPos != target) {	//	didn't reach target, so ...
							move.failed = true;
							break;
						}
					
						//	update board counter for energy units = number of pushes allowed
						var newCnt = board.pushCnt - stepCnt;
						if (newCnt > 0) {
							//	verify that this move won't conclude the game
							if (!_.contains( getAllOuterPositions( design), move.actions[0][1][0])) {
								move.actions.push([ null, null, [{
												exec: function(obj) {
															if (!_.isUndefined( obj.reserve)) {
																obj.pushCnt = newCnt;
																obj.pushFrom = board.pushFrom;
															}
														}
											}], 1]);
								//	push some more
								move.goTo( board.player*2 + 1);		//	Black -> 3, White -> 5
							}
							//	else no continuation (by same player), so the ply is properly finished too
						}
					}
				}
				else {
					move.failed = true;
				}
				break;
		}
		
	});

	CheckInvariants( board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for a stone in the outer-zone
	var ozPos = _.find( getAllOuterPositions( design), function( pos) { return board.getPiece( pos) !== null; } );
	
	if (!_.isUndefined( ozPos)) {
		//	found one - player in outer-zone loses
		return board.getPiece( ozPos).player == player ? -1 : 1;
	}
	return checkGoals( design, board, player);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	
	var toMoveText = "to place";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 1:			//	swap-type
				toMoveText += "/swap";
				break;
			case 2:			//	push-type
				toMoveText = "to push";
				if (!_.isUndefined( board.pushCnt)) toMoveText += "<br /><span style='color:#E82B31;font-weight:bold;'>" + board.pushCnt + "</span> unit" + (board.pushCnt > 1 ? "s" : "");
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}

}


//	override from ko-mod.js
var isKoSituation = Dagaz.Model.isKoSituation;

//	returns true if Ko-situation applies, i.e. if equality needs to be determined between the two given boards
//	default: same player to move
Dagaz.Model.isKoSituation = function( prevBrd, nextBrd) {
	//	the player initiating the cycle must be disallowed to play that move a third time
	//	NOT standard ko: the opponent recreates the initial position (which will be with a different move than the one above)
	//	not sure if it's proper, but it feels more in line with what's intended: prevent direct cyclic confrontation
	//	otherwise, a drop different from the (first) cycling drop is prohibited right after ko forbade the opponent's push option
	//		and that - ko preventing a non-cycling move - just doesn't feel right
//	return prevBrd.move && (isKoSituation( prevBrd, nextBrd) && prevBrd.move.toString() == nextBrd.move.toString());

	//	alternative, more in line with standard ko, but without preventing a non-cycling move:
	//	drawbacks (both correct but confusing): 
	//	-	ko marker shows on pushable piece when skip-push is barred
	//	-	when push is barred the player still must move in-place to skip the push (ko is determined after my CheckInvariants() above)
	//		on the plus side, this makes explicit what's happening
	return prevBrd.parent && (isKoSituation( prevBrd, nextBrd) && prevBrd.parent.player == nextBrd.parent.player);
}


//	override to mark pushable pieces of current player
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawCriticalMarkers( view, ctx);
	showMarks( view, ctx);
}

var drawCriticalMarkers = function( view, ctx) {
	var board = view.controller.getBoard();
//	Dagaz.View.getViewExt( view).drawMarkers( ctx, "PushableMarker", getPushables( Dagaz.Model.getDesign(), board));
	Dagaz.View.getViewExt( view).drawMarkers( ctx, "PusherMarker", getPusher( Dagaz.Model.getDesign(), board));
}

//	returns the list of positions of pushable pieces
var getPushables = function( design, board) {
	if (_.isUndefined( board.pushables)) {	
		if (board.moves) {		//	otherwise not generated yet
			board.pushables = [];
			_.each( board.moves, function( move) {
				if (move.mode == 2 && !move.failed) {
					board.pushables.push( move.actions[0][0][0]);
				}
			});
		}
	}
	
	return board.pushables ? board.pushables : [];
}

//	returns, as a list, the position of the pusher piece
var getPusher = function( design, board) {
	return board.pushFrom ? [ board.pushFrom] : [];
}

})();
