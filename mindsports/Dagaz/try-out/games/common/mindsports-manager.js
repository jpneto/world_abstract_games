
(function () {
	//	assuming the accompanying css is named the same as and next to this js:
	var scripts = document.getElementsByTagName('script');
	document.write( "<link rel='stylesheet' type='text/css' href='" + scripts[ scripts.length -1].src.replace(/js$/, 'css') + "'>");
})();

(function() {

Dagaz.View.boardIsFlipped = false;

//	lastMovedMarker flags - in effect when piece "LastMovedMarker" is defined
Dagaz.View.markLastTo = true;		//	for completeness
Dagaz.View.markLastFrom = true;

//	allow some interaction after a game has concluded
Dagaz.Controller.softConclusion = true;


var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function( design, name, value) {
	if (name == "mindsports-manager") {
	} 
	else if (name == "mark-last-to") {
		Dagaz.View.markLastTo = (value == "true");
	} 
	else if (name == "mark-last-from") {
		Dagaz.View.markLastFrom = (value == "true");
	} 
	else {
		checkVersion( design, name, value);
	}
}

//	shows a message centered on the canvas
//	typical usage on Dagaz.Controller.waitingForSetup i.e. before the app executes / board is drawn
Dagaz.View.showInitialMessage = function( msg) {
	var ctx = Canvas.getContext("2d");		//	Dagaz often uses Canvas directly (so expects it to exist) too
	ctx.font = 18 + 'px Sans-Serif';
//	ctx.fillStyle = '#262626';
	ctx.fillStyle = window.getComputedStyle( Canvas).color;		//	adjust to context; if not set it'll be black
	ctx.textAlign = "center";		//	horizontal centered
	ctx.textBaseline = "middle";	//	vertical centered
	ctx.fillText( msg, Canvas.width/2, Canvas.height/2, Canvas.width-16);
}

	
/*	<constructor>( view)
	input	view	View2D	object
	procedure (returns nothing); new View2D_Ext(view) returns the View2D_Ext-object
	
	Creates and initializes a View2D extensions.
*/
function View2D_Ext( view) {
  this.view = view;
  this.flipboard   = [];
	  //	as of v4 of 2d-view the board images are stored in array 'back', before it was 'board'
  this.viewboard = _.isUndefined( view.back) ? view.board  : view.back;

  this.altboard	= [];

  this.acceptMouseEvent = true;
  
  //	default 1 viewlayer - suits most games
  //	even when there are multiple layers flipping works fine with this default, provided the layers are not offset to each other.
  this.viewLayers = [];
  this.viewLayers[ 0] = { pos: view.pos};
  
  this.lastMoved = [];
}

/*	Dagaz.View.getViewExt( view)
	returns Dagaz.View's viewExt, creating a new View2D_Ext when not present.
*/
Dagaz.View.getViewExt = function( view) {
	if (_.isUndefined( Dagaz.View.viewExt)) {
  		if (_.isUndefined( view)) view = Dagaz.View.getView();
		Dagaz.View.viewExt = new View2D_Ext( view);
	}
	return Dagaz.View.viewExt;
}

/*	View2D_Ext.defFlipBoard( img, x, y, selector)
	input	(equals View2D.defBoard's input)
	procedure
	
	Sets (adds to) this View2D_Ext's flipped board resource(s) => image (identified by img) 
	and display offset within Canvas (canvas element in html-document).
	
	It uses View2D.defBoard() to create the same board resource structure, 
	and have the board added to the View2D's resource list.
*/
View2D_Ext.prototype.defFlipBoard = function( img, x, y, selector, turns) {
	if (!_.isUndefined(selector) && (selector != Dagaz.Model.getResourceSelector())) return;
//	Dagaz.View.getView().defBoard( img, x, y, selector, turns);
	this.view.defBoard( img, x, y, selector, turns);
	this.flipboard.push( this.viewboard.pop());
}

/*	View2D_Ext.defAltBoard( img, x, y, selector)
	input	(equals View2D.defBoard's input)
	procedure
	
	Sets (adds to) this View2D_Ext's alternative board resource(s) => image (identified by img) 
	and display offset within Canvas (canvas element in html-document).
	Currently this can't be used together with a resource selector. It assumes there only one viewboard!
	
	It uses View2D.defBoard() to create the same board resource structure, 
	and have the board added to the View2D's resource list.
*/
View2D_Ext.prototype.defAltBoard = function( img, x, y, selector, turns) {
	if (!_.isUndefined(selector) && (selector != Dagaz.Model.getResourceSelector())) return;
	if (this.altboard.length == 0 && this.viewboard.length > 0) {		//	standard View2D.defBoard() has been used already
		this.altboard.push( this.viewboard[ 0]);			//	make sure index 0 holds the default/standard board
	}
	this.view.defBoard( img, x, y, selector, turns);
	this.altboard.push( this.altboard.length == 0 ? this.viewboard[ 0] : this.viewboard.pop());	//	don't pop() if View2D.defBoard() hasn't been used before
}


var sum = function( list) {
	return _.reduce( list, function( memo, ls) { return memo + ls; }, 0);
}	

/*	View2D_Ext.setViewLayerCount( cnt, lyrSizes)
	input	cnt		integer: the number of layers represented within the view's positions list
			lyrSizes	(optional) array of integer: size (pos cnt) of each layer
						if absent, sizes are distributed equally over the layers
	
	Sets the layer count and the viewLayers[] accordingly.
	Required only when layers are offset in relation to each other.
*/
View2D_Ext.prototype.setViewLayerCount = function( cnt, lyrSizes) {
	if (cnt <= 0) return;
	if (_.isUndefined( lyrSizes)) {
		var layerSize = this.view.pos.length / cnt;
		if (layerSize != (layerSize | 0)) return;	//	make sure it fits
		lyrSizes = _.map( _.range( cnt), function( i) { return layerSize;} );
	}
	else {	//	validate/complete given lyrSizes
		if (lyrSizes.length < cnt) {
			//	(try to) complete lyrSizes
			lyrSizes.push( this.view.pos.length - sum( lyrSizes));
		}
		if (lyrSizes.length != cnt) return;		//	inconsistent
		if (sum( lyrSizes) != this.view.pos.length) return;		//	inconsistent
	}
	//	good to split into layers now
	for (var lyr = 0, prevLyrsSize = 0 ; lyr < cnt ; lyr++) {
		var layerSize = lyrSizes[ lyr];
		var pos = [];
		for (var ip = 0 ; ip < layerSize ; ip++) {
			pos[ ip] = this.view.pos[ ip + prevLyrsSize];		//	now both point to the same {x,y} object !
		}
		this.viewLayers[ lyr] = { pos: pos};
		prevLyrsSize += layerSize;
	}
}

/*	View2D_Ext.flipBoard()
	returns the resulting flip state
	
	Changes the view's display coordinates for each position, so the board is shown from the opponent's perspective.
	Replaces the viewboard resource with a flipboard one, if present.
	
	It assumes that positions are defined in a regular fashion (e.g. from right-top to left-bottom) 
	and that each boardcell is the same size.
*/
View2D_Ext.prototype.flipBoard = function() {
	view = this.view;
    if (!_.isUndefined( view) && !_.isUndefined( view.reInit)) {
		if (view.controller.isReady()) {
			_.each( this.viewLayers, function( viewLayer) {
				_.each( _.range( viewLayer.pos.length / 2), function( ip) { 
					var tmp, flipp = this.pos.length - 1 - ip;
					
					tmp = this.pos[ ip].x;
					this.pos[ ip].x = this.pos[ flipp].x;
					this.pos[ flipp].x = tmp;

					tmp = this.pos[ ip].y;
					this.pos[ ip].y = this.pos[ flipp].y;
					this.pos[ flipp].y = tmp;
				}, viewLayer);
			});
				
			_.each( _.range( Math.min( this.viewboard.length, this.flipboard.length)), function( ib) {
				var tmp = this.viewboard[ ib];
				this.viewboard[ ib] = this.flipboard[ ib];
				this.flipboard[ ib] = tmp;
			}, this);

//	this is too heavy - it deletes the controller's move list which wreaks havoc
//			view.controller.setBoard( view.controller.getBoard());	
			//	only take the things pertaining to the view
			view.reInit( view.controller.getBoard());
		    view.markPositions(Dagaz.View.markType.TARGET, []);
		    //	this doesn't do it at all
//		    view.invalidate();
			
			return !Dagaz.View.boardIsFlipped;
		}
		else {
			return Dagaz.View.boardIsFlipped;
		}
    }
    return null;
}


//	returns the flipped position (any layer)	- NOT WITH THIS TOTALLY WRONG 'LOGIC'
//	or null is no layer contains given pos
//View2D_Ext.prototype.flipPos = function( pos) {
//	var flipPos = null;
//	_.some( this.viewLayers, function( viewLayer) {
//		var lyrPos = _.indexOf( viewLayer, pos);
//		if (lyrPos < 0) return false;
//		
//		flipLyrPos = viewLayer.pos.length - 1 - lyrPos;
//		flipPos = viewLayer.pos[ flipLyrPos];
//		return true;
//	});
//
//	return flipPos;
//}

//	returns order (for drawing pieces), converted in case board is flipped
//	given order is typically an index into this.view.pos and is handled as such (so this is like flipPos() done right)
//	While this may work when layers are properly defined,
//	the drawing will be messed up when they are not, as in e.g. GBG (then top draws before bottom).
//	However, without something like this, a game like Pilare doesn't draw overlapping stacks properly when board is flipped (now back pieces are drawn last, appearing 'in front' of front pieces).
//	So, we want this, but first all flippable games need to have their layers properly defined. 
//	(done on 19-06-2022; activated flipOrder in all 2d-view-v*-mod.js on 9-7-2022)
View2D_Ext.prototype.flipOrder = function( order) {
	var flipOrder = order;
	if (Dagaz.View.boardIsFlipped) {
		if (!this.allFlipOrders) {
			this.allFlipOrders = [];
			var prevLyrsSize = 0;
			_.each( this.viewLayers, function( viewLyr) {
				var layerSize = viewLyr.pos.length;
				for (var ip = 0 ; ip < layerSize ; ip++) {
					this.allFlipOrders[ prevLyrsSize + ip] = prevLyrsSize + (layerSize - 1 - ip);	//	flipped within layer's range of pos's/indexes
				}
				prevLyrsSize += layerSize;
			}, this);
		}
		flipOrder = this.allFlipOrders[ order];
	}
	return flipOrder;
}


/*	Dagaz.View.flipBoard()
	procedure
	
	Toggles the flipped state of Dagaz.View.view; 
	adjusts the toggler element in the html-document accordingly.
*/
Dagaz.View.flipBoard = function() {
	Dagaz.View.boardIsFlipped = Dagaz.View.getViewExt().flipBoard();
	if (document.getElementById( "flipboard") !== null) {
		if (Dagaz.View.boardIsFlipped !== null) {
			if (Dagaz.View.boardIsFlipped) {
				flipboard.innerHTML = "Unflip board";
			} else {
				flipboard.innerHTML = "Flip board";
			}
		}
	}
}


/*	View2D_Ext.setAltBoard( ib)
	input	ib		integer: the index into this.altboard
	returns the resulting alternative board index or null if out of range (no change)

	Replaces the viewboard resource with an alternative one, if present.
*/
View2D_Ext.prototype.setAltBoard = function( ib) {
	if (ib < 0 || ib >= this.altboard.length) return null;
	view = this.view;
    if (_.isUndefined( view) || _.isUndefined( view.reInit)) return null;
	
	if (view.controller.isReady()) {
		if (this.viewboard[ 0] !== this.altboard[ ib]) {
			this.viewboard[ 0] = this.altboard[ ib];

			//	only take the things pertaining to the view
			view.reInit( view.controller.getBoard());
			view.markPositions( Dagaz.View.markType.TARGET, []);
		}
		return ib;
	}
	else {
		return null;
	}
}

Dagaz.View.setAltBoard = function( ib) {
	Dagaz.View.getViewExt().setAltBoard( ib);
}


/*	View2D_Ext.prototype.toggleShowDrops()
	
	Toggles the show-drops option between true and all.
	returns the new value 
	
	Unfortunately, the display isn't updated to reflect the change; 
	only after a move or undo does it have effect :-(
*/
View2D_Ext.prototype.toggleShowDrops = function() {
	view = this.view;
	if (Dagaz.Model.showDrops == -2) {	//	all
		Dagaz.Model.getDesign().checkVersion( "show-drops", "true");
	} else {	//	true or false
		Dagaz.Model.getDesign().checkVersion( "show-drops", "all");
	}
// doesn't work for this
//	view.reInit( view.controller.getBoard());
//	view.markPositions(Dagaz.View.markType.TARGET, []);
	
	return Dagaz.Model.showDrops;
}

/*	Dagaz.View.toggleShowDrops()
	procedure
	
	Toggles the show-drops option between true and all.
	adjusts the toggler element in the html-document accordingly.
*/
Dagaz.View.toggleShowDrops = function() {
	if (Dagaz.View.getViewExt().toggleShowDrops() == -2) {	//	now: all
		if (document.getElementById( "showDrops") !== null) showDrops.innerHTML = "hide all drops";
	} else {	//	true or false
		if (document.getElementById( "showDrops") !== null) showDrops.innerHTML = "show all drops";
	}
}


/*	View2D_Ext.setAcceptMouseEvent( flag)
	input	flag	boolean
	sets the acceptMouseEvent flag
*/
View2D_Ext.prototype.setAcceptMouseEvent = function( flag) {
	if (_.isUndefined( flag)) flag = true;
	this.acceptMouseEvent = flag ? true : false;
}

/*	Dagaz.View.ignoreMouseEvent()
	returns true if mouse events should be ignored by the view/canvas
*/
Dagaz.View.ignoreMouseEvent = function() {
	return !Dagaz.View.getViewExt().acceptMouseEvent;
}


//	return number of (true) players
//	might be overridden, just in case
Dagaz.Model.getPlayersCount = function( design) {
	var plrCnt = design.getPlayersCount();
	if (plrCnt > 2) plrCnt = 2;		//	ignore dummy players - MindSports only sports solitaire and two-player games
	return plrCnt;
}


/*	Dagaz.Controller.updateMSGameInfo( isThinking)
	input	isThinking	boolean: (optional) flag to indicate AI is busy
	procedure
	
	Extends the App object to show more game info to the user.
*/
var initialToMoveText = PlayerToMoveText.innerHTML.trim();
if (!initialToMoveText) initialToMoveText = "to move";

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	
	var app = Dagaz.Controller.app;
	var viewExt = Dagaz.View.getViewExt();
	if (_.isUndefined( viewExt.piece4ToMove)
	 || _.indexOf( app.design.pieceNames, viewExt.piece4ToMove) < 0) viewExt.piece4ToMove = app.design.pieceNames[ 0];
	PlayerToMoveImage.src = app.view.piece[ app.design.playerNames[ app.board.player] + " " + viewExt.piece4ToMove].h.src;
	
	//	show comment from previous ply
	var firstBoard = Dagaz.Model.getBoardExt( app.board).firstBoard;
	//	here's the proper way to test whether a variable is declared, without throwing a reference error if not
	if (typeof commentTicker !== 'undefined' && commentTicker !== null) {
		commentTicker.changeMessage( firstBoard.parent != null ? Dagaz.Model.getBoardExt( firstBoard.parent).plyComment : commentTicker.initialComment);
	}
	//	set lastMoved[] to all target positions from previous ply
	viewExt.lastMoved = firstBoard.parent !== null ? Dagaz.Model.getBoardExt( firstBoard.parent).allTargets : [];

	if (document.getElementById( "turnnumber") != null) {
		var plrCnt = Dagaz.Model.getPlayersCount( app.design);
		var turnnr = ((Dagaz.Model.getBoardExt( app.board).ply + (plrCnt-1)) / plrCnt) | 0;
		if (turnnumber.nodeName == "INPUT") {
			turnnumber.value = turnnr;
//	??		turnnumber.max = Dagaz.Model.maxSetupSelector;
		}
		else {		//	assume SPAN or DIV or such
			turnnumber.innerHTML = turnnr;
		}
	}
	
	if (app.isDone()) {
		Dagaz.Controller.getSessionManager().updateButtons();
		Dagaz.Controller.getSessionManagerExt().updateButtons();
	}
	if (app.board.isGameConcluded) {
		viewExt.setAcceptMouseEvent( false);
		//	don't play any further; (not anymore: for interactive play, this prevents any change in previous moves too)
		if (app.doneMessage) {
			PlayerToMoveText.innerHTML = app.doneMessage;
		}
	}
	else {
		PlayerToMoveText.innerHTML = !isThinking ? initialToMoveText : "thinks...";
		
		//	for play with ms-presentation or ms-players-section the acceptMouseEvent setting has been determined before, 
		//	which allows replaying the last move(s) - that's OK
		//	and that's why it must not be enabled here indiscriminately.
//		//	so check the flag (raised by ms-presentation or ms-players-section)
//		if (!viewExt.setAME_handled)	viewExt.setAcceptMouseEvent( true);		//	for interactive play
		//	so let other scripts have a chance to determine whether a mouse event will be accepted
//	the check for setAME_handled is temporary, until all peoples caches are refreshed with the latest scripts (that don't define setAME_handled anymore)
//	it is still possible some people get the wrong setting, when their cache holds older ms-* scripts alongside this latest mindsports-manager
/*		if (!viewExt.setAME_handled) */
			viewExt.setAcceptMouseEvent( Dagaz.Controller.acceptMouseEventDuringPlay);
	}
}

Dagaz.Controller.acceptMouseEventDuringPlay = true;		//	for interactive play - can be dynamically set (by ms-presentation or ms-players-section)


/*	View2D_Ext.setPiece4ToMove( typname)
	input	typname		string: piece type name
	
	Sets the piece type displayed for the "to move" indicator
*/
View2D_Ext.prototype.setPiece4ToMove = function( typname) {
	this.piece4ToMove = typname;
}

//	override to mark previous moves
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	Dagaz.View.getViewExt( view).drawLastMoved( ctx);
	showMarks( view, ctx);
}


