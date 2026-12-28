(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pommel-invariant") {
     checkVersion(design, name, value);
  }
}


//	returns true if a king can slide fromPos toPos, i.e. if there's an unblocked line from toPos to an enemy piece
var checkKingTarget = function( design, board, fromPos, toPos, player) {
	if (_.isUndefined( player)) player = board.player;
	return _.some( design.allDirections(), function( dir) {
				for (var nxPos = design.navigate( player, toPos, dir) ; nxPos !== null ; nxPos = design.navigate( player, nxPos, dir)) {
					if (nxPos != fromPos) {		//	skip over fromPos, since it will be vacated
						var nxPce = board.getPiece( nxPos);
						if (nxPce !== null) {
							return nxPce.player != player;
						}
					}
				}
			});
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	var king = design.getPieceType("Captain");
			
	_.each( board.moves, function( move) {
		if (!move.failed) {
			if (move.mode == 1) {		//	normal type, i.e. no capture
				if (board.getPiece( move.actions[0][0][0]).type == king) {
					if (!checkKingTarget( design, board, move.actions[0][0][0], move.actions[0][1][0])) {
						move.failed = true;
					}
				}
			}
		}
	});

	CheckInvariants(board);
}


})();
