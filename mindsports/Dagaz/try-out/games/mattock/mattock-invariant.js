(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "mattock-invariant") {
      checkVersion(design, name, value);
  }
}

var MAX_TOUCHING = 3;


var allHexDirections;

var getAllHexDirections = function( design) {
	if (_.isUndefined( allHexDirections)) {
		allHexDirections = _.without( design.allDirections(), design.getDirection( "next"));
	}
	return allHexDirections;
}
//	make available globally
Dagaz.Model.getAllHexDirections = getAllHexDirections;


//	returns the number of pieces around pos
var touchingCnt = function( design, board, pos) {
	var cnt = 0;
	_.each( getAllHexDirections( design), function( dir) {
		var nbpos = design.navigate( board.player, pos, dir);
		if (nbpos === null) return;
		var nbpce = board.getPiece( nbpos);
		if (nbpce !== null) cnt++;
	});

	return cnt;
}


//	returns a list[ by player] of lists of Stone-positions that connect to given pos
var getConnectedStones = function( design, board, pos) {
	var connectedStones = [];
	_.each( design.allPlayers(), function(plr) { connectedStones[plr] = []; });

	//	given position is never connected to itself
	var group = [ pos];
	for (var i = 0; i < group.length; i++) {
		_.each( getAllHexDirections( design), function( dir) {
			var p = design.navigate( board.player, group[i], dir);
			if ((p === null) || (_.indexOf( group, p) >= 0)) return;
			var x = board.getPiece( p);
			if (x === null) return;
			if (x.type == 0) {	//	Stone
				if (_.indexOf( connectedStones[ x.player], p) < 0) connectedStones[ x.player].push( p);
				return;		//	any Stone will block the path
			}
			group.push( p);
		});
	}

	return connectedStones;
}


