(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rithmomachia-score") {
      checkVersion(design, name, value);
  }
}

//	basically a copy from checkGoals()
//	returns an object that holds the piece count and sumtot for each player
var getScores = function( design, board) {
  var player = board.player;
  var ec = 0; var es = 0; var fc = 0; var fs = 0;
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (Dagaz.Model.isP(piece.type)) return;
      if (player == piece.player) {
          fs += design.price[piece.type];
          fc++;
      } else {
          es += design.price[piece.type];
          ec++;
      }
  });
  
//  if (fc <= 9) return -1;
//  if (ec <= 9) return 1;
//  if (player == 1) {
//      if (fs <= 328) return -1;
//      if (es <= 433) return 1;
//  } else {
//      if (fs <= 433) return -1;
//      if (es <= 328) return 1;
//  }
//  return checkGoals(design, board, player);
  
  var pceCnt = [];
  var sumtot = [];
  _.each( design.allPlayers(), function( plr) {
  	pceCnt[ plr] = plr == player ? fc : ec;
  	sumtot[ plr] = plr == player ? fs : es;  	
  });
    
  return { pceCnt: pceCnt, sumtot: sumtot};
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var design = app.design;
	var scores = getScores( design, app.board);
	
	//	player 2 can own the white pieces and vice versa, based on the chosen setup
	_.each( design.allPlayers(), function( plr) {
		var plrName = design.playerNames[ plr];
		
		var elem = document.getElementById( plrName + "Score");
		if (elem !== null) {
			elem.innerHTML = scores.sumtot[ plr];
		}

		var elem = document.getElementById( plrName + "Counter");
		if (elem !== null) {
			elem.innerHTML = scores.pceCnt[ plr];
			elem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/rithmomachia/images/" + plrName.toLowerCase() + ".png)";
		}
	});	
}


})();
