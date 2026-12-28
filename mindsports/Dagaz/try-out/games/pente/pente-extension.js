(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pente-extension") {
     checkVersion(design, name, value);
  }
}

var gameVariant = 0;
Dagaz.Model.getGameVariant = function() {
	return gameVariant;
}

if (document.getElementById( "gameVariant") != null) {
	var gVar = document.getElementById( "gameVariant").value;
	if (gVar == "1" || gVar.match( /^Keryo/i)) gameVariant = 1;
	else if (gVar == "2" || gVar.match( /^Gomoku/i)) gameVariant = 2;
}


var getPiece = function(board, pos) {
  if (pos === null) return null;
  return board.getPiece(pos);
}

var getLine = function(design, board, pos, dir, captured) {
  var r = 1;
  var p = design.navigate(board.player, pos, dir);
  while (p !== null) {
      if (_.indexOf(captured, p) >= 0) break;
      var piece = board.getPiece(p);
      if (piece === null) break;
      if (piece.player == board.player) break;
      p = design.navigate(board.player, p, dir);
      r++;
  }
  return r;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  var dirs = [];
  dirs.push(design.getDirection("n")); dirs.push(design.getDirection("ne"));
  dirs.push(design.getDirection("e")); dirs.push(design.getDirection("se"));
  dirs.push(design.getDirection("s")); dirs.push(design.getDirection("sw"));
  dirs.push(design.getDirection("w")); dirs.push(design.getDirection("nw"));
//  var bc = design.getDirection("bc");
  _.each(board.moves, function(move) {
      var captured = [];
      if (gameVariant != 2) {	//	exclude Gomoku from capturing code
		  if ((move.actions.length > 0) && (move.actions[0][0] === null) && (move.actions[0][1] !== null)) {
			  var pos = move.actions[0][1][0];
			  _.each(dirs, function(dir) {
				  var ix = _.indexOf(dirs, dir);
				  if (ix > 3) ix -= 4;
				  var p = design.navigate(board.player, pos, dir);
				  var piece = getPiece(board, p);
				  if ((piece !== null) && (piece.player != board.player)) {
					  var v = +piece.getValue(ix);
					  if ((v !== null) && (v == 2 || (gameVariant == 1 && v == 3))) {
						  var q = design.navigate(board.player, p, dir);
						  piece = getPiece(board, q);
						  if ((piece !== null) && (piece.player != board.player)) {
							  var r = design.navigate(board.player, q, dir);
							  piece = getPiece(board, r);
							  if ((piece !== null) && (piece.player == board.player)) {
								  captured.push(p);
								  captured.push(q);
							  }
							  else if (piece !== null && gameVariant == 1) {
								  var s = design.navigate(board.player, r, dir);
								  piece = getPiece(board, s);
								  if ((piece !== null) && (piece.player == board.player)) {
									  captured.push(p);
									  captured.push(q);
									  captured.push(r);
								  }
							 }
						  }
					  }
				  }
			  });
		  }
      }
      var positions = [];
      var pieces = [];
      _.each(captured, function(p) {
          _.each(dirs, function(dir) {
              var ix = _.indexOf(dirs, dir);
              if (ix > 3) ix -= 4;
              var q = design.navigate(board.player, p, dir);
              if ((q !== null) && (_.indexOf(captured, q) < 0)) {
                  var piece = board.getPiece(q);
                  if ((piece !== null) && (piece.player != board.player)) {
                      var v = getLine(design, board, q, dir, captured);
                      while (q !== null) {
                          var piece = board.getPiece(q);
                          if (piece === null) break;
                          if (piece.player == board.player) break;
                          var k = _.indexOf(positions, q);
                          if (k < 0) {
                              k = positions.length;
                              positions.push(q);
                              pieces.push(piece);
                          } else {
                              piece = pieces[k];
                          }
                          pieces[k] = piece.setValue(ix, v);
                          q = design.navigate(board.player, q, dir);
                      }
                  }
              }
          });
          move.capturePiece(p);
      });
      if (captured.length > 0) {
          move.addValue(board.player, captured.length);
//	we don't show the captured pieces, but a counter instead.
//          var pos = design.navigate(board.player, 0, bc);
//          var piece = Dagaz.Model.createPiece(1, board.player);
//          while (pos !== null) {
//              if (board.getPiece(pos) === null) {
//                  move.dropPiece(pos, piece);
//                  if (pos !== null) {
//                      pos = design.navigate(board.player, pos, bc);
//                      move.dropPiece(pos, piece);
//                  }
//                  break;
//              }
//              pos = design.navigate(board.player, pos, bc);
//          }
      }
      for (var i = 0; i < positions.length; i++) {
          move.movePiece(positions[i], positions[i], pieces[i]);
      }
  });
  CheckInvariants(board);
}


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	var scores = [ 0];	//	dummy value for player 0
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = board.getValue( plr) | 0;
	});
	
	return scores;
}
//	make global
Dagaz.Model.getScores = getScores;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	if (gameVariant == 2) {	//	Gomoku
		if (document.getElementById( "CaptCounters") != null) {
			CaptCounters.style.visibility = 'hidden';
		}
	}
	else {
		if (document.getElementById( "CaptCounters") != null) {
			CaptCounters.style.visibility = 'visible';
			var boardVar = Dagaz.Model.getBoardVariantFolder('\\d+x\\d+');
			var app = Dagaz.Controller.app;
			var scores = getScores( app.design, app.board);

			if (document.getElementById( "WhiteCounter") != null) {
				WhiteCounter.innerHTML = scores[ 1];
				WhiteCounter.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/pente/images" + boardVar + "/wstone.png)";
			}
			if (document.getElementById( "BlackCounter") != null) {
				BlackCounter.innerHTML = scores[ 2];
				BlackCounter.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/pente/images" + boardVar + "/bstone.png)";
			}
		}
	}
}

})();
