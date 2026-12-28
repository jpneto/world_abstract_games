(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hanniball-extension") {
     checkVersion(design, name, value);
  }
}

//	--- obstruction/clustering variation ---

var gameVariant = 0;							//	red card on clustering (implies on obstruction is covered too)
Dagaz.Model.getGameVariant = function() {
	return gameVariant;
}

if (document.getElementById( "gameVariant") != null) {
	var gVar = document.getElementById( "gameVariant").value;
	if (gVar == "1" || gVar.match( /^ignore.*cluster/i)) gameVariant = 1;			//	red card on obstruction only, not on clustering
	else if (gVar == "2" || gVar.match( /^ignore.*obstruct/i)) gameVariant = 2;		//	no red card on obstruction (implies neither on clustering)
}

//	--- customized save string ---

//	flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;

//	override to add a ball indication when applicable, but reduce "Bb" to "b"
var pieceToSaveString = Dagaz.Model.pieceToSaveString;
Dagaz.Model.pieceToSaveString = function( piece) {
	return (piece.type == 0 ? "" : pieceToSaveString( piece)) + (piece.getValue( 0) ? "b" : "");
}

var moveToSaveString = Dagaz.Model.moveToSaveString;
Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);	//	limit to first action only, which is (made to be) the key move action
}

//	--- helpers for popup-dialog ---

//	Hanniball: key actions may differ for 'promoted' piece only (and other actions) - let player choose
Dagaz.Model.chooseFromEqualMoves = true;	//	flag for move-list-v3-mod & app-v5-mod

var popupPosCnt = 4;	//	max number of positions in a movement choice popup; 4 is a safeguard for double ball option

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

Dagaz.Model.defPopups = function( view) {
	var dialogY = (12 + (478 - 55) / 2) | 0;	//	55 = height of dialog
	//	create all popups from 2 and up to popupPosCnt positions
	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions 
		view.defPopup( "Promote" + posCnt, 24 + (296 - (10 + posCnt*(40+2) + 8))/2, dialogY);		//	center on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			view.defPopupPosition( "X" + ip, 10 + ip*(40+2), 8, 40, 40);
		});
	});
}

//	--- end of helpers for popup-dialog ---



var getActions = function(move) {
  return _.filter(move.actions, function(action) {
     return action[3] == 1;
  }, this);
}

var getMoveActions = function(move) {
  var result = [];
  var actions = getActions(move);
  for (var i = 0; i < actions.length; i++) {
      if (actions[i][1] !== null) {
          if (actions[i][0] !== null) {
              result.push(actions[i]);
          }
      }
  }
  return result;
}

//	returns true if lists x and y share a common position
var isEq = function(x, y) {
  if (x === null) return y === null;
  if (y === null) return false;
  return _.intersection(x, y).length > 0;
}

//	EvZ: returns the first move action for which start and stop positions are different
//		or undefined when not found
var findKeyMoveAction = function( move) {
	return _.find( getMoveActions( move), function( action) {
				return !isEq( action[ 0], action[ 1]);
			});
}


var opponent = function(player) {
  if (player == 1) {
      return 2;
  } else {
      return 1;
  }
}


var allOrthoDirections;
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "n", "s", "e", "w"], function( dirName) {
									return design.getDirection( dirName);
								});
	}
	return allOrthoDirections;
}
Dagaz.Model.getAllOrthoDirections = getAllOrthoDirections;


/*	(local) getGroups4Player( design, board, player)
	returns the lists[ by grpIdx] of grouppositions on the board for groups belonging to given player
	
	A 'group' is a number of like colored pieces that are orthogonally connected. 
	The ball is a 'like colored piece' for both players in this context.
	
	note the Ball belongs to a group of either player
*/
var getGroups4Player = function( design, board, player) {
  var done = []; var groups = [];
  var ball = design.getPieceType( "Ball");
  
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf( done, pos) >= 0) return;
	  if (piece.player != player && piece.type != ball) return;
      var group = [pos];
      for (var i = 0 ; i < group.length ; i++) {
		_.each( getAllOrthoDirections( design), function(dir) {
			var p = design.navigate( player, group[i], dir);
			if ((p === null) || (_.indexOf( group, p) >= 0)) return;
			var x = board.getPiece( p);
			if ((x === null) || (x.player != player && x.type != ball)) return;
			group.push( p); done.push( p);
		});
      }
      groups.push(group);
  });
  return groups;
}
//	make available globally
Dagaz.Model.getGroups4Player = getGroups4Player;

