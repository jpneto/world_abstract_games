(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "mu-velox-extension") {
     checkVersion(design, name, value);
  }
}


//	override to mark segments to move from
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawMoveSegments( view, ctx);
	showMarks( view, ctx);
}


var drawMoveSegments = function( view, ctx) {
	var board = view.controller.getBoard();
	if(!_.isUndefined( board.segmentsToMove)) {
		Dagaz.View.getViewExt( view).drawMarkers( ctx, "MoveSegMarker", board.segmentsToMove);
	}
}


//	returns the list of (bottom) segment position that are below the given player's men
//	or undefined if not found
var getPresenceSegments = function( design, board, player) {
	var man = design.getPieceType( "Man");
	
	var segs = [];
	_.each( _.keys( board.pieces), function( pos) {
		var pce = board.pieces[ pos];
		if (pce !== null && pce.type == man && pce.player == player) {
			segs.push( Dagaz.Model.findSegment( design, board, pos));
		}
	});
	return _.uniq( segs);
}

//	returns the number of ply switches since the first move
var countPlySinceFirstMove = function( board) {
	var plyCnt = 0;
	
	for (var firstBrd = Dagaz.Model.getBoardExt( board).firstBoard 
		; _.isUndefined( firstBrd.isFirstMoveBoard) && firstBrd.parent
		; firstBrd = Dagaz.Model.getBoardExt( firstBrd.parent).firstBoard
		) {
		plyCnt++;
	}
	
	return plyCnt;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	CheckInvariants(board);		//	let mindsports-manager do its thing first

	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (_.isUndefined( move.failed)) {
			var movesInPly = Dagaz.Model.countMovesInPly( board);
			if (move.mode == 0) {		//	stack slide
//				if (Dagaz.Model.getBoardExt( board).firstBoard == board || board.move.mode == 4) {		//	start of ply or after virgin drops
				if (movesInPly == 0) {				//	no proper moves played yet
					board.segmentsToMove = getPresenceSegments( design, board, board.player);
					if (board.move.mode == 4) {
						Dagaz.Model.getBoardExt( board).firstBoard.isFirstMoveBoard = true;
					}
				}
				var moveFromSegment = Dagaz.Model.findSegment( design, board, move.actions[0][0][0]);
				if (!_.isUndefined( board.segmentsToMove) && _.indexOf( board.segmentsToMove, moveFromSegment) >= 0) {
					var moveLimit = countPlySinceFirstMove( board) - movesInPly;
					var segmentsToMove = _.without( board.segmentsToMove, moveFromSegment);
					if (segmentsToMove.length > 0 && moveLimit > 0) {
						move.actions.push([ null, null, [{
									  exec: function(obj) {
										  if (!_.isUndefined( obj.reserve)) obj.segmentsToMove = segmentsToMove;	//	obj is a board
									  }
								  }], 1]);
						move.goTo( board.player + 1);	//	same player continues
					}			
				}
				else {
					move.failed = true;
					return;
				}
			}
			else if (move.mode == 1 || move.mode == 2) {	//	critical handlers - doesn't affect move options
				if (!_.isUndefined( board.segmentsToMove)) {
					var segmentsToMove = board.segmentsToMove;
					if (segmentsToMove.length > 0) {
						move.actions.push([ null, null, [{
									  exec: function(obj) {
										  if (!_.isUndefined( obj.reserve)) obj.segmentsToMove = segmentsToMove;	//	obj is a board
									  }
								  }], 1]);
						move.goTo( board.player + 1);	//	same player continues
					}			
				}
				else if (movesInPly == 0) {				//	no proper moves played yet
					move.goTo( board.player + 1);		//	same player continues
				}
			}
		}
	});
}

})();
