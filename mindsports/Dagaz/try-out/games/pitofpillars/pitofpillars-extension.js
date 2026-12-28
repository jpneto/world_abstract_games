(function() {

Dagaz.Model.WIDTH  = 8;

Dagaz.View.SHIFT_X = 2;
Dagaz.View.SHIFT_Y = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pitofpillars-extension") {
      checkVersion(design, name, value);
  }
}

/*	trying to make (friend? <dir>), (not-friend? <dir>) or (last-to? <dir>) work - see Dagaz-notes.
	the trick is not to end generating moves when going off-board, but continue with a proper result for the test that follows.
	(last-to? <dir>) -> false 
	we need to extend zrf-model and create a custom zrf function
	
	for (empty? <dir>) we need another result when going off-board:
	(empty? <dir>) -> true
	
	Now in mindsports-manager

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
*/

/* --- end of ZRF_NAVIGATE mod --- */


var blink = 1;

var showPiece = Dagaz.View.showPiece;

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
	if (model.type != 0) {	//	not a Man
		showPiece(view, ctx, frame, pos, piece, model, x, y);
		return;
	}
  var dx = 0;
  var value = null;
  if (model) {
      value = model.getValue(0);
  }
  if (Dagaz.Model.showBlink && (_.indexOf(view.current, pos) >= 0)) {
      dx = blink;
      blink = -blink;
  }
  if ((value !== null) && (value != "")) {
      var stack = [];
      while (value > 0) {
          stack.push(+value.substr(0, 1));
          value = value.substr(1, value.length - 1);
      }
      y += Math.min( (stack.length - 1) * 2, 12);
      while (stack.length > 0) {
          var player = stack.pop();
          var p = view.piece["Red Man"];
          if (player == 1) {
              p = view.piece["White Man"];
          }
          ctx.drawImage(p.h, x + dx, y, piece.dx, piece.dy);
          y -= 7;
      }
  }
  ctx.drawImage(piece.h, x + dx, y, piece.dx, piece.dy);
}


var allOrthoDirections;

Dagaz.Model.allOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		var center = Dagaz.Model.stringToPos( "d4", design);
		allOrthoDirections = _.map( [ "d5", "e4", "d3", "c4"], function( toPos) {
				return design.findDirection( center, Dagaz.Model.stringToPos( toPos, design)); //	hopefully, it won't come up with 'next'
			});
	}
	return allOrthoDirections;
}


//	returns true if string stack contains a mix of players
var isMixedStack = function( stack) {
//console.log( "stack = " + stack);
//console.log( "stack.match( /(\d)(?!\1\d)/) = " + stack.match( /(\d)(?!\1)\d/));
	return stack.match( /(\d)(?!\1)\d/) != null;	//	look for a digit that's followed by a different digit
}

var getCapacity = function( design, board, pos) {
	var cpct = 0;
//	var nextDir = design.getDirection( "next");
	_.each( Dagaz.Model.allOrthoDirections( design), function( dir) {
//		if (dir != nextDir && design.navigate( 1, pos, dir) !== null)	cpct++;	//	player doesn't matter
		var nbPos = design.navigate( 1, pos, dir);	//	player doesn't matter
		if (nbPos !== null) {
			var nbPce = board.getPiece( nbPos);
			if (nbPce === null || nbPce.type != 1) cpct++;		//	a neighboring Pillar reduces capacity
		}
	});
	return cpct;
}

var prepareStack = function(design, board, player, stack, move) {
	if (stack !== null && isMixedStack( player + stack)) {
		var cpct = getCapacity( design, board, move.actions[0][1][0]);
		var cnt = 0;
		if (stack.length >= cpct) {
			cnt = 1 + (stack.match( new RegExp( ("" + player), "g")) || []).length;		//	count player's symbol
			if (cnt > 0) {
//				var inhandPos = Dagaz.Model.stringToPos( player == 1 ? "s1" : "z1",  design);
				var inhandPos = design.zonePositions( design.getZone( "inhand-zone"), player)[ 0];
				var inhandPce = board.getPiece( inhandPos);
				if (inhandPce === null) {
					inhandPce = Dagaz.Model.createPiece(0, player);
					cnt--;
				}
				else if (move.mode == 3) {		//	inhand-type
					cnt--;
				}
				var stack = inhandPce.getValue( 0);
				if (stack === null) {
					stack = "";
				}
				for (; cnt > 0 ; cnt--) stack += player;
				move.dropPiece( inhandPos, inhandPce.setValue( 0, stack));
			}
			return "";	//	empty
		}
	}
	return stack;	//	no change
}


