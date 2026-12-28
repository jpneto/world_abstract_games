(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "sytransquare-invariant") {
     checkVersion(design, name, value);
  }
}


var opponent = function( player) {
	return 3 - player;		//	works for players 1 <-> 2
}

//	returns the number value of given position
var getPosNumber = function( design, board, pos) {
	getAssociates( design, board, 0);	//	make sure design.numZones[] is set
	if (_.isUndefined( design.allPosNumbers)) {
		design.allPosNumbers = [];
//		for (var n = 1 ; true ; n++) {
//			var nZone = design.getZone( "num-" + n + "-zone");
//			if (!nZone) break;
//			_.each( Array.from( design.zonePositions( nZone, 1)), function( ap) {	//	player doesn't matter
		for (var n = 1 ; design.numZones[ n] ; n++) {
			_.each( design.numZones[ n], function( ap) {
				design.allPosNumbers[ ap] = n;
			});		
		}
	}	
	if (_.isUndefined( design.allPosNumbers[ pos])) {		//	outside the num zones
		design.allPosNumbers[ pos] = 0;		
	}
	return design.allPosNumbers[ pos];
}

//	returns a list of free positions in the given num ring
var getRingAvailables = function( design, board, num) {
	getAssociates( design, board, 0);	//	make sure design.numZones[] is set
	if (_.isUndefined( board.allRingAvailables)) {
		board.allRingAvailables = [];
//		for (var n = 1 ; true ; n++) {
//			var nZone = design.getZone( "num-" + n + "-zone");
//			if (!nZone) break;
//			board.allRingAvailables[ n] = _.filter( Array.from( design.zonePositions( nZone, 1)), function( tp) { return board.getPiece( tp) === null});
		for (var n = 1 ; design.numZones[ n] ; n++) {
			board.allRingAvailables[ n] = _.filter( design.numZones[ n], function( tp) { return board.getPiece( tp) === null});
		}
	}
	return board.allRingAvailables[ num];
}

//	new rules
//	returns the list of free spots that are available for placement on given board
var getAvailables = function( design, board) {
	if (_.isUndefined( board.allAvailables)) {
		var placedCnt = 0;		//	# stones already placed in current ply
		for (var prevBrd = board.parent ; prevBrd && prevBrd.player == board.player ; prevBrd = prevBrd.parent) {
			placedCnt++;
		}
		var availables = [];
		//	now the zones from placedCnt+1 upwards are valid placements
		board.lowValidRing = placedCnt + 1;		//	store for getLowestAvailables()
		for (var n = board.lowValidRing ; true ; n++) {
//			var nZone = design.getZone( "num-" + n + "-zone");
//			if (!nZone) break;
//			availables = _.union( availables, _.filter( Array.from( design.zonePositions( nZone, 1)), function( tp) { return board.getPiece( tp) === null}));
			var ringAvails = getRingAvailables( design, board, n);
			if (!ringAvails) break;
			availables = _.union( availables, ringAvails);
		}

		board.allAvailables = availables;
	}
	return board.allAvailables;
}

//	returns the list of free spots on the lowest ring that is available for placements
var getLowestAvailables = function( design, board) {
	getAvailables( design, board);	//	make sure board.lowValidRing is set
	return getRingAvailables( design, board, board.lowValidRing);
}

//	returns the list of spots that have the same number of given pos
//	note these are dependant only on the board distribution, so fixed (after setup)
//	in fact, they are the num zones, which will be stored in board.numZones[ <num>]
var getAssociates = function( design, board, pos) {
	if (_.isUndefined( design.allAssociates)) {
		design.allAssociates = [];
		design.numZones = [];
		for (var n = 1 ; true ; n++) {
			var nZone = design.getZone( "num-" + n + "-zone");
			if (!nZone) break;
			var associates = Array.from( design.zonePositions( nZone, 1));	//	player doesn't matter
			_.each( associates, function( ap) {
				design.allAssociates[ ap] = associates;		//	the same for every (other) member
			});
			design.numZones[ n] = associates;		//	store for getRingAvailables() and getPosNumber()
		}
	}
	if (_.isUndefined( design.allAssociates[ pos])) {		//	outside the num zones
		design.allAssociates[ pos] = [ pos];		
	}
	return design.allAssociates[ pos];
}


//	"hijack the quick-load hack" to speed up generating possible (continuation) drops
//	CheckInvariants() does something similar, but after Zillions code
//	the quick-load hack does it before that, and this function is supposed to piggyback on that hack
//	return true if generating for given pos can be skipped
var skipDropsGeneration = function( design, board, pos) {
	var validPoss = board.furtherCnt		//	if so, same player as last drop continues
//	first rules			? getAssociates( design, board, board.move.actions[0][1][0])		//	prevTarget exists since furtherCnt exists
					? getAvailables( design, board)
					: Dagaz.Model.getAllBoardPositions( design, board);
	
	return !_.contains( validPoss, pos);
}

//	returns the number of followup placements (after placing on given pos) in current ply on the given board
//	(disregarding availability of free spots)
var getFurtherCount = function( design, board, pos) {
	if (_.isUndefined( board.allFurtherCounts)) board.allFurtherCounts = [];
	if (_.isUndefined( board.allFurtherCounts[ pos])) {
	
		var furtherCnt = 0;
	
		var placedPoss = [ pos];
		var lowNum = getPosNumber( design, board, pos);
		for (var prevBrd = board.parent, brd = board ; prevBrd && prevBrd.player == brd.player ; brd = prevBrd, prevBrd = prevBrd.parent) {
			var plcPos = brd.move.actions[0][1][0];
			placedPoss.push( plcPos);
			lowNum = Math.min( lowNum, getPosNumber( design, board, plcPos));
		}
	
		furtherCnt = lowNum - placedPoss.length;
	
//		board.allFurtherCounts[ pos] = furtherCnt;
		//	set for all associates of pos
		_.each( getAssociates( design, board, pos), function( ap) {
			board.allFurtherCounts[ pos] = furtherCnt;		//	the same for every (other) member
		});		
	}
	return board.allFurtherCounts[ pos];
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
	var getLowestAvailableCnt = getLowestAvailables( design, board).length;
	
	_.each( board.moves, function(move) {
		var curTarget = move.actions[0][1][0];
		switch (move.mode) {
			case 0:			//	setup-type
			case 2:			//	place-type
				var furtherCnt;
				var avPoss;
				if (board.furtherCnt > 0) {		//	exists (hence, so does board.move) and is positive
//					furtherCnt = board.furtherCnt - 1;
					furtherCnt = getFurtherCount( design, board, curTarget);
					avPoss = getAvailables( design, board);
					if (!_.contains( avPoss, curTarget)) {
						move.failed = true;
						return;
					}
					collectKo( board, move.actions[0][1][0]);		//	use ko for valid drops, but only on further drops!			
				}
				else {		//	first drop in a turn
					furtherCnt = getPosNumber( design, board, curTarget) - 1;
					avPoss = getAvailables( design, board);		//	current move
				}
				furtherCnt = Math.min( furtherCnt, avPoss.length - 1);	//	limit further placements to available spots
		
				//	but these further placements must be available after placement
				//	that might not be case when board is almost full
				if (furtherCnt > 0) {
//					var newBrd = board.apply( move);
//					newBrd.player = board.player;		//	pretend same player continues, so availables on newBrd is calculated properly
//					furtherCnt = Math.min( furtherCnt, getAvailables( design, newBrd).length);
					//	quicker alternative: just subtract the availables in the lowest ring
					furtherCnt = Math.min( furtherCnt, avPoss.length - 1 - getLowestAvailableCnt);
				}
				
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
