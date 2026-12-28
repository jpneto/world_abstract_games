(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "jump-sturdy-extension") {
     checkVersion(design, name, value);
  }
}
 


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	
	_.each(board.moves, function(move) {
		var moveAction = _.find( move.actions, function( action) { return action[0] !== null && action[1] !== null; });
		if (!_.isUndefined( moveAction)) {	
			var startPce = board.getPiece( moveAction[0][0]);
			if (startPce.type == design.getPieceType( "Mixed")) {
				//	flip the created Single that's left behind
				var createAction = _.find( move.actions, function( action) { return action[0] === null && action[1] !== null && action[1][0] === moveAction[0][0] && action[2] !== null; });
				if (!_.isUndefined( createAction)) {
					createAction[2] = [ createAction[2][0].flip()];
				}
			}
		}
	});
	CheckInvariants(board);
}


})();
