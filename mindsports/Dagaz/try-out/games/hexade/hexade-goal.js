(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexade-goal") {
     checkVersion(design, name, value);
  }
}


var winWalks;

//returns the list of direction sequences each of which constitute a perfect six if each position (including the start) holds a stone of the same player
var getWinWalks = function( design) {
	
	if (_.isUndefined( winWalks)) {
		var n = design.getDirection( "n");
		var s = design.getDirection( "s");
		var nw = design.getDirection( "nw");
		var ne = design.getDirection( "ne");
		var sw = design.getDirection( "sw");
		var se = design.getDirection( "se");
		winWalks =	[	//	3 lines
						[ n, n, n, n, n]
					,	[ ne, ne, ne, ne, ne]
					,	[ nw, nw, nw, nw, nw]
						//	2 triangles
					,	[ ne, ne, nw, nw, s]
					,	[ nw, nw, ne, ne, s]
						//	1 hexagon
					,	[ ne, n, nw, sw, s]
					];
	}
	
	return winWalks;
}

//	returns true if pos is the start of a winWalk for board.player (it's the other player that has just moved)
var isWin = function(design, board, pos) {
	var win = false;
	var startPce = board.getPiece( pos);
	var walkPos;
	var walkPce;
	if (startPce !== null && startPce.player == board.player) {
		//	look for a winning walk, but only for board.player == next player to move
		//	if he (still) has a winning walk, it's a true perfect six.
		win = _.some( getWinWalks( design), function( winWalk) {
						//	look for break in the walk, which ends it; it's a good six when that doesn't happen
						walkPos = pos;
						return !_.some( winWalk, function( walkDir) {
										walkPos = design.navigate( board.player, walkPos, walkDir);
										if (walkPos === null) return true;
										walkPce = board.getPiece( walkPos);
										return walkPce === null || walkPce.player != startPce.player;
								});
				});
	}
	return win;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var design = Dagaz.Model.design;
	if (_.some( Dagaz.Model.getAllBoardPositions( design), function(pos) {
				return isWin( design, board, pos);
		})) {
//		return -1;	//	see isWin() logic; perfect six is found only after the player's opponent next move
		return board.player == player ? 1 : -1;	//	see isWin() logic; perfect six is found only after the player's opponent next move
	}
	return checkGoals(design, board, player);
}

})();
