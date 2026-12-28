(function() {

//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "yodd-extension") {
     checkVersion(design, name, value);
  }
}
 

//	returns true if given move is a pass
Dagaz.Model.isPass = function( move, board) {
	if (_.isUndefined( move)) return false;
	return move.mode == 1 || move.isPass();
}

/*	extend moveToSaveString()
*/
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {             //     catch pass move
       return Dagaz.Model.isPass( move, board) ? "" : moveToSaveString( move, board);
}



var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.getDesign();
  
  //	drop an opponents stone after every Stone2 drop
  _.each(board.moves, function(move) {
      if (move.isDropMove() && !move.failed && move.actions.length == 1) {		//	move is not already extended
          var pos = move.actions[0][1][0];
          var piece = move.actions[0][2][0];
          if (piece !== null && piece.getType() == "Stone2") {
          		var type = Dagaz.find( design.pieceNames, "Stone");
          		if (type >= 0) {
					move.dropPiece( pos, Dagaz.Model.createPiece( type, design.nextPlayer( piece.player)));
          		}
          }
      }
  });
  CheckInvariants(board);
}

})();
