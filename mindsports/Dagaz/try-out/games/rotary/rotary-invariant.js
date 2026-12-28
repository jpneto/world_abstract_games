(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rotary-invariant") {
      checkVersion(design, name, value);
  }
}

var sliderNames = [];

sliderNames[ "n"] = [ "Queen-plus", "Scythe-n-s"
					, "Rook-w-n-e", "Rook-n-e-s", "Rook-s-w-n"
					, "Axe-nw-n-ne", "Axe-n-ne-e", "Axe-w-nw-n"
					, "Trident-n-e-sw", "Trident-se-sw-n", "Trident-w-n-se"
					];
sliderNames[ "s"] = [ "Queen-plus", "Scythe-n-s"
					, "Rook-n-e-s", "Rook-e-s-w", "Rook-s-w-n"
					, "Axe-e-se-s", "Axe-se-s-sw", "Axe-s-sw-w"
					, "Trident-nw-ne-s", "Trident-e-s-nw", "Trident-s-w-ne"
					];
sliderNames[ "e"] = [ "Queen-plus", "Scythe-e-w"
					, "Rook-w-n-e", "Rook-n-e-s", "Rook-e-s-w"
					, "Axe-n-ne-e", "Axe-ne-e-se", "Axe-e-se-s"
					, "Trident-n-e-sw", "Trident-e-s-nw", "Trident-sw-nw-e"
					];
sliderNames[ "w"] = [ "Queen-plus", "Scythe-e-w"
					, "Rook-w-n-e", "Rook-e-s-w", "Rook-s-w-n"
					, "Axe-s-sw-w", "Axe-sw-w-nw", "Axe-w-nw-n"
					, "Trident-ne-se-w", "Trident-s-w-ne", "Trident-w-n-se"
					];
sliderNames[ "ne"] = [ "Queen-X", "Scythe-ne-sw"
					, "Rook-nw-ne-se", "Rook-ne-se-sw", "Rook-sw-nw-ne"
					, "Axe-nw-n-ne", "Axe-n-ne-e", "Axe-ne-e-se"
					, "Trident-nw-ne-s", "Trident-ne-se-w", "Trident-s-w-ne"
					];
sliderNames[ "nw"] = [ "Queen-X", "Scythe-se-nw"
					, "Rook-nw-ne-se", "Rook-se-sw-nw", "Rook-sw-nw-ne"
					, "Axe-nw-n-ne", "Axe-sw-w-nw", "Axe-w-nw-n"
					, "Trident-nw-ne-s", "Trident-e-s-nw", "Trident-sw-nw-e"
					];
sliderNames[ "se"] = [ "Queen-X", "Scythe-se-nw"
					, "Rook-nw-ne-se", "Rook-ne-se-sw", "Rook-se-sw-nw"
					, "Axe-ne-e-se", "Axe-e-se-s", "Axe-se-s-sw"
					, "Trident-ne-se-w", "Trident-se-sw-n", "Trident-w-n-se"
					];
sliderNames[ "sw"] = [ "Queen-X", "Scythe-ne-sw"
					, "Rook-ne-se-sw", "Rook-se-sw-nw", "Rook-sw-nw-ne"
					, "Axe-se-s-sw", "Axe-s-sw-w", "Axe-sw-w-nw"
					, "Trident-n-e-sw", "Trident-se-sw-n", "Trident-sw-nw-e"
					];
					
var sliders = [];

//	returns the list of piece types that slide in the given direction
var getSliders = function( design, dir) {
	if (_.isUndefined( sliders[ dir])) {
		var dirName = design.dirs[ dir];
		sliders[ dir] = _.map( sliderNames[ dirName], function( pceName) {
									return design.getPieceType( pceName);
								});
	}
	return sliders[ dir];
}


var stepperNames = [];

stepperNames[ "n"] = [ "King-plus"];
stepperNames[ "s"] = [ "King-plus"];
stepperNames[ "e"] = [ "King-plus"];
stepperNames[ "w"] = [ "King-plus"];
stepperNames[ "ne"] = [ "King-X"];
stepperNames[ "nw"] = [ "King-X"];
stepperNames[ "se"] = [ "King-X"];
stepperNames[ "sw"] = [ "King-X"];
stepperNames[ "Pawn-ne"] = [ "Pawn"];
stepperNames[ "Pawn-nw"] = [ "Pawn"];
stepperNames[ "Pawn-se"] = [ "Pawn"];
stepperNames[ "Pawn-sw"] = [ "Pawn"];
					
