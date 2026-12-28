(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "notubytu-extension") {
      checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass; limit to first action only (so automatic captures are not saved)
	return move.mode == 2 ? "" : moveToSaveString( move, board, 0);
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


//	returns the list[by player] of each score = stones on the board
//	list[ 0] is the list of empty board positions
var getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
		var scores = [];
		scores[ 0] = [];
		_.each( design.allPlayers(), function( plr) { scores[ plr] = 0});
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece( pos);
			if (piece === null) {
				scores[ 0].push( pos);
			} else {
				scores[ piece.player]++;
			}
		});
		//	SCRATCHED: add vacant points (= scores[ 0]) that are completely surrounded by stones of one colour
//		_.each( scores[ 0], function( vacant) {
//			var firstPlayer;
//			if (_.every( design.allDirections(), function( dir) {
//					var nb = design.navigate( 1, vacant, dir);
//					if (nb === null) return false;				//	so, cells on the edge can't be completely surrounded
//					var piece = board.getPiece( nb);
//					if (piece !== null) {
//						if (_.isUndefined( firstPlayer)) firstPlayer = piece.player;
//						return piece.player == firstPlayer;
//					}
//					return false;
//				}) ) {
//				//	completely surrounded by stones of one colour
//				scores[ firstPlayer]++;
//			}
//		});

		board.scores = scores;
	}

	return board.scores;
}

//	returns true if given move is a pass
var isPass = function( move) {
	if (_.isUndefined( move)) return false;
	return move.isPass() || move.mode == 2;		//	pass-type
}

//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board !== null && board.parent !== null) {
		ssPass = isPass( board.move) && isPass( board.parent.move);
	}
	return ssPass;
}

//	returns true if every position is occupied
var isBoardFull = function( design, board) {
	if (_.isUndefined( board.isFull)) {
		board.isFull = _.keys( board.pieces).length == Dagaz.Model.getAllBoardPositions( design).length;
	}
	return board.isFull;
}

//	returns true if all valid moves are a pass
var onlyPassAvailable = function( design, board) {
	if (_.isUndefined( board.onlyPassAvailable)) {
		board.generate(); 	//	make sure board.moves are determined (they typically are not on checkGoals())
		board.onlyPassAvailable = _.every( board.moves, function( move) {
										return move.mode == 2 || !_.isUndefined( move.failed);		//	ignore failed move
									});
	}
	return board.onlyPassAvailable;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var scores = getScores( design, board);
	//	the game is concluded only on ...
	if (subsequentPass( board)		//	two passes in succession
		||																		//	or on full board, but ...
		(isBoardFull( design, board) && onlyPassAvailable( design, board))		//	full board may have captures to do
		) {
		var scores = getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

var checkDirection = function( design, board, pos, dir, captured) {
	var firstInLine;
	while (pos !== null) {
		pos = design.navigate(board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece(pos);
			if (piece === null) return false;
			if (piece.player == board.player) return captured.length > 0;
			if (_.isUndefined( firstInLine)) {
				firstInLine = piece.player;
			}
			else {
				if (!gameVariant && piece.player != firstInLine) return false;	//	default: capturing mixed lines is not allowed
			}
			captured.push(pos);
		}
	}
	return false;
}

//	add to list capturedAccu the position that is captured by given pos and direction
var checkDirection = function( design, board, pos, dir, capturedAccu) {
	var captured = [];
	
	for (var steps = 0 ; pos !== null && steps < 2 ; steps++) {
		pos = design.navigate(board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece( pos);
			if (piece === null) return false;
			if (piece.player == board.player) {
				_.each( captured, function( c) {
					capturedAccu.push( c);
				});
				return captured.length > 0;
			}
			captured.push( pos);
		}
	}
	return false;
}


//	returns the orthodirections, ordered to cyclic walk a 2-by-2, starting with east, then south
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( design.allOrthoDirections)) {
		design.allOrthoDirections = _.map( [ "e", "s", "w", "n"], function( dirName) {
										return design.getDirection( dirName);
									});
	}
	return design.allOrthoDirections;
}

//	returns the list of all quadruples (a list of 4 positions) that form a 2-by-2 on the board
var getAll2by2s = function( design) {
	if (_.isUndefined( design.all2by2s)) {
		design.all2by2s = [];
		var a2by2 = [];
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			a2by2 = [];
			//	look for a direction that puts the 2-by-2 off the board
			_.find( getAllOrthoDirections( design), function( odir) {
				pos = design.navigate( 1, pos, odir);
				if (pos === null) return true;
				a2by2.push( pos)
			});
			if (a2by2.length == 4)	design.all2by2s.push( a2by2);
		});
	}
	
	return design.all2by2s;
}