//	generic copy of View2D.prototype.drawKo(ctx)
//	draws the image of markName on given positions, optionally with given transparency (alpha)
View2D_Ext.prototype.drawMarkers = function( ctx, markName, positions, alpha) {
	if (!_.isUndefined(this.view.piece[ markName]) && (positions.length > 0)) {
		var piece = this.view.piece[ markName];
		
		if (!_.isUndefined( alpha)) {
			//	override ctx's alpha, temporarily
			ctx.save();					
			ctx.globalAlpha = alpha;
		}
		
		_.each( positions, function(pos) {
			var p = this.pos[pos];
			var x = p.x + ( (p.dx - piece.dx) / 2 | 0);
			var y = p.y + ( (p.dy - piece.dy) / 2 | 0);
			ctx.drawImage( piece.h, x, y, piece.dx, piece.dy);
		}, this.view);
		
		if (!_.isUndefined( alpha)) {
			ctx.restore();
		}
	}
}

View2D_Ext.prototype.drawLastMoved = function( ctx) {
	this.drawMarkers( ctx, "LastMovedMarker", this.lastMoved);
}

//	adds an img-tag to the html, provided the given id is not already present
//	input relURL is relative to the location of the script calling this while loading(!) - typically <game>.js (was: relative to Dagaz.scriptRoot)
//	introduced for loading LastMovedMarker img
Dagaz.View.loadImg = function( imgID, relURL) {
	if (document.getElementById( imgID) === null) {
		var scripts = document.getElementsByTagName('script');
		var imgLoc = scripts[ scripts.length -1].src.replace(/[^\/]+js$/, relURL);
		document.write( "<img id='" + imgID + "' style='display:none' src='" + imgLoc + "'>");		
	}
}


