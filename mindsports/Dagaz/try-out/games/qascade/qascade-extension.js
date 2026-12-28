(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "qascade-extension") {
     checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
Dagaz.Model.moveToSaveString = function( move, board) {
	var design = Dagaz.Model.getDesign();
	var hexhexSave = "-"; 	//	extra savestring (in visual coordinates) for display in player section move list
							//	keep app-internal as first part for ms-quick-load (which splits on '-')
	switch (move.mode) {
		case 3:		//	pass
			return "";
			break;
			
		case 4:		//	twist - add the 3 hexhex positions
			var pceStr = move.actions[0][2][0].getType();
			var walksDirs = [];		//	holds two walks, of which only 1 is valid - also see zrf
			if (pceStr == "AC") {
				walksDirs.push( _.map( [ 'bw', 'se', 'n', 'sw'], function( d) { return design.getDirection( d)} ));
				walksDirs.push( _.map( [ 'be', 'nw', 's', 'ne'], function( d) { return design.getDirection( d)} ));
			}
			else {		//	CW
				walksDirs.push( _.map( [ 'bw', 'ne', 's', 'nw'], function( d) { return design.getDirection( d)} ));
				walksDirs.push( _.map( [ 'be', 'sw', 'n', 'se'], function( d) { return design.getDirection( d)} ));
			}
			_.find( walksDirs, function( wDirs) {
				var pos = move.actions[0][1][0];
				pos = design.navigate( board.player, pos, wDirs[0]);
				if (pos === null || !_.contains( getAllTopBoardPositions( design), pos)) return false;
				hexhexSave += posToHexhexString( pos, design);	//	first hexhex pos
				for (var i = 1 ; i < wDirs.length-1 ; i++) {			//	last direction goes to first pos, so forget it
					pos = design.navigate( board.player, pos, wDirs[i]);	//	always good, since it was a valid move
					hexhexSave += posToHexhexString( pos, design);
				}
				return true;
			});
			break;
			
		default:		//	free, bound, place
			hexhexSave += posToHexhexString( move.actions[0][1][0], design);
			break;
	}
    return moveToSaveString( move, board, 0) + hexhexSave;		//	save only key move + extra savestring (in visual coordinates)
}

//	returns the (visual) hexhex coordinates
//	or null if given pos doesn't map to it
var posToHexhexString = function( pos, design) {
	var idx = _.indexOf( getAllTopBoardPositions( design), pos);
	if (idx < 0) return null;
	return Dagaz.Model.posToString( getAllVisualHexhexPositions( design)[ idx], design);
}

Dagaz.Model.saveDroppedType = true;		//	AC or CW (or S)

//	override
var pieceToSaveString = Dagaz.Model.pieceToSaveString;
Dagaz.Model.pieceToSaveString = function( piece) {
	var pceStr = piece.getType();
	return	pceStr == "Stone" ? "" :	//	forget dropped type on placement
			pieceToSaveString( piece);
}


var allHexDirections;
//	returns the visual hex directions
var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = _.map( [ "n", "ne", "se", "s", "sw", "nw"], function( d) { return design.getDirection( d)} );
	}
	return allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;


//	holds all valid positions for each layer (actually it's all one layer)
var allBotBoardPositions;
var getAllBotBoardPositions = function( design) {
	if (_.isUndefined( allBotBoardPositions)) allBotBoardPositions = Array.from( design.zonePositions( design.getZone( "vertices-zone"), 1));	//	 player doesn't matter
	return allBotBoardPositions;
}
Dagaz.Model.getAllBotBoardPositions = getAllBotBoardPositions;

var allTopBoardPositions;
var getAllTopBoardPositions = function( design) {
	if (_.isUndefined( allTopBoardPositions)) allTopBoardPositions = Array.from( design.zonePositions( design.getZone( "hexhex-zone"), 1));	//	 player doesn't matter
	return allTopBoardPositions;
}
Dagaz.Model.getAllTopBoardPositions = getAllTopBoardPositions;

var allBoardPositions;
var getAllBoardPositions = function( design) {
	if (_.isUndefined( allBoardPositions)) allBoardPositions = getAllTopBoardPositions( design).concat( getAllBotBoardPositions( design));	//	 player doesn't matter
	return allBoardPositions;
}
Dagaz.Model.getAllBoardPositions = getAllBoardPositions;

var allVisualHexhexPositions;
var getAllVisualHexhexPositions = function( design) {
	if (_.isUndefined( allVisualHexhexPositions)) allVisualHexhexPositions = Array.from( design.zonePositions( design.getZone( "visual-hexhex-zone"), 1));	//	 player doesn't matter
	return allVisualHexhexPositions;
}
//Dagaz.Model.getAllVisualHexhexPositions = getAllVisualHexhexPositions;


/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
	
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllTopBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each( getAllHexDirections( design), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
      groups[ piece.player].push( group);
  });
  return groups;
}
//	make available globally
Dagaz.Model.getGroups = getGroups;


//	returns the score from the given groups = list[ by grpIdx] of grouppositions on the board
//var groups2score = function( groups) {
//	return groups.length > 0 ? _.reduce( groups, function( memo, group){ return memo + group.length; }, 0) : 0;
//}


/*	also extend updateMSGameInfo() to show the scores
*/

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
//	var groups = getGroups( design, board);
//	var scores = [];
//	_.each( design.allPlayers(), function( plr) { scores[ plr] = groups2score( groups[ plr]); });
//		
//	return scores;

	if (_.isUndefined( board.scores)) board.scores = Dagaz.Model.getCascadingScores( design, board);

	return board.scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);
	var boardVar = Dagaz.Model.getBoardVariantFolder('base\\d+');
	
	_.each( [ "WhiteScore", "BlackScore"], function( cntrName, i) {
		var cntrElem = document.getElementById( cntrName);
		var plr = i + 1;
		if (cntrElem != null) {
			cntrElem.innerHTML = scores[ plr];
			cntrElem.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/qascade/images" + boardVar + "/" + cntrName.charAt(0).toLowerCase() + "stone.png)";
		} 
	});
	
	var toMoveText = "to place";
	var tipText = "";
	if (app.board.moves && app.board.moves.length > 0) {
		switch (app.board.moves[0].mode) {
			case 0:
				toMoveText += " bound";
				break;				
			case 1:
				toMoveText += " free";
				break;
			case 2:
				break;
			case 3:		//	pass or
			case 4:		//	twist
				toMoveText = "to twist";
				tipText = " (or click a stone to pass)";
				tipText = (Dagaz.Controller.mousewheelOff ? "tip: first choose twist direction" : "tip: turn mouse wheel to choose twist direction") + tipText;
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}

//	little hack to adjust the visual positioning of the board cells,
//	since they really need a fraction.
//	so, every 3 columns (visual) an extra pixel is added or subtracted from the x position (depending on the column distance to the central column).
Dagaz.View.adjustPositions = function( view) {
	var xRefCoord = 'a';		//	higher means more to the left
	var yRefCoord = '1';		//	higher means more to the right

	_.each( view.pos, function( viewStruct) {
		var res = viewStruct.name.match( /([a-z])(\d+)/);
		if (res) {		//	defensive
			var xCoord = res[1];
			var yCoord = res[2];
			var xDif = xCoord.charCodeAt( 0) - xRefCoord.charCodeAt( 0);
			var yDif = +yCoord - +yRefCoord;
			
			if (yDif > xDif) viewStruct.x += ((yDif - xDif + 1) / 3) | 0;
			if (yDif < xDif) viewStruct.x -= ((xDif - yDif + 1) / 3) | 0;
		}
	});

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