//	returns a lists of Tile-positions that connect to given pos, for given player
//	if optional player is absent, board.player is taken
var getConnectedTiles = function( design, board, pos, player) {
	if (_.isUndefined( player)) player = board.player;
	var connectedTiles = [];

	//	given position is always connected to itself (move in-place)
	if (board.getPiece( pos) !== null) connectedTiles.push( pos);
	var group = [ pos];
	for (var i = 0; i < group.length; i++) {
		_.each( getAllHexDirections( design), function( dir) {
			var p = design.navigate( board.player, group[i], dir);
			if ((p === null) || (_.indexOf( group, p) >= 0)) return;
			var x = board.getPiece( p);
			if (x === null) return;
			if (x.type == 0) {	//	Stone
				if (x.player == player) {		//	friendly Stone will not block the path
					group.push( p);
				}
				return;							//	but no Stone will be a connected tile
			}
			connectedTiles.push( p);
			group.push( p);
		});
	}

	return connectedTiles;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {
	var design = Dagaz.Model.design;
	var stone = design.getPieceType("Stone");

	_.each( board.moves, function( move) {
	    if (!move.failed) {
			var target = move.actions[0][1][0];		
			switch (move.mode) {
				case 0:			//	place...-types
				case 1:
					//	limit number of touching neighbors
					if (touchingCnt( design, board, target) > MAX_TOUCHING) {
						move.failed = true;
						return;
					}
					//	also check occupied neighbors of target
					if (_.some( getAllHexDirections( design), function( dir) {
									var nbpos = design.navigate( board.player, target, dir);
									if (nbpos === null) return false;
									var nbpce = board.getPiece( nbpos);
									if (nbpce === null) return false;
									return touchingCnt( design, board, nbpos) >= MAX_TOUCHING;		//	target, now empty, becomes another touching tile
								})
						) {
						move.failed = true;
						return;
					}
				
					//	the new tile must be connected to one of my stones
					if (getConnectedStones( design, board, target)[ board.player].length == 0) {
						move.failed = true;
						return;
					}
					break;
				
				case 2:			//	movement-type
					var source = move.actions[0][0][0];		
					//	the target must be connected to the moving Stone
					if (!_.contains( getConnectedTiles( design, board, source), target)) {
						move.failed = true;
						return;
					}
				
					//	finally, see if there's any capture(s) to be made _after_ your move
					//	i.e. remove an isolated enemy stone that's connected to 2 or more of my Stones
					var brd = board.apply( move);
					_.each( _.keys( brd.pieces), function( pos) {
						var pce = brd.pieces[ pos];
						if (pce.type != stone || pce.player == board.player) return;
						//	it's an enemy Stone
						pos = +pos;		//	make numeric
						var connectedStones = getConnectedStones( design, brd, pos);
						if (connectedStones[ pce.player].length == 0 && connectedStones[ board.player].length >= 2) {
	//						move.capturePiece( pos);		//	so it gets recycled - but that doesn't work!?! so...
							move.actions.push([ null, null, [{
										  exec: function(obj) {
											  if (!_.isUndefined( obj.reserve)) Dagaz.Model.incReserve( obj, pce);
										  }
									  }], 1]);
							var tile = Dagaz.Model.createPiece( 1, board.player);
							move.dropPiece( pos, tile);		//	replace with a Tile
						}
					});
					break;
				
				case 3:			//	setup-type - luckily the other type numbers remain unchanged from regular game
					if (board.player == 2 && getInHands( design, board)[1] > 0) {		//	more to setup
						move.goTo( 0);
					}
					break;
			}
		}
	});
	CheckInvariants( board);
}


var getReserve = function( board, piece, player) {
	if (!player) player = board.player;	//	take default one
	if (!_.isUndefined( board.reserve[ piece])) {
		if (!_.isUndefined( board.reserve[ piece][ player])) {
			return board.reserve[ piece][ player];
		}
	}
	return null;
}


//	returns the list[by player] of the inhand for each
var getInHands = function( design, board) {
	var inhands = [ 0];	//	dummy value for player 0
	var stone = design.getPieceType("Stone");
	
	_.each( design.allPlayers(), function( plr) {
		inhands[ plr] = getReserve( board, stone, plr);
	});
	
	return inhands;
}
//	make global
Dagaz.Model.getInHands = getInHands;


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var design = app.design;
	var board = app.board;
	var redPlr = Dagaz.find( design.playerNames, "Red");
	var bluePlr = Dagaz.find( design.playerNames, "Blue");
//	var boardVar = Dagaz.Model.getBoardVariantFolder('base\\d+');		//	base5 stones are too wide, so ...
	
	if (document.getElementById( "InHandsWrap") != null) {
		var inhands = getInHands( design, board);

		if (document.getElementById( "RedInHand") != null) {
			if (inhands[ redPlr] > 0) {
				RedInHand.innerHTML = inhands[ redPlr];					//	... take default/base7 stones for all sizes
				RedInHand.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/mattock/images/rstone.png)";
			}
			else {
				RedInHand.innerHTML = "";
				RedInHand.style.backgroundImage = "none";
			}
		}
		if (document.getElementById( "BlueInHand") != null) {
			if (inhands[ bluePlr] > 0) {
				BlueInHand.innerHTML = inhands[ bluePlr];
				BlueInHand.style.backgroundImage = "url(" + Dagaz.scriptRoot + "games/mattock/images/bstone.png)";
			}
			else {
				BlueInHand.innerHTML = "";
				BlueInHand.style.backgroundImage = "none";
			}
		}
		InHandsWrap.style.visibility = (inhands[ 1] > 0 || inhands[ 2] > 0) ? "visible" : "hidden";
	}
	
	var toMoveText = "to move";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 0:			//	placestone-type
			case 1:			//	placetile-type
				toMoveText = "to place";
				break;
			case 2:			//	movement-type
				toMoveText = "to move";
				break;
			case 3:			//	setup-type
				toMoveText = "to setup";
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}

})();
