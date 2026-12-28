(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "loonybird-promotion") {
     checkVersion(design, name, value);
  }
}

/*	extend moveToSaveString()
*/

//	override to return 2 characters if applicable
Dagaz.Model.pieceToSaveString = function( piece) {
	return piece.getType().replace( /[a-z]/g, '');		//	simply remove all lowercase characters
}

var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch pass move
	var str = "";
	if (move.mode == 0) {		//	drop-promote-type, simply return the piece letter(s)
		if (move.actions[0][2] !== null) {
			str = ":" + Dagaz.Model.pieceToSaveString( move.actions[0][2][0]);
		}
	} else {
		str = moveToSaveString( move, board, 0);	//	limit to first action only
	}
	return  str;
}


//	in preparation of promotion move (as well as after), add to the given move
//	flipping of all pieces found from given move's target position (exclusive) following given direction
//	typically 'dir' is the 'opponents prison' direction
//	returns true if some piece was toggled, false if none was found
var toggleOwner = function( design, board, move, dir) {
	var toggled = false;
	var pce;
	for (var from = design.navigate( board.player, move.actions[0][1][0], dir)		//	'to'-pos is always in the play-zone
		; from !== null
		; from = design.navigate( board.player, from, dir)
		) {
		if (from != move.actions[0][0][0]) {	//	skip the moving piece
			pce = board.getPiece( from);
			if (pce !== null) {
				move.movePiece( from, from, pce.flip());
				toggled = true;
			}
		}
	}
	return toggled;
}


var saveSmartFrom = null;

var tempSmartMoves = function() {
	saveSmartFrom = Dagaz.Model.smartFrom;
	Dagaz.Model.smartFrom = true;
}

var restoreSmartMoves = function() {
	if (saveSmartFrom !== null) Dagaz.Model.smartFrom = saveSmartFrom;
	saveSmartFrom = null;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var pawn   = design.getPieceType("Pawn");
	_.each(board.moves, function(move) {
		  if (move.mode != 0) {
			  var pos = move.actions[0][0][0];
			  var piece = board.getPiece(pos);
			  if ((piece !== null) && (piece.type == pawn) 
				  && (move.actions[0][2] !== null)  
				  && (move.actions[0][2][0].type != pawn)) {	//	flagged for promotion
					piece = move.actions[0][2][0];
					//	prepare for promotion move
					move.actions[0][2] = [ piece.promote( pawn)];	//	change back to pawn
					if (toggleOwner( design, board, move, design.getDirection("br"))) {
						move.goTo( board.player - 1);	//	continue promotion with next move
						//	(temporarily) activate smart-moves
						move.actions.push([ null, null, [{
										  exec: function(obj) {
											  if (!_.isUndefined( obj.reserve)) tempSmartMoves();
										  }
									  }], 1]);
					}
					else {		//	no prisoner to promote to
						move.failed = true;
					}
			  }
		  } else {	//	move.mode == 0 == drop-promote-type
				//	restore proper ownership
				toggleOwner( design, board, move, design.getDirection("br"));
				//	restore smart-moves
				move.actions.push([ null, null, [{
								  exec: function(obj) {
									  if (!_.isUndefined( obj.reserve)) restoreSmartMoves();
								  }
							  }], 1]);
		  }
	});
	CheckInvariants(board);
}

})();
