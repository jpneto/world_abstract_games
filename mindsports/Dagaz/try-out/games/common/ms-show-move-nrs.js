/*	ms-show-move-nrs.js
	
	Display move number on top of a piece on the board.
	
	Note: it uses piece's values[0], so may conflict with games that use it too!
*/

(function() {

var showMoveNrs = false;
var moveNrsSize = 12;	//	default
var moveNrsColors = [ '#262626', '#e6e6e6'];	//	default, good for players White & Black

/*	toggles move number display
*/
var toggleMoveNrs = function( view) {
    if (!_.isUndefined( view) && !_.isUndefined( view.reInit) 
    	&& view.controller.isReady()) {
    	showMoveNrs = !showMoveNrs;
		//	re-display all - only take the things pertaining to the view
//		view.reInit( view.controller.getBoard());			//	no need; re-display is automatic
	}
}

/*	public toggler of move number display
*/
Dagaz.View.toggleMoveNrs = function() {
	toggleMoveNrs( Dagaz.View.getView());
	if (typeof showmoves !== 'undefined' && showmoves !== null) {
		if (showMoveNrs) {
			showmoves.innerHTML = "hide move#";
		} else {
			showmoves.innerHTML = "show move#";
		}
	} 
}

/*	set move numbers size in px
*/
Dagaz.View.getViewExt().setMoveNrsSize = function( size) {
	moveNrsSize = size;
}

/*	set move numbers colors (array)
*/
Dagaz.View.getViewExt().setMoveNrsColors = function( colors) {
	_.each( colors, function( clr, i) {
		moveNrsColors[ i] = clr;
	})
}


var showPiece = Dagaz.View.showPiece;

/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/
Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
	//	first, draw the piece regularly.
	showPiece( view, ctx, frame, pos, piece, model, x, y);
	
	if (showMoveNrs) {
		if (model) {
			var value = model.getValue(0);
			if ((value !== null) && ((typeof value) == 'object')) {
				//	value is the board the model/piece was dropped on
				//	determine move nr.
				var ply = Dagaz.Model.getBoardExt( value).ply;
				var moveNr = (ply+1)/2 | 0;
				//	testing: draw a number on top, centered, not wider than the piece
				ctx.font = moveNrsSize + 'px Verdana';
				ctx.fillStyle = moveNrsColors[ model.player - 1];
				ctx.textAlign = "center";		//	horizontal centered
				ctx.textBaseline = "middle";	//	vertical centered
				ctx.fillText( moveNr + '', x + piece.dx/2, y + piece.dy/2, piece.dx-6);
			}
		}
	}
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	_.each( board.moves, function(move) {
		if (move.isDropMove()) {
			//	let the/each dropped piece point to the board it will be dropped on
			_.each( move.actions, function(action) {
				action[2] = [ action[2][0].setValue( 0, board) ];
			});
		}
	});
	CheckInvariants(board);
}


})();
