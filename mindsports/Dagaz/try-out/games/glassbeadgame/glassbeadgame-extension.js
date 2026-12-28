(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "glassbeadgame-extension") {
      checkVersion(design, name, value);
  }
}

var flipBoard = Dagaz.View.flipBoard;

Dagaz.View.flipBoard = function() {
	flipBoard();
	
	if (Dagaz.View.boardIsFlipped !== null) {
		Dagaz.View.getViewExt().setPiece4ToMove( Dagaz.View.boardIsFlipped ? "FlipIndicator" : "Indicator");
		//	flip score element id's
//		if (document.getElementById( "NorthScore") != null && document.getElementById( "SouthScore") != null) {
//			document.getElementById( "NorthScore").id = "NorthScorePrev";
//			document.getElementById( "SouthScore").id = "NorthScore";
//			document.getElementById( "NorthScorePrev").id = "SouthScore";
//		}
		Dagaz.Controller.updateMSGameInfo();
	}
}

/*	extend moveToSaveString()
*/

var bowlZoneNames = [ "pit-a-zone", "pit-b-zone", "pit-c-zone", "pit-d-zone", "pit-e-zone", "cup-zone"];
var bowlZones;
var bowlNames = [	[]
				,	[ "A", "B", "C", "D", "E", ""]
				,	[ "a", "b", "c", "d", "e", ""]
				];

//	returns the name of the bowl that pos belongs to
var findBowl = function( design, pos) {
	if (_.isUndefined( bowlZones)) {
		bowlZones = _.map( bowlZoneNames, function( zoneName) { return design.getZone( zoneName); });
	}
	var bowl = null;
	_.find( design.allPlayers(), function( plr) {
		return _.some( bowlZones, function( zone, idx) {
			if (design.inZone( zone, plr, pos)) {
				bowl = bowlNames[ plr][ idx];
				return true;
			}
			return false;
		});
	});
	
	return bowl;
}

var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
	//	very different from the usual way: return just the bowl name and the piece-type of the bead that's moving
	var design = Dagaz.Model.getDesign();
	var action = _.find( move.actions, function( action) {	//	find moving action, skip captures (= cleaning up Pits on coming around fully)
					return action[0] !== null && action[1] !== null;
				});
	if (!action) return "?";	//	shouldn't occur
	return posToSaveString( action[0][0], board, design);
}
 
var posToSaveString = function( pos, board, design) {
	//	very different from the usual way: return just the bowl name and the piece-type of the bead that's moving
	var r = "";

	var bowl = findBowl( design, pos);
	var bead = board.getPiece( pos);
	if (bowl === null || bead === null) return "?";	//	shouldn't occur 
	if (_.indexOf( Dagaz.Model.getFullZone( board.player), pos) < 0) r+= "x";		//	from opponents bowl: indirect capture
	r += bowl + bead.type;
	return r;
}

//	override if present
if (Dagaz.Model.skipMovesGenerationOnLoad) {
	Dagaz.Model.skipMovesGenerationOnLoad = function( design, board, pos, notation) {
		//	return true (skip generation for pos) if notation doesn't fit pos
		return posToSaveString( +pos, board, design) != notation && notation != "";		
	}
}


//	returns the score from all the count-values in given list
var bcnt2score = function( list) {
	return _.reduce( list, function( memo, val, idx){ return memo + (val * idx); }, 0);
}

//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	var scores = [ 0];	//	dummy value for player 0
	var cupPos = [ 0, Dagaz.Model.stringToPos( "l11b", design), Dagaz.Model.stringToPos( "l17b", design)];
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = bcnt2score( Dagaz.Model.beadCount( design, board, plr, cupPos[ plr]));
	});
	
	return scores;
}
//	make global
Dagaz.Model.getScores = getScores;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = getScores( app.design, app.board);

	if (document.getElementById( "NorthScore") != null) {
		NorthScore.innerHTML = "N: " + scores[ 2];
		NorthScore.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/glassbeadgame/images/north-alpha.png)";
		NorthScore.style.color = scores[ 2] < 15 ? "purple" :  "green";
	}
	if (document.getElementById( "SouthScore") != null) {
		SouthScore.innerHTML = "S: " + scores[ 1];
		SouthScore.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/glassbeadgame/images/south-alpha.png)";
		SouthScore.style.color = scores[ 1] < 15 ? "purple" :  "green";
	}
	
	if (!_.isUndefined( app.board.indirectCnt)) PlayerToMoveText.innerHTML = "to capture<br /><span style='font-color:purple;font-weight:bold;'>" + app.board.indirectCnt + "</span> gem" + (app.board.indirectCnt > 1 ? "s" : "");

	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = Dagaz.Model.playerToSaveString( app.board.player) + " " + PlayerToMoveText.innerHTML;
}


})();
