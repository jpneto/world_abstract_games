(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "slyde-extension") {
     checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
       return moveToSaveString( move, board, 0);		//	save only key move
}


var allHalvesVert;
//	returns the list of HalvesVert (top-bottom) (= list of positions)
var getAllHalvesVert = function( design) {
	if (_.isUndefined( allHalvesVert)) {
		allHalvesVert =	[ Array.from( design.zonePositions( design.getZone( "top-half-zone"), 1))
						, Array.from( design.zonePositions( design.getZone( "bot-half-zone"), 1))
						];
	}
	return allHalvesVert;
}

var allHalvesHori;
//	returns the list of HalvesHori (left-right) (= list of positions)
var getAllHalvesHori = function( design) {
	if (_.isUndefined( allHalvesHori)) {
		allHalvesHori =	[ Array.from( design.zonePositions( design.getZone( "left-half-zone"), 1))
						, Array.from( design.zonePositions( design.getZone( "right-half-zone"), 1))
						];
	}
	return allHalvesHori;
}

//	returns true if the whole board shows mirrored positions between players, in any of two symmetries
//	optional mirDir may limit to a specific mirror direction
//	optional positions may limit the board positions that are checked
var isSymmetrical = function( design, board, mirDir, positions) {

	if (_.isUndefined( mirDir)) {						//	check all symmetries
		if (_.isUndefined( board.isSymmetrical)) {		//	determine only once for each board
			//	only check the (proper) half of the board for each symmetrie
			board.isSymmetrical = isSymmetrical( design, board, design.getDirection( "mir-hor"), getAllHalvesHori( design)[0]) 
								|| isSymmetrical( design, board, design.getDirection( "mir-ver"), getAllHalvesVert( design)[0]);
		}
		return board.isSymmetrical;
	}

	if (_.isUndefined( positions)) {
		positions = Dagaz.Model.getAllBoardPositions( design);
	}
	
	return _.every( positions, function( pos) {
				var pce = board.getPiece( pos);
				var mPce = board.getPiece( design.navigate( 1, pos, mirDir));
				return	(pce === null && mPce === null)
					||	(pce !== null && mPce !== null && pce.player == design.nextPlayer( mPce.player) && pce.type == mPce.type);
			});
}


var allOrthoDirections;
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.map( [ "n", "s", "e", "w"], function( dirName) {
									return design.getDirection( dirName);
								});
	}
	return allOrthoDirections;
}


/*	(local) getGroups( design, board)
	returns the list[by player] of the lists[by group idx] of grouppositions on the board
*/
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {		//	calculate only once for each board
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( getAllOrthoDirections( design), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push(group);
		});
		
		board.allGroups = groups;
	}
	return board.allGroups;
}
Dagaz.Model.getGroups = getGroups;


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();
	
	_.each( board.moves, function( move) {
		switch (move.mode) {
			case 0:				//	swap-type 
				move.actions[ 0][ 2][ 0] = move.actions[ 0][ 2][ 0].promote( design.getPieceType( "Man2"));		//	make immobile
				break;
				
			case 1:				//	toggle-type
				//	verify that it's not the initial board and the board position is symmetrical
				if (!board.move || !isSymmetrical( design, board)) {
					move.failed = true;
					break;
				}
				break;
		}
	});

	CheckInvariants(board);
}

/*	(local) getGroupSizes( groups)
	input	groups	lists[by group idx] of grouppositions: 
	returns the list of group sizes, in descending order
*/
var getGroupSizes = function( groups) {
	return _.sortBy( _.map( groups, function( group) { return group.length;}), function( sz) { return -sz;});
}
Dagaz.Model.getGroupSizes = getGroupSizes;

//	returns the size of the largest group, regardless of player
var maxGroupSize = function( groups) {
	var grpSizes = [];
	_.each( Dagaz.Model.getDesign().allPlayers(), function( plr) {
		grpSizes[ plr] = getGroupSizes( groups[ plr]);
	});
	return _.max( _.map( grpSizes, function( sizes) {
						return (_.isUndefined( sizes) || sizes.length == 0) ? 0 : sizes[ 0];
					}));
}
Dagaz.Model.maxGroupSize = maxGroupSize;


//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	
	var scoreMethod = Dagaz.Model.getCascadingScores;	//	default - and definitive 
	if (_.isUndefined( scoreMethod)) scoreMethod = Dagaz.Model.getTriangularScores;		//	getTriangularScores still is used in the AI
	
	if (document.getElementById( "ScoringMethod") != null) {
		if (+ScoringMethod.options[ ScoringMethod.selectedIndex].value == 1)
			scoreMethod = Dagaz.Model.getTriangularScores;
	} 
	
	return scoreMethod( design, board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);
	var boardVar = Dagaz.Model.getBoardVariantFolder('\\d+x\\d+');
	
	_.each( [ "WhiteCounter", "BlackCounter"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		var plr = i + 1;
		if (cntrElem != null) {
			cntrElem.innerHTML = scores[ plr];
			cntrElem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/slyde/images" + boardVar + "/" + cntrName.charAt(0).toLowerCase() + "man.png)";
		} 
	});
	
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when current player has no moves
	board.generate( design);
	if (board.moves && board.moves.length == 0) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon]) return 1;
		if (scores[ player] < scores[ oppon]) return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

//	*** AI ***

Dagaz.AI.getEval = function( design, board) {

  if (_.isUndefined( board.eval)) {
//      var scores = Dagaz.Model.getScores( design, board);		//	doesn't feel intelligent with cascading scoring
      //			more of a continuous scale
      var scores = Dagaz.Model.getTriangularScores ? Dagaz.Model.getTriangularScores( design, board) : Dagaz.Model.getScores( design, board);
      board.eval = scores[ board.player] - scores[ design.nextPlayer( board.player)];
  }
  return board.eval;
}

Dagaz.AI.eval = function( design, params, board, player) {
  var r = Dagaz.AI.getEval(design, board);
  if (!Dagaz.AI.isFriend(player, board.player)) {
      r = -r;
  }
  return r;
}


})();
