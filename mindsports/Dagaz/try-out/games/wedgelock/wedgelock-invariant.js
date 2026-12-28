(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "wedgelock-invariant") {
     checkVersion(design, name, value);
  }
}


var allOrthoDirections;

//	returns the hex directions, ordered according to the beam-/bit-position in a piece type
//	note this depends on the player!
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = [];
		allOrthoDirections[ 1] = [ design.getDirection( "n"), design.getDirection( "w"), design.getDirection( "e")];
		allOrthoDirections[ 2] = [ design.getDirection( "s"), design.getDirection( "e"), design.getDirection( "w")];	//	flipped!
	}
	return allOrthoDirections;
}
//	make available globally
Dagaz.Model.getAllOrthoDirections = getAllOrthoDirections;


var invertType = function( type) {
	return 7 - type;
}
Dagaz.Model.invertType = invertType;

//	returns the directions in which the piece (type,player) has a beam (half circle)
var allBeamDirections = [];
var getBeamDirections = function( design, type, player) {
	if (_.isUndefined( allBeamDirections[ type])) {
		allBeamDirections[ type] = [];
		_.each( design.allPlayers(), function( plr) {
			allBeamDirections[ type][ plr] = _.filter( getAllOrthoDirections( design)[ plr], function( dir, id) {
												return ((1 << id) & type) > 0;
											});	
		});
	}
	return allBeamDirections[ type][ player];
}

//	returns the directions in which the piece has a non-beam, i.e. a blank side
var getNonBeamDirections = function( design, type, player) {
	return getBeamDirections( design, invertType( type), player);
}

//	returns true if type holds a beam in given dir
var hasBeam = function( design, type, player, dir) {
	return _.indexOf( getBeamDirections( design, type, player), dir) >= 0;
}

//	returns true if type holds a non-beam (blank side) in given dir
var hasNonBeam = function( design, type, player, dir) {
	return _.indexOf( getNonBeamDirections( design, type, player), dir) >= 0;
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}
Dagaz.Model.opponent = opponent;


//	returns the piece type that signifies a 180 degree turn 
//	given type runs from 0 to 7 !
var flipType = function( type) {
	return type;	//	is actually the same, but necessarily of the other player
}
Dagaz.Model.flipType = flipType;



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
var isHorMirror = function( t1, t2) {		//	bits 1 and 2 are swapped (w <-> e)
	return t1 == swapBits( t2, 1, 2);
}

//	returns true if given types denote vertically mirrored pieces - these don't exist in WedgeLock
//var isVerMirror = function( t1, t2) {		//	bits 0 and 2 are swapped
//	return t1 == swapBits( t2, 0, 2);
//}


Dagaz.Model.WIDTH = 4;		//	ranks and files are swapped

//	to be set once
var centerX;
var centerY;

var setCenterXY = function() {
	if (_.isUndefined( centerX)) {
//	simple:		
		centerX = (Dagaz.Model.WIDTH - 1) / 2;		//	will be fraction!
		centerY = Dagaz.Model.getY( Dagaz.View.getViewExt().viewLayers[0].pos.length - 1) / 2;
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
	
	var mirP1 = coordsToPos( centerX + (centerX - p1X), p1Y);
	
	return p2 == mirP1;
}

//	returns true of both the pieces and the positions show the same symmetrie (mirror or rotational)
var isSymmetricPlacement = function( pce1, pos1, pce2, pos2) {
	var typ1 = pce1.type;
	var typ2 = pce2.type;		//	independent of owner - they're each other flip, visually!
	return (isHorMirror( typ1, typ2) && isHorMirrorPos( pos1, pos2))						//	is horizontal mirror
		|| (typ1 == Dagaz.Model.flipType( typ2) && pos1 == Dagaz.Model.flipPos( pos2))		//	is center point mirror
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
			var movPceBeams = getBeamDirections( design, movingPce.type, movingPce.player);
			var movPceNonBeams = getNonBeamDirections( design, movingPce.type, movingPce.player);
			switch (move.mode) {
				case 0:		//	shift-type (only one really)
					//	see if the piece fits its neighbours
					//	look for unfitting neighbour
					if (_.some( movPceBeams, function (dir) {		//	beam (same colored) directions
								var nbPos = design.navigate( board.player, target, dir);
								if (nbPos === null) return true;
								var nbPce = board.getPiece( nbPos);
								if (Dagaz.Model.isProperPiece( nbPce)) {
									var nbBeams = getBeamDirections( design, nbPce.type, nbPce.player);
									if (_.indexOf( nbBeams, design.opposite( dir)) < 0) return true;
								}
								return false;
							}) 
						|| _.some( movPceNonBeams, function (dir) {	//	non-beam (opposite colored) directions
								var nbPos = design.navigate( board.player, target, dir);
								if (nbPos === null) return false;
								var nbPce = board.getPiece( nbPos);
								if (Dagaz.Model.isProperPiece( nbPce)) {
									var nbNonBeams = getNonBeamDirections( design, nbPce.type, nbPce.player);
									if (_.indexOf( nbNonBeams, design.opposite( dir)) < 0) return true;
								}
								return false;
							}) 
						) {
						move.failed = true;		//	doesn't fit
						return;
					}
					
					if (board.move && !board.parent.move) {		//	first move of second player
						//	look for proper piece move action (not the Cell one, nor the move up within in-hand) of previous move = very first
						var placedAct = _.find( board.move.actions, function( act) {
											return Dagaz.Model.isProperPiece( act[2][0]) && Dagaz.Model.isProperPos( act[1][0]);
										});
						var placedPce = placedAct[2][0];
						var placedPos = placedAct[1][0];
						
						if (isSymmetricPlacement( placedPce, placedPos, movingPce, target)) {
							move.failed = true;
							return;
						}
					}
					
					var targetPce = board.getPiece( target);
					if (targetPce !== null) {		//	defensive
						//	swap places : target <- movingPiece <- below movingPiece <- target
						var ihBotPos = design.navigate( board.player, move.actions[0][0][0], design.getDirection( "dw"));
						var ihBotPce = board.getPiece( ihBotPos);
						move.movePiece( ihBotPos, move.actions[0][0][0], ihBotPce);
						move.movePiece( target, ihBotPos, targetPce);		//	last! becomes first in reverse
						
						//	now create and set aside the reverse move: first <-> last actions, in-between order is irrelevant (3-swap)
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
