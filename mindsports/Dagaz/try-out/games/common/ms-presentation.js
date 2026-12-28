/*	ms-presentation.js
	
	For presenting problems and example games.
	So NOT use together with ms-players-section.js
	
	Include as _last_ common script, so this updateMSGameInfo gets executed first
*/

(function() {

var updatedOnce = false;
var sectionPlayerToMove = null;	//	Players Section player to move

Dagaz.Controller.prevMovesElemID = "initGameMoves";		//	override


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	var app = Dagaz.Controller.app;
	var sm = Dagaz.Controller.getSessionManager( app);
	var smExt = Dagaz.Controller.getSessionManagerExt( app);

	if (!updatedOnce) {
		//	initialise the game - assumes the loading has taken place just before
		
		updatedOnce = true;

		sectionPlayerToMove = app.board.player;
			
		var initFlip = document.getElementById( "initFlip");
		if (initFlip != null) {
			if (initFlip.value == "true" || (initFlip.value == "adapt" && sectionPlayerToMove == 2)) Dagaz.View.flipBoard();
		}
			
		var initAction = document.getElementById( "initAction");
		if (initAction === null || initAction.value.match( /goStart/i)) {
			setTimeout( function() { Dagaz.Controller.goStart();} , 250); 
		}
		
//		Dagaz.View.getViewExt().setAME_handled = true;		//	flag that setAcceptMouseEvent() is taken care of here
	}

	//	disable interaction after stepping back in loaded game (after that play is free).
	var isBeforeMark = smExt.isBeforeMark( sm.current);
//	Dagaz.View.getViewExt().setAcceptMouseEvent( !isBeforeMark);	//	superfluous, temporary! until all caches are refreshed
	Dagaz.Controller.acceptMouseEventDuringPlay = !isBeforeMark;		//	picked up by mindsports-manager.js
	
	updateMSGameInfo( isThinking);	
}

/*
var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {

	//	prevent announcing finish - doesn't work when a player has no moves left
	return null;
  
  return checkGoals( design, board, player);
}
*/

})();
