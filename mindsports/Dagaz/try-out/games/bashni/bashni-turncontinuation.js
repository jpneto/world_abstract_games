(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "bashni-turncontinuation") {
     checkVersion(design, name, value);
  }
}

//	this needs to run before bashni-extension !
//	because the extension changes the order of the capture- and jumping-actions

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var lastt; var lastf; var jumpAction; var lastPce;
	
	var contMoves = [];		//	will hold the jump actions that have a continuation

	_.each( board.moves, function( move) {
		if (move.mode <= 1) {		//	cont-type or jump-type; see if a continuation is possible
			jumpAction = _.find( move.actions, function(a) {
								return ((a[0] !== null) && (a[1] !== null) && (a[0][0] != a[1][0]));
							});
			if (!_.isUndefined( jumpAction)) {
				lastf = jumpAction[0][0];
				lastt = jumpAction[1][0];
				lastPce = jumpAction[2][0];		//	might be promoted
				var pos = lastt;
				if (_.some( design.allDirections(), function(dir) {
						var p = design.navigate( board.player, pos, dir);
						if (p === null) return false;
						var piece = board.getPiece(p);
						if (lastPce.type == 1) {		//	king
							while (piece === null) {
								p = design.navigate( board.player, p, dir);
								if (p === null) return false;
								piece = board.getPiece(p);
							}
						}
						else {
							if (piece === null) return false;
						}
						if (piece.player == board.player) return false;
						p = design.navigate( board.player, p, dir);
						if (p === null) return false;
//						if (p == lastf) return false;		//	moving piece is still there, so next test(s) suffices						piece = board.getPiece(p);						if (lastPce.type == 1) {		//	king							//	look further for lastf - wrong direction if found														while (p !== null && board.getPiece(p) === null) {								p = design.navigate( board.player, p, dir);							}							if (p !== null && p == lastf) {								return false;							}						}						return piece === null;
					})) {
					move.goTo( board.player - 1);	//	same player can continue jumping
					contMoves.push( move);
				}
			}
		}
	});
	
	if (contMoves.length > 0) {
//	trying to make things independent of the order in which the capture- and jump-actions occur
//	but this code doesn't work - try again when partial moves are gone completely.
//			var contMoveCaptAction = _.find( contMoves.actions, function(a) {
//								return ((a[0] !== null) && ((a[1] === null) || (a[0][0] == a[1][0])));
//							});
//			var contMoveJumpAction = _.find( contMoves.actions, function(a) {
//								return ((a[0] !== null) && (a[1] !== null) && (a[0][0] != a[1][0]));
//							});
		_.each( contMoves, function( contMov) {
			//	fail all jumps in the same direction (i.e. capturing the same piece) that don't have a continuation
			_.each( board.moves, function( move) {
				if (move.mode <= 1) {		//	defensive
					if (move.actions[0][0][0] == contMov.actions[0][0][0]		//	same capture
						&& move.actions[1][0][0] == contMov.actions[1][0][0]	//	by same captor
						) {
							if (move.actions.length < contMov.actions.length) {	//	but without continuation
								move.failed = true;								//	then no-go
							}
					}
				}
			});
		});
	}
  
	CheckInvariants(board);
}

})();
