(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "keil-invariant") {
     checkVersion(design, name, value);
  }
}

var allAdjacentDirs;
//	returns a list of (2) directions, that are 'neighbouring' the given direction d
var getAdjacentDirs = function( design, d) {
	if (_.isUndefined( allAdjacentDirs)) {
		allAdjacentDirs = [];
		var orderedDirs = getAllHexDirections( design);
		var maxIdx = orderedDirs.length - 1;
		_.each( orderedDirs, function( dir, dirIdx) {			
			allAdjacentDirs[ dir] = [ orderedDirs[ dirIdx > 0 ? dirIdx - 1 : maxIdx], orderedDirs[ dirIdx < maxIdx ? dirIdx + 1 : 0]];
		});
	}
	
	return allAdjacentDirs[ d];
}

//	returns true if given pieces denote positions of the same 'type'
var isSameType = function( pce1, pce2) {
	return pce1 === null ? pce2 === null : (pce2 !== null && pce1.player == pce2.player);
}

//	returns true if given positions are linked in the Keil way
//	it assumes both are valid board positions 
var isNbrsLinked = function( design, board, pos1, pos2) {
	var dir12 = design.findDirection( pos1, pos2);
	return dir12 !== null 
			&& _.some( getAdjacentDirs( design, dir12), function( adjDir) {
					var adjPos = design.navigate( board.player, pos1, adjDir);		//	player doesn't really matter
					if (adjPos === null) return false;
					var adjPce = board.getPiece( adjPos);
					return isSameType( board.getPiece( pos1), adjPce) || isSameType( board.getPiece( pos2), adjPce);
				});
}

//	implements Keil's definition of "linked points",
//	by creating an object similar to design.positions
//	returns that object isLinkedDirection: a list[ by pos] of lists[ by dir] of boolean: does pos link to neighbour by dir
var getLinkDirections = function( design, board) {
	if (_.isUndefined( board.isLinkedDirection)) {
		if (board.parent) {
			getLinkDirectionsFromParent( design, board);
		}
		else {		//	full board scan
			board.isLinkedDirection = [];
			_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
				if (_.isUndefined( board.isLinkedDirection[ pos])) board.isLinkedDirection[ pos] = [];
				_.each( design.allDirections(), function( dir) {
					if (_.isUndefined( board.isLinkedDirection[ pos][ dir])) {
						var p = design.navigate( board.player, pos, dir);		//	player doesn't really matter
						if (p === null) {
							board.isLinkedDirection[ pos][ dir] = false;
						} 
						else {		//	neighbour exists
							var isLinked = isNbrsLinked( design, board, pos, p);
							board.isLinkedDirection[ pos][ dir] = isLinked;
							if (_.isUndefined( board.isLinkedDirection[ p])) board.isLinkedDirection[ p] = [];
							board.isLinkedDirection[ p][ design.opposite( dir)] = isLinked;		//	a link goes both ways
						}
					}
				});
			});
		}
	}
	return board.isLinkedDirection;
}

//	returns true is dir is a proper Keil-link direction from pos
var isLinkedDirection = function( design, board, pos, dir) {
	return getLinkDirections( design, board)[ pos][ dir];
}
//	make available globally
Dagaz.Model.isLinkedDirection = isLinkedDirection;


var allHexDirections;
//	returns the hex directions, ordered around the clock
var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = [ design.getDirection( "n"), design.getDirection( "nw"), design.getDirection( "sw"), design.getDirection( "s"), design.getDirection( "se"), design.getDirection( "ne")];
	}
	return allHexDirections;
}

//	deepcopy board.parent.isLinkedDirection to board and only adjust the pairs of points affected by board.move
//	returns the new isLinkedDirection
var getLinkDirectionsFromParent = function( design, board) {
	if (_.isUndefined( board.isLinkedDirection)) {
		if (board.parent) {
			board.isLinkedDirection = [];
			var parentILD = getLinkDirectionsFromParent( design, board.parent);
			//	deepcopy
			_.each( _.keys( parentILD), function( pos) {
				board.isLinkedDirection[ pos] = parentILD[ pos].slice();
			});
			//	adjust pairs of points affected by board.move, which are the rozet around the move's target (inclusive)
			//	_and_ around each captured piece (inclusive)
			if (board.move.mode == 0) {		//	regular drop; otherwise, on a pass|button move, the linked directions don't change
				var changedPts = _.map( board.move.actions, function( action) {
									if (action[1] !== null) return action[1][0];		//	drop pos (shifting moves don't exist)
									else if (action[0] !== null) return action[0][0];		//	capture pos
								});
//				var target = board.move.actions[0][1][0];		//	previous, buggy version, which ignored captures
				_.each( changedPts, function( target) {
					if (target !== null) {		//	defensive
						var firstPnt;		//	undefined!
						var prevPnt = null;
						var pairs = [];
						_.each( getAllHexDirections( design), function( dir) {			//	dirs ordered clockwise
							var nb1 = design.navigate( board.player, target, dir);		//	player doesn't really matter
							if (nb1 !== null) {
								pairs.push( [ target, nb1]);
								if (prevPnt !== null) {
									pairs.push( [ prevPnt, nb1]);
								}
							}
							prevPnt = nb1;
							if (_.isUndefined( firstPnt)) firstPnt = nb1;
						});
						if (firstPnt !== null && prevPnt !== null) {
							pairs.push( [ prevPnt, firstPnt]);		//	close the circle 
						}
						_.each( pairs, function( pair) {
							var dir = design.findDirection( pair[ 0], pair[ 1]);
							if (dir != null) {		//	defensive
								var isLinked = isNbrsLinked( design, board, pair[ 0], pair[ 1]);
								board.isLinkedDirection[ pair[ 0]][ dir] = isLinked;
								board.isLinkedDirection[ pair[ 1]][ design.opposite( dir)] = isLinked;		//	a link goes both ways
							}
						});
					}
				});
			}
		}
		else {		//	no parent
			getLinkDirections( design, board);
		}
	}
	return board.isLinkedDirection;
}


