(function() {

var blink = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "dominions-invariant") {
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
	if (move.actions[0][0] === null || move.actions[0][1] === null) return false;
	return move.actions[0][0][0] == move.actions[0][1][0];
}


/*	holds all valid positions (from play-zone), assuming it's the same for all players
*/
var allPlayPositions;

Dagaz.Model.getAllPlayPositions = function( design) {
	if (_.isUndefined( allPlayPositions)) {
		var iPlayZone = design.getZone( "play-zone");
		allPlayPositions = iPlayZone === null ? Dagaz.Model.getAllBoardPositions() : Array.from( design.zonePositions( iPlayZone, 1));
	}
	return allPlayPositions;
}


var allHexDirections;

//	returns the hex directions, ordered according to the bead-/bit-position in a piece type
var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = [ design.getDirection( "n"), design.getDirection( "nw"), design.getDirection( "sw"), design.getDirection( "s"), design.getDirection( "se"), design.getDirection( "ne")];
	}
	return allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;


//	returns the directions in which the piece has a beam
var getBeamDirections = function( design, type) {
	return _.filter( getAllHexDirections( design), function( dir, id) {
			return ((1 << id) & type) > 0;
		});
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}
Dagaz.Model.opponent = opponent;

//	because piece.flip doesn't work nicely when there's a dummy player (Neutral)
var flip = function( piece) {
	return Dagaz.Model.createPiece( piece.type, opponent( piece.player));
}


/*	(local) getSections4Player( design, board, player)
	returns the lists[ by grpIdx] of grouppositions on the board for sections fully belonging to given player
*/
var getSections4Player = function( design, board, player) {
  var done = []; var sections = [];
  
  _.each( Dagaz.Model.getAllPlayPositions( design), function(pos) {
      var piece = board.getPiece(pos);
//      if (piece === null || piece.player > 2) return;
      if (!Dagaz.Model.isProperPiece( piece)) return;
	  if (piece.player != player) return;
      if (_.indexOf(done, pos) >= 0) return;
      var section = [pos];
      var sectionOwner = piece.player;
      for (var i = 0; i < section.length; i++) {	//	always complete full section
		pce = board.getPiece( section[i]);				
		_.each( getBeamDirections( design, pce.type), function(dir) {
			var p = design.navigate(piece.player, section[i], dir);
			if ((p === null) || (_.indexOf(section, p) >= 0)) return;
			var x = board.getPiece(p);
//			if (x === null || x.player > 2) return;
			if (!Dagaz.Model.isProperPiece( x)) return;
			if (x.player != piece.player) sectionOwner = 0;		//	not owned by either player
			section.push(p); done.push(p);
		});
      }
      if (sectionOwner == piece.player) sections.push( section);
  });
  return sections;
}
//	make available globally
Dagaz.Model.getSections4Player = getSections4Player;

/*	(local) getGroups4Player( design, board, player)
	returns the lists[ by grpIdx] of grouppositions on the board for groups belonging to given player
*/
var getGroups4Player = function( design, board, player) {
  var done = []; var groups = [];
//  _.each( design.allPlayers(), function(plr) { groups[plr] = []; });
  
  _.each( Dagaz.Model.getAllPlayPositions( design), function(pos) {
      var piece = board.getPiece(pos);
//      if (piece === null || piece.player > 2) return;
      if (!Dagaz.Model.isProperPiece( piece)) return;
	  if (piece.player != player) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
		pce = board.getPiece( group[i]);				
		_.each( getBeamDirections( design, pce.type), function(dir) {
			var p = design.navigate(piece.player, group[i], dir);
			if ((p === null) || (_.indexOf(group, p) >= 0)) return;
			var x = board.getPiece(p);
//			if ((x === null) || (x.player != piece.player) || (x.player > 2)) return;
			if ((!Dagaz.Model.isProperPiece( x)) || (x.player != piece.player)) return;
			group.push(p); done.push(p);
		});
      }
 //     groups[ piece.player].push(group);
      groups.push(group);
  });
  return groups;
}
//	make available globally
Dagaz.Model.getGroups4Player = getGroups4Player;

/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
	
	a group is a coherent part of the beam structure belonging to the same player
	a section is a coherent part disregarding ownership
