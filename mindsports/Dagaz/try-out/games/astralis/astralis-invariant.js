(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "astralis-invariant") {
     checkVersion(design, name, value);
  }
}


//	returns true if given move is a pass
Dagaz.Model.isPass = function( move, board) {
	if (_.isUndefined( move)) return false;
	return move.isPass() || (move.mode == 2 && !move.isDropMove());		//	very specific pass on expand
										//	it appears the trickery exec: actions don't interfere with isDropMove() 
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;
 
Dagaz.Model.moveToSaveString = function( move, board) {	//	catch all passes to be saved as ""
       return Dagaz.Model.isPass( move, board) ? "" : moveToSaveString( move, board, 0);		//	limit to first action (note that move-in-place pass will be saved as such)
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	if (board.move && board.move.mode == 2 && board.move.actions.length > 1) {		//	played move is of expand-type + drop of bonus stone(s)
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off when a bonus stone is created in the trickery way below, so use this ugly brute force method to clear up.)
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();

	_.each( board.moves, function( move) {
		var target = move.actions[0][1][0];
		
		switch( move.mode) {
			case 2:		//	expand-type
				if (move.isDropMove()) {		//	otherwise it's a pass (ship moving in-place)
					//	a planet can't be adjacent to another planet
					var planet = design.getPieceType("Planet");
					if (_.some( design.allDirections(), function( dir) {
							var adjpce = board.getPiece( design.navigate( board.player, target, dir));
							if (adjpce !== null) {
								return adjpce.type == planet;
							}
							return false;
						})) {
						move.failed = true;
						break;
					}
				
					var brd = board.apply( move);
					var explrd = getExplored( design, brd);
					var srndd = getSurrounded( design, brd);
					//	gain bonus planets (on unexplored hex surrounded by my controlled hexes) ?
	//				var myUnexpSrd = _.difference( srndd[ board.player], _.flatten( explrd));
					var myUnexpSrd = _.difference( srndd[ board.player], explrd[ board.player]);	//	will do
					_.each( myUnexpSrd, function( pos) {
						var newPce = Dagaz.Model.createPiece( planet, board.player);
						if (brd.getPiece( pos) === null) {	//	the opponent's ship could be here (according to the official rules, but how?) - then create planet when ship departs
	//						move.dropPiece( pos, newPce);		//	will mark this pos as droppable - we don't want that
							//	so ...
							move.actions.push([ null, null, [{
										exec: function(obj) {
											if (!_.isUndefined( obj.reserve)) {
												obj.dropPiece( move, pos, newPce);
											}
										}
									}], 1]);
						}
						else {		//	(opponent's) ship is blocking creation of a bonus planet
							move.actions.push([ null, null, [{
										exec: function(obj) {
											if (!_.isUndefined( obj.reserve)) {
												obj.delayedDrop = newPce;			//	will be picked up by next ship move
											}
										}
									}], 1]);
						}
					});
					//	replace an opponent's planet that is surrounded by contested hexes ?
					_.each( srndd[ 0], function( pos) {
						var pce = brd.getPiece( pos);
						if (pce && pce.type == planet && pce.player != board.player) {
							var newPce = Dagaz.Model.createPiece( planet, board.player);
							move.actions.push([ null, null, [{
										exec: function(obj) {
											if (!_.isUndefined( obj.reserve)) {
												obj.dropPiece( move, pos, newPce);
											}
										}
									}], 1]);
						}
					});
				}
				break;

			case 1:		//	explore-type
				if (board.delayedDrop) {		//	the ship was blocking creation of a bonus planet and now departs
					move.dropPiece( move.actions[0][0][0], board.delayedDrop);		//	does this retain the correct player? yes
																					//	or interfere with moving? no
																					//	does it show properly? yes
					//	we need to correct last-to, since it'll be the drop otherwise !
					move.actions.push([ null, null, [{
								exec: function(obj) {
									if (!_.isUndefined( obj.reserve)) {
										obj.lastt = move.actions[0][1][0];			//	target of the moving ship
									}
								}
							}], 1]);
				}
				break;
		}
	});

	//	previously:
	//	ms-quick-load will not generate the other moves, so on load of the in-place move - a pass - will be the only one
	//	in which case "every valid move is a pass" 
	//	and the move will be converted to a forced pass, which doesn't match the saved string (when it's repeating coordinates)
	//	i.o.w. trouble!
	//	fixed this by handling all passes the same way in moveToSaveString() and accept some more superfluous generation
	if (_.every( board.moves, function( move) {
			return move.failed || Dagaz.Model.isPass( move);	//	every valid move is a pass
		})) {
		//	let forced pass kick in, so it'll be executed automatically
//		board.moves = [];		//	this will, however, create a pass with mode 0, which causes a flicker in the toMoveText
		board.moves = [ Dagaz.Model.createMove( 2)];	//	so: pass with proper mode
	}

	CheckInvariants(board);
}


//	returns the list[ by player] of controlled positions on the board
//	'player' 0 holds the contested positions
var getExplored = function( design, board) {
	if (_.isUndefined( board.allExplored)) {
		var planet = design.getPieceType("Planet");
		var explrd = [];
		_.each( design.allPlayers(), function( plr) { explrd[ plr] = []; });
		
		_.each( _.keys( board.pieces), function( pos) {
			var pce = board.pieces[ pos];
			if (pce.type == planet) {
				explrd[ pce.player].push( +pos);
				_.each( design.allDirections(), function( dir) {
					var adjpos = design.navigate( pce.player, pos, dir);
					if (adjpos !== null && !_.contains( explrd[ pce.player], adjpos)) {
						explrd[ pce.player].push( adjpos);
					}
				});
			}
		});
		
		explrd[ 0] = _.intersection( explrd[ 1], explrd[ 2]);		//	contested
		_.each( design.allPlayers(), function( plr) {
			explrd[ plr] = _.difference( explrd[ plr], explrd[ 0]);
		});
		  
		board.allExplored = explrd;
	}
	return board.allExplored;
}

//	returns the list[ by player] of positions surrounded by explored hexes
//	'player' 0 holds the positions surrounded by contested hexes
var getSurrounded = function( design, board) {
	if (_.isUndefined( board.allSurrounded)) {
		var srrndd = [];
		var explrd = getExplored( design, board);
		_.each( _.keys( explrd), function( plr) { srrndd[ plr] = []; });
		
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			_.some( explrd, function( exp, plr) {		//	pos can only be surrounded by one kind of exploration
				if (isSurroundedPos( design, board, pos, exp)) {
					srrndd[ plr].push( pos);
					return true;
				}
			});
		});
		  
		board.allSurrounded = srrndd;
	}
	return board.allSurrounded;
}

