(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "constitutional-extension") {
      checkVersion(design, name, value);
  }
}

Dagaz.Model.WIDTH = 9;

//	Valentin's version only worked for a dir that is perpendicular to the moving direction, 
//	because of the check if the space in opp direction is free (which is occupied by the moving piece when dir _is_ moving direction)
//	Made mods to remove that limitation
var isAttackedDir = function( design, board, player, pos, dir, opp, start, byTypes) {
  var p = design.navigate(player, pos, opp);
  if (p === null) return false;
  if (board.getPiece(p) !== null && p != start) return false;	//	ignore the moving piece
  p = design.navigate(player, pos, dir);
  var stepCnt = 1;
  while (p !== null) {
      var piece = board.getPiece(p);
      if (piece !== null && p != start) {	//	ignore the moving piece
          if (piece.player == player) return false;
          if (piece.type == 0 && stepCnt > 1) return false; 	//	an enemy man can attack the immediate neighbor only
		  return _.isUndefined( byTypes) || _.contains( byTypes, piece.type);
      }
      p = design.navigate(player, p, dir);
      stepCnt++;
  }
  return false;
}

//	this assumes attacks only come from directions perpendicular to the moving direction, 
//	but that assumption isn't correct
//var isAttacked_valentin = function(design, board, player, pos, step) {
//  if (step == Dagaz.Model.WIDTH) {		//	move is along a file, dx == 0 (ne or sw)
//      return isAttackedDir(design, board, player, pos, 1, 3) ||		//	look for attack in perpendicular directions, dy == 0
//             isAttackedDir(design, board, player, pos, 3, 1);
//  } else {
//      return isAttackedDir(design, board, player, pos, 0, 2) ||
//             isAttackedDir(design, board, player, pos, 2, 0);
//  }
//}

//	so check every direction ...
var isAttacked = function( design, board, player, pos, start, byTypes) {
	return _.some( design.allDirections(), function( dir) {
				return isAttackedDir( design, board, player, pos, dir, design.opposite( dir), start, byTypes);
			});
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var moves = [];
	_.each(board.moves, function(move) {
		if (move.actions.length == 1) {		//	non-capturing move
			var start = move.actions[0][0][0];
			var stop = move.actions[0][1][0];
			var piece = board.getPiece(start);
			if (piece === null) return;
			if (piece.type == 1) {
				if (!isAttacked( design, board, board.player, stop, start)) {	//	new rule: moving into attack is always allowed
					var d = Math.abs(stop - start);
					var step = 1;		//	assume move along a rank (we have 'diagonal' coordinates, remember)
					if ((d % (Dagaz.Model.WIDTH)) == 0) {		//	move is along a file
						step = Dagaz.Model.WIDTH;
					}
					if (stop < start) {
						step = -step;
					}
					for (var pos = start + step; pos != stop; pos += step) {
					//		if (isAttacked_valentin(design, board, board.player, pos, Math.abs(step))) return;
						if (isAttacked( design, board, board.player, pos, start, [ 1])) return;	//	weak constitutional: only an enemy king limits a king's move
					}
				}
			}
		}
		moves.push(move);
	});
	board.moves = moves;
	CheckInvariants(board);
}

})();