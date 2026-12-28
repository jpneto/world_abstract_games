(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "crossbars-invariant") {
     checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);			//	limit to first actions
}


//	returns the hex directions, ordered clockwise
var getAllDiagDirections = function( design) {
	if (_.isUndefined( design.allDiagDirections)) {
		design.allDiagDirections = [ design.getDirection( "ne"), design.getDirection( "se"), design.getDirection( "sw"), design.getDirection( "nw")];
	}
	return design.allDiagDirections;
}

//	returns the list[by player] of lists[by bar idx] of grouppositions on the board
var getAllBars  = function( design, board) {
	var barDir = design.getDirection( "e");		//	white: left to right
	if (_.isUndefined( board.allBars)) {
		var done = []; var bars = [];
		_.each( design.allPlayers(), function(plr) { bars[ plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			if (_.indexOf( done, pos) >= 0) return;
			var piece = board.getPiece( pos);
			if (piece === null) return;
			var bar = [ pos];
			for (var i = 0; i < bar.length; i++) {
				var p = design.navigate( piece.player, bar[i], barDir);
				if ((p === null) || (_.indexOf( bar, p) >= 0)) break;
				var x = board.getPiece( p);
				if ((x === null) || (x.player != piece.player)) break;
				bar.push( p); done.push( p);				
			}
			bars[ piece.player].push( bar);
		});
		board.allBars = bars;
	}
	return board.allBars;
}

//	input	bars	lists[by bar idx] of grouppositions: 
//	returns the list of bar sizes, in descending order
var getBarSizes = function( bars) {
	return _.sortBy( _.map( bars, function( bar) { return bar.length;}), function( sz) { return -sz;});
}

//	returns true if something got legally captured (custodian), which are added to captured list
var checkDirection = function( design, board, pos, dir, captured) {
  while (pos !== null) {
      pos = design.navigate( board.player, pos, dir);
      if (pos !== null) {
          var piece = board.getPiece( pos);
          if (piece === null) return false;
          if (piece.player == board.player) return captured.length == 1;	//	only capture singles
          captured.push( pos);
      }
  }
  return false;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	if (board.move && board.move.mode == 1) {		//	played move is of swap-type = drop on enemy stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(just good practice when dropping on another stone)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function( move) {
		var target = move.actions[0][1][0];
		switch (move.mode) {
			case 0:			//	drop-type
				_.each( getAllDiagDirections( design), function( dir) {
					var captured = [];
					if (checkDirection( design, board, target, dir, captured)) {
						_.each( captured, function( target) {
							var piece = board.getPiece( target);
							if (piece !== null) {			//	defensive
								piece = piece.changeOwner( board.player);
								move.movePiece( target, target, piece);
							}
						});
					}
				});				
				break;
		}
	});

	CheckInvariants(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);
	
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[2];
	
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

//	returns the list[by player] of the score for each (= largest bar cascading)
var getScores = function( design, board) {

	if (_.isUndefined( board.allScores)) {
		var scores = [];
		var barSizes = [];
		_.each( design.allPlayers(), function( plr) {
			barSizes[ plr] = getBarSizes( getAllBars( design, board)[ plr]);
		});
		var decidingBar = Math.min( barSizes[ 1].length, barSizes[ 2].length);
		for (var i = 0 ; i < decidingBar ; i++) {
			if (barSizes[ 1][ i] != barSizes[ 2][ i]) {
				decidingBar = i;	//	will break the loop too
			}
		}
		_.each( design.allPlayers(), function( plr) {
			scores[ plr] = _.isUndefined( barSizes[ plr][ decidingBar]) ? 0 : barSizes[ plr][ decidingBar];
		});
	
		board.allScores = scores;
	}
	return board.allScores;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	board.generate( design);
	if (board.moves.length == 0) {		//	board is full
		var scores = getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals( design, board, player);
}

})();
