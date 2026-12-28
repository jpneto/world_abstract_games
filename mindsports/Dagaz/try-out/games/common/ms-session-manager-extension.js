(function() {

/*	Dagaz.Model.getHtmlSearch()

	returns the value of (input-)element initGameSetup

	Alternative to specifying a search-string in the url.
	This takes precedence - see common-setup-v3-mod.js - so Joomla can use its own searchstring
	However, when element "initGameSetup" isn't present, it falls back to the url's search-string
*/
Dagaz.Model.getHtmlSearch = function() {
	var srch = "";
	if (document.getElementById( "initGameSetup") != null) {
		srch = document.getElementById( "initGameSetup").value;
		if (srch != "" && srch.match( /^\?/) === null) srch = '?' + srch;		//	if doesn't begin with a ? then prepend it (standard methods depend on it)
	}
	else {
		srch = window.location.search.toString();
	}
	return srch;
}


/*	<constructor>( sessionManager)
*/
function SessionManager_Ext( sessionManager) {
  this.sessionManager = sessionManager;
  this.loadedState = null;		//	holds sm's current state after loading an SGF
  this.prevSGF = "";			//	remember the source for the load
  
  this.prevMovesElemID = Dagaz.Controller.prevMovesElemID || "prevGameMoves";	//	default (for Players Section)
  
  this.params = [];
  this.params.WAIT_FRAME = 2000;	//	2 seconds between replayed moves
}

Dagaz.Controller.getSessionManagerExt = function( controller) {
  if (_.isUndefined( Dagaz.Controller.sessionManagerExt)) {
  		if (_.isUndefined( controller)) controller = Dagaz.Controller.app;
		Dagaz.Controller.sessionManagerExt = new SessionManager_Ext( Dagaz.Controller.getSessionManager( controller));
  }
  return Dagaz.Controller.sessionManagerExt;
}


//	--- loading a saved game ---

/*	SessionManager_Ext.markLoaded()
	marks the current state
*/
SessionManager_Ext.prototype.markLoaded = function() {
      this.loadedState = !_.isUndefined(this.sessionManager.current) ? this.sessionManager.current : null;
}

/*	returns true if given current (session manager state) lies before the loadedState
*/
SessionManager_Ext.prototype.isBeforeMark = function( current) {
      if (this.loadedState === null) return false;
      if (_.isUndefined( current) || _.isUndefined( current.current)) return false;
      return current.current === this.loadedState || this.isBeforeMark( current.current);
}

/*	SessionManager_Ext.loadGameOnce()
	loads a game from an sgf-string found in the html (typically a Players Section game)
	will load only once!
	returns true if a load was succesful (now); an earlier load yields false (now)
*/
SessionManager_Ext.prototype.loadGameOnce = function() {
	var result = false;
	if (this.loadedState === null && document.getElementById( this.prevMovesElemID) != null) {
		//	initialise the game
		var prevMoves = document.getElementById( this.prevMovesElemID).value;		//	not true SGF: user turns are separated by ')('
		this.prevSGF = prevMoves.replace( /\)\(/g, "");	//	convert to proper SGF: remove those
		this.prevSGF = this.prevSGF.replace( /(\(.*\))?.*/, "$1");	//	trim off superfluous stuff (like 'Reject', esp. when there's nothing else)

//		if (this.prevSGF != "") {
//			this.sessionManager.load( this.prevSGF);
//			this.sessionManager.updateButtons();
//			this.updateButtons();
//		}
//		this.markLoaded();
		this.loadSGF( this.prevSGF);
		if (this.prevSGF) 	//	only return true if there was something to load
			result = this.loadedState !== null;
	}
	return result;
}

//	support routine: load the given SGF
SessionManager_Ext.prototype.loadSGF = function( SGF) {
	if (SGF) {
		this.sessionManager.load( SGF);
		this.sessionManager.updateButtons();
		this.updateButtons();
	}
	this.markLoaded();
}


//	--- controls ---

SessionManager_Ext.prototype.updateButtons = function() {
	var stillRunning = !this.sessionManager.controller.isDone();
		
	var current = this.sessionManager.current;
	if (stillRunning && !_.isUndefined(current) && !_.isUndefined(current.parent)) {
		this.sessionManager.loadButtonImg( "goStart", "images/goStart.png");
		goStart.style.display = "inline";
	} else {
		goStart.style.display = "none";
	}
	if (stillRunning && !_.isUndefined(current) && !_.isUndefined(current.current)) {
		this.sessionManager.loadButtonImg( "goEnd", "images/goEnd.png");
		goEnd.style.display = "inline";
	} else {
		goEnd.style.display = "none";
	}
	if (document.getElementById( "playGame") != null && document.getElementById( "pauseGame") != null) {
		if (stillRunning && !_.isUndefined(current) && (!_.isUndefined(current.current) || !_.isUndefined(current.parent))) {
			if (this.runId) { 
				this.sessionManager.loadButtonImg( "pauseGame", "images/pauseGame.png");
				pauseGame.style.display = "inline";
				playGame.style.display = "none";
			}
			else {
				this.sessionManager.loadButtonImg( "playGame", "images/playGame.png");
				playGame.style.display = "inline";
				pauseGame.style.display = "none";
			}
		} else {
			playGame.style.display = "none";
			pauseGame.style.display = "none";
		}
	}
	if (document.getElementById( "prevPly") != null && document.getElementById( "nextPly") != null) {
		if (stillRunning && !_.isUndefined(current) && !_.isUndefined(current.parent)) {
			this.sessionManager.loadButtonImg( "prevPly", "images/prevPly.png");
			prevPly.style.display = "inline";
		} else {
			prevPly.style.display = "none";
		}
		if (stillRunning && !_.isUndefined(current) && !_.isUndefined(current.current) && nextPlyExists( current)) {
			this.sessionManager.loadButtonImg( "nextPly", "images/nextPly.png");
			nextPly.style.display = "inline";
		} else {
			nextPly.style.display = "none";
		}
	}
}

//	returns true if there exists a different ply beyond the one associated with given (session-manager) current object
var nextPlyExists = function( smCurrent) {
	var curPly = Dagaz.Model.getBoardExt( smCurrent.board).ply;
	var nextPly = curPly;
	while (!_.isUndefined( smCurrent.current) && curPly == nextPly) {
		smCurrent = smCurrent.current;
		nextPly = Dagaz.Model.getBoardExt( smCurrent.board).ply;
	}
	return curPly != nextPly;
}


var redo = Dagaz.Controller.redo;

Dagaz.Controller.redo = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	if (evt && evt.altKey) {
		smx.nextPly();
	}
	else {
		redo();
	}
	smx.updateButtons();
}

var undo = Dagaz.Controller.undo;

Dagaz.Controller.undo = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	if (evt && evt.altKey) {
		smx.prevPly();
	}
	else {
		undo();
	}
	smx.updateButtons();
}


