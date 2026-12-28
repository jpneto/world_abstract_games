(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "grand-chess-promotion") {
     checkVersion(design, name, value);
  }
}


var popupPosCnt = 7;	//	max number of positions in a (promotion choice) popup

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

Dagaz.Model.defPopups = function( view) {
	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions, so starting from 2 and up to popupPosCnt
		view.defPopup( "Promote" + posCnt, 20 + (400 - (10 + posCnt*(40+2) + 8))/2, 100);		//	center horizontally on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			view.defPopupPosition( "X" + ip, 10 + ip*(40+2), 7, 40, 40);
		});
	});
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
  var piecesCount = Dagaz.Model.countPieces( design, board, board.player);
  var piecesCaptured = 
	_.map( piecesCount, function( cnt, type) {
			if (type == pawn) return 1;	//	dummy: pawn always available, except for last rank
			else if (type == design.getPieceType("Bishop")
				|| type == design.getPieceType("Knight")
				|| type == design.getPieceType("Rook")) return 2 - cnt;
			else if (type == design.getPieceType("Queen")
				|| type == design.getPieceType("Cardinal")
				|| type == design.getPieceType("Marshall")) return 1 - cnt;
			return 0;	//	any other type: not available to promote to
	});
  _.each(board.moves, function(move) {
      if (move.isSimpleMove()) {
          var pos = move.actions[0][0][0];
          var posTo = move.actions[0][1][0];
          var piece = board.getPiece(pos);
          if ((piece !== null) && (piece.type == pawn) && 
              (move.actions[0][2] !== null) && 
              (move.actions[0][2][0].type != pawn)) {
				  if (design.inZone( design.getZone( "last-rank"), piece.player, posTo)) {
					  	//	promotion mandatory, so no pawn available to 'promote' to
					  piecesCaptured[ pawn] = 0; 
				  }
				  piece = move.actions[0][2][0];
				  var pieces = [];
				  _.each( piecesCaptured, function( cnt, type) {
					  if (cnt > 0) pieces.push( piece.promote( type));	//	promotion allowed for captured pieces only
				  });
				  move.actions[0][2] = pieces;
				  if (pieces.length == 0) move.failed = true;	//	nothing to promote to
			  }
      }
  });
  CheckInvariants(board);
}

})();
