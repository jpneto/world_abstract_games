(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "greylox-invariant") {
     checkVersion(design, name, value);
  }
}

//	(local) getGroups( design, board)
//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each( design.allDirections(), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
      groups[ piece.player].push( group);
  });
  return groups;
}

//	consider controlled vacancies as if occupied by controlling player
var getFinalGroups = function( design, board) {
	var controlledVacancies = getControlledVacancies( design, board);
	board = board.copy();	//	make working copy
	//	put a stone on every controlled vacant position
	_.each( design.allPlayers(), function( plr) { 
	 	_.each( controlledVacancies[ plr], function( vacPos) {
			board.setPiece( vacPos, Dagaz.Model.createPiece( 0, plr)); 
	 	});
	});
	return getGroups( design, board);
}

//	make available globally
Dagaz.Model.getGroups = getGroups;


//	returns list[by player] of occupied positions
var getStoneCells = function( design, board) {
	if (_.isUndefined( board.stonePositions)) {
		var poss = [];
		_.each( design.allPlayers(), function( plr) {
			poss[ plr] = [];
		});
		_.each( _.keys( board.pieces), function( pos) {
			poss[ board.pieces[ pos].player].push( +pos);
		});
		board.stonePositions = poss;
	}
	return board.stonePositions;
}

//	returns the player that controls the given pos
//	or null if no player controls it
var getControllingPlayer = function( design, board, pos) {
	if (_.isUndefined( board.allPosControllers)) board.allPosControllers = [];
	if (_.isUndefined( board.allPosControllers[ pos])) {
		var cntrPlr = _.find( design.allPlayers(), function( plr) {
							return countFriendsInSight( design, board, pos, plr) > (countAdjacentCells( design, pos) / 2);
						});
		board.allPosControllers[ pos] = _.isUndefined( cntrPlr) ? null : cntrPlr;
	}
	return board.allPosControllers[ pos];
}

//	returns the list[by player] of any cells that are controlled by player
var getControlledCells = function( design, board) {
	if (_.isUndefined( board.allControlledCells)) {
		ctrlCells = [];
		_.each( design.allPlayers(), function( plr) { ctrlCells[ plr] = []; });
		
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var cntrPlr = getControllingPlayer( design, board, +pos);
			if (cntrPlr) ctrlCells[ cntrPlr].push( +pos);
		});

		board.allControlledCells = ctrlCells;
	} 
	return board.allControlledCells;
}

//	returns the list[by player] of any cells that are controlled, but not occupied, by player
var getControlledUnowned = function( design, board) {
	if (_.isUndefined( board.allControlledUnowned)) {
		board.allControlledUnowned = [];
		var ownedCells = getStoneCells( design, board);
		var controlledCells = getControlledCells( design, board);
		_.each( design.allPlayers(), function( plr) { 
			board.allControlledUnowned[ plr] = _.difference( controlledCells[ plr], ownedCells[ plr]); 
		});
	} 
	return board.allControlledUnowned;
}

//	returns the list[by player] of vacant cells that are controlled by player
var getControlledVacancies = function( design, board) {
	if (_.isUndefined( board.allControlledVacancies)) {
		board.allControlledVacancies = [];
		var stonedCells = _.flatten( getStoneCells( design, board));
		var controlledCells = getControlledCells( design, board);
		_.each( design.allPlayers(), function( plr) { 
			board.allControlledVacancies[ plr] = _.difference( controlledCells[ plr], stonedCells); 
		});
	} 
	return board.allControlledVacancies;
}

//	returns the number of pieces of optional player (default board.player) that can be 'seen' from pos
var countFriendsInSight = function( design, board, pos, player) {
	if (_.isUndefined( player)) player = board.player;
	
	if (_.isUndefined( board.friendsInSight)) {
		board.friendsInSight = [];
	}
	if (_.isUndefined( board.friendsInSight[ pos])) {
		board.friendsInSight[ pos] = [];
		_.each( design.allPlayers(), function( plr) {
			board.friendsInSight[ pos][ plr] = 0;
		});
		
		_.each( design.allDirections(), function( dir) {
			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
				var npce = board.getPiece( npos);
				if (npce !== null) {
					board.friendsInSight[ pos][ npce.player]++;
					break;
				}
			}
		});
	}
	return board.friendsInSight[ pos][ player];
}

//	returns list[by player] of the number of befriended empty positions
var countFriendlyVacancies = function( design, board) {
	if (_.isUndefined( board.friendlyVacanciesCount)) {
		board.friendlyVacanciesCount = [];
		var ctrlVacs = getFriendlyVacancies( design, board);
		_.each( design.allPlayers(), function( plr) {
			board.friendlyVacanciesCount[ plr] = ctrlVacs[ plr].length;
		});
				
	}
	return board.friendlyVacanciesCount;
}

