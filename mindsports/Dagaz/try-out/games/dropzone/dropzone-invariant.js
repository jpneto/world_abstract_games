(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "dropzone-invariant") {
     checkVersion(design, name, value);
  }
}


Dagaz.Model.WIDTH = 12;


//	holds all valid positions (from play-zone), assuming it's the same for all players
var allPlayPositions;

var getAllPlayPositions = function( design) {
	if (_.isUndefined( allPlayPositions)) {
		var iPlayZone = design.getZone( "play-zone");
		allPlayPositions = iPlayZone === null ? Dagaz.Model.getAllBoardPositions() : Array.from( design.zonePositions( iPlayZone, 1));
	}
	return allPlayPositions;
}

var allBorderPositions;

var getAllBorderPositions = function( design) {
	if (_.isUndefined( allBorderPositions)) {
		var iBorderZone = design.getZone( "border-zone");
		allBorderPositions = iBorderZone === null ? Dagaz.Model.getAllBoardPositions() : Array.from( design.zonePositions( iBorderZone, 1));
	}
	return allBorderPositions;
}

var allBorderPlayPositions;

var getAllBorderPlayPositions = function( design) {
	if (_.isUndefined( allBorderPlayPositions)) {
		allBorderPlayPositions = getAllPlayPositions( design).concat( getAllBorderPositions( design));
	}
	return allBorderPlayPositions;
}

var allInHandPositions;

var getAllInHandPositions = function( design) {
	if (_.isUndefined( allInHandPositions)) {
		allInHandPositions = [];
		_.each( design.allPlayers(), function( plr) {
			var iInHandZone = design.getZone( "in-hand-zone");
			allInHandPositions[ plr] = iInHandZone === null ? Dagaz.Model.getAllBoardPositions() : Array.from( design.zonePositions( iInHandZone, plr));
		});
	}
	return allInHandPositions;
}


var allOrthoDirections;

//	returns the hex directions, ordered according to the beam-/bit-position in a piece type
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = [ design.getDirection( "n"), design.getDirection( "w"), design.getDirection( "s"), design.getDirection( "e")];
	}
	return allOrthoDirections;
}
//	make available globally
Dagaz.Model.getAllOrthoDirections = getAllOrthoDirections;


var invertType = function( type) {
	return 15 - type;
}
Dagaz.Model.invertType = invertType;

//	returns the directions in which the piece (type) has a beam, i.e. a wedge in the same color as the owner of the piece
var allBeamDirections = [];
var getBeamDirections = function( design, type) {
	if (_.isUndefined( allBeamDirections[ type])) {
		allBeamDirections[ type] = _.filter( getAllOrthoDirections( design), function( dir, id) {
										return ((1 << id) & type) > 0;
									});	
	}
	return allBeamDirections[ type];
}

//	returns the directions in which the piece has a non-beam, i.e. a wedge in the opposite color as the owner of the piece
var getNonBeamDirections = function( design, type) {
	return getBeamDirections( design, invertType( type));
}

//	returns true if type holds a beam (a wedge in the same color as the owner of the piece) in given dir
var hasBeam = function( design, type, dir) {
	return _.indexOf( getBeamDirections( design, type), dir) >= 0;
}

//	returns true if type holds a non-beam (a wedge in the opposite color as the owner of the piece) in given dir
var hasNonBeam = function( design, type, dir) {
	return _.indexOf( getNonBeamDirections( design, type), dir) >= 0;
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}
Dagaz.Model.opponent = opponent;


//	returns the flipped position (in a single layer)
var flipPos = function( design, pos) {
	return design.positions.length - 1 - pos;
}



//	lists which Z-pieces are put on what border positions
var logicalBorderFills = [
					["Z4", "b7"],	["Z4", "c7"],	["Z4", "d7"],	["Z4", "e7"],
				["Z12", "a6"],											["Z6", "f6"],
			["Z8", "A5"],													["Z2", "g5"],
			["Z8", "A4"],													["Z2", "g4"],
			["Z8", "A3"],													["Z2", "g3"],
			["Z8", "A2"],													["Z2", "g2"],
				["Z9", "a1"],											["Z3", "f1"],
					["Z1", "b91"],	["Z1", "c91"],	["Z1", "d91"],	["Z1", "e91"]
];

