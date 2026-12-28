(function() {

Dagaz.Model.WIDTH  = 27;	//	first dimension!

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "mu-invariant") {
     checkVersion(design, name, value);
  }
}

/*	(local) getTerritories( design, board, tileTypes)
	
	without given tileTypes:
	returns a list[by player] of lists[by areaIdx] of established tile-board positions that form one area occupied by that player
	undecided area's are returned for player 0.
	
	with (multiple) tileTypes:
	a group consists of neighbouring tiles of given type(s)
	optional tileTypes defaults to [ Estab];
*/

var getTerritories = function( design, board, tileTypes) {
	var done = [];
	var territories = [];
	_.each( design.allPlayers(), function( plr) { territories[ plr] = []; });
	territories[ 0] = [];
	var up = design.getDirection( "up");
	var estab = design.getPieceType( "Estab");
	if (!tileTypes) tileTypes = [ estab];
	
  _.each( Dagaz.Model.getAllMidBoardPositions( design), function(pos) {
      var occupyingPlr;
	  var tile = board.getPiece(pos);
//      if (tile === null || tile.type != estab) return;
      if (tile === null || _.indexOf( tileTypes, tile.type) < 0) return;
      if (_.indexOf(done, pos) >= 0) return;
      var areaGrp = [pos];
	  var manAbove = board.getPiece( design.navigate( 1, pos, up));
	  if (manAbove !== null) occupyingPlr = +manAbove.player;
      for (var i = 0; i < areaGrp.length; i++) {
		_.each( Dagaz.Model.getAllPlaneDirections( design), function(dir) {
			var p = design.navigate( 1, areaGrp[i], dir);	//	navigation is the same for both players
			if ((p === null) || (_.indexOf( areaGrp, p) >= 0)) return;
			tile = board.getPiece( p);
//			if (tile === null || tile.type != estab) return;
			if (tile === null || _.indexOf( tileTypes, tile.type) < 0) return;
			manAbove = board.getPiece( design.navigate( 1, p, up));
			if (manAbove !== null) { 
				if (_.isUndefined( occupyingPlr)) occupyingPlr = +manAbove.player;
				else if (occupyingPlr != +manAbove.player) occupyingPlr = 0;
			}
			areaGrp.push(p); done.push(p);
		});
      }
      territories[ _.isUndefined( occupyingPlr) ? getSurroundingWallOccupation( design, board, areaGrp) : occupyingPlr].push(areaGrp);
  });
  return territories;
}
// Dagaz.Model.getTerritories = getTerritories;



//	returns the list of wall positions that are directly next to the given group (of midboard positions)
var getWallFringe = function( design, board, group) {
	var fringe = [];
	var wall = design.getPieceType( "Wall");
	
	_.each( group, function( gp) {
		_.each( Dagaz.Model.getAllPlaneDirections( design), function (dir) {
			var nbPos = design.navigate( board.player, gp, dir);
			if (nbPos !== null) {
				var nbPce = board.getPiece( nbPos);
				if (nbPce !== null && nbPce.type == wall) {
					if (_.indexOf( fringe, nbPos) < 0) fringe.push( nbPos);
				}
			}
		});
	});
	
	return fringe;
}

//	returns the occupation of the surrounding wall(s), or 0 if both/neither players occupies it
//	areaGrp is a list of midBoard positions
var getSurroundingWallOccupation = function( design, board, areaGrp) {
	var occup = 0;
	var wall = design.getPieceType( "Wall");
	var up = design.getDirection( "up");

	if (areaGrp.length == 0 || board.getPiece( areaGrp[0]).type == wall) return 0;		//	stop when a wall area is given
	
	var wallTers = getTerritories( design, board, [ wall]);
	//	remove undecided wallGrp that has no occupying player (as opposed to both)
	wallTers[ 0] = _.filter( wallTers[ 0], function( wallGrp) {
						return _.some( wallGrp, function( p) {
									return board.getPiece( design.navigate( 1, p, up)) !== null;
								});
					});
	
	var areaFringe = getWallFringe( design, board, areaGrp);
	
	//	now see if all walls around the areaGrp is occupied by the same player
	var occupyingPlr;
	_.each( areaFringe, function( fringePos) {
		var occ = _.find( _.keys( wallTers), function( plr) {
						return _.some( wallTers[ plr], function( wallGrp) {
									return _.indexOf( wallGrp, fringePos) >= 0;
								});
					});
		if (!_.isUndefined( occ)) {
			if (_.isUndefined( occupyingPlr)) occupyingPlr = +occ;
			else if (occupyingPlr != +occ) occupyingPlr = 0;
		}
	});
	
	return _.isUndefined( occupyingPlr) ? 0 : occupyingPlr;
}

