(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "china-tangle-extension") {
     checkVersion(design, name, value);
  }
}

//	--- number or pattern mode ---

var gameVariant = 0;							//	default: number mode
Dagaz.Model.getGameVariant = function() {
	return gameVariant;
}

if (document.getElementById( "gameVariant") != null) {
	var gVar = document.getElementById( "gameVariant").value;
	if (gVar == "1" || gVar.match( /^pattern/i)) gameVariant = 1;			//	pattern mode
}


var moveToSaveString = Dagaz.Model.moveToSaveString;
var swapNotation =  "Swap";
var passNotation =  ".";

Dagaz.Model.moveToSaveString = function( move, board) {
	//	very different from the usual way: 
	if (move.mode == 1) return swapNotation;
	if (move.mode == 3) return passNotation;
	//	otherwise, return just the labyrinth piece that is dropped on
	var design = Dagaz.Model.getDesign();
	var action = _.find( move.actions, function( action) {	//	find drop action
					return action[0] === null && action[1] !== null;
				});
	if (!action) return "?";	//	shouldn't occur
	return posToSaveString( action[1][0], board, design);
}
 
var posToSaveString = function( toppos, board, design) {
	//	very different from the usual way: return just the labyrinth piece that is dropped on
	var botpce = board.getPiece( design.navigate( board.player, toppos, design.getDirection( "down")));
	return botpce ? botpce.type : null;
}

//	override if present
if (Dagaz.Model.skipDropsGenerationOnLoad) {
	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
		//	return true (skip generation for pos) if notation doesn't fit pos
		if (!_.contains( getAllAboveLabyrinthPositions( design, board), +pos)) return true;	//	skip all positions not above the labyrinth
		if (notation == swapNotation || notation == passNotation) {
			return board.getPiece( pos) == null;			//	skip empty spot
		}
		return posToSaveString( +pos, board, design) != notation && notation != "";		
	}
}


//	returns the hex directions in order of ICC Connexion
var getAllHexDirections = function( design) {
	if (_.isUndefined( design.allHexDirections)) {
		design.allHexDirections = _.map( [ "sw", "s", "se", "ne", "n", "nw"], function( d) { return design.getDirection( d)} );
	}
	return design.allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;


var getAllTopBoardPositions = function( design) {
	return Dagaz.Model.getAllBoardPositions( design);		//	board-zone only holds the top layer positions
}
Dagaz.Model.getAllTopBoardPositions = getAllTopBoardPositions;

//	returns the list of positions of the labyrinth pieces
var getAllLabyrinthPositions = function( design, board) {
	if (_.isUndefined( design.allLabyrinthPositions))
	{	//	assuming they are and stay put
		var aboveLabType = 1 << getAllHexDirections( design).length;		//	just above valid labyrinth piece types
		design.allLabyrinthPositions = _.map( _.filter( _.keys( board.pieces), function( pos) { return board.pieces[ pos].type < aboveLabType})
											, function( pos) { return +pos;}		//	convert pos to proper number
											);
	}
	return design.allLabyrinthPositions;
}
Dagaz.Model.getAllLabyrinthPositions = getAllLabyrinthPositions;

//	returns the list of positions above the labyrinth pieces
var getAllAboveLabyrinthPositions = function( design, board) {
	if (_.isUndefined( design.allAboveLabyrinthPositions))
	{	//	assuming they are and stay put
		var up = design.getDirection( "up");
		design.allAboveLabyrinthPositions = _.map( getAllLabyrinthPositions( design, board)
												, function( labPos) { return design.navigate( 1, labPos, up);}
												);
	}
	return design.allAboveLabyrinthPositions;
}
Dagaz.Model.getAllAboveLabyrinthPositions = getAllAboveLabyrinthPositions;


//	(local) getGroups( design, board)
//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllTopBoardPositions( design), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( getAllHexDirections( design), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push( group);
		});
		board.allGroups = groups;
	}
	return board.allGroups;
}
//	make available globally
Dagaz.Model.getGroups = getGroups;


//	(local) getGroupSizes( groups)
//	input	groups	lists[by group idx] of grouppositions: 
//	returns the list of group sizes, in descending order
var getGroupSizes = function( groups) {
	return _.sortBy( _.map( groups, function( group) { return group.length;}), function( sz) { return -sz;});
}

