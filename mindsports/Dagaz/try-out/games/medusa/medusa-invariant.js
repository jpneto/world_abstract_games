(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "medusa-invariant") {
     checkVersion(design, name, value);
  }
}

  
/*	Dagaz.Model.isPass( move, board)
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
	returns true if given move constitutes a pass == a move in-place or a drop on one of the player's own piece
*/
Dagaz.Model.isPass = function( move, board) {             //     catch 'pass' move
	if (_.isUndefined( move)) return false;
	if (move.isPass()) return true;	//	defensive, to catch absence of move.actions
	if (move.actions[0][0] === null) {		//	drop move ...
		if (_.isUndefined( board) || board === null) return false;
		var piece = board.getPiece( move.actions[0][1][0]);
		return (piece !== null && piece.player == board.player);	//	... on one of my own?
	}
	if (move.actions[0][1] === null) return false;
	return move.actions[0][0][0] == move.actions[0][1][0];	//	move in-place?
}


var allHexDirections;

//	returns the hex directions
var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = [ design.getDirection( "n"), design.getDirection( "nw"), design.getDirection( "sw"), design.getDirection( "s"), design.getDirection( "se"), design.getDirection( "ne")];
	}
	return allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;


var posDirections = [];
//	returns the (hex) directions that are valid for the given position
var getPosDirections = function( design, pos) {
	if (_.isUndefined( posDirections[ pos])) {
		posDirections[ pos] = _.filter( getAllHexDirections( design), function( dir) {
									return design.navigate( 1, pos, dir) !== null;
								});
	}		
	return posDirections[ pos];
}
//	make available globally
Dagaz.Model.getPosDirections = getPosDirections;


/*	(local) getGroups4Player( design, board, player)
	returns the lists[ by grpIdx] of grouppositions on the board for groups belonging to given player
	
	hopefully this will speed up loading a game in progress
*/
var getGroups4Player = function( design, board, player) {
  var done = []; var groups = [];
//  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each(Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
	  if (piece.player != player) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each( getPosDirections( design, group[i]), function(dir) {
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
		_.each( getPosDirections( design, group[i]), function(dir) {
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
			board	ZrfBoard object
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
				pce = board.getPiece( pos);				
				if (pce === null) return false;	//	defensive
				return _.some( getPosDirections( design, pos), function (dir) {
						var nbPos = design.navigate( plr, pos, dir);
						if (nbPos === null) return false;
						return board.getPiece( nbPos) === null;
					});
			})) {
			//	no free neighboring spot; does a rosette comes to the rescue?
			if (!_.some( posList, function (pos) {
					return isRosetteStart( design, board, pos);
				})) {
				//	no, this group is dead
				deadGroups.push( posList);
			}
		}
	});
	return deadGroups;
}

//	returns true if pos is the start of a rosette walk (we use the winwalk trick from hexade)
//		if returning false, the pos can still be part of a rosette, which is detected by choosing another starting position
var isRosetteStart = function( design, board, pos) {
	var isRos = false;
	var startPce = board.getPiece( pos);
	if (startPce !== null) {
		//	look for a rosette walk, 
		var n = design.getDirection( "n");
		var s = design.getDirection( "s");
		var nw = design.getDirection( "nw");
		var ne = design.getDirection( "ne");
		var sw = design.getDirection( "sw");
		var se = design.getDirection( "se");
		var walkPos = pos;
		var walkPce;
		//	try to complete the walk: every position holds a piece belonging to startPce.player
		var plr = startPce.player;
		isRos = _.every( [ ne, n, nw, sw, s], function( walkDir) {
						walkPos = design.navigate( plr, walkPos, walkDir);
						if (walkPos === null) return false;
						walkPce = board.getPiece( walkPos);
						return walkPce !== null && walkPce.player == plr;
				});
	}
	return isRos;
}

//	returns the position of the marker or null if not found
var findMarker = function(design, board) {
	var n = design.getDirection( "n");
	var markerPos = Dagaz.Model.stringToPos( "z1", design);		//	bottom of track
	while (markerPos !== null && board.getPiece( markerPos) === null) {
		markerPos = design.navigate( 1, markerPos, n);
	}
	return markerPos;
}
//	make available globally
Dagaz.Model.findMarker = findMarker;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	
	_.each( board.moves, function(move) {
		if (!Dagaz.Model.isPass( move, board))	{	//	to be sure
			var movingPce = move.actions[0][2][0];
			var target = move.actions[0][1][0];
//			var movPceBeams = getBeamDirections( design, movingPce.type);
// TODO:			if (move.mode == 1) {
			
				//	all dead groups are flipped
				var brd = board.apply( move);
				//	first see if opponent has dead groups to be flipped
				var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, design.nextPlayer( board.player)));
				var opponFlipped = false;
				_.each( deadGroups, function ( posList) {
					_.each( posList, function ( pos) {
						var piece = board.getPiece( pos);
						if (piece !== null) {		//	defensive
							move.movePiece( pos, pos, piece.flip());
							opponFlipped = true;
						}
					});
				});
				brd = board.apply( move);
				//	next see if my groups are dead: suicide
				deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, board.player));
				if (deadGroups.length > 0) {
					if (opponFlipped) {
						move.failed = true;		//	defensive: oscillation shouldn't occur
						return;
					}
					_.each( deadGroups, function ( posList) {
						_.each( posList, function ( pos) {
							var piece = board.getPiece( pos);
							if (piece !== null) {
								move.movePiece( pos, pos, piece.flip());
							}
							else {		//	must be the piece that's about to be moved here
								move.actions[0][2][0] = movingPce.flip();
							}
						});
					});
					//	make sure this doesn't leave oppon with dead groups: oscillation
					brd = board.apply( move);
					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, design.nextPlayer( board.player)));
					if (deadGroups.length > 0) {
						move.failed = true;		//	defensive: oscillation shouldn't occur
						return;
					}
				}
//			}
		}
		else {			//	pass
			if (move.mode == 0) {		//	place-type
				var markerPos = findMarker( design, board);
				var dir = design.getDirection( board.player == 1 ? "s" : "n");
				var newPos = design.navigate( board.player, markerPos, dir);
				if (newPos !== null) move.movePiece( markerPos, newPos, null);
			}
		}
	});

	CheckInvariants(board);
}


})();
