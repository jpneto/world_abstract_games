(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexsygo-invariant") {
     checkVersion(design, name, value);
  }
}

/*	(local) getDeadGroups( design, board, groups)
	input	design	ZrfDesign object
			boardZrfBoard object
			groups	lists[ by grpIdx] of grouppositions on the board
	returns lists[ by grpIdx] of grouppositions on the board, that belong to dead groups
*/
var getDeadGroups = function( design, board, groups) {
	var deadGroups = [];
	_.each( groups, function (posList) {
		if (_.isUndefined( posList) || posList === null || posList.length == 0) return;
		var pce = board.getPiece( posList[ 0]);
		if (pce === null) return;	//	defensive
		var plr = pce.player;
		if (_.isUndefined( _.find( posList, function (pos) {
				//	find a free neighboring spot
				return !_.isUndefined( _.find( design.allDirections(), function (dir) {
						var nbPos = design.navigate( plr, pos, dir);
						if (nbPos === null) return false;
						return board.getPiece( nbPos) === null;
					}));
			}))) {
			deadGroups.push( posList);
		}
	});
	return deadGroups;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		  if (move.isDropMove()) {
				if (move.mode != 2)	{	//	not pass-type
					//	opponent's dead groups are flipped
					var brd = board.apply( move);
//					var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups( design, brd)[ design.nextPlayer( board.player)]);
					var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, design.nextPlayer( board.player)));
					_.each( deadGroups, function ( posList) {
						_.each( posList, function ( pos) {
							//	copied from reversi
							var piece = board.getPiece( pos);
							if (piece !== null) {	//	defensive
							  piece = piece.changeOwner( board.player);
							  move.movePiece( pos, pos, piece);
							}
						});
					});
					//	suicide is illegal
					brd = board.apply( move);
//					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups( design, brd)[ board.player]);
					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, board.player));
					if (deadGroups.length > 0) move.failed = true;
				}
				else {					//	pass-type
						
				}
		  }
	});

	CheckInvariants(board);
}


})();