//	holds all valid positions
//var allBoardPositions;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();

	//	reserve display can get messed up, so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!
	
//	var iBoardZone = design.getZone( "board-zone");
//	if (_.isUndefined( allBoardPositions)) allBoardPositions = design.zonePositions( iBoardZone, 1);

	_.each(board.moves, function(move) {
		if (move.mode == 2 || move.mode == 3) {	//	play-type or inhand-type
			var piece  = board.getPiece(move.actions[0][0][0]);
			var target = board.getPiece(move.actions[0][1][0]);
			if ((piece !== null && piece.type == 0)) {		//	Man only
				var d;	
				if (move.mode == 2) {	//	play-type
					var dx = Dagaz.Model.getX(move.actions[0][1][0]) - Dagaz.Model.getX(move.actions[0][0][0]);
					var dy = Dagaz.Model.getY(move.actions[0][1][0]) - Dagaz.Model.getY(move.actions[0][0][0]);
					d  = Math.max(Math.abs(dx), Math.abs(dy));
				}
				else {		//	inhand-type
					d = 1;		//	fake distance == cap to move
				}
				var stack = piece.getValue(0);
				var len = 0;
				if (stack !== null) {
				   len = stack.length;
				}
				if (d != len + 1) {
				   if (d >= len + 1) {
					   move.failed = true;
					   return;
				   }
				   if (len >= d) {
					   var p = Dagaz.Model.createPiece(0, +stack[d - 1]);
					   if (len > d) {
						   p = p.setValue(0, stack.substr(d, len - d));
					   }
					   move.dropPiece(move.actions[0][0][0], p);
				   }
				   if (len >= d - 1) {
					   stack = stack.substr(0, d - 1);
					   if (stack == "") stack = null;	//	in case of inhand-type -> d=1
				   } else {
					   stack = null;
				   }
				}
				if (target !== null) {
				   if (stack === null) stack = "";
				   stack = stack + target.player;
				   var tail = target.getValue(0);
				   if (tail !== null) {
					   stack = stack + tail;
				   }
				}
				stack = prepareStack(design, board, board.player, stack, move);
				if (stack !== null) {
					piece = stack == "" ? Dagaz.Model.createPiece( 1, board.player) : piece.setValue(0, stack);
				}
				else {
					piece = piece.setValue(0, stack);
				}
				move.actions[0][2] = [ piece ];
			}
		}
	});
	CheckInvariants(board);
}


/*	also extend updateMSGameInfo() to show the men in play
*/

/*
	returns list[by player] of the given piece's containing men
*/
var getStackContents = function( piece) {
	var cont = [];
	if (piece && piece.type == 0) {
		oppon = Dagaz.Model.getDesign().nextPlayer( piece.player);
		//	determine contents
		var value = piece.getValue(0) || "";
		var cPlr = "" + piece.player;
		cont[ piece.player] = 1 + (value.match( new RegExp( cPlr, "g")) || []).length;		//	count piece.player's symbol
		cPlr = "" + oppon;
		cont[ oppon] = (value.match( new RegExp( cPlr, "g")) || []).length;		//	count opponent's symbol
		return cont;
	}
	return null;
}

//	returns the list[by player] of the men in play for each
var getMenInPlay = function( design, board) {
	var inPlay = [];
	_.each( design.allPlayers(), function( plr) { inPlay[ plr] = 0; });
	var stackCont;
	var piece;
	
	//	simply count the men on the board for each player
	_.each( design.allPositions(), function( pos) {
		piece = board.getPiece( pos);
		if (piece === null || piece.type != 0) return;
		stackCont = getStackContents( piece);
		_.each( design.allPlayers(), function( plr) { inPlay[ plr] += stackCont[ plr]; });
	});
		
	return inPlay;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	var app = Dagaz.Controller.app;
	var menInPlay = getMenInPlay( app.design, app.board);

	if (document.getElementById( "WhiteInPlay") != null) WhiteInPlay.innerHTML = menInPlay[ 1];
	if (document.getElementById( "RedInPlay") != null) RedInPlay.innerHTML = menInPlay[ 2];
	
	var isPillarMove = (app.board.moves && app.board.moves[0].mode == 4);
	Dagaz.View.getViewExt().setPiece4ToMove( isPillarMove ? "Pillar" : "Man");
	if (document.getElementById( "MSGameHint") != null) MSGameHint.innerHTML = isPillarMove ? "Tip: to skip moving a Pillar, simply click one of your stacks." : "";

	updateMSGameInfo( isThinking);
}


})();
