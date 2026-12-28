(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pletore-invariant") {
     checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly

/*
//	Pletore implements the primary tweak only, with a modified rule definition (introducing 'pinch')
var gameVariant;		//	0 = Stigmergy rules, 1 = primary/full tweak, 2 = edge/limited tweak
var getGameVariant = function() {
//	dynamically changing the tweak checkbox doesn't change the board history, so it's confusing
//	if (document.getElementById( "tweak") != null) {
//		gameVariant = document.getElementById( "tweak").checked ? 1 : 0;
//	}
	if (_.isUndefined( gameVariant)) {
		var result = Dagaz.Model.getHtmlSearch().match(/[?&]tweak=([^&]*)/);
		if (result) {
			gameVariant = +result[1];
		}
		if (!_.contains( [0,1,2], gameVariant)) gameVariant = 1;				//	1 (default) = 1st tweak for square stigmergy
	}
	return gameVariant;
}
*/

//	override to exclude button-zone from allBoardPositions
//	returns all valid positions (on the square board), assuming it's the same for all players
var getAllBoardPositions = Dagaz.Model.getAllBoardPositions;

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

//	returns the parity of the board positions (excluding button)
var getBoardParity = function( design) {
	if (_.isUndefined( design.boardParity)) {
		design.boardParity = Dagaz.Model.getAllBoardPositions( design).length % 2;
	}
	return design.boardParity;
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

//	returns list[by player] of button value (0.5 for the player that has taken the button, i.o.w. first to pass otherwise)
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

//	returns the player that controls (i.e. pinching and opponent not pinching) the given pos
//	or null if no player controls it
var getControllingPlayer = function( design, board, pos) {
	if (_.isUndefined( board.allPosControllers)) board.allPosControllers = [];
	if (_.isUndefined( board.allPosControllers[ pos])) {
		var cntrPlr = _.find( design.allPlayers(), function( plr) {
//							return countFriendsInSight( design, board, pos, plr) > (getGameVariant() == 1 ? 2 : (countAdjacentCells( design, pos) / 2));
							return countFriendsInSight( design, board, pos, plr) >= 2 && countFriendsInSight( design, board, pos, opponent( plr)) < 2;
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

//	(changed for Pletore to implement 'pinch' rule)
//	returns the number of pieces of optional player (default board.player) that can be 'seen' from pos from perpendicular directions (!)
//	so result can be 0, 1 or 2 (== 'pinched' by player)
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
		
		var skipDir = [];		//	will hold non-perpendicular direction(s) for each player
		_.each( design.allPlayers(), function( plr) { skipDir[ plr] = []; });
		
		_.each( design.allDirections(), function( dir) {
			var npos;
			for (npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
				var npce = board.getPiece( npos);
				if (npce !== null) {
					if (!_.contains( skipDir[ npce.player], dir)) {
						board.friendsInSight[ pos][ npce.player]++;
//						if (getGameVariant() == 2) {		//	2nd square tweak
//							if (isEdgePosition( design, pos)) 
								skipDir[ npce.player].push( design.opposite( dir));
//						}
					}
					break;
				}
			}
//			if (getGameVariant() == 1) {		//	square tweak
//				if (npos == null) {		//	so pos is seeing the edge
//					//	look for a piece in the opposite direction
//					var odir = design.opposite( dir);
//					for (npos = design.navigate( player, pos, odir) ; npos !== null ; npos = design.navigate( player, npos, odir)) {
//						var npce = board.getPiece( npos);
//						if (npce !== null) {
//							board.friendsInSight[ pos][ npce.player]++;
//							break;
//						}
//					}
//				}
//			}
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

//	returns true if pos is on the edge of the board
//	could have done this with a zrf zone, but this is quicker overall
var isEdgePosition = function( design, pos) {
	if (_.isUndefined( design.isEdgePositions)) {
		design.isEdgePositions = [];
		_.each( Dagaz.Model.getAllBoardPositions( design), function( bp) {
			design.isEdgePositions[ bp] = _.some( design.positions[ bp], function( dirOffset) { return dirOffset == 0;});
		});
	}
	return design.isEdgePositions[ pos];
}

//	returns all board positions on the edge
var getAllEdgePositions = function( design) {
	if (_.isUndefined( design.allEdgePositions)) {
		design.allEdgePositions = _.filter( Dagaz.Model.getAllBoardPositions( design), function( pos) {
										return isEdgePosition( design, pos);
									});
	}
	return design.allEdgePositions;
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
		scores[ plr] = stoneCnt[ plr] + controlledCnt[ plr] + butVals[ plr];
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
	
	if ((getKomi() % 2) != getBoardParity( app.design)) {		//	komi parity unequals board parity
		Dagaz.View.setAltBoard( 0);
	}
	else {							//	komi parity equals board parity: button into play
		Dagaz.View.setAltBoard( 1);
		disableDisparityKomiOptions( app.board.getPiece( Dagaz.Model.stringToPos( "btn", app.design)) !== null, getBoardParity( app.design));
	}
/*	
	if (document.getElementById( "Tweak") != null) {
//		Tweak.innerHTML = (getGameVariant() == 0 ? "no tweak" : "");
		Tweak.innerHTML = [ "no tweak", "", "edge tweak"][ getGameVariant()];
	}
*/
}

//	disables or enables (when given bool is true resp. false) the komi options with a parity different from given brdParity
var disableDisparityKomiOptions = function( bool, brdParity) {
	if (document.getElementById( "KomiSelect") !== null) {
		_.each( KomiSelect.options, function( opt) {
			if ((+opt.value % 2) != brdParity) opt.disabled = bool;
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
	//	dynamically forbid too when komi parity equals board parity and button not taken
	return board.passForbidden || ((getKomi() % 2) == getBoardParity( design) && board.getPiece( Dagaz.Model.stringToPos( "btn", design)) === null);
}


//	returns the rotational symmetric of given pos (which is assumed to be on-board)
var flipPos = function( design, pos) {
	return Dagaz.Model.getAllBoardPositions( design).length - 1 - pos;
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
				//	on even-sized boards only, White's first stone can't be put rotational symmetric to Black's first
				if (getBoardParity( design) == 0) {
					if (board.move && !board.parent.move) {		//	last move was the game's first
						if (flipPos( design, move.actions[0][1][0]) == board.move.actions[0][1][0]) {	//	flip the pos that's of a normal move (i.e. on board) for sure
							move.failed = true;
							break;
						}
					}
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
				if ((getKomi() % 2) != getBoardParity( design)) {		//	no button when komi parity unequal to board parity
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

