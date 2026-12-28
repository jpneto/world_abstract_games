(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chakra-flip") {
      checkVersion(design, name, value);
  }
}


var familyNames = [];
//	order of the names must be in rotation order (counter- or clockwise doesn't matter)
//	family names are created to have a unique initial letter
familyNames[ "King"] = [ "King"];
familyNames[ "Queen"] = [ "Queen"];
familyNames[ "Samurai"] = [ "Samurai"];
familyNames[ "Monk"] = [ "Monk"];
familyNames[ "Ape"] = [ "Monkey"];
familyNames[ "Courtesan"] = [ "Courtesan"];
familyNames[ "Transmitter"] = [ "Chakra-Rnd", "Chakra-Sqr"];	//	so rnd = 0
familyNames[ "Pawn"] = [ "Pawn"];

var familyTypes = [];

var getFamilyName = function( typeName) {
//	return typeName.replace( /-.*/, '');		//	remove hyphen and all the rest - not good enough anymore
	return _.find( _.keys( familyNames), function( famName) {
				return _.some( familyNames[ famName], function( pceName) { return pceName == typeName; });
			});
}
Dagaz.Model.getFamilyName = getFamilyName;

//	returns the list of types that make up the family (possible flip sides) of given type
var getFamilyTypes = function( design, type) {
	if (_.isUndefined( familyTypes[ type])) {
		var famName = getFamilyName( design.pieceNames[ type]);
		familyTypes[ type] = _.map( familyNames[ famName], function( typeName) {
									return design.getPieceType( typeName);
								});
	}
	return familyTypes[ type];
}
Dagaz.Model.getFamilyTypes = getFamilyTypes;


//	disabled 
//	because the regular promotion indicator only shows when the piece changes - and that's enough to indicate 'flip'
//
////	override to include unique promoto-to indicator in saved move!!
//var pieceToSaveString = Dagaz.Model.pieceToSaveString;
//
//Dagaz.Model.pieceToSaveString = function( piece) {
//	var famTypes = getFamilyTypes( Dagaz.Model.design, piece.type);
//	return pieceToSaveString( piece) + (famTypes.length <= 1 ? "" : "" + _.indexOf( famTypes, piece.type));
//}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	_.each(board.moves, function(move) {
		if (move.isSimpleMove()) {
			var pos = move.actions[0][0][0];
			var piece = board.getPiece(pos);
			if (piece !== null) {		//	defensive
				var famTypes = getFamilyTypes( design, piece.type);
				if (famTypes.length > 1) {		//	otherwise no choice
					var pieces = [];
					_.each( famTypes, function( type) {
						pieces.push( piece.promote( type));
					});
					move.actions[0][2] = pieces;
				}
			}
		}
	});
	CheckInvariants(board);
}

})();