//	returns the list of the quadruples of which the given pos is a part
var getPos2by2s = function( design, pos) {
	if (_.isUndefined( design.pos2by2s)) {
		design.pos2by2s = [];
		_.each( getAll2by2s( design), function( a2by2) {
			_.each( a2by2, function( p) {
				if (_.isUndefined( design.pos2by2s[ p])) design.pos2by2s[ p] = [];
				design.pos2by2s[ p].push( a2by2);
			})
		});
	}
	
	return design.pos2by2s[ pos];
}

//	returns true if any pos from posList is part of a monochrome 2-by-2
//	when posList is not an array it will be converted to one
var monochrome2by2 = function( design, board, posList) {
	if (!_.isUndefined( posList) && !_.isArray( posList)) {
		posList = [ posList];
	}
	return _.some( posList, function( pos) {
				var piece = board.getPiece( pos);
				if (piece === null) return false;
				var color = piece.player;
				return _.some( getPos2by2s( design, pos), function( a2by2) {
							return _.every( a2by2, function( p) {
										piece = board.getPiece( p);
										return piece !== null && piece.player == color;
									});
						});
			});
}

//	let the given move (to be generated) skip capt-type mode for the next one - now default behaviour by turn-order
//var skipCaptType = function( board, move) {
//	move.goTo( 6 - 2*board.player);		//	Black -> 4, White -> 2
//}

//	let the given move (to be generated) go to capt-type mode for the next one
var continueCaptType = function( board, move) {
	move.goTo( board.player + 1);		//	Black -> 2, White -> 3
}

//	go to next player's place-type (assumed: from capt-type)
var continuePlaceType = function( board, move) {
	if (board.player == 1) move.goTo( 5);		//	Black -> 5, White is automatic (by turn-order)
}


var Extension = Dagaz.Model.Extension;		//	to have the forced pass trick work properly