/*	<constructor>( board)
	input	board	ZrfBoard object
	procedure (returns nothing); new View2D_Ext(view) returns the View2D_Ext-object
	
	Creates and initializes a ZrfBoard extensions.
	
	The idea is that this represents a ply (= player's turn)
	and that each board will hold a reference (in the values[] list) to this.
	All boards in the same ply will point to the same this.
*/
function ZrfBoard_Ext( board, ply) {
	this.firstBoard = board;
	this.ply = _.isUndefined( ply) ? 0 : ply;
	this.plyComment = "";
	this.allTargets = [];
}

const boardExt_key = "boardExt";

/*	Dagaz.Model.getBoardExt( board)
	input	board	ZrfBoard object
	
	returns given board's boardExt, creating a new ZrfBoard_Ext when not present.
*/
Dagaz.Model.getBoardExt = function( board) {
	if (_.isUndefined( board) || board === null) return null;
	var boardExt = board.getValue( boardExt_key);
	if (boardExt === null) {
		boardExt = new ZrfBoard_Ext( board);
		board.setValue( boardExt_key, boardExt);
	}
	return boardExt;
}

/*	ZrfBoard_Ext.incrementPly()
	increments this' ply and sets the corresponding comment, if present as an old-style Java param.
	returns the resulting ply.
*/
ZrfBoard_Ext.prototype.incrementPly = function() {
	this.ply += 1;
	
	var paramName = Dagaz.Model.getDesign().playerNames[ 1 + (this.ply + 1) % 2] + "_" + Math.floor( (this.ply + 1) / 2) + "_comment";
	var comElm = document.querySelector("param[name=" + paramName + "]");
	this.plyComment = comElm !== null ? comElm.value : "";
	
	return this.ply;
}