//	returns list[by player] of positions count
//	given the list[ by player] of the lists[ by grpIdx] of grouppositions
var countPositions = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		cnts[ plr] = 0;
		_.each( grpList, function( posList) {
			cnts[ plr] += posList.length;
		});
	});
	return cnts;
}
// Dagaz.Model.countPositions = countPositions;

//	returns list[by player] of group count
var countGroups = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		if (!_.isUndefined( grpList)) {
			cnts[ plr] = grpList.length;
		}
	});
	return cnts;
}
// Dagaz.Model.countGroups = countGroups;

//	returns total number of groups, regardless of player
var totalGroupCount = function( groups) {
	var total = 0;
	_.each( countGroups( groups), function( cnt) { total += cnt;});
	return total;
}
// Dagaz.Model.totalGroupCount = totalGroupCount;

/*	extend updateMSGameInfo() to show the scores
*/

//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	var scores = [];
	var territories = getTerritories( design, board, [ design.getPieceType( "Estab"), design.getPieceType( "Virgin")]);
	var terrCnt = countPositions( territories);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = terrCnt[ plr];
	});
	
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);

	if (document.getElementById( "RedScore") != null) RedScore.innerHTML = scores[ 1];
	if (document.getElementById( "PurpleScore") != null) PurpleScore.innerHTML = scores[ 2];
}

/*	detecting a finish doesn't work properly this way !?!
	the game gets concluded on the first click after the second pass, without alert message, and the app gets stuck.
*/

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

//	returns true if two passes in a row were made, and the first of those is not part of a multiple move
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass() && board.parent.parent.parent.player != board.parent.parent.player;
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

/*
	returns height of the given piece
*/
var getStackHeight = function( piece) {
	if (piece) {
		var value = +piece.getValue(0);
		//	determine stack cap and prisoners
		var top = 1;		//	value holds 1 less
		if (value != 0) {
			top += value;
		}
		return top;
	}
	return null;
}
Dagaz.Model.getStackHeight = getStackHeight;

var pushToBottom = function( piece, cnt) {
  if (!cnt) cnt = 1;
  var value  = +piece.getValue(0);
  if (value == 0) {
      value = cnt;
  } else {
      value += cnt;
  }
  return piece.setValue( 0, value);
}
Dagaz.Model.pushToBottom = pushToBottom;

var popFromTop = function( piece, cnt) {
  if (!cnt) cnt = 1;
  var value = +piece.getValue(0);
  if (value < cnt-1) return null;
  var player = piece.player;
  value = cnt - 1;
  var r = Dagaz.Model.createPiece(0, +player);
  if (value > 0) {
      r = r.setValue( 0, value);
  }
  return r;
}
Dagaz.Model.popFromTop = popFromTop;

//	given rectangular/plane distances dx, dy
//	returns the (internal) unit/step-direction
//	or null for improper dx,dy
var getDirectionFromDistXY = function( dx, dy) {
	var dirName;	//	see zrf what dx,dx belongs to what name
	if (dx < 0) {
		dirName = dy < 0 ? "nw" : (dy > 0 ? "" : "ne");
	}
	else if (dx > 0) {
		dirName = dy < 0 ? "" : (dy > 0 ? "se" : "sw");
	}
	else {		//	dx == 0
		dirName = dy < 0 ? "w" : (dy > 0 ? "e" : "");
	}
	return Dagaz.Model.getDesign().getDirection( dirName);
}