Dagaz.Model.Extension = function( board) {
/*
	if (board.move && board.move.mode == 0) {	//	played move is of center-type
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off when a dropped on stone is moved later, so use this ugly brute force method to clear up.()
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}
*/
	var design = Dagaz.Model.design;

	_.each(board.moves, function( move) {
		var target = move.actions[0][1][0];

		switch (move.mode) {
			case 0:			//	swap-type
				if (board.move) move.goTo( 4);		//	after second move, go to Black place
				break;
			
			case 1:			//	place-type
				//	see if this placement creates a monochrome 2-by-2
				if (monochrome2by2( design, board.apply( move), target)) {
					move.failed = true;
					break;
				}
				
				var captured = [];
				
				_.each( design.allDirections(), function( dir) {
					checkDirection( design, board, target, dir, captured);		//	accumulate all positions that could be captured
				});
				
				//	weed out any single capture that creates a monochrome 2-by-2
				captured = _.filter( captured, function( pos) {
								var tempMove = move.clone( 2);		//	start with fresh clone, also of actions list (level < 2)
								var piece = board.getPiece( pos);
								if (piece !== null) {		//	defensive
									tempMove.movePiece( pos, pos, piece.flip());						
									return !monochrome2by2( design, board.apply( tempMove), pos);
								}
							});

				
				if (captured.length == 0) {		//	no captures (left)
//					//	skip capt-type
//					skipCaptType( board, move);
					break;
				}
				
				//	see if all (remaining) captures together create some monochrome 2-by-2
				var tempMove = move.clone( 2);		//	start with fresh clone, also of actions list (level < 2)
				_.each( captured, function( pos) {
					var piece = board.getPiece( pos);
					if (piece !== null) {		//	defensive
						tempMove.movePiece( pos, pos, piece.flip());
					}
				});
				if (monochrome2by2( design, board.apply( tempMove), captured)) {
					//	let user pick which captures he wants
					//	to allow choice, defer the captures to their own phase (capt-type)
					//	so remember context
					move.actions.push([ null, null, [{
									exec: function(obj) {
												if (!_.isUndefined( obj.reserve)) {
													obj.captPoss = captured;
													obj.captFrom = target;
													obj.ko = captured;		//	just to mark them
												}
											}
								}], 1]);
					//	continue to capt-type
					continueCaptType( board, move);
				}
				else {		//	no 2-by-2 violation
					move.actions = tempMove.actions;	//	so go ahead with all captures
//					//	and skip capt-type
//					skipCaptType( board, move);
				}
				
				break;
			
			case 2:			//	pass-type
//				//	skip capt-type
//				skipCaptType( board, move);
				break;
			
			case 3:			//	capt-type
				if (board.captPoss) {		//	defensive
					if (!_.contains( board.captPoss, target)) {
						move.failed = true;		//	defensive - should not occur!
						break;
					}
					//	remaining captures - note that any single capture from board.captPoss is allowed, so target is OK
					var captured = _.filter( board.captPoss, function( cp) {
										return cp != target;
									});;
					
					//	weed out any single (remaining) capture that creates a monochrome 2-by-2
					captured = _.filter( captured, function( pos) {
									var tempMove = move.clone( 2);		//	start with fresh clone, also of actions list (level < 2)
									var piece = board.getPiece( pos);
									if (piece !== null) {		//	defensive
										tempMove.movePiece( pos, pos, piece.flip());						
										return !monochrome2by2( design, board.apply( tempMove), pos);
									}
								});
			
					if (captured.length > 0) {				
						//	see if all (remaining) captures together create some monochrome 2-by-2
						var tempMove = move.clone( 2);		//	start with fresh clone, also of actions list (level < 2)
						_.each( captured, function( pos) {
							var piece = board.getPiece( pos);
							if (piece !== null) {		//	defensive
								tempMove.movePiece( pos, pos, piece.flip());
							}
						});
						if (monochrome2by2( design, board.apply( tempMove), captured)) {
							//	let user pick which captures he wants
							//	to allow choice, defer the captures to their own phase (capt-type)
							//	so remember (new) context
							move.actions.push([ null, null, [{
											exec: function(obj) {
														if (!_.isUndefined( obj.reserve)) {
															obj.captPoss = captured;
															obj.captFrom = board.captFrom;
															obj.ko = captured;		//	just to mark them
														}
													}
										}], 1]);
							//	and capture some more
							continueCaptType( board, move);
						}
						else {		//	no 2-by-2 violation by all (remaining) captures together
							move.actions = tempMove.actions;	//	so go ahead with all captures
							//	and go to next player's place
							continuePlaceType( board, move);
						}
					}
					else {		//	no captures (left)
						continuePlaceType( board, move);
					}
				}
				else {	//	nothing to capture - should not occur!
					move.failed = true;
				}
				break;
		}
		//	NOT NEEDED now the capt-types are set aside in turn-order
		//	detect if the next board and player has a valid place move
		//	if not, skip to his capt-type move to generate a (single!) forced pass
		//	this works in all but the final position, since no valid move will exist to tack this trick on
//		if (!move.failed) {
//			var nextBrd = board.apply( move);
//			if (nextBrd.player != board.player) {
//				var tempPce = Dagaz.Model.createPiece( 0, nextBrd.player);
//				if (!_.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {		//	not some drop valid
//						if (nextBrd.getPiece( pos) !== null) return false;
//						var tempMove = Dagaz.Model.createMove( 1);		//	place-type
//						tempMove.dropPiece( pos, tempPce);
//						return !monochrome2by2( design, nextBrd.apply( tempMove), pos);
//					}) ) {
//					//	skip place-type, go directly to capt-type (although there is nothing to capture), 
//					//	so a single forced pass is generated instead of a double
//					move.goTo( nextBrd.player*2 + 1);		//	Black -> 3, White -> 5
//				}
//			}
//		}
	});
	
	if (onlyPassAvailable( design, board)) {		//	let forced pass kick in
		board.moves = [];		//	this will, however, create a forced pass with mode 0 (generates a double pass, if the capt-types were not set aside in turn-order)
								//	so handle that within updateMSGameInfo()
//		board.moves = [ Dagaz.Model.createMove( 2)];	//	so: create with proper pass mode (still generates a double pass, if not for that trick)
														//								a double pass would increment the ply count when it shouldn't
														//	otoh, a non-empty actions list will not increment the ply on game's conclusion (it should do for proper comment)
	}
	
	Extension(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = getScores( app.design, board);

	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 1];
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 2];
	
	var toMoveText = "to place";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 0:			//	swap-type
				if (board.move && !board.moves[0].isPass()) toMoveText += "/swap";		//	don't add on the very first move, or when a forced pass kicked in
				break;
			case 3:			//	capt-type
				toMoveText = "to choose flip ";
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}

})();