//	returns true if the given player has a group of more than three squares
var isClustered = function( design, board, player) {
	var groups = getGroups4Player( design, board, player);
	if (groups.length == 0) return false;
	var maxGrpSize = _.max( _.map( groups, function( grp) { return grp.length}));
	return maxGrpSize > 3;
}

//	returns true if the given player can't reach the ball in an infinite number of moves.
var isObstructed = function( design, board, player) {
	var obstructed = true;
	
	var reached = [];
	var keeper = design.getPieceType( "Keeper");
	//	look for a ball in my possession, while gathering the positions I hold with Elephant, Lion or Horse
	if (_.some( design.allPositions(), function(pos) {
				var piece = board.getPiece(pos);
				if (piece === null) return false;
				if (piece.player != player) return false;
				if (piece.getValue( 0)) {		//	with-ball? is true
					return true;			//	found the ball in my possession
				}
				if (piece.type == keeper) return false;
				reached.push( pos);
				return false;
			})
		) {
		obstructed = false;	//	not obstructed when I have the ball
	}
	
	//	now see if I can reach the ball (with simple steps) starting from the gathered positions
	for (var i = 0 ; obstructed && i < reached.length ; i++) {
		//	look for the ball
		_.some( design.allDirections(), function(dir) {
			var p = design.navigate( player, reached[i], dir);
			if ((p === null) || (_.indexOf( reached, p) >= 0)) return false;
			var x = board.getPiece( p);
			if (x !== null) {
				if (x.getValue( 0)) {		//	with-ball? is true (and not possessed by me, see above)
					obstructed = false;
					return true;			//	reached the ball
				}
			}
			else {
				reached.push(p);
			}
			return false;
		});
	}

	return obstructed;
}


//	returns true if the current player may give a red card = take one of the opponent's pieces from the board
var redcardAllowed = function( design, board) {
	if (board.parent && board.player != board.parent.player) {		//	only allowed as first move in a turn
		switch( Dagaz.Model.getGameVariant()) {
			case 1:		//	ignore clustering
				return isObstructed( design, board, board.player);
				break;
				
			case 2:		//	ignore obstruction & clustering
				return false;
				break;
				
			default:
				return isClustered( design, board, opponent( board.player)) 
//						|| isObstructed( design, board, board.player)		//	superfluous since obstructed implies clustered
						;
				break;
		}
	}
	return false;
}
//	now in move-list-v3-mod.js
//	moves the given elem to the beginning of the list, provided it is present
//	returns the (modified) list
//var moveToBegin = function( elem, list) {
//	if (elem && list) {
//		for (var i = 0 ; i < list.length ; i++) {
//			if (elem === list[ i]) {
//				if (i > 0) {	//	otherwise already good
//					list.splice( i, 1);		//	remove elem
//					list.unshift( elem);	//	add elem as the first
//				}
//				break;		//	done
//			}
//		}
//	}
//	return list;
//}


Dagaz.Model.WIDTH  = 9;		//	so getX and getY work properly

//	returns the distance between the two given positions
//	it's crude but sufficient for determining the nearby Keeper
var distance = function( p1, p2) {
	var dx = Dagaz.Model.getX( p1) - Dagaz.Model.getX( p2);
	var dy = Dagaz.Model.getY( p1) - Dagaz.Model.getY( p2);
	return Math.max( Math.abs(dx), Math.abs(dy));
}