//	(was: returns the deciderSize = deciding group size for each (of the first two) player,) 
//	returns a list[by player] of object { aboveSizes[], deciderSize, belowSizes[]},
//	given the list[by player] of lists[by group idx] of grouppositions
var getDecidingSizes = function( design, groups) {
	var decidingSizes = [];
	var grpSizes = [];	
	_.each( design.allPlayers(), function( plr) {
		grpSizes[ plr] = getGroupSizes( groups[ plr]);
		decidingSizes[ plr] = {};
	});
	var decidingGrp = Math.min( grpSizes[ 1].length, grpSizes[ 2].length);
	for (var i = 0 ; i < decidingGrp ; i++) {
		if (grpSizes[ 1][ i] != grpSizes[ 2][ i]) {
			decidingGrp = i;	//	will break the loop too
		}
	}
	_.each( design.allPlayers(), function( plr) {
		decidingSizes[ plr].deciderSize = _.isUndefined( grpSizes[ plr][ decidingGrp]) ? 0 : grpSizes[ plr][ decidingGrp];
		
		decidingSizes[ plr].aboveSizes = _.first( grpSizes[ plr], decidingGrp);
		decidingSizes[ plr].belowSizes = _.rest( grpSizes[ plr], decidingGrp + 1);
	});
	return decidingSizes;
}

//	returns the list[by player] of the score for each
//	also defines board.decidingSizes with relevant data
Dagaz.Model.getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
		board.decidingSizes = getDecidingSizes( design, getGroups( design, board));
		board.scores = _.map( board.decidingSizes, function( plrSizes, plr) {
							return _.isUndefined( plrSizes) ? undefined : plrSizes.deciderSize;
						});
	}

	return board.scores;
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);
	
	_.each( [ "WhiteScore", "BlackScore"], function( cntrName, i) {
		var plr = i + 1;
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) cntrElem.innerHTML = scores[ plr];
	});	
	_.each( [ "WhiteAboveSizes", "BlackAboveSizes"], function( cntrName, i) {
		var plr = i + 1;
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) cntrElem.innerHTML = app.board.decidingSizes[ plr].aboveSizes.join( "<br />");
	});
	_.each( [ "WhiteBelowSizes", "BlackBelowSizes"], function( cntrName, i) {
		var plr = i + 1;
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) {
			if (app.board.decidingSizes[ plr].belowSizes.length > 2) {
				cntrElem.innerHTML = [app.board.decidingSizes[ plr].belowSizes[ 0], "⋮"].join( "<br />");
			}
			else {
				cntrElem.innerHTML = app.board.decidingSizes[ plr].belowSizes.join( "<br />");
			}
		} 
	});
	
	var toMoveText = "to place";
	var tipText = "";
	
	if (_.some( app.board.moves, function( move) { return move.mode == 1;}) ) toMoveText += "/swap<br />&nbsp;";
	else if (!_.isUndefined( app.board.furtherCnt)) toMoveText += "<br /><span style='font-color:purple;font-weight:bold;'>" + app.board.furtherCnt + "</span> more";
		else toMoveText += "<br />&nbsp;";

	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
	
	if (document.getElementById( "modeID") != null) {
		modeID.innerHTML = (Dagaz.Model.getGameVariant() == 1 ? "pattern" : "number") + " mode";
	}
}


//	returns the piece type that signifies a 180 degree turn 
var flipType = function( type) {
	return ((type / 8) | 0) + (type % 8) * 8;
}
//Dagaz.Model.flipType = flipType;

//	returns true if given piece is a labyrinth one (so not a Stone)
var isLabyrinthPiece = function( piece) {
	return piece != null && isLabyrinthPieceType( piece.type);
}

var piecesSheetType;
//	returns true if given type denotes a labyrinth piece
var isLabyrinthPieceType = function( type) {
	if (_.isUndefined( piecesSheetType)) {
		piecesSheetType = Dagaz.Model.getDesign().getPieceType( "Pieces");	//	the Pieces sheet 'piece' must be immediately following the layrinth pieces (in the zrf)
	}
	return type < piecesSheetType;
}


/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/

var showBeams = true;		//	default: show beams (otherwise cells only)
var showCells = true;		//	default: show cells (otherwise beams only)
var showHilight = true;		//	default: show hilight for cells with the same <mode> of exits as the one hovering on

