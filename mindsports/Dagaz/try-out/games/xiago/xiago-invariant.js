(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "xiago-invariant") {
     checkVersion(design, name, value);
  }
}

  
/*	Dagaz.Model.isPass( move, board)
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
	returns true if given move constitutes a pass == a drop on one of the player's own piece
*/
Dagaz.Model.isPass = function( move, board) {             //     catch 'pass' move
	if (_.isUndefined( move)) return false;
	if (move.isPass()) return true;	//	defensive, to catch absence of move.actions
	if (move.actions[0][0] === null) {		//	drop move ...
		if (_.isUndefined( board) || board === null) return false;
		var piece = board.getPiece( move.actions[0][1][0]);
		return (piece !== null && piece.player == board.player);	//	... on one of my own?
	}
	return false;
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
		_.each( getAllHexDirections( design, group[i]), function(dir) {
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
		_.each( getAllHexDirections( design, group[i]), function(dir) {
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
				return _.some( getAllHexDirections( design, pos), function (dir) {
						var nbPos = design.navigate( plr, pos, dir);
						if (nbPos === null) return false;
						return board.getPiece( nbPos) === null;
					});
			})) {
			//	no free neighboring spot;  this group is dead
			deadGroups.push( posList);
		}
	});
	return deadGroups;
}


var opponent = function( player) {
	return 3 - player;	//	only 2 real players: 1 <-> 2
}
Dagaz.Model.opponent = opponent;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	
	_.each( board.moves, function(move) {
		if (!Dagaz.Model.isPass( move, board))	{	//	to be sure
			var movingPce = move.actions[0][2][0];
			var target = move.actions[0][1][0];
			
			//	all dead groups are captured
			var brd = board.apply( move);
			//	first see if opponent has dead groups to be captured
			var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, opponent( board.player)));
			_.each( deadGroups, function ( posList) {
				_.each( posList, function ( pos) {
					var piece = board.getPiece( pos);
					if (piece !== null) {		//	defensive
						move.capturePiece( pos);
					}
				});
			});
			brd = board.apply( move);		//	move now includes possible capture of opponent's dead groups
			//	next see if my groups are dead: suicide is illegal
			deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, board.player));
			if (deadGroups.length > 0) {
				move.failed = true;
			}
		}
		else {			//	pass
		}
	});

	CheckInvariants(board);
}


})();