*/
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllPlayPositions( design), function(pos) {
			var piece = board.getPiece(pos);
//			if (piece === null || piece.player > 2) return;
			if (!Dagaz.Model.isProperPiece( piece)) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				pce = board.getPiece( group[i]);				
				_.each( getBeamDirections( design, pce.type), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece(p);
//					if ((x === null) || (x.player != piece.player) || (x.player > 2)) return;
					if ((!Dagaz.Model.isProperPiece( x)) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push(group);
		});
		board.allGroups = groups;
	}
	return board.allGroups;
}
//	make available globally
Dagaz.Model.getGroups = getGroups;


/*	(local) getDeadGroups( design, board, groups)
	input	design	ZrfDesign object
			board	ZrfBoard object
			groups	lists[ by grpIdx] of grouppositions on the board
	returns lists[ by grpIdx] of grouppositions on the board, that belong to dead groups
*/
var getDeadGroups = function( design, board, groups) {
	if (_.isUndefined( board.allDeadGroups)) {
		var deadGroups = [];
		_.each( groups, function (posList) {
			if (_.isUndefined( posList) || posList === null || posList.length == 0) return;
			var pce = board.getPiece( posList[ 0]);
//			if (pce === null || pce.player > 2) return;	//	defensive
			if (!Dagaz.Model.isProperPiece( pce)) return;	//	defensive
			var plr = pce.player;
			if (!_.some( posList, function (pos) {
					//	find a free neighboring spot
					pce = board.getPiece( pos);				
//					if (pce === null || pce.player > 2) return false;	//	defensive
					if (!Dagaz.Model.isProperPiece( pce)) return false;	//	defensive
					return _.some( getBeamDirections( design, pce.type), function (dir) {
							var nbPos = design.navigate( plr, pos, dir);
							if (nbPos === null) return false;
							var nbPce = board.getPiece( nbPos);
//							return nbPce === null || nbPce.player > 2;
							return !Dagaz.Model.isProperPiece( nbPce);
						});
				})) {
				deadGroups.push( posList);
			}
		});
		board.allDeadGroups = deadGroups;
	}
	return board.allDeadGroups;
}