//	returns the list[by player] of empty positions that see exactly only that player
var getFriendlyVacancies = function( design, board) {
	if (_.isUndefined( board.friendlyVacancies)) {
		board.friendlyVacancies = [];
		_.each( design.allPlayers(), function( plr) {
											//	look for an empty cell that sees only stones of plr
			board.friendlyVacancies[ plr] =	_.filter( Dagaz.Model.getAllBoardPositions( design), function( pos) {
												return board.getPiece( pos) === null 
													&& countFriendsInSight( design, board, pos, plr) != 0
													&& countFriendsInSight( design, board, pos, opponent( plr)) == 0;
											});
		});
	}
	return board.friendlyVacancies;
}


//	returns the number of adjacent board cells of given pos
//	or undefined if pos isn't a board position
var allAdjacentCellCount;
var countAdjacentCells = function( design, pos) {
	if (_.isUndefined( allAdjacentCellCount)) {
		allAdjacentCellCount = [];
		_.each( Dagaz.Model.getAllBoardPositions( design), function( bp) {
			allAdjacentCellCount[ bp] = _.filter( design.positions[ bp], function( dirOffset) { return dirOffset != 0;}).length;
		});
	}

	return allAdjacentCellCount[ pos];
}

var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
		board.scores = Dagaz.Model.getCascadingScores( design, board);
	}
	
	return board.scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];
	
	var toMoveText = "to place";
	var tipText = "";
	if (app.board.moves && app.board.moves.length > 0) {
		switch (app.board.moves[0].mode) {
			case 0:
				toMoveText += " bound";
				break;				
			case 1:
				toMoveText += " free";
				break;
			case 2:		//	place
			case 3:		//	flip
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}

}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
				
			case 2:		//	place-type
				//	position must not be controlled by opponent
				if (getControllingPlayer( design, board, move.actions[ 0][ 1][ 0]) == opponent( board.player)) {
					move.failed = true;
					break;
				}
				break;
		
			case 3:		//	flip-type
				//	position must be controlled by me
				if (getControllingPlayer( design, board, move.actions[ 0][ 1][ 0]) != board.player) {
					move.failed = true;
					break;
				}
				break;
		}
		
	});
	
	CheckInvariants( board);
}


//	The game ends when board is full (for now: when no move available - may need revision!?!).
var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {

	board.generate(design);
	if (board.moves.length == 0) {	//	no move for board.player
		Dagaz.Model.getGroups = getFinalGroups;		//	make sure to calculate final score
		var scores = getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	else {
		Dagaz.Model.getGroups = getGroups;		//	defensive
	}
		
	return checkGoals( design, board, player);
}


//	override to mark controlled (vacant) cells of both players
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawControlledMarkers( view, ctx);
	showMarks( view, ctx);
}

var drawControlledMarkers = function( view, ctx) {
	if (showControlledOff) return;
	var design = view.controller.design;
	var board = view.controller.getBoard();
	if (!board.moves || board.moves.length == 0 || board.moves[0].mode > 1) {	//	only show after opening phase
		var controlled = getControlledUnowned( design, board);		//	mark controlled opponent stones too
		_.each( design.allPlayers(), function( plr) { 		//	soften the display with some transparency
			Dagaz.View.getViewExt( view).drawMarkers( ctx, design.playerNames[ plr] + " Controlled", _.flatten( controlled[ plr]), 0.8);
		});
	}
}


var showControlledOff = true;		//	default: no controlled marker
var showControlledText = "Controlled";

//	toggler, assumed to be called (only) by "showControlled" element
Dagaz.Controller.showControlled = function() {
    if (showControlledOff) {
		showControlled.innerHTML = "no " + showControlledText;
        showControlledOff = false;
        localStorage.setItem('dagaz.showControlled', 'on');
    } else {
        showControlled.innerHTML = showControlledText;
        showControlledOff = true;
        localStorage.setItem('dagaz.showControlled', 'off');
    }
}

Dagaz.Controller.checkShowControlled = function() {
	if (document.getElementById( "showControlled") != null) {
		var result = localStorage.getItem('dagaz.showControlled');
		if (result == 'on') {
			showControlled.innerHTML = "no " + showControlledText;
			showControlledOff = false;
		} else {		//	default Off
			showControlled.innerHTML = showControlledText;
			showControlledOff = true;
		}
	}
	else {		//	Greylox: always show Controlled marks when toggler is absent
		showControlledOff = false;
	}
}

Dagaz.Controller.checkShowControlled();


})();

