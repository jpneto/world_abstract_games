(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "migong-invariant") {
     checkVersion(design, name, value);
  }
}

  
/*	Dagaz.Model.isPass( move)
	input	move		ZrfMove object
	returns true if given move constitutes a pass == a move in-place
*/
Dagaz.Model.isPass = function( move) {             //     catch 'pass' move
	if (_.isUndefined( move)) return false;
	if (move.isPass()) return true;	//	defensive, to catch absence of move.actions
//	if (move.actions[0][0] === null || move.actions[0][1] === null) return false;
//	return move.actions[0][0][0] == move.actions[0][1][0];
	return false;		//	move in-place is now the swap; passing is only allowed when forced
}


//	holds all valid positions (from play-zone), assuming it's the same for all players
var allPlayPositions;

var getAllPlayPositions = function( design) {
	if (_.isUndefined( allPlayPositions)) {
		var iPlayZone = design.getZone( "play-zone");
		allPlayPositions = iPlayZone === null ? Dagaz.Model.getAllBoardPositions() : Array.from( design.zonePositions( iPlayZone, 1));
	}
	return allPlayPositions;
}
//	make available globally
Dagaz.Model.getAllPlayPositions = getAllPlayPositions;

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


var allHexDirections;

//	returns the hex directions, ordered according to the beam-/bit-position in a piece type
var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = [ design.getDirection( "n"), design.getDirection( "nw"), design.getDirection( "sw"), design.getDirection( "s"), design.getDirection( "se"), design.getDirection( "ne")];
	}
	return allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;

var allAdjacentDirs;
//	returns a list of (2) directions, that are 'neighbouring' the given direction d
var getAdjacentDirs = function( design, d) {
	if (_.isUndefined( allAdjacentDirs)) {
		allAdjacentDirs = [];
		var orderedDirs = getAllHexDirections( design);
		var maxIdx = orderedDirs.length - 1;
		_.each( orderedDirs, function( dir, dirIdx) {			
			allAdjacentDirs[ dir] = [ orderedDirs[ dirIdx > 0 ? dirIdx - 1 : maxIdx], orderedDirs[ dirIdx < maxIdx ? dirIdx + 1 : 0]];
		});
	}
	
	return allAdjacentDirs[ d];
}



var invertType = function( type) {
	return 63 - type;
}
Dagaz.Model.invertType = invertType;

