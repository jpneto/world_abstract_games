(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexoust-extension") {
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
		_.each( design.allDirections(), function( dir) {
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

//	returns the list of non-empty positions that are directly next to the given group (of positions)
//	by definition of a group, those must be enemy occupied
var getTouching = function( group, design, board) {
	var touching = [];
	
	_.each( group, function( gp) {
		_.each( design.allDirections(), function (dir) {
			var nbPos = design.navigate( board.player, gp, dir);
			if (nbPos === null) return;
			var nbPce = board.getPiece( nbPos);
			if (nbPce === null || nbPce.player == board.player) return;
			if (_.indexOf( touching, nbPos) < 0) touching.push( nbPos);
		});
	});
	
	return touching;
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	if (board.move && board.move.mode == 1) {	//	last move was a capture
		var winner = _.find( design.allPlayers(), function( plr) { 
						//	look for an opponent's piece; given plr wins if not found
						if (!_.some( board.pieces, function( pce) {
								return pce && (pce.player != plr);
							})) {
							return true;
						}
					});
		if (!_.isUndefined( winner)) {
			return winner == player ? 1 : -1;
		}
	}
	return checkGoals(design, board, player);
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	
	_.each( board.moves, function( move) {
		if (move.mode == 1) {	//	capture-drop

			var toPos = move.actions[0][1][0];
			
			var nxtBrd = board.apply( move);
			var nxtGrps = getGroups( design, nxtBrd);
			
			var toGroup = findPosGroup( toPos, nxtGrps, design, board);
			var toGrpSize = toGroup.length;
			var touching = getTouching( toGroup, design, board);
			if (touching.length == 0) {
				move.failed = true;
				return;
			}
			var touchingGrps = _.map( touching, function( tp) { return findPosGroup( tp, nxtGrps, design, board); });
			//	look for a touching group that's not smaller then the toGroup; fail if found
			if (_.some( touchingGrps, function( tg) { return tg.length >= toGrpSize; })) {
				move.failed = true;
				return;
			}
			//	okay: capture all
			var captd = [];
			_.each( touchingGrps, function( tg) {
				_.each( tg, function( p) {
					if (_.indexOf( captd, p) >= 0) return;
					move.capturePiece( p);
					captd.push( p);
				});
			});
			
			//	on end of game: make sure to enable the "Submit move" button in the Players Section.
			//	look for uncaptured pieces ...
			if (_.some( nxtBrd.pieces, function( pce, p) {
					return (pce && (pce.player != board.player) && _.indexOf( captd, p) < 0);
				})) {
				//	... then play continues (with same player)
				move.goTo( board.player - 1);	//	same player must continue
			}
			//	else end of game: but switch player to enable "Submit move"
		}
	});
	

	CheckInvariants(board);
}

})();
