(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "permute-extension") {
     checkVersion(design, name, value);
  }
}

var getSetupSelector = Dagaz.Model.getSetupSelector;
//	override to allow selector in thml
Dagaz.Model.getSetupSelector = function(val) {
	if (_.isUndefined( Dagaz.Model.setupSelector)) {
		var str = Dagaz.Model.getHtmlSearch();
		var result = str.match(/[?&]selector=([^&]+)/);		//	(fixed) selector in html takes precedence
		if (result) {
			Dagaz.Model.setupSelector = +result[1];
		}
	}
	if (_.isUndefined( Dagaz.Model.setupSelector)
		&& !window.location.search.toString().match(/[?&]selector=([^&]+)/)) {		//	than selector in url (handled by Dagaz' getSetupSelector())
		if (document.getElementById( "setupSelector") !== null) {		//	last resort (before default)
			if (setupSelector.type = "select-one") {
				Dagaz.Model.setupSelector = +setupSelector.value;
			}
		}
	}
	return getSetupSelector( val);	//	will not override a determined Dagaz.Model.setupSelector
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
    return moveToSaveString( move, board, 0);		//	save only key move
}

Dagaz.Model.saveDroppedType = true;		//	CC or CW

//	override to make unique
var pieceToSaveString = Dagaz.Model.pieceToSaveString;
Dagaz.Model.pieceToSaveString = function( piece) {
	var pceStr = piece.getType();
	return	pceStr == "CC" ? "A" :		//	anti-clockwise
			pceStr == "CW" ? "C" :		//	clockwise
			pceStr == "Stone2" ? "" :	//	ignore dropped type on bandage or swap
			pieceToSaveString( piece);
}

//	override quick-load method, if present - OBSOLETE
//if (!_.isUndefined( Dagaz.Model.skipDropsGenerationOnLoad)) {
//	var skipDropsGenerationOnLoad = Dagaz.Model.skipDropsGenerationOnLoad;
//	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
//		//	try 3: better skipping, should work in all drop-cases (barring custom save strings)
//		//	here, trim droppedType first, if present
//		return skipDropsGenerationOnLoad( design, board, pos, notation.replace( /[AC]/, ""));
//	}
//}


var allOrthoDirections;
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "n", "s", "e", "w"], function( dirName) {
									return design.getDirection( dirName);
								});
	}
	return allOrthoDirections;
}


//	holds all valid positions for each layer
var allBotBoardPositions;
var getAllBotBoardPositions = function( design) {
	if (_.isUndefined( allBotBoardPositions)) allBotBoardPositions = Array.from( design.zonePositions( design.getZone( "bot-board-zone"), 1));	//	 player doesn't matter
	return allBotBoardPositions;
}
Dagaz.Model.getAllBotBoardPositions = getAllBotBoardPositions;

var allTopBoardPositions;
var getAllTopBoardPositions = function( design) {
	if (_.isUndefined( allTopBoardPositions)) allTopBoardPositions = Array.from( design.zonePositions( design.getZone( "top-board-zone"), 1));	//	 player doesn't matter
	return allTopBoardPositions;
}
Dagaz.Model.getAllTopBoardPositions = getAllTopBoardPositions;

var allBoardPositions;
var getAllBoardPositions = function( design) {
	if (_.isUndefined( allBoardPositions)) allBoardPositions = getAllTopBoardPositions( design).concat( getAllBotBoardPositions( design));	//	 player doesn't matter
	return allBoardPositions;
}
Dagaz.Model.getAllBoardPositions = getAllBoardPositions;


/*	(local) getGroups( design, board)
	returns the list[by player] of the lists[by group idx] of grouppositions on the board
*/
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {		//	calculate only once for each board
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllTopBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( getAllOrthoDirections( design), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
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
Dagaz.Model.getGroups = getGroups;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	if (board.move && board.move.mode == 0) {		//	played move is of bandage type = drop on stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	display can be off , so use this ugly brute force method to clear up.
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 250);		//	250 was too short (some, seemingly unrelated, Stone isn't drawn then), 
											//	when mode 0 verification was done here - now it's in the zrf

	}

	var stone = design.getPieceType( "Stone");
	
	_.each( board.moves, function( move) {
		switch (move.mode) {
			case 0:				//	bandage-type - assumes the previous move was a twist
//	now in zrf, which sped things up (!):
//				//	verify this stone belongs to the last twisted face
//				var keyAction = _.find( move.actions, function( a) { return a[1] !== null});
//				if (_.every( board.move.actions, function( act) {
//								return act[1][0] != keyAction[1][0];
//							})) {
//					move.failed = true;
//					break;
//				}
				//	make sure the key (=last) action comes first - required for proper saving
				move.actions.unshift( move.actions.pop());
				
//	strangely (? haven't seen it before (nor now in Draughts), but the kernel clearly is coded that way:) 
//				see MoveList.prototype.getStarts = function() { ... }
//	all the pieces to be captured are 'hot' too - the mouse pointer changes to a pointing finger when hovering the corners of a bandage-able stone
//	it's only a cosmetic issue
//				move.actions = [ move.actions.pop()];	//	testing no capture actions

				break;
				
			case 2:				//	twist-cc-type
			case 3:				//	twist-cw-type
//	obsolete
//	var stone2 = design.getPieceType( "Stone2");
//				var stone2Action = _.find( move.actions, function( a) { return a[2] !== null && a[2][0].type == stone2});
//				if (!_.isUndefined( stone2Action)) {
//					stone2Action[2][0] = stone2Action[2][0].changeOwner( 1);		//	always show orange color (more visible)
//				}
				break;
				
			case 1:				//	swap-type (drop a Stone2 on the one Stone2 of opponent)
				//	flip all stones
				_.each( _.keys( board.pieces), function( pos) {
					piece = board.pieces[ pos];
//					if (piece && piece.type == stone && pos != target) {	//	target is already taken care of, since ...
					if (piece && piece.type == stone) {						//	target is a stone2 anyway
						piece = piece.flip();
						move.movePiece( +pos, +pos, piece, 1);		//	dropPiece() interferes with the key move drop
					}
				});
				move.goTo( 4);		//	opponent continues regularly
				break;
		}
	});

	CheckInvariants(board);
}