SessionManager_Ext.prototype.goEnd = function() {
	if (!Dagaz.Controller.app.isReady()) return;
	while (!Dagaz.Controller.noRedo()) {
		redo();
	}
}

/*	local noUndo()
	because SessionManager didn't create one
*/
var noUndo = function() {
	var sm = Dagaz.Controller.getSessionManager();
	return !_.isUndefined(sm.current) && _.isUndefined(sm.current.parent);
}


SessionManager_Ext.prototype.goStart = function() {
	if (!Dagaz.Controller.app.isReady()) return;
	while (!noUndo()) {
		undo();
	}
}

Dagaz.Controller.goEnd = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	smx.goEnd();
	smx.updateButtons();
}

Dagaz.Controller.goStart = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	smx.goStart();
	smx.updateButtons();
}

//	goto to the start of the next ply, or the end of current ply if there's no next ply
SessionManager_Ext.prototype.nextPly = function() {
	var app = Dagaz.Controller.app;
	if (!app.isReady()) return;
	var ply = Dagaz.Model.getBoardExt( app.board).ply;
	while (!Dagaz.Controller.noRedo()) {
		redo();
		var nextPly = Dagaz.Model.getBoardExt( app.board).ply;
		if (nextPly != ply) break;
//		ply = nextPly;				//	superfluous
	}
}

