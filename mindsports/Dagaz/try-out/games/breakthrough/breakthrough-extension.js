(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "breakthrough-extension") {
     checkVersion(design, name, value);
  }
}


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {
	return moveToSaveString( move, board, 0);             //	save the first action (0) only.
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
		var p = view.piece[ model.getOwner() + " " + model.getType()];
		y += Math.min( (top - 1) * 2, 6);
		for (var rem = top ; rem > 0 ; rem--) {
			ctx.drawImage( p.h, x + dx, y, piece.dx, piece.dy);
			y -= 6;
		}
		if (Dagaz.Model.isCritical( Dagaz.Model.getDesign(), model, pos)) {
			y += 6;
			p = view.piece[ model.getOwner() + " Bang"];
			ctx.drawImage( p.h, x + dx, y, piece.dx, piece.dy);
		}
	}
	else {
		ctx.drawImage( piece.h, x + dx, y, piece.dx, piece.dy);
	}
	
	if (isSaved) {
	  ctx.restore();
	}
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
//	_.each(board.moves, function(move) {
//	});
	CheckInvariants(board);
}

})();
