(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "stigmergy-invariant") {
     checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly

//	override to exclude button-zone from allBoardPositions
//	holds all valid positions (on the hexhex board), assuming it's the same for all players
var getAllBoardPositions = Dagaz.Model.getAllBoardPositions;
//var allBoardPositions;

Dagaz.Model.getAllBoardPositions = function( design) {
	if (_.isUndefined( design.allBoardPositions)) {
		var iButtonZone = design.getZone( "button-zone");
		design.allBoardPositions = getAllBoardPositions( design);
		if (iButtonZone !== null) {
			design.allBoardPositions = _.difference( design.allBoardPositions, Array.from( design.zonePositions( iButtonZone, 1)));
		}
	}
	return design.allBoardPositions;
}


//	returns true if given move is a pass
Dagaz.Model.isPass = function( move, board) {
	if (_.isUndefined( move)) return false;
	return move.isPass() || move.mode == 2;
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {             //     catch pass move
       return Dagaz.Model.isPass( move, board) ? "" : moveToSaveString( move, board);
}



var getKomi = function() {
	var komi = 4;	//	default
	if (document.getElementById( "KomiSelect") != null) {
		komi = parseInt( KomiSelect.value);
	} 
	return komi;
}

//	returns list[by player] of button value (0.5 for the first player to pass)
var getButtonVals = function( design, board) {
	if (_.isUndefined( board.buttonValues)) {
		var butvals = [];
		_.each( design.allPlayers(), function( plr) { butvals[ plr] = 0; });
		var butPce = board.getPiece( Dagaz.Model.stringToPos( "btn", design));
		if (butPce !== null) {
			butvals[ butPce.player] = 0.5;
		}
	
		board.buttonValues = butvals;
	}
	return board.buttonValues;
}


//	returns list[by player] of occupied positions (except the button)
var getStoneCells = function( design, board) {
	if (_.isUndefined( board.stonePositions)) {
		var poss = [];
		btnPos = Dagaz.Model.stringToPos( "btn", design);
		_.each( design.allPlayers(), function( plr) {
			poss[ plr] = [];
		});
		_.each( _.keys( board.pieces), function( pos) {
			if (pos != btnPos)	poss[ board.pieces[ pos].player].push( +pos);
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


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	var scores = [];
	var stoneCnt = countStones( design, board);
	var controlledCnt = countControlledVacancies( design, board);
//	var befriendedCnt = countFriendlyVacancies( design, board);
	
	var butVals = getButtonVals( design, board);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = stoneCnt[ plr] + controlledCnt[ plr] + butVals[ plr];		//	initial & final spec
//		scores[ plr] = stoneCnt[ plr] + befriendedCnt[ plr] + butVals[ plr];		//	revised
	});
	scores[ 2] += getKomi();
	
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);

	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 1];
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 2];
	
	if ((getKomi() % 2) == 0) {		//	even komi
		Dagaz.View.setAltBoard( 0);
	}
	else {
		Dagaz.View.setAltBoard( 1);
		disableEvenKomiOptions( app.board.getPiece( Dagaz.Model.stringToPos( "btn", app.design)) !== null);
	}
}

//	disables or enables the even komi options when given bool is true resp. false
var disableEvenKomiOptions = function( bool) {
	if (document.getElementById( "KomiSelect") !== null) {
		_.each( KomiSelect.options, function( opt) {
			if ((+opt.value % 2) == 0) opt.disabled = bool;
		});
	} 
}

//	this will disable the Pass-option too
//	returns true if passing is not allowed in the given board state
Dagaz.Model.isPassForbidden = function( design, board) {
	if (_.isUndefined( board.passForbidden)) {
		//	pass only allowed when (there are no empty cells or) every empty cell is controlled by some player
							//	look for empty cell that is uncontrolled -> passForbidden
		board.passForbidden = _.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {
									return board.getPiece( pos) === null && getControllingPlayer( design, board, pos) == null;
								});
	}
	//	dynamically forbid too when uneven komi and no button dropped
	return board.passForbidden || ((getKomi() % 2) == 1 && board.getPiece( Dagaz.Model.stringToPos( "btn", design)) === null);
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	
	var passForbidden = Dagaz.Model.isPassForbidden( design, board);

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
		
			case 2:		//	pass-type
				if (passForbidden) {
					move.failed = true;
					break;
				}
				break;
		
			case 3:		//	button-type
				if ((getKomi() % 2) == 0) {		//	no button with even komi
					move.failed = true;
					break;
				}
				break;
		}
		
	});

	if (_.every( board.moves, function( move) {
			return move.failed || Dagaz.Model.isPass( move);	//	every valid move is a pass
		})) {
		//	let forced pass kick in
		board.moves = [];
	}
	
	CheckInvariants( board);
}


//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.parent && board.parent.move) {
		ssPass = Dagaz.Model.isPass( board.move) && Dagaz.Model.isPass( board.parent.move);
	}
	return ssPass;
}

//	final version:
//	The game ends when both players pass in succession.
var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	
//	1st and 2nd version:
//	The game ends when every empty cell sees at least one stone, 
//					no empty cell sees stones of both colors 
//					and neither player has a flip available.
//	if (	//	look for an empty cell that sees no stone or stones of both players => continue
//			!_.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {
//				return board.getPiece( pos) === null 
//					&& !((countFriendsInSight( design, board, pos, 1) != 0) ^ (countFriendsInSight( design, board, pos, 2) != 0));
//			})
//		&&
//			//	look for a stone controlled by the opponent => continue
//			!_.some( _.keys( board.pieces), function( pos) {
//				return getControllingPlayer( design, board, +pos) == opponent( board.pieces[ pos].player);
//			})
//		) {

	if (subsequentPass( board)) {				//	two passes in a row
		var scores = getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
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
	var controlled = getControlledUnowned( design, board);		//	mark controlled opponent stones too
	_.each( design.allPlayers(), function( plr) { 		//	soften the display with some transparency
		Dagaz.View.getViewExt( view).drawMarkers( ctx, design.playerNames[ plr] + " Controlled", _.flatten( controlled[ plr]), 0.8);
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

