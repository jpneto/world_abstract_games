(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hexemergo-extension") {
     checkVersion(design, name, value);
  }
}


//	holds all valid positions
var allBoardPositions;

//	---	AI ---

Dagaz.AI.AI_FRAME      = 2000;
Dagaz.AI.MIN_DEEP      = 6;

var MAX_FORCED_FACTOR  = 2;

/*
Dagaz.AI.heuristic = function(ai, design, board, move) {
  var r = 1;
  return r;
}
*/

Dagaz.AI.isForced = function(design, board, move) {
	
	var iBoardZone = design.getZone( "board-zone");
	if (_.isUndefined( allBoardPositions)) allBoardPositions = design.zonePositions( iBoardZone, 1);

  if (_.isUndefined(move.isForced)) {
      move.isForced = false;
      var b = board.apply(move);
      var c = 0;
//      _.each(design.allPositions(), function(pos) {
      _.each(allBoardPositions, function(pos) {
          var piece = b.getPiece(pos);
          if ((piece !== null) && (piece.type == 0) && (piece.player == b.player)) {
              _.each(design.allDirections(), function(dir) {
                   var p = design.navigate(b.player, pos, dir);
                   if (p !== null) {
                       piece = b.getPiece(p);
                       if ((piece !== null) && (piece.type == 0) && (piece.player != b.player)) {
                            p = design.navigate(b.player, p, dir);
                            if ((p !== null) && (b.getPiece(p) === null)) c++;
                       }
                   }
              });
          }
      });
      if ((c > 0) && (c <= MAX_FORCED_FACTOR)) {
          move.isForced = true;
      }
  }
  return move.isForced;
}

var sigma = function( n) {
	var s = 0;
	for ( ; n > 0 ; n--) s += n;
	return s;
}

Dagaz.AI.getEval = function(design, board) {
	
	var iBoardZone = design.getZone( "board-zone");
	if (_.isUndefined( allBoardPositions)) allBoardPositions = design.zonePositions( iBoardZone, 1);

	if (_.isUndefined(board.eval)) {
		board.eval = 0;
//      _.each(design.allPositions(), function(pos) {
		_.each(allBoardPositions, function(pos) {
			var piece = board.getPiece(pos);
			if (piece !== null) {
				var v = 0;
				var bonus = 6;
				var top, bot;
				[ top, bot] = getStackContents( piece);
				v = sigma( top + bot);
				if (piece.player != board.player) v = -v;
				board.eval += v;
			}
		});
	}
	return board.eval;
}

Dagaz.AI.eval = function(design, params, board, player) {
  var r = Dagaz.AI.getEval(design, board);
  if (!Dagaz.AI.isFriend(player, board.player)) {
      r = -r;
  }
  return r;
}

//	---	end of AI ---

var nextPlayer = function(player) {
  if (player == 1) {
      return 2;
  } else {
      return 1;
  }
}

//	override from zobrist.js
//	add the piece's stack to its type - should work when piece's value is a string (of digits), since this code comes from Mu where it _does_ work
Dagaz.Model.getPieceType = function( piece) {
	var stack = piece.getValue( 0) | "0";
	return piece.type + stack;
}

/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
*/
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
	if (model) {
		var top = 1;		//	value holds 1 less indicators for the owning player
		var bot = 0;
//		value = model.getValue(0);
		//	determine stack cap and prisoners
//		if ((value !== null) && (value != "")) {
//			var cPlr = "" + model.player;
//			top += (value.match( new RegExp( cPlr, "g")) || []).length;		//	count piece.player's symbol
//			cPlr = "" + nextPlayer( model.player);
//			bot += (value.match( new RegExp( cPlr, "g")) || []).length;		//	count opponent's symbol
//		}
		[ top, bot] = getStackContents( model);
		//	clip the proper stack image from the sheet attached to the Stacks piece
		var stacksSheet = view.piece[ model.getOwner() + " Stacks"];
		ctx.drawImage( stacksSheet.h, bot*piece.dx, (top-1)*piece.dy, piece.dx, piece.dy, x + dx, y, piece.dx, piece.dy);
	}
	else {
		ctx.drawImage( piece.h, x + dx, y, piece.dx, piece.dy);
	}
	
	if (isSaved) {
	  ctx.restore();
	}
}

/*
	returns [top,bottom] of the given piece
*/
var getStackContents = function( piece) {
	if (piece) {
		var value = piece.getValue(0);
		//	determine stack cap and prisoners
		var top = 1;		//	value holds 1 less indicators for the owning player
		var bot = 0;
		if ((value !== null) && (value != "")) {
			var cPlr = "" + piece.player;
			top += (value.match( new RegExp( cPlr, "g")) || []).length;		//	count piece.player's symbol
			cPlr = "" + nextPlayer( piece.player);
			bot += (value.match( new RegExp( cPlr, "g")) || []).length;		//	count opponent's symbol
		}
		return [ top, bot];
	}
	return null;
}

var pushToBottom = function(piece) {
  var value  = piece.getValue(0);
  var player = nextPlayer(piece.player);
  if (value === null) {
      value = "" + player;
  } else {
      value = "" + player + value;
  }
  return piece.setValue(0, value);
}

var popFromTop = function(piece) {
  var value = piece.getValue(0);
  if ((value === null) || (value == "")) return null;
  var player = value.substr(value.length - 1, 1);
  value = value.substr(0, value.length - 1);
  var r = Dagaz.Model.createPiece(0, +player);
  if (value > 0) {
      r = r.setValue(0, value);
  }
  return r;
}


var noReserve = Dagaz.Model.noReserve;

Dagaz.Model.noReserve = function(board, piece, player) {
	if (!player) return noReserve( board, piece);	//	take standard one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return (board.reserve[piece][player] <= 0);
		}
	}
	return false;
}

var getReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return board.reserve[piece][player];
		}
	}
	return null;
}

var clearReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			board.reserve[piece][player] = 0;
		}
	}
}



var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (!move.isDropMove()) {
			//	The code below assumes the actions of a capturing move consists of a capture followed by a move action:
			//		the first/capture action is modified to be a static 'move' but with a lowered stack piece 
			//		(when the stack would become empty then the capture action remains unchanged),
			//		than the second/move action has its stack piece increased,
			//		finally these modified actions replace the original ones 
			//		(though in reverse order, which Valentin says - in 3.1.3 of v1's readme.txt - is a requirement of the move-list).
			//	A simple shift action remains untouched.
			var actions   = [];
			var capturing = null;
			var piece     = null;
			_.each(move.actions, function(a) {
				  if (a[0] !== null) {
					  if (a[1] !== null) {
						  if (piece === null) {
							  piece = board.getPiece(a[0][0]);
						  }
						  if (capturing !== null) {
							  var enemy = board.getPiece(capturing[0][0]);
							  if (enemy !== null) {
								  piece = pushToBottom(piece);
								  a[2]  = [ piece ];
								  enemy = popFromTop(enemy);
								  if (enemy !== null) {
									  capturing[1] = capturing[0];
									  capturing[2] = [ enemy ];
								  }
							  }
							  actions.push(a);
							  actions.push(capturing);
							  capturing = null;                          
						  } else {
							  actions.push(a);
						  }
					  } else {
						  capturing = a;
					  }
				  }
			});
			move.actions = actions;
		}
		else {	//	drop move
			//	look for an attacking opponent
			var player = board.player;
			var oppon = design.nextPlayer( player);
			var pce, nbpos, nbpce;
			if (_.isUndefined( _.find( design.allPositions(), function( pos) {
						pce = board.getPiece( pos);
						if (pce === null || pce.player == player) return false;
						return !_.isUndefined( _.find( design.allDirections(), function( dir) {
								nbpos = design.navigate( player, pos, dir);
								if (nbpos === null) return false;
								nbpce = board.getPiece( nbpos);
								if (nbpce === null || nbpce.player == pce.player) return false;
								nbpos = design.navigate( player, nbpos, dir);
								if (nbpos === null) return false;
								return board.getPiece( nbpos) === null;
							}));
					}))) {
				//	NO attacking opponent: can't put myself under attack = flanked by an opponent and an empty spot
				if (!_.isUndefined( _.find( design.allDirections(), function( dir) {
							nbpos = design.navigate( player, move.actions[0][1], dir);
							if (nbpos === null) return false;
							nbpce = board.getPiece( nbpos);
							if (nbpce === null || nbpce.player == player) return false;
							nbpos = design.navigate( player, move.actions[0][1], design.opposite( dir, 0));
							if (nbpos === null) return false;
							return board.getPiece( nbpos) === null;
						}))) {
					//	drop pos would be under attack
					move.failed = true;
				}	//	otherwise: not under attack, so okay
			}	//	otherwise: attacking opponent, so anything goes
			if (!move.failed) {
				//	see if a shadowpiece must be dropped
				var piece = move.actions[0][2][0];
				if (Dagaz.Model.noReserve( board, piece.type, design.nextPlayer( board.player))) {
					var myRes = getReserve( board, piece.type);
					if (myRes > 1) {
						var value = "";
						//	the one to be dropped / on top gets subtracted first
						for (myRes-- ; myRes > 0 ; myRes--) value += board.player;
						move.actions[0][2][0] = piece.setValue( 0, value);
						 move.actions.push([ null, null, [{
										  exec: function(obj) {
											  if (!_.isUndefined( obj.reserve)) clearReserve( obj, 0, board.player);
										  }
									  }], 1]);

					}
				}
			}
		}
	});
	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	board.generate(design);
	if (board.moves.length == 0) {	//	no move for board.player
		if (_.some( board.pieces, function( pce) { return pce && pce.player == board.player})) {	//	but still on-board
			return 0;				//	draw
		}
	}
	return checkGoals(design, board, player);
}


//	returns the list[by player] of the pieces in hand for each
var getInHand = function( design, board) {
	var inHand = [];
	
	_.each( design.allPlayers(), function( plr) {
		inHand[ plr] = getReserve( board, 0, plr);
	});
	
	return inHand;
}

var drawInHand = function( ctx, plrName, cnt) {
	//	clip the proper stack image from the sheet attached to the Stacks piece
	var stacksSheet = Dagaz.View.getView().piece[ plrName + " Stacks"];
	var single = Dagaz.View.getView().piece[ plrName + " Man"];
	ctx.drawImage( stacksSheet.h, 0*single.dx, (cnt-1)*single.dy, single.dx, single.dy, 0, 0, single.dx, single.dy);
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var inHand = getInHand( app.design, app.board);

	if (document.getElementById( "WhiteInHand") != null) {
//		WhiteInHand.innerHTML = inHand[ 1];
		if (inHand[ 1] > 0) {
			drawInHand( WhiteInHand.getContext('2d'), "White", inHand[ 1])
			WhiteInHand.style.visibility = 'visible';
		}
		else {
			WhiteInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "BlackInHand") != null) {
//		BlackInHand.innerHTML = inHand[ 2];
		if (inHand[ 2] > 0) {
			drawInHand( BlackInHand.getContext('2d'), "Black", inHand[ 2])
			BlackInHand.style.visibility = 'visible';
		}
		else {
			BlackInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "AllInHand") != null) {
		AllInHand.style.visibility = (inHand[ 1] <= 0 && inHand[ 2] <= 0) ? 'hidden' : 'visible';
	}
}


})();
