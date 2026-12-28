(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chess-plus-invariant") {
      checkVersion(design, name, value);
  }
}

//	flags to include some indicators in saved move string
Dagaz.Model.saveDroppedType = true;
Dagaz.Model.savePromotion = true;

//	override
Dagaz.Model.pieceToSaveString = function( piece) {
	var name = piece.getType();
	if (name == "Knight") name = "Night";
	return name.charAt(0);
}

//	override if present - OBSOLETE
//if (Dagaz.Model.skipDropsGenerationOnLoad) {
//	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
//				//	ignore first character = dropped type
//		return notation.slice( 1) != Dagaz.Model.posToString( pos, design) && notation != "";
//	}
//}


Dagaz.Model.findPiece = function(design, board, player, type) {
  var positions = design.allPositions();
  for (var i = 0; i < positions.length; i++) {
       var piece = board.getPiece(positions[i]);
       if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
           return positions[i];
       }
  }
  return null;
}

var checkDirection = function(design, board, player, pos, dir, leapers, riders) {
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece !== null) {
      if (piece.player == player) return false;
      return (_.indexOf(leapers, +piece.type) >= 0) || (_.indexOf(riders, +piece.type) >= 0);
  }
  while (piece === null) {
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  if (piece.player == player) return false;
  return _.indexOf(riders, +piece.type) >= 0;
}

var checkLeap = function(design, board, player, pos, o, d, knight) {
  var p = design.navigate(player, pos, o);
  if (p === null) return false;
  p = design.navigate(player, p, d);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  return (piece.player != player) && (piece.type == knight);
}

Dagaz.Model.checkPositions = function(design, board, player, positions) {
  var king   = design.getPieceType("King");
  var pawn   = design.getPieceType("Pawn");
  var rook   = design.getPieceType("Rook");
  var knight = design.getPieceType("Knight");
  var bishop = design.getPieceType("Bishop");
  var queen  = design.getPieceType("Queen");
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  for (var i = 0; i < positions.length; i++) {
       var pos = positions[i];
       if (checkDirection(design, board, player, pos, n,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, s,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, w,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, e,  [king], [rook, queen])) return true;
       if (checkDirection(design, board, player, pos, nw, [king, pawn], [bishop, queen])) return true;
       if (checkDirection(design, board, player, pos, ne, [king, pawn], [bishop, queen])) return true;
       if (checkDirection(design, board, player, pos, sw, [king], [bishop, queen])) return true;
       if (checkDirection(design, board, player, pos, se, [king], [bishop, queen])) return true;
       if (checkLeap(design, board, player, pos, n, nw, knight)) return true;
       if (checkLeap(design, board, player, pos, n, ne, knight)) return true;
       if (checkLeap(design, board, player, pos, s, sw, knight)) return true;
       if (checkLeap(design, board, player, pos, s, se, knight)) return true;
       if (checkLeap(design, board, player, pos, w, nw, knight)) return true;
       if (checkLeap(design, board, player, pos, w, sw, knight)) return true;
       if (checkLeap(design, board, player, pos, e, ne, knight)) return true;
       if (checkLeap(design, board, player, pos, e, se, knight)) return true;
  }
  return false;
}

var getPiece = function(board, action) {
  if (action[0] === null) return null;
  if (action[1] === null) return null;
  return board.getPiece(action[0][0]);
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  var king = design.getPieceType("King");
  board.generate(design);
  if (board.moves.length == 0) {
      var pos = Dagaz.Model.findPiece(design, board, board.player, king);
//      if (pos === null) return 1;
      if (pos === null || Dagaz.Model.checkPositions(design, board, board.player, [pos])) {
          return board.player == player ? -1 : 1;
      } else {
          return 0;
      }
  }
  return checkGoals(design, board, player);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var king   = design.getPieceType("King");
	var rook   = design.getPieceType("Rook");
	var kingPresent = Dagaz.Model.findPiece(design, board, board.player, king) !== null;
	var prevDropPos = (board.move && board.move.isDropMove()) ? board.move.actions[0][1][0] : null;
	_.each(board.moves, function(move) {
		if ((prevDropPos !== null && move.mode != 1)		//	prev drop and now not pawn-optional-type
			|| (prevDropPos === null && move.mode != 0)) {	//	not prev drop and now not normal-type
			move.failed = true;
			return;
		}
		if (prevDropPos !== null) {		//	must be pawn-optional-type continuation
			if (design.navigate( board.player, prevDropPos, design.getDirection("n")) != move.actions[0][0][0]) {	//	only the pawn above the drop can move
				move.failed = true;
				return;
			}
		}
		if (!kingPresent && move.mode != 1) {	//	no King yet and no pawn-optional-type continuation, ...
			if (!move.isDropMove()) {			//	... so only drops allowed
				move.failed = true;
				return;
			}
		}
		var b = board.apply(move);
		var list = [];
		var pos  = Dagaz.Model.findPiece(design, b, board.player, king);
		if (pos !== null) {
			list.push(pos);
		}
		if (Dagaz.Model.checkPositions(design, b, board.player, list)) {
			move.failed = true;
			return;
		}
		if (move.isDropMove()) {
			move.goTo( board.player - 1);	//	current player continues (with pawn-optional-type)
		}
	});
	CheckInvariants(board);
}


