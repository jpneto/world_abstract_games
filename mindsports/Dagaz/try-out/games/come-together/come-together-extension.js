(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "come-together-extension") {
     checkVersion(design, name, value);
  }
}

//	key actions may differ for (resulting) piece only (besides additional actions) - let player choose
//	i.o.w. from and to positions are equal for a bunch of different outcomes
Dagaz.Model.chooseFromEqualMoves = true;	//	flag for move-list-v3-mod & app-v5-mod


//	prepare 'promotion' dialogs
var popupPosCnt = 21;	//	max number of positions in a (promotion choice) popup
var linePosCnt = 7;		//	max number of positions on one line

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

//	sizing based on 6x6 variant; 8x8 and 10x10 use the same (for now)
Dagaz.Model.defPopups = function( view) {
	var playX = 20;			//	x-offset of the playing area relative to the canvas
	var playY = 100;			//	x-offset of the playing area relative to the canvas
	var playWidth = 400;	//	total width of playing area
	var leftMargin = 6;		//	left margin of first/left-most popup position, relative to the popup
	var rightMargin = leftMargin;	//	right margin of right-most popup position
	var topMargin = leftMargin;	//	top margin of top-most popup position
	var botMargin = topMargin;	//	bottom margin of bottom-most popup position
	var margin = 2;			//	margin between popup positions (both horizontally and vertically)
	var posWidth = 43;		//	width of popup position / (max) width of a piece
	var posHeight = posWidth;	//	height of "  "		/ (max) height of a piece
	//	popup width = (leftMargin + posCnt*(posWidth+margin) + (rightMargin-margin)) for posCnt <= linePosCnt
	//	popup height = (topMargin + lineCnt*(posHeight+margin) + (botMargin-margin))

	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions, so starting from 2, up to and including popupPosCnt
		view.defPopup( "Choose" + posCnt, playX + (playWidth - (leftMargin + (Math.min( posCnt, linePosCnt))*(posWidth+margin) + (rightMargin-margin)))/2, playY);		//	center horizontally on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			var line = ip / linePosCnt | 0;
			view.defPopupPosition( "X" + ip, leftMargin + (ip - line*linePosCnt)*(posWidth+margin), topMargin + line*(posHeight+margin), posWidth, posHeight);
		});
	});
}

//	override drawPieceCustom()
//
//	to show the proper piece image in the popups when using a stack-sheet (like when overriding Dagaz.View.showPiece() in other games)
//	(later) incorporated in all Dagaz.View.showPiece() versions, so one can override Dagaz.View.drawPieceCustom() instead
//	applied the hack into View2D.prototype.drawPopups() of 2d-view-v3-mod.js
//	input	...
//			piece 	view piece object (with img, name, dimensions)
//			model	ZrfPiece object (with type, player, value)

var drawPieceCustom = Dagaz.View.drawPieceCustom;

Dagaz.View.drawPieceCustom = function( view, ctx, pos, piece, model, x, y) {
	if (model) {
		var value = model.getValue(0);
		//	determine stack size
		var top = 1;		//	value holds 1 less than it's size
		if ((value !== null) && (value != "")) {
			top += value;
		}
		//	clip the proper stack image from the sheet attached to the Stacks piece
		//	stacks of 20 and higher have the same image ('>19').
		top = Math.min( top, 20);
		var stacksSheet = view.piece[ model.getOwner() + " Stacks"];
		ctx.drawImage( stacksSheet.h, 0*piece.dx, (top-1)*piece.dy, piece.dx, piece.dy, x, y, piece.dx, piece.dy);
	}
	else {
		drawPieceCustom( view, ctx, pos, piece, model, x, y);	//	actually the non-custom original
	}
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	var postfix = "";
	if (move.actions.length > 1) {
		postfix += ":" + getStackHeight( move.actions[0][2][0]);	//	size of resulting stack on toPos
	}
	return moveToSaveString( move, board, 0) + postfix;	//	limit to first action only
}


var opponent = function(player) {
	return 3 - player;
}

//	since we hacked View2D.prototype.drawPopups() in 2d-view-v3-mod.js for the popups, 
//	we did the same to Dagaz.View.showPiece(), so no need to override that function here anymore


//	returns the height of the stack
var getStackHeight = function( piece) {
	var value  = piece.getValue( 0);
	if (!value) return 1;
	return +value + 1;
}

//	returns the stack with amt added
var pushToStack = function( piece, amt) {
	if (_.isUndefined( amt)) amt = 1;
	if (amt <= 0) return piece;		//	no change
	var value  = piece.getValue( 0);
	if (!value) {
		value = amt;
	} else {
		value = +value + amt;
	}
	return piece.setValue( 0, value);
}

//	returns the stack with amt removed
var popFromStack = function( piece, amt) {
	if (_.isUndefined( amt)) amt = 1;
	if (amt <= 0) return piece;		//	no change
	var value = piece.getValue(0);
	if (!value) value = 0;
	if (!value && amt > 0) return null;	//	nothing left
	value = +value - amt;
	if (value < 0) return null;	//	nothing left
	var r = Dagaz.Model.createPiece( 0, +piece.player);
	if (value > 0) {
		r = r.setValue(0, value);
	}
	return r;
}


//	returns the distance between two given positions
var getDistance = function( p1, p2) {
	var dx = Dagaz.Model.getX( p1) - Dagaz.Model.getX( p2);
	var dy = Dagaz.Model.getY( p1) - Dagaz.Model.getY( p2);
	return Math.max( Math.abs( dx), Math.abs( dy));		//	this only works when either == 0 or both are equal!
}

