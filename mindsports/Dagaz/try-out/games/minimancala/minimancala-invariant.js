(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "minimancala-invariant") {
      checkVersion(design, name, value);
  }
}

/*
//	determine full south and north zones, and complete board zone (index 0)
var fullZone = [];

//	return the full zone of given player, or the full board zone without one
var getFullZone = function( plr) {
	var design = Dagaz.Model.getDesign();
	
	if (_.isUndefined( plr) || plr < 0) plr = 0;
	
	if (_.isUndefined( fullZone[ 0])) {
		fullZone[ 0] = [];
	
		_.each( design.allPlayers(), function( pl) {
			if (_.isUndefined( fullZone[ pl])) {
				fullZone[ pl] = Array.from( design.zonePositions( design.getZone( "pit-a-zone"), pl)).concat( 
								Array.from( design.zonePositions( design.getZone( "pit-b-zone"), pl))
								);
			}
			fullZone[ 0] = fullZone[ 0].concat( fullZone[ pl]);
		});
	}
	
	return fullZone[ plr];
}

//	returns the position where the player's piece of given type can be found
//	or null if not found
Dagaz.Model.findPiece = function(design, board, player, type) {
  var pcePos = null;
  if (_.some( board.pieces, function (pce, pos) {
			if (!_.isUndefined( pce) && (pce !== null) && (pce.type == type) && (pce.player == player)) {
				pcePos = pos;
				return true;
			}
  	})) {
		return pcePos;
  	}
  
	return null;
}
*/

//	returns the bead positions in given bowl(Pos)
var beadPoss = function( design, board, player, bowlPos) {
	var bdPos = [];
	var	bowlNxt = design.getDirection("bowl-nxt");
	var bdPce;
					//	goes to the top layer
	for (var bp = design.navigate( player, bowlPos, bowlNxt) 
		; bp !== null 
		; bp = design.navigate( player, bp, bowlNxt)) {
		bdPce = board.getPiece( bp);
		if (bdPce !== null && bdPce.type < 1) {
			bdPos.push( bp);
		}
	}
	return bdPos;
}

//	returns the bead count in given bowl(Pos)
var beadCount = function( design, board, player, bowlPos) {
	return beadPoss( design, board, player, bowlPos).length;
}
//	make global
Dagaz.Model.beadCount = beadCount;

/*
//	returns the total number of beads (stones) owned by given player.
var getPitsBeadCount = function( design, board, player) {
	var bc = 0;
	_.each( board.pieces, function( pce, pos) {
		if (!_.isUndefined( pce) && pce !== null && pce.type < 1) {
			bc++;
		}
	});
	return bc;
}

//	returns the sum of all the count-values in given list
var sum = function( list) {
	return _.reduce( list, function( memo, val){ return memo + val; }, 0);
}


var opponent = function( player) {
	return 3 - player;	//	only 2 players
}
*/

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	
//	var pitStartType = design.getPieceType("PitStart");
//	var pitStartPos = Dagaz.Model.findPiece( design, board, board.player, pitStartType);
	var	down = design.getDirection("down");
	var	nextPit = design.getDirection("next-pit");
	var	prevPit = design.getDirection("prev-pit");
	var	bowlNxt = design.getDirection("bowl-nxt");
	
	_.each(board.moves, function(move) {
		if (move.mode == 0) {		//	sow-type
			_.some( move.actions, function( action) {
				if (action[0] !== null && action[1] !== null) {		//	proper move action
					var fromBowl = design.navigate( board.player, action[0][0], down);
					var toBowl = design.navigate( board.player, action[1][0], down);
						
					if (_.isUndefined( move.failed)) {
							//	we can clear out the bowl completely in the same move
							var goneRound = 0;
							var autoPart = 2;	//	part for auto-complete
							var remBeadPoss = _.without( beadPoss( design, board, board.player, fromBowl), action[0][0]);
							_.each( remBeadPoss, function( fromPos) {
								toBowl = design.navigate( board.player, toBowl, nextPit);	//	next pit
								if (toBowl == fromBowl) {
									goneRound++;
									toBowl = design.navigate( board.player, toBowl, nextPit);	//	skip start bowl
								}
								//	find free position in toBowl
								var toPos = design.navigate( board.player, toBowl, bowlNxt);	//	up
								while (board.getPiece( toPos) !== null) toPos = design.navigate( board.player, toPos, bowlNxt);
								//	one more for each round
								for (var i = goneRound ; i > 0 ; i--) toPos = design.navigate( board.player, toPos, bowlNxt);
								move.movePiece( fromPos, toPos, null, autoPart++);	//	next part for auto-complete
							});
					}
					
					return true;	//	only one proper move action expected (or at least must be first)
				}
				return false;
			});
		}
	});

	CheckInvariants(board);
}

})();
