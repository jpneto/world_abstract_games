(function() {

Dagaz.Model.DETAIL_MOVE_DESCRIPTION = false;

var sessionManager = null;

function SessionManager(controller) {
  this.controller = controller;
  this.states = [];
}

Dagaz.Controller.getSessionManager = function(controller) {
  if (sessionManager === null) {
      sessionManager = new SessionManager(controller);
  }
  return sessionManager;
}

var getName = function() {
  var str = window.location.pathname.toString();
  var result = str.match(/\/([^.\/]+)\./);
  if (result) {
      return result[1].replace("-board", "").replace("-ai", "");
  } else {
      return str;
  }
}

var badName = function(str) {
  var result = str.match(/[?&]game=([^&*]*)/);
  if (result) {
      return result[1] != getName();
  } else {
      return true;
  }
}

var getCookie = function() {
  var result = localStorage.getItem('dagaz.session');
  if (result) {
      if (badName(result)) return "";
      return "?session=" + result;
  } else {
      return "";
  }
}

SessionManager.prototype.aiPresent = function() {
  return this.controller.getAI() !== null;
}

/*	SessionManager.loadButtonImg( butID, relUrl) 
	input	butID	element ID of <a> enclosinf the img
			relUrl	relative (to Dagaz.scriptRoot) url of img file

	EvZ: load button image from script, to make it root independent
		doesn't change anything if img.src is already set.
*/
SessionManager.prototype.loadButtonImg = function( butID, relUrl) {
	var x = document.querySelector("#" + butID + " img");
	if (x !== null && x.src == "") {
		x.src = Dagaz.scriptRoot + relUrl;
	}
}

SessionManager.prototype.updateButtons = function() {
  var stillRunning = !this.controller.isDone();			//	EvZ: hide buttons when done
  if (stillRunning && !_.isUndefined(this.current) && !_.isUndefined(this.current.parent)) {
	  this.loadButtonImg( "undo", "images/undo.png");
      undo.style.display = "inline";
  } else {
      undo.style.display = "none";
  }
  if (stillRunning && !_.isUndefined(this.current) && !_.isUndefined(this.current.current)) {
	  this.loadButtonImg( "redo", "images/redo.png");
      redo.style.display = "inline";
  } else {
      redo.style.display = "none";
  }
}

Dagaz.Model.playerToSaveString = function(player) {
//	EvZ: let player string be first character of its name
  return Dagaz.Model.getDesign().playerNames[ player].charAt(0);
}

/*	Dagaz.Model.pieceToSaveString( piece)
	input	piece	ZrfPiece object
	returns a string representation of the piece('s type)
	
	default: first character of the piece's type name
	override if something else is required, e.g. when the first character isn't unique
*/
Dagaz.Model.pieceToSaveString = function( piece) {
  return piece.getType().charAt(0);
}

//	flag to include promotion indicator in saved move string if set to true
Dagaz.Model.saveDroppedType = false;		//	default: don't include dropped type indicator
Dagaz.Model.savePromotion = false;		//	default: don't include promotion indicator
Dagaz.Model.saveCaptures = false;		//	default: don't include captures - but Fanorona needs it

//	can be overridden
Dagaz.Model.isActualPromotion = function( befPce, aftPce) {
	return befPce.type != aftPce.type;
}

/*	Dagaz.Model.moveToSaveString( move, board, upToAction)
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
			upToAction	(optional) integer: highest actions index that will be included in the string
													ignoring capture actions when not Dagaz.Model.saveCaptures
	returns a string representing the given move (in the context of the given board)

	EvZ: introduced optional board param 
		also introduced optional param upToAction
		
		generalized saving promotion too
		while preventing that _every_ move gets a 'promotion' indicator tacked on, which often isn't necessary
*/
Dagaz.Model.moveToSaveString = function(move, board, upToAction) {		//	EvZ: name modified to keep original Dagaz.Model.moveToString() available
  var r = "";
  var actionsBefore = move.actions.length;
  if (!_.isUndefined( upToAction)) actionsBefore = Math.min( move.actions.length, upToAction + 1);
  var part, xpart = -1;
  for (var i = 0; i < actionsBefore; i++) {
  		part = move.actions[i][3];		//	assuming the actions are neatly ordered by part
       if (move.actions[i][1] !== null) {
			if (r != "") {
			   r = r + "-";
			}
			if (Dagaz.Model.saveDroppedType && !_.isUndefined( board)) {	//	optional
				if (move.actions[i][0] === null && move.actions[i][1] !== null && move.actions[i][2] !== null) {	//	true drop
					var pce = move.actions[i][2][0];
					if (pce !== null) {
						r = r + Dagaz.Model.pieceToSaveString( pce) + "";
					}
				}
			}
			if (move.actions[i][0] !== null) {
			   r = r + Dagaz.Model.posToString(move.actions[i][0][0]);
           } else if (Dagaz.Model.DETAIL_MOVE_DESCRIPTION && (move.actions[i][2] !== null)) {
               r = r + Dagaz.Model.pieceToSaveString( move.actions[i][2][0]) + " ";
			}
			if (move.actions[i][1] !== null) {
			   r = r + Dagaz.Model.posToString(move.actions[i][1][0]);
			}
			if (Dagaz.Model.savePromotion && !_.isUndefined( board)) {	//	optional
				if (move.actions[i][0] !== null && move.actions[i][2] !== null) {
					//	now see if it's an actual promotion; if not then don't include a promotion indicator
					var pce = board.getPiece( move.actions[i][0][0]);
					if (pce !== null && Dagaz.Model.isActualPromotion( pce, move.actions[i][2][0])) {
						r = r + ":" + Dagaz.Model.pieceToSaveString( move.actions[i][2][0]);
					}
				}
			}
       }
       else {	//	to-pos is null
		   if (Dagaz.Model.saveCaptures && move.actions[i][0] !== null) {
				if (part != xpart) {		//	only include 'x' once for each part
					r += 'x';
					xpart = part;
				}
				r += Dagaz.Model.posToString(move.actions[i][0][0]);
		   }
		   else {	//	ignore this (unsaved) action when looking upToAction
		    	if (actionsBefore < move.actions.length) actionsBefore++;
		   }
       }
  }
  return r;
}

/*	EvZ: original
Dagaz.Model.playerToString = function(player) {
  if (player == 1) {
      return "W";
  } else {
      return "B";
  }
}

Dagaz.Model.moveToString = function(move) {
  var r = "";
  for (var i = 0; i < move.actions.length; i++) {
       if (move.actions[i][1] !== null) {
           if (r != "") {
               r = r + "-";
           }
           if (move.actions[i][0] !== null) {
               r = r + Dagaz.Model.posToString(move.actions[i][0][0]);
           } else if (Dagaz.Model.DETAIL_MOVE_DESCRIPTION && (move.actions[i][2] !== null)) {
               r = r + move.actions[i][2][0].toString() + " ";
           }
           if (move.actions[i][1] !== null) {
               r = r + Dagaz.Model.posToString(move.actions[i][1][0]);
           }
       }
  }
  return r;
}
*/

SessionManager.prototype.save = function() {
  if (_.isUndefined(this.current) || _.isUndefined(this.current.board)) return null;
  var states = [];
  var board  = this.current.board;
  while (board.parent !== null) {
      states.push(board);
      board = board.parent;
  }
  var r = "(";
  while (states.length > 0) {
      var board = states.pop();
      r = r + ";" + Dagaz.Model.playerToSaveString(board.parent.player);			//	EvZ: my method
      r = r + "[" + Dagaz.Model.moveToSaveString(board.move, board.parent) + "]";	//	EvZ: ditto, with added board param
  }
  r = r + ")";
  return r;
}

SessionManager.prototype.locateMove = function(board, notation) {
//	V: replaced by other way to allow loading moves with promotion (choices)
//  board.generate(Dagaz.Model.getDesign());
//  for (var i = 0; i < board.moves.length; i++) {
//       if (Dagaz.Model.moveToSaveString( board.moves[i]) == notation) {
//           return board.moves[i];
//       }
//  }
  var ctx = Dagaz.AI.createContext(Dagaz.Model.getDesign());
  
  if (Dagaz.Model.skipMovesGenerationOnLoad) {		//	EvZ: to be specified in/for a specific game (like Storisende)
  		board.skipMovesGenerationOnLoad = function( design, brd, pos) {		//	set up skipper (see zrf-model-mod.js)
												return Dagaz.Model.skipMovesGenerationOnLoad( design, brd, pos, notation);
											}
  }
  if (Dagaz.Model.skipDropsGenerationOnLoad) {		//	EvZ: to be specified in/for a specific game (like Keil)
  		board.skipDropsGenerationOnLoad = function( design, brd, pos) {		//	set up skipper (see zrf-model-mod.js)
												return Dagaz.Model.skipDropsGenerationOnLoad( design, brd, pos, notation);
											}
  }
  
  var moves = Dagaz.AI.generate(ctx, board);			//	EvZ: I guess this writes out all possible promotions
  
  if (board.skipMovesGenerationOnLoad) delete board.skipMovesGenerationOnLoad;	//	EvZ: cleanup skipper
  if (board.skipDropsGenerationOnLoad) delete board.skipDropsGenerationOnLoad;	//	EvZ: cleanup skipper
  
  for (var i = 0; i < moves.length; i++) {
       if (Dagaz.Model.moveToSaveString( moves[i], board) == notation) {	//	EvZ: added board param
           return moves[i];
       }
  }
  return null;
}

SessionManager.prototype.load = function(sgf) {
  if (_.isUndefined(Dagaz.Model.parseSgf)) return false;
  var res = Dagaz.Model.parseSgf(sgf);
  this.states = [];
  delete this.current;
  var board = Dagaz.Model.getInitBoard();
  this.addState(Dagaz.Model.createMove(), board);
  for (var i = 0; i < res.length; i++) {
       var p = res[i].name;
       if (p != Dagaz.Model.playerToSaveString(board.player)) return false;
       if (res[i].arg.length != 1) return false;
       var move = this.locateMove(board, res[i].arg[0]);
       if (move === null) return false;
       board = board.apply(move);
       this.addState(move, board);
  }  
  this.controller.setBoard(board, true);
  return true;
}

//	EvZ: demonstration method, really
Dagaz.Controller.loadSGF = function() {
  if (document.getElementById( "SGF") == null) return;		//	EvZ
  var sm = Dagaz.Controller.getSessionManager();
  sm.load(SGF.value);
  sm.updateButtons();
}

//	EvZ: demonstration method, really
Dagaz.Controller.saveSGF = function() {
  if (document.getElementById( "SGF") == null) return;		//	EvZ
//  SGF.innerHTML = Dagaz.Controller.getSessionManager().save();		//	EvZ: wrong
  SGF.value = Dagaz.Controller.getSessionManager().save();
}

SessionManager.prototype.addState = function(move, board) {
  var current = {
      move:   move,
      board:  board,
      states: []
  };
  if (!_.isUndefined(this.current)) {
      current.parent = this.current;
      for (var i = 0; i < this.current.states.length; i++) {
           if (this.current.states[i].move.toString() == move.toString()) {
               this.current.current = this.current.states[i];
               this.current = this.current.states[i];
               return;
           }
      }
      this.current.states.push(current);
      this.current.current = current;
  } else {
      this.states.push(current);
  }
  this.current = current;
  if (Dagaz.Controller.persistense == "session") {
      var str = Dagaz.Controller.getSessionManager().save();
      if (str == "()") return;
      str = str + "&game=" + getName();
      localStorage.setItem('dagaz.session', str);
  }
  // DEBUG:
  Dagaz.Controller.saveSGF();
}

Dagaz.Controller.addState = function(move, board) {  
  var sm = Dagaz.Controller.getSessionManager();
  sm.addState(move, board);
  sm.updateButtons();
}

Dagaz.Controller.pushState = function(move, board) {
  var sm = Dagaz.Controller.getSessionManager();
  if (!_.isUndefined(sm.current) && _.isUndefined(sm.current.current)) {
      board.generate();
      sm.current.current = {
          parent: sm.current,
          move:   move,
          board:  board,
          states: []
      };
      sm.current.states.push(sm.current.current);
      sm.updateButtons();
  }
}

Dagaz.Controller.noRedo = function() {
  var sm = Dagaz.Controller.getSessionManager();
  return !_.isUndefined(sm.current) && _.isUndefined(sm.current.current);
}

var noMoves = function(board) {
  if (!_.isUndefined(Dagaz.Controller.skip)) {
      if (Dagaz.Controller.skip(board)) {
          return true;
      }
  }
  if (!board.moves) return true;		//	EvZ
  for (var ix = 0; ix < board.moves.length; ix++) {
       if (!board.moves[ix].isPass()) return false;
  }
  return true;
}

SessionManager.prototype.redo = function(board) {
  if (_.isUndefined(this.current) || _.isUndefined(this.current.current)) return null;
  this.current = this.current.current;
  console.log("redo");
  return this.current.board;
}

var isRandom = function(board) {
  var design = Dagaz.Model.getDesign();
  if (_.isUndefined(design.turns)) return false;
  if (_.isUndefined(design.turns[board.turn])) return false;
  return design.turns[board.turn].random;
}

Dagaz.Controller.redo = function() {
  var sm = Dagaz.Controller.getSessionManager();
  if (_.isUndefined(sm.current) || !sm.controller.isReady()) return;
  var current = sm.current;
  var board   = sm.redo();
  if (board === null) return;
  if (!_.isUndefined(sm.controller.setMove) && Dagaz.Model.animateRedo && sm.current && !sm.current.current) {
      sm.controller.setMove(board.move);
  } else {
      if (_.isUndefined(sm.controller.setBoard)) return;
      while ((sm.aiPresent() && (board.player != current.board.player) && sm.current.current) || noMoves(board) || isRandom(board)) {
         if (_.isUndefined(sm.current.current)) break;
         var b = sm.redo();
         if (b === null) {
             sm.current = current;
             return;
         }
         board = b;
      }
      if (!_.isUndefined(Dagaz.Controller.play)) {
          Dagaz.Controller.play(Dagaz.Sounds.page);
      }
      sm.controller.setBoard(board);
  }
  sm.updateButtons();
}

SessionManager.prototype.undo = function() {
  if (_.isUndefined(this.current) || _.isUndefined(this.current.parent)) return null;
  this.current = this.current.parent;
  console.log("undo");
  return this.current.board;
}

Dagaz.Controller.undo = function() {
  var sm = Dagaz.Controller.getSessionManager();
  if (_.isUndefined(sm.current) || _.isUndefined(sm.controller.setBoard) || !sm.controller.isReady()) return;
  var current = sm.current;
  var board   = sm.undo();
  if (board !== null) {
      while ((sm.aiPresent() && (board.player != current.board.player) && board.parent) || noMoves(board) || isRandom(board)) {
         var b = sm.undo();
         if (b === null) {
             sm.current = current;
             return;
         }
         board = b;
      }
  }
  if (!_.isUndefined(Dagaz.Controller.play)) {
      Dagaz.Controller.play(Dagaz.Sounds.page);
  }
  sm.controller.setBoard(board);
  sm.updateButtons();
}

var clearGame = Dagaz.Controller.clearGame;

Dagaz.Controller.clearGame = function() {
   localStorage.setItem('dagaz.session', '');
   if (!_.isUndefined(clearGame)) {
       clearGame();
   }
}

Dagaz.Model.load = function(board) {
  var str = getCookie();
  var result = str.match(/session=([^&]*)/);
  if (result) {
      var sm = Dagaz.Controller.getSessionManager();
      sm.load(result[1]);
      sm.updateButtons();
  }
}

})();
