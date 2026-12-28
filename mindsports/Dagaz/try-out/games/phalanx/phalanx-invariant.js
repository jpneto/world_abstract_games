(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "phalanx-invariant") {
     checkVersion(design, name, value);
  }
}



//	returns for each player the piece type count on given board
var getPieceCount = function( design, board) {
	var pceCnt = [];
	_.each( design.allPlayers(), function( plr) {
		pceCnt[ plr] = [];
		_.each( _.range( design.pieceNames.length), function( type) { pceCnt[ plr][ type] = 0; });
	});
	var pce;
	_.each( _.keys( board.pieces), function( pos) {
		pce = board.pieces[ pos];
		pceCnt[ pce.player][ pce.type]++;
	});
	return pceCnt;
}


//var growHasOccurred = function( design, board) {
//	var grown = false;
//	if (!_.isUndefined(board.move)) {
//		grown = (board.move.mode == 1) || (board.parent !== null && growHasOccurred( design, board.parent));
//	}
//	else {		//	we're at the start of the game, which could be a setup
//		//	look for groups larger then 1
//		grown = _.some( getGroups( design, board), function( groups) {
//						return _.some( groups, function( group) {
//										return group.length > 1;
//								});
//				});
//	}
//	return grown;
//}

/*	(local) getGrownPositions( design, board)
	returns all positions that are dropped on in the running composite move
	
	Backtracks all grow-type moves from the current position, gathering all drops,
	until the start of the composite move is reached.
	It's up to the caller to make sure the current state qualifies as being a running composite grow-type move.
*/
var getGrownPositions = function( design, board, player) {
	if (_.isUndefined( board.grownPositions)) {
		var grownPositions = [];
	
		if (board.move) {
			if (board.parent) {
				if (_.isUndefined( player)) player = board.parent.player;	//	== player of (last) board.move
				if (board.parent.player == player) {
					grownPositions = getGrownPositions( design, board.parent, player).slice();		//	make copy
				}	//	otherwise we've reached the start of the running composite move
//				else {	//	while we're here, check if there has been growing before -> balancing rule
//					firstGrow = !growHasOccurred( design, board.parent);
//				}
			}
			if (board.move.mode == 2) {	//	grow-type - defensive(?), no!
				grownPositions.push( board.move.actions[ 0][ 1][ 0]);	//	add board.move's first action's 'to' position
			}
		}
		board.grownPositions = grownPositions
	}
	return board.grownPositions;
}


//	(local) getMovedPositions( design, board)
//	returns all positions that have 'moved' in the running composite move
//	
//	Backtracks all phalanx-type moves from the current position, gathering all positions that have 'moved',
//	until the start of the composite move is reached.
//	It's up to the caller to make sure the current state qualifies as being a running composite phalanx-type move.
var getMovedPositions = function( design, board, player) {
	if (_.isUndefined( board.movedPositions)) {
		var movedPositions = [];
	
		if (board.move) {
			if (Dagaz.Model.isPass( board.move)) {		//	growing phase has just ended
				//	start with the grown positions/groups
//				movedPositions = getGrownPositions( design, board.parent, player).slice();		//	make copy
				//	the full group that's grown is deemed to have moved
				_.each( getGrownPositions( design, board.parent, player), function( gp) {
					movedPositions = _.union( movedPositions
											, _.find( getGroups4Player( design, board.parent, player), function( group) {
													return _.indexOf( group, gp) >= 0;
												})
											);
				});
				
			}
			else {
				if (board.parent) {
					if (_.isUndefined( player)) player = board.parent.player;	//	== player of (last) board.move
					if (board.parent.player == player) {
						movedPositions = getMovedPositions( design, board.parent, player).slice();		//	make copy
					}	//	otherwise we've reached the start of the running composite move
				}
				if (board.move.mode == 4) {	//	move-type - defensive(?), no!
//					movedPositions.push( board.move.actions[ 0][ 1][ 0]);	//	add board.move's first action's 'to' position
					_.each( board.move.actions, function( action) {
						if (action[0] !== null && action[1] !== null)	{	//	defensive
							//	include the group the man belonged to _before_ the move
							//	this will include the same group multiple times, but that doesn't matter
							//	also, some positions won't hold a piece anymore after the move (make sure the code doesn't assume otherwise)
							movedPositions = _.union( movedPositions
													, _.find( getGroups4Player( design, board.parent, player), function( group) {
															return _.indexOf( group, action[0][0]) >= 0;
														})
													);
							//	include the group the man belongs to _after_ the move
							movedPositions = _.union( movedPositions
													, _.find( getGroups4Player( design, board, player), function( group) {
															return _.indexOf( group, action[1][0]) >= 0;
														})
													);
						}
					});
				}
			}
		}
		board.movedPositions = movedPositions
	}
	return board.movedPositions;
}