//	Dagaz.Model.compositeMove = "skip-turn";		//	was default, but old trick won't be used much more
Dagaz.Model.isSkipTurnComposite = false;		//	(new) default, so set to true in old skip-turners and games with forced pass 
												//			(for the latter it's set automatically in zrf-model-mod.js)

/*	Dagaz.Model.isTurnContinuation( board)
	input	board	ZrfBoard object
	returns true if the given board expects a continuation move of/in a player's turn
*/
Dagaz.Model.isTurnContinuation = function( board) {
	return (board.parent !== null && board.parent.player == board.player)		//	regular partial moves in a turn
			//	or skip-turn trick: previous move was a pass by opponent and the move before was mine, so still my turn 
			//						unless two passes in a row
			|| (Dagaz.Model.isSkipTurnComposite
				&& (board.move && board.move.isPass() && board.parent.player != board.player
					&& board.parent.move && board.parent.parent.player == board.player) 
				&& (!board.parent.move.isPass()));
}
/*
//	The (old) logic above should be extended to take into account multiple partial moves
//	that are all forced passes. (reason: Goma)
//	However, this new logic needs to be incorporated into Dagaz.Model.Extension() too - LATER (if at all)
//	For now: in Goma, let the player lose when he can't move at all (a situation not addressed in the rules on 27-10-2025)
//			Luckily, Christian agrees.
Dagaz.Model.isTurnContinuation = function( board) {

	if (board.parent !== null && board.parent.player == board.player) return true;		//	regular partial moves in a turn

	if (board.parent === null || !Dagaz.Model.isSkipTurnComposite) return false;		//	no previous board or not isSkipTurnComposite
	
	//	skip-turn trick: (all) previous move(s) by opponent was a pass, so still my turn (unless two passes in a row)
	var player = board.player;
	var isCont = board.move.isPass();	//	by opponent (implied by previous logic)
	var prevBrd = board.parent;
	while (isCont && prevBrd.move && prevBrd.parent.player != player) {	//	defined move implies defined parent
		isCont &= prevBrd.move.isPass();
		prevBrd = prevBrd.parent;
	}
	if (isCont && prevBrd.move) {
		//	so the full previous turn of the opponent is a pass
		//	now check if my full previous turn was also a pass - if so: no turn continuation
		var myFullPassTurn = prevBrd.move.isPass();	//	by me (implied by previous logic)
		prevBrd = prevBrd.parent;
		while (myFullPassTurn && prevBrd.move && prevBrd.parent.player == player) {
			myFullPassTurn &= prevBrd.move.isPass();
			prevBrd = prevBrd.parent;
		}
		isCont &= !myFullPassTurn;	//	don't continue turn if my (full) move before was all passes too
	}
	return isCont;
}
*/