//	returns true if all neighbours of pos belong to adjPoss, a list of positions (assumed: of a certain kind)
var isSurroundedPos = function( design, board, pos, adjPoss) {
	return _.every( design.allDirections(), function( dir) {
				var p = design.navigate( 1, pos, dir);			//	any player will do
				return p === null || _.contains( adjPoss, p);
			});
}

Dagaz.Model.getKomi = function( design) {
	return 3.5;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	var controlled = getExplored( design, board);
	
	_.each( design.allPlayers(), function( plr) {
		scores[ plr] = controlled[ plr].length;
	});
	scores[ 2] += Dagaz.Model.getKomi( design);
	
	return scores;
}

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = Dagaz.Model.getScores( app.design, board);

	if (document.getElementById( "YellowScore") != null) YellowScore.innerHTML = scores[ 1];
	if (document.getElementById( "CyanScore") != null) CyanScore.innerHTML = scores[ 2];
	
	var toMoveText = "to move";
	var tipText = "";
	if (board.moves && board.moves.length > 0) {
		switch (board.moves[0].mode) {
			case 0:			//	setup-type
				toMoveText = "to setup";
				break;
			case 1:			//	explore-type
				break;
			case 2:			//	expand-type
				break;
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


//	The game ends when all hexes either contain a planet stone or are adjacent to a planet, 
//	i.e. when there are no unexplored, black hexes remaining on the board.
var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for an unexplored spot
//	if (_.difference( Dagaz.Model.getAllBoardPositions( design), _.flatten( getExplored( design, board))).length == 0) {
	if (Dagaz.Model.getAllBoardPositions( design).length == _.flatten( getExplored( design, board)).length) {		//	will do
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}


//	override to mark controlled cells of both players, as well as the contested cells
var showMarks = Dagaz.View.showMarks;

Dagaz.View.showMarks = function( view, ctx) {
	drawExploredMarkers( view, ctx);
	showMarks( view, ctx);
}

var transpar = 0.8; 		//	show tiles with more transparency - even though the images have some transparency themselves

var drawExploredMarkers = function( view, ctx) {
	if (showExploredOff) return;
	var design = view.controller.design;
	var board = view.controller.getBoard();
	var viewExt = Dagaz.View.getViewExt( view);
	var explored = getExplored( design, board);
	_.each( design.allPlayers(), function( plr) {
		viewExt.drawMarkers( ctx, design.playerNames[ plr] + " Controlled", explored[ plr], transpar);
	});
	viewExt.drawMarkers( ctx, "Contested", _.flatten( explored[ 0]), transpar);
	
	//	for best result draw all the pieces again on top
	//	a bit of a hack, but the alternative is creating a bottom-layer and extra marker-pieces to put there
	var app = getPiecesPos( design, board);
	_.each( design.allPlayers(), function( plr) {
		_.each( app[ plr], function( posList, type) {
			viewExt.drawMarkers( ctx, design.playerNames[ plr] + " " + design.pieceNames[ type], posList);
		});
	});
}

//	returns the list[ by player] of the list[by type (0,1)] of piece positions on the board
var getPiecesPos = function( design, board) {
	if (_.isUndefined( board.allPiecesPos)) {
		var app = [];
		_.each( design.allPlayers(), function( plr) { 
			app[ plr] = [ [], []]; 
		});
		_.each( _.keys( board.pieces), function( pos) {
			var pce = board.pieces[ pos];
			if (pce.type <= 1) {			//	defensive
				app[ pce.player][ pce.type].push( +pos);
			}
		});
		  
		board.allPiecesPos = app;
	}
	return board.allPiecesPos;
}


var showExploredOff = false;		//	default: show explored tiles
var showExploredText = "Explored";

//	toggler, assumed to be called (only) by "showExplored" element
Dagaz.Controller.showExplored = function() {
    if (showExploredOff) {
		showExplored.innerHTML = "no " + showExploredText;
        showExploredOff = false;
        localStorage.setItem('dagaz.astralis.showExplored', 'on');
    } else {
        showExplored.innerHTML = showExploredText;
        showExploredOff = true;
        localStorage.setItem('dagaz.astralis.showExplored', 'off');
    }
}

Dagaz.Controller.checkShowExplored = function() {
	if (document.getElementById( "showExplored") != null) {
		var result = localStorage.getItem('dagaz.astralis.showExplored');
		if (result == 'off') {
			showExplored.innerHTML = showExploredText;
			showExploredOff = true;
		} else {		//	default On
			showExplored.innerHTML = "no " + showExploredText;
			showExploredOff = false;
		}
	}
	else {		//	always show explored tiles when toggler is absent
		showExploredOff = false;
	}
}

Dagaz.Controller.checkShowExplored();


})();
