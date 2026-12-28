(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "killer-extension") {
      checkVersion(design, name, value);
  }
}

var isMove = function(action) {
  return (action[0] !== null) && (action[1] !== null);
}

var isCapture = function(action) {
  return (action[0] !== null) && (action[1] === null);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      var lastPieceCaptured = null;
      var lastCaptPos = null;
      _.chain(move.actions)
       .filter(isCapture)
       .each(function(a) {
            lastCaptPos = a[0][0];
            lastPieceCaptured = board.getPiece( lastCaptPos);
      });
      if ((lastPieceCaptured !== null) && (lastPieceCaptured.type == 1)) {	//	King
		  var pieceMoving  = null;
		  var lastJumpActionTo = null;
		  _.chain(move.actions)
		   .filter(isMove)
		   .each(function(a) {
				if (pieceMoving === null) {
					pieceMoving = board.getPiece(a[0][0]);
				}
				lastJumpActionTo = a[1][0];
		  });
		  if ((pieceMoving !== null) && (pieceMoving.type == 1)) {		//	also King
			  //	move fails if lastJumpActionTo is not next to lastCaptPos
			  if (_.isUndefined( _.find( design.allDirections(), function(dir) {
						return design.navigate( board.player, lastJumpActionTo, dir) == lastCaptPos;
				}))) move.failed = true;
		  }
      }
  });
  CheckInvariants(board);
}

})();
