(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rotary-extension") {
      checkVersion(design, name, value);
  }
}

var flipBoard = Dagaz.View.flipBoard;

Dagaz.View.flipBoard = function() {
	flipBoard();
	
	if (Dagaz.View.boardIsFlipped !== null) {
		//	flip all piece images too
		var view = Dagaz.View.getView();
		var design = Dagaz.Model.getDesign();
		var done = [];
		_.each( _.keys( view.piece), function( vwPceName) {
			if (_.indexOf( done, vwPceName) >= 0) return;
			var pceNameParts = vwPceName.match( /(.+) (.+)/);	//	result[0] holds complete match
			var playerName = pceNameParts[ 1];
			var typeName = pceNameParts[ 2];
			if (typeName) {
				var flipTypeName = Dagaz.Model.getFlipTypeName( design, typeName);
				var vwFlipPceName = playerName + " " + flipTypeName;
				//	now swap image elements
				var tmph = view.piece[ vwPceName].h;
				view.piece[ vwPceName].h = view.piece[ vwFlipPceName].h;
				view.piece[ vwFlipPceName].h = tmph;
				done.push( vwPceName);
				done.push( vwFlipPceName);
			}
		});

		Dagaz.Controller.updateMSGameInfo();
	}
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	
	var app = Dagaz.Controller.app;
	
	_.find( [ "King-X", "King-plus"], function( kName) {
		var pos = Dagaz.Model.findPiece( app.design, app.board, app.board.player, [ app.design.getPieceType( kName)]);
		if (pos !== null) {
			Dagaz.View.getViewExt().setPiece4ToMove( kName);
			return true;
		}
		return false;
	});
	
	updateMSGameInfo( isThinking);
		
}


})();
