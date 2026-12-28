(function() {

var STATE = {
    INIT: 0,
    IDLE: 1,
    WAIT: 2,
    BUZY: 3,
    EXEC: 4,
    MENU: 5,
    DONE: 6,
    STOP: 7
};

Dagaz.Controller.AI_DELAY = 500;

var isDrag = false;
var passForced = 0;
var once = false;
var lastPosition = null;
var dropIndex = 0;
var onceGameOver = true;
//var onceOnDone = true;		//	EvZ

function App(canvas, params) {
  this.design = Dagaz.Model.getDesign();
  this.canvas = canvas;
  this.view   = Dagaz.View.getView();
  this.state  = STATE.INIT;
  if (params) {
      this.params = params;
  } else {
      this.params = [];
  }
  if (_.isUndefined(this.params.AI_WAIT)) {
      this.params.AI_WAIT = 3000;
  }
  if (_.isUndefined(this.params.WAIT_FRAME)) {
      this.params.WAIT_FRAME = 100;
  }
  if (_.isUndefined(this.params.SHOW_TARGETS)) {
      this.params.SHOW_TARGETS = true;
  }
  if (_.isUndefined(this.params.SHOW_ATTACKING)) {
      this.params.SHOW_ATTACKING = true;
  }
}

Dagaz.Controller.newGame = function() {
  if (!_.isUndefined(Dagaz.Controller.clearGame)) {
      Dagaz.Controller.clearGame();
  }
  var str = window.location.toString();
  var result = str.match(/^([^?]+)/);
  if (result) {
      str = result[1];
  }
  window.location = str;
}

var gameOver = function(text, self, player) {
  if (!Dagaz.Model.silent || (player != 0)) {
      if (!_.isUndefined(Dagaz.Controller.clearGame)) {
          Dagaz.Controller.clearGame();
      }
      alert(text);
  }
  if (Dagaz.Model.progressive) {
      if (Dagaz.Model.silent && (player != 0)) return;
      if (Dagaz.Controller.loseRefresh && (player < 0)) {
          window.location = window.location.toString();
          return;
      }
      if (Dagaz.Model.progressiveUrl !== null) {
          window.location = Dagaz.Model.progressiveUrl;
          return;
      }
      var str = Dagaz.Model.continue(self.design, self.board, window.location.toString());
      if (str !== null) {
          window.location = str;
      }
  }
}

//	EvZ: local helper
var updateMSGameInfo = function( isThinking) {
	if (Dagaz.Controller.updateMSGameInfo) {
		Dagaz.Controller.updateMSGameInfo( isThinking);
	}
}
var updateMSGameInfo_onceOnDone = _.once( updateMSGameInfo);

App.prototype.gameOver = function(text, player) {
  Dagaz.Controller.Done(this.board);
  this.view.markPositions(Dagaz.View.markType.KO, []);
  this.doneMessage = text;			//	EvZ: (re)set because some conclusion logic doesn't, while updateMSGameInfo() wants it
  this.winPlayer = player;			//		ditto
  if (onceGameOver) {
      _.delay(gameOver, 1000, text, this, player);
      onceGameOver = false;
  }
  if (Dagaz.Controller.softConclusion) {	//	EvZ: trying to allow session-interaction after game has finished
	this.board.isGameConcluded = this.isGameConcluded();
	if (this.state == STATE.DONE) {
		this.state = STATE.STOP;
		updateMSGameInfo();
	}
  }
  else {
	  if (this.board && Dagaz.Model.showLose) {
		 var captured = [];
		 _.each(this.design.allPositions(), function(pos) {
			var piece = this.board.getPiece(pos);
			if (piece !== null) {
				if ((player == 0) || 
					((player < 0) && (piece.player == -player)) ||
					((player > 0) && (piece.player != player))) {
					captured.push(pos);
				}
			}
		 }, this);
		 this.view.markPositions(Dagaz.View.markType.ATTACKING, captured);
	  }
  }
}

//	EvZ
App.prototype.isGameConcluded = function() {
	return onceGameOver == false;
}

Dagaz.Controller.createApp = function(canvas) {
  if (_.isUndefined(Dagaz.Controller.app)) {
      Dagaz.Controller.app = new App(canvas);
  }
  return Dagaz.Controller.app;
}

App.prototype.done = function() {
  if (this.state != STATE.DONE) {
      this.state = STATE.STOP;
  } else {
      if (this.doneMessage) {
          this.gameOver(this.doneMessage, this.winPlayer);
      }
  }
}

App.prototype.getStarts = function() {
  if (_.isUndefined(this.starts)) {
      if (_.isUndefined(this.list)) {
          this.starts = [];
      } else {
          this.starts = this.list.getStarts();
      }
  }
  return this.starts;
}

App.prototype.getStops = function() {
  if (_.isUndefined(this.stops)) {
      if (_.isUndefined(this.list)) {
          this.stops = [];
      } else {
          this.stops = this.list.getStops();
      }
  }
  return this.stops;
}

App.prototype.getTargets = function() {
  if (_.isUndefined(this.targets)) {
      if (_.isUndefined(this.list)) {
          this.targets = [];
      } else {
          this.targets = this.list.getTargets();
      }
  }
  return this.targets;
}

App.prototype.getDrops = function() {
  if (_.isUndefined(this.list) || (Dagaz.Model.showDrops == 0)) {
      this.drops = [];
  } else {
      if (_.isUndefined(this.drops) || (this.drops.length == 0)) {
          this.drops = this.list.getDrops( Dagaz.Controller.filterGetDrops);	//	EvZ: define filter(action) for extra restrictions - see ms-mobile-manager
      }
  }
  return this.drops;
}

App.prototype.clearPositions = function() {
  delete this.starts;
  delete this.stops;
  delete this.targets;
  delete this.drops;
  this.view.clearDrops();
}

var getPieces = function(move) {
  var r = null;
  _.each(move.actions, function(a) {
      if ((a[0] !== null) && (a[1] !== null) && (a[2] !== null) && (a[2].length > 1)) {
           r = _.map(a[2], function(piece) {
                if (Dagaz.Model.remapPromote) {
                    return piece.changeOwner(1);
                } else {
                    return piece;
                }
           }); 
      }
  });
  return r;
}

App.prototype.clarify = function(move) {
  if (!_.isUndefined(this.selected) && _.isUndefined(Dagaz.Controller.SelectPiece)) {	//	otherwise nothing selected or move-list-v1
	  //	EvZ: choose from equal movements by different resulting piece (introduced for Pylyx, used in Hanniball a.o. too)
	  if (Dagaz.Model.chooseFromEqualMoves) {
		  if (!_.isUndefined(this.list) && this.list.isDone() && !_.isUndefined(this.list.selectFromPiece)) {	//	defensive
				var tmpMove = this.list.selectFromPiece( this.selected);	//	requires move-list-v3-mod
				if (!_.isUndefined( tmpMove)) {
					move = tmpMove;
				}
		  }
	  }
	  //	the rest is (almost) original code
      for (var i = 0; i < move.actions.length; i++) {
          if ((move.actions[i][0] !== null) && (move.actions[i][2] !== null) && (move.actions[i][2].length > 1)) {
          		//	EvZ: mod & flag introduced for Xodd/Yodd tablet edition
          		if (!_.isUndefined( Dagaz.Controller.allowPromote2Anyone) && Dagaz.Controller.allowPromote2Anyone) {
					move.actions[i][2] = [ this.selected];	//	EvZ: leave the selected piece as it is
          		}
          		else {	//	default/original behavior: force piece of current player
                	move.actions[i][2] = [ this.selected.changeOwner(this.board.player) ];
         		}
               break;
          }
      }
  }
  //	EvZ: additional clarification to get the move.hints that might be given but got lost in the result of list.setPosition()
  else if (_.isUndefined(Dagaz.Controller.SelectPiece)) {	//	otherwise move-list-v1
		  //	so: nothing selected
		  if (!_.isUndefined(this.list) && this.list.isDone() && !_.isUndefined(this.list.selectFromResultMove)) {	//	defensive
				var tmpMove = this.list.selectFromResultMove( move);	//	requires move-list-v3-mod
				if (!_.isUndefined( tmpMove)) {
					move = tmpMove;
				}
		  }
  }
  return move;
}

App.prototype.setPosition = function(pos) {
  this.move = this.list.setPosition(pos);
  this.clearPositions();
  if (this.params.SHOW_TARGETS) {
      this.view.markPositions(Dagaz.View.markType.TARGET, this.getTargets());
  }
  if (this.params.SHOW_ATTACKING && Dagaz.Model.showCaptures && _.isUndefined(Dagaz.Model.getMarked)) {
      this.view.markPositions(Dagaz.View.markType.ATTACKING, this.list.getCaptures());
  }
  var pieces = getPieces(this.move);
  if (pieces !== null) {
     var popup = this.view.findPopup(pieces.length);
     if (!_.isUndefined(Dagaz.Sounds) && !_.isUndefined(Dagaz.Sounds.popup)) {
         Dagaz.Controller.play(Dagaz.Sounds.popup);
     }
     this.view.openPopup(popup, pieces);
     this.stops = this.view.getPopupPositions(popup);
     this.state = STATE.MENU;
  } else {
     this.state = STATE.EXEC;
     this.view.markPositions(Dagaz.View.markType.CURRENT, [ pos ]);
  }
  Canvas.style.cursor = "default";
}

App.prototype.boardApply = function(move) {
  this.board = this.board.apply(move);
  if (!_.isUndefined(this.view.sync)) {
      this.view.sync(this.board);
  }
  if (!_.isUndefined(Dagaz.Controller.addState)) {
      Dagaz.Controller.addState(move, this.board);
  }
}

App.prototype.mouseWheel = _.throttle( function(view, delta) {
  dropIndex += delta;
  if (dropIndex < 0) dropIndex = 0;
  var pos = this.currPos;
  this.currPos = -1;
  this.mouseLocate(view, pos);
}, 250, {trailing: false});		//	EvZ: throttle wheel event: don't handle for 250 ms, ignore possible repeat during that period.

App.prototype.mouseLocate = function(view, pos) {
  if (pos && this.currPos != pos) {
      this.getDrops();
      if ((Dagaz.Model.showDrops == -1) || (!_.isUndefined(this.drops) && (Dagaz.Model.showDrops > 0) && (this.drops.length > Dagaz.Model.showDrops))) {
          if (!_.isUndefined(this.list) && (pos.length == 1) && (_.indexOf(this.getDrops(), pos[0]) >= 0)) {
              var pieces = this.list.getDropPieces(pos[0]);
              if ((pieces !== null) && (pieces.length > 0)) {
                  if (dropIndex >= pieces.length) {
                     if (Dagaz.Controller.cyclicDropIndex){
                         dropIndex = 0;
                     } else {
                         dropIndex = pieces.length - 1;
                     }
                  }
                  this.view.setDrops(pieces[dropIndex].toString(), [ pos[0] ]);
              }
          } else {
              this.view.clearDrops();
          }
      }
      if ((this.state == STATE.IDLE) && !_.isUndefined(this.list)) {
          if (isDrag) {
              if (_.intersection(this.getStops(), pos).length > 0) {
                  Canvas.style.cursor = "pointer";
              } else {
                  Canvas.style.cursor = "move";
              }
          } else {
              if (_.intersection(this.getStarts(), pos).length > 0) {
                  Canvas.style.cursor = "pointer";
              } else {
                  Canvas.style.cursor = "default";
              }
          }
      }
      if (this.state == STATE.MENU) {
          if (_.intersection(this.getStops(), pos).length > 0) {
              Canvas.style.cursor = "pointer";
          } else {
              Canvas.style.cursor = "move";
          }
      }
  }
  this.currPos = pos;
}

App.prototype.mouseDown = function(view, pos) {
  if (this.state == STATE.MENU) {
      var positions = _.intersection(this.getStops(), pos);
      if (positions.length > 0) {
          this.selected = this.view.getSelected(positions[0]);
          if (!_.isUndefined(this.list) && !_.isUndefined(Dagaz.Controller.SelectPiece)) {
              this.move = this.list.setPiece(this.selected.changeOwner(this.board.player));
          }
          if (this.selected === null) {
              delete this.selected;
          }
          delete this.stops;
          this.view.closePopup();
          this.state = STATE.EXEC;
      }
  }
  if ((this.state == STATE.IDLE) && !_.isUndefined(this.list)) {
      var positions = _.intersection(this.getTargets(), pos);
      if (positions.length == 0) {
          positions = _.intersection(this.getStops(), pos);
      }
      if (positions.length == 0) {
          positions = _.intersection(this.getStarts(), pos);
      }
      if (positions.length > 0) {
          Canvas.style.cursor = "move";
          this.setPosition(positions[0]);
          if (this.move && this.move.isPass() && (lastPosition == positions[0])) {
              if (this.list && this.list.canPass()) {
                  var moves = this.list.getMoves();
                  if (moves.length == 1) {
                      this.boardApply(moves[0]);
                      this.state = STATE.IDLE;
                      delete this.list;
                      this.view.clearDrops();
                      lastPosition = null;
                      if (_.isUndefined(Dagaz.Model.getMarked)) {
                          this.view.markPositions(Dagaz.View.markType.ATTACKING, []);
                      }
                      this.view.markPositions(Dagaz.View.markType.CURRENT, []);
                      this.view.markPositions(Dagaz.View.markType.TARGET, []);
// EvZ: copied to exec() after a forced pass - can this.checkGoals() be removed here? No!
                      this.checkGoals();	//	EvZ: a (double) pass may finish the game (e.g. Storisende)
                      return;
                  }
              }
          }
          lastPosition = positions[0];
          isDrag = true;
      }
  }
}

App.prototype.mouseUp = function(view, pos) {
  if ((this.state == STATE.IDLE) && !_.isUndefined(this.list) && Dagaz.Model.dragNdrop) {
      var positions = _.intersection(this.getTargets(), pos);
      if (positions.length > 0) {
          this.setPosition(positions[0]);
      }
  }
  Canvas.style.cursor = "default";
  isDrag = false;
}

App.prototype.getAI = function() {
  if (_.isUndefined(this.ai)) {
      this.ai = null;
      if (this.design.isPuzzle()) {
          this.ai = Dagaz.AI.findBot("solver",  this.params, this.ai);
      } else {
          this.ai = Dagaz.AI.findBot("random",  this.params, this.ai);
          this.ai = Dagaz.AI.findBot("common",  this.params, this.ai);
          this.ai = Dagaz.AI.findBot("opening", this.params, this.ai);
      }
  }
  return this.isGameConcluded() ? null : this.ai;		//	EvZ: no ai when game is concluded
}

App.prototype.getBoard = function() {
  if (_.isUndefined(this.board)) {
      this.board = Dagaz.Model.getInitBoard();
      if (!_.isUndefined(Dagaz.Controller.addState)) {
          Dagaz.Controller.addState(Dagaz.Model.createMove(), this.board);
      }
      Dagaz.Model.Done(this.design, this.board);
  }
  return this.board;
}

App.prototype.getContext = function(player, forced) {
  if (_.isUndefined(forced) && Dagaz.AI.isFriend(1, player) && !this.design.isPuzzle()) return null;
  if (_.isUndefined(this.context)) {
      this.context = [];
  }
  if (_.isUndefined(this.context[player])) {
      this.context[player] = Dagaz.AI.createContext(this.design);
  }
  return this.context[player];
}

App.prototype.isReady = function() {
  return this.state == STATE.IDLE || this.state == STATE.STOP;		//	EvZ: added check on STOP (makes initFlip work after loading a finished game)
}

//	EvZ: added state check
App.prototype.isDone = function() {
  return this.state == STATE.DONE && !Dagaz.Controller.softConclusion;
}

App.prototype.setBoard = function(board, isForced) {
  if (this.isReady() || isForced) {
      this.board = board;
      this.view.reInit(board);
      delete this.list;
      this.clearPositions();
      this.view.markPositions(Dagaz.View.markType.TARGET, []);
  }
}

/*
//	EvZ: used for animate-redo - WARNING: clears the session history!
App.prototype.setMove = function(move) {
  if (this.state == STATE.IDLE) {
      delete this.list;
      this.boardApply(move);
      Dagaz.Model.Done(this.design, this.board);
      this.move = move;
      this.state = STATE.EXEC;
  }
}
*/

//	EvZ: added custom handler for the case that all players have done a forced pass in succession.
//		the default was always a draw
//		Note that a recent app-v2 uses flag Dagaz.Model.passForcedDraw to circumvent that 
App.prototype.allPlayersForcePassed = function() {
	this.checkGoals( 0);		//	default result: draw
}

//	EvZ: added custom handler for the case that current player has no moves after loading a game.
//		the default was always a loss
App.prototype.noMovesAfterLoad = function() {
	this.checkGoals( -1);		//	default result: current player loses
}

//	EvZ: generic app.checkGoals() handler
//	finishes the game if this.board.checkGoals() returns a non-null result or (optional) defaultResult is given
//	returns null is the game isn't finished, or the outcome (with respect to this.board.player) if it is.
App.prototype.checkGoals = function( defaultResult) {
	var g = this.board.checkGoals( this.design, this.board.player);
	if (g === null) {
		if (_.isUndefined( defaultResult)) return g;
		g = defaultResult;		//	default result when board.checkGoals() doesn't decide
	} 
	if (g == 0) {
		if (!_.isUndefined(Dagaz.Controller.play)) {
			Dagaz.Controller.play(Dagaz.Sounds.draw);
		}
		this.doneMessage = "Draw";
		this.winPlayer   = 0;
	}
	else {
		var player = this.design.playerNames[this.board.player];
		if (g > 0) {
			if (!_.isUndefined(Dagaz.Controller.play)) {
				Dagaz.Controller.play(Dagaz.Sounds.win);
			}
			this.doneMessage = player + " wins";
			this.winPlayer   = this.board.player;
		} 
		else {	//	 if (g < 0)
			if (!_.isUndefined(Dagaz.Controller.play)) {
				Dagaz.Controller.play(Dagaz.Sounds.lose);
			}
			this.doneMessage = player + " loses";
			this.winPlayer   = -this.board.player;
		}
	}
	this.state = STATE.DONE;
	Canvas.style.cursor = "default";
	this.gameOver( this.doneMessage, this.winPlayer);
	
	return g;
}


App.prototype.exec = function() {
  this.view.configure();
  if (!_.isUndefined(Dagaz.Model.load) && (Dagaz.Controller.persistense == "session")) {
      var board = Dagaz.Model.getInitBoard();
      Dagaz.Model.load(board);
      delete Dagaz.Model.load;
  }
  this.view.draw(this.canvas);
  if (this.state == STATE.STOP) {
      this.state = STATE.IDLE;
      return;
  }
  if (this.state == STATE.IDLE) {
      var ctx = this.getContext(this.getBoard().player);
      var ai  = this.getAI();
      if ((ctx !== null) && (ai !== null)) {
         ai.setContext(ctx, this.board);
         this.state = STATE.BUZY;
         if (!_.isUndefined(Dagaz.Controller.AI_DELAY)) {
             Dagaz.Controller.delayTimestamp = Date.now();
         }
         Canvas.style.cursor = "wait";
         this.timestamp = Date.now();
         once = true;
      } else {
         if (!_.isUndefined(Dagaz.AI.advisorStamp) && !_.isUndefined(Dagaz.Controller.pushState) && (ai !== null) && (Dagaz.Model.advisorWait !== null)) {
             var timestamp = Date.now();
             if (Dagaz.AI.advisorStamp === null) {
                 Dagaz.AI.advisorStamp = timestamp + Dagaz.Model.advisorWait;
             }
             if (Dagaz.Controller.noRedo() && (Dagaz.AI.advisorStamp < timestamp)) {
                 var ctx = this.getContext(this.board.player, true);
                 if (ctx !== null) {
                     ai.setContext(ctx, this.board);
                     var result = ai.getMove(ctx);
                     if (result && result.done) {
                         delete Dagaz.AI.advisorStamp;
                         console.log("Advisor: " + result.move);
                         var board = this.board.apply(result.move);
                         Dagaz.Controller.pushState(result.move, board);
                         if (!_.isUndefined(Dagaz.Sounds) && !_.isUndefined(Dagaz.Sounds.hint)) {
                             Dagaz.Controller.play(Dagaz.Sounds.hint);
                         }
                     }
                 }
             }
         }
         if (_.isUndefined(this.list)) {
             //	EvZ: (try to) load a game first
             var gameWasLoaded = false;
             if (!_.isUndefined( Dagaz.Controller.getSessionManagerExt)) {
                 gameWasLoaded = Dagaz.Controller.getSessionManagerExt( this).loadGameOnce();
             	 if (gameWasLoaded) {		//	EvZ: determine outcome after loading game
                      if (this.checkGoals() !== null) return;
             	 }
             }
             Dagaz.AI.advisorStamp = null;
             var player = this.design.playerNames[this.board.player];
             console.log("Player: " + player);
             if (!_.isUndefined(Dagaz.Model.getSetup)) {
                 console.log("Setup: " + Dagaz.Model.getSetup(this.design, this.board));
             }
             if (!Dagaz.Controller.noDropIndex) {
                 dropIndex = 0;
             }
             this.list = Dagaz.Model.getMoveList(this.board);
             //	EvZ: show more game info - after getMoveList() to get proper game comment (might be done later still)
             updateMSGameInfo();
             var ko = [];
             if (!_.isUndefined(this.board.ko)) {
                 ko = this.board.ko;
             }
             this.view.markPositions(Dagaz.View.markType.KO, ko);
             if (!_.isUndefined(Dagaz.Model.getMarked)) {
                 this.view.markPositions(Dagaz.View.markType.ATTACKING, Dagaz.Model.getMarked(this.list));
             } else {
                 if (this.params.SHOW_ATTACKING && Dagaz.Model.showCaptures) {
                     this.view.markPositions(Dagaz.View.markType.ATTACKING, this.list.getCaptures());
                 }
             }
             var drops = this.getDrops();
             if ((Dagaz.Model.showDrops == -2) || (!_.isUndefined(this.drops) && (Dagaz.Model.showDrops > 0) && (this.drops.length <= Dagaz.Model.showDrops))) {
                 if (drops.length > 0) {
                     var pieces = this.list.getDropPieces(drops[0]);
                     if ((pieces !== null) && (pieces.length > 0)) {
                         if (dropIndex >= pieces.length) {
                             if (Dagaz.Controller.cyclicDropIndex){
                                 dropIndex = 0;
                             } else {
                                 dropIndex = pieces.length - 1;
                             }
                         }
                         this.view.setDrops(pieces[dropIndex].toString(), drops);
                     }
                 }
                 this.view.invalidate();
             }
             if (this.list.isPassForced()) {
             	if (gameWasLoaded) {		//	EvZ: (probably superfluous) a forced pass immediately after load would have been saved already
             		this.list.moves = [];	//		so, in that case, forget the single forced pass
             	}
             	else {
                  if (passForced >= this.design.getPlayersCount()) {
					//	EvZ: replaced code with custom handler
                      this.allPlayersForcePassed();
//                      this.state = STATE.DONE;
//                      Canvas.style.cursor = "default";
//                      if (!_.isUndefined(Dagaz.Controller.play)) {
//                          Dagaz.Controller.play(Dagaz.Sounds.draw);
//                      }
//                      this.gameOver("Draw", 0);
                  } else {
                      this.boardApply(Dagaz.Model.createMove());
                      this.state = STATE.IDLE;
                      delete this.list;
                      this.view.clearDrops();
                      passForced++;
                      this.checkGoals();		//	EvZ: a pass may finish the game
                  }
                  return;
             	}
             }
             passForced = 0;
             if (this.list.isEmpty()) {
             	if (gameWasLoaded) {		//	EvZ: (superfluous) determine outcome when a loaded game results in an empty move list
                      this.noMovesAfterLoad();
             	}
             	else if (!this.board.isGameConcluded) {		//	EvZ: standard 'no moves' handler, when not already concluded
					 this.state = STATE.DONE;
					 Canvas.style.cursor = "default";
					 if (!_.isUndefined(Dagaz.Controller.play)) {
						 Dagaz.Controller.play(Dagaz.Sounds.lose);
					 }
					 this.gameOver(player + " loses", -this.board.player);
             	}
				return;
             }
         }
      }
  }
  if (this.state == STATE.BUZY) {
      if (once) {	//	updateMSGameInfo() before AI-wait/getMove(), 
      				//	otherwise it won't get shown in time (at start of AI-thinking)
          console.log("Player: " + player);
          if (!_.isUndefined(Dagaz.Model.getSetup)) {
              console.log("Setup: " + Dagaz.Model.getSetup(this.design, this.board));
          }
		  //	EvZ: show more game info
		  updateMSGameInfo();
          once = false;
      }
      if (!_.isUndefined(Dagaz.Controller.delayTimestamp)) {
          if (Date.now() - Dagaz.Controller.delayTimestamp < Dagaz.Controller.AI_DELAY) return;
          delete Dagaz.Controller.delayTimestamp;
      }
      var ctx = this.getContext(this.board.player);
      var player = this.design.playerNames[this.board.player];
      var result = this.getAI().getMove(ctx);
      if (result) {
          if (_.isUndefined(result.move)) {
              this.state = STATE.DONE;
              Canvas.style.cursor = "default";
              if (!_.isUndefined(Dagaz.Controller.play)) {
                  Dagaz.Controller.play(Dagaz.Sounds.win);
              }
              this.gameOver(player + " loses", -this.board.player);
              return;
          }
          if (result.done || (Date.now() - this.timestamp >= this.params.AI_WAIT)) {
              this.boardApply(result.move);
              Dagaz.Model.Done(this.design, this.board);
              if (result.move.isPass()) {
                  if (passForced >= this.design.getPlayersCount()) {
					//	EvZ: replaced code with custom handler
                      this.allPlayersForcePassed();
//                      this.state = STATE.DONE;
//                      Canvas.style.cursor = "default";
//                      if (!_.isUndefined(Dagaz.Controller.play)) {
//                          Dagaz.Controller.play(Dagaz.Sounds.draw);
//                      }
//                      this.gameOver("Draw", 0);
                  } else {
                      this.state = STATE.IDLE;
                      delete this.list;
                      this.view.clearDrops();
                      passForced++;
                      this.checkGoals();		//	EvZ: a pass may finish the game
                      return;
                  }
              } else {
                  passForced = 0;
              }
              this.move = result.move;
              this.state = STATE.EXEC;
          }
      }
  }
  if (this.state == STATE.EXEC) {
      delete Dagaz.AI.advisorStamp;
      this.state = STATE.IDLE;
      isDrag = false;
      if (!_.isUndefined(this.list) && this.list.isDone()) {
          var moves = this.list.filterDrops(this.list.getMoves(), dropIndex);
          if ((moves.length == 1) && (moves[0].isDropMove())) this.move = moves[0];
      }
      if (!this.move.isPass()) {
          this.move = this.clarify(this.move);
          if (!_.isUndefined(Dagaz.Model.PostProcessing)) {
              Dagaz.Model.PostProcessing(this.board, [this.move]);
          }
          this.view.markPositions(Dagaz.View.markType.TARGET, []);
          this.view.markPositions(Dagaz.View.markType.CURRENT, []);
          lastPosition = null;
          if (Dagaz.Model.showMoves) {
              console.log(this.move.toString());
          }
          this.move.applyAll(this.view);
          if (!_.isUndefined(this.list)) {
              this.view.markPositions(Dagaz.View.markType.CURRENT, [ this.move.getTarget() ]);
          }
          this.state = STATE.WAIT;
      }
      if (!_.isUndefined(this.list)) {
          if (this.list.isDone()) {
              this.view.markPositions(Dagaz.View.markType.CURRENT, []);
              var moves = this.list.filterDrops(this.list.getMoves(), dropIndex);
              delete this.list;
              this.view.clearDrops();
              if (moves.length > 0) {
                  var m = this.clarify(moves[0]);
                  delete this.selected;
                  if (!_.isUndefined(Dagaz.Model.PostProcessing)) {
                      Dagaz.Model.PostProcessing(this.board, [m]);
                  }
                  this.boardApply(m);
                  Dagaz.Model.Done(this.design, this.board);
                  console.log("Debug: " + m.toString());
              }
          }
      }
      if (!this.move.isPass()) {
          if (!_.isUndefined(Dagaz.Controller.play)) {
              var sound = Dagaz.Sounds.move;
              if (!_.isUndefined(this.move.sound)) {
                  sound = this.move.sound;
              }
              Dagaz.Controller.play(sound, this.board.player);
          }
      }
      if (this.board.parent !== null) {
          var g = this.board.checkGoals(this.design, this.board.parent.player);
          if (g !== null) {
              var player = this.design.playerNames[this.board.parent.player];
              this.state = STATE.DONE;
              Canvas.style.cursor = "default";
              if (g > 0) {
                  if (!_.isUndefined(Dagaz.Controller.play)) {
                      if (this.board.parent.player == 1) {
                         Dagaz.Controller.play(Dagaz.Sounds.win);
                      } else {
                         Dagaz.Controller.play(Dagaz.Sounds.lose);
                      }
                  }
                  this.doneMessage = player + " wins";
                  this.winPlayer   = this.board.parent.player;
              } else if (g < 0) {
                  if (!_.isUndefined(Dagaz.Controller.play)) {
                      if (this.board.parent.player != 1) {
                         Dagaz.Controller.play(Dagaz.Sounds.win);
                      } else {
                         Dagaz.Controller.play(Dagaz.Sounds.lose);
                      }
                  }
                  this.doneMessage = player + " loses";
                  this.winPlayer   = -this.board.parent.player;
              } else {
                  if (!_.isUndefined(Dagaz.Controller.play)) {
                      Dagaz.Controller.play(Dagaz.Sounds.draw);
                  }
                  this.doneMessage = "Draw";
                  this.winPlayer   = 0;
              }
          }
     }
  }
  //	EvZ: show more game info one more time after the game has concluded
  if (this.state == STATE.DONE) {
	  updateMSGameInfo_onceOnDone();
  }
}

Dagaz.Model.InitGame();
Dagaz.Controller.app = Dagaz.Controller.createApp(Canvas);

if (!_.isUndefined(Dagaz.Controller.getSessionManager)) {
  Dagaz.Controller.getSessionManager(Dagaz.Controller.app);
}
if (!_.isUndefined(Dagaz.Controller.play)) {
  Dagaz.Controller.play(Dagaz.Sounds.start);
}

App.prototype.run = function() {
  var timestamp = Date.now();
  if (!Dagaz.Controller.waitingForSetup) this.exec();		//	EvZ: setup with AJAX request (China Tangle)
  var delta = Date.now() - timestamp;
  _.delay(function() {
     Dagaz.Controller.app.run();
  }, (delta > this.params.WAIT_FRAME) ? 0 : this.params.WAIT_FRAME - delta);
}

Dagaz.Controller.app.view.init(Dagaz.Controller.app.canvas, Dagaz.Controller.app);
Dagaz.Controller.app.run();

})();
