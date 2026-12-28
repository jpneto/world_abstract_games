(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "lox-invariant") {
     checkVersion(design, name, value);
  }
}


Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching the swap move (whose target is ignored, so its notation equals that of a drop-swap)
	return move.mode == 2 ? Dagaz.Model.posToString( move.actions[0][0][0]) : moveToSaveString( move, board, 0);
}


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

//	returns list[by player] of occupied positions count
var countStones = function( design, board) {
	if (_.isUndefined( board.stoneCount)) {
		board.stoneCount = [];
		var stones = getStoneCells( design, board);
		_.each( design.allPlayers(), function( plr) {
			board.stoneCount[ plr] = stones[ plr].length;
		});
	}
	return board.stoneCount;
}

//	returns list[by player] of the number of controlled empty positions
var countControlledVacancies = function( design, board) {
	if (_.isUndefined( board.controlledVacanciesCount)) {
		board.controlledVacanciesCount = [];
		var ctrlVacs = getControlledVacancies( design, board);
		_.each( design.allPlayers(), function( plr) {
			board.controlledVacanciesCount[ plr] = ctrlVacs[ plr].length;
		});
				
	}
	return board.controlledVacanciesCount;
}

//	returns the player that controls the given pos
//	or null if no player controls it
var getControllingPlayer = function( design, board, pos) {
	if (_.isUndefined( board.allPosControllers)) board.allPosControllers = [];
	if (_.isUndefined( board.allPosControllers[ pos])) {
		var cntrPlr = _.find( design.allPlayers(), function( plr) {
							return countFriendsInSight( design, board, pos, plr) > (countAdjacentCells( design, board, pos) / 2);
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


//	returns the number of adjacent board cells of given pos
//	or undefined if pos isn't a board position
var allAdjacentCellCount;
var countAdjacentCells = function( design, board, pos) {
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


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	
	var knight = design.getPieceType("Knight");

	_.each( board.moves, function( move) {
		
		switch (move.mode) {
				
			case 0:		//	normal-type
				//	position must not be controlled by opponent
				if (getControllingPlayer( design, board, move.actions[ 0][ 1][ 0]) == opponent( board.player)) {
					move.failed = true;
					break;
				}
				break;
		
			case 1:		//	flip-type
				//	position must be controlled by me
				if (getControllingPlayer( design, board, move.actions[ 0][ 1][ 0]) != board.player) {
					move.failed = true;
					break;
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
  var r = null;
  var group = [];
  //	newly made connection is valid only after the opponent's next move
  //	i.o.w. when player about to move finds a connection before moving
  var plr2check = board.player;
  _.each( design.zonePositions( design.getZone( "start-zone"), plr2check), function(pos) {
	  var piece = board.getPiece(pos);
	  if ((piece !== null) && (piece.player == plr2check)) {
		  group.push(pos);
	  }
  });
  var stopZone = design.getZone( "stop-zone");
  for (var i = 0; i < group.length; i++) {
	  if (_.some( design.allDirections(), function( dir) {
			   var pos = design.navigate( plr2check, group[i], dir);
			   if ((pos !== null) && (_.indexOf( group, pos) < 0)) {
				   var piece = board.getPiece(pos);
				   if ((piece !== null) && (piece.player == plr2check)) {
						group.push( pos);
						if (design.inZone( stopZone, plr2check, pos)) {
							return true;
						}
				   }
			   }
			   return false;
		  })) {
		  r = (plr2check == player ? 1 : -1);
		  break;
	  }
  }
  
  return (r !== null) ? r : checkGoals(design, board, player);
}


//	override to mark controlled (unowned) cells of both players
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawControlledMarkers( view, ctx);
	showMarks( view, ctx);
}

var drawControlledMarkers = function( view, ctx) {
	if (showControlledOff) return;
	var design = view.controller.design;
	var board = view.controller.getBoard();
	var controlled = getControlledUnowned( design, board);		//	mark controlled opponent stones too
	_.each( design.allPlayers(), function( plr) { 		//	soften the display with some transparency
		Dagaz.View.getViewExt( view).drawMarkers( ctx, design.playerNames[ plr] + " Controlled", _.flatten( controlled[ plr]), 0.9);
	});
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
	else {		//	never show Controlled marks when toggler is absent
		showControlledOff = true;
	}
}

Dagaz.Controller.checkShowControlled();

})();