/*	(local) getGroups4Player( design, board)
	returns the lists[ by grpIdx] of grouppositions on the board for groups belonging to given player
	
	hopefully this will speed up loading a game in progress
*/
var getGroups4Player = function( design, board, player) {
  var done = []; var groups = [];
//  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
	  if (piece.player != player) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
			if (isLinkedDirection( design, board, group[i], dir)) {
				var p = design.navigate(piece.player, group[i], dir);
				if ((p === null) || (_.indexOf(group, p) >= 0)) return;
				var x = board.getPiece(p);
				if ((x === null) || (x.player != piece.player)) return;
				group.push(p); done.push(p);
			}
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
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each(design.allDirections(), function(dir) {
					if (isLinkedDirection( design, board, group[i], dir)) {
						var p = design.navigate(piece.player, group[i], dir);
						if ((p === null) || (_.indexOf(group, p) >= 0)) return;
						var x = board.getPiece(p);
						if ((x === null) || (x.player != piece.player)) return;
						group.push(p); done.push(p);
					}
				});
			}
			groups[ piece.player].push(group);
		});
		board.allGroups = groups;
	}
	return board.allGroups;
}

//	make available globally
Dagaz.Model.getGroups = getGroups;


/*	(local) getDeadGroups( design, board, groups)
	input	design	ZrfDesign object
			boardZrfBoard object
			groups	lists[ by grpIdx] of grouppositions on the board
	returns lists[ by grpIdx] of grouppositions on the board, that belong to dead groups
*/
var getDeadGroups = function( design, board, groups) {
	var deadGroups = [];
	_.each( groups, function (posList) {
		if (_.isUndefined( posList) || posList === null || posList.length == 0) return;
		var pce = board.getPiece( posList[ 0]);
		if (pce === null) return;	//	defensive
		var plr = pce.player;
		if (!_.some( posList, function (pos) {
				//	find a free neighboring spot
				return _.some( design.allDirections(), function (dir) {
							if (isLinkedDirection( design, board, pos, dir)) {
								var nbPos = design.navigate( plr, pos, dir);
								if (nbPos === null) return false;
								return board.getPiece( nbPos) === null;
							}
							return false;
						});
			})) {
			deadGroups.push( posList);
		}
	});
	return deadGroups;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		  if (move.isDropMove()) {
				if (move.mode == 0)	{	//	not pass-type
					//	opponent's dead groups are captured
					var brd = board.apply( move);
					//	deepcopy board.isLinkedDirection to brd and only adjust the pairs of points affected by this move
					getLinkDirectionsFromParent( design, brd);
//					var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups( design, brd)[ design.nextPlayer( board.player)]);
					var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, design.nextPlayer( board.player)));
					_.each( deadGroups, function ( posList) {
						_.each( posList, function ( pos) {
							var piece = board.getPiece( pos);
							if (piece !== null) {	//	defensive
							  move.capturePiece( pos);
							}
						});
					});
					//	suicide or recreating the same board position (-> ko) is illegal
					brd = board.apply( move);
					//	deepcopy board.isLinkedDirection to brd and only adjust the pairs of points affected by this move
					getLinkDirectionsFromParent( design, brd);
//					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups( design, brd)[ board.player]);
					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, board.player));
					if (deadGroups.length > 0) move.failed = true;
				}
				else {					//	pass-type | button-type
				}
				
			  if (move.failed) {
				   if (_.isUndefined( board.ko)) board.ko = [];
				   var pos = move.actions[0][1][0];
				   if (_.indexOf( board.ko, pos) < 0) board.ko.push( pos);
			  }
		  }
	});

	CheckInvariants(board);
}


})();