/*	(local) getGroupSizes( groups)
	input	groups	lists[by group idx] of grouppositions: 
	returns the list of group sizes, in descending order
*/
var getGroupSizes = function( groups) {
	return _.sortBy( _.map( groups, function( group) { return group.length;}), function( sz) { return -sz;});
}
Dagaz.Model.getGroupSizes = getGroupSizes;

//	returns the size of the largest group, regardless of player
var maxGroupSize = function( groups) {
	var grpSizes = [];
	_.each( Dagaz.Model.getDesign().allPlayers(), function( plr) {
		grpSizes[ plr] = getGroupSizes( groups[ plr]);
	});
	return _.max( _.map( grpSizes, function( sizes) {
						return (_.isUndefined( sizes) || sizes.length == 0) ? 0 : sizes[ 0];
					}));
}
Dagaz.Model.maxGroupSize = maxGroupSize;


//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	
	var scoreMethod = Dagaz.Model.getCascadingScores;	//	default - and definitive 
	if (_.isUndefined( scoreMethod)) scoreMethod = Dagaz.Model.getTriangularScores;		//	getTriangularScores still is used in the AI
	
	if (document.getElementById( "ScoringMethod") != null) {
		if (+ScoringMethod.options[ ScoringMethod.selectedIndex].value == 1)
			scoreMethod = Dagaz.Model.getTriangularScores;
	} 
	
	return scoreMethod( design, board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);
	var boardVar = Dagaz.Model.getBoardVariantFolder('\\d+x\\d+');
	
	_.each( [ "OrangeCounter", "YellowCounter"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		var plr = i + 1;
		if (cntrElem != null) {
			cntrElem.innerHTML = scores[ plr];
			cntrElem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/permute/images" + boardVar + "/" + cntrName.charAt(0).toLowerCase() + "stone.png)";
		} 
	});
	
	var toMoveText = "to twist";
	var tipText = "";
	if (app.board.moves && app.board.moves.length > 0) {
		switch (app.board.moves[0].mode) {
			case 0:
				toMoveText = "to bandage";
				break;
				
			case 1:
				toMoveText += "/swap";
				tipText = Dagaz.Controller.mousewheelOff ? " (or bandaged stone to swap)" : " or click bandaged stone to swap positions";
			case 2:
			case 3:
				tipText = (Dagaz.Controller.mousewheelOff ? "tip: first choose twist direction" : "tip: turn mouse wheel to choose twist direction") + tipText;
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}

	if (!_.isUndefined( Dagaz.Model.setupSelector)) {
		if (document.getElementById( "setupSelector") !== null) {
			if (setupSelector.type = "select-one") {
				setupSelector.value = Dagaz.Model.setupSelector;
			}
		}
	}
	
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when current player has no moves
	board.generate( design);
	if (board.moves && board.moves.length == 0) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon]) return 1;
		if (scores[ player] < scores[ oppon]) return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

//	*** AI ***

Dagaz.AI.getEval = function( design, board) {

  if (_.isUndefined( board.eval)) {
//      var scores = Dagaz.Model.getScores( design, board);		//	doesn't feel intelligent with cascading scoring
      //			more of a continuous scale
      var scores = Dagaz.Model.getTriangularScores ? Dagaz.Model.getTriangularScores( design, board) : Dagaz.Model.getScores( design, board);
      board.eval = scores[ board.player] - scores[ design.nextPlayer( board.player)];
  }
  return board.eval;
}

Dagaz.AI.eval = function( design, params, board, player) {
  var r = Dagaz.AI.getEval(design, board);
  if (!Dagaz.AI.isFriend(player, board.player)) {
      r = -r;
  }
  return r;
}


})();
