(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "swish-invariant") {
      checkVersion(design, name, value);
  }
}

var checkDirection = function( design, board, pos, dir, captured) {
	var rook = design.getPieceType("Rook");
	var bead = design.getPieceType("Bead");
	while (pos !== null) {
//  		var firstPiece;
		pos = design.navigate( board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece( pos);
			if (piece === null) continue;
			if (piece.player == board.player && piece.type == rook) return captured.length > 0;
//			if (_.isUndefined( firstPiece)) {
//				firstPiece = piece;
//			}
//			else {
//				if (piece.type != firstPiece.type) return false;		//	rooks and beads can't be mixed - shouldn't occur
//			}
			captured.push( pos);
		}
	}
	return false;
}

//	returns the direction that slides between from and to
//			or null if not found
var findSlideDirection = function( design, board, from, to) {
	var dir = null;
//	if (from != null && to != null) {		//	superfluous in swish
		dir = _.find( design.allDirections(), function( d) {
					for (var p = design.navigate( board.player, from, d) ; p !== null ; p = design.navigate( board.player, p, d)) {
						if (p == to) return true;
					}
					return false;
				});
		if (_.isUndefined( dir)) dir = null;
//	}
	return dir;
}

//	returns the direction that slides between the move's from and to positions
//			or undefined if not found
var findMoveDirection = function( design, board, move) {
	return (move && move.actions.length > 0)
			? findSlideDirection( design, board, move.actions[0][0][0], move.actions[0][1][0])
			: null;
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
					var from = move.actions[0][0][0];
					var pos = move.actions[0][1][0];
					//	find the direction that goes from pos to from
//					var dir = _.find( design.allDirections(), function( d) {
//									for (var p = design.navigate( board.player, pos, d) ; p !== null ; p = design.navigate( board.player, p, d)) {
//										if (p == from) return true;
//									}
//									return false;
//								});
					var dir = findSlideDirection( design, board, pos, from);		//	opposite of move direction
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
					break;
			}
		}
	});

	CheckInvariants(board);
}


})();