var blink = 1;

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
	var isSaved = false;
	if (_.indexOf(view.threat, pos) >= 0) {
	  ctx.save();
	  ctx.globalAlpha = Dagaz.View.THREAT_ALPHA;
	  isSaved = true;
	}
	
	var dx = 0;
	var value = null;
	if (Dagaz.Model.showBlink && (_.indexOf(view.current, pos) >= 0)) {
		dx = blink;
		blink = -blink;
	}
	if (model && isLabyrinthPiece( model)) {
		var hilighted = false;
		if (showHilight && !Dagaz.View.ignoreMouseEvent()) {	//	prevent fixed ghosting on move in Player Sections
			var app = view.controller;
			var mPos = app.currPos ? app.currPos[0] : undefined;			//	should be the top position the mouse pointer hovers on
			if (mPos) hilighted = _.contains( Dagaz.Model.getSameExits( app.design, app.board, mPos), pos);
		}
	
		//	determine piece type to show == to offset x in images sheet
		var displayType = Dagaz.View.boardIsFlipped ? flipType( model.type) : model.type;
		var top = 0;	//	only 1 row in sheet
		//	clip the proper piece image from the sheet attached to the Pieces 'piece' (or a variation)
		var piecesSheet = view.piece[ model.getOwner() + " Pieces" + (showCells ? (showBeams ? "" : "-NoBeams") : "-NoCell") + (hilighted ? "-Hilighted" : "")];
		ctx.drawImage( piecesSheet.h, displayType * piece.dx, top * piece.dy, piece.dx, piece.dy, x + dx, y, piece.dx, piece.dy);
	}
	else {		//	no labyrinth piece (prev.: or no beams for labyrinth piece: just a blank cell (= default image) for all)
				//							note that no beams no cells is prevented by the togglers
		ctx.drawImage( piece.h, x + dx, y, piece.dx, piece.dy);
	}
	
	if (isSaved) {
	  ctx.restore();
	}
}


var showBeamsText = "Beams";
var showBeamsElem = document.getElementById( "showBeams");		//	should be there by now
var showBeamsCookieName = 'dagaz.China_Tangle.showBeams';

//	toggler, assumed to be called (only) by "showBeamsElem" element, hence it exists
Dagaz.Controller.showBeamsToggle = function() {
    showBeams = !showBeams;
    if (showBeams) {
        showBeamsElem.innerHTML = "no " + showBeamsText;
        localStorage.setItem( showBeamsCookieName, 'on');
    } else {
		showBeamsElem.innerHTML = showBeamsText;
        localStorage.setItem( showBeamsCookieName, 'off');
        
        if (!showCells) Dagaz.Controller.showCellsToggle();		//	prevent both being off
    }
    //	funnily enough no need to force a redraw
}

var showCellsText = "Cells";
var showCellsElem = document.getElementById( "showCells");		//	should be there by now
var showCellsCookieName = 'dagaz.China_Tangle.showCells';

//	toggler, assumed to be called (only) by "showCellsElem" element, hence it exists
Dagaz.Controller.showCellsToggle = function() {
    showCells = !showCells;
    if (showCells) {
        showCellsElem.innerHTML = "no " + showCellsText;
        localStorage.setItem( showCellsCookieName, 'on');
    } else {
		showCellsElem.innerHTML = showCellsText;
        localStorage.setItem( showCellsCookieName, 'off');
        
        if (!showBeams) Dagaz.Controller.showBeamsToggle();		//	prevent both being off
    }
    //	funnily enough no need to force a redraw
}

var showBeamsInit = function() {
	if (showBeamsElem != null) {
		var result = localStorage.getItem( showBeamsCookieName);
		if (result == 'off') {
			showBeams = false;
			showBeamsElem.innerHTML = showBeamsText;
		} else {		//	default on
			showBeams = true;
			showBeamsElem.innerHTML = "no " + showBeamsText;
		}
	}
	else {		//	always show Beams (default) when toggler element is absent
		showBeams = true;
	}
}

var showCellsInit = function() {
	if (showCellsElem != null) {
		var result = localStorage.getItem( showCellsCookieName);
		if (result == 'off') {
			showCells = false;
			showCellsElem.innerHTML = showCellsText;
		} else {		//	default on
			showCells = true;
			showCellsElem.innerHTML = "no " + showCellsText;
		}
	}
	else {		//	always show Cells (default) when toggler element is absent
		showCells = true;
	}
}

showBeamsInit();
showCellsInit();


})();
