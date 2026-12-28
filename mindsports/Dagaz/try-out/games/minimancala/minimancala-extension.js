(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "minimancala-extension") {
      checkVersion(design, name, value);
  }
}

var flipBoard = Dagaz.View.flipBoard;

Dagaz.View.flipBoard = function() {
	flipBoard();
	
	if (Dagaz.View.boardIsFlipped !== null) {
		Dagaz.View.getViewExt().setPiece4ToMove( Dagaz.View.boardIsFlipped ? "FlipIndicator" : "Indicator");
		Dagaz.Controller.updateMSGameInfo();
	}
}

/*	extend moveToSaveString()
*/

var bowlZoneNames = [ "pit-a-zone", "pit-b-zone"];
var bowlZones;
var bowlNames = [	[]
				,	[ "A", "B"]
				,	[ "a", "b"]
				];

//	returns the name of the bowl that pos belongs to
var findBowl = function( design, pos) {
	if (_.isUndefined( bowlZones)) {
		bowlZones = _.map( bowlZoneNames, function( zoneName) { return design.getZone( zoneName); });
	}
	var bowl = null;
	_.find( design.allPlayers(), function( plr) {
		return _.some( bowlZones, function( zone, idx) {
			if (design.inZone( zone, plr, pos)) {
				bowl = bowlNames[ plr][ idx];
				return true;
			}
			return false;
		});
	});
	
	return bowl;
}

var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function(move, board) {
	//	very different from the usual way: return just the pit and the piece-type of the bead that's moving
	var r = "";
	var design = Dagaz.Model.getDesign();
	var action = move.actions[0];

	if (action[0] === null) return "?";	//	shouldn't occur
	var bowl = findBowl( design, action[0][0]);
	var bead = board.getPiece( action[0][0]);
	if (bowl === null || bead === null) return "?";	//	shouldn't occur
	r += bowl + bead.type;
	return r;
}


//	override from zobrist.js
//	ignore piece.player - all pieces are shared!
Dagaz.Model.getPiecePlayer = function( piece) {
	return 0;
}

/*	now all in ko-mod (and minimancala.js)

Dagaz.Model.allow3foldKo = true;	//	3-fold Ko is allowed, but results in draw - see checkGoals()

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (board.parent && !_.isUndefined( board.parent.ko)) {
		if (board.move && board.move.actions.length > 0 && board.move.actions[0][1] !== null) {
			if (_.indexOf( board.parent.ko, board.move.actions[0][1][0]) >= 0) {
				//	3-fold was detected and played
				return 0;
			}
		}
	}
	return checkGoals(design, board, player);
}
*/

//	--- AI ---

var playRandom = false;