var steppers = [];

//	returns the list of piece types that step in the given direction
var getSteppers = function( design, dir) {
	if (_.isUndefined( steppers[ dir])) {
		var dirName = design.dirs[ dir];
		steppers[ dir] = _.map( stepperNames[ dirName], function( pceName) {
									return design.getPieceType( pceName);
								});
	}
	return steppers[ dir];
}



Dagaz.Model.findPiece = function(design, board, player, types) {
  var positions = design.allPositions();
  for (var i = 0; i < positions.length; i++) {
       var piece = board.getPiece(positions[i]);
       if ((piece !== null) && _.indexOf( types, piece.type) >= 0 && (piece.player == player)) {
           return positions[i];
       }
  }
  return null;
}

var checkDirection = function(design, board, player, pos, dir, leapers, riders) {
  var p = design.navigate(player, pos, dir);
  if (p === null) return false;
  var piece = board.getPiece(p);
  if (piece !== null) {
      if (piece.player == player) return false;
      return (_.indexOf(leapers, +piece.type) >= 0) || (_.indexOf(riders, +piece.type) >= 0);
  }
  while (piece === null) {
      p = design.navigate(player, p, dir);
      if (p === null) return false;
      piece = board.getPiece(p);
  }
  if (piece.player == player) return false;
  return _.indexOf(riders, +piece.type) >= 0;
}



Dagaz.Model.checkPositions = function(design, board, player, positions) {
  var n  = design.getDirection("n");  var w  = design.getDirection("w");
  var s  = design.getDirection("s");  var e  = design.getDirection("e");
  var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
  var ne = design.getDirection("ne"); var se = design.getDirection("se");
  var pawn_ne = design.getDirection("Pawn-ne"); var pawn_nw = design.getDirection("Pawn-nw");
  var pawn_se = design.getDirection("Pawn-se"); var pawn_sw = design.getDirection("Pawn-sw");
  for (var i = 0; i < positions.length; i++) {
       var pos = positions[i];
       if (checkDirection(design, board, player, pos, n,  getSteppers( design, s), getSliders( design, s))) return true;
       if (checkDirection(design, board, player, pos, s,  getSteppers( design, n), getSliders( design, n))) return true;
       if (checkDirection(design, board, player, pos, w,  getSteppers( design, e), getSliders( design, e))) return true;
       if (checkDirection(design, board, player, pos, e,  getSteppers( design, w), getSliders( design, w))) return true;
       if (checkDirection(design, board, player, pos, nw, getSteppers( design, se), getSliders( design, se))) return true;
       if (checkDirection(design, board, player, pos, ne, getSteppers( design, sw), getSliders( design, sw))) return true;
       if (checkDirection(design, board, player, pos, sw, getSteppers( design, ne), getSliders( design, ne))) return true;
       if (checkDirection(design, board, player, pos, se, getSteppers( design, nw), getSliders( design, nw))) return true;
       if (checkDirection(design, board, player, pos, pawn_ne, getSteppers( design, pawn_sw), [])) return true;
       if (checkDirection(design, board, player, pos, pawn_nw, getSteppers( design, pawn_se), [])) return true;
  }
  return false;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  var kings = [ design.getPieceType("King-X"), design.getPieceType("King-plus")];
  board.generate(design);
  if (board.moves.length == 0) {
      var pos = Dagaz.Model.findPiece(design, board, board.player, kings);
//      if (pos === null) return 1;
      if (pos === null || Dagaz.Model.checkPositions(design, board, board.player, [pos])) {
          return board.player == player ? -1 : 1;
      } else {
          return 0;
      }
  }
  return checkGoals(design, board, player);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  var kings = [ design.getPieceType("King-X"), design.getPieceType("King-plus")];
//  var rook   = design.getPieceType("Rook");
  _.each(board.moves, function(move) {
      var b = board.apply(move);
      var list = [];
      var pos  = Dagaz.Model.findPiece(design, b, board.player, kings);
      if (pos !== null) {
          list.push(pos);
      }
      if (Dagaz.Model.checkPositions(design, b, board.player, list)) {
          move.failed = true;
          return;
      }
  });
  CheckInvariants(board);
}

})();