//	returns the directions in which the piece (type) has a beam, i.e. a wedge in the same color as the owner of the piece
var allBeamDirections = [];
var getBeamDirections = function( design, type) {
	if (_.isUndefined( allBeamDirections[ type])) {
		allBeamDirections[ type] = _.filter( getAllHexDirections( design), function( dir, id) {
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


const WEDGESHIFT = 10;		//	# bit positions to shift left for the wedge-dir to store
const POSBITS = (1 << WEDGESHIFT) - 1;		//	bit mask for position part

//	returns the wedge-position (integer) for given pos and dir
var encodeWedgePosition = function( pos, dir) {
	return (dir << WEDGESHIFT) | pos;
}

//	returns an object {pos,dir} that comprises the given wedge position
var decodeWedgePosition = function( wpos) {
	return	{ pos: wpos & POSBITS
			, dir: wpos >> WEDGESHIFT
			};
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}
Dagaz.Model.opponent = opponent;


/*	(local) getWedgeGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of group wedge-positions on the board
	
	A wedge-position is an integer combining the piece position and the direction the wedge points to.
	
	a group is a coherent part of the wedge structure belonging to the same player,
	disregarding ownership of the piece on which a wedge resides.
*/
var getWedgeGroups = function( design, board) {
	if (_.isUndefined( board.allWedgeGroups)) {
		var done = []; var groups = [];		//	will hold wedgepositions
		_.each( design.allPlayers(), function( plr) { groups[plr] = []; });

		_.each( getAllPlayPositions( design), function(pos) {
			var piece = board.getPiece(pos);
			if (!Dagaz.Model.isProperPiece( piece)) return;
//			if (_.indexOf(done, pos) >= 0) return;
//			var group = [pos];
//			var group = _.map( getAllHexDirections( design), function( dir) { return encodeWedgePosition( pos, dir);} );
			_.each( getAllHexDirections( design), function( dir) {
				var group = [ encodeWedgePosition( pos, dir)];
				if (_.indexOf( done, group[0]) >= 0) return;		//	next if this one is already done
				var groupPlayer = hasBeam( design, piece.type, dir) ? piece.player : opponent( piece.player);
				for (var i = 0; i < group.length; i++) {
					done.push( group[i]);
					var wedgePosDir = decodeWedgePosition( group[i]);
					var pce = board.getPiece( wedgePosDir.pos);				//	should be there
					//	now check the wedges adjacent to wedgepos group[i]
					//	first, the 2 adjacent on the same piece/pos
					_.each( getAdjacentDirs( design, wedgePosDir.dir), function( adjdir) {
						var wp = encodeWedgePosition( wedgePosDir.pos, adjdir);
						if (_.indexOf( group, wp) >= 0) return;
						if (hasBeam( design, pce.type, wedgePosDir.dir) == hasBeam( design, pce.type, adjdir)) {		//	same color
							group.push( wp); done.push( wp);
						}
					});
					//	finally check the wedge on an adjacent piece (in play-zone)
					var p = design.navigate( piece.player, wedgePosDir.pos, wedgePosDir.dir);
					if ((p === null) || (_.indexOf( getAllPlayPositions( design), p) < 0)) continue;
					var x = board.getPiece( p);
					var oppdir = design.opposite( wedgePosDir.dir);
					var wp = encodeWedgePosition( p, oppdir);
					if ((!Dagaz.Model.isProperPiece( x)) || (_.indexOf( group, wp) >= 0)) continue;		//	no proper adjacent piece, or already done
					if (hasBeam( design, pce.type, wedgePosDir.dir) == (pce.player == x.player ? hasBeam( design, x.type, oppdir) : hasNonBeam( design, x.type, oppdir))) {		//	same color
						group.push( wp); done.push( wp);
					}
				}
				groups[ groupPlayer].push( group);
			});
		});
		board.allWedgeGroups = groups;
	}
	return board.allWedgeGroups;
}
//	make available globally
Dagaz.Model.getWedgeGroups = getWedgeGroups;


/*	(local) getPieceGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of (piece) group positions on the board
	
	A wedge-position is an integer combining the piece position and the direction the wedge points to.
	
	a (wedge) group is a coherent part of the wedge structure belonging to the same player,
	disregarding ownership of the piece on which a wedge resides.
	a (piece) group consists of all pieces that contribute wedges to a wedge group.
*/
var getPieceGroups = function( design, board) {
	if (_.isUndefined( board.allPieceGroups)) {
		var wedgeGroups = getWedgeGroups( design, board);
	
		var groups = [];		//	will hold piecepositions
		_.each( design.allPlayers(), function( plr) { 
			groups[ plr] = _.map( wedgeGroups[ plr], function( wedgeGrp) {
								return _.unique( _.map( wedgeGrp, function( wedgePos) {
													return decodeWedgePosition( wedgePos).pos;
												}));
							}); 
		});

		board.allPieceGroups = groups;
	}
	return board.allPieceGroups;
}
//	make available globally
Dagaz.Model.getPieceGroups = getPieceGroups;


//	returns the flipped position (in a single layer)
var flipPos = function( design, pos) {
	return design.positions.length - 1 - pos;
}


var Extension = Dagaz.Model.Extension;

Dagaz.Model.Extension = function( board) {

	var design = Dagaz.Model.getDesign();
	
	var reverseMoves = [];
	
	_.each( board.moves, function(move) {
		if (!move.isPass())	{	//	to be sure
			var movingPce = move.actions[0][2][0];
			var target = move.actions[0][1][0];
			var movPceBeams = getBeamDirections( design, movingPce.type);
			var movPceNonBeams = getNonBeamDirections( design, movingPce.type);
			switch (move.mode) {
				case 0:		//	shift-type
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
					var targetPce = board.getPiece( target);
					if (targetPce !== null) {		//	defensive
						//	swap places
						move.movePiece( target, move.actions[0][0][0], targetPce);
						
						//	now create and set aside the reverse move: first <-> last actions
						var revMove = Dagaz.Model.createMove( move.mode);
						revMove.actions = move.actions.slice().reverse();		//	reversed shallow copy of move.actions
						reverseMoves.push( revMove);
					}
					break;
					
				case 1:		//	swap-type (now a move!)
					//	just put the flipped type of opponent on the flip position
					move.actions[0][1][0] = flipPos( design, move.actions[0][1][0]);
					move.actions[0][2][0] = Dagaz.Model.createPiece( Dagaz.Model.flipType( movingPce.type), opponent( movingPce.player));
					//	swap with the Cell there
					move.movePiece( move.actions[0][1][0], move.actions[0][0][0], board.getPiece( move.actions[0][1][0]));

					//	similarly, swap the Cell and (adjusted) Piece on the related in-hand positions
					//	find that flipped piece's in-hand position
					var flipPce = move.actions[0][2][0];
					var ihPos = _.find( _.keys( board.pieces), function( pos) {
									var ihPce = board.pieces[ pos];
									return ihPce.player == flipPce.player && ihPce.type == flipPce.type;
								});

					//	find the in-hand position of the original 'dropped on' piece of opponent, and the Cell piece there
					var ihCellPce;
					var ihPosOpp = _.find( getAllInHandPositions( design)[ opponent( board.player)], function( pos) {
										var ihPce = board.getPiece( pos);
										ihCellPce = ihPce;
										return !Dagaz.Model.isProperPiece( ihPce);		//	... the one vacated before
									});
					move.movePiece( ihPos, ihPosOpp, movingPce);	//	move 'dropped on' piece back to its in-hand pos
					move.movePiece( ihPosOpp, ihPos, ihCellPce);	//	move Cell from opponent's in-hand position to mine

					break;
			}
		}
		else {			//	pass
		}
	});
	
//	board.moves = board.moves.concat( reverseMoves);
//	board.moves.push.apply( board.moves, reverseMoves);
	Array.prototype.push.apply( board.moves, reverseMoves);			//	push every reverse move onto board.moves

	Extension(board);
}


})();
