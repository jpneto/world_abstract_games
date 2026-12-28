(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "knightvision-goal") {
     checkVersion(design, name, value);
  }
}

//	returns the hex directions, ordered
var allHexDirections;
var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = [ design.getDirection( "n"), design.getDirection( "nw"), design.getDirection( "sw"), design.getDirection( "s"), design.getDirection( "se"), design.getDirection( "ne")];
	}
	return allHexDirections;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  var r = null;
  var group = [];
  //	newly made connection is valid only after the opponent's next move
  //	i.o.w. when player about to move finds a connection before moving
  var plr2check = board.player;
  _.each( design.zonePositions( design.getZone( "start-zone"), plr2check), function(pos) {
	  var piece = board.getPiece(pos);
	  if ((piece !== null) && (piece.player == plr2check)) {
		  group.push(pos);
	  }
  });
  var stopZone = design.getZone( "stop-zone");
  for (var i = 0; i < group.length; i++) {
	  if (_.some( getAllHexDirections( design), function( dir) {
			   var pos = design.navigate( plr2check, group[i], dir);
			   if ((pos !== null) && (_.indexOf( group, pos) < 0)) {
				   var piece = board.getPiece(pos);
				   if ((piece !== null) && (piece.player == plr2check)) {
						group.push( pos);
						if (design.inZone( stopZone, plr2check, pos)) {
							return true;
						}
				   }
			   }
			   return false;
		  })) {
		  r = (plr2check == player ? 1 : -1);
		  break;
	  }
  }
  
  return (r !== null) ? r : checkGoals(design, board, player);
}

})();
