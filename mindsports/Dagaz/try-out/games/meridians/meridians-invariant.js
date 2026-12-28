(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "meridians-invariant") {
     checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
       return moveToSaveString( move, board, 0);		//	limit to first action
}


//	returns the list[by idx] of piece positions of optional player (default board.player) that can be 'seen' from pos
var getFriendsInSight = function( design, board, pos, player) {
	if (_.isUndefined( player)) player = board.player;
	
	if (_.isUndefined( board.friendsInSight)) {
		board.friendsInSight = [];
	}
	if (_.isUndefined( board.friendsInSight[ pos])) {
		board.friendsInSight[ pos] = [];
		_.each( design.allPlayers(), function( plr) {
			board.friendsInSight[ pos][ plr] = [];
		});
		
		_.each( design.allDirections(), function( dir) {
			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
				var npce = board.getPiece( npos);
				if (npce !== null) {
					board.friendsInSight[ pos][ npce.player].push( npos);
					break;
				}
			}
		});
	}
	return board.friendsInSight[ pos][ player];
}

//	returns true if pos holds a piece that (is part of a pair that) has a path
var hasPath = function( design, board, pos) {
	if (_.isUndefined( board.allPathFlags)) {
		board.allPathFlags = [];
	}
	if (_.isUndefined( board.allPathFlags[ pos])) {
		board.allPathFlags[ pos] = false;
		var pce = board.getPiece( pos);
		if (pce !== null) {
			var allGroups = getGroups( design, board);
			var posGrp = _.find( allGroups[ pce.player], function( grp) { 
							return _.contains( grp, pos); 
						});
			_.each( getFriendsInSight( design, board, pos, pce.player), function( fpos) {		//	friend in sight
				if (!_.contains( posGrp, fpos)) {				//	not belonging to same group (so implied: not immediate neighbours)
					//	then the pair pos & fpos have a path
					board.allPathFlags[ pos] = true;
					board.allPathFlags[ fpos] = true;
				}
			});
		}
	}
	
	return board.allPathFlags[ pos];
}

//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function( plr) { groups[plr] = []; });
  
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece( pos);
			if (piece === null) return;
			if (_.indexOf( done, pos) >= 0) return;
			var group = [ pos];
			for (var i = 0; i < group.length; i++) {
				_.each( design.allDirections(), function( dir) {
					var p = design.navigate( piece.player, group[ i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece( p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push( p); done.push( p);
				});
			}
			groups[ piece.player].push( group);
		});
	  
		board.allGroups = groups;
	}
	return board.allGroups;
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.actions.length > 1) {		//	played move has additional capturing
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off when a dropped stone is captured immediately, so use this ugly brute force method to clear up.)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
				
			case 0:		//	regular-type
				var target = move.actions[0][1][0];
				var friendsInSight = getFriendsInSight( design, board, target);
				if (friendsInSight.length == 0) {										//	no friend in sight
					move.failed = true;
					break;
				}
				//	now remove all of my dead groups, after playing the move
				//	proper rules: don't remove anything if opponent is already gone == the opponent must lose before removal
				var oppon = opponent( board.player);
				if (_.some( _.keys( board.pieces), function( bp) { return board.pieces[ bp].player == oppon; })) {	//	opponent present
					var brd = board.apply( move);
					var myGroups = getGroups( design, brd)[ board.player];
					_.each( myGroups, function( myGrp) {
						if (!_.some( myGrp, function( gpos) { return hasPath( design, brd, gpos); })) {
							_.each( myGrp, function( gp) { 
								move.capturePiece( gp);				//	auto-complete doesn't work
							});
						}
					});
				}
				break;
		
			case 1:		//	setup-1-type
				break;
		
			case 2:		//	setup-2-type
				if (!hasPath( design, board.apply( move), move.actions[0][1][0])) {
					move.failed = true;
				}
				break;
		}
		
	});
	
	CheckInvariants( board);
}


//	The game ends when, 
//	after the second turn, the player with no stones of their color on the board at the beginning of their turn loses.
//	which means the standard no-moves ending will suffice (no friend in sight => no regular move)

})();

