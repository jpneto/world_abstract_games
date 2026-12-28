(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "medusa-turncontinuation") {
     checkVersion(design, name, value);
  }
}

/*	(local) getMovedPositions( design, board, player)
	returns all positions that have moved in the running composite move
	
	Backtracks all group-type moves from the current position, gathering all move targets (excluding drops),
	until the start of the composite move is reached.
	It's up to the caller to make sure the current state qualifies as being a running composite move.
*/
var getMovedPositions = function( design, board, player) {
	var movedPositions = [];
	
	if (!_.isUndefined(board.move)) {
		if (board.parent !== null) {
			if (_.isUndefined( player)) player = board.parent.player;	//	== player of (last) board.move
			if (board.parent.player == player) {
				movedPositions = getMovedPositions( design, board.parent, player);
				if (board.move.mode == 1) {	//	group-type
					movedPositions.push( board.move.actions[ 0][ 1][ 0]);	//	add board.move's first action's 'to' position
					movedPositions.push( board.move.actions[ 0][ 0][ 0]);	//	add board.move's first action's 'from' position
				}
			}	//	otherwise we've reached the start of the running composite move
		}
	}
	
	return movedPositions;
}


/*	(local) extractGroupsToMove( groups, movedPositions)
	input	groups			lists[ by grpIdx] of grouppositions on the board
			movedPositions	(optional) list of integer: positions that are the source & targets of done moves
			
	returns the groups (lists[by grpIdx] of grouppositions) that have none of the movedPositions
	
	at the same time modify groups: remove the unmoved groups
*/
var extractGroupsToMove = function( groups, movedPositions) {
	var iGrpList = [];
	if (_.isUndefined( movedPositions)) movedPositions = [];
	var groupsToMove = 
		_.filter( groups, function( posList, ig) {			if (posList.length < 2) return false;	//	a single stone isn't regarded as a group for movement 
			var moved = _.some( movedPositions, function( movedPos) {
							return _.indexOf( posList, movedPos) >= 0 || isNeighbour( posList, movedPos);
						});
			if (!moved) {
				iGrpList.unshift( ig);		//	remember grpIdx that has not moved, highest ig first!
				return true;	//	no moved position is part of this posList (nor a neighbour), so that group hasn't moved yet
			}
			return false;
		});
	//	remove the unmoved groups - splice highest indexes first!
	_.each( iGrpList, function( ig) {
		groups.splice( ig, 1);
	});
	return groupsToMove;
}


/*	(local) isNeighbour( group, pos)
	input	group	list of grouppositions on the board			pos		integer: position
	returns true if pos is a neighbour of the given group
*/
var isNeighbour = function( group, pos) {
	var design = Dagaz.Model.design;
	
	return _.some( Dagaz.Model.getPosDirections( design, pos), function (dir) {
			var nbPos = design.navigate( 1, pos, dir);
			return nbPos !== null && _.indexOf( group, nbPos) >= 0;
		});
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	
	if (board.parent && board.player == board.parent.player) {
		//	still my turn
									//	which implies (!) the previous move of current player was of group-type (or place-type)
									//	this implication is created  below on goTo()
		//	get all move-positions in the current composite turn
		var movedPositions = getMovedPositions( design, board);
		//	get current groups
		var groups4Plr = Dagaz.Model.getGroups4Player( design, board, board.player);
		//	determine which groups of the current player haven't moved (yet)
		//	at the same time, removes unmoved groups.
		var groupsToMove = extractGroupsToMove( groups4Plr, movedPositions);
		var flatGroupsToMove = _.flatten( groupsToMove);
		
		_.each(board.moves, function(move) {
			if (_.isUndefined( move.failed) && move.mode == 1) {	//	group-type 
				if (move.actions[0][0] !== null) {	//	defensive
					if (_.indexOf( flatGroupsToMove, move.actions[0][0][0]) < 0) {
						//	move not from proper group
						move.failed = true;	
					}
					else {
						if (!Dagaz.Model.isPass( move, board)) {
							//	see if continuation is possible after this move
							var newBrd = board.apply( move);
							var newGrpsToMove = extractGroupsToMove( Dagaz.Model.getGroups4Player( design, newBrd, board.player), movedPositions.concat( [ move.actions[0][0][0], move.actions[0][1][0]]));
							if (newGrpsToMove.length > 0) {
								//	more moves possible
								move.goTo( 2*board.player - 1);
							}
						}
					}
				}
			}
		});
	} 
	else {		//	start of ply: drop
		//	see if group-type is possible after this move
		_.each(board.moves, function(move) {
			if (_.isUndefined( move.failed) && move.mode == 0) {		//	defensive
				var newBrd = board.apply( move);
				var newGrpsToMove = extractGroupsToMove( Dagaz.Model.getGroups4Player( design, newBrd, board.player));
				if (newGrpsToMove.length == 0) {
					//	no group-type moves possible
//					move.goTo( board.player == 1 ? 2 : 0);
					move.goTo( 4 - 2*board.player);
				}
			}
		});
	}

	CheckInvariants(board);
}

})();
