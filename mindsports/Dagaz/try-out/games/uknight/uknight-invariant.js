(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "uknight-invariant") {
     checkVersion(design, name, value);
  }
}


//	Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching the erase drop
	var mvStr = "";
	switch (move.mode) {
		case 2:				//	pass-type
			mvStr = "";
			break;
		case 4:				//	erase-type
			mvStr = "X" + Dagaz.Model.posToString( move.actions[0][1][0]);
			break;
		default:
			mvStr = moveToSaveString( move, board, 0);
			break;
	}
	return mvStr;
}


var allKnightDirections;
var getAllKnightDirections = function( design) {
	if (_.isUndefined( allKnightDirections)) {
		allKnightDirections = [ 
					design.getDirection( "n-nnw"),	design.getDirection( "n-nne"), 
				design.getDirection( "nw-nnw"),			design.getDirection( "ne-nne"),
			design.getDirection( "nw-ww"),					design.getDirection( "ne-ee"),
			design.getDirection( "sw-ww"),					design.getDirection( "se-ee"),
				design.getDirection( "sw-ssw"),			design.getDirection( "se-sse"),
					design.getDirection( "s-ssw"),	design.getDirection( "s-sse")
		];
	}
	return allKnightDirections;
}

var allOrthoDirections;
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( allOrthoDirections)) {
		allOrthoDirections = _.difference( design.allDirections(), getAllKnightDirections( design));
	}
	return allOrthoDirections;
}



//	returns the number of pieces (of (optional) player or board.player) that can be 'seen' a knight's move away from pos
var countFriendsInSight = function( design, board, pos, player) {
	if (_.isUndefined( board.friendsInSight)) board.friendsInSight = [];
	if (_.isUndefined( board.friendsInSight[ pos])) {
		if (_.isUndefined( player)) player = board.player;
		board.friendsInSight[ pos] = 0;
		_.each( getAllKnightDirections( design), function( dir) {
//			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = design.navigate( player, npos, dir)) {
			for (var npos = design.navigate( player, pos, dir) ; npos !== null ; npos = null) {	//	end after only one step
				var npce = board.getPiece( npos);
				if (npce !== null) {
					if (npce.player == player) board.friendsInSight[ pos]++;
					break;
				}
			}
		});
	}
	return board.friendsInSight[ pos];
}

//	returns true if all cells at a knight's move distance are occupied by the opponent
var isOnlyEnemiesInSight = function( design, board, pos) {
	if (_.isUndefined( board.onlyEnemiesInSight)) board.onlyEnemiesInSight = [];
	if (_.isUndefined( board.onlyEnemiesInSight[ pos])) {
		_.each( getAllKnightDirections( design), function( dir) {
//			for (var npos = design.navigate( board.player, pos, dir) ; npos !== null ; npos = design.navigate( board.player, npos, dir)) {
			for (var npos = design.navigate( board.player, pos, dir) ; npos !== null ; npos = null) {	//	end after only one step
				var npce = board.getPiece( npos);
				if (npce !== null && npce.player != board.player) {
					if (_.isUndefined( board.onlyEnemiesInSight[ pos])) 
						board.onlyEnemiesInSight[ pos] = true;
					else 
						board.onlyEnemiesInSight[ pos] &= true;
				}
				else {
					board.onlyEnemiesInSight[ pos] = false;
				}
			}
		});
		if (_.isUndefined( board.onlyEnemiesInSight[ pos])) board.onlyEnemiesInSight[ pos] = false;		//	defensive
	}
	
	return board.onlyEnemiesInSight[ pos];
}

//	returns true if board holds the required axes to switch to phase 2
//		if drop_axe is true (an axe is about to be dropped), take that into account
var requiredAxes;		//	depends on board size
var hasRequiredAxes = function( design, board, drop_axe) {
	if (_.isUndefined( requiredAxes)) {
		requiredAxes = (Dagaz.Model.getAllBoardPositions( design).length / 15) | 0;
	}
	if (_.isUndefined( board.totalAxes)) {
		var stone_axe = design.getPieceType("Stone-n-Axe");
		board.totalAxes = 0;
		_.each( _.keys( board.pieces), function( pos) {
			if (board.pieces[ pos].type == stone_axe) board.totalAxes++;
		});
	}
	return board.totalAxes + (drop_axe ? 1 : 0) >= requiredAxes;
}