//	returns the position of the Keeper that's closest to given nearpos
var findKeeperPos = function( design, board, nearpos) {
	var keeper = design.getPieceType( "Keeper");
	var kpPoss = _.filter( _.keys( board.pieces), function( pos) {
					return board.pieces[ pos].type == keeper;
				});
	if (kpPoss.length == 0) return null;
	if (kpPoss.length == 1) return +kpPoss[ 0];
	return +_.min( kpPoss, function( kpos) { return distance( +kpos, nearpos);});
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display lags behind (when red-card-type both the red card and the piece dropped on are shown; undo redo corrects that ...), 
	//	so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();
	
	var rcAllowed = redcardAllowed( design, board);
	var gotKickType = false;
	
	var goalReached = Dagaz.Model.checkGoals( design, board, board.player) !== null;
	
	_.each(board.moves, function(move) {
		if (goalReached) {
			//	esp. for saved games: make sure there's no (half) continuation after a goal and a win/lose alert pops up.
			move.failed = true;
		}
		else {
			//	set the ownership of a created ball to Neutral
			_.each( move.actions, function( action) {
				if (action[0] === null && action[2] !== null && action[2][0].type == design.getPieceType("Ball")) {
					action[2] = [ action[2][0].changeOwner( 3)];
				}
			});
			if (move.mode == 4) {		//	red-card-type
				//	valid only on obstruction or clustering by opponent, depending on gameVariant
				if (rcAllowed) {
					//	put the red card action first
					var redcardAction = _.find( move.actions, function( action) {
											if (action[2] !== null && action[2][0].type == design.getPieceType( "Red-Card")) {
												return true;
											}
											return false;
										});
					Dagaz.Util.moveToBegin( redcardAction, move.actions);
				}
				else {
					move.failed = true;
				}
			}
			else {		//	0, 1, 2 : resp. regular-type, kick-type, leave-type
				//	put the key move action first
				var keyMoveAction = findKeyMoveAction( move);
				Dagaz.Util.moveToBegin( keyMoveAction, move.actions);
				
				if (move.mode == 1 || move.mode == 2) {		//	kick-type or ricochet-type
					gotKickType = true;
					//	set proper ownership for a piece that takes possession
					_.each( move.actions, function( action) {
						if (action[0] === null && action[2] !== null && action[2][0].getValue( 0) && action[2][0].type != design.getPieceType( "Ball") ) {	//	with-ball? attribute is set, but it's not the Ball
							action[2] = [ action[2][0].changeOwner( board.getPiece( action[1][0]).player)];
						}
					});
					if (!_.isUndefined( keyMoveAction)) {
						//	set proper location (from) for the piece that kicked the ball, but was re-created somewhere else
						var from = keyMoveAction[0][0];
//						var kicker = null;
						_.each( move.actions, function( action) {
							if (action[0] === null && action[2] !== null && !action[2][0].getValue( 0) ) {	//	not with-ball?
								if (action[1][0] == from) {		//	ricochet back to the kicking piece
									move.failed = true;		//	simply disallow that move, since it effectively doesn't change anything
								}
								else {
									action[1] = [ from];
//									kicker = action[2][0];
								}
							}
						});
						//	limit kick to 5 positions max now done in zrf
	
						if (move.mode == 2) {		//	ricochet-type, which excludes the Keeper as the kicker
							//	ricochet, so make the moving piece/ball visibly bounce off the keeper, 
							//	by doing an arc movement using move.hints (which required additional mods in 2d-view-v3, app-v5 and move-list-v3).
							var kprPos = findKeeperPos( design, board, from);
							if (kprPos !== null) {
								if (_.isUndefined( move.hints)) {
									move.hints = [];
								}
								move.hints.push( kprPos);
							}
						}
					}
					else {		//	no keyMoveAction in kick-move - which implies ricochet back to from-position
						move.failed = true;		//	simply disallow that move, since it effectively doesn't change anything
					}
				}
			}
		}
	});
	//	eliminate duplicate moves (can occur on ricochet)
	if (gotKickType) {		//	otherwise all moves are already unique
		board.moves = _.uniq( board.moves, function( move) {
							return Dagaz.Model.moveToSaveString( move, board);
						});
	}
	CheckInvariants(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	
	var rcElem = document.getElementById( "redcardImg");
	if (rcElem != null) {
		var rcAllowed = redcardAllowed( app.design, app.board);
		if (rcAllowed) {
			var redcardPce = Dagaz.View.getView().piece[ app.design.playerNames[ app.board.player] + " Red-Card"];
			rcElem.src = redcardPce.h.currentSrc;
			rcElem.style.display = "inline";
		}
		else {
			rcElem.style.display = "none";
		}
	} 
	
}



var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var result = null;
	var myGoalZone = design.getZone( "my-goal-zone");
	//	look for a ball in either goal
	_.some( [ 1, 2], function( plr) {
		return _.some( design.zonePositions( myGoalZone, plr), function( pos) {
					var pce = board.getPiece( pos);
					if (pce !== null && pce.getValue( 0)) {		//	piece with-ball?
						result = plr == player ? -1 : 1;	//	lose when ball is in player's goal
						return true;	//	ball in goal
					}
					return false;
				});
	});
	
	return result !== null ? result : checkGoals( design, board, player);
}


})();