//	returns a list[ by piece type] of some lists of (border) positions
//	note not all types are defined!
var allBorderFills;
var getAllBorderFills = function( design) {
	if (_.isUndefined( allBorderFills)) {	
		allBorderFills = [];
		var type;
		_.each( logicalBorderFills, function( fillPair) {
			type = design.getPieceType( fillPair[ 0]);
			if (_.isUndefined( allBorderFills[ type])) allBorderFills[ type] = [];
			allBorderFills[ type].push( Dagaz.Model.stringToPos( fillPair[ 1], design));
		});
	}
	return allBorderFills;
}


//	grouping piece.type with one color in mind, say, blue
//	so, when looking for the group type of the other, say yellow, one has to invert its piece.type - checked with Christian
//	(NOT: they are normal already! - Blue's four is blue, Yellow's four is yellow and they are the same type group (of fours))
//var allTypeGroups = [	[ 0]
//					,	[ 1, 2, 4, 8]
//					,	[ 3, 6, 12, 9]
//					,	[ 5, 10]
//					,	[ 14, 13, 11, 7]
//					,	[ 15]
//					];
//
//	returns the 'type' (as defined in the rules) of the piece, which is more of a type group
//var getTypeGroup = function( piece) {
//	if (!Dagaz.Model.isProperPiece( piece)) return null;
//	var normType = (piece.player == 2 ? piece.type : invertType( piece.type));
////	var normType = piece.type;
//	return _.find( _.keys( allTypeGroups), function( tg) {
//				return _.contains( allTypeGroups[ tg], normType)
//			});
//}


//	returns n with the bits on given bit-positions p1 and p2 (starting at 0) swapped
var swapBits = function( n, p1, p2) {
	//	important: if both bits are the same, simply return the original n
	//	otherwise left-shift 1 p1 and p2 times and using XOR (see https://stackoverflow.com/questions/38501432/swap-two-bits-in-given-integer)
	return ((n >> p1) & 1) == ((n >> p2) & 1) ? n : ((n ^ (1 << p2)) ^ (1 << p1));
	
//	var b1 = 1 << p1;
//	var b2 = 1 << p2;
//	return (!(n & b1) == !(n & b2)) ? n : ((n ^ b2) ^ b1);
}


//	returns true if given types denote horizontally mirrored pieces
var isHorMirror = function( t1, t2) {		//	bits 1 and 3 are swapped
	return t1 == swapBits( t2, 1, 3);
}

//	returns true if given types denote vertically mirrored pieces
var isVerMirror = function( t1, t2) {		//	bits 0 and 2 are swapped
	return t1 == swapBits( t2, 0, 2);
}


//	to be set once
var centerX;
var centerY;

var setCenterXY = function() {
	if (_.isUndefined( centerX)) {
//	generic:
//		var pos = 0;	//	any pos will do, so pick  0
//		var posX = Dagaz.Model.getX( pos);		//	= 0
//		var posY = Dagaz.Model.getY( pos);		//	= 0
//		var fliPos = flipPos( Dagaz.Model.getDesign(), pos);	//	= design.positions.length - 1
//		var fliPosX = Dagaz.Model.getX( fliPos);	//	= WIDTH - 1
//		var fliPosY = Dagaz.Model.getY( fliPos);	//	= HEIGHT - 1
//		centerX = (posX + fliPosX) / 2;			//	= (WIDTH - 1) / 2		will be fraction!
//		centerY = (posY + fliPosY) / 2;			//	= (HEIGHT - 1) / 2
//	simple:		
		centerX = (Dagaz.Model.WIDTH - 1) / 2;		//	will be fraction!
		centerY = Dagaz.Model.getY( Dagaz.Model.getDesign().positions.length - 1) / 2;
	}	
}

var coordsToPos = function( X, Y) {
	return X + Y * Dagaz.Model.WIDTH;
}

