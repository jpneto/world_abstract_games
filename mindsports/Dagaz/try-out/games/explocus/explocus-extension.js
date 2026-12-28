(function() {

Dagaz.Model.WIDTH  = 6;

Dagaz.View.SHIFT_X = 2;
Dagaz.View.SHIFT_Y = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "explocus-extension") {
      checkVersion(design, name, value);
  }
}

var getPieceHeight = function( piece) {
    var val = piece.getValue( 0);
  	return 1 + (val ? val.length : 0);
}

var positionWeights =	[	2, 3, 3, 3, 3, 2
						,	3, 4, 4, 4, 4, 3
						,	3, 4, 5, 5, 4, 3
						,	3, 4, 5, 5, 4, 3
						,	3, 4, 4, 4, 4, 3
						,	2, 3, 3, 3, 3, 2
						];
var getPositionWeight = function( pos) {
	return positionWeights[ pos];
}

Dagaz.AI.MAX_DEEP     = 10;		//	default is 5, which is beatable; setting it higher doesn't seem to do much
Dagaz.AI.AI_FRAME     = 3000;	//	default is 1000

Dagaz.AI.getEval = function(design, board) {
  if (_.isUndefined(board.eval)) {
      board.eval = 0;
      _.each(design.allPositions(), function(pos) {
          var piece = board.getPiece(pos);
          if (piece !== null) {
              var v = getPieceHeight( piece) * positionWeights[ pos];              
              if (piece.player != board.player) {
                  v = -v;
              }
              board.eval += v;
          }
      });
  }
  return board.eval;
}

Dagaz.AI.eval = function(design, params, board, player) {
  var r = Dagaz.AI.getEval(design, board);
  if (player != board.player) {
      r = -r;
  }
  return r;
}


var blink = 1;

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
//  var isSaved = false;
//  if (_.indexOf(view.strike, pos) >= 0) {
//      ctx.save();
//      ctx.globalAlpha = Dagaz.View.STRIKE_ALPHA;
//      isSaved = true;
//  }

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
          y -= 8;
      }
  }
  ctx.drawImage(piece.h, x + dx, y, piece.dx, piece.dy);
  if (isOnCapacity( Dagaz.Model.getDesign(), model, pos)) {
  	var p = view.piece[ model.getOwner() + " Bang"];
  	ctx.drawImage(p.h, x + dx, y, piece.dx, piece.dy);
  }

//  if (isSaved) {
//      ctx.restore();
//  }
}



var capacities;
//				 =	[	2, 3, 3, 3, 3, 2
//					,	3, 4, 4, 4, 4, 3
//					,	3, 4, 4, 4, 4, 3
//					,	3, 4, 4, 4, 4, 3
//					,	3, 4, 4, 4, 4, 3
//					,	2, 3, 3, 3, 3, 2
//					];

//	returns the capacity of pos on the board
var getCapacity = function( design, pos) {
	if (_.isUndefined( capacities)) {	//	calculate once
		capacities = [];
		var cpct;
		_.each( design.allPositions(), function( pos) {
			cpct = 0;
			_.each( design.allDirections(), function( dir) {
				if (design.navigate( 1, pos, dir) !== null)	cpct++;	//	player doesn't matter
			});
			capacities[ pos] = cpct;
		});
	}
	return capacities[ pos];
}


//	returns true if the piece on pos has a stack that equals or exceeds capacity of pos
var isOnCapacity = function( design, piece, pos) {
  	var onCpct = false;
  	if (piece !== null) {
  		var val = piece.getValue( 0);
  		onCpct = (val ? val.length : 0) + 1 >= getCapacity( design, pos);
  	}
	return onCpct;
}

