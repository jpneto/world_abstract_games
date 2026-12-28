(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "zola-extension") {
     checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly
Dagaz.Model.passForcedDraw  = false;		//	for app-v2: do NOT declare subsequent forced passes a draw


//	returns the straight line distance measure from the given pos to the center point of the board
var allCDistances;		//	actually the (integer part of) squared distance	- good enough for comparison

var getCDist = function( design, pos) {
	if (_.isUndefined( allCDistances)) {
		allCDistances = [];
		var allPositions = design.allPositions();
		Dagaz.Model.WIDTH = Math.sqrt( allPositions.length);		//	square board
		var xc = (Dagaz.Model.WIDTH - 1) / 2;
		var yc = xc;	//	same, since square board
		_.each( allPositions, function( p) {
			var dx = Math.abs( xc - Dagaz.Model.getX( p));
			var dy = Math.abs( yc - Dagaz.Model.getY( p));
			allCDistances[ p] = (dx*dx + dy*dy) | 0;				//	Pythagoras, truncated to integer
		});
	}
	
	return allCDistances[ pos];
}
Dagaz.Model.getCDist = getCDist;


//	returns the player that's eliminated
//	or null if no such player
var getGonePlayer = function( design, board) {
	if (_.isUndefined( board.gonePlayer)) {
		board.gonePlayer = _.find( design.allPlayers(), function( plr) {
									return !_.some( _.keys( board.pieces), function( pos) {
												return board.pieces[ pos].player == plr;
											});
								});
		if (_.isUndefined( board.gonePlayer)) {
			return board.gonePlayer = null;
		}
	}
	return board.gonePlayer;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
	var design = Dagaz.Model.getDesign();
	
	if (getGonePlayer( design, board) !== null) {
		board.moves = [];		//	let forced pass kick in (for every player!)
								//	essential to get a proper finish (= final ply switch) when the remaining player still has moves
	}
	
	_.each(board.moves, function(move) {
		var startPos = move.actions[0][0][0];
		var endPos = move.actions[0][1][0];
	
//	testing forced pass
//		if (board.parent && board.parent.move) {
//			if (!board.parent.move.isPass() && board.player != 2) {		//	let red force pass sometimes
//				move.failed = true;
//				return;
//			}
//		}
	
		switch (move.mode) {
			case 0:		//	non-capturing; distance to center must increase
				if (getCDist( design, endPos) <= getCDist( design, startPos)) {
					move.failed = true;
				}
				break;
			
			case 1:		//	capturing; distance to center must decrease or stay the same
				if (getCDist( design, endPos) > getCDist( design, startPos)) {
					move.failed = true;
				}
				break;
		}
	});
	
	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	game ends when one player is eliminated
	var gonePlayer = getGonePlayer( design, board);
						
	if (gonePlayer !== null) {
		return gonePlayer == player ? -1 : 1;
	}
	
	return checkGoals( design, board, player);
}

})();
