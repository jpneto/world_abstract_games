(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rotary-promotion") {
     checkVersion(design, name, value);
  }
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var pawn   = design.getPieceType("Pawn");
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {
			var pos = move.actions[0][0][0];
			var posTo = move.actions[0][1][0];
			var piece = board.getPiece(pos);
			if ((piece !== null) && (piece.type == pawn) 
				&& (move.actions[0][2] !== null) 
				&& (move.actions[0][2][0].type != pawn)
				) {
				var promoteTo = [ design.getPieceType("Queen-X"), design.getPieceType("Queen-plus")];
				if (!design.inZone( design.getZone( "rank-9"), piece.player, posTo)) {
					//	promotion optional, so add pawn to promoteTo
					promoteTo.unshift( pawn); 
				}
				var pieces = [];
				_.each( promoteTo, function( type) {
					pieces.push( piece.promote( type));
				});
				move.actions[0][2] = pieces;
			}
		}
	});
	CheckInvariants(board);
}

})();
