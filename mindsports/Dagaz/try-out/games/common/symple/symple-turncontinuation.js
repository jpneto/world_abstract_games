(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "symple-turncontinuation") {
     checkVersion(design, name, value);
  }
}

//	flag for balancing rule; only applies if neither player has grown before
var firstGrow = false;

//	now in mindsports-manager
////	holds all valid positions
//var allBoardPositions;
//
//var getAllBoardPositions = function( design) {
//	if (_.isUndefined( allBoardPositions)) {
//		var boardZone = design.getZone( "board-zone");
//		allBoardPositions = boardZone !== null ? design.zonePositions( boardZone, 1) : design.allPositions();
//	}
//	return allBoardPositions
//}
////	make available globally
//Dagaz.Model.getAllBoardPositions = getAllBoardPositions;


var growHasOccurred = function( design, board) {
	var grown = false;
	if (!_.isUndefined(board.move)) {
		grown = (board.move.mode == 1) || (board.parent !== null && growHasOccurred( design, board.parent));
	}
	else {		//	we're at the start of the game, which could be a setup
		//	look for groups larger then 1
		grown = _.some( getGroups( design, board), function( groups) {
						return _.some( groups, function( group) {
										return group.length > 1;
								});
				});
	}
	return grown;
}

/*	(local) getGrownPositions( design, board)
	returns all positions that are dropped on in the running composite move
	
	Backtracks all grow-type moves from the current position, gathering all drops,
	until the start of the composite move is reached.
	It's up to the caller to make sure the current state qualifies as being a running composite move.
*/
var getGrownPositions = function( design, board, player) {
	var grownPositions = [];
	
	if (!_.isUndefined(board.move)) {
		if (board.parent !== null) {
			if (_.isUndefined( player)) player = board.parent.player;	//	== player of (last) board.move
			if (board.parent.player == player) {
				grownPositions = getGrownPositions( design, board.parent, player);
			}	//	otherwise we've reached the start of the running composite move
			else {	//	while we're here, check if there has been growing before -> balancing rule
				firstGrow = !growHasOccurred( design, board.parent);
			}
		}
		if (board.move.mode == 1) {	//	grow-type - defensive(?)
			grownPositions.push( board.move.actions[ 0][ 1][ 0]);	//	add board.move's first action's 'to' position
		}
	}
	
	return grownPositions;
}

/*	(local) getGroups4Player( design, board)
	returns the lists[ by grpIdx] of grouppositions on the board for groups belonging to given player
	
	hopefully this will speed up loading a game in progress
*/
var getGroups4Player = function( design, board, player) {
  var done = []; var groups = [];
//  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
	  if (piece.player != player) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
 //     groups[ piece.player].push(group);
      groups.push(group);
  });
  return groups;
}
//	make available globally
Dagaz.Model.getGroups4Player = getGroups4Player;

/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
	
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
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


/*	(local) extractGroupsToGrow( groups, grownPositions)
	input	groups			lists[ by grpIdx] of grouppositions on the board
			grownPositions	list of integer: positions that have grown a group
			
	returns the groups (lists[by grpIdx] of grouppositions) that have none of the grownPositions
	
	at the same time modify groups: remove the grownPositions from the groups they are part of.
									and remove the ungrown groups
*/
var extractGroupsToGrow = function( groups, grownPositions) {
	var iGrpList = [];
	var groupsToGrow = 
		_.filter( groups, function( posList, ig) {
			var igpInPL;
			var grown = false;
			//	a group/posList can have more than 1 grow position!
			_.each( grownPositions, function(growPos) {
				igpInPL = _.indexOf( posList, growPos);
				if (igpInPL >= 0) {
					posList.splice( igpInPL, 1);	//	remove the grownPosition from the group's posList
					grown = true;
				}
			});
			if (!grown) {
				iGrpList.unshift( ig);		//	remember grpIdx that has not grown, highest ig first!
				return true;	//	no grown position is part of this posList, so that group hasn't grown yet
			}
			return false;
		});
	//	remove the ungrown groups - splice highest indexes first!
	_.each( iGrpList, function( ig) {
		groups.splice( ig, 1);
	});
	return groupsToGrow;
}


/*	(local) isNeighbour( pos, groups, design, board)
	input	pos		integer: position
			groups	lists[ by grpIdx] of grouppositions on the board
	returns true if pos is a neighbour of at least one of the given groups
*/
var isNeighbour = function( pos, groups, design, board) {
	
	return !_.isUndefined( _.find( design.allDirections(), function (dir) {
			var nbPos = design.navigate( board.player, pos, dir);
			if (nbPos === null) return false;
			return !_.isUndefined( _.find( groups, function (posList) {
					return (_.indexOf( posList, nbPos) >= 0);
				}));
		}));
}

/*	(local) getMaxGroupSize( groups)
	input	groups		list[ by player] of the lists[ by grpIdx] of grouppositions on the board
	returns the maximum group size over all groups
*/
var getMaxGroupSize = function( groups) {
	var grpSize = [];
	_.each( groups, function( grpList) {
		_.each( grpList, function( posList) {
			grpSize.push( posList.length);
		});
	});
	return _.max( grpSize);
}