/*	use the Extension option to properly populate the boardExt of board, before CheckInvariants
	this means (!)
		the skip-turn trick needs to use the Extension option too, or ply counting (and comment presentation) will be off !

		No problem anymore:
			Even then, ply counting still only works properly when the zrf code results in a forced pass.
			So NOT when failing moves in game-extension or game-invariant results in a forced pass (!!),
			since - on running the code below - board.moves still holds those failed moves.
			This problem still exists on loading a game with quick-load, since a saved pass will trigger full moves generation.
		
			(only, afaik) MacBeth, Renegado and Othello break the condition that the zrf code results in a forced pass.
		
			Solved by counting non-failed moves here, and taking option "pass turn forced" into account.
		Still have to override Extension() though, when using the skip-turn trick (including failing for forced-pass!)!
		
			New (?) problem with the ending when "pass turn forced": 
			the loaded double pass isn't seen by the app as the end and two additional passes are generated (every time the game reaches the end undoing/redoing!)
			The issue immediately after load has been tackled in app script(s), so the last comment is shown - NOT solved in MacBeth, Othello and others!.
			Unfortunately, the issue re-appears after undo/redo! :-(
			Solved completely by the isGameConcluded check below.
*/
var Extension = Dagaz.Model.Extension;

Dagaz.Model.Extension = function( board) {
	var design = Dagaz.Model.getDesign();

	var boardExt = Dagaz.Model.getBoardExt( board);

	if (boardExt !== null) {
		if (boardExt.ply == 0) {
//			boardExt.ply = 1;
			boardExt.incrementPly();
		}
		else {			
			if (Dagaz.Model.isTurnContinuation( board)) {
				//	current board still belongs to the same ply as previous board, so do nothing
				//	?? except correcting the parent's board extension ?? no need
			}
			else {	//	next ply (unless, on "skip-turn", the board holds a single pass move (or none with "pass turn forced"): so no correcting needed)
//				var validMovesCnt = _.reduce( board.moves, function( memo, move) { return move.failed ? memo : (memo + 1); }, 0);
				if (!(Dagaz.Model.isSkipTurnComposite && 
						(	(board.moves.length == 1 && board.moves[ 0].isPass())	//	original skip-turn trick, or when the zrf code results in a forced pass
						 || (Dagaz.Model.passTurn == 2 
						 		&& ((_.reduce( board.moves, function( m, move) { return move.failed ? m : (m + 1); }, 0) == 0	//	game-Extension() failed all zrf-generated moves
										//	about to do a forced pass: do not continue turn (= increase ply) if previous move also was a pass
										&& (_.isUndefined(board.move) || !board.move.isPass())
									)
									//	don't increase ply when previous(!) board is concluded - makes the last comment show properly
									||	(boardExt.firstBoard.isGameConcluded)		//	might be right for non-pass-forced games too (?)
								)
						 	)
						)
					 )
				   ) {
					
					//	collect all targets (and starts) for finished ply before setting new boardExt
					boardExt.allTargets = [];
					if (board.parent !== null) {
						var prevFirstBoard = Dagaz.Model.getBoardExt( board.parent).firstBoard;
						for (var brd = board ; brd != prevFirstBoard ; brd = brd.parent) {
							if (brd.move
								&& brd.move.actions.length > 0
								&& (_.isUndefined( Dagaz.Model.isPass) || !Dagaz.Model.isPass( brd.move, brd.parent))
								) {
								var targetActions = _.filter( brd.move.actions, function( action) {
														//	exclude absence of target and moving in-place
														var notMovingInPlace = 	((action[0] === null || action[1] === null || action[0][0] != action[1][0])		//	different source and target
																			||   (action[2] === null || action[2][0] != brd.parent.getPiece( action[0][0]))		//	different resulting piece on same position
																				);
														return action[1] !== null && notMovingInPlace;
													});
								_.each( targetActions, function( action) { 
									if (Dagaz.View.markLastTo) boardExt.allTargets.push( action[1][0]);
									if (Dagaz.View.markLastFrom && action[0] !== null) boardExt.allTargets.push( action[0][0]);
								});
							}
						}
						boardExt.allTargets = _.uniq( boardExt.allTargets);
					}
					
					//	create a new boardExt with incremented ply and attach to this board
					boardExt = new ZrfBoard_Ext( board, boardExt.ply);
					boardExt.incrementPly();
					board.setValue( boardExt_key, boardExt);
				}
			}
		}
	}
	Extension(board);
}


