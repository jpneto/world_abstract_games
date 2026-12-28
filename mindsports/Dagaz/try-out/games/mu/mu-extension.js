(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "mu-extension") {
     checkVersion(design, name, value);
  }
}


//	holds all valid positions for each layer
var allBotBoardPositions;
var getAllBotBoardPositions = function( design) {
	if (_.isUndefined( allBotBoardPositions)) allBotBoardPositions = Array.from( design.zonePositions( design.getZone( "bot-board-zone"), 1));	//	 player doesn't matter
	return allBotBoardPositions;
}
Dagaz.Model.getAllBotBoardPositions = getAllBotBoardPositions;

var allMidBoardPositions;
var getAllMidBoardPositions = function( design) {
	if (_.isUndefined( allMidBoardPositions)) allMidBoardPositions = Array.from( design.zonePositions( design.getZone( "mid-board-zone"), 1));	//	 player doesn't matter
	return allMidBoardPositions;
}
Dagaz.Model.getAllMidBoardPositions = getAllMidBoardPositions;

var allTopSegmentPositions;
var getAllTopSegmentPositions = function( design, board, refresh) {
//	if (_.isUndefined( allTopSegmentPositions) || refresh) {
		var up = design.getDirection( "up");
		allTopSegmentPositions = _.map( getFullSegCoverage( design, board), function( pos) {
										return design.navigate( 1, design.navigate( 1, pos, up), up);		//	player doesn't matter
									});
//	}
	return allTopSegmentPositions;
}
Dagaz.Model.getAllTopSegmentPositions = getAllTopSegmentPositions;


var allPlaneDirections;
var getAllPlaneDirections = function( design) {
	if (_.isUndefined( allPlaneDirections)) {
		allPlaneDirections = _.map( [ "ne", "nw", "se", "sw", "e", "w"], function( dirName) {
									return design.getDirection( dirName);
								});
	}
	return allPlaneDirections;
}
Dagaz.Model.getAllPlaneDirections = getAllPlaneDirections;


//	returns the list of positions covered by a segment(s) on given (center)positions[]
//	suitable for getting the true coverage of one or multiple segments by giving the center position(s)
//	or the fringe coverage when applied to the true coverage
var segCoverage = function( design, positions) {
	var coverage = _.uniq( positions);
	var segPos;
	_.each( positions, function( centerPos) {
		_.each( getAllPlaneDirections( design), function( dir) {
			segPos = design.navigate( 1, centerPos, dir);		//	player doesn't matter, as long as it's Red or Purple
			if (segPos !== null && _.indexOf( coverage, segPos) < 0) coverage.push( segPos);
		});
	});
	return coverage;
}
Dagaz.Model.segCoverage = segCoverage;

var getFullSegCoverage = function( design, board) {
	//	get full coverage of all existing segments
	var fullSegCoverage = [];
	var segment = design.getPieceType( "Segment");
	var pce;
	_.each( Dagaz.Model.getAllBotBoardPositions( design), function( pos) {
		pce = board.getPiece( pos);
		if (pce === null
			|| pce.type != segment) return;	//	defensive
		fullSegCoverage = fullSegCoverage.concat( segCoverage( design, [pos]));
	});
	return _.uniq( fullSegCoverage);	//	with fixed hexhex boards the segments might overlap
}
Dagaz.Model.getFullSegCoverage = getFullSegCoverage;


//	returns the (bottom) segment position that's below the given topPos
//	or undefined if not found
var findSegment = function( design, board, topPos) {
	var segment = design.getPieceType( "Segment");
	var down = design.getDirection( "dw");
	var botPos = design.navigate( 1, design.navigate( 1, topPos, down), down);
	
	return +_.find( _.keys( board.pieces), function( pos) {
					return board.pieces[ pos].type == segment
							&& _.indexOf( segCoverage( design, [ +pos]), botPos) >= 0;
				});
}
Dagaz.Model.findSegment = findSegment;


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {
	return moveToSaveString( move, board, 0);             //	save the first action (0) only.
}


