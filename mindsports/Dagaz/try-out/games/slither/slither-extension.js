(function() {

Dagaz.Model.WIDTH  = 16;


var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "slither-extension") {
     checkVersion(design, name, value);
  }
}


var allOrthoDirections;

Dagaz.Model.allOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "w", "e", "s", "n"], function( dirName) {
				return design.getDirection( dirName);
			});
	}
	return allOrthoDirections;
}


var allDiagDirections;

Dagaz.Model.allDiagDirections = function( design) {
	if (_.isUndefined( allDiagDirections)) {
		allDiagDirections = _.map( [ "nw", "ne", "sw", "se"], function( dirName) {
				return design.getDirection( dirName);
			});
	}
	return allDiagDirections;
}

/*
//	(local) getGroups( design, board)
//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board, connectionDirs) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  if (_.isUndefined( connectionDirs)) connectionDirs = Dagaz.Model.allOrthoDirections( design);
  
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each( connectionDirs, function(dir) {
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

var getOrthoDirsGroups = function( design, board) {
	if (_.isUndefined( board.orthoDirsGroups)) {
		board.orthoDirsGroups = getGroups( design, board, Dagaz.Model.allOrthoDirections( design));
	}
	return board.orthoDirsGroups;
}

var getAllDirsGroups = function( design, board) {
	if (_.isUndefined( board.allDirsGroups)) {
		board.allDirsGroups = getGroups( design, board, design.allDirections());
	}
	return board.allDirsGroups;
}
*/

var adjacentDirections = [];
//	returns the (two) directions that are adjacent to the given dir, e.g. nw -> [n, w]
var getAdjacentDirections = function( design, board, dir) {
	if (_.isUndefined( adjacentDirections[ dir])) {
		var dirName = design.dirs[ dir];
		if (dirName.length == 2) {		//	diagonal
			adjacentDirections[ dir] = [ design.getDirection( dirName.charAt( 0)), design.getDirection( dirName.charAt( 1))]
		}
		else {		//	orthogonal
			adjacentDirections[ dir] = [];
			_.each( Dagaz.Model.allDiagDirections( design), function( diagDir) {
				if (design.dirs[ diagDir].indexOf( dirName) >= 0) {
					adjacentDirections[ dir].push( diagDir);
				}
			});
		}
	}
	return adjacentDirections[ dir];
}

//	returns true if given pos and dir constitue a bare connection
var isBareConnection = function( design, board, pos, dir) {
	var isBD = false;
	var piece = board.getPiece( pos);
	if (piece !== null) {
		pos2 = design.navigate( piece.player, pos, dir);
		if (pos2 !== null) {
			var piece2 = board.getPiece( pos2);
			if (piece2 !== null && piece2.player == piece.player) {
				isBD = _.every( getAdjacentDirections( design, board, dir), function( adjDir) {
							var adjPos = design.navigate( piece.player, pos, adjDir);
							if (adjPos === null) return true;
							var adjPce = board.getPiece( adjPos);
							if (adjPce === null || adjPce.player != piece.player) return true;
							return false;
						});
			}
		}
	}
	
	return isBD;
}

//	returns true if given board contains some bare diagonal connection for any player
var hasBareDiagonalConnection = function( design, board) {
	return _.some( design.allPositions(), function( pos) {
					return _.some( [ "nw", "ne"], function( dirName) {		//	opposite directions will be caught by other position
								return isBareConnection( design, board, pos, design.getDirection( dirName));
							});
				});
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
	var design = Dagaz.Model.design;

	_.each( board.moves, function( move) {
		if (move.isDropMove()) {
			var newBrd = board.apply( move);
			//	no bare diagonal connection may remain
			if (hasBareDiagonalConnection( design, newBrd)) {
				move.failed = true;
				return;
			}
		}
		else {	//	shift move
			//	only allowed as first move in a turn
			if (board.parent && board.parent.player == board.player) {		//	previous move was by same player
				move.failed = true;
				return;
			}
			move.goTo( board.player + 1);		//	same player continues after shift
			
			//	now see if this move leaves a board that can satisfy the "no bare diagonal connection" after the next drop
			var newBrd = board.apply( move);
			if (hasBareDiagonalConnection( design, newBrd)) {		//	pre-test
				//	we'll allow it only if there's a next move in the turn that makes it legal again
				newBrd.generate( design);	//	this will call CheckInvariants() again! Which is essential, but in theory danger of infinite loop!
				if (!_.some( newBrd.moves, function( move) { return !move.failed; })) {		//	no valid move available
					move.failed = true;
					return;
				}
			}
		}
	});

	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var winner = _.find( design.allPlayers(), function( plr) { 
					var group = [];
					_.each( design.zonePositions( design.getZone( "start-zone"), plr), function(pos) {
						var piece = board.getPiece(pos);
						if ((piece !== null) && (piece.player == plr)) {
							group.push(pos);
						}
					});
					var stopZone = design.getZone( "stop-zone");
					for (var i = 0; i < group.length; i++) {
						if (_.some( design.allDirections(), function(dir) {
								var pos = design.navigate(plr, group[i], dir);
								if ((pos !== null) && (_.indexOf(group, pos) < 0)) {
									var piece = board.getPiece(pos);
									if ((piece !== null) && (piece.player == plr)) {
										group.push(pos);
										if (design.inZone( stopZone, plr, pos)) {
											return true;
										}
									}
								}
								return false;
							})
						) {
							return true;
						}
					}
					return false;
				});

	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}

	return checkGoals(design, board, player);
}

})();
