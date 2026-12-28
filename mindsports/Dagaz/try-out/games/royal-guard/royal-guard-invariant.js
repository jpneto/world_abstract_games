(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
	if (name != "royal-guard-invariant") {
		checkVersion(design, name, value);
	}
}

Dagaz.AI.MAX_DEEP	  = 20;		//	default is 5
Dagaz.AI.AI_FRAME	  = 5000;	//	default is 1000

//	flag to include promotion indicator in saved move string
Dagaz.Model.savePromotion = true;

//	override, so switching between non- and royal isn't regarded as a promotion
var isActualPromotion = Dagaz.Model.isActualPromotion;
Dagaz.Model.isActualPromotion = function( befPce, aftPce) {
	var pawn   = Dagaz.Model.getDesign().getPieceType("Pawn");
	var pawnrg = pawn + 1;		//	design.getPieceType("Pawn-RG");
	return isActualPromotion( befPce, aftPce) 
			&& (befPce.type == pawn || befPce.type == pawnrg) 
			&& (aftPce.type != pawn && aftPce.type != pawnrg);
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {
	return moveToSaveString( move, board, 0);             //	save the first proper action (0) only
}


Dagaz.Model.findPiece = function(design, board, player, type) {
	var positions = design.allPositions();
	for (var i = 0; i < positions.length; i++) {
		var piece = board.getPiece(positions[i]);
		if ((piece !== null) && (piece.type == type) && (piece.player == player)) {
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

var checkLeap = function(design, board, player, pos, o, d, knight) {
	var p = design.navigate(player, pos, o);
	if (p === null) return false;
	p = design.navigate(player, p, d);
	if (p === null) return false;
	var piece = board.getPiece(p);
	if (piece === null) return false;
	return (piece.player != player) && (piece.type == knight);
}

Dagaz.Model.checkPositions = function(design, board, player, positions) {
	var king   = design.getPieceType("King");
	var pawn   = design.getPieceType("Pawn");
	var rook   = design.getPieceType("Rook");
	var knight = design.getPieceType("Knight");
	var bishop = design.getPieceType("Bishop");
	var queen  = design.getPieceType("Queen");
	var pawnrg	 = pawn + 1;		//	design.getPieceType("Pawn-RG");
	var rookrg	 = rook + 1;		//	design.getPieceType("Rook-RG");
	var knightrg = knight + 1;		//	design.getPieceType("Knight-RG");
	var bishoprg = bishop + 1;		//	design.getPieceType("Bishop-RG");
	var n  = design.getDirection("n");	var w  = design.getDirection("w");
	var s  = design.getDirection("s");	var e  = design.getDirection("e");
	var nw = design.getDirection("nw"); var sw = design.getDirection("sw");
	var ne = design.getDirection("ne"); var se = design.getDirection("se");
	for (var i = 0; i < positions.length; i++) {
		var pos = positions[i];
		if (checkDirection(design, board, player, pos, n,	[king, pawnrg, knightrg, bishoprg], [rook, rookrg, queen])) return true;
		if (checkDirection(design, board, player, pos, s,	[king, knightrg, bishoprg], [rook, rookrg, queen])) return true;
		if (checkDirection(design, board, player, pos, w,	[king, knightrg, bishoprg], [rook, rookrg, queen])) return true;
		if (checkDirection(design, board, player, pos, e,	[king, knightrg, bishoprg], [rook, rookrg, queen])) return true;
		if (checkDirection(design, board, player, pos, nw, [king, pawn, pawnrg, rookrg, knightrg], [bishop, bishoprg, queen])) return true;
		if (checkDirection(design, board, player, pos, ne, [king, pawn, pawnrg, rookrg, knightrg], [bishop, bishoprg, queen])) return true;
		if (checkDirection(design, board, player, pos, sw, [king, rookrg, knightrg], [bishop, bishoprg, queen])) return true;
		if (checkDirection(design, board, player, pos, se, [king, rookrg, knightrg], [bishop, bishoprg, queen])) return true;
		if (checkLeap(design, board, player, pos, n, nw, knight)) return true;
		if (checkLeap(design, board, player, pos, n, ne, knight)) return true;
		if (checkLeap(design, board, player, pos, s, sw, knight)) return true;
		if (checkLeap(design, board, player, pos, s, se, knight)) return true;
		if (checkLeap(design, board, player, pos, w, nw, knight)) return true;
		if (checkLeap(design, board, player, pos, w, sw, knight)) return true;
		if (checkLeap(design, board, player, pos, e, ne, knight)) return true;
		if (checkLeap(design, board, player, pos, e, se, knight)) return true;
	}
	return false;
}

var changePieces = function(design, board, move) {
	_.each(move.actions, function(action) {
		var piece = null;
		if (action[0] !== null) {
			piece = board.getPiece(action[0][0]);
		} else {
			piece = board.getPiece(action[1][0]);
		}
		if (action[2] !== null) {
			piece = action[2][0];
		}
		if (piece !== null) {
			piece = piece.setValue(0, true);
		}
		action[2] = [ piece ];
	});
}

var getPiece = function(board, action) {
	if (action[0] === null) return null;
	if (action[1] === null) return null;
	return board.getPiece(action[0][0]);
}


var allColourZones;
//	returns the list of colour zones
var getColourZones = function( design) {
	if (_.isUndefined( allColourZones)) {
		allColourZones = [ design.getZone( "colour-1-zone")
						 , design.getZone( "colour-2-zone")
						 , design.getZone( "colour-3-zone")
						 , design.getZone( "colour-4-zone")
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
Dagaz.Model.findColourZone = findColourZone;


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var king = design.getPieceType("King");
	board.generate(design);
	if (board.moves.length == 0) {
		var pos = Dagaz.Model.findPiece(design, board, board.player, king);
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
	var king   = design.getPieceType("King");
	var pawn   = design.getPieceType("Pawn");
	var rook   = design.getPieceType("Rook");
	var knight = design.getPieceType("Knight");
	var bishop = design.getPieceType("Bishop");
	var pawnrg	 = pawn + 1;		//	design.getPieceType("Pawn-RG");
	var rookrg	 = rook + 1;		//	design.getPieceType("Rook-RG");
	var knightrg = knight + 1;		//	design.getPieceType("Knight-RG");
	var bishoprg = bishop + 1;		//	design.getPieceType("Bishop-RG");

	var nonroyals = [ pawn, rook, knight, bishop];
	var royals = [ pawnrg, rookrg, knightrg, bishoprg];
	
	_.each(board.moves, function(move) {
		 if ((move.actions.length > 0) && (move.actions[0][0] !== null)) {

			var moveAct = _.find( move.actions, function( act) {
								return act[ 1] !== null;		//	otherwise it's a capture action (en passant)
							});
			var sourceClr = findColourZone( design, moveAct[0][0]);
			var targetClr = findColourZone( design, moveAct[1][0]);
			if (targetClr != sourceClr) {
				var movingPce = moveAct[2][0];
				switch (movingPce.type) {
				
					case king:
						//	pieces on the same colour as the King become royal, others become non-royal
						//	they all get the has-moved indicator set below - which, although wrong, doesn't matter since the king has moved anyway
						_.each( _.keys( board.pieces), function( pos) {
							var pce = board.pieces[ pos];
							if (pce.player == board.player) {
								if (design.inZone( targetClr, board.player, +pos)) {		//	on king's colour
									if (_.contains( nonroyals, pce.type)) {
										move.movePiece( pos, pos, Dagaz.Model.createPiece( pce.type + 1, board.player));
									} 
								}
								else {														//	not on king's colour
									if (_.contains( royals, pce.type)) {
										move.movePiece( pos, pos, Dagaz.Model.createPiece( pce.type - 1, board.player));
									} 
								}
							} 
						});
						break;
						
					case pawn:
					case rook:
					case knight:
					case bishop:
						//	when non-royal moves to king's colour it becomes royal
						var kingsClr = findColourZone( design, Dagaz.Model.findPiece( design, board, board.player, king));
						if (targetClr == kingsClr) {
							moveAct[2][0] = Dagaz.Model.createPiece( movingPce.type + 1, board.player);
						}
						break;
						
					case pawnrg:
					case rookrg:
					case knightrg:
					case bishoprg:
						//	when royal moves to another colour - so not on king's colour anymore! - it becomes non-royal
						moveAct[2][0] = Dagaz.Model.createPiece( movingPce.type - 1, board.player);
						break;
				}
			}

			var b = board.apply(move);
			var list = [];
			var pos	 = Dagaz.Model.findPiece( design, b, board.player, king);
			if (pos !== null) {
				list.push(pos);
			}
			if (move.actions.length == 2) {
				var k = getPiece(board, move.actions[0]);
				var r = getPiece(board, move.actions[1]);
				if ((k !== null) && (k.type == king) &&
					(r !== null) && (r.type == rook || r.type == rookrg)) {
					if (k.getValue(0) || r.getValue(0)) {
						move.failed = true;
					}
					list.push(move.actions[0][0][0]);
					list.push(move.actions[1][1][0]);
				}
			}
			if (Dagaz.Model.checkPositions(design, b, board.player, list)) {
				move.failed = true;
				return;
			}
			changePieces(design, board, move);
		}
	});
	CheckInvariants(board);
}

})();