var allOrthoDirections;
var allDiagoDirections;

var getOrthoDirs = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "w", "e", "s", "n"], function( dirName) {
				return design.getDirection( dirName);
			});
	}
	return allOrthoDirections;
}

var getDiagoDirs = function( design) {
	if (_.isUndefined( allDiagoDirections)) {
		allDiagoDirections = _.map( [ "nw", "ne", "sw", "se"], function( dirName) {
				return design.getDirection( dirName);
			});
	}
	return allDiagoDirections;
}

//	returns the # of orthogonally adjacent stacks, regardless of colour.
var gettOrthoAdjCnt = function( design, board, pos) {
	if (!board.allOrthoAdjCnt) board.allOrthoAdjCnt = [];
	if (_.isUndefined( board.allOrthoAdjCnt[ pos])) {
		var cnt = 0;
		_.each( getOrthoDirs( design), function( dir) {
			var p = design.navigate( 1, pos, dir);		//	same for either player
			if (p !== null && board.getPiece( p) !== null) cnt++;
		});
		board.allOrthoAdjCnt[ pos] = cnt;
	}
	return board.allOrthoAdjCnt[ pos];
}

//	returns the # of diagonally adjacent stacks, regardless of colour.
var gettDiagoAdjCnt = function( design, board, pos) {
	if (!board.allDiagoAdjCnt) board.allDiagoAdjCnt = [];
	if (_.isUndefined( board.allDiagoAdjCnt[ pos])) {
		var cnt = 0;
		_.each( getDiagoDirs( design), function( dir) {
			var p = design.navigate( 1, pos, dir);		//	same for either player
			if (p !== null && board.getPiece( p) !== null) cnt++;
		});
		board.allDiagoAdjCnt[ pos] = cnt;
	}
	return board.allDiagoAdjCnt[ pos];
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	
	var allXMoves = [];
	
	//	make sure Dagaz.Model.WIDTH is set properly - note the (extra) popup positions!
	if (!Dagaz.Model.WIDTH) Dagaz.Model.WIDTH = Math.sqrt( design.positions.length - popupPosCnt) | 0;	//	first dimension of square board
	
	_.each(board.moves, function(move) {
		var fromPos = move.actions[0][0][0];
		var toPos = move.actions[0][1][0];
		
		var dist = getDistance( fromPos, toPos);
		
		switch (move.mode) {
			case 0:		//	ortho-type
				var oCnt = gettOrthoAdjCnt( design, board, fromPos);
				if (dist != oCnt + 1) {
					move.failed = true;
					return;
				}
				break;
		
			case 1:		//	diago-type
				var dCnt = gettDiagoAdjCnt( design, board, fromPos);
				if (dist != dCnt + 1) {
					move.failed = true;
					return;
				}
				break;
		}

		var movePce  = board.getPiece( fromPos);
		var moveHeight = getStackHeight( movePce);
		var targetPce = board.getPiece( toPos);
		var targetHeight = (targetPce && movePce.player == targetPce.player) ? getStackHeight( targetPce) : 0;

		//	full stack move is always an option
		if (targetHeight) {		//	otherwise no adjustment needed
			move.actions[0][2] = [ pushToStack( movePce, targetHeight)];
		}
		//	split movePce - create extra new moves for each possible split
		var thisXMovesCnt = 0;
		for (var h = moveHeight-1 ; h > 0 ; h--) {
			var Xmove = Dagaz.Model.createMove( move.mode);		//	same mode
			var remainPce = popFromStack( movePce, h);
			Xmove.movePiece( fromPos, toPos, popFromStack( move.actions[0][2][0], getStackHeight( remainPce)));
			Xmove.dropPiece( fromPos, remainPce);	//	leave remainder behind
			allXMoves.push( Xmove);
			if (++thisXMovesCnt >= popupPosCnt - 1) break;		//	prevent creating more Xmoves than a popup can handle
		}

	});

	Array.prototype.push.apply( board.moves, allXMoves);		//	push every Xmove onto board.moves
	
	CheckInvariants(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;

}


//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
//	a group consist of orthogonally connected pieces of one player
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });
		
		_.each(design.allPositions(), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( getOrthoDirs( design), function(dir) {		//	orthogonally connected
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push(group);
		});
	  
		board.allGroups = groups;
	}
	return board.allGroups;
}

//	returns list[by player] of group count
var countGroups = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		cnts[ plr] = grpList ? grpList.length : 0;		//	defensive
	});
	return cnts;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	game ends when board.player has united his pieces into one group and the opponent did not
	//					^^^^^^^^ => implies on his turn
	//	if both are united, then the larger group wins or it's a draw

	var winner;
	var groups = getGroups( design, board);
	var grpCnt = countGroups( groups);
	
	if (grpCnt[ board.player] == 1) {
		if (grpCnt[ opponent( board.player)] != 1) {
			winner = board.player;
		}
		else {	//	both players are united in one group
			var grpSize = [];
			_.each( design.allPlayers(), function( plr) {
				grpSize[ plr] = groups[ plr][ 0].length;
			});

			if (grpSize[ board.player] > grpSize[ opponent( board.player)]) {
				winner = board.player;
			}
			else if (grpSize[ board.player] < grpSize[ opponent( board.player)]) {
				winner = opponent( board.player);
			}
			else return 0;		//	equal group size: draw
		}
		return player == winner ? 1 : -1;
	}

	return checkGoals(design, board, player);
}


})();
