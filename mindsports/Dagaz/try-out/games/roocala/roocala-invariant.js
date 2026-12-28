(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "roocala-invariant") {
     checkVersion(design, name, value);
  }
}

//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
//Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);			//	limit to first action
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


var totalCheckerCnt = 0;

var initCheckerCount = function( design, board) {		//	to be set in checkGoals()
	var checkerType = design.getPieceType("Checker");
	_.each( _.keys( board.pieces), function( pos) {
		if (pos != "null") {		//	why can pos be the string "null" ?? Anyway, _.keys() holds one.
			var pce = board.pieces[ pos];
			if (pce.type >= checkerType) {		//	defensive - any checker stack >= 1
				totalCheckerCnt += pce.type;
			}
		}
	});
	return totalCheckerCnt;
}

//	show the checker count
var countSize = 17;	//	centers nicely on 25x25 image
var countColor = "#FFFF00";	//	yellow

var showPiece = Dagaz.View.showPiece;

/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/
Dagaz.View.showPiece = function( view, ctx, frame, pos, piece, model, x, y) {
	//	first, draw the piece regularly.
	showPiece( view, ctx, frame, pos, piece, model, x, y);
	
	if (model) {
		var value = model.type;
		if (value > 0) {		//	excludes Rooks
			//	value is the number of checkers
			if (value > 1) {
				//	draw a number on top, centered, not wider than the piece width - 6
				ctx.font = countSize + 'px Verdana';
				ctx.fillStyle = countColor;
				ctx.textAlign = "center";		//	horizontal centered
				ctx.textBaseline = "middle";	//	vertical centered
				ctx.fillText( value + '', x + piece.dx/2, y + piece.dy/2, piece.dx-6);
			}
		}
	}
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	//	Display can be messed up (checkers disappearing) on autocomplete with movePiece()
	//	but with dropPiece, sometimes the sowing checker(s) remains when it shouldn't.
	//	It seems that (final) captures aren't applied to the view, while they are to the board.
	//	
	//	Even without generate(), the sowing checker(s) remains without this reInit
	//	but only on hybrid sowing !?!
	//	Still, without generate() in checkGoals() we can use a much smaller refresh delay! Much better!
	//	It seems this is now always called after the animation has finished, which is what we want!
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
//					view.invalidate();		//	done by reInit()
						} , 20);		//	well, reInit and invalidate together seems to do the trick :-!
										//	before: less time means the show of sowing a large pit is less nice
										//			it's still not (always) perfect, but more time isn't either

	var design = Dagaz.Model.getDesign();
	
	var nxtPitDir = design.getDirection( "next-pit");
	var tocDir = design.getDirection( "toc");
	var torDir = design.getDirection( "tor");
	var ownedZonePoss = design.zonePositions( design.getZone( "owned-zone"), board.player);
	var opponZonePoss = design.zonePositions( design.getZone( "oppon-zone"), board.player);
	var myCaptPos = getCaptPos( design, board.player);
	var myCaptPce = board.getPiece( myCaptPos);
