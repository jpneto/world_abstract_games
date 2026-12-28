(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rotary-rotation") {
      checkVersion(design, name, value);
  }
}


var popupPosCnt = 8;	//	max number of positions in a (promotion/rotation choice) popup

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

Dagaz.Model.defPopups = function( view) {
	var dialogY = (12 + (396 - 55) / 2) | 0;	//	55 = height of dialog
	//	create all popups from 2 and up to popupPosCnt positions
	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions 
		view.defPopup( "Promote" + posCnt, 24 + (396 - (10 + posCnt*(40+2) + 8))/2, dialogY);		//	center on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			view.defPopupPosition( "X" + ip, 10 + ip*(40+2), 8, 40, 40);
		});
	});
}


//	flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;


var familyNames = [];
//	order of the names must be in rotation order (counter- or clockwise doesn't matter)
familyNames[ "King"] = [ "King-X", "King-plus"];
familyNames[ "Queen"] = [ "Queen-X", "Queen-plus"];
familyNames[ "Rook"] = [ "Rook-w-n-e", "Rook-nw-ne-se", "Rook-n-e-s", "Rook-ne-se-sw", "Rook-e-s-w", "Rook-se-sw-nw", "Rook-s-w-n", "Rook-sw-nw-ne"];
familyNames[ "Axe"] = [ "Axe-nw-n-ne", "Axe-n-ne-e", "Axe-ne-e-se", "Axe-e-se-s", "Axe-se-s-sw", "Axe-s-sw-w", "Axe-sw-w-nw", "Axe-w-nw-n"];
familyNames[ "Trident"] = [ "Trident-nw-ne-s", "Trident-n-e-sw", "Trident-ne-se-w", "Trident-e-s-nw", "Trident-se-sw-n", "Trident-s-w-ne", "Trident-sw-nw-e", "Trident-w-n-se"];
familyNames[ "Scythe"] = [ "Scythe-n-s", "Scythe-ne-sw", "Scythe-e-w", "Scythe-se-nw"];
familyNames[ "Pawn"] = [ "Pawn"];

var familyTypes = [];

var getFamilyName = function( design, typeName) {
	return typeName.replace( /-.*/, '');		//	remove hyphen and all the rest
}

//	returns the list of types that make up the family (possible rotations) of given type
var getFamilyTypes = function( design, type) {
	if (_.isUndefined( familyTypes[ type])) {
		var famName = getFamilyName( design, design.pieceNames[ type]);
		familyTypes[ type] = _.map( familyNames[ famName], function( typeName) {
									return design.getPieceType( typeName);
								});
	}
	return familyTypes[ type];
}

//	returns the name of the flipped type
Dagaz.Model.getFlipTypeName = function( design, typeName) {
	var famName = getFamilyName( design, typeName);
	var idx = _.indexOf( familyNames[ famName], typeName);
	if (idx < 0) return null;
	return familyNames[ famName][ (idx + 4) % familyNames[ famName].length];
}


//	override to include unique promoto-to indicator in saved move!!
var pieceToSaveString = Dagaz.Model.pieceToSaveString;

Dagaz.Model.pieceToSaveString = function( piece) {
	var rotIdx = _.indexOf( getFamilyTypes( Dagaz.Model.design, piece.type), piece.type);
	return pieceToSaveString( piece) + "r" + rotIdx;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var promoteTo;
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {
			var pos = move.actions[0][0][0];
			var posTo = move.actions[0][1][0];
			var piece = board.getPiece(pos);
			if ((piece !== null) && (piece.type !== design.getPieceType("Pawn"))
				&& (move.actions[0][2] !== null) 
				&& (move.actions[0][2][0].type != piece.type)		//	so rotation indicated
				) {
				var pieces = [];
				_.each( getFamilyTypes( design, piece.type), function( type) {
					if (pos != posTo || type != piece.type) {	//	
						pieces.push( piece.promote( type));
					}
				});
				move.actions[0][2] = pieces;
			}
		}
	});
	CheckInvariants(board);
}

})();