/*	(local) getFullFringe( design, board)
	input	design	ZrfDesign object
			board	ZrfBoard object
	returns list of grouppositions on the board, that are adjacent to a piece on the board
*/
var getFullFringe = function( design, board) {
	if (_.isUndefined( board.fullFringe)) {
		var fringe = [];
		var nbPos;
	
		var allGroupPoss = _.flatten( getGroups( design, board));
	
		_.each( allGroupPoss, function( pos) {
			if (_.isUndefined( pos)) return;
			_.each( getAllHexDirections( design), function( dir) {
				nbPos = design.navigate( 1, pos, dir);
				if (nbPos === null || _.indexOf( Dagaz.Model.getAllPlayPositions( design), nbPos) < 0) return;
				fringe.push( nbPos);
			});
		});
	
		fringe = _.difference( fringe, allGroupPoss);	//	remove all group positions
	
		board.fullFringe = _.uniq( fringe);
	}
	return board.fullFringe;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	var design = Dagaz.Model.getDesign();
	var fullFringe = getFullFringe(  design, board);
	
	var revMoves = [];
	
	_.each( board.moves, function(move) {
		if (!Dagaz.Model.isPass( move))	{	//	to be sure
			var movingPce = move.actions[0][2][0];
			var target = move.actions[0][1][0];
			var movPceBeams = getBeamDirections( design, movingPce.type);
			if (move.mode == 1) {
				if (_.indexOf( fullFringe, target) < 0) {
					move.failed = true;		//	target not adjacent to piece in play zone
					return;
				}
				//	see if the piece fits its neighbours
				//	look for unfitting neighbour
				if (_.some( movPceBeams, function (dir) {		//	beam directions
							var nbPos = design.navigate( board.player, target, dir);
							if (nbPos === null || _.indexOf( Dagaz.Model.getAllPlayPositions( design), nbPos) < 0) return true;
							var nbPce = board.getPiece( nbPos);
//							if (nbPce !== null && nbPce.player <= 2) {
							if (Dagaz.Model.isProperPiece( nbPce)) {
								if (_.indexOf( getBeamDirections( design, nbPce.type), design.opposite( dir)) < 0) return true;
							}
							return false;
						}) 
					|| _.some( _.difference( getAllHexDirections( design), movPceBeams), function (dir) {	//	blank directions
							var nbPos = design.navigate( board.player, target, dir);
							if (nbPos === null || _.indexOf( Dagaz.Model.getAllPlayPositions( design), nbPos) < 0) return false;
							var nbPce = board.getPiece( nbPos);
//							if (nbPce !== null && nbPce.player <= 2) {
							if (Dagaz.Model.isProperPiece( nbPce)) {
								if (_.indexOf( getBeamDirections( design, nbPce.type), design.opposite( dir)) >= 0) return true;
							}
							return false;
						}) 
					) {
					move.failed = true;		//	doesn't fit
					return;
				}
				
				//	movingPce must be put next to an opponent or extend a section of its owner
				if (!_.some( getAllHexDirections( design), function( dir) {
							var nbPos = design.navigate( board.player, target, dir);
							if (nbPos === null || _.indexOf( Dagaz.Model.getAllPlayPositions( design), nbPos) < 0) return false;
							var nbPce = board.getPiece( nbPos);
//							if (nbPce !== null && nbPce.player <= 2) {
							if (Dagaz.Model.isProperPiece( nbPce)) {
								if (nbPce.player != board.player) return true;
							}
							return false;
						})
					) {
					//	not next to an opponent, so must extend a section of its own
					var mySections = getSections4Player( design, board, board.player);
					if (!_.some( movPceBeams, function (dir) {		//	beam directions
							var nbPos = design.navigate( board.player, target, dir);
							if (nbPos === null || _.indexOf( Dagaz.Model.getAllPlayPositions( design), nbPos) < 0) return false;
							var nbPce = board.getPiece( nbPos);
//							if (nbPce !== null && nbPce.player <= 2) {
							if (Dagaz.Model.isProperPiece( nbPce)) {
								if (_.some( mySections, function( sect) { return _.indexOf( sect, nbPos) >= 0;})) return true;
							}
							return false;
						}) 
						) {
						move.failed = true;		//	doesn't extend some of my sections
						return;
					}
				}
			
				//	all dead groups are flipped
				var brd = board.apply( move);
				//	first see if opponent has dead groups to be flipped
				var deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, opponent( board.player)));
				var opponFlipped = false;
				_.each( deadGroups, function ( posList) {
					_.each( posList, function ( pos) {
						var piece = board.getPiece( pos);
//						if (piece !== null && piece.player <= 2) {		//	defensive
						if (Dagaz.Model.isProperPiece( piece)) {		//	defensive
							move.movePiece( pos, pos, flip( piece));
							opponFlipped = true;
						}
					});
				});
				brd = board.apply( move);
				//	next see if my groups are dead: suicide
				deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, board.player));
				if (deadGroups.length > 0) {
					if (opponFlipped) {
						move.failed = true;		//	oscillation is illegal
						return;
					}
					_.each( deadGroups, function ( posList) {
						_.each( posList, function ( pos) {
							var piece = board.getPiece( pos);
//						if (piece !== null && piece.player <= 2) {
						if (Dagaz.Model.isProperPiece( piece)) {
								move.movePiece( pos, pos, flip( piece));
							}
							else {		//	must be the piece that's about to be moved here
								move.actions[0][2][0] = flip( movingPce);
							}
						});
					});
					//	make sure this doesn't leave oppon with dead groups: oscillation
					brd = board.apply( move);
					deadGroups = getDeadGroups( design, brd, Dagaz.Model.getGroups4Player( design, brd, opponent( board.player)));
					if (deadGroups.length > 0) {
						move.failed = true;		//	oscillation is illegal
						return;
					}
				}
			}
			else {		//	move.mode == 0		first move
				//	see if the piece fits its neighbours, which is only the border
				//	look for unfitting neighbour
				if (_.some( movPceBeams, function (dir) {		//	beam directions
							var nbPos = design.navigate( board.player, target, dir);
							if (nbPos === null || _.indexOf( Dagaz.Model.getAllPlayPositions( design), nbPos) < 0) return true;
							return false;
						}) 
					) {
					move.failed = true;		//	doesn't fit
					return;
				}
			}
				
			//	finally, add the swap places action to the move (both mode 0 and 1)
			var targetPce = board.getPiece( target);
			if (targetPce !== null) {		//	defensive
				//	swap places
				move.movePiece( target, move.actions[0][0][0], targetPce);
				
				//	now create the reverse move: first <-> last actions, in-between order is irrelevant (dead group flipping)
				var revMove = Dagaz.Model.createMove( move.mode);		//	blank move with same mode
				_.each( move.actions, function( act) {
					revMove.actions.unshift( act);		//	note action details are not cloned! should be no problem
				});
				revMoves.push( revMove);
			}
			
		}
		else {			//	pass
		}
	});
	
	board.moves = board.moves.concat( revMoves);		//	add reverse moves

	CheckInvariants(board);
}


})();
