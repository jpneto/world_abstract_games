(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "vexed-extension") {
     checkVersion(design, name, value);
  }
}

//	flag to let a random turn NOT pick randomly, but chooses the first available move
//	very important after loading a solution, or the session manager might lose track.
Dagaz.Model.randomPicksFirst = true;


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	catch falling/dissolving moves: only write out moving
	return move.mode != 2 ? "" : moveToSaveString( move, board, 0);	//	and limit to first action only
}


var allOrthoDirections;
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "n", "s", "e", "w"], function( dirName) {
									return design.getDirection( dirName);
								});
	}
	return allOrthoDirections;
}
//Dagaz.Model.getAllOrthoDirections = getAllOrthoDirections;

var allBlockTypes;
var getAllBlockTypes = function( design) {
	if (_.isUndefined( allBlockTypes)) {
		allBlockTypes = _.map( [ "P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"], function( typName) {
									return design.getPieceType( typName);
								});
	}
	return allBlockTypes;
}

var allMoveCountPositions;		//	least significant first
var getAllMoveCountPositions = function( design) {
	if (_.isUndefined( allMoveCountPositions)) {
		allMoveCountPositions = _.map( [ "dg1-mov", "dg2-mov", "dg3-mov"], function( posName) {
									return Dagaz.Model.stringToPos( posName, design)
								});
	}
	return allMoveCountPositions;
}

var allParCountPositions;		//	least significant first
var getAllParCountPositions = function( design) {
	if (_.isUndefined( allParCountPositions)) {
		allParCountPositions = _.map( [ "dg1-par", "dg2-par", "dg3-par"], function( posName) {
									return Dagaz.Model.stringToPos( posName, design)
								});
	}
	return allParCountPositions;
}

//	return the move counter as a number
var getMoveCount = function( design, board) {
	var movCntPositions = getAllMoveCountPositions( design);
	var moveCount = 0;
	
	for (var imc = 0 ; imc < movCntPositions.length ; imc++) {
		var dgPce = board.getPiece( movCntPositions[ imc]);
		var dgVal = dgPce.type - design.getPieceType( "No0-under");
		if (dgVal >= 10) dgVal = dgPce.type - design.getPieceType( "No0-over");
		moveCount += (dgVal < 0 ? 0 : dgVal) * Math.pow( 10, imc);
	}
	
	return moveCount;
}

//	return the move counter as a number
var parCount;		//	doesn't change during play
var getParCount = function( design, board) {
	if (_.isUndefined( parCount)) {
		var parCntPositions = getAllParCountPositions( design);
		parCount = 0;
		
		for (var ipc = 0 ; ipc < parCntPositions.length ; ipc++) {
			var dgPce = board.getPiece( parCntPositions[ ipc]);
			var dgVal = dgPce.type - design.getPieceType( "No0-par");
			parCount += (dgVal < 0 ? 0 : dgVal) * Math.pow( 10, ipc);
		}
	}
	return parCount;
}

