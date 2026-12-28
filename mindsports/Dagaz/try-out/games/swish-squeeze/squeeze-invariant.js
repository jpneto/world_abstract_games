(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "squeeze-invariant") {
      checkVersion(design, name, value);
  }
}

var checkDirection = function( design, board, pos, dir, captured) {
	var rook = design.getPieceType("Rook");
	var bead = design.getPieceType("Bead");
	while (pos !== null) {
  		var firstPiece;
		pos = design.navigate( board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece( pos);
			if (piece === null) return false;
			if (piece.player == board.player && piece.type == rook) return captured.length > 0;
			if (_.isUndefined( firstPiece)) {
				firstPiece = piece;
			}
			else {
				if (piece.type != firstPiece.type) return false;		//	rooks and beads can't be mixed
			}
			captured.push( pos);
		}
	}
	return false;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
	
	var design = Dagaz.Model.design;

//	var rook = design.getPieceType("Rook");
//	var rook2 = design.getPieceType("Rook2");
//	var bead = design.getPieceType("Bead");
		
	_.each( board.moves, function( move) {
		if (!move.failed) {
			switch (move.mode) {
//				case 0:			//	setup-type				-> swish-squeeze-extension
//					break;
//				case 1:			//	first-or-color-type
//				
//				case 2:			//	color-type
//					break;

				case 3:			//	regular-type
					//	capture enclosed beads or opponents
					var pos = move.actions[0][1][0];
					_.each( design.allDirections(), function(dir) {
						var captured = [];
						if (checkDirection( design, board, pos, dir, captured)) {
						  	_.each( captured, function( pos) {
								var piece = board.getPiece( pos);
								if (piece !== null) {
									move.capturePiece( pos);
									//	put captured beads into the reserve of current player
//									if (piece.type == bead) {		//	it doesn't hurt to catch rooks too
											move.actions.push([ null, null, [{
													  exec: function(obj) {
														  if (!_.isUndefined( obj.reserve)) Dagaz.Model.incReserve( obj, piece.changeOwner( board.player));
													  }
												  }], 1]);
//									}
								}
						  	});
						}
					});
					break;
			}
		}
	});

	CheckInvariants(board);
}


})();
