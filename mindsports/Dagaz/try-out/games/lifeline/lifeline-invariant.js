(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "lifeline-invariant") {
     checkVersion(design, name, value);
  }
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, only important for the swap
	return moveToSaveString( move, board, 0);
}


//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
		_.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null || piece.type != 0) return;		//	only Stones make a group
			if (_.indexOf( done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0 ; i < group.length ; i++) {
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
	  
		board.allGroups = groups;
	}
	return board.allGroups;
}

//	returns the list of dead groups of given player
var getDeadGroups = function( design, board, player) {
	return _.filter( getGroups( design, board)[ player], function( group) {
				var surround = [];			//	will hold the empty area(s) around the group
				_.each( group, function( pos) {		//	initialise with the group's empty neighbours
					_.each( design.allDirections(), function( dir) {
						var p = design.navigate( player, pos, dir);
						if (p === null || _.contains( surround, p) || board.getPiece( p) !== null) return;
						surround.push( p);
					});
				});
				var pathFound = false;
				for (var i = 0 ; i < surround.length && !pathFound ; i++) {		//	propagate
					_.find( design.allDirections(), function( dir) {
						var p = design.navigate( player, surround[i], dir);
						if ((p === null) || _.contains( surround, p)) return;
						var x = board.getPiece( p);
						if (x !== null) {
							if (x.player == player && !_.contains( group, p)) pathFound = true;
							return pathFound;
						}
						surround.push( p);
					});
				}
				return !pathFound;				//	no path to another group? => dead
			});
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.actions.length > 1) {		//	played move did capture or flipped an extra stone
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
				
			case 0:		//	normal-type
				//	after drop ...
				//	remove dead enemy groups, then ...
				//	remove dead friendly groups
				_.each( [ opponent( board.player), board.player], function( plr) {
					_.each( getDeadGroups( design, board.apply( move), plr), function( deadGrp) {
						_.each( deadGrp, function( deadPos) {
							move.capturePiece( deadPos);
						});
					});				
				});

				//	positional ko was activated to enforce "The board positions at the start and at the end of your turn must be different."
				//	However, positional ko prevents any position in the FULL history to re-occur, which may have more impact than the rule says. 
				//	Is that a problem? Can previous positions be recreated - are cycles possible?
				//	Well, Michael Amundsen has stated (see https://boardgamegeek.com/thread/2815490/new-game-lifeline/page/5)
				//		"It is the capture rule together with the rule that a move must change the board state that makes the game finite. 
				//		The no-pass rule and the stalemate goal makes it decisive."
				//	Since 'finite' implies 'no cycles possible', positional ko does not prevent anything unintended. Or so it seemed ...
				//
				//	Well, there seems to be one exception: when a move clears the board completely. 
				//	(Not truly a cycle, since the rules are different between the two empty board states, but ...)
				//	Positional ko forbids it, and the rule allows it. The outcome is opposite too, when there are no other moves available.
				//	That's no good, so an option "immediate" was added to ko-mod and used here (instead of "position") 
				//	- it implements the rule exactly. Provided a turn equals one move (no goTo()'s!), which is the case in Lifeline.
				break;
		
			case 1:		//	setup-type
				if (board.player == 1 && _.keys( board.pieces).length == 3) {		//	Black set up 2nd stone after a swap
					move.goTo( 5);		//	White normal
				}
				break;
		
			case 2:		//	swap-type
				//	flip all (other) stones
				_.each( _.keys( board.pieces), function( pos) {
					if (pos != move.actions[0][1][0]) {		//	target is already taken care of
						move.movePiece( +pos, +pos, board.pieces[ pos].flip());		//	dropPiece() interferes with the key move drop
					}
				});
				move.goTo( 0);		//	opponent setups again regularly
				break;
		}
		
	});
	
	CheckInvariants( board);
}


//	The last player to make a placement wins.
//var checkGoals = Dagaz.Model.checkGoals;
//
//Dagaz.Model.checkGoals = function( design, board, player) {
//		
//	return checkGoals( design, board, player);		//	stalemate goal is handled by Dagaz
//}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	
	var toMoveText = "to place";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 1:			//	setup-type
//				toMoveText = "to setup";		//	the rules don't mention a setup phase anymore (but it's still there, as the first turn/ply)
				if (_.some( board.moves, function( move) {
						return move.mode == 2;
					})) {
					toMoveText += "/swap";
				}
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
}


})();