//	returns the number of unoccupied positions on the given board
Dagaz.Model.getFreeSpotCount = function( design, board) {
	if (_.isUndefined( board.freeSpotCount)) {
		board.freeSpotCount = Dagaz.Model.getAllBoardPositions( design).length - _.keys( board.pieces).length;
	}
	return board.freeSpotCount;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  
  //	v2: ditched skip-turn trick, use goTo() to keep the move
  
   var moves = [];
   if (!_.isUndefined(board.move)) {		//	board.move is the last move played = last move of opponent
		if (board.player == board.parent.player) {
			//	still my turn
										//	which implies (!) the previous move of current player was of grow-type
										//	this implication is created  below on goTo()
			//	get all grow-positions in the current composite turn
			var grownPositions = getGrownPositions( design, board);
			//	get current groups
//			var groups = getGroups( design, board);
			var groups4Plr = getGroups4Player( design, board, board.player);
			//	determine which groups of the current player haven't grown (yet)
			//	at the same time, removes the grownPositions from the groups they are part of, and removes ungrown groups.
//			var groupsToGrow = extractGroupsToGrow( groups[ board.player], grownPositions);
			var groupsToGrow = extractGroupsToGrow( groups4Plr, grownPositions);
			
			board.groupsToGrow = groupsToGrow;		//	to be used in showPiece() below

			//	now we want to restrict the current moves list to only continuation grow(s), if any
			if (groupsToGrow.length > 0) {
				_.each(board.moves, function(move) {
				   if (move.mode == 1 && _.isUndefined( move.failed)) {	//	grow-type - defensive; ignore failed moves
					   _.each(move.actions, function(a) {
							if ((a[0] === null) && (a[1] !== null)) {	//	defensive
								if (isNeighbour( a[1][0], groupsToGrow, design, board)	//	will grow a group from groupsToGrow
//									&& !isNeighbour( a[1][0], groups[ board.player], design, board)) {	//	but not a group already grown
									&& !isNeighbour( a[1][0], groups4Plr, design, board)) {	//	but not a group already grown
									//	okay, there is at least one legal continuation grow
									//	put it in local moves, which will now replace board.moves (see end of method)
									moves.push(move);	
								}
							}
					   });
				   }
				});
			}
			//	now for the balancing rule
			if (moves.length == 0) {		//	no growing continuation
				if (board.player == 2) {		//	black
					if (firstGrow) {	//	is set in getGrownPositions()
						//	no growing before, so black can create a new group
						_.each(board.moves, function(move) {
						   if (move.mode == 0) {	//	new-type - keep only these
								moves.push(move);	
						   }
						});
						if (moves.length == 0) {		//	no new-type available - very unlikely, but then Black must pass
							moves.push( Dagaz.Model.createMove(0));	//	new-type, without actions, so a pass (!)
						}
					}
				}
			}
			//	if no move remains force a pass
				  //	Maybe (pass-turn forced) could be used,
				  //	although having no proper move is an end-condition - the board is full.
			if (moves.length == 0) {		//	no moves available after all: must pass to end the composite move
				moves.push( Dagaz.Model.createMove(0));	//	new-type, without actions, so a pass (!)
			}
      } 
  }
  if (moves.length > 0) {		//	legal continuation grows, or a pass to end the composite ply
      board.moves = moves;		//	set it as the possible move(s)
  }								//	otherwise don't touch the board's moves list (multiple grow doesn't apply or has ended)

	//	now (see if the player can) continue
	//	first count the number of free spots
//	if (_.reduce( Dagaz.Model.getAllBoardPositions( design), function( memo, pos) { return memo + (board.getPiece( pos) === null ? 1 : 0); } , 0) > 1
	if (Dagaz.Model.getFreeSpotCount( design, board) > 1
	   ) {		//	more than 1 free spot, one of which will be occupied by the next move to be played; 
	   			//	otherwise no continuation possible, but an extra forced pass would mess with proper ending (so prevent that)
		_.each( board.moves, function( move) {
			if (move.mode == 1) {		//	grow-type (other types don't continue)
				//	always (try to) continue on a grow move - if not possible after all a pass will be forced, see above
				move.goTo( board.player - 1);
			}
		});
	}

  CheckInvariants(board);
}


var showPiece = Dagaz.View.showPiece;
/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
	override to dim groups that can't grow anymore
*/
Dagaz.View.showPiece = function( view, ctx, frame, pos, piece, model, x, y) {
    var board = view.controller.getBoard();
    if (!board.groupsToGrow && board.parent && board.parent.player == board.player) board = board.parent;	//	prevent flicker between moves of same player
	if (model && model.player == board.player && board.groupsToGrow && _.every( board.groupsToGrow, function( grp) { return _.indexOf( grp, pos) < 0; })) {
		ctx.save();
		ctx.globalAlpha = 0.5;
		showPiece( view, ctx, frame, pos, piece, model, x, y);
		ctx.restore();
	}
	else {
		showPiece( view, ctx, frame, pos, piece, model, x, y);
	}
}


})();
