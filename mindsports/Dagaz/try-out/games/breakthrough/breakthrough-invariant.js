(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "breakthrough-invariant") {
     checkVersion(design, name, value);
  }
}


/*
	returns height of the given piece
*/
var getStackHeight = function( piece) {
	if (piece) {
		var value = +piece.getValue(0);
		//	determine stack cap (no prisoners)
		var top = 1;		//	value holds 1 less
		if (value != 0) {
			top += value;
		}
		return top;
	}
	return null;
}
Dagaz.Model.getStackHeight = getStackHeight;

var pushToBottom = function( piece, cnt) {
  if (!cnt) cnt = 1;
  var value  = +piece.getValue(0);
  if (value == 0) {
      value = cnt;
  } else {
      value += cnt;
  }
  return piece.setValue( 0, value);
}
Dagaz.Model.pushToBottom = pushToBottom;

var popFromTop = function( piece, cnt) {
  if (!cnt) cnt = 1;
  var value = +piece.getValue(0);
  if (value < cnt-1) return null;
  var player = piece.player;
  value = cnt - 1;
  var r = Dagaz.Model.createPiece(0, +player);
  if (value > 0) {
      r = r.setValue( 0, value);
  }
  return r;
}
Dagaz.Model.popFromTop = popFromTop;


//	returns the directions that make up the capacity of pos for given player
var getCapacityDirections = function( design, player, pos) {
	return _.filter( [ design.getDirection( "n"), design.getDirection( "e"), design.getDirection( "w")], function( dir) {
						var nbPos = design.navigate( player, pos, dir);	//	player does matter
						return nbPos !== null;
					});
}

//	returns the capacity of pos on the board for given player
var getCapacity = function( design, player, pos) {
	return getCapacityDirections( design, player, pos).length;
}


//	returns true if the piece on pos has a stack that must explode
var isCritical = function( design, piece, pos) {
  	var isCrit = false;
  	if (piece !== null && pos !== null) {
  		isCrit = getStackHeight( piece) >= getCapacity( design, piece.player, pos);
  	}
	return isCrit;
}
Dagaz.Model.isCritical = isCritical;

//	returns the positions of the critical pieces of given player.
var getCriticals = function( design, board, player) {
	var crits = [];
	var pce;
	_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
		pce = board.getPiece( pos);
		if (pce !== null && pce.player == player && isCritical( design, pce, pos)) crits.push( pos);
	});
	
	return crits;
}
Dagaz.Model.getCriticals = getCriticals;

//	returns the number of pieces of given player that are critical.
var getCriticalCount = function( design, board, player) {
	return getCriticals( design, board, player).length;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display sometimes lags behind (showing the piece just jumped on, instead of the resulting piece which flashes briefly in sight), 
	//	so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!
	//	seems only necessary on Purple's first move after a swap. And on changing tiles!

	var design = Dagaz.Model.getDesign();
	
	var critCnt = getCriticalCount( design, board, board.player);
	
	_.each(board.moves, function(move) {

		var becomesCritical = critCnt > 1;

		var man = design.getPieceType( "Man");

		if (move.mode == 0) {		//	stack slide
			if (critCnt > 0) {
			   move.failed = true;	//	exploding comes first
			   return;
			}
			var piecePos = move.actions[0][0][0];
			var piece  = board.getPiece( piecePos);
			//	since we can't determine priorities in ZoG, we have to do it here.
			var targetPos = move.actions[0][1][0];
			var target = board.getPiece( targetPos);
			if ((piece !== null)) {		
				if (target !== null && target.player == piece.player) {
					piece = pushToBottom( piece, getStackHeight( target));
				}
				move.actions[0][2] = [ piece ];
				becomesCritical |= isCritical( design, piece, targetPos);
			}
		}
		else if (move.mode == 1) {		//	stack explosion
			if (critCnt <= 0) {
			   move.failed = true;	//	nothing to explode
			   return;
			}
			var piecePos = move.actions[0][0][0];
			var piece  = board.getPiece( piecePos);
			if (isCritical( design, piece, piecePos)) {
				//	on or over capacity: explode
				var nbPos, nbPce, nbStack, newPce;
				var cpctDirs = getCapacityDirections( design, piece.player, piecePos);
				_.each( cpctDirs, function( dir) {
					nbPos = design.navigate( piece.player, piecePos, dir);
					if (nbPos !== null) {
						nbPce = board.getPiece( nbPos);
						if (nbPce !== null && nbPce.player == piece.player) {
							newPce = pushToBottom( nbPce, 1);
						}
						else if (nbPce !== null && design.inZone( design.getZone( "far-wall-zone"), nbPce.player, nbPos)) {	//	nbPce is of opponent
							newPce = null;	//	pieces on the far wall are safe
						}
						else {
							newPce = Dagaz.Model.createPiece( 0, piece.player);
						}
						if (newPce !== null) move.dropPiece( nbPos, newPce);
					}
				});
				var pceHeight = getStackHeight( piece);
				var cpct = cpctDirs.length;
				var origGotCaptured = false;
				if (pceHeight == cpct) {
					move.capturePiece( piecePos);
					origGotCaptured = true;
				}
				else {	//	pceHeight > cpct
					piece = piece.setValue( 0, pceHeight - cpct - 1);
					move.actions[0][2] = [ piece ];						
				}
				
				//	check every drop and move action of a man (until a critical result is found)
				b = board.apply( move);	
				becomesCritical |= getCriticalCount( design, b, board.player) > 0;
			}
			else {
			   move.failed = true;
			   return;
			}
		}
		
		if (becomesCritical) move.goTo( board.player - 1);		//	same player continues with another explosion
	});
	
	CheckInvariants(board);
}

})();
