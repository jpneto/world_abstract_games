(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "mu-levis-extension") {
     checkVersion(design, name, value);
  }
}

//	returns the piece positions for each player
var findPieces = function( design, board) {
	var locs = [];
	_.each( design.allPlayers(), function( plr) { locs[ plr] = []; });
	
	_.each( _.keys( board.pieces), function( pos) {
		locs[ board.pieces[ pos].player].push( +pos);
	});
	
	return locs;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	CheckInvariants(board);		//	let mu-invariant do its thing first

	var design = Dagaz.Model.getDesign();
	
	//	opening phase until penultimate Purple piece is removed
	if (!_.isUndefined( board.continueRemoving) || (!_.isUndefined( board.move) && board.move.mode == 4)) {		//	remove continues or starts after virgin drop
		_.each(board.moves, function(move) {
			if (move.mode == 2) {		//	stack reduction -> remove piece in opening phase
				delete move.failed;		//	re-enable this reduction
				var remainingPieces = findPieces( design, board);
				if (board.player == 2 && remainingPieces[ 2].length == 2) {		//	penultimate Purple
					//	fill the segment of remaining piece
					var man = design.getPieceType( "Man");
					_.each( [ 1, 2], function( plr) {
						var remPos = _.without( remainingPieces[ plr], move.actions[0][0][0]);
						_.each( _.without( Dagaz.Model.segCoverage( design, remPos), remPos), function( pos) {
							move.dropPiece( pos, Dagaz.Model.createPiece( man, plr));
						});
					});
				}
				else {
					move.actions.push([ null, null, [{
								  exec: function(obj) {
									  if (!_.isUndefined( obj.reserve)) obj.continueRemoving = true;	//	obj is a board
								  }
							  }], 1]);
				}
			}
			else if (move.mode == 0 || move.mode == 1) {
				move.failed = true;		//	disable other moves
			}
		});
	}
	else {	//	regular phase - catch forced initial explosion/reduction
		_.each(board.moves, function(move) {
			if (move.mode == 1 || move.mode == 2) {	//	critical handlers - doesn't affect move options
				if (Dagaz.Model.countMovesInPly( board) == 0) {		//	no proper move done yet
					move.goTo( board.player + 1);	//	same player continues
				}
			}
		});
	}
}

})();