var isHorMirrorPos = function( p1, p2) {
//	return true;
	var p1X = Dagaz.Model.getX( p1);
	var p1Y = Dagaz.Model.getY( p1);
	setCenterXY();
	
//	var mirP1 = (centerX + (centerX - p1X)) + p1Y * Dagaz.Model.WIDTH;
	var mirP1 = coordsToPos( centerX + (centerX - p1X), p1Y);
	
	return p2 == mirP1;
}

var isVerMirrorPos = function( p1, p2) {
	var p1X = Dagaz.Model.getX( p1);
	var p1Y = Dagaz.Model.getY( p1);
	setCenterXY();
	
//	var mirP1 = p1X + (centerY + (centerY - p1Y)) * Dagaz.Model.WIDTH;
	var mirP1 = coordsToPos( p1X, centerY + (centerY - p1Y));
	
	return p2 == mirP1;
}

//var areMirrors = function( p1, p2) {
//	//	normalize types first
//	p1nt = p1.type;
//	p2nt = (p1.player == p2.player ? p2.type : invertType( p2.type));
//	return isHorMirror( p1nt, p2nt) || isVerMirror( p1nt, p2nt);
//}

//	returns true if typ1 equals (typ2 left rotated steps times)
var isLeftRotation = function( typ1, typ2, steps) {
	return typ1 == Dagaz.Model.rotateType( typ2, 4 - steps);		//	rotateType does a right rotation
}


//	returns the result of pos rotating left steps times
var rotatePos = function( pos, steps) {
	var posX = Dagaz.Model.getX( pos);
	var posY = Dagaz.Model.getY( pos);
	setCenterXY();
	
//	var rotPos = (centerX + (posY - centerY)) + (centerY + (centerX - posX)) * Dagaz.Model.WIDTH;
	var rotPos = coordsToPos( centerX + (posY - centerY), centerY + (centerX - posX));
	
	if (steps > 1) return rotatePos( rotPos, steps - 1);
	
	return rotPos;
}

//	returns true if pos1 equals (pos2 left rotated steps times)
var isLeftRotationPos = function( pos1, pos2, steps) {
	return pos1 == rotatePos( pos2, steps);
}