//	---- show in-hand pieces ----

var getReserve = function(board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined(board.reserve[piece])) {
		if (!_.isUndefined(board.reserve[piece][player])) {
			return board.reserve[piece][player];
		}
	}
	return null;
}

//	returns the list[by player] of the pieces in hand for each
var getInHand = function( design, board) {
	var inHand = [];
	
	_.each( design.allPlayers(), function( plr) {
		inHand[ plr] = [];
		_.each( _.keys( design.pieceNames), function( type) {
			inHand[ plr][ type] = getReserve( board, type, plr);
		});
	});
	
	return inHand;
}

//	returns true if cnts holds some non-0/null value
var someNotNul = function( cnts) {
	return _.some( cnts , function( cnt) { return cnt;});
}

//	cnts lists the in-hand count of each piece
//	if rightAlign, well, align right in the ctx.canvas. otherwise align left
var drawInHand = function( ctx, plrName, cnts, rightAlign) {
	
	var design = Dagaz.Model.getDesign();
	var view = Dagaz.View.getView();
	var x = 0;
	var y = 0;
	if (_.isUndefined(rightAlign)) rightAlign = false;
	
	ctx.clearRect( 0, 0, ctx.canvas.width, ctx.canvas.height);
	
	for (var type = 1 ; type < cnts.length ; type++) {		//	skip pawn type (0)
		var vwPce = view.piece[ plrName + " " + design.pieceNames[ type]];
		if (rightAlign) {
			x = ctx.canvas.width - vwPce.dx;
		}
		if (cnts[ type]) {
			if (cnts[ type] > 1) {
				ctx.save();
				ctx.globalAlpha = 0.5;
				ctx.drawImage( vwPce.h, x + (rightAlign ? -1 : 1) * 10, y, vwPce.dx, vwPce.dy);
				ctx.restore();
			}
			ctx.drawImage( vwPce.h, x, y, vwPce.dx, vwPce.dy);
		}
		y += vwPce.dy + 1;
	}
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var inHand = getInHand( app.design, app.board);

	if (document.getElementById( "WhiteInHand") != null) {
		if (someNotNul( inHand[ 1])) {
			drawInHand( WhiteInHand.getContext('2d'), "White", inHand[ 1], true)
			WhiteInHand.style.visibility = 'visible';
		}
		else {
			WhiteInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "BlackInHand") != null) {
		if (someNotNul( inHand[ 2])) {
			drawInHand( BlackInHand.getContext('2d'), "Black", inHand[ 2])
			BlackInHand.style.visibility = 'visible';
		}
		else {
			BlackInHand.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "AllInHand") != null) {
		AllInHand.style.visibility = (someNotNul( inHand[ 1]) || someNotNul( inHand[ 2])) ? 'visible' : 'hidden';

		if (document.getElementById( "MousewheelOffUI") !== null && AllInHand.style.visibility == 'visible') {
			//	keep AllInHand element in place - derived from html values
			AllInHand.style.marginTop = MousewheelOffUI.style.display == 'none' ? '55px' : '12px';
		}
	}
	
	var toMoveText = "to move";
	var tipText = "";
	if (app.board.moves && app.board.moves.length > 0) {
		switch (app.board.moves[0].mode) {
			case 1:
				toMoveText += " pawn";
				break;
				
			case 0:
				if (app.board.moves[0].isDropMove()) {
					tipText = (Dagaz.Controller.mousewheelOff ? "tip: first choose which piece to drop" : "tip: turn mouse wheel to choose which piece to drop");
				}
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


})();
