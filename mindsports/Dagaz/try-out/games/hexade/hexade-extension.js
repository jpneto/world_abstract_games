(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexade-extension") {
     checkVersion(design, name, value);
  }
}


var getPiece = function( board, pos) {
  if (pos === null) return null;
  return board.getPiece(pos);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	_.each(board.moves, function( move) {
		if ((move.actions.length > 0) && (move.actions[0][0] === null) && (move.actions[0][1] !== null)) {
			var pos = move.actions[0][1][0];
			_.each( design.allDirections(), function( dir) {
				var p = design.navigate( board.player, pos, dir);
				var piece = getPiece( board, p);
				if ((piece !== null) && (piece.player != board.player)) {
					var q = design.navigate( board.player, p, dir);
					piece = getPiece( board, q);
					if ((piece !== null) && (piece.player != board.player)) {
						var r = design.navigate( board.player, q, dir);
						piece = getPiece( board, r);
						if ((piece !== null) && (piece.player == board.player)) {
							move.capturePiece( p);
							move.capturePiece( q);
						}
					}
				}
			});
		}
	});
	CheckInvariants(board);
}

})();
