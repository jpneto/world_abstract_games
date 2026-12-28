(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "rondo-goal") {
     checkVersion(design, name, value);
  }
}


var allMoveDirections;

var getAllMoveDirections = function( design) {
	if (_.isUndefined( allMoveDirections)) {
		allMoveDirections = [ design.getDirection( "cw"), design.getDirection( "ow"), design.getDirection( "cwow")];
	}
	return allMoveDirections;
}

var edgeCircles;
//	(returns) the positions of both start and end circles for each player
var getEdgeCircles = function( design) {
	if (_.isUndefined( edgeCircles)) {
		edgeCircles = [];
		_.each( design.allPlayers(), function( plr) { 
			edgeCircles[ plr] = [ Array.from( design.zonePositions( design.getZone( "start-zone"), plr)) 
								, Array.from( design.zonePositions( design.getZone( "end-zone"), plr))
								]; 
		});
	}
	return edgeCircles;
}

var getStartCircle = function( design, plr) {
	return getEdgeCircles( design)[ plr][ 0];
}

var getEndCircle = function( design, plr) {
	return getEdgeCircles( design)[ plr][ 1];
}

//	getSpokes( design, board)
//	returns the list[ by player] of the lists[ by grpIdx] of spoke positions on the board
//	a spoke always originates in the start-zone of the respective player and connects man following move directions
var getSpokes = function( design, board) {
	var done = []; var spokes = [];
	_.each( design.allPlayers(), function( plr) { 
		spokes[ plr] = []; 
		_.each( getStartCircle( design, plr), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null || piece.player != plr) return;
			if (_.indexOf( done, pos) >= 0) return;
			var spoke = [ pos];
			for (var i = 0; i < spoke.length; i++) {
				_.each( getAllMoveDirections( design), function( dir) {
					var p = design.navigate( piece.player, spoke[i], dir);
					if ((p === null) || (_.indexOf( spoke, p) >= 0)) return;
					var x = board.getPiece( p);
					if ((x === null) || (x.player != piece.player)) return;
					spoke.push( p); done.push( p);
				});
			}
			spokes[ plr].push( spoke);
		});
		
	});
	return spokes;
}

//	isBridge( design, board, spoke, plr)
//		spoke:	list of spoke positions on the board of given player
//	returns true if given spoke connects inner and outer circle, i.e. if spoke reaches the end circle
var isBridge = function( design, board, spoke, plr) {
	return  _.intersection( spoke, getEndCircle( design, plr)).length > 0;
}

//	isWin( design, board, spoke, plr)
//		spokes:	list[ by grpIdx] of spoke positions on the board of given player
//	returns true if one of the given spokes connects inner and outer circle
var isWin = function( design, board, spokes, plr) {
	return _.some( spokes, function( spoke) {
  			return isBridge( design, board, spoke, plr);
  		});
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	var spokes = getSpokes( design, board);
	var winner = _.find( _.keys( spokes), function( plr) {
					return isWin( design, board, spokes[ plr], plr);
				});
	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}
	
	return checkGoals( design, board, player);		//	handles blocking
}

})();