//	returns the list of counter pieces (least significant first) that (re)present the given move count
var moveCountToPieces = function( design, board, movCnt) {
	var cntrPcs = [];
	
	var unov = movCnt > getParCount( design, board) ? "over" : "under";
	
	while (movCnt > 0) {
		cntrPcs.push( Dagaz.Model.createPiece( design.getPieceType( "No0-" + unov) + (movCnt % 10), 1));		
		movCnt = (movCnt / 10) | 0;
	}
	while (cntrPcs.length < getAllMoveCountPositions( design).length) {
		cntrPcs.push( Dagaz.Model.createPiece( design.getPieceType( "No0b-" + unov), 1));		
	}
	
	return cntrPcs;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	
	//	first make sure every Dissolving move is a proper one
	_.each( board.moves, function(move) {
		if (!move.failed) {
			if (move.mode == 1) {		//	Dissolving
				//	the zrf has created a (capture-) move for every Px block. 
				//	verify that it is truly next to a same Px block
				var pos = move.actions[0][0][0];
				var pce = board.getPiece( pos);
				if (!_.some( getAllOrthoDirections( design), function( dir) {
						var nbPos = design.navigate( board.player, pos, dir);
						if (nbPos === null) return false;
						var nbPce = board.getPiece( nbPos);
						return nbPce !== null && nbPce.type == pce.type;
					})
					) {
					move.failed = true;
				}
			}
		}
	});

	//	display sometimes lags behind (in particular on a big drop), 
	//	so try this ugly brute force method to clear up.
	//	too bad the display flickers and drop-animation is interrupted - not good
	//	so only do this on an empty moves list => forced draw == the end of a turn
	if (!_.some( board.moves, function( move) { return !move.failed;} )) {
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 500);		//	250 ms is not enough
	}
	
	var s = design.getDirection( "s");
	var movCnt = getMoveCount( design, board);
	var nextMovCntPcs = moveCountToPieces( design, board, movCnt + 1);
	
	_.each( board.moves, function(move) {
		if (!move.failed) {
			if (move.mode == 2) {		//	Moving
				//	adjust counter
				var movCntPositions = getAllMoveCountPositions( design);
				for (var imc = 0 ; imc < movCntPositions.length ; imc++) {
					move.dropPiece( movCntPositions[ imc], nextMovCntPcs[ imc]);
				}
			}
			else if (move.mode == 0) {		//	Falling
				//	speed up: drop max distance in one go.
				var target = move.actions[0][1][0];
				for (var sPos = design.navigate( board.player, target, s)
					; sPos !== null && board.getPiece( sPos) === null
					; sPos = design.navigate( board.player, target, s)
					) {
					target = sPos;
				}
				move.actions[0][1] = [ target];
				
				move.goTo( 1);		//	continue Falling / Dissolving
			}
			else if (move.mode == 1) {		//	Dissolving
				//	the zrf has created a move for every block that needs to disappear. 
				//	transform that to additional actions in this one/first move
				_.each( _.without( board.moves, move), function(mv) {
					if (!mv.failed && mv.mode == move.mode) {		//	defensive
						move.actions.push( mv.actions[0]);		//	assume there's only 1 action (capture) in each mv
						mv.failed = true;			//	forget the mv
					}
				});
				
				move.goTo( 1);		//	try Falling / Dissolving again
			}
		}
	});
	
	CheckInvariants(board);
}


//	show variant number and more

var markRedo = false;	//	becomes true after loading a solution.

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	//	override/misuse lastMoved[] to hold all target positions (= from & to) from current ply,
	//	which will be present only if it has been played or loaded before
	var viewExt = Dagaz.View.getViewExt();
	//	we have to access the session manager's administration to get proper redo info, even after the user has played
	viewExt.lastMoved = [];
	if (!Dagaz.Controller.noRedo()) {	//	otherwise no redo available, which is what we want to indicate
		if (markRedo) {
			//	indicate the first move in the current ply
			var firstMove = Dagaz.Controller.getSessionManager().current.current.move;
			if (firstMove.actions && firstMove.actions[0]) {
				if (firstMove.actions[0][0]) viewExt.lastMoved.push( firstMove.actions[0][0][0]);		//	from
				if (firstMove.actions[0][1]) viewExt.lastMoved.push( firstMove.actions[0][1][0]);		//	to
			}
		}
	}
	else {		//	end of solution steps or user deviates from solution path.
		markRedo = false;
	}

	if (document.getElementById( "setupVariantWrap") != null) {
		if (!_.isUndefined( Dagaz.Model.setupSelector)) {
			document.getElementById( "setupVariant").innerHTML = "" + Dagaz.Model.setupSelector;
			setupVariantWrap.style.visibility = 'visible';
		}
		else {
			setupVariantWrap.style.visibility = 'hidden';
		}
	}

	if (!_.isUndefined( Dagaz.Model.maxSetupSelector)) {
		_.each( document.getElementsByName( "selector"), function( selectorElement) {
			if (selectorElement.type = "number") {
				selectorElement.max = Dagaz.Model.maxSetupSelector;
				selectorElement.value = Dagaz.Model.setupSelector;
			}
		});
	}

	if (document.getElementById( "solutionWrap") != null) {
		if (Dagaz.Model.getDesign().solutionSGF) {
			solutionWrap.style.visibility = 'visible';
			if (document.getElementById( "loadsolution") != null) {
				loadsolution.innerHTML = (markRedo ? "showing" : "show") + " Solution";
			}
		}
		else {
			solutionWrap.style.visibility = 'hidden';
		}
	}

	if (document.getElementById( "variantTitleWrap") != null) {
		if (Dagaz.Model.getDesign().title) {
			variantTitleWrap.style.visibility = 'visible';
			variantTitle.innerHTML = "<font size=-1>" + Dagaz.Model.getDesign().title + "</font>";
		}
		else {
			if (!_.isUndefined( Dagaz.Model.setupSelector)) {
				variantTitleWrap.style.visibility = 'visible';
				variantTitle.innerHTML = "<font size=-1>" + Dagaz.Model.setupSelector + "</font>";
			}
			else {
				variantTitleWrap.style.visibility = 'hidden';
			}
		}
	}
}

