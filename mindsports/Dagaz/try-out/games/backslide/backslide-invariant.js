(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "backslide-invariant") {
     checkVersion(design, name, value);
  }
}


/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {
       return moveToSaveString( move, board, 0);	//	limit to first action/drop
}


/*	holds all valid positions from front-zone
*/
var allFrontPositions;

Dagaz.Model.getAllFrontPositions = function( design) {
	if (_.isUndefined( allFrontPositions)) {
		var iFrontZone = design.getZone( "front-zone");
		allFrontPositions = Array.from( design.zonePositions( iFrontZone, 1));
	}
	return allFrontPositions;
}

/*	holds all valid positions from back-zone
*/
var allBackPositions;

Dagaz.Model.getAllBackPositions = function( design) {
	if (_.isUndefined( allBackPositions)) {
		var iBackZone = design.getZone( "back-zone");
		allBackPositions = Array.from( design.zonePositions( iBackZone, 1));
	}
	return allBackPositions;
}


var allPlaneDirections;

//	returns the plane directions, ordered according to the bead-/bit-position in a piece type
var getAllPlaneDirections = function( design) {
	if (_.isUndefined( allPlaneDirections)) {
		allPlaneDirections = [ design.getDirection( "w"), design.getDirection( "s"), design.getDirection( "e"), design.getDirection( "n")];
	}
	return allPlaneDirections;
}
//	make available globally
Dagaz.Model.getAllPlaneDirections = getAllPlaneDirections;


//	returns the directions in which the piece has a beam
var getBeamDirections = function( design, type) {
	return _.filter( getAllPlaneDirections( design), function( dir, id) {
			return ((1 << id) & type) > 0;
		});
}


//	returns the piece type that signifies a 180 degree turn 
var flipType = function( type) {
	return ((type / 4) | 0) + (type % 4) * 4;
}
Dagaz.Model.flipType = flipType;


//	returns the direction associated with the given move-type (mode)
var _mode2dir;
var mode2direction = function( design, mode) {
//	return 3 - mode;		//	see backslide.js
	
	if (_.isUndefined( _mode2dir)) {
		_mode2dir = [];
		_.each( design.pieces[ 0], function( struct) {
			if (struct.type == 1) {		//	drop type
				_mode2dir[ struct.mode] = struct.params[ 0];
			}
		});
	}
	return _mode2dir[ mode];
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();

	//	display lags behind (in particular the monkey shows on its previous position), 
	//	so try this ugly brute force method to clear up.
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 500);
	
	var side = design.getDirection( "side");
	_.each( board.moves, function(move) {
		//	shift tiles in proper direction, which is indicated by the move-type
		var shiftDir = mode2direction( design, move.mode);
		var to = move.actions[0][1][0];
		var pos;
		var sidePos;
		var shiftPos;
		var pce;
		for (pos = to, pce = board.getPiece( pos) ; (pce.type & 15) != 0 ; pos = shiftPos, pce = board.getPiece( pos)) {
			shiftPos = design.navigate( 1, pos, shiftDir);
			move.movePiece( pos, shiftPos, pce, 2);			//	combine with auto-complete
			sidePos = design.navigate( 1, pos, side);	//	also move the other side
			move.movePiece( sidePos, design.navigate( 1, shiftPos, side), board.getPiece( sidePos), 2);
		}
		//	pce is now B0 (or P0), pos is original position
		move.dropPiece( to, pce, 2);	//	original drop was moved, so drop again
		move.dropPiece( design.navigate( 1, to, side), board.getPiece( design.navigate( 1, pos, side)), 2);	//	also drop the other side
	});

	CheckInvariants(board);
}

//	return true if every tile on given poslist has the proper neighbour tile
//	we only have to check the beam directions, since we'll check all tiles
var sideIsSolved = function( design, board, poslist) {
	return _.every( poslist, function( pos) {
				var tile = board.getPiece( pos);
				if (tile === null) return false;
				return _.every( getBeamDirections( design, tile.type), function( beamDir) {
							var nbPos = design.navigate( 1, pos, beamDir);
							if (nbPos === null) return false;
							var nbTile = board.getPiece( nbPos);
							if (nbTile === null) return false;
							return _.indexOf( getBeamDirections( design, nbTile.type), design.opposite( beamDir)) >= 0;
						});
			});
}

var frontIsSolved = function( design, board) {
	return sideIsSolved( design, board, Dagaz.Model.getAllFrontPositions( design));
}

var backIsSolved = function( design, board) {
	return sideIsSolved( design, board, Dagaz.Model.getAllBackPositions( design));
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	
	var frontSolved = frontIsSolved( app.design, app.board);
	var backSolved = backIsSolved( app.design, app.board);
	
	var typeList = _.map( Dagaz.Model.getAllFrontPositions( app.design), function( pos) {
						return app.board.getPiece( pos).type;
					})
	var clas = Dagaz.Model.getClass( typeList);
	
	if (document.getElementById( "FrontSolved") != null) {
		FrontSolved.innerHTML = frontSolved ? "&#10004;" : "&#10008;";	//	resp. check-mark or cross
	}
	if (document.getElementById( "BackSolved") != null) {
		BackSolved.innerHTML = backSolved ? "&#10004;" : "&#10008;";	//	resp. check-mark or cross
	}
	
	if (document.getElementById( "ClassIndicator") != null) {
		ClassIndicator.innerHTML = clas;
	}
	
	if (document.getElementById( "SolutionsMenu") != null) {		//	for BackSlide
		var solOption = Dagaz.Model.getSolOption( typeList);
		if (_.some( SolutionsMenu.options, function( option) { return option.value == solOption && option.disabled; }) ) {
			//	someone found a non-trivial (disabled) solution: enable all
			_.each( SolutionsMenu.options, function( option) { option.disabled = false; });
			alert( "Congratulations for finding a non-trivial solution!\n\nAll solutions are now available in the menu.");
		}
		SolutionsMenu.value = solOption;		//	set proper value
	}
	
	if (document.getElementById( "SolutionNumber") != null) {		//	for SlideShow
		SolutionNumber.value = Dagaz.Model.getSolNumber( typeList);		//	set proper value
	}
	
}


})();