/*	(local) getGroups4Player( design, board)
	returns the lists[ by grpIdx] of grouppositions on the board for groups of men belonging to given player
	
	hopefully this will speed up loading a game in progress
*/
var getGroups4Player = function( design, board, player) {
	if (_.isUndefined( board.allGroups)) board.allGroups = [];
  
	if (_.isUndefined( board.allGroups[player])) {
		var man = design.getPieceType("Man");
		var done = []; var groups = [];
		_.each(design.allPositions(), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null || piece.type != man) return;
			if (piece.player != player) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each(design.allDirections(), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player) || (x.type != man)) return;
					group.push(p); done.push(p);
				});
			}
			groups.push(group);
		});
		board.allGroups[player] = groups;
	}
	return board.allGroups[player];
}
//	make available globally
Dagaz.Model.getGroups4Player = getGroups4Player;

/*	(local) getGroups( design, board)
	returns the list[ by player] of the lists[ by grpIdx] of men-group positions on the board
	
*/
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups) || _.some( design.allPlayers(), function( plr) { return _.isUndefined( board.allGroups[plr]); })) {
		var man = design.getPieceType("Man");
		var done = []; var groups = [];
		_.each( design.allPlayers(), function( plr) { groups[plr] = []; });

		_.each( getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null || piece.type != man) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( design.allDirections(), function( dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player) || (x.type != man)) return;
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


/*	(local) extractGroupsToGrow( groups, grownPositions)
	input	groups			lists[ by grpIdx] of grouppositions on the board
			grownPositions	list of integer: positions that have grown a group
			
	returns the groups (lists[by grpIdx] of grouppositions) that have none of the grownPositions
	
	at the same time modify groups: remove the grownPositions from the groups they are part of.
									and remove the ungrown groups
*/
var extractGroupsToGrow = function( groups, grownPositions) {
	var iGrpList = [];
	var groupsToGrow = 
		_.filter( groups, function( posList, ig) {
			var igpInPL;
			var grown = false;
			//	a group/posList can have more than 1 grow position!
			_.each( grownPositions, function(growPos) {
				igpInPL = _.indexOf( posList, growPos);
				if (igpInPL >= 0) {
					posList.splice( igpInPL, 1);	//	remove the grownPosition from the group's posList
					grown = true;
				}
			});
			if (!grown) {
				iGrpList.unshift( ig);		//	remember grpIdx that has not grown, highest ig first!
				return true;	//	no grown position is part of this posList, so that group hasn't grown yet
			}
			return false;
		});
	//	remove the ungrown groups - splice highest indexes first!
	_.each( iGrpList, function( ig) {
		groups.splice( ig, 1);
	});
	return groupsToGrow;
}

//	(local) extractGroupsToMove( groups, movedPositions)
//	input	groups			lists[ by grpIdx] of grouppositions on the board
//			movedPositions	list of integer: positions that have 'moved'
//			
//	returns the groups (lists[by grpIdx] of grouppositions) that have none of the movedPositions
//	
//	does not modify groups
var extractGroupsToMove = function( groups, movedPositions) {
	var groupsToMove = _.filter( groups, function( posList) {
							return _.every( posList, function( pos) {		//	no pos from posList belongs to movedPositions
										return _.indexOf( movedPositions, pos) < 0;
									});
						});
	return groupsToMove;
}


/*	(local) isNeighbour( pos, groups, design, board)
	input	pos		integer: position
			groups	lists[ by grpIdx] of grouppositions on the board
	returns true if pos is a neighbour of at least one of the given groups
*/
var isNeighbour = function( pos, groups, design, board) {
	
	return _.some( design.allDirections(), function( dir) {
			var nbPos = design.navigate( board.player, pos, dir);
			if (nbPos === null) return false;
			return _.some( groups, function( posList) {
					return (_.indexOf( posList, nbPos) >= 0);
				});
		});
}


//	returns an object with the direction that slides between from and to, and the distance between them
//			or null if not found
var findSlideDirectionDistance = function( design, board, from, to) {
	var dir = null;
	var dist;
	if (from != to) {
		dir = _.find( design.allDirections(), function( d) {
					dist = 0;
					for (var p = design.navigate( board.player, from, d) ; p !== null ; p = design.navigate( board.player, p, d)) {
						dist++;
						if (p == to) return true;
					}
					return false;
				});
	}
	return dir == null ? null : { direction:dir, distance:dist};
}

//	returns the phalanx (list of positions) found by sliding from given tail in direction dir, until the line of men breaks
//			or null if not found (i.e. tail doesn't hold a man)
var getPhalanx = function( design, board, tail, dir) {
	var phalanx = null;
	var man = design.getPieceType("Man");
	var piece = board.getPiece( tail);
	if (piece !== null && piece.type == man) {
		var player = piece.player;
		phalanx = [ tail];
		for (var nxtPos = design.navigate( player, tail, dir) ; nxtPos !== null ; nxtPos = design.navigate( player, nxtPos, dir)) {
			var nxtPce = board.getPiece( nxtPos);
			if (nxtPce === null || nxtPce.player != player || nxtPce.type != man) {
				break;		//	past the head
			}
			phalanx.push( nxtPos);
		}
	
	}
	return phalanx;
}

//	returns the position after repeated navigation
//		or null if not possible
var navigateRepeated = function( design, player, from, dir, repeat) {
	var res = from;
	while (repeat > 0 && res !== null) {
		res = design.navigate( player, res, dir);
		repeat--;
	}
	return res;
}

var _setupStoneCount;
//	is/returns what each player's stone count must be after setup 
//	3-stone pie -> 2; 5-stone pie -> 3 (which is 1 more than first player's Man2 reserve)
//	to be determined once (at the start of the game)
var getSetupStoneCount = function( design, board) {
	if (_.isUndefined( _setupStoneCount)) {
		_setupStoneCount = Dagaz.Model.getReserve( board, design.getPieceType("Man2"), 1) + 1;
	}
	return _setupStoneCount;
}

//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display shows ghosting on the first true move of each piece, after using dropPiece() to do all flipping
	//	it seems using movePiece() resolves that issue, _and_ prevents the move-list to get confused
	//	still some display lagging occurs, so ... 
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();

	var man = design.getPieceType("Man");
	var man2 = design.getPieceType("Man2");
	var wall = design.getPieceType("Wall");
	
	var grownPositions;
	var groups4Plr;
	var groupsToGrow;
	
	var movedPositions;
	var groupsToMove;
	
	var validMoveTypes = [];	//	collects the possible types in this move
		
	_.each( board.moves, function( move) {
		if (!move.failed) {
			switch (move.mode) {
				case 0:			//	setup-type
					var setupStoneCnt = getSetupStoneCount( design, board);
	
					var piece = move.actions[0][2][0];
					if (move.actions.length == 1) {		//	move is not already extended
						var pos = move.actions[0][1][0];
						if (piece !== null && piece.type == man2) {
							piece = Dagaz.Model.createPiece( man, design.nextPlayer( piece.player));
							move.dropPiece( pos, piece);
						}
					}
					var brd = board.apply( move);
					var nxtPieceCnt = getPieceCount( design, brd);
					if ((nxtPieceCnt[ 1][ man] > setupStoneCnt) || (nxtPieceCnt[ 2][ man] > setupStoneCnt)) {
						move.failed = true;
					}
					else if ((nxtPieceCnt[ 1][ man] < setupStoneCnt) || (nxtPieceCnt[ 2][ man] < setupStoneCnt-1)) {
						move.goTo( 0);	//	continue setup
					}
					else if (board.player == 1 && ((nxtPieceCnt[ 1][ man] == setupStoneCnt) && (nxtPieceCnt[ 2][ man] == setupStoneCnt))) {		//	Yellow finished setup
						move.goTo( 4);	//	next comes Black regular move
					}
					break;

				case 1:			//	balance-type
					if (move.actions[0][2][0].type == man) {	//	Red chose color Yellow -> swap positions below
						move.goTo( 0);		//	Yellow has to make the last setup-type
					}
//					else {
//						break;	//	only when Red did _not_ chose color - which can not happen here (balance-type _is_ Red drop on Yellow); leftover from Swish
//					}

// from Swish:				case 2:			//	color-type
					//	swap positions
					var target = move.actions[0][1][0];
					var piece = board.getPiece( target);	
					if (piece.player != board.player) {
						//	flip all men (= promote them to a flipped one)
						_.each( _.keys( board.pieces), function( pos) {
							piece = board.pieces[ pos];
							if (piece.type == man && pos != target) {	//	target is already 'flipped'
								move.movePiece( +pos, +pos, piece.flip(), 1);		//	dropPiece() interferes with the key move drop
							}
						});
					}
					break;

				case 2:			//	grow-type
					if (_.isUndefined( groupsToGrow)) {		//	calculate only once per CheckInvariants()!
						//	get all grow-positions in the current composite turn
						grownPositions = getGrownPositions( design, board, board.player);
						//	get current groups 4 player - make a deep copy, because we'll be messing with it
						groups4Plr = JSON.parse( JSON.stringify( getGroups4Player( design, board, board.player)));	//	deep copy trick
						//	determine which groups of the current player haven't grown (yet)
						//	at the same time, removes the grownPositions from the groups they are part of, and removes ungrown groups.
						groupsToGrow = extractGroupsToGrow( groups4Plr, grownPositions);
			
						board.groupsToPlay = groupsToGrow;		//	to be used in showPiece() below
					}
					_.each(move.actions, function(a) {
						if ((a[0] === null) && (a[1] !== null)) {	//	defensive
							if (isNeighbour( a[1][0], groupsToGrow, design, board)	//	will grow a group from groupsToGrow
								&& !isNeighbour( a[1][0], groups4Plr, design, board)) {	//	but not a group already grown
								//	okay, there is at least one legal continuation grow
								//	always (try to) continue on a grow move - if not possible after all a pass will be forced, see below
								move.goTo( board.player * 2);		//	same player grow-or-pass move
							}
							else {		//	illegal continuation grow
								move.failed = true;
							}
						}
					});
					break;

				case 4:			//	phalanx-type
					if (_.isUndefined( groupsToMove)) {		//	calculate only once per CheckInvariants()!
						//	get all grow-positions in the current composite turn
						movedPositions = getMovedPositions( design, board, board.player);
						//	get current groups 4 player - make a deep copy, because we'll be messing with it
						groups4Plr = JSON.parse( JSON.stringify( getGroups4Player( design, board, board.player)));	//	deep copy trick
						//	determine which groups of the current player haven't grown (yet)
						//	at the same time, removes the grownPositions from the groups they are part of, and removes ungrown groups.
						groupsToMove = extractGroupsToMove( groups4Plr, movedPositions);
			
						board.groupsToPlay = groupsToMove;		//	to be used in showPiece() below
					}

					var from = move.actions[0][0][0];
					var to = move.actions[0][1][0];
					if (_.some( groupsToMove, function( group) { return _.indexOf( group, from) >= 0; })) {		//	from/tail belongs to some movable group
						var dirDist = findSlideDirectionDistance( design, board, from, to);
						if (dirDist) {
							var phalanx = getPhalanx( design, board, from, dirDist.direction);
							var phalanxLength = phalanx.length;
							var opponLength;
							//	move all phalanx pieces except from
							for (var ip = 1 ; ip < phalanxLength ; ip++) {
								//	move each piece in the phalanx the same dirDist, possibly turning into a wall
								var pos = phalanx[ ip];
								var piece = board.getPiece( pos);
								var toPos = navigateRepeated( design, board.player, pos, dirDist.direction, dirDist.distance);
								if (toPos !== null) {
									var toPce = board.getPiece( toPos);
									if (toPce === null || toPce.type == man) {
										if (toPce !== null) {
											if (toPce.player != board.player) {
												if (_.isUndefined( opponLength)) {	//	determine only once, on first encounter of an enemy stone
													opponLength = getPhalanx( design, board, toPos, dirDist.direction).length;
												}
												if (phalanxLength > opponLength) {
													piece = piece.promote( wall);		//	the wall is owned by capturing player
												}
												else {
													move.failed = true;
													break;
												}
											}
											else {		//	my own man
												//	allowed only if part of same phalanx, since it will move away itself
												if (_.indexOf( phalanx, toPos) < 0) {
													move.failed = true;
													break;
												}
											}
										}
										move.movePiece( pos, toPos, piece);
										//	always (try to) continue on a phalanx move - if not possible after all a pass will be forced, see below
										move.goTo( board.player * 2 + 1);		//	same player phalanx-or-pass move
									}
									else {		//	toPce !== null && toPce.type != man
										move.failed = true;
										break;
									}
								}
								else {		//	toPos === null
									move.failed = true;
									break;
								}
							}
						}
					}
					else {		//	from/tail does not belong to some movable group
						move.failed = true;
						break;
					}
					break;
			}
		}
		if (!move.failed) {
			validMoveTypes.push( move.mode);
		}
	});
	
	validMoveTypes = _.uniq( validMoveTypes);
	if (validMoveTypes.length == 1 && _.indexOf( [ 3, 5], validMoveTypes[ 0]) >= 0) {	//	only pass moves available
		board.moves = [ Dagaz.Model.createMove( validMoveTypes[ 0])];		//	replace all by a single/forced pass; it will be executed automatically
	}

	CheckInvariants(board);
}


var showPiece = Dagaz.View.showPiece;
/*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
	input	...
			piece 	view piece object (with img, name, dimensions)
			model	ZrfPiece object (with type, player, value)
	override to dim groups that can't grow/move anymore
*/
Dagaz.View.showPiece = function( view, ctx, frame, pos, piece, model, x, y) {
    var board = view.controller.getBoard();
    if (!board.groupsToPlay && board.parent && board.parent.player == board.player) board = board.parent;	//	prevent flicker between moves of same player
	if (model && model.player == board.player && model.type == 0	//	only Man from current player
		&& board.groupsToPlay && _.every( board.groupsToPlay, function( grp) { return _.indexOf( grp, pos) < 0; })) {
		ctx.save();
		ctx.globalAlpha = 0.5;
		showPiece( view, ctx, frame, pos, piece, model, x, y);
		ctx.restore();
	}
	else {
		showPiece( view, ctx, frame, pos, piece, model, x, y);
	}
}


})();