Dagaz.Controller.toggleAI = function() {
	playRandom = !playRandom;
    if (playRandom) {
        aiType.innerHTML = "play Perfect";
    } else {
        aiType.innerHTML = "play Random";
    }
}

	//	----- the database of all game positions ----- copied from Java
	
	var LOST  = -2;
	var LOSE  = -1;
	var DRAW  =  0;
	var WIN   =  1;
	var WON   =  2;	//	which means, the game is won by the current player on the correct next move

	//	PositionResult holds the optimal outcome for a certain position,
	//	and the positionCodes as viewed by the opponent after seeding the
	//	left and right pit resp.
	//	returns an object { outcome: , afterLeft: , afterRight: }
	var PositionResult = function( outcome, afterLeft, afterRight)
	{
		return { outcome: outcome, after: [ afterLeft, afterRight]};
	}

	var moveTable = [];		//	keys are the possible position(code)s as viewed from the current player (= me)
							//		resp. #beads in my left pit, my right pit, oppon's left pit, oppon's right pit
		
		moveTable[ "0008"] = PositionResult( LOST,  null,   null);
		moveTable[ "0107"] = PositionResult( LOSE,  null,  "1700");
		moveTable[ "0206"] = PositionResult( LOSE,  null,  "1700");
		moveTable[ "0305"] = PositionResult( DRAW,  null,  "1610");
		moveTable[ "0404"] = PositionResult( LOSE,  null,  "2510");
		moveTable[ "0503"] = PositionResult( LOSE,  null,  "2510");
		moveTable[ "0701"] = PositionResult( LOSE,  null,  "3320");
		moveTable[ "1007"] = PositionResult( WIN,  "0701",  null);
		moveTable[ "2006"] = PositionResult( LOSE, "1601",  null);
		moveTable[ "2060"] = PositionResult( LOSE, "7001",  null);
		moveTable[ "3005"] = PositionResult( LOSE, "1601",  null);
		moveTable[ "3050"] = PositionResult( LOSE, "6101",  null);
		moveTable[ "4004"] = PositionResult( LOSE, "1502",  null);
		moveTable[ "4040"] = PositionResult( LOSE, "5102",  null);
		moveTable[ "5003"] = PositionResult( WIN,  "2402",  null);
		moveTable[ "5030"] = PositionResult( LOSE, "5102",  null);
		moveTable[ "6002"] = PositionResult( WIN,  "2402",  null);
		moveTable[ "7001"] = PositionResult( WIN,  "2303",  null);
		moveTable[ "7010"] = PositionResult( DRAW, "3203",  null);
		moveTable[ "1160"] = PositionResult( DRAW, "6002", "7010");
		moveTable[ "1205"] = PositionResult( WIN,  "0503", "1610");
		moveTable[ "1250"] = PositionResult( LOSE, "5003", "6110");
		moveTable[ "1304"] = PositionResult( WIN,  "0404", "1520");
		moveTable[ "1340"] = PositionResult( WIN,  "4004", "5120");
		moveTable[ "1403"] = PositionResult( DRAW, "0305", "2420");
		moveTable[ "1430"] = PositionResult( WIN,  "3005", "5120");
		moveTable[ "1502"] = PositionResult( WIN,  "0206", "2420");
		moveTable[ "1520"] = PositionResult( WIN,  "2006", "4220");
		moveTable[ "1601"] = PositionResult( WIN,  "0107", "2330");
		moveTable[ "1610"] = PositionResult( DRAW, "1007", "3230");
		moveTable[ "1700"] = PositionResult( WON,  "0008", "3230");
		moveTable[ "2222"] = PositionResult( DRAW, "3203", "3320");
		moveTable[ "2303"] = PositionResult( LOSE, "1304", "1430");
		moveTable[ "2330"] = PositionResult( WIN,  "4004", "4130");
		moveTable[ "2402"] = PositionResult( LOSE, "1205", "2330");
		moveTable[ "2420"] = PositionResult( WIN,  "3005", "4130");
		moveTable[ "2510"] = PositionResult( WIN,  "2006", "3230");
		moveTable[ "3104"] = PositionResult( LOSE, "1502", "1430");
		moveTable[ "3140"] = PositionResult( WIN,  "5102", "5030");
		moveTable[ "3203"] = PositionResult( DRAW, "1403", "1430");
		moveTable[ "3230"] = PositionResult( DRAW, "4103", "4130");
		moveTable[ "3320"] = PositionResult( WIN,  "3104", "3140");
		moveTable[ "4103"] = PositionResult( DRAW, "1403", "1340");
		moveTable[ "4130"] = PositionResult( WIN,  "4103", "4040");
		moveTable[ "4220"] = PositionResult( WIN,  "3104", "3140");
		moveTable[ "5102"] = PositionResult( WIN,  "2303", "1250");
		moveTable[ "5120"] = PositionResult( WIN,  "4103", "3050");
		moveTable[ "6101"] = PositionResult( WIN,  "2303", "1160");
		moveTable[ "6110"] = PositionResult( WIN,  "3203", "2060");

//	returns the position key/code, starting from given fromBowl
var getKey = function( design, board, fromBowl) {
	var positionKey = "";
	var nxtPit = design.getDirection( "next-pit");
	for (var i = 0, nextBowl = fromBowl ; i < 4 ; i++, nextBowl = design.navigate( board.player, nextBowl, nxtPit)) {
		positionKey += Dagaz.Model.beadCount( design, board, board.player, nextBowl);
	}
	return positionKey;
}

Dagaz.AI.heuristic = function(ai, design, board, move) {
	if (playRandom) return 0;
	
	var down = design.getDirection( "down");
	var nxtPit = design.getDirection( "next-pit");
	var fromp = move.actions[0][0][0];

/*	this can be done differently in Dagaz
	var prvPit = design.getDirection( "prev-pit");
	var myBowls = [];
	var leftOrRight;
	if (design.inZone( design.getZone( "pit-a-zone"), board.player, fromp)) {
		leftOrRight = 0;
		myBowls[ 0] = design.navigate( board.player, fromp, down);
		myBowls[ 1] = design.navigate( board.player, myBowls[ 0], nxtPit);
	}
	else {
		leftOrRight = 1;
		myBowls[ 1] = design.navigate( board.player, fromp, down);
		myBowls[ 0] = design.navigate( board.player, myBowls[ 1], prvPit);
	}
//	var positionKey = "";
//	for (var i = 0, nextBowl = myBowls[ 0] ; i < 4 ; i++, nextBowl = design.navigate( board.player, nextBowl, nxtPit)) {
//		positionKey += Dagaz.Model.beadCount( design, board, board.player, nextBowl);
//	}
	var positionKey = getKey( design, board, myBowls[ 0]);

	var afterKey = moveTable[ positionKey].after[ leftOrRight];
	if (afterKey === null) return 0;	//	defensive
*/	
	var oppon = design.nextPlayer( board.player);
	var bowlNxt = design.getDirection( "bowl-nxt");
	var nxtBrd = board.apply( move);
	var opponLeft = design.navigate( oppon, design.navigate( oppon, fromp, down), nxtPit);
	if (!design.inZone( design.getZone( "pit-a-zone"), oppon, design.navigate( oppon, opponLeft, bowlNxt))) {
		opponLeft = design.navigate( oppon, opponLeft, nxtPit);
	}
	var afterKey = getKey( design, nxtBrd, opponLeft);
		
	return -moveTable[ afterKey].outcome;		//	negate opponent's outcome
}


})();
