(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chess960-setup") {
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

//	assuming pos is in white's setup zone, returns the opposite position in black's setup zone.
var oppositePos = function( pos) {
	return pos - 56;	//	(7*8)
}

//	creates white (on avail[ix]) and black (on opposite pos) pieces
//	adjusts avail
//	returns the pos on which the white piece was added
var addPieces = function( board, type, avail, ix) {
	if (_.isUndefined( ix)) {
		ix = 0;
		if (avail.length > 1) {
		  ix = _.random(0, avail.length - 1);
		}
	}
	var pos = avail[ix];
	board.setPiece( pos, Dagaz.Model.createPiece( type, 1));
	board.setPiece( oppositePos( pos), Dagaz.Model.createPiece( type, 2));
	return avail.splice( ix, 1)[0];	//	removes from avail the  element on index ix and returns it as a scalar
}

var setup = Dagaz.Model.setup;Dagaz.Model.setupSeed = null;

Dagaz.Model.setup = function(board) {
	var seed = getSeed();
	console.log("Seed: " + seed);
	Math.seedrandom(seed);
	if (getSetup()) {
		setup(board);
		return;
	}	Dagaz.Model.setupSeed = seed;	
	var design = Dagaz.Model.design;

	var avail = Array.from( design.zonePositions( design.getZone( "first-rank"), 1));
	//	King first
	var type = design.getPieceType( "King");
	var iKing = _.random( 1, avail.length - 2);	//	exclude corner positions
	addPieces( board, type, avail, iKing);
	//	next the rooks on both sides of the king
	type = design.getPieceType( "Rook");
	addPieces( board, type, avail, _.random( iKing, avail.length - 1));		//	first Rook to the right, so the left part remains untouched
	addPieces( board, type, avail, _.random( 0, iKing - 1));				//	next Rook to the left
	//	then the Bishops, that need to be on different colored squares
	type = design.getPieceType( "Bishop");
	var iBishop1 = _.random( 0, avail.length - 1);
	var b1Pos = addPieces( board, type, avail, iBishop1);
	var iBishop2 = _.random( 0, avail.length - 1);
	var b2Pos = avail[ iBishop2];
	while (b1Pos % 2 == b2Pos % 2) {
		iBishop2 = _.random( 0, avail.length - 1);
		b2Pos = avail[ iBishop2];
	}
	addPieces( board, type, avail, iBishop2);
	//	finally the two knights and the queen
	type = design.getPieceType( "Knight");
	addPieces( board, type, avail);
	addPieces( board, type, avail);
	type = design.getPieceType( "Queen");
	addPieces( board, type, avail);
}

})();
