(function() {
Dagaz.Model.WIDTH  = 15;	//	first dimension!
var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexade-restrictions") {
     checkVersion(design, name, value);
  }
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	_.each(board.moves, function(move) {		if (move.mode == 1 && board.parent && board.parent.move) {		//	limited-type & defensive			var dx = Dagaz.Model.getX( move.actions[0][1][0]) - Dagaz.Model.getX( board.parent.move.actions[0][1][0]);			var dy = Dagaz.Model.getY( move.actions[0][1][0]) - Dagaz.Model.getY( board.parent.move.actions[0][1][0]);			var d  = Math.sign( dx) == Math.sign( dy) ? Math.max(Math.abs(dx), Math.abs(dy)) : Math.abs(dx) + Math.abs(dy);			if (d < 3) {				move.failed = true;			}		}	});
	CheckInvariants(board);
}

})();