//	returns all valid positions (from board-zone), assuming it's the same for all players
Dagaz.Model.getAllBoardPositions = function( design) {
	if (_.isUndefined( design.allBoardPositions)) {
		var iBoardZone = design.getZone( "board-zone");
		design.allBoardPositions = iBoardZone === null ? design.allPositions() : Array.from( design.zonePositions( iBoardZone, 1));
	}
	return design.allBoardPositions;
}


//	returns the reserve of piece type for (given or board's) player
//		or null if it doesn't exist
Dagaz.Model.getReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return board.reserve[piece][player];
		}
	}
	return null;
}


/*	because the mousewheel event doesn't get released nicely when going off the board sideways
	we make sure the killed positions (typically: of a hex board) are ignored here
	it assumes all live positions are collected in 'board-zone', and are the same for all players
*/
var inRect = Dagaz.View.inRect;

Dagaz.View.inRect = function(view, pos, x, y) {
	var design = Dagaz.Model.getDesign();
	var brdZone = design.getZone( "board-zone");
	if (brdZone === null || design.inZone( brdZone, 1, pos))	//	it doesn't matter which player
		return inRect(view, pos, x, y);
	else
		return false;
}


/*	Dagaz.Model.getBoardVariantFolder( subFolderPattern)
	
	returns the subfolder part, like "/15x15", in which the images of the current board variant are located.
	(same as in GameScripts.js)
	
	subFolderPattern is used to derive it from the 'board'-location 
*/
Dagaz.Model.getBoardVariantFolder = function( subFolderPattern) {
	var rx = new RegExp( '(.*\/)(' + subFolderPattern + ')(\/[^\/]*)');
	var brdVar = document.getElementById( "Board").src.replace( rx, "$2");		//	find subfolder name
	brdVar = brdVar.replace( document.getElementById( "Board").src, "");	//	empty if previous didn't replace anything: default variant
	if (brdVar != '') brdVar = '/' + brdVar;
	return brdVar;
}