//	returns the directions that make up the capacity of midPos (on the middle layer!) on the board
var getCapacityDirections = function( design, board, midPos) {
	var cpctDirs = [];
	var tile = board.getPiece( midPos);
	if (tile !== null) {
		var virgin = design.getPieceType( "Virgin");
		var estab = design.getPieceType( "Estab");
		var wall = design.getPieceType( "Wall");

		var cpctTypes = tile.type == virgin ? [ virgin] : tile.type == estab ? [ estab, virgin] : [ wall];
		var nbPos;
		var nbPce;
		cpctDirs = _.filter( Dagaz.Model.getAllPlaneDirections( design), function( dir) {
						nbPos = design.navigate( 1, midPos, dir);	//	player doesn't matter
						if (nbPos !== null) {
							nbPce = board.getPiece( nbPos);
							return nbPce !== null && _.indexOf( cpctTypes, nbPce.type) >= 0;
						}
						return false;
					});
	}
	return cpctDirs;
}

//	returns the capacity of midPos (on the middle layer!) on the board
var getCapacity = function( design, board, midPos) {
	return getCapacityDirections( design, board, midPos).length;
}


//	returns true if the piece on pos has a stack that must explode
var isCritical = function( design, board, piece, pos) {
  	var isCrit = false;
  	if (piece !== null) {
  		var midPos = design.navigate( 1, pos, design.getDirection( "dw"));
		var tile = board.getPiece( midPos);
		if (tile !== null) {
			var height = getStackHeight( piece);
			var cpct = getCapacity( design, board, midPos);
			isCrit = tile.type == design.getPieceType( "Wall") ? height > cpct : height >= cpct;
		}
  	}
	return isCrit;
}

//	returns the positions of the critical pieces of given player.
var getCriticals = function( design, board, player) {
	var crits = [];
	var pce;
	_.each( Dagaz.Model.getAllTopSegmentPositions( design, board), function( pos) {
		pce = board.getPiece( pos);
		if (pce !== null && pce.player == player && isCritical( design, board, pce, pos)) crits.push( pos);
	});
	
	return crits;
}
Dagaz.Model.getCriticals = getCriticals;

//	returns the number of pieces of given player that are critical.
var getCriticalCount = function( design, board, player) {
//	var critCnt = 0;
//	var pce;
//	_.each( Dagaz.Model.getAllTopSegmentPositions( design, board), function( pos) {
//		pce = board.getPiece( pos);
//		if (pce !== null && pce.player == player && isCritical( design, board, pce, pos)) critCnt++;
//	});
//	return critCnt;
	
	return getCriticals( design, board, player).length;
}


