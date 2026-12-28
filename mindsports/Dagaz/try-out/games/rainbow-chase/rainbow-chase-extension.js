(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rainbow-chase-extension") {
      checkVersion(design, name, value);
  }
}

// Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly - now automatic
Dagaz.Model.passForcedDraw  = false;		//	for app-v2: do NOT declare subsequent forced passes a draw


var flipBoard = Dagaz.View.flipBoard;

Dagaz.View.flipBoard = function() {
	flipBoard();
	
	if (Dagaz.View.boardIsFlipped !== null) {
		var viewExt = Dagaz.View.getViewExt();
		viewExt.setPiece4ToMove( Dagaz.View.boardIsFlipped ? "FlipIndicator" : "Indicator");
		//	flip score element id's
//		if (document.getElementById( "NorthScore") != null && document.getElementById( "SouthScore") != null) {
//			document.getElementById( "NorthScore").id = "NorthScorePrev";
//			document.getElementById( "SouthScore").id = "NorthScore";
//			document.getElementById( "NorthScorePrev").id = "SouthScore";
//		}
		Dagaz.Controller.updateMSGameInfo();
		
		//	flip some Pit images
		flipPitImages( viewExt.view, "Start");
		flipPitImages( viewExt.view, "Out");
		flipPitImages( viewExt.view, "Capt");
	}
}

//	kind is "Start" or "Out"
var flipPitImages = function( view, kind) {
	//	flip Pit<kind> images - pretty ugly coding!
	var southVwPce = view.piece[ "South Pit" + kind];
	var northVwPce = view.piece[ "North Pit" + kind];
	var southImage = document.getElementById( "SouthPit" + kind);
	var northImage = document.getElementById( "NorthPit" + kind);
	if (Dagaz.View.boardIsFlipped) {
		setViewPieceImage( southVwPce, northImage);
		setViewPieceImage( northVwPce, southImage);
	}
	else {
		setViewPieceImage( southVwPce, southImage);
		setViewPieceImage( northVwPce, northImage);
	}
}

//	sets the image (html element) of the given viewPce
//	it assumes the element is loaded!
var setViewPieceImage = function( viewPce, image) {
	viewPce.h = image;
	//	set proper dimensions, or some resizing will occur, to fit one into the dimensions of the other !
	viewPce.dx = image.naturalWidth;
	viewPce.dy = image.naturalHeight;
}


/*	extend moveToSaveString()
*/

var bowlZoneNames = [ "pit-red-zone", "pit-orange-zone", "pit-yellow-zone", "pit-green-zone", "pit-blue-zone", "pit-purple-zone", "cup-zone"];
var bowlZones;
var bowlNames = [	[]
				,	[ "R", "O", "Y", "G", "B", "P", ""]		//	South
				,	[ "R", "O", "Y", "G", "B", "P", ""]		//	North - using the same case shouldn't hurt
				];

//	returns the name (single character) of the bowl that pos belongs to
var findBowl = function( design, pos) {
	if (_.isUndefined( design.allPosBowls)) {
		design.allPosBowls = [];
		if (_.isUndefined( bowlZones)) {
			bowlZones = _.map( bowlZoneNames, function( zoneName) { return design.getZone( zoneName); });
		}
		_.each( design.allPlayers(), function( plr) {
			_.each( bowlZones, function( zone, idx) {
				var bowl = bowlNames[ plr][ idx];
				_.each( design.zonePositions( zone, plr), function( p) {
					design.allPosBowls[ p] = bowl;
				});
			});
		});
	}
	return design.allPosBowls[ pos];
}

var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
	//	very different from the usual way: return just the bowl name and the initial of the name of the bead that's moving
	var design = Dagaz.Model.getDesign();
	if (move.actions.length == 0) return "";	//	forced pass
	var action = _.find( move.actions, function( action) {	//	find moving action, skip captures (= cleaning up Pits on coming around fully)
					return action[0] !== null && action[1] !== null;
				});
	if (!action) return "?";	//	shouldn't occur
	return posToSaveString( action[0][0], board, design);
}
 
var posToSaveString = function( pos, board, design) {
	//	very different from the usual way: return just the bowl name and the initial of the name of the bead that's moving
	var r = "";

	var bowl = findBowl( design, pos);
	var bead = board.getPiece( pos);
	if (bowl === null || bead === null) return "?";	//	shouldn't occur 
	if (_.indexOf( Dagaz.Model.getFullZone( board.player), pos) < 0) r+= "x";		//	from opponents bowl: capture
	r += bowl + bead.getType().charAt( 0);		//	use initial of piece's name; bowl is already a single character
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
// GBG:	return _.reduce( list, function( memo, val, idx){ return memo + (val * idx); }, 0);
	return _.reduce( list, function( memo, val, idx){ return memo + val; }, 0);
}

//	returns the list[by player] of the score for each
var getScores = function( design, board) {
	if (_.isUndefined( board.scores)) {
		board.scores = [ 0];	//	dummy value for player 0
		var cupPos = [ 0, Array.from( design.zonePositions( design.getZone( "cup"), 1))[0], Array.from( design.zonePositions( design.getZone( "cup"), 2))[0] ];
	
		_.each( design.allPlayers(), function( plr) {
			board.scores[ plr] = bcnt2score( Dagaz.Model.beadCount( design, board, plr, cupPos[ plr]));
		});
	}
	
	return board.scores;
}
//	make global
Dagaz.Model.getScores = getScores;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = getScores( app.design, board);

	if (document.getElementById( "NorthScore") != null) {
		NorthScore.innerHTML = "N: " + scores[ 2];
//		NorthScore.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/rainbow-chase/images/north-alpha.png)";
		NorthScore.style.color = scores[ 2] < 25 ? "purple" :  "green";
	}
	if (document.getElementById( "SouthScore") != null) {
		SouthScore.innerHTML = "S: " + scores[ 1];
//		SouthScore.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/rainbow-chase/images/south-alpha.png)";
		SouthScore.style.color = scores[ 1] < 25 ? "purple" :  "green";
	}
	
	var toMoveText = "to sow";
	var tipText = "";
	if (board.moves && _.some( board.moves, function( move) {
							return move.mode == 1 && !move.failed;		//	some valid capture available
						})
		) {
		toMoveText = "to capture<br />now or later";

		tipText = "tip: to capture now, click on any bead from the pit last sown in";
	}

	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = Dagaz.Model.playerToSaveString( board.player) + " " + toMoveText;

	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


})();