//	returns the phase we're in
var getPhase = function( design, board) {
	return board.turn < design.repeat ? 1 : 2;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.mode == 4) {		//	played move is of erase-type = drop on friendly stone
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display will be off (eraser still shows), so use this ugly brute force method to clear up.)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();
	
	var stone = design.getPieceType("Stone");
	var stone_axe = design.getPieceType("Stone-n-Axe");

	_.each( board.moves, function( move) {
		
		var drop_axe = false;
		
		switch (move.mode) {
				
			case 0:		//	phase-1-type (drops)
				if (move.isDropMove()) {		//	defensive
					var friendsInSight = countFriendsInSight( design, board, move.actions[0][1][0]);
					//	stone drop: only if a friendly piece is a knight's move away
					//	stone-n-axe drop: at least 3 friendly pieces a knight's move away
					if (friendsInSight > 2) {
						if (move.actions[0][2][0].type == stone) {
							move.failed = true;
						}
						else {
							drop_axe = true;
						}
					}
					else if (friendsInSight > 0) {
						if (move.actions[0][2][0].type != stone) {
							move.failed = true;
						}
					}
					else {
						move.failed = true;
					}
				}
				break;
				
			case 1:		//	phase-2-type (knight's move)
				if (!move.isDropMove()) {		//	defensive
					if (move.actions[0][2][0].type == stone) {
						var friendsInSight = countFriendsInSight( design, board.apply( move), move.actions[0][1][0], board.player);
						//	stone move: get an axe if at least 3 friendly pieces a knight's move away
						if (friendsInSight > 2) {
							move.actions[0][2][0] = move.actions[0][2][0].promote( stone_axe);
						}
					}
				}
				break;
		
			case 2:		//	pass-type - move in-place
				break;
				
			case 3:		//	phase-all-type (axe throw)
				if (!move.isDropMove()) {		//	defensive
					if (getPhase( design, board) == 1) {		//	still in phase 1: capturing an axe is not allowed
						if (move.actions[0][2][0].type == stone_axe) {
							//	then the target must be a stone_axe too (handled in zrf)
							move.failed = true;
							break;
						}
					}
					//	leave a Stone behind
					move.dropPiece( move.actions[0][0][0], Dagaz.Model.createPiece( stone, board.player));
				}
				break;
		
			case 4:		//	erase-type
				//	verify all cells at a knight's move distance are occupied by the opponent
				var target = move.actions[0][1][0];
				if (!isOnlyEnemiesInSight( design, board, target)) {
					move.failed = true;
					break;
				}
				move.capturePiece( target);		//	the dropped Eraser
				move.goTo( board.turn);	//	same player / ply continues
				break;
		}
		
		if (!move.failed) {
			if (getPhase( design, board) == 1) {		//	still in phase 1 ; phase 2 doesn't need attention
				if (move.mode != 4) {					//	otherwise erase-type: goTo() already applied
					if (hasRequiredAxes( design, board, drop_axe)) {
						if (board.player == 1) move.goTo( 3);		//	Red, phase 2
						//	else regularly continue to 					White, phase 2
					}
					else {
						if (board.player == 2) move.goTo( 0);		//	White, phase 1
						//	else regularly continue to 					Red, phase 1
					}
				}
			}
		} 
		
	});

	CheckInvariants( board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var phase = getPhase( app.design, app.board);
	if (document.getElementById( "PhaseCountID") != null) {
		PhaseCountID.innerHTML = phase;
	}
	if (document.getElementById( "axesWrapID") != null) {
		if (phase == 1) {
			axesWrapID.style.visibility = 'visible';
//			axeReqdID.innerHTML = requiredAxes;
			axeCountID.innerHTML = app.board.totalAxes;
		}
		else {
			axesWrapID.style.visibility = 'hidden';
		}
	}
	
}


//	(local) getGroups( design, board)
//	returns the list[by player] of the lists[by group idx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {		//	calculate only once for each board
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( getAllOrthoDirections( design), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push(group);
		});
		
		board.allGroups = groups;
	}
	return board.allGroups;
}
Dagaz.Model.getGroups = getGroups;


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var allGroups = getGroups( design, board);
	var winner = _.find( _.keys( allGroups), function( plr) {
					return allGroups[ plr].length == 1;
				});
	if (!_.isUndefined( winner)) {
		return winner == player ? 1 : -1;
	}
	
	return checkGoals( design, board, player);
}

})();
