(function() {

Dagaz.Model.WIDTH  = 27;	//	first dimension!

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "storisende-invariant") {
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
      territories[ _.isUndefined( occupyingPlr) ? 0 : occupyingPlr].push(areaGrp);
  });
  return territories;
}
// Dagaz.Model.getTerritories = getTerritories;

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
	if (_.isUndefined( board.scores)) {
		board.scores = [];
		var territories = getTerritories( design, board, [ design.getPieceType( "Estab"), design.getPieceType( "Virgin")]);
		var terrCnt = countPositions( territories);
	
		_.each( design.allPlayers(), function( plr) {
			board.scores[ plr] = terrCnt[ plr];
		});
	}
	
	return board.scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = getScores( app.design, board);

	if (document.getElementById( "RedScore") != null) RedScore.innerHTML = scores[ 1];
	if (document.getElementById( "PurpleScore") != null) PurpleScore.innerHTML = scores[ 2];
	
	if (document.getElementById( "pieSelect") != null) {
		if (board.parent) {
			pieSelect.disabled = true;		//	immutable after we got going
		}
		else if (Dagaz.Controller.noRedo()) {		//	initialise proper reserve when we didn't get going yet (defensive)
			Dagaz.Model.initManReserve( board, Dagaz.Model.getPieVariant());
		}
	}
}


//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass();
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	if (subsequentPass( board)) {	//	two passes in a row
									//	since a (double) pass can only be done in a saved game (in the Player Sections)
									//	it'll be detected when trying to move
									//	there's a sound but no message (weird logic through the view)
		var scores = getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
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

/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/
Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
	var isSaved = false;
	if (_.indexOf(view.threat, pos) >= 0) {
	  ctx.save();
	  ctx.globalAlpha = Dagaz.View.THREAT_ALPHA;
	  isSaved = true;
	}
	
	var dx = 0;
	if (Dagaz.Model.showBlink && (_.indexOf(view.current, pos) >= 0)) {
		dx = blink;
		blink = -blink;
	}
	if (model && model.type == 0) {		//	only for Man
		//	determine stack height
		var top = getStackHeight( model);
		var bot = 0;
		//	clip the proper stack image from the sheet attached to the Stacks piece
		var stacksSheet = view.piece[ model.getOwner() + " Stacks"];
		ctx.drawImage( stacksSheet.h, (top-1)*piece.dx, bot*piece.dy, piece.dx, piece.dy, x + dx, y, piece.dx, piece.dy);
	}
	else {
		ctx.drawImage( piece.h, x + dx, y, piece.dx, piece.dy);
	}
	
	if (isSaved) {
	  ctx.restore();
	}
}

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

var popFromTop = function(piece, cnt) {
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


//	returns true if given pos (assumed: on top layer) is above a tile (which implies above a segment).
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
	//	seems necessary with drops (on existing piece) and (some) moves, so just always do it

	
	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {		//	stack slide (man drops don't need special attention)
			var piecePos = move.actions[0][0][0];
			var targetPos = move.actions[0][1][0];
			
//	now taken care of in zrf
//			if (!isOnTopOfTile( design, board, targetPos)) {
//				//	target pos not above tile/segment
//			   move.failed = true;
//			   return;
//			}
			var piece  = board.getPiece( piecePos);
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
				var up = design.getDirection( "up");
				var down = design.getDirection( "dw");
				var wall = design.getPieceType( "Wall");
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
				
				if (len == d) {
					//	the move vacates ...
//					tilePos = design.navigate( board.player, piecePos, down);		already got it
//					tilePce = board.getPiece( tilePos);								ditto
					if (tilePce !== null && tilePce.type == design.getPieceType( "Virgin")) {
						//	... a virgin tile ...
						move.dropPiece( tilePos, Dagaz.Model.createPiece( design.getPieceType( "Estab"), 3));	//	all tiles are 'owned' by Tile
						//	it might become a wall
						var grpCntBefore = totalGroupCount( getTerritories( design, board));
						var b = board.apply( move);
						if (grpCntBefore > totalGroupCount( getTerritories( design, b))) {
							//	grpCnt would be reduced, so tilePos (below from-pos) becomes a wall
							move.dropPiece( tilePos, Dagaz.Model.createPiece( design.getPieceType( "Wall"), 3));	//	all tiles are 'owned' by Tile
						}
						
						if (len == 2) {
							//	... with a double
							move.dropPiece( piecePos, Dagaz.Model.createPiece( 0, +piece.player));	//	sprout a Man
						}
					}
				}
			}
		}
	});
	CheckInvariants(board);
}

})();