//	goto to the start of the previous ply, or the current ply if the state is halfway
SessionManager_Ext.prototype.prevPly = function() {
	var app = Dagaz.Controller.app;
	if (!app.isReady()) return;
	if (noUndo()) return;			//	if possible ...
	undo();							//	make one undo (in case we're at the start of a ply)
	var ply = Dagaz.Model.getBoardExt( app.board).ply;
	while (!noUndo()) {
		var prevPly = Dagaz.Model.getBoardExt( app.board.parent).ply;
		if (prevPly != ply) break;
		undo();
//		ply = prevPly;				//	superfluous
	}
}

Dagaz.Controller.nextPly = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	smx.nextPly();
	smx.updateButtons();
}

Dagaz.Controller.prevPly = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	smx.prevPly();
	smx.updateButtons();
}


var addState = Dagaz.Controller.addState;

Dagaz.Controller.addState = function(move, board) {  
	addState(move, board);
	Dagaz.Controller.getSessionManagerExt().updateButtons();
}

var pushState = Dagaz.Controller.pushState;

Dagaz.Controller.pushState = function(move, board) {
	pushState(move, board);
	Dagaz.Controller.getSessionManagerExt().updateButtons();
}


//	--- (re)play a game ---

var playFullTurns = false;

SessionManager_Ext.prototype.autoPlayGame = function() {
	var continuePlay = false;
	var sm = this.sessionManager;
	if (!_.isUndefined( sm.current) && sm.controller.isReady()) { 
		if (!_.isUndefined(sm.current.current)) {
			if (playFullTurns) 
				this.nextPly();
			else
				redo();
			continuePlay = true;
		}
		else 	//	at the end
			if (!this.stopAutoPlay() && !_.isUndefined(sm.current.parent)) {
				//	was not playing and not at the start
				this.goStart();
				continuePlay = true;
			}
		if (continuePlay)	this.runId = setTimeout( this.autoPlayGame.bind(this), this.params.WAIT_FRAME);
		this.updateButtons();
	}
}

//	toggle autoPlayGame
Dagaz.Controller.playGame = function( evt) {
	var smx = Dagaz.Controller.getSessionManagerExt();
	if (!smx.stopAutoPlay()) {
		playFullTurns = (evt && evt.altKey);
		smx.autoPlayGame();
	}
	else smx.updateButtons();
}


//	returns true if autoPlay was actually active
SessionManager_Ext.prototype.stopAutoPlay = function()
{	var wasPlaying = false;
	if (this.runId) { 
		clearTimeout(this.runId);
		wasPlaying = true;
		playFullTurns = false;
	}
	this.runId = null;
	return wasPlaying;
}


//	--- adding event parameter to undo/redo calls ---

//	modify the MSGameControls' a-tags
var extendMSControls = function() {
	var controlsDiv = document.getElementById( "MSGameControls");
	if (controlsDiv != null) {
		_.each( controlsDiv.getElementsByTagName( "a"), function( aElm) {
			//	make click-event available for href call; see https://stackoverflow.com/questions/1070760/javascript-href-vs-onclick-for-callback-function-on-hyperlink
			if (!aElm.onclick) {		//	defensive
				aElm.onclick = function() { evt = event;};			//	'event' is standard global variable on onclick call
				aElm.href = aElm.href.replace( "()", "(evt)");		//	weirdly, the 'evt' variable is now defined, though 'event' is not
			}
			if (_.contains( [ "undo", "redo", "playGame"], aElm.id)) {
				aElm.title += " (alt: full turn" + (aElm.id == "playGame" ? "s" : "") + ")";
			}
		});
	}
}

//	do the extend, assuming this script loads after the MSGameControls block
extendMSControls();

})();