//	var dummyPce = Dagaz.Model.createPiece( design.getPieceType( "Dummy"), board.player);
	
	var isOnOuterRing = function( pos) {
		return (_.contains( ownedZonePoss, pos) || _.contains( opponZonePoss, pos));
	}

	_.each( board.moves, function( move) {

		var myCaptCnt = myCaptPce ? myCaptPce.type : 0;		//	reset
		
		switch (move.mode) {
		
			case 0:		//	Rook's slide-type
				//	many conditions are handled in the zrf
				var to = move.actions[0][1][0];
				if (!_.contains( ownedZonePoss, to)) {		//	else just move the Rook
					if (board.getPiece( to) === null) {		//	else just replace existing Rook
						//	decrement checker count
						to = design.navigate( board.player, to, tocDir);
						var cPce = board.getPiece( to);		//	should be existing (see zrf)
						//	capture 1 checker
						if (cPce.type > 1) {
							move.dropPiece( to, cPce.promote( cPce.type - 1));
						}
						else {
							move.capturePiece( to);
						}
						//	increment captured
//						var cptPce = board.getPiece( myCaptPos);
//						move.dropPiece( myCaptPos, cPce.promote( 1 + (cptPce ? cptPce.type : 0)));
						move.dropPiece( myCaptPos, cPce.promote( ++myCaptCnt));
					}
				}
				break;
				
			case 1:		//	hybrid-sow-type
			case 2:		//	checker-sow-type
				var revSowActions = [];		//	collect the proper sow actions in reverse order
				var from = move.actions[0][0][0];
				var to = move.actions[0][1][0];
				var rookFrom;
//				var rookTo;
				if (move.mode == 1) {		//	hybrid sowing
					rookFrom = from;
//					rookTo = to;
					from = design.navigate( board.player, from, tocDir);	//	to checker layer
					//	when loading a game, 'to' will already be on the checker layer
//	now the zrf already takes care of that
//					var checkerTo = design.navigate( board.player, to, tocDir);
//					if (checkerTo !== null) to = checkerTo;
				}
				if (isOnOuterRing( from) && isOnOuterRing( to) && to != design.navigate( board.player, from, nxtPitDir)) {
					//	when starting on the edge, one can only stay on the edge in the counter-clockwise direction
					move.failed = true;
					break;
				}
				var fromPce = board.getPiece( from);		//	always a checker piece
				var toPce = board.getPiece( to);			//	ditto
				if (toPce) {
					toPce = toPce.promote( 1 + toPce.type)
				}
				else {
					toPce = Dagaz.Model.createPiece( 1, fromPce.player);
				}
				move.actions[0][2][0] = toPce;		//	modify the moving piece within the action
//	now the zrf already takes care of this
//				move.actions[0][1][0] = to;			//	make sure to target the checker layer => this will be saved too!
				
				revSowActions.unshift( move.actions[0]);		//	first sow action

				if (move.mode == 1) {		//	hybrid sowing
					move.dropPiece( rookFrom, Dagaz.Model.createPiece( 0, board.player));	//	restore the moving Rook (for now)					
				}
				
				var movePart = 1;
				var completedRounds = 0;
				var moveDir = design.findDirection( from, to);
				
				//	sets 'to' variable to the correct next cell to sow into
				//	also adjusts completedRounds and moveDir when appropriate
				var nextTo = function() {
								if (moveDir != nxtPitDir && isOnOuterRing( to)) {
									//	change direction when previous sow landed on outer ring
									moveDir = nxtPitDir;
								}
								to = design.navigate( fromPce.player, to, moveDir);
								if (to == from) {	//	skip original from 
									//	can't happen when started from inner area, so moveDir == nxtPitDir here
									to = design.navigate( fromPce.player, to, moveDir);
									completedRounds++;
								}
				}
				
				var fromPceVal = fromPce.type;
				if (fromPceVal) {		//	more to sow
					while (fromPceVal-- > 1) {		//	note the post-decrement
						fromPce = Dagaz.Model.createPiece( fromPceVal, fromPce.player);
						move.dropPiece( from, fromPce, movePart);	//	updated sowing checker piece
					
						++movePart;
						//	since there's at least 1 from-checker left, there's more to sow (as partial moves)
						nextTo();
						toPce = board.getPiece( to);	//	this is still the initial board, so we need to add completedRounds
						if (toPce) {
							toPce = toPce.promote( 1 + toPce.type + completedRounds)
						}
						else {
							toPce = Dagaz.Model.createPiece( 1 + completedRounds, fromPce.player);
						}
//						move.movePiece( from, to, toPce, movePart);
						move.dropPiece( to, toPce, movePart);	//	much better show, but ...
						
						revSowActions.unshift( _.last( move.actions));		//	collect the proper sow actions in reverse order
					}
//					move.dropPiece( from, dummyPce, ++movePart);	//	doesn't work, quite the opposite (now 2 pieces show falsely)
					move.capturePiece( from, ++movePart);			//	... need to finish now with this capture
				}

				//	now see if there are captures
//				var myCurScore = Dagaz.Model.getScores( design, board)[ board.player];
				switch (move.mode) {
				
					case 1:		//	hybrid-sow-type capturing
						//	first/finally move the Rook
						nextTo();
						var rookTo = design.navigate( board.player, to, torDir);
						++movePart;
						move.dropPiece( rookTo, Dagaz.Model.createPiece( 0, board.player), movePart);
						move.capturePiece( rookFrom, movePart);
						
						//	next capture some checkers
						++movePart;
						if (!_.contains( ownedZonePoss, rookTo)) {		//	else no capture
							var rookToPce = board.getPiece( rookTo);
							if (rookToPce === null) {					//	else no capture (apart from the enemy or friendly Rook)
								toPce = board.getPiece( to);	//	the (initial board's) checkers on the target
								if (completedRounds > 0) {
									if (toPce) {
										toPce = toPce.promote( toPce.type + completedRounds)
									}
									else {
										toPce = Dagaz.Model.createPiece( completedRounds, board.player);
									}
								}
								if (toPce) {					//	else nothing to capture
									var remains = Math.max( toPce.type - revSowActions.length, 0);
									if (remains > 0) {
										move.dropPiece( to, toPce.promote( remains), movePart);
									}
									else {
										move.capturePiece( to, movePart);
									}
									//	add to captured
//									myCurScore += toPce.type - remains;
//									move.dropPiece( myCaptPos, toPce.promote( myCurScore), movePart);
									myCaptCnt += toPce.type - remains;
									if (myCaptCnt > 0) move.dropPiece( myCaptPos, toPce.promote( myCaptCnt), movePart);
								}
							}
						}
						break;

					case 2:		//	checker-sow-type capturing
						_.find( revSowActions, function( action) {
							//	walk back through the sow actions, until capturing ends
							to = action[1][0];
							if (_.contains( ownedZonePoss, to)) return true;	//	capturing ends
							toPce = action[2][0];
							if (toPce.type != 2) return true;	//	capturing ends
							//	capture 1 checker (so leaving 1), and increment score
							++movePart;
							move.dropPiece( to, toPce.promote( toPce.type - 1), movePart);
//							move.dropPiece( myCaptPos, toPce.promote( ++myCurScore - 1), movePart);
							move.dropPiece( myCaptPos, toPce.promote( ++myCaptCnt), movePart);
							
							return false;	//	capturing continues to next revSowAction
						});
						break;
				}
				
				break;
		}
		
	});

	CheckInvariants( board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player, noMoves) {	//	added noMoves flag
	if (!totalCheckerCnt) {		//	not determined yet
		initCheckerCount( design, board);
	}

	var scores = Dagaz.Model.getScores( design, board);
//	no need for generate() after the introduction of checkGoalsOnNoMove() - much better!
//	board.generate(design);		//	!!! This causes the display mess-up !!! Probably in all games that use generate() here!
								//	Apparently, this is called while the move is still being shown/animated, 
								//	and both processes affect the display (clearing and/or redrawing). Maybe.
//	if (board.moves.length == 0) {
	if (noMoves) {		//	from special checkGoalsOnNoMove() called from app-v2-mod logic
		//	board.player has no legal moves: remaining checkers go to his opponent
		//
		//	The rules may just as well have said that having no legal moves loses the game.
		//	After all, adding the remaining checkers to the opponent's score will always result
		//	in a win for the him. Otherwise the stuck player would have won already on an earlier move.
		//	The only difference now is that the score reflects the outcome.
		var remainCnt = totalCheckerCnt + 1;	//	the extra 1 is included in the scores too, that will be subtracted
		_.each( design.allPlayers(), function( plr) {
				remainCnt -= scores[ plr];
			});
		scores[ opponent( board.player)] += remainCnt;
	}
	
	var winner = _.find( design.allPlayers(), function( plr) {
						return scores[ plr] > totalCheckerCnt / 2;		//	derived goal
					});
				
	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}
	
	return checkGoals( design, board, player);
}

//	custom no moves handler - called from app-v2-mod.js only (for now, since it's to resolve the display problem with auto-complete)
Dagaz.Model.checkGoalsOnNoMove = function( design, board, player) {
	return Dagaz.Model.checkGoals( design, board, player, true);
}

var getCaptPos = function( design, player) {
	if (_.isUndefined( design.captPoss)) {
		design.captPoss = [];
		_.each( design.allPlayers(), function( plr) {
			design.captPoss[ plr] = design.zonePositions( design.getZone( "capt-zone"), plr)[ 0];
		});
	}
	return design.captPoss[ player];
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	if(_.isUndefined( board.scores)) {
		var scores = [];
		
		_.each( design.allPlayers(), function( plr) {
			var cptPce = board.getPiece( getCaptPos( design, plr));
			scores[ plr] = 0;
			if (cptPce) {
				scores[ plr] = cptPce.type;
			}
		});
		scores[ 2] += 1;		//	Black gets an extra point
		
		board.scores = scores;
	}
	
	return board.scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];
}

})();
