(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "kings-colour-invariant") {
      checkVersion(design, name, value);
  }
}

Dagaz.AI.MAX_DEEP     = 20;		//	default is 5
Dagaz.AI.AI_FRAME     = 5000;	//	default is 1000

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {
	return moveToSaveString( move, board, 0);             //	save the first action (0) only
}


var findPiece = function( design, board, player, type) {
	var pos = _.find( Dagaz.Model.getAllBoardPositions( design), function( p) {
					var piece = board.getPiece( p);
					return (piece !== null) && (piece.type == type) && (piece.player == player);
				});
	return _.isUndefined( pos) ? null : pos;
}

//	dir can be a scalar or array of pos
var isAttackedFrom = function( design, board, player, pos, dir, riders) {
	var dirs = Array.isArray( dir) ? dir : [ dir];
	return _.some( dirs, function( d) {
				var p = design.navigate( player, pos, d);
				while (p !== null) {
					piece = board.getPiece( p);
					if (piece !== null) {
						if (piece.player == player) return false;
						return _.indexOf( riders, +piece.type) >= 0;
					}
					p = design.navigate( player, p, d);
				}
				return false;
			});
}

//	returns true if pos is attacked by a piece of player's opponent
//	walls and castles are not considered
var isAttacked = function( design, board, player, pos) {
	var attacked = false;
	
	var n  = design.getDirection("n");  var ne  = design.getDirection("ne");  var nw  = design.getDirection("nw");
	var s  = design.getDirection("s");  var se  = design.getDirection("se");  var sw  = design.getDirection("sw");
	var nnw = design.getDirection("nnw"); var ssw = design.getDirection("ssw");
	var nne = design.getDirection("nne"); var sse = design.getDirection("sse");
	var ww = design.getDirection("ww"); var ee = design.getDirection("ee");
	var rook = design.getPieceType("Rook");
	var bishop = design.getPieceType("Bishop");
	var queen = design.getPieceType("Queen");
	
	if (isAttackedFrom( design, board, player, pos, [ n, s, nw, ne, sw, se], [ rook, queen])
	 ||	isAttackedFrom( design, board, player, pos, [ nnw, nne, ssw, sse, ee, ww], [ bishop, queen])
		) {
		attacked = true;
	}
	return attacked;
}

var allColourZones;
//	returns the list of colour zones
var getColourZones = function( design) {
	if (_.isUndefined( allColourZones)) {
		allColourZones = [ design.getZone( "colour-1-zone")
						 , design.getZone( "colour-2-zone")
						 , design.getZone( "colour-3-zone")
						 ];
	}
	return allColourZones;
}

var allPosColourZone = [];
//	returns the index of the colour zone the given pos lies in
var findColourZone = function( design, pos) {
	if (_.isUndefined( allPosColourZone[ pos])) {
		allPosColourZone[ pos] = _.find( getColourZones( design), function( clrZone) {
									return design.inZone( clrZone, 1, pos);		//	any player
								});
	}
	return allPosColourZone[ pos];
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	
	var rook = design.getPieceType("Rook");
	var bishop = design.getPieceType("Bishop");
	var nonroyals = [ rook, bishop];
	var rookPce = Dagaz.Model.createPiece( rook, board.player);
	var bishopPce = Dagaz.Model.createPiece( bishop, board.player);
	
	var king = design.getPieceType("King");
//	var queen = design.getPieceType("Queen");
//	var royals = [ king, queen];
	
	_.each(board.moves, function(move) {
		 if ((move.actions.length > 0) && (move.actions[0][0] !== null)) {

			var sourceClr = findColourZone( design, move.actions[0][0][0]);
			var targetClr = findColourZone( design, move.actions[0][1][0]);
			if (targetClr != sourceClr) {
				switch (move.actions[0][2][0].type) {
				
					case king:
						//	pieces on the same colour as the King become Rooks, others become Bishops
						_.each( _.keys( board.pieces), function( pos) {
							var pce = board.pieces[ pos];
							if (pce.player == board.player && _.contains( nonroyals, pce.type)) {
								move.movePiece( pos, pos, (design.inZone( targetClr, board.player, +pos) ? rookPce : bishopPce));
							}
						});
						break;
						
					case rook:
						//	when rook switches colour, it becomes a bishop
						move.actions[0][2][0] = bishopPce;
						break;
				}
			}

			var b = board.apply(move);
			var kingp = findPiece( design, b, board.player, king);		//	future king position
			if (kingp === null) {
				move.failed = true;
				return;
			}
			if (isAttacked( design, b, board.player, kingp)) {
				move.failed = true;
				return;
			}
		}
	});
	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	board.generate(design);
	if (board.moves.length == 0) {
		var pos = findPiece(design, board, board.player, design.getPieceType("King"));
//		if (pos === null) return 1;
		return (pos === null || isAttacked( design, board, board.player, pos)) ? (board.player == player ? -1 : 1) : 0;
	}
	return checkGoals(design, board, player);
}

})();
