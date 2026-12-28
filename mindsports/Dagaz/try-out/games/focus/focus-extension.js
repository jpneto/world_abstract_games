(function() {

Dagaz.Model.WIDTH  = 8;

Dagaz.View.SHIFT_X = 2;
Dagaz.View.SHIFT_Y = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "focus-extension") {
      checkVersion(design, name, value);
  }
}

var blink = 1;

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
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
      y += Math.min( (stack.length - 1) * 2, 10);
      while (stack.length > 0) {
          var player = stack.pop();
          var p = view.piece["Black Man"];
          if (player == 1) {
              p = view.piece["White Man"];
          }
          ctx.drawImage(p.h, x + dx, y, piece.dx, piece.dy);
          y -= 6;
      }
  }
  ctx.drawImage(piece.h, x + dx, y, piece.dx, piece.dy);
}

var prepareStack = function(design, board, player, stack, move) {
	var tail = "";
	var i = 0;
	for (; i < stack.length; i++) {
	  if (i >= 4) break;
	  tail = tail + stack[i];
	}
	var cnt = 0;
	for (; i < stack.length; i++) {
	  if (stack[i] == player) cnt++;
	}
	if (cnt > 0) {
		var inhandPos = Dagaz.Model.stringToPos( player == 1 ? "a1" : "h1",  design);
		var inhandPce = board.getPiece( inhandPos);
		if (inhandPce === null) {
			inhandPce = Dagaz.Model.createPiece(0, player);
			cnt--;
		}
		else if (move.mode == 1) {		//	inhand-type
			cnt--;
		}
		var stack = inhandPce.getValue( 0);
		if (stack === null) {
			stack = "";
		}
		for (; cnt > 0 ; cnt--) stack += player;
		move.dropPiece( inhandPos, inhandPce.setValue( 0, stack));
	}
	return tail;
}


//	holds all valid positions
//var allBoardPositions;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();
	
//	var iBoardZone = design.getZone( "board-zone");
//	if (_.isUndefined( allBoardPositions)) allBoardPositions = design.zonePositions( iBoardZone, 1);

	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {
			var piece  = board.getPiece(move.actions[0][0][0]);
			var target = board.getPiece(move.actions[0][1][0]);
			if ((piece !== null)) {		
				var d;	
				if (move.mode == 0) {	//	normal-type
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
					   var p = Dagaz.Model.createPiece(0, stack[d - 1]);
					   if (len > d) {
						   p = p.setValue(0, stack.substr(d, len - d));
					   }
					   move.dropPiece(move.actions[0][0][0], p);
				   }
				   if (len >= d - 1) {
					   stack = stack.substr(0, d - 1);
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
				   stack = prepareStack(design, board, board.player, stack, move);
				}
				piece = piece.setValue(0, stack);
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
	if (piece) {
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
		if (piece === null) return;
		stackCont = getStackContents( piece);
		_.each( design.allPlayers(), function( plr) { inPlay[ plr] += stackCont[ plr]; });
	});
		
	return inPlay;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var menInPlay = getMenInPlay( app.design, app.board);

	if (document.getElementById( "WhiteInPlay") != null) WhiteInPlay.innerHTML = menInPlay[ 1];
	if (document.getElementById( "BlackInPlay") != null) BlackInPlay.innerHTML = menInPlay[ 2];
}


})();
