(function() {

/*
var STRONG_FACTOR   = 4;
var WEAK_FACTOR     = 2;
var MATERIAL_FACTOR = 1;
var MOBILITY_FACTOR = 10;
*/

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "renegado-extension") {
      checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly
Dagaz.Model.passForcedDraw  = false;		//	for app-v2: do NOT declare subsequent forced passes a draw

var gameVariant = 0;		//	mixed row capture is not allowed
Dagaz.Model.getGameVariant = function() {
	return gameVariant;
}

if (document.getElementById( "gameVariant") != null) {
	var gVar = document.getElementById( "gameVariant").value;
	if (gVar == "1" || gVar.match( /^Mixed/i)) gameVariant = 1;		//	allow mixed row capture
//	else if (gVar == "2" || gVar.match( /^Gomoku/i)) gameVariant = 2;
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

var isValid = function(design, board, player, pos) {
	//	make sure the center gets occupied first - now done with move-priotities
	if (design.inZone( design.getZone( "center-zone"), player, pos)) {	//	otherwise always OK, since filling the center
		return true;	//	empty-check is in zrf
	} 
  for (var dir = 0; dir < design.dirs.length; dir++) {
       var p = design.navigate(player, pos, dir);
       if (p === null) continue;
       var piece = board.getPiece(p);
       if ((piece === null) || (piece.player == player)) continue;
		var firstInLine = piece.player;
       while (p !== null) {
           p = design.navigate(player, p, dir);
           if (p !== null) {
               piece = board.getPiece(p);
               if (piece === null) break;
               if (piece.player == player) return true;
				if (gameVariant == 0 && piece.player != firstInLine) break;	//	no mixed lines allowed
           }
       }
  }
  return false;
}

/*
Dagaz.AI.eval = function(design, params, board, player) {
  var fc = 0; var ec = 0; var fm = 0; var em = 0;
  _.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) {
          if (MOBILITY_FACTOR > 0) {
              if (isValid(design, board, player, pos)) fm++;
              if (isValid(design, board, opponent(player), pos)) em++;
          }
      } else {
          var v = design.price[piece.type];
          if (design.inZone(0, player, pos)) {
              v = v * STRONG_FACTOR;
          }
          if (design.inZone(1, player, pos)) {
              v = (v / WEAK_FACTOR) | 0;
          }
          if (piece.player == player) {
              fc += v;
          } else {
              ec += v;
          }
      }
  });
  return (fc - ec) * MATERIAL_FACTOR + (fm - em) * MOBILITY_FACTOR;
}

Dagaz.AI.heuristic = function(ai, design, board, move) {
  return move.actions.length;
}
*/

//	returns the list[by player] of each score = stones on the board
//	list[ 0] is the list of empty board positions
var getScores = function( design, board) {
	var scores = [];
	scores[ 0] = [];
	_.each( design.allPlayers(), function( plr) { scores[ plr] = 0});
	_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
		var piece = board.getPiece(pos);
		if (piece === null) {
			scores[ 0].push( pos);
		} else {
			scores[ piece.player]++;
		}
	});

	return scores;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
  var scores = getScores( design, board);
  //	the game is concluded only when there's no valid position for either player to play on
  if (!_.some( scores[ 0], function(pos) {		//	traverse empty positions; game ends if none is valid
          if (isValid( design, board, player, pos)) return true;
          if (isValid( design, board, opponent( player), pos)) return true;
	 })) {
	  var fc = scores[ player];
	  var ec = scores[ opponent( player)];
      if (fc == ec) return 0;
      if (fc > ec) {
          return 1;
      } else {
          return -1;
      }
  }
  return checkGoals(design, board, player);
}

var checkDirection = function( design, board, pos, dir, captured) {
	var firstInLine;
	while (pos !== null) {
		pos = design.navigate(board.player, pos, dir);
		if (pos !== null) {
			var piece = board.getPiece(pos);
			if (piece === null) return false;
			if (piece.player == board.player) return captured.length > 0;
			if (_.isUndefined( firstInLine)) {
				firstInLine = piece.player;
			}
			else {
				if (gameVariant == 0 && piece.player != firstInLine) return false;	//	capturing mixed lines is not allowed
			}
			captured.push(pos);
		}
	}
	return false;
}


//var CheckInvariants = Dagaz.Model.CheckInvariants;
var Extension = Dagaz.Model.Extension;		//	needed for proper ply count (? see mindsports-manager.js)

//Dagaz.Model.CheckInvariants = function(board) {
Dagaz.Model.Extension = function( board) {

	if (board.move && board.move.mode == 0) {	//	played move is of center-type
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off when a dropped on stone is moved later, so use this ugly brute force method to clear up.()
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

  var design = Dagaz.Model.design;
  var neutral = Dagaz.find( design.playerNames, "Neutral");
  _.each(board.moves, function( move) {
      if (move.mode == 1) {		//	normal-type, i.e. not in the center
          var pos = move.actions[0][1][0];
		  _.each( design.allDirections(), function( dir) {
			  var captured = [];
			  if (checkDirection( design, board, pos, dir, captured)) {
				  _.each( captured, function( pos) {
					  var piece = board.getPiece( pos);
					  if (piece !== null) {
						  piece = piece.changeOwner( piece.player == neutral ? board.player : neutral);
						  move.movePiece( pos, pos, piece);
					  }
				  });
			  }
		  });
		  if (move.actions.length <= 1) {
			  move.failed = true;
			  return;
		  }
      }
	  else {		//	center-type - always good
	  		//	but complete with neutrals when there are 3 stones placed and 1 about to
	  		if (_.keys( board.pieces).length == 3) {
	  			_.each( Array.from( design.zonePositions( design.getZone( "center-zone"), 1)), function( cp) {
	  				if (board.getPiece( cp) === null && cp != move.actions[0][1][0]) {
	  					move.movePiece( cp, cp, Dagaz.Model.createPiece( 0, neutral) );		//	dropPiece() interferes with the key move drop
	  						//	but these 'moves' are not displayed immediately, so refresh on play
	  				}
	  			});
	  		}
	  }
  });
//  CheckInvariants(board);
  Extension(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);

	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 1];
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 2];
}

})();
