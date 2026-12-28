(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chakra-promotion") {
     checkVersion(design, name, value);
  }
}


var popupPosCnt = 5;	//	max number of positions in a (promotion choice) popup

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

Dagaz.Model.defPopups = function( view) {
	var cell = { w:50, h:50};
	var dialogY = (12 + (396 - (cell.h + 15)) / 2) | 0;	//	(cell.h + 15) = height of dialog
	//	create all popups from 2 and up to popupPosCnt positions
	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions 
		view.defPopup( "Promote" + posCnt, 24 + (396 - (10 + posCnt*(cell.w+2) + 8))/2, dialogY);		//	center on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			view.defPopupPosition( "X" + ip, 10 + ip*(cell.w+2), 8, cell.w, cell.h);
		});
	});
}


//	flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;


//	override to include unique promoto-to indicator in saved move!!
//var pieceToSaveString = Dagaz.Model.pieceToSaveString;

Dagaz.Model.pieceToSaveString = function( piece) {
	return Dagaz.Model.getFamilyName( piece.getType()).charAt(0);	//	famName's initial created unique; both chakra's use the same 'flip' initial 
}


/*	Dagaz.Model.countPieces( design, board, player)
	input	design	ZrfDesign object
			board	ZrfBoard object
			player	integer: player index
	returns	an array[ piece type] of the number of on-board pieces of given player
*/
Dagaz.Model.countPieces = function(design, board, player) {
  var piecesCount = [];
  //	set count = 0 for every type
  _.each( _.keys( design.pieceNames), function (i) { piecesCount[ i] = 0});
  var positions = design.allPositions();
  for (var i = 0; i < positions.length; i++) {
       var piece = board.getPiece(positions[i]);
       if ((piece !== null) && (piece.player == player)) {
           piecesCount[ piece.type]++;
       }
  }
  return piecesCount;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  var pawn   = design.getPieceType("Pawn");
  var lastRank = design.getZone( "last-rank");
  var piecesCount = Dagaz.Model.countPieces( design, board, board.player);
  var piecesCaptured = 
	_.map( piecesCount, function( cnt, type) {
			if (type == design.getPieceType("Courtesan")
				|| type == design.getPieceType("Monkey")) return 2 - cnt;
			else if (type == design.getPieceType("Queen")
				|| type == design.getPieceType("Samurai")
				|| type == design.getPieceType("Monk")) return 1 - cnt;
			return 0;	//	any other type: not available to promote to
	});
  _.each(board.moves, function(move) {
      if (!move.failed && move.isSimpleMove()) {
          var pos = move.actions[0][0][0];
          var posTo = move.actions[0][1][0];
          var piece = board.getPiece(pos);
          if ((piece !== null) && (piece.type == pawn) && 
              (move.actions[0][2] !== null) && 
              (move.actions[0][2][0].type != pawn || design.inZone( lastRank, board.player, posTo))) {		//	so promotion indicated or pawn going through transmitter to lastRank
				  piece = move.actions[0][2][0];
				  var pieces = [];
				  _.each( piecesCaptured, function( cnt, type) {
					  if (cnt > 0) pieces.push( piece.promote( type));	//	promotion allowed for captured pieces only
				  });
				  if (pieces.length == 0) {		//	nothing to promote to
					if (_.isUndefined( board.noRestrictionCheck)) {		//	otherwise we're determining if a King was in check, so allow move (and promote to what was used as indicator)
						move.failed = true;
					}
				  }
				  else {
				  	move.actions[0][2] = pieces;
				  }
			  }
      }
  });
  CheckInvariants(board);
}

})();
