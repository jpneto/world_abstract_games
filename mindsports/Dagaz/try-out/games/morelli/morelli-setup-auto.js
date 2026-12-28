(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "morelli-setup-auto") {
      checkVersion(design, name, value);
  }
}

var getSetup = function() {
//  var str = window.location.search.toString();
  var str = Dagaz.Model.getHtmlSearch();
  var result = str.match(/\?setup=([^&]+)/);
  if (result) {
      return result[1];
  } else {
      return "";
  }
}

var getSeed = function() {
//  var str = window.location.search.toString();
  var str = Dagaz.Model.getHtmlSearch();
  var result = str.match(/\?seed=([^&]+)/);
  if (result) {
      return result[1];
  } else {
      return "" + _.random(0, 30000);
  }
}

//	returns the diametrical opposite position.
var oppositePos = function( pos) {
	return Dagaz.Model.diametrical( Dagaz.Model.getDesign(), pos);
}

//	creates black (on avail[ix]) and white (on diametrical opposite pos) pieces
//	adjusts avail
//	returns the pos on which the black piece was added
var addPieces = function( board, type, avail, ix) {
	if (_.isUndefined( ix)) {
		ix = 0;
		if (avail.length > 1) {
		  ix = _.random(0, avail.length - 1);
		}
	}
	var pos = avail.splice( ix, 1)[ 0];		//	remove & get pos from avail
	board.dropPiece( null, pos, Dagaz.Model.createPiece( type, 1));			//	dropPiece adjusts reserve too
	var oppPos = avail.splice( _.indexOf( avail, oppositePos( pos)), 1)[ 0];		//	remove & get oppPos from avail
	board.dropPiece( null, oppPos, Dagaz.Model.createPiece( type, 2));
	return pos;
}

var setup = Dagaz.Model.setup;

Dagaz.Model.setupSeed = null;

Dagaz.Model.setup = function(board) {
	var seed = getSeed();
	console.log("Seed: " + seed);
	Math.seedrandom(seed);
	if (getSetup()) {
		setup(board);
		return;
	}
	Dagaz.Model.setupSeed = seed;
	
	var design = Dagaz.Model.design;

	var avail = Dagaz.Model.getOuterZone( design, board);
	var type = design.getPieceType( "Man");
	while (avail.length > 0) {
		addPieces( board, type, avail);
	}
}

})();