Dagaz.Model.getRulesVariant = function() {
	var ruleVar = '';
	var ruleVarElem = document.getElementById( "initGameRules");		//	find input element
	if (ruleVarElem !== null) ruleVar = ruleVarElem.value;
	return ruleVar;
}


/*	trying to make (friend? <dir>), (not-friend? <dir>) or (last-to? <dir>) work - see Dagaz-notes.
	the trick is not to end generating moves when going off-board, but continue with a proper result for the test that follows.
	(last-to? <dir>) -> false 
	we need to extend zrf-model and create a custom zrf function
	
	for (empty? <dir>) we need another result when going off-board:
	(empty? <dir>) -> true
	
	Note: the proper result depends on the game logic.
	(empty? <dir>) -> false		is required when looking for an empty spot to go to, like in Congo
*/

var function_ZRF_NAVIGATE_PRETEST	= function(gen, offBoardResult) {
   if (gen.stack.length == 0) {
       return null;
   }
   var dir = gen.stack.pop();
   var player = gen.board.player;
   var pos = gen.pos;
   if (pos === null) {
       return null;
   }
   pos = gen.design.navigate(player, pos, dir);
   if (pos === null) {
//       return null;
		gen.stack.push( offBoardResult);	//	pre-put result (false, true) of next test-command (assumed resp. friend?, empty?) on the stack
		return 1;				//	skip next test-command in move template commands list
   }
   if (pos < gen.design.positions.length) {
      gen.pos = pos;
      return 0;
   } else {
      return null;
   }
}

