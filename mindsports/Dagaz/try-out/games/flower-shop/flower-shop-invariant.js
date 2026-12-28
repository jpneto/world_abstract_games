(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "flower-shop-invariant") {
     checkVersion(design, name, value);
  }
}

//	flags to include dropped piece indicator in saved move string
Dagaz.Model.saveDroppedType = true;


//	returns the list[by group idx] of stalk-group-positions on the board
var getStalkGroups = function( design, board) {
	if (_.isUndefined( board.stalkGroups)) {
		var done = []; var groups = [];
		var stalk = design.getPieceType( "Stalk");

		_.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null || piece.type != stalk) return;
			if (_.indexOf( done, pos) >= 0) return;
			var group = [ pos];
			for (var i = 0; i < group.length; i++) {
				_.each( design.allDirections(), function( dir) {
					var p = design.navigate( piece.player, group[ i], dir);
					if ((p === null) || (_.indexOf( group, p) >= 0)) return;
					var x = board.getPiece( p);
					if ((x === null) || (x.type != stalk)) return;
					group.push( p); done.push( p);
				});
			}
			groups.push( group);
		});
		board.stalkGroups = groups;
	}
	return board.stalkGroups;
}


//	returns the list[by type] of the piece count adjacent to the given pos
var countAllAdjacent = function( design, board, pos) {
	if (_.isUndefined( board.allAdjacentCount)) { board.allAdjacentCount = []; }
	if (_.isUndefined( board.allAdjacentCount[ pos])) 
	{	var allAdj = [];
		_.each( _.range( design.pieces.length), function( type) {	allAdj[ type] = 0;	});
	
		_.each( design.allDirections(), function( dir) {
			var p = design.navigate( 1, pos, dir);			//	any player will do
			if (p !== null) {
				var x = board.getPiece( p);
				if (x === null) return;
				allAdj[ x.type]++;
			}
		});
	
		board.allAdjacentCount[ pos] = allAdj;
	};
	return board.allAdjacentCount[ pos];
}

//	returns the number of pieces of given type that the given pos is adjacent to
var countAdjacentOfType = function( design, board, pos, type) {
	return countAllAdjacent( design, board, pos)[ type];
}

//	returns the list[by group idx] of Flower pieces(!) that are adjacent to group idx
var getAdjacentFlowers = function( design, board, stalkGroups) {
	if (_.isUndefined( board.allAdjacentFlowers)) {
		var adjFlowers = [];
		var flower = design.getPieceType( "Flower");
		_.each( stalkGroups, function( group, idx) {
			var grpFlwrs = [];
			var done = [];
			_.each( group, function( pos) {
				_.each( design.allDirections(), function( dir) {
					var p = design.navigate( 1, pos, dir);			//	any player will do
					if ((p === null) || (_.indexOf( done, p) >= 0) || (_.indexOf( group, p) >= 0)) return;
					var x = board.getPiece( p);
					if ((x === null) || (x.type != flower)) return;
					grpFlwrs.push( x); done.push( p);
				});				
			});
			adjFlowers.push( grpFlwrs);
		});
		board.allAdjacentFlowers = adjFlowers;
	}
	return board.allAdjacentFlowers;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	var flower = design.getPieceType( "Flower");
	var stalk = design.getPieceType( "Stalk");

	_.each( board.moves, function(move) {
		var target = move.actions[0][1][0];
		
		switch (move.actions[0][2][0].type) {		//	dropped piece
			
			case flower:		//	look for a couple of stalks or a flower adjacent to drop pos
				if (countAdjacentOfType( design, board, target, stalk) > 1
					|| countAdjacentOfType( design, board, target, flower) > 0
					) {
					move.failed = true;
					break;
				}
				break;

			case stalk:			//	look for an adjacent flower that is already adjacent to another stalk
				if (_.some( design.allDirections(), function( dir) {
						var p = design.navigate( 1, target, dir);			//	any player will do
						if (p === null) return false;
						var x = board.getPiece( p);
						if ((x === null) || (x.type != flower)) return false;
						return countAdjacentOfType( design, board, p, stalk) > 0;
					})) {
					move.failed = true;
					break;
				}
				break;
		}

		if (!move.failed) {	
			//	look for mixed colors adjacent to a plant (= stalk-group), after this move
			var newBrd = board.apply( move);
			var stalkGroups = getStalkGroups( design, newBrd);
			if (_.some( getAdjacentFlowers( design, newBrd, stalkGroups), function( flwrs) {
					var colors = _.map( flwrs, function( flw) {	return flw.player;	});
					return _.uniq( colors).length > 1;
				})) {
				move.failed = true;
			}
			else {
				//	move is good; now see if the second move in a turn can be made
				if (newBrd.player == board.player) {		//	second move of current player to follow
					//	generating is time consuming (but overriding isTurnContinuation() instead doesn't show next player to move)
					//	so first try to find an empty pos without adjacent pieces - that is always good for placement
					if (!_.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {
							if (newBrd.getPiece( pos) !== null) return false;
							var allAdj = countAllAdjacent( design, newBrd, pos);
							return _.every( _.range( design.pieces.length), function( type) {	return allAdj[ type] == 0;	});
						})) {
						//	no empty pos without adjacent pieces: check availability of second move
						newBrd.generate( design);
						if (newBrd.moves.length == 0) {			//	no continuation available
							move.goTo( board.player == 1 ? 1 : 3);	//	skip second move, go to opponent's move so submit-button is available
						}
					}
				}
			}
		}
	});

	CheckInvariants( board);
}

//	override Dagaz.Model.isTurnContinuation( board) so submit-button is available when game ends after first placement of a turn
//	unfortunately, the app still expects the second move of last player - technically correct, but confusing in Player Section
//var isTurnContinuation = Dagaz.Model.isTurnContinuation;
//
//Dagaz.Model.isTurnContinuation = function( board) {
//	if (isTurnContinuation( board)) {		//	second move of last player to follow
//		board.generate( Dagaz.Model.getDesign());
//		return board.moves.length > 0;	//	when no continuation available, don't continue turn (duh)
//	}
//	return false;
//}


//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
		board.scores = [];
		_.each( design.allPlayers(), function( plr) {	board.scores[ plr] = 0;	});
		var stalkGroups = getStalkGroups( design, board);
		var adjFlowers = getAdjacentFlowers( design, board, stalkGroups);
		_.each( stalkGroups, function( stalks, idx) {
			var flwrs = adjFlowers[ idx];
			if (flwrs.length > 0) {
				board.scores[ flwrs[ 0].player] += stalks.length * flwrs.length;
			}
		});
	}
	
	return board.scores;
}
Dagaz.Model.getScores = getScores;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;

	var scores = getScores( app.design, app.board);
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "RedScore") != null) RedScore.innerHTML = scores[ 2];

	var toMoveText = "to place";
	var tipText = Dagaz.Controller.mousewheelOff ? "tip: first choose which piece to place" : "tip: turn mouse wheel to choose which piece to place";
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
	
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	board.generate( design);
	if (board.moves.length == 0) {
		var scores = getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals( design, board, player);
}

})();
