(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "dragonfly-extension") {
      checkVersion(design, name, value);
  }
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
  var design = Dagaz.Model.design;
  //	put a captured piece in my prison 
  var wr = design.getDirection("wr");
  var pawn = design.getPieceType( "Pawn");
  _.each(board.moves, function( move) {
      if (move.isSimpleMove()) {
          var pos = move.actions[0][1][0];
          var piece = board.getPiece( pos);
          if ((piece !== null) && (piece.player != board.player) && (piece.type != pawn)) {
              piece = piece.changeOwner( board.player);
              var p = design.navigate( board.player, pos, wr);
              while (p !== null) {
                  if (board.getPiece( p) === null) {
                      move.dropPiece( p, piece);
                      return;
                  }
                  p = design.navigate( board.player, p, wr);
              }
              move.failed = true;
          }
      }
  });
  CheckInvariants(board);
}

})();
