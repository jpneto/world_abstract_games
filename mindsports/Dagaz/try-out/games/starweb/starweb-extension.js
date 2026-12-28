(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "starweb-extension") {
     checkVersion(design, name, value);
  }
}


//	holds all valid positions
var allBoardPositions;

var getAllBoardPositions = function( design) {
	if (_.isUndefined( allBoardPositions)) allBoardPositions = Array.from( design.zonePositions( design.getZone( "board-zone"), 1));	//	 player doesn't matter
	return allBoardPositions;
}

Dagaz.Model.getAllBoardPositions = getAllBoardPositions;


//	corner  positions
var cornerPositions;

var getCornerPositions = function( design) {
	if (_.isUndefined( cornerPositions)) cornerPositions = Array.from( design.zonePositions( design.getZone( "corner-zone"), 1));	//	 player doesn't matter
	return cornerPositions;
}
  
  
/*	Dagaz.Model.isPass( move, board)
	input	move		ZrfMove object
			board		(optional) ZrfBoard object: the board _before_(!) the given move is played
	returns true if given move constitutes a pass == a drop on one of the player's own piece
*/
Dagaz.Model.isPass = function( move, board) {             //     catch 'pass' move
	if (_.isUndefined( move) || !move.isDropMove()) return false;
	if (_.isUndefined( board)) return move.isPass();
	var piece = board.getPiece( move.actions[0][1][0]);
	return (piece !== null && piece.player == board.player);
}


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {             //     catch 'pass' move
	return Dagaz.Model.isPass( move, board) ? "" : moveToSaveString( move, board);
}


/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
*/
var getGroups = function( design, board) {
  var done = []; var groups = [];
  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( getAllBoardPositions( design), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		_.each(design.allDirections(), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
			if ((x === null) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
      groups[ piece.player].push(group);
  });
  return groups;
}

/*	extend updateMSGameInfo() to show the scores
*/

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];	
	var groups = getGroups( design, board);

	_.each( design.allPlayers(), function( plr) { 
		scores[ plr] = 0;
		_.each( groups[ plr], function( group) {
			var cornerCnt = _.intersection( group, getCornerPositions( design)).length;
			scores[ plr] += (cornerCnt * (cornerCnt + 1)) / 2 | 0; 		//	sigma( cnt)		
		});
	});
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);

	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 1];
	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 2];
}


/*	now: remember if a swap took place - it is important determining the win when scores are equal
*/

Dagaz.Model.hasSwapped = false;

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.getDesign();
	_.each(board.moves, function(move) {
		if (move.isDropMove()) {
			if (move.mode == 1) {	//	swap: set the hasSwapped flag.
				 move.actions.push([ null, null, [{
								  exec: function(obj) {
									  Dagaz.Model.hasSwapped = true;
								  }
							  }], 1]);
			}
		}
	});
	CheckInvariants(board);
}

})();
