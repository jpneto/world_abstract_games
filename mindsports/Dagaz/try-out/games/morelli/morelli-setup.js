(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "morelli-setup") {
      checkVersion(design, name, value);
  }
}

//	returns the list[ by player] of piece count
//	returns the free spot count on [0]
var getOuterCounts = function( design, board) {
	var outZone = Dagaz.Model.getOuterZone( design, board);
	var cnt = [ 0];
	_.each( design.allPlayers(), function( plr) { cnt[ plr] = 0; });
	_.each( outZone, function( pos) {
		var pce = board.getPiece( pos);
		if (pce !== null) cnt[ pce.player]++;
		else cnt[ 0]++
	});
	return cnt;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	_.each(board.moves, function(move) {
		if (_.isUndefined( move.failed) && move.mode == 0) {		//	mode 0: setup-type
			if (move.isDropMove() && move.actions.length == 1) {	//	defensive
				//	drop an opponent on diametrical opposite pos
				var pce = move.actions[0][2][0];
//	this doesn't work nicely with same part 1; on drop shows the opposite piece, which is corrected after undo/redo
//	i.o.w. the display isn't correct
//				move.dropPiece( diametrical( design, move.actions[0][1][0]), 
//								Dagaz.Model.createPiece( pce.type, design.nextPlayer( pce.player))
//								, 2		//	do as second part and use show-drops 1 option - no go :-( complete-pratial doesn't work for drops either
//								);
				//	try the ugly
				//	it works, but the display isn't right either: the second drop isn't shown (immediately), undo/redo does
				var diamPos = Dagaz.Model.diametrical( design, move.actions[0][1][0]);
				var diamPce = Dagaz.Model.createPiece( pce.type, design.nextPlayer( pce.player));
				move.actions.push([ null, null, [{
							exec: function(obj) {
								if (!_.isUndefined( obj.reserve)) {
									obj.dropPiece( move, diamPos, diamPce);

									//	so use this ugly brute force method to clear up. 
									//	Finally it works, but I hate the trickery required
									setTimeout( function() { 
													var view = Dagaz.View.getView(); 
													view.reInit( view.controller.getBoard()); 
													view.invalidate();
														} , 100);		//	well, reInit and invalidate together seems to do the trick :-!
								}
							}
						}], 1]);
				
				//	next see if we can/must drop a second man
				var nextBrd = board.apply( move);
//	when using standard/no turnorder
				var outerCounts = getOuterCounts( design, nextBrd);
				
				if ((outerCounts[ 0] > 0) && (outerCounts[ board.player] % 2 == 0)) {	//	so current player can & must make it uneven
					move.goTo( board.player - 1);	//	continue
				}
				else {
					//	just go on
				}

//	when using turnorder like in Io
//				if (cntFreeOuterSpots( design, nextBrd) == 0) {
//					//	NO available spot for a second drop (setup-type move)
//					if (board.player == 2) {	//	White
//						move.goTo( 5);	//	Black normal
//					}
//				}
//				else {
//					//	available spot for a second drop (setup-type move)
//					if (board.player == 1) {	//	Black
//						move.goTo( 0);	//	Black free
//					}
//				}
				
			}
		}
	});
	CheckInvariants(board);
}


})();