//	returns true if the current position doesn't contain a piece that's about to explode
var isNotCritical = function( design, board) {
	return _.isUndefined( _.find( design.allPositions(), function( pos) {
								var piece  = board.getPiece( pos);
								if (piece !== null && piece.player == board.player) {
//									var stack = piece.getValue( 0);
//									return (stack !== null ? stack.length : 0) + 1 >= getCapacity( design, pos);
									return getPieceHeight( piece) >= getCapacity( design, pos);
								}
							}));

}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display is easily messed up, so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();
	
	//	since we can't determine priorities in ZoG, we have to do it here. - Look for a piece that's about to explode
//	var notCritical = _.isUndefined( _.find( design.allPositions(), function( pos) {
//								var piece  = board.getPiece( pos);
//								if (piece !== null && piece.player == board.player) {
////									var stack = piece.getValue( 0);
////									return (stack !== null ? stack.length : 0) + 1 >= getCapacity( design, pos);
//									return getPieceHeight( piece) >= getCapacity( design, pos);
//								}
//							}));

	var criticalCount = 0
	_.each( design.allPositions(), function( pos) {
		var piece  = board.getPiece( pos);
		if (piece !== null && piece.player == board.player) {
			if (getPieceHeight( piece) >= getCapacity( design, pos)) criticalCount++;
		}
	});
	var notCritical = criticalCount == 0;
	
	
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {
			var becomesCritical = false;
			var pos = move.actions[0][0][0];
			var piece  = board.getPiece( pos);
			var target = board.getPiece( move.actions[0][1][0]);
			if ((piece !== null)) {	
				var cpct = getCapacity( design, pos);
				var stack = piece.getValue( 0);
//				var pceHeight = (stack !== null ? stack.length : 0) + 1;
				var pceHeight = getPieceHeight( piece);
				
				if (move.mode == 0) {	//	normal slide
					if (notCritical) {
						var d;	
						var dx = Dagaz.Model.getX(move.actions[0][1][0]) - Dagaz.Model.getX(move.actions[0][0][0]);
						var dy = Dagaz.Model.getY(move.actions[0][1][0]) - Dagaz.Model.getY(move.actions[0][0][0]);
						d  = Math.max(Math.abs(dx), Math.abs(dy));

//						var stack = piece.getValue(0);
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
						   stack = stack + piece.player;
						   var tail = target.getValue(0);
						   if (tail !== null) {
								var cPlr = "" + piece.player;
							   stack = stack + tail.replace( new RegExp( "[^" + cPlr + "]", "g"), cPlr);
						   }
						}
						piece = piece.setValue(0, stack);
						move.actions[0][2] = [ piece ];
						becomesCritical |= isOnCapacity( design, piece, move.actions[0][1][0]);
					}
					else {
						move.failed = true;
					}	
				}
				else if (move.mode == 1) {	//	explode
					if (pceHeight >= cpct) {
						//	on or over capacity: explode
						var nbPos, nbPce, nbStack, newPce;
						_.each( design.allDirections(), function( dir) {
							nbPos = design.navigate( piece.player, pos, dir);
							if (nbPos !== null) {
								nbPce = board.getPiece( nbPos);
								nbStack = (nbPce === null ? null : nbPce.getValue( 0));
								newPce = Dagaz.Model.createPiece( 0, piece.player);
								if (nbPce !== null) {
									var cPlr = "" + piece.player;
									newPce = newPce.setValue( 0, piece.player + (nbStack !== null ? nbStack : "").replace( new RegExp( "[^" + cPlr + "]", "g"), cPlr));
								}
								move.dropPiece( nbPos, newPce);
								becomesCritical |= isOnCapacity( design, newPce, nbPos);
							}
						});
						if (pceHeight == cpct) {
							move.capturePiece( pos);
						}
						else {	//	pceHeight > cpct
							stack = stack.substr( 0, pceHeight - cpct - 1);
							piece = piece.setValue( 0, stack.length > 0 ? stack : null);
							move.actions[0][2] = [ piece ];						
						}
					}
					else {
						move.failed = true;
					}	
				}	
				if (becomesCritical || criticalCount > 1) move.goTo( board.player - 1);		//	same player continues with another explosion
			}
		}
	});
	
	CheckInvariants(board);
}

})();
