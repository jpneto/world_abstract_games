(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "triccs-invariant") {
     checkVersion(design, name, value);
  }
}


//	returns list[by player] of group count
var countGroups = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		if (!_.isUndefined( grpList)) {
			cnts[ plr] = grpList.length;
		}
		else {
			cnts[ plr] = 0;
		}
	});
	return cnts;
}

//	returns the group (list of positions) that pos belongs to, or null if not found
var findPosGroup = function( pos, groups, design, board) {
	var posGrp;
	
	if (_.some( groups, function( grpList) {
			posGrp = _.find( grpList, function( grp) {
					return _.indexOf( grp, pos) >= 0;
				});
			return !_.isUndefined( posGrp);
		})) {
		return posGrp;
	}
	return null;
}

//	returns the list of empty positions that are directly next to the given group (of positions)
//	if group holds more than 1 position: don't consider the neighbours of pos
var getFringe = function( pos, group, design, board) {
	var fringe = [];
	
	_.each( (group.length == 1 ? group : _.without( group, pos)), function( gp) {
		_.each( Dagaz.Model.getAllHexDirections( design), function (dir) {
			var nbPos = design.navigate( board.player, gp, dir);
			if (nbPos === null || board.getPiece( nbPos) !== null) return;
			if (_.indexOf( fringe, nbPos) < 0) fringe.push( nbPos);
		});
	});
	
	return fringe;
}


var checkDirection = function( design, board, pos, prevPos, dir, captured) {
	while (pos !== null) {
		pos = design.navigate(board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece(pos);
			if (piece === null) return false;
			if (piece.player == board.player) return pos == prevPos;
			captured.push(pos);
		}
	}
	return false;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
  
	var curGroups = Dagaz.Model.getGroups( design, board);
//	var curGrpCnts = countGroups( curGroups);
//	var curPlrGrpCnt = curGrpCnts[ board.player];
	
	_.each( board.moves, function(move) {
		if (move.mode == 3) {	//	opt-move-type
			var fromPos = move.actions[0][0][0];
			var toPos = move.actions[0][1][0];
			if (fromPos != toPos) {
				//	first, make sure the moving stone is put next to its own group
				var moveGroup = findPosGroup( fromPos, curGroups, design, board);
				var curFringe = getFringe( fromPos, moveGroup, design, board);
				if (_.indexOf( curFringe, toPos) < 0) {
					move.failed = true;
					return;
				}
				//	capture between placed stone and moving stone
				var prevToPos = board.move.actions[0][1][0];
				_.some( Dagaz.Model.getAllHexDirections( design), function( dir) {		//	there's only one such direction, so stop when found
					var captured = [];
					if (checkDirection( design, board, toPos, prevToPos, dir, captured)) {
						_.each( captured, function(pos) {
							var piece = board.getPiece(pos);
							if (piece !== null) {
								piece = piece.changeOwner(board.player);
								move.movePiece( pos, pos, piece);
							}
						});
						return true;
					}
					return false;
				});
			}
			
		}
	});
	

	CheckInvariants(board);
}

})();
