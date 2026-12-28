(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "grabber-turncontinuation") {
     checkVersion(design, name, value);
  }
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var lastt; var lastf; var jumpAction;

	_.each( board.moves, function( move) {
		if (move.mode == 1) {		//	jump-type; see if a continuation is possible
			jumpAction = _.find( move.actions, function(a) {
								return ((a[0] !== null) && (a[1] !== null) && (a[0][0] != a[1][0]));
							});
			if (!_.isUndefined( jumpAction)) {
				lastf = jumpAction[0][0];
				lastt = jumpAction[1][0];
				var pos = lastt;
				if (_.some( design.allDirections(), function(dir) {
						var p = design.navigate( board.player, pos, dir);
						if (p === null) return false;
						var piece = board.getPiece(p);
						if (piece === null) return false;
						if (piece.player == board.player) return false;
						p = design.navigate( board.player, p, dir);
						if (p === null) return false;
//						if (p == lastf) return false;		//	moving piece is still there, so next test suffices
						return board.getPiece(p) === null;
					})) {
					move.goTo( board.player + 3);	//	same player can continue jumping
				}
			}
		}
		else if (move.mode == 2) {		//	setup-type
			if (Dagaz.Model.getBoardExt( board).ply == 4) {	//	last capture: disable drag-n-drop for rest of the game (better for pass move)
				move.actions.push([ null, null, [{
							  exec: function(obj) {
//								  if (!_.isUndefined( obj.reserve)) Dagaz.Model.dragNdrop = false;	//	obj is a board, called once
								  if (!_.isUndefined( obj.reserve)) Dagaz.Model.checkVersion( design, "drag-n-drop", "false");	//	obj is a board, called once
							  }
						  }], 1]);
			}
		}
	});
  
	CheckInvariants(board);
}

})();