////	override to catch initial (max) selector value - now in zrf-model-mod
//var getSetupSelector = Dagaz.Model.getSetupSelector;
//Dagaz.Model.getSetupSelector = function(val) {
//	if (!_.isUndefined( val)) {
//		if (_.isUndefined( Dagaz.Model.setupSelector)) {
//			Dagaz.Model.maxSetupSelector = val;
//		}
//	}
//	return getSetupSelector( val);
//}

//	limit Dagaz.Model.continue() to setupSelector values; start over after finishing max selector
Dagaz.Model.continueCyclesSetupSelector = true;


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var result = null;
	
	//	look for any piece P1, ..., P8; if none found, You've solved the puzzle
	if (!_.some( _.keys( board.pieces), function( pos) {
			return _.indexOf( getAllBlockTypes( design), board.pieces[ pos].type) >= 0;
		})
		) {
		result = 1;
	}
		
	return result !== null ? result : checkGoals( design, board, player);
}


/*	override	Dagaz.Model.isTurnContinuation( board)
	input	board	ZrfBoard object
	returns true if the given board expects a continuation move of/in a player's turn
*/
var isTurnContinuation = Dagaz.Model.isTurnContinuation;
Dagaz.Model.isTurnContinuation = function( board) {
	if (_.some( board.moves, function( move) { return move.mode == 2 && !move.failed; })) return false;		//	when Moving is an option, there's a new turn
	return isTurnContinuation( board);
}


//	load solutionSGF
//	it should exclude the final move, or have it separated from the rest by extra parenthesis
//	in the latter case, the final move is shown as comment
Dagaz.Controller.loadSolution = function() {
	var design = Dagaz.Model.getDesign();
	if (design.solutionSGF) {
		var solSGF = design.solutionSGF;
		var solParts = solSGF.match( /^(\(.*\))(\([^\)]*\))$/);		//	structured like "(...)(...)"?
		var finalComment;
		if (solParts) {
			solSGF = solParts[ 1].replace( /\)\(/g, "");			//	take first part; strip possibly more ')('
			if (typeof commentTicker !== 'undefined' && commentTicker !== null) {
				var finalMove = solParts[ 2].replace( /^.*?(([a-z]\d)+).*?$/gi, "$1");	//	non-greedy begin and end
				finalComment = "Play final move [" + finalMove + "] yourself.";
			}
		}
		var smx = Dagaz.Controller.getSessionManagerExt();
		smx.loadSGF( solSGF);
		//	put finalComment in second to last boardExt (assuming current board just started a new ply)
		if (finalComment) Dagaz.Model.getBoardExt( smx.sessionManager.controller.board.parent).plyComment = finalComment;
		smx.goStart();
		markRedo = true;
	}
}

})();
