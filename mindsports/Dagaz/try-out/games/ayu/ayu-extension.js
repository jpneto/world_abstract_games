(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "ayu-extension") {
     checkVersion(design, name, value);
  }
}

/*	trying to make (friend? <dir>) work - see Dagaz-notes.
	we need to extend zrf-model and create a custom zrf function
	
	Now in mindsports-manager

Dagaz.Model.ZRF_NAVIGATE_PRETEST  = _.max( _.keys( Dagaz.Model.functions)) + 1;

Dagaz.Model.functions[Dagaz.Model.ZRF_NAVIGATE_PRETEST] = function(gen) {
   if (gen.stack.length == 0) {
       return null;
   }
   var dir = gen.stack.pop();
   var player = gen.board.player;
   var pos = gen.pos;
   if (pos === null) {
       return null;
   }
   pos = gen.design.navigate(player, pos, dir);
   if (pos === null) {
//       return null;
		gen.stack.push(false);	//	pre-put result of next test-command (assumed: friend?) on the stack
		return 1;				//	skip next test-command (assumed: friend?) in move template commands list
   }
   if (pos < gen.design.positions.length) {
      gen.pos = pos;
      return 0;
   } else {
      return null;
   }
}
*/


var allOrthoDirections;

Dagaz.Model.allOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "w", "e", "s", "n"], function( dirName) {
				return design.getDirection( dirName);
			});
	}
	return allOrthoDirections;
}


/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
	
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(Dagaz.Model.allOrthoDirections( design), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
      groups[ piece.player].push(group);
  });
  return groups;
}

//	make available globally
Dagaz.Model.getGroups = getGroups;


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
		_.each( Dagaz.Model.allOrthoDirections( design), function (dir) {
			var nbPos = design.navigate( board.player, gp, dir);
			if (nbPos === null || board.getPiece( nbPos) !== null) return;
			if (_.indexOf( fringe, nbPos) < 0) fringe.push( nbPos);
		});
	});
	
	return fringe;
}

//	returns true if the fringe around expandedGroup does not contain a stone of given player
//	if so, expandedGroup gets to include that fringe.
//	returns false if the fringe does contain a friendly stone, in which case expandedGroup remains unchanged
//	returns null if the fringe turns out to be empty
var canExpand = function( expandedGroup, player, design, board) {
	var fringe = [];
	
	//	look for a neighbouring piece of given player
	if (_.some( expandedGroup, function( xp) {
			return _.some( Dagaz.Model.allOrthoDirections( design), function (dir) {
				var nbPos = design.navigate( player, xp, dir);
				if (nbPos === null) return false;
				if (_.indexOf( expandedGroup, nbPos) >= 0) return false;
				var nbPce = board.getPiece( nbPos);
				if (nbPce !== null) {
					if (nbPce.player == player) return true;
				}
				else {	//	empty nbPos
					if (_.indexOf( fringe, nbPos) < 0) fringe.push( nbPos);
				}
				return false;
			});
		})) {
		return false;
	}
	else {
		if (fringe.length == 0) return null;
		_.each( fringe, function( fp) {
			expandedGroup.push( fp);
		});
		return true;
	}
}

//	returns the distance from the given group (of positions) to the nearest neighbouring group/stone
//	returns null if there's no (closest) neighbour
var closestNeighbourDistance = function( group, design, board) {
	var dist = 0;
	if (group.length == 0) return null;		//	defensive
	var player = board.getPiece( group[0]).player;
	var expGroup = getFringe( -1, group, design, board);	//	should always be succesful
	if (expGroup.length == 0) return null;
	expGroup = expGroup.concat( group);
	var canExp = true;
	while (canExp) {
		dist++;
		canExp = canExpand( expGroup, player, design, board);
	}
	
	return canExp === null ? null : dist;
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  board.generate(design);
  if (board.moves.length == 0) {
      return board.player == player ? 1 : -1;
  }
  return checkGoals(design, board, player);
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
  
	var curGroups = getGroups( design, board);
	var curGrpCnts = countGroups( curGroups);
	var curPlrGrpCnt = curGrpCnts[ board.player];
	
	_.each( board.moves, function( move) {
		if (move.mode == 0) {	//	normal-type - defensive
			if (curPlrGrpCnt <= 1) {	//	no move possible
				move.failed = true;
				return;
			}
			var fromPos = move.actions[0][0][0];
			var toPos = move.actions[0][1][0];
			//	first, make sure the moving stone is put next to its own group
			var moveGroup = findPosGroup( fromPos, curGroups, design, board);
			var curFringe = getFringe( fromPos, moveGroup, design, board);
			if (_.indexOf( curFringe, toPos) < 0) {
				move.failed = true;
				return;
			}
			
			var nxtBrd = board.apply( move);
			var nxtGrps = getGroups( design, nxtBrd);
			var nxtGrpCnts = countGroups( nxtGrps);
			var nxtPlrGrpCnt = nxtGrpCnts[ board.player];
			
			if (curPlrGrpCnt < nxtPlrGrpCnt) {		//	group count increases: illegal
				move.failed = true;
				return;
			}
			if (curPlrGrpCnt > nxtPlrGrpCnt) {		//	group count decreases: always allowed (if stone moved next to its own group, which was checked first)
				return;
			}
			//	final case: group count remains the same
			//	the moving group must stay connected, i.e. all positions (except fromPos) in the moving group are part of the resulting group
			var resultGrp = findPosGroup( toPos, nxtGrps, design, nxtBrd);
			if (_.difference( _.without( moveGroup, fromPos), resultGrp).length > 0) {
				move.failed = true;
				return;
			}
			//	and the distance to the closest group must decrease
			var closDist = closestNeighbourDistance( moveGroup, design, board);
			if (closDist === null || closDist <= closestNeighbourDistance( resultGrp, design, nxtBrd)) {
				move.failed = true;
				return;
			}
			return;
		}
	});
	

	CheckInvariants(board);
}

})();
