(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "grabber-extension") {
     checkVersion(design, name, value);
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
	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (move.mode < 2) {	//	not a setup type
			//	The code below assumes the actions of a capturing move consists of a capture followed by a move action:
			//		the first/capture action is modified to be a static 'move' but with a lowered stack piece 
			//		(when the stack would become empty then the capture action remains unchanged),
			//		than the second/move action has its stack piece increased,
			//		finally these modified actions replace the original ones 
			//		(though in reverse order, which Valentin says - in 3.1.3 of v1's readme.txt - is a requirement of the move-list).
			//		NOT: keep the moving piece last, so board.lastt gets set properly. 
			//			It seems V is right: continuation doesn't work properly then. 
			//		So, how and when do we set board.lastt to the target of the moving piece? Instead of the target of capturing.
			//		Well, the old exec-trick may come to the recue. Yes!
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
//							  actions.push(a);
							  capturing = null; 
							               
							  var correctTarget = a[1][0];       
							  actions.push([ null, null, [{
										  exec: function(obj) {
											  if (!_.isUndefined( obj.reserve)) obj.lastt = correctTarget;	//	obj is a board
										  }
									  }], 1]);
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
	});
	CheckInvariants(board);
}


})();
