(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "china-grove-invariant") {
     checkVersion(design, name, value);
  }
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

//	returns the set bit (1's) count of given integer
var allBitCounts = [ 0];		//	initialize for n == 0, so we can skip some code below
var bitcount = function( n) {
	if (_.isUndefined( allBitCounts[ n])) {
		//	Brian Kernighan’s Algorithm - The beauty of this solution is the number of times it loops is equal to the number of set bits in a given integer.
//		if (n == 0)
//			allBitCounts[ n] = 0;
//		else
			allBitCounts[ n] = 1 + bitcount( n & (n - 1));
	}
    return allBitCounts[ n];
}

//	returns the bit pattern of n mirrored
var getMirror = function( n) {
	return Dagaz.Util.reverseBits( n, 6);
}

//	returns the single-step (60º) clockwise rotation of given n
var rotateBits = function( n) {
	return ((n & 31) << 1) + (n & 32 ? 1 : 0);		//	rotate most significant bit to least
}
Dagaz.Util.rotateBits = rotateBits;

var samePatterns = [];		//	each entry holds equivalent patterns (rotated pieces)
var includeMirror = !document.getElementById( "excludeMirror");		//	(default) consider a mirrored pattern as equivalent too (introduced 2023-03-02)
var isSamePattern = function( n, m) {
	if (_.isUndefined( samePatterns[ n])) {
		samePatterns[ n] = [ n];
		if (includeMirror) samePatterns[ n].push( getMirror( n));
		_.each( samePatterns[ n], function( rn) {
			for (var rot = 1 ; rot < 6 ; rot++) {
				rn = rotateBits( rn);
				samePatterns[ n].push( rn);
			}
		})
		samePatterns[ n] = _.unique( samePatterns[ n]);
		
		_.each( samePatterns[ n], function( rn) {
			samePatterns[ rn] = samePatterns[ n];		//	the other way around
		});
	}
	return _.contains( samePatterns[ n], m);
}

//	returns the pattern/type of the piece beneath the given top-layer position
var typeBelow = function( design, board, toppos) {
	return board.getPiece( design.navigate( 1, toppos, design.getDirection( "down"))).type;
}

//	returns the bit count of the piece beneath the given top-layer position
var bitcountBelow = function( design, board, toppos) {
	return bitcount( typeBelow( design, board, toppos));
}

//	returns the list of spots that are occupied by the current player
var getCurPlrPositions = function( design, board) {
	if (_.isUndefined( board.curPlayerPositions)) {
		//	cast to integers too
		board.curPlayerPositions = _.map( _.filter( _.keys( board.pieces), function( pos) { return board.getPiece( pos).player == board.player}), function( p) {return +p;});
	}
	return board.curPlayerPositions;
}

//	returns the list of free spots that are above the same <mode> of exits as is below given toppos
var getAvailables = function( design, board, toppos) {
	if (_.isUndefined( board.allAvailables)) board.allAvailables = [];
	if (_.isUndefined( board.allAvailables[ toppos])) {
		var availables = _.filter( getAssociates( design, board, toppos), function( tp) { return board.getPiece( tp) === null});

		board.allAvailables[ toppos] = availables;		//	toppos is not always part of the availables
		_.each( availables, function( ap) {
			board.allAvailables[ ap] = availables;		//	the same for every (other) member
		});
	}
	return board.allAvailables[ toppos];
}

//	returns the list of top (!) spots that are above the same <mode> of exits as is below given toppos
//	note these are dependant only on the underlying labyrinth, so fixed after setup
var getAssociates = function( design, board, toppos) {
	if (_.isUndefined( design.allAssociates)) design.allAssociates = [];
	if (_.isUndefined( design.allAssociates[ toppos])) {
		var up = design.getDirection( "up");
		var associates = _.map( getSameExits( design, board, toppos), function( bp) { return design.navigate( 1, bp, up)});

		design.allAssociates[ toppos] = associates;		//	toppos might not be part of the associates
		_.each( associates, function( ap) {
			design.allAssociates[ ap] = associates;		//	the same for every (other) member
		});		
	}
	return design.allAssociates[ toppos];
}

//	returns the list of bottom(!)/labyrinth spots of tiles with the same <mode> of exits as is below/on given pos (can be top or bot)
var getSameExits = function( design, board, pos) {
	var botpos = design.navigate( 1, pos, design.getDirection( "down"));
	if (botpos === null) botpos = pos;		//	pos must be on bottom already
	
	if (_.isUndefined( design.allSameExits)) design.allSameExits = [];
	if (_.isUndefined( design.allSameExits[ botpos])) {
		var sameExits = [];
		var botPce = board.getPiece( botpos);
		if (botPce !== null) {							//	defensive
			switch (Dagaz.Model.getGameVariant()) {
				case 0:		//	number mode: restrict drop on the same bit count as previous drop
					var checkNumber = bitcount( botPce.type);
					sameExits = _.filter( Dagaz.Model.getAllLabyrinthPositions( design, board), function( labPos) {
									return checkNumber == bitcount( board.getPiece( labPos).type);
								});
					break;
		
				case 1:		//	pattern mode: restrict drop on the same bit pattern as previous drop
					var checkPat = botPce.type;
					sameExits = _.filter( Dagaz.Model.getAllLabyrinthPositions( design, board), function( labPos) {
									return isSamePattern( checkPat, board.getPiece( labPos).type);
								});
					break;
			}
		}
		design.allSameExits[ botpos] = sameExits;		//	botpos might not be part of the sameExits
		_.each( sameExits, function( sp) {
			design.allSameExits[ sp] = sameExits;		//	the same for positions above every (other) member
		});		
	}
	return design.allSameExits[ botpos];
}
Dagaz.Model.getSameExits = getSameExits;		//	make public for use by Dagaz.View.showPiece()