Dagaz.Model.ZRF_NAVIGATE_PRETEST_false  = _.max( _.keys( Dagaz.Model.functions)) + 1;
Dagaz.Model.ZRF_NAVIGATE_PRETEST_true  = Dagaz.Model.ZRF_NAVIGATE_PRETEST_false + 1;

Dagaz.Model.functions[Dagaz.Model.ZRF_NAVIGATE_PRETEST_false] = function(gen) {
	return function_ZRF_NAVIGATE_PRETEST( gen, false);
}

Dagaz.Model.functions[Dagaz.Model.ZRF_NAVIGATE_PRETEST_true] = function(gen) {
	return function_ZRF_NAVIGATE_PRETEST( gen, true);
}


//	*** *** *** some general utility functions *** *** ***

//	from https://stackoverflow.com/questions/60226845/reverse-bits-javascript
//	returns the reverse order of the rightmost bitCnt bits of given integer n
Dagaz.Util.reverseBits = function( n, bitCnt) {
  if (bitCnt > 32) {
    throw Error( "Bit manipulation is limited to <= 32 bit numbers in JavaScript.");
  }

  let result = 0;
  for (let i = 0; i < bitCnt; i++) {
    result |= ((n >> i) & 1) << (bitCnt - 1 - i);
  }

  return result >>> 0; // >>> 0 makes it unsigned even if bit 32 (the sign bit) was set
}


})();
