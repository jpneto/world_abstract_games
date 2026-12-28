(function() {

var STRONG_FACTOR   = 4;
var WEAK_FACTOR     = 2;
var MATERIAL_FACTOR = 1;
var MOBILITY_FACTOR = 10;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "othello-extension") {
      checkVersion(design, name, value);
  }
}

Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly
Dagaz.Model.passForcedDraw  = false;		//	for app-v2: do NOT declare subsequent forced passes a draw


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
       while (p !== null) {
           p = design.navigate(player, p, dir);
           if (p !== null) {
               piece = board.getPiece(p);
               if (piece === null) break;
               if (piece.player == player) return true;
           }
       }
  }
  return false;
}

Dagaz.AI.eval = function(design, params, board, player) {
  var fc = 0; var ec = 0; var fm = 0; var em = 0;
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) {
          if (MOBILITY_FACTOR > 0) {
              if (isValid(design, board, player, pos)) fm++;
              if (isValid(design, board, design.nextPlayer(player), pos)) em++;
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

//	returns the list[by player] of each score = stones on the board
//	list[ 0] is the list of empty board positions
var getScores = function( design, board) {
	var scores = [];
	scores[ 0] = [];
	_.each( design.allPlayers(), function( plr) { scores[ plr] = 0});
	_.each(design.allPositions(), function(pos) {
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

Dagaz.Model.checkGoals = function(design, board, player) {
  var scores = getScores( design, board);
  //	the game is concluded only when there's no valid position for either player to play on
  if (!_.some( scores[ 0], function(pos) {		//	traverse empty positions; game ends if none is valid
          if (isValid(design, board, player, pos)) return true;
          if (isValid(design, board, design.nextPlayer(player), pos)) return true;
	 })) {
	  var fc = scores[ player];
	  var ec = scores[ design.nextPlayer(player)];
      if (fc == ec) return 0;
      if (fc > ec) {
          return 1;
      } else {
          return -1;
      }
  }
  return checkGoals(design, board, player);
}

var checkDirection = function(design, board, pos, dir, captured) {
  while (pos !== null) {
      pos = design.navigate(board.player, pos, dir);
      if (pos !== null) {
          var piece = board.getPiece(pos);
          if (piece === null) return false;
          if (piece.player == board.player) return captured.length > 0;
          captured.push(pos);
      }
  }
  return false;
}

//var CheckInvariants = Dagaz.Model.CheckInvariants;
var Extension = Dagaz.Model.Extension;		//	needed for proper ply count

//Dagaz.Model.CheckInvariants = function(board) {
Dagaz.Model.Extension = function( board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      if (move.mode == 1) {		//	normal-type, i.e. not in the center
          var pos = move.actions[0][1][0];
		  _.each(design.allDirections(), function(dir) {
			  var captured = [];
			  if (checkDirection(design, board, pos, dir, captured)) {
				  _.each(captured, function(pos) {
					  var piece = board.getPiece(pos);
					  if (piece !== null) {
						  piece = piece.changeOwner(board.player);
						  move.movePiece(pos, pos, piece);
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
	  
		//	trying to let the first player complete the center setup - doesn't work nice, so forget it
//		var scores = getScores( design, board);		
//		if (scores[ board.player] == 1) {
//			//	drop opponent's pieces on free center positions
//			_.each( design.zonePositions( design.getZone( "center-zone"), board.player), function( cp) {
//				if (cp == move.actions[ 0][ 1][ 0]) return;
//				if (board.getPiece( cp) === null) move.dropPiece( cp, Dagaz.Model.createPiece( 0, design.nextPlayer( board.player)), 2);
//			});
//		}
//		move.goTo( board.player - 1);	//	same player continues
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
