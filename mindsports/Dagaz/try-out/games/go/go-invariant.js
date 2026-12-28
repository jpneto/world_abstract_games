(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "go-invariant") {
     checkVersion(design, name, value);
  }
}


/*	(local) getGroups4Player( design, board)
	returns the lists[ by grpIdx] of grouppositions on the board for groups belonging to given player
	
	hopefully this will speed up loading a game in progress
*/
var getGroups4Player = function( design, board, player) {
  var done = []; var groups = [];
//  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each(design.allPositions(), function(pos) {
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
  
  _.each(design.allPositions(), function(pos) {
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
						var nbPos = design.navigate( plr, pos, dir);
						if (nbPos === null) return false;
						return board.getPiece( nbPos) === null;
					});
			})) {
			deadGroups.push( posList);
		}
	});
	return deadGroups;
}

/*
//	returns true if the two pieces are to be considered equal
var isEqualPiece = function( p1, p2) {
	return p1 === p2
		|| (p1 !== null && p2 !== null && p1.player == p2.player)
									//	 && p1.type == p2.type is superfluous since there's only 1 type.
		;
}
*/
/*	isKo( design, board)
	returns true if the given board has occured before with the same player to move
	
disabled, because using the standard ko.js now
	
var isKo = function( design, board) {
	var ko = false;

	if (board.move) {
		for (var prevBoard = board.parent ; prevBoard ; prevBoard = prevBoard.parent) {
			if (prevBoard.player != board.player) continue;
			//	now see if the boards are exactly the same: look for a position with different occupation
			ko = _.isUndefined( _.find( design.allPositions(), function( pos) {
					return !isEqualPiece( board.getPiece( pos), prevBoard.getPiece( pos));	//	considering no two piece objects can have the same attribute values for everything
				}));
			if (ko) break;	//	found ko, so done
		}
	}
	return ko;
}
*/



var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		  if (move.isDropMove()) {
				if (move.mode != 1)	{	//	not pass-type
					//	opponent's dead groups are captured
					var brd = board.apply( move);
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
					//	suicide or recreating the same board position is illegal
					brd = board.apply( move);
//					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups( design, brd)[ board.player]);
					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, board.player));
//					if (deadGroups.length > 0 || isKo( design, brd)) move.failed = true;
					if (deadGroups.length > 0) move.failed = true;
				}
				else {					//	pass-type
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
