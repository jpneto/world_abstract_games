(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "xiangqi-rotation") {
      checkVersion(design, name, value);
  }
}



var familyNames = [];
//	order of the names must be in rotation order (counter- or clockwise doesn't matter)
familyNames[ "General"] = [ "General"];
familyNames[ "Cannon"] = [ "Cannon", "Cannon-flip"];
familyNames[ "Elephant"] = [ "Elephant"];
familyNames[ "Knight"] = [ "Knight"];
familyNames[ "Mandarin"] = [ "Mandarin"];
familyNames[ "Rook"] = [ "Rook"];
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
	return familyNames[ famName][ (idx + 1) % familyNames[ famName].length];
}


})();