//	returns true of both the pieces and the positions show the same symmetrie (mirror or rotational)
var isSymmetricPlacement = function( pce1, pos1, pce2, pos2) {
	var typ1 = pce1.type;
	var typ2 = (pce1.player == pce2.player ? pce2.type : invertType( pce2.type));
	return (isHorMirror( typ1, typ2) && isHorMirrorPos( pos1, pos2))
		|| (isVerMirror( typ1, typ2) && isVerMirrorPos( pos1, pos2))
//		|| (isLeftRotation( typ1, typ2, 1) && isLeftRotationPos( pos1, pos2, 1))		//	doesn't really result in symmetric position
		|| (isLeftRotation( typ1, typ2, 2) && isLeftRotationPos( pos1, pos2, 2))		//	is center point mirror
//		|| (isLeftRotation( typ1, typ2, 3) && isLeftRotationPos( pos1, pos2, 3))		//	is right rotation -> no symmetric position either
		;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	
	var reverseMoves = [];
	
	_.each( board.moves, function(move) {
		if (!move.isPass())	{	//	to be sure
			var movingPce = move.actions[0][2][0];
			var target = move.actions[0][1][0];
			var movPceBeams = getBeamDirections( design, movingPce.type);
			var movPceNonBeams = getNonBeamDirections( design, movingPce.type);
			switch (move.mode) {
				case 0:		//	shift-type (only one really)
					//	see if the piece fits its neighbours
					//	look for unfitting neighbour
					if (_.some( movPceBeams, function (dir) {		//	beam (same colored) directions
								var nbPos = design.navigate( board.player, target, dir);
								if (nbPos === null || _.indexOf( getAllBorderPlayPositions( design), nbPos) < 0) return true;
								var nbPce = board.getPiece( nbPos);
								if (Dagaz.Model.isProperPiece( nbPce)) {
									var nbBeams = nbPce.player == movingPce.player ? getBeamDirections( design, nbPce.type) : getNonBeamDirections( design, nbPce.type);
									if (_.indexOf( nbBeams, design.opposite( dir)) < 0) return true;
								}
								return false;
							}) 
						|| _.some( movPceNonBeams, function (dir) {	//	non-beam (opposite colored) directions
								var nbPos = design.navigate( board.player, target, dir);
								if (nbPos === null || _.indexOf( getAllBorderPlayPositions( design), nbPos) < 0) return true;
								var nbPce = board.getPiece( nbPos);
								if (Dagaz.Model.isProperPiece( nbPce)) {
									var nbNonBeams = nbPce.player == movingPce.player ? getNonBeamDirections( design, nbPce.type) : getBeamDirections( design, nbPce.type);
									if (_.indexOf( nbNonBeams, design.opposite( dir)) < 0) return true;
								}
								return false;
							}) 
						) {
						move.failed = true;		//	doesn't fit
						return;
					}
					
					if (board.move && !board.parent.move) {		//	first move of second player
						//	look for proper piece move action (not the Cell one) of previous move = very first
						var placedAct = _.find( board.move.actions, function( act) {
											return Dagaz.Model.isProperPiece( act[2][0]);
										});
						var placedPce = placedAct[2][0];
						var placedPos = placedAct[1][0];
//	nonsense
//						var placedTGrp = getTypeGroup( placedPce);
//						var toplaceTGrp = getTypeGroup( movingPce);		//	no Cell moves present yet
//						if (placedTGrp == toplaceTGrp) {	//	same type groups					
//							if (areMirrors( placedPce, movingPce)					//	no mirroring allowed
//								||	flipPos( design, placedAct[1][0]) == target		//	no rotational symmetric position allowed
//								) {
//								move.failed = true;
//								return;
//							}
//						}
						
						if (isSymmetricPlacement( placedPce, placedPos, movingPce, target)) {
							move.failed = true;
							return;
						}
					}
					
					//	when border color isn't decided yet and the piece neighbours the border, fill the border
					if (board.getPiece( getAllBorderPositions( design)[ 0]) === null) {		//	all or nothing occupied
						//	no border color yet
						var toBorderDirs = _.filter( getAllOrthoDirections( design), function( dir) {
												return _.contains( getAllBorderPositions( design), design.navigate( board.player, target, dir));
											});
						if (toBorderDirs.length > 0) {
							//	placed next to a border
							
							//	the corner positions pose restrictions to the piece placed
							//	make sure all toBorderDirs have a beam or non-beam (iow same color)
							var tbd0HasBeam = hasBeam( design, movingPce.type, toBorderDirs[ 0]);
							if (_.some( toBorderDirs.slice( 1), function( tbd) {	//	look for unequality with the other tbd's
									return tbd0HasBeam != hasBeam( design, movingPce.type, tbd);
								})) {
								//	doesn't fit in corner
								move.failed = true;
								return;
							}
							
							//	good to go: fill the border
							var borderOwner = tbd0HasBeam ? movingPce.player : opponent( movingPce.player);
							_.each( getAllBorderFills( design), function( positions, type) {
								if (_.isUndefined( positions)) return;
								_.each( positions, function( pos) {
									move.dropPiece( pos, Dagaz.Model.createPiece( type, borderOwner));
								});
							});
						}
					}
					
					var targetPce = board.getPiece( target);
					if (targetPce !== null) {		//	defensive
						//	swap places
						move.movePiece( target, move.actions[0][0][0], targetPce);
						
						//	now create and set aside the reverse move: first <-> last actions, in-between order is irrelevant (border filling)
						var revMove = Dagaz.Model.createMove( move.mode);
						revMove.actions = move.actions.slice().reverse();		//	reversed shallow copy of move.actions
						reverseMoves.push( revMove);
					}
					break;
			}
		}
//		else {			//	pass
//		}
	});
	
//	board.moves = board.moves.concat( reverseMoves);
//	board.moves.push.apply( board.moves, reverseMoves);
	Array.prototype.push.apply( board.moves, reverseMoves);			//	push every reverse move onto board.moves

	CheckInvariants(board);
}


})();