//	override from zobrist.js
//	add the piece's stack to its type
Dagaz.Model.getPieceType = function( piece) {
	var stack = piece.getValue( 0) | "0";
	return piece.type + stack;
}


/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/
var blink = 1;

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
		var top = Dagaz.Model.getStackHeight( model);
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

//	override to mark critical pieces of current player
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawCriticalMarkers( view, ctx);
	showMarks( view, ctx);
}

var drawCriticalMarkers = function( view, ctx) {
	var board = view.controller.getBoard();
	Dagaz.View.getViewExt( view).drawMarkers( ctx, "CriticalMarker", Dagaz.Model.getCriticals( Dagaz.Model.getDesign(), board, board.player));
}


//	returns the number of (true) moves done in this ply
var countMovesInPly = function( board) {
	var moveCnt = 0;
	var firstBrd = Dagaz.Model.getBoardExt( board).firstBoard;
	for (var brd = board
		; brd != firstBrd && brd.parent
		; brd = brd.parent
		) {
		if (brd.move.mode == 0) moveCnt++;
	}
	
	return moveCnt;
}
Dagaz.Model.countMovesInPly = countMovesInPly;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	//	get full coverage of all existing segments
	var fullSegCoverage = Dagaz.Model.getFullSegCoverage( design, board);
	_.each(board.moves, function(move) {
		if (move.isDropMove()) {
			if (move.mode == 3) {	//	setup: segment drop
				if (move.actions[0][2][0].type == design.getPieceType( "Segment")) {	//	defensive
					var newPos = move.actions[0][1][0];
					var newCoverage = Dagaz.Model.segCoverage( design, [newPos]);
					var pce;
					if (newCoverage.length != 7) {
						//	segments must fall completely on the board - segCoverage() disregards off-board positions
						move.failed = true;
					}
					else if (_.intersection( fullSegCoverage, newCoverage).length > 0) {
						//	segments must not overlap
						move.failed = true;
					}
					else if (fullSegCoverage.length > 0 	//	there is existing coverage
							&& _.intersection( Dagaz.Model.segCoverage( design, fullSegCoverage), newCoverage).length < 2) {
						//	segment to drop must touch existing segments with 2 of its cells
						//	i.o.w. the new segment must intersect the fringe on at least 2 positions
						move.failed = true;
					}
					else {	
						move.actions[0][2][0] = move.actions[0][2][0].changeOwner( 3);		//	make the segment owned by Tile
						//	a Purple segment drop is followed by another round - it ends when a Virgin tile is dropped (by Red) instead
						if (board.player == 2) move.goTo( 0);
					}
				}
			}
			else if (move.mode == 4) {	//	setup: virgin drop
				var tileType = design.getPieceType( "Virgin");
				if (move.actions[0][2][0].type == tileType) {	//	defensive
					var target = move.actions[0][1][0];
					//	virgin to be dropped by Red only (defensive) and above an existing segment
					if (board.player == 2 || _.indexOf( fullSegCoverage, design.navigate( 1, target, design.getDirection( "dw"))) < 0) {
						move.failed = true;
						return;
					}
					move.actions[0][2][0] = move.actions[0][2][0].changeOwner( 3);		//	make the virgin tile owned by Tile
					var up = design.getDirection( "up");
					_.each( _.without( fullSegCoverage, target), function( pos) {		//	all the rest
						move.dropPiece( design.navigate( 1, pos, up), Dagaz.Model.createPiece( tileType, 3), 1);
					});
					//	make sure top segment positions is refreshed, now that all segments are placed - this hangs the browser !?!
//					move.actions.push([ null, null, [{
//							  exec: function(obj) {
//								  if (!_.isUndefined( obj.reserve)) Dagaz.Model.getAllTopSegmentPositions( obj.game.getDesign(), obj, true);	//	obj is a board
//							  }
//						  }], 1]);
					move.goTo( 2);		//	continue with normal type

				}
			}
		}
	});
	CheckInvariants(board);
}

})();
