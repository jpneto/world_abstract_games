(function() {

Dagaz.Model.WIDTH  = 8;

Dagaz.View.SHIFT_X = 2;
Dagaz.View.SHIFT_Y = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pilare-extension") {
      checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);				//	limit to first action only
}


//	custom/additional board setup on initialisation: add a neutral man below each player's piece
//	it doesn't apply to a custom setup provided in the url's search string (or equivalent)
var _setup = Dagaz.Model.setup;

Dagaz.Model.setup = function( board) {
	_.each( _.keys( board.pieces), function( pos) {
		var pce = board.pieces[ pos];
		if (pce.player != 3) {
			board.pieces[ pos] = pce.setValue( 0, "3");
		}
	});
	_setup( board);
}


var blink = 1;

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
  var dx = 0;
  var value = null;
  if (model) {
      value = model.getValue(0);	//	string that lists the men('s owner) in the stack from top to bottom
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
      y += Math.min( (stack.length - 1) * 2, (piece.dy == 40 ? 10 : 7));		//	max dip: 10 for 6x6, 7 for 8x8
      while (stack.length > 0) {
          var player = stack.pop();
          var p = view.piece[ Dagaz.Model.getDesign().playerNames[ player] + " Man"];
          ctx.drawImage(p.h, x + dx, y, piece.dx, piece.dy);
          y -= (p.dy == 40 ? 7 : 6);		//	7 for 6x6, 6 for 8x8
      }
  }
  ctx.drawImage(piece.h, x + dx, y, piece.dx, piece.dy);
}

//	puts a man of player on top of piece
//	returns the resulting piece
var pushToTop = function( piece, player) {
  var result = Dagaz.Model.createPiece( 0, +player);
  var value  = piece.getValue( 0);
  if (value === null) {
      value = "" + piece.player;
  } else {
      value = "" + piece.player + value;
  }
  return result.setValue( 0, value);
}

//	removes the bottom man from given piece
//	returns the resulting piece or null when no piece remains
var unshiftFromBottom = function( piece) {
  var value = piece.getValue(0);
  if (!value) return null;
  value = value.substr( 0, value.length - 1);
  return piece.setValue( 0, (value ? value : null));
}


var _inhandPos;

var getInhandPos = function( design) {
	if (_.isUndefined( _inhandPos)) _inhandPos = design.zonePositions( design.getZone( "inhand-zone"), 1)[ 0];
	return _inhandPos;
}


//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display lags behind sometimes
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		if (!move.failed) {
			switch (move.mode) {
				case 0:				//	drop-type (from inhand piece)
					var captAction = _.find( move.actions, function( action) {
										return action[0] !== null && action[1] === null && action[2] === null;
									});
					var dropAction = _.find( move.actions, function( action) {
										return action[0] === null && action[1] !== null && action[2] !== null;
									});
					//	first make sure the marker drop comes first
					move.actions = [ dropAction, captAction];		//	assumes there are no more
					var to = dropAction[1][0];
					
					//	verify position is next to last-to (last-from on first drop) and not on second to last-to
					var aroundPos;
					var aroundPosPrev;
					if (board.move && board.parent.player == board.player) {
						aroundPos = board.move.mode == 0 ? board.move.actions[0][1][0] : board.move.actions[0][0][0];
						if (board.parent.move && board.parent.parent.player == board.player) {
							aroundPosPrev = board.parent.move.mode == 0 ? board.parent.move.actions[0][1][0] : board.parent.move.actions[0][0][0];
						}
					}
					if (aroundPosPrev == to		//	180 deg turn in sowing sequence
						|| !_.some( design.allDirections(), function (dir) {	//	or to isn't next to aroundPos
								return design.navigate( board.player, aroundPos, dir) == to;
							})
						) {
						move.failed = true;
						break;
					}
					
					var inhandPos = getInhandPos( design);
					var inhandPce = board.getPiece( inhandPos);
					var ihValue = inhandPce.getValue( 0);
					var botPlr;
					if (ihValue) {
						botPlr = +ihValue.substr( ihValue.length - 1, 1);
						//	replace the capture action with a drop of unshifted inhand piece
						captAction[0] = null;
						captAction[1] = [ inhandPos];
						captAction[2] = [ unshiftFromBottom( inhandPce)];
						move.goTo( board.player - 1);		//	same player continues (with further sowing out the inhand piece)
					}
					else {		//	inhandPce is single man 
						botPlr = inhandPce.player;
						//	capture action remains
					}
					//	next add the proper drop on top of the marker
					var toPce = board.getPiece( to);
					var newPce = toPce ? pushToTop( toPce, +botPlr) : Dagaz.Model.createPiece( 0, +botPlr);
					move.dropPiece( to, newPce);
					break;
				
				case 1:				//	start-type (move to inhandPos)
					move.goTo( board.player - 1);		//	same player continues (with sowing out the inhand piece)
					break;
			}
		}
	
	});
	CheckInvariants(board);
}


//	shows the in-hand piece on the side
//		piece:	view piece
//		model:	board piece
var drawInHand = function( ctx, piece, model) {
	
	var design = Dagaz.Model.getDesign();
	var view = Dagaz.View.getView();
	var pos = getInhandPos( design);
	var x = 0;
	var y = (pos == 36 ? 50 : 41);	//	50 for 6x6, 41 for 8x8
	
	ctx.clearRect( 0, 0, ctx.canvas.width, ctx.canvas.height);
	
	Dagaz.View.showPiece( view, ctx, view.pos[ pos], pos, piece, model, x, y);		//	3rd param isn't used
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var design = app.design;
	var board = app.board;
	var view = Dagaz.View.getView();

	var inhandPos = getInhandPos( design);
	var inhandPce = board.getPiece( inhandPos);

	if (document.getElementById( "InHandCanvas") != null) {
		if (inhandPce !== null) {
			var vwPce = view.piece[ inhandPce.toString()];
			drawInHand( InHandCanvas.getContext('2d'), vwPce, inhandPce);
			InHandCanvas.style.visibility = 'visible';
		}
		else {
			InHandCanvas.style.visibility = 'hidden';
		}
	}
	if (document.getElementById( "InHandWrap") != null) {
		InHandWrap.style.visibility = inhandPce !== null ? 'visible' : 'hidden';
	}
}


})();
