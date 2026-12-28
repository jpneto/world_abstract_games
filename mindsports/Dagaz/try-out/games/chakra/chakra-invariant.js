(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "chakra-invariant") {
      checkVersion(design, name, value);
  }
}


var findBot = Dagaz.AI.findBot;

Dagaz.AI.findBot = function(type, params, parent) {
  Dagaz.AI.KING_TYPES = [ Dagaz.Model.getDesign().getPieceType("King")];		//	uct-ai-v5
  return findBot(type, params, parent);
}


//	returns the positions of the chakra's of the given player
var findTransmitters = function( design, board, player) {
	var transBots = [];
	if (_.isUndefined( player)) player = board.player;
	var chakraTypes = Dagaz.Model.getFamilyTypes( design, design.getPieceType( "Chakra-Sqr"));
	
	_.each( _.keys( board.pieces), function( pos) {
		var pce = board.pieces[ pos];
		if (_.indexOf( chakraTypes, pce.type) >= 0 && pce.player == player) {
			transBots.push( +pos);
		}
	});
	return transBots;
}

//	returns the positions above the chakra's of the given player
//	if player not specified, takes the board.player
var findTransmitterTops = function( design, board, player) {
//	var transTops = [];
//	if (_.isUndefined( player)) player = board.player;
//	var chakraTypes = Dagaz.Model.getFamilyTypes( design, design.getPieceType( "Chakra-Sqr"));
//	
//	_.each( _.keys( board.pieces), function( pos) {
//		var pce = board.pieces[ pos];
//		if (_.indexOf( chakraTypes, pce.type) >= 0 && pce.player == player) {
//			transTops.push( design.navigate( player, +pos, design.getDirection( "up")));
//		}
//	});
//	return transTops;
	return _.map( findTransmitters( design, board, player), function( pos) { return design.navigate( player, pos, design.getDirection( "up")); });
}


//	findPiece(design, board, player, type)
//	returns the (first) position where a piece of given type and player is found; or null if no such piece exists
var findPiece = function( design, board, player, type) {
	var pos = _.find( _.keys( board.pieces), function( pos) {
					var piece = board.pieces[ pos];
					return piece.type == type && piece.player == player;
				});
	return _.isUndefined( pos) ? null : +pos;
}

//	returns true if the King of given player is attacked
var isKingAttacked = function( design, board, player) {
	//	simply try if the King can be captured on the next move
	//	it's not the fastest way, but it prevents having to mimic the movement rules (esp. with regard to the chakra's and the courtesan)
	board = board.copy();		//	make sure the original board is untouched _and_ new move generation is guaranteed
	board.player = design.nextPlayer( player);	//	generate moves for opponent
	board.noRestrictionCheck = true;	//	define flag to prevent infinite loop, and allow pawn to move to last rank without promotion
	board.generate( design);		//	this will call CheckInvariants() again! So danger of infinite loop!
	delete board.noRestrictionCheck;
	//	see if any of these generated moves has captured the King
	var king = design.getPieceType("King");
	var kingPos = findPiece( design, board, player, king);
	if (kingPos === null) return false;
	return _.some( board.moves, function( move) {
				if (move.failed) return false;
//				return findPiece( design, board.apply( move), player, king) === null;		//	works, but a bit costly
				return _.some( move.actions, function( action) {		//	simply check if some action's target equals kingPos
							return action[1] !== null && action[1][0] == kingPos;
						});
			});
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	
	_.each(board.moves, function(move) {
		if (!move.failed) {
			//	activate transmitter
			_.some( move.actions, function( action) {
				if (action[0] !== null && action[1] !== null) {		//	proper move action - defensive
					var to = action[1][0];
					var toPce = board.getPiece( to);
					if (toPce === null) {		//	otherwise a transmitter won't work anyway
						var transTops = findTransmitterTops( design, board);
						var chakraTopIdx = _.indexOf( transTops, to);
						if (chakraTopIdx >= 0 && transTops.length > 1) {	//	moving piece lands on top of his own, vacant, complete transmitter
							transTop = transTops[ (chakraTopIdx + 1) % transTops.length];	//	other chakra top
							var transPce = board.getPiece( transTop);
							if (transPce === null || transPce.player != board.player) {
								//	transmit!
								action[1] = [ transTop];
							}
						}
					}
					return true;	//	only one proper move action expected (or at least must be first)
				}
				else if (action[0] !== null && action[1] === null) {		//	capture, which must be a King capturing an opponent's chakra
					if (design.navigate( board.player, action[0][0], design.getDirection( "down")) === null) {	//	make sure it's in the bottom/chakra layer
						//	capture the other too
						_.each( _.without( findTransmitters( design, board, design.nextPlayer( board.player)), action[0][0]), function( chPos) {
							move.capturePiece( chPos);
						});
					}
				}
				return false;
			});
			//	don't leave or put the King in check
			if (_.isUndefined( board.noRestrictionCheck)) {	//	flag to prevent infinite loop
				var newBrd = board.apply( move);			
				if (isKingAttacked( design, newBrd, board.player)) {	//	is current player's King attacked after playing the move
					move.failed = true;
				}
			}
		}
	});

	CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var king = design.getPieceType("King");
//	if (board.player != player) {		//	checking for opponent (otherwise the code won't work) - not anymore
		board.generate(design);
		if (board.moves.length == 0) {	//	no legal moves for board.player 
			if (isKingAttacked( design, board, board.player)) {		//	is board.player's King attacked?
				return board.player == player ? -1 : 1;				//	this is the proper logic
			} else {
				return 0;											//	stalemate: draw
			}
		}
//	}
	return checkGoals(design, board, player);
}

})();