//	returns true if given pos (assumed: on top layer) is above a tile (which implies above a segment).
//	this is now checked in the zrf already
var isOnTopOfTile = function( design, board, pos) {
	var midPos = design.navigate( board.player, pos, design.getDirection( "dw"));
	return midPos !== null && board.getPiece( midPos) !== null;
}
//Dagaz.Model.isOnTopOfTile = isOnTopOfTile;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display sometimes lags behind (showing the piece just jumped on, instead of the resulting piece which flashes briefly in sight), 
	//	so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!
	//	seems only necessary on Purple's first move after a swap. And on changing tiles!

	var design = Dagaz.Model.getDesign();
	
	var critCnt = getCriticalCount( design, board, board.player);
	
	_.each(board.moves, function(move) {

		var becomesCritical = critCnt > 1;

		var up = design.getDirection( "up");
		var down = design.getDirection( "dw");
		var virgin = design.getPieceType( "Virgin");
		var estab = design.getPieceType( "Estab");
		var wall = design.getPieceType( "Wall");
		var man = design.getPieceType( "Man");

		if (move.mode == 0) {		//	stack slide
			if (critCnt > 0) {
			   move.failed = true;	//	exploding comes first
			   return;
			}
			var piecePos = move.actions[0][0][0];
			var piece  = board.getPiece( piecePos);
			//	since we can't determine priorities in ZoG, we have to do it here.
			var targetPos = move.actions[0][1][0];
			var target = board.getPiece( targetPos);
			if ((piece !== null)) {		
				var d;	
				var dx = Dagaz.Model.getX( targetPos) - Dagaz.Model.getX( piecePos);
				var dy = Dagaz.Model.getY( targetPos) - Dagaz.Model.getY( piecePos);
				d  = Math.max( Math.abs( dx), Math.abs( dy));

				var len = getStackHeight( piece);

				if (len < d) {
					//	stack not high enough for distance
				   move.failed = true;
				   return;
				}
				
				//	prevent ending on the wall, or jumping the wall without proper conditions
				var tilePos = design.navigate( board.player, piecePos, down);
				var tilePce = board.getPiece( tilePos);
				var tileTargetPos = design.navigate( board.player, targetPos, down);
				var tileTargetPce = board.getPiece( tileTargetPos);
				if (tilePce === null || tilePce.type != wall) {
					//	not started from the wall
					if (tileTargetPce !== null && tileTargetPce.type == wall) {
					//	then can't end on a wall
						move.failed = true;
						return;
					}
					//	and can't jump the wall unless the jumped wall-pos is occupied by your man
					var backDir = getDirectionFromDistXY( -dx, -dy);	//	we want to step back from the target, so negate distances
					if (backDir === null) {		//	defensive; shouldn't occur
						move.failed = true;
						return;
					}
					for (tileTargetPos = design.navigate( board.player, tileTargetPos, backDir) ; tileTargetPos != tilePos ; tileTargetPos = design.navigate( board.player, tileTargetPos, backDir)) {
						tileTargetPce = board.getPiece( tileTargetPos);
						if (tileTargetPce !== null && tileTargetPce.type == wall) {
						//	can't jump a wall, unless ...
							tileTargetPce = board.getPiece( design.navigate( board.player, tileTargetPos, up));		//	'mis'-use var tileTargetPce
							if (tileTargetPce === null || tileTargetPce.player != board.player) {
								move.failed = true;
								return;
							}
						}
					}
					
				}
				else {		//	started from the wall: no restrictions
				}

				
				if (len > d) {
					   var p = Dagaz.Model.createPiece( 0, +piece.player);
					   if (len > d + 1) {
						   p = p.setValue( 0, len - (d + 1));
					   }
					   move.dropPiece( piecePos, p);	//	leave behind remaining stack
					   
					   piece = popFromTop( piece, d);
				}
				if (target !== null && target.player == piece.player) {
					piece = pushToBottom( piece, getStackHeight( target));
				}
				move.actions[0][2] = [ piece ];
				becomesCritical |= isCritical( design, board, piece, targetPos);
				
				if (len == d) {
					//	the move vacates ...
				}
			}
		}
		else if (move.mode == 1) {		//	stack explosion
			if (critCnt <= 0) {
			   move.failed = true;	//	nothing to explode
			   return;
			}
			var piecePos = move.actions[0][0][0];
			var piece  = board.getPiece( piecePos);
			if (isCritical( design, board, piece, piecePos)) {
				//	on or over capacity: explode
				var nbPos, nbPce, nbStack, newPce;
		  		var midPos = design.navigate( 1, piecePos, down);
				var cpctDirs = getCapacityDirections( design, board, midPos);
				_.each( cpctDirs, function( dir) {
					nbPos = design.navigate( piece.player, piecePos, dir);
					if (nbPos !== null) {
						nbPce = board.getPiece( nbPos);
						if (nbPce !== null && nbPce.player == piece.player) {
							newPce = pushToBottom( nbPce, 1);
						}
						else {
							newPce = Dagaz.Model.createPiece( 0, piece.player);
						}
						move.dropPiece( nbPos, newPce);
// drops checked later			becomesCritical |= isCritical( design, board.apply( move), newPce, nbPos);		//	the board after the move!
					}
				});
				var pceHeight = getStackHeight( piece);
				var cpct = cpctDirs.length;
				var origGotCaptured = false;
				if (pceHeight == cpct) {
					move.capturePiece( piecePos);
					origGotCaptured = true;
				}
				else {	//	pceHeight > cpct
					piece = piece.setValue( 0, pceHeight - cpct - 1);
					move.actions[0][2] = [ piece ];						
// must be done later			becomesCritical |= isCritical( design, board, piece, piecePos);		//	unlikely, but can occur on the wall
				}
				
				//	change a virgin spot after an explosion
				var tilePos = design.navigate( board.player, piecePos, down);
				var tilePce = board.getPiece( tilePos);
				if (tilePce !== null && tilePce.type == virgin) {
					move.dropPiece( tilePos, Dagaz.Model.createPiece( estab, 3));	//	all tiles are 'owned' by Tile
					//	it might become a wall
					var grpCntBefore = totalGroupCount( getTerritories( design, board));
					var b = board.apply( move);
					if (grpCntBefore > totalGroupCount( getTerritories( design, b))) {
						//	grpCnt would be reduced, so tilePos (below from-pos) becomes a wall
						move.dropPiece( tilePos, Dagaz.Model.createPiece( wall, 3));	//	all tiles are 'owned' by Tile
					}
					else {		//	exploding virginity that does _not_ border on different Commonwealth sections
						//	sprout a Man
						if (origGotCaptured) {		//	original would be captured
							move.actions = _.filter( move.actions, function( action) {
												return !(action[0] !== null && action[1] === null);		//	remove capture action
											});
							origGotCaptured = false;
							piece = Dagaz.Model.createPiece( 0, +piece.player);			//	replace with a single
//							move.dropPiece( piecePos, piece);					
							move.actions[0][2] = [ piece ];						
						}
						else {					//	something of original remained
							piece = pushToBottom( piece, 1);	//	increment 
							move.actions[0][2] = [ piece ];						
						}
					}
// can be done later			becomesCritical |= isCritical( design, board.apply( move), piece, piecePos);	//	board after the complete move!
				}
				//	(re)check every drop and move action of a man (until a critical result is found)
				b = board.apply( move);	
//				_.some( move.actions, function( action) {
//					if (action[1] !== null && action[2] !== null && action[2][0].type == man) {		//	drop or move of man
//						if (!(origGotCaptured && action[0] !== null)) {		//	ignore original=only move if piece got captured later
//							becomesCritical |= isCritical( design, b, action[2][0], action[1][0]);
//						}
//					}
//					return becomesCritical;
//				});
				becomesCritical |= getCriticalCount( design, b, board.player) > 0;
			}
			else {
			   move.failed = true;
			   return;
			}
		}
		else if (move.mode == 2) {		//	prepare (critical) stack reduction - last resort to resolve oscilation
			//	for now, fail all reductions; some might be enabled below when ko kicks in ...
			move.failed = true;
			//	... for that: prepare the move
			var piecePos = move.actions[0][0][0];
			var piece  = board.getPiece( piecePos);
//			if (isCritical( design, board, piece, piecePos)) {		//	always prep for levis; critical check is done below
				//	on or over capacity: reduce with one man
				var pceHeight = getStackHeight( piece);
				if (pceHeight == 1) {
					move.capturePiece( piecePos);
				}
				else {	//	pceHeight > 1
					piece = piece.setValue( 0, pceHeight - 2);
					move.actions[0][2] = [ piece ];						
//					becomesCritical |= isCritical( design, board, piece, piecePos);
				}			
//			}
		}
		
		if (becomesCritical) move.goTo( board.player + 1);		//	same player continues with another explosion
	});
	
	CheckInvariants(board);
	
	//	now the Ko module has done its job, so enable/prepare stack reduction for critical ko positions (= oscillation)
	if (!_.isUndefined( board.ko) && critCnt > 0) {
	
		_.each( board.moves, function( move) {

			var becomesCritical = 0;	//	critCnt > 1 already handled above

			if (move.mode == 2) {		//	(critical) stack reduction - last resort to resolve oscilation
				var piecePos = move.actions[0][0][0];
				var piece  = board.getPiece( piecePos);
				if (_.indexOf( board.ko, piecePos) >= 0 && isCritical( design, board, piece, piecePos)) {
					delete move.failed;		//	re-enable this reduction
					if (getStackHeight( piece) > 1) becomesCritical |= isCritical( design, board, move.actions[0][2][0], piecePos);
				}
			}
			if (becomesCritical) move.goTo( board.player + 1);		//	same player continues with another explosion
		});
	}
}

})();