//	"hijack the quick-load hack" to speed up generating possible (continuation) drops
//	CheckInvariants() does something similar, but after Zillions code
//	the quick-load hack does it before that, and this function is supposed to piggyback on that hack
//	return true if generating for given pos can be skipped
var skipDropsGeneration = function( design, board, pos) {
	var validPoss = board.furtherCnt		//	if so, same player as last drop continues
					?
//						(	_.contains( getCurPlrPositions( design, board), pos)				//	doesn't apply in Grove, since only the first ply may pass
//							? getCurPlrPositions( design, board)								//	allow pass-drop on _any_ friendly piece, not only the ones that are just placed
//							: 
							  getAssociates( design, board, board.move.actions[0][1][0])		//	prevTarget exists since furtherCnt exists
//						)
					: Dagaz.Model.getAllAboveLabyrinthPositions( design, board);
	
	return !_.contains( validPoss, pos);
}

var collectKo = function( board, pos) {
	if (_.isUndefined( board.ko)) board.ko = [];
	board.ko.push( pos);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	var stone = design.getPieceType( "Stone");
	
	var prevTarget = board.move ? board.move.actions[0][1][0] : null;
	
	_.each( board.moves, function(move) {
		var curTarget = move.actions[0][1][0];
		switch (move.mode) {
			case 0:			//	setup-type
			case 2:			//	place-type
				var furtherCnt;
				var avPoss;
				if (board.furtherCnt > 0) {		//	exists (hence, so does board.move) and is positive
					furtherCnt = board.furtherCnt - 1;
					avPoss = getAvailables( design, board, prevTarget);		//	previous move
					if (!_.contains( avPoss, curTarget)) {
						move.failed = true;
						return;
					}
					collectKo( board, move.actions[0][1][0]);		//	use ko for valid drops, but only on further drops!			
				}
				else {		//	first drop in a turn
					furtherCnt = Dagaz.Model.getAllHexDirections( design).length - bitcountBelow( design, board, curTarget);
					avPoss = getAvailables( design, board, curTarget);		//	current move
				}
				furtherCnt = Math.min( furtherCnt, avPoss.length - 1);	//	limit further placements to available spots
		
				if (furtherCnt > 0) {
					//	set board counter for further placements
					move.actions.push([ null, null, [{	exec: function(obj) {
																if (!_.isUndefined( obj.reserve)) {
																		obj.furtherCnt = furtherCnt;
																	}
																}
													}], 1]);
					//	same player continues
					if (move.mode == 0) {					//	setup
						if (board.player == 1) move.goTo( 0);	//	White -> continue with setup
						else move.goTo( 3);						//	Black -> continue with regular placement
					}
					else {				//	move.mode == 2	regular place
						move.goTo( board.player + 1);			//	White -> 2, Black -> 3
					}
				}
			break;
			
			case 1:			//	swap-type
				//	flip all existing (White) stones, except the one dropped on
				_.each( _.keys( board.pieces), function( pos) {
					if (pos == curTarget) return;
					var pce = board.pieces[ pos];
					if (pce && pce.type == stone) move.movePiece( +pos, +pos, pce.flip());		//	flip() works correctly only when pce.player == 1 (White) !
				});
			break;
			
			case 3:			//	pass-type
				//	Grove: was: allow on first ply only (= pie offer)!
				//	Rule change: no pass allowed at all. But to load previous saved games with pass, the condition is more complicated.
				//	The added || part assumes the "quick load hack" is in place, as well as the "hijack the quick-load hack" below,
				//	so we can distinguish move generation at load time vs interactive play.
				if (Dagaz.Model.getBoardExt( board).ply > 1 || board.skipDropsGenerationOnLoad == skipDropsGeneration) {
					move.failed = true;
					return;
				}
				//	disallow on first drop in a turn
				if (!board.parent || board.parent.player != board.player) {
					move.failed = true;
					return;
				}
			break;
		}
		if (!move.failed) {
			//	hijack the quick-load hack for any valid move (to virtually eliminate the little wait after a drop - was tiny in Grove/Tangle)
			//	so the hack is in effect always, except for the very first move in a game
			//	this means that, without additional measures, the pass-drop only works on stones just placed, 
			//																not on any existing friendly stone!
			//	see skipDropsGeneration() for the measures to fix that
			move.actions.push([ null, null, [{	exec: function(obj) {
														if (!_.isUndefined( obj.reserve)) {
															//	hijack the quick-load hack; the latter may overrule this, that's fine
															obj.skipDropsGenerationOnLoad = skipDropsGeneration;
														}
													}
											}], 1]);
		}
	});

	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	the game is concluded when current player has no moves = board is full
	board.generate( design);		//	takes time, but generate() must be done anyway, and will take time only once for a given board
	if (board.moves && board.moves.length == 0) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = opponent( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;		//	shouldn't occur
	}
	return checkGoals(design, board, player);
}

})();
