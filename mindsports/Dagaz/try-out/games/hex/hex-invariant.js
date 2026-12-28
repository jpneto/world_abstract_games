(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hex-invariant") {
     checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching the swap move (whose target is ignored, so its notation equals that of a drop-swap)
	return move.mode == 1 ? Dagaz.Model.posToString( move.actions[0][0][0]) : moveToSaveString( move, board, 0);
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
		
			case 1:		//	swap-type (now a move instead of a drop)
				//	find equivalent position: swap X <-> Y and flip the piece
				Dagaz.Model.WIDTH = Math.sqrt( design.positions.length);		//	square board
				var pos = move.actions[0][0][0];
				move.actions[0][1][0] = Dagaz.Model.getY( pos) + Dagaz.Model.getX( pos) * Dagaz.Model.WIDTH;		//	X <-> Y !
				move.actions[0][2][0] = move.actions[0][2][0].flip();
				
// NOT				move.goTo( 0);		//	another White setup
				break;
				
			case 0:		//	normal-type
				break;
		}
		
	});

	CheckInvariants( board);
}


})();
