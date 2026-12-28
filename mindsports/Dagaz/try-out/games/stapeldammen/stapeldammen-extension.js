(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "stapeldammen-extension") {
     checkVersion(design, name, value);
  }
}


//	holds all valid positions
var allBoardPositions;


var MAX_FORCED_FACTOR  = 2;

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


var nextPlayer = function(player) {
  if (player == 1) {
      return 2;
  } else {
      return 1;
  }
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
		value = model.getValue(0);
		//	determine stack cap and prisoners
		var top = 1;		//	value holds 1 less indicators for the owning player
		var bot = 0;
		if ((value !== null) && (value != "")) {
			var cPlr = "" + model.player;
			top += (value.match( new RegExp( cPlr, "g")) || []).length;		//	count piece.player's symbol
			cPlr = "" + nextPlayer( model.player);
			bot += (value.match( new RegExp( cPlr, "g")) || []).length;		//	count opponent's symbol
		}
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

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      var actions   = [];
      var capturing = null;
      var piece     = null;
	  //	The code below assumes the actions of a capturing move consists of a capture followed by a move action:
	  //		the first/capture action is modified to be a static 'move' but with a lowered stack piece 
	  //		(when the stack would become empty then the capture action remains unchanged),
	  //		than the second/move action has its stack piece increased,
	  //		finally these modified actions replace the original ones 
	  //		(though in reverse order, which Valentin says - in 3.1.3 of v1's readme.txt - is a requirement of the move-list).
	  //	A simple shift action remains untouched.
	  //
	  //	I still don't quite understand that new pieces are created in the process of changing the stacks
	  //	(see ZrfPiece.setValue()),
	  //	these new ones become part of the actions, but the old/current ones are simply ignored.
	  //	Probably, it gets taken care of when executing the move (like: remove current, put action piece).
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
  });
  CheckInvariants(board);
}

})();
