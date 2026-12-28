(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "congo-invariant") {
      checkVersion(design, name, value);
  }
}


Dagaz.Model.findPiece = function(design, board, player, type) {
  var positions = design.allPositions();
  for (var i = 0; i < positions.length; i++) {
       var piece = board.getPiece(positions[i]);
       if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
           return positions[i];
       }
  }
  return null;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var lion = design.getPieceType("Lion");
	var pos = Dagaz.Model.findPiece(design, board, board.player, lion);
	if (pos === null) return board.player == player ? -1 : 1;

	return checkGoals(design, board, player);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var riverZone = design.getZone( "river-zone");
	var crocType = design.getPieceType( "Crocodile");

	_.each(board.moves, function(move) {
		//	this actually works for a simple move _and_ multiple Monkey jumps
		//	only look at actions that have a to-parameter to find the first and last jumps
		var firstPart = _.min( _.map( move.actions, function(action) { return action[1] !== null ? action[3] : 1000}));
		var firstJump = _.find( move.actions, function(action) { return action[1] !== null && action[3] == firstPart});
		var lastPart = _.max( _.map( move.actions, function(action) { return action[1] !== null ? action[3] : 0}));
		var lastJump = _.find( move.actions, function(action) { return action[1] !== null && action[3] == lastPart});
		var from = firstJump[0][0];
		var to = lastJump[1][0];
		if (board.getPiece( from).type != crocType && design.inZone( riverZone, board.player, from) && design.inZone( riverZone, board.player, to)) {
			move.capturePiece( to, lastPart);		//	drown - works when not passed partial; maybe re-introduce simulated pass
		}
		//	now drown all (other) friends in the river-zone
		_.each( board.pieces, function( pce, pos) {
			if (!_.isUndefined( pce) && pce !== null && pce.player == board.player && pce.type != crocType) {
				if (design.inZone( riverZone, board.player, pos) && pos != from) {		//	the moving piece is handled above
					move.capturePiece( pos, lastPart);		//	drown
				}
			}
		});
	});
	CheckInvariants(board);
}

})();
