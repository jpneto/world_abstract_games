(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "scaffold-extension") {
     checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching the swap move (whose target is ignored, so its notation equals that of a drop-swap)
	return move.mode == 2 ? Dagaz.Model.posToString( move.actions[0][0][0]) : moveToSaveString( move, board, 0);
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


//	(local) getGroups( design, board)
//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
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
	  
		board.allGroups = groups;
	}
	return board.allGroups;
}

//	returns the list of _empty_ positions that are directly next to the given group (of positions)
var getFreeFringe = function( design, board, group) {
	var fringe = [];
	
	_.each( group, function( gp) {
		_.each( design.allDirections(), function (dir) {
			var nbPos = design.navigate( board.player, gp, dir);
			if (nbPos === null || board.getPiece( nbPos) !== null) return;
			if (!_.contains( fringe, nbPos)) fringe.push( nbPos);
		});
	});
	
	return fringe;
}

//	returns the list of gaps (an empty point that is orthogonally adjacent to two groups of given player)
var getPlrGaps = function( design, board, player) {
	if (_.isUndefined( board.allGaps)) {
		board.allGaps = [];
	}
	if (_.isUndefined( board.allGaps[ player])) {
		var plrGrps = getGroups( design, board)[ player];
		var plrFringes = _.map( plrGrps, function( group) {
								return getFreeFringe( design, board, group);
							});
		var plrGaps = []; 		//	will hold all gaps between any two groups of given player
		for (var iGrp = 0 ; iGrp < plrGrps.length - 1 ; iGrp++) {				//	group and fringe indexes are in synch
			for (var iFrg = iGrp + 1 ; iFrg < plrFringes.length ; iFrg++) {
				plrGaps = plrGaps.concat( _.intersection( plrFringes[ iGrp], plrFringes[ iFrg]));
			}
		}
		board.allGaps[ player] = _.uniq( plrGaps);
	}
	return board.allGaps[ player];
}

var collectKo = function( board, pos) {
	if (_.isUndefined( board.ko)) board.ko = [];
	board.ko.push( pos);
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	var curGaps = getPlrGaps( design, board, board.player);

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
				
			case 0:		//	regular-type
				if (curGaps.length > 0) {
					move.failed = true;
					break;
				}
				var nextGaps = getPlrGaps( design, board.apply( move), board.player);
				if (nextGaps.length > 0) {
					//	stay on move for connect-type
					move.goTo( board.player + 1);			//	Black -> 2, White -> 3
				}
				break;
				
			case 1:		//	connect-type
				if (!_.contains( curGaps, move.actions[0][1][0])) {		//	hence curGaps.length == 0 => fail
					move.failed = true;
					break;
				}
				collectKo( board, move.actions[0][1][0]);		//	use ko for valid drops!
				var nextGaps = getPlrGaps( design, board.apply( move), board.player);
				if (nextGaps.length > 0) {
					//	stay on move for connect-type
					move.goTo( board.player + 1);			//	Black -> 2, White -> 3
				}
				break;
		
			case 2:		//	swap-type (now a move instead of a drop)
				//	find equivalent position: swap X <-> Y and flip the piece
				Dagaz.Model.WIDTH = Math.sqrt( design.positions.length);		//	square board
				var pos = move.actions[0][0][0];
				move.actions[0][1][0] = Dagaz.Model.getY( pos) + Dagaz.Model.getX( pos) * Dagaz.Model.WIDTH;		//	X <-> Y !
				move.actions[0][2][0] = move.actions[0][2][0].flip();
				break;
		}
		
	});

	CheckInvariants( board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var winner = _.find( design.allPlayers(), function( plr) { 
					var startZone = design.zonePositions( design.getZone( "start-zone"), plr);
					var stopZone = design.zonePositions( design.getZone( "stop-zone"), plr);
					return _.some( getGroups( design, board)[ plr], function( group){
								return _.intersection( group, startZone).length > 0 && _.intersection( group, stopZone).length > 0;
							});
				});

	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}

	return checkGoals(design, board, player);
}

})();
