(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "polar-extension") {
     checkVersion(design, name, value);
  }
}


Dagaz.Model.isSkipTurnComposite = true;		//	handle forced pass properly


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return move.mode == 2 ? moveToSaveString( move, board) : moveToSaveString( move, board, 0);				//	limit to first action only, except on setup
}


/*	(local) getSections( design, board)
	returns the list[by player] of the lists[by section idx] of sectionpositions on the board
	
	a section contains only like-colored stones
*/
var getSections = function( design, board) {
	if (_.isUndefined( board.allSections)) {		//	calculate only once for each board
		var done = []; var sections = [];
		_.each( design.allPlayers(), function(plr) { sections[plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var section = [pos];
			for (var i = 0; i < section.length; i++) {
				_.each(design.allDirections(), function(dir) {
					var p = design.navigate(piece.player, section[i], dir);
					if ((p === null) || (_.indexOf(section, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					section.push(p); done.push(p);
				});
			}
			sections[ piece.player].push(section);
		});
		
		board.allSections = sections;
	}
	return board.allSections;
}
Dagaz.Model.getSections = getSections;


/*	(local) getGroups( design, board)
	returns the list[by group idx] of grouppositions on the board
	
	a group contains stones of either color
*/
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {		//	calculate only once for each board
		var done = []; var groups = [];

		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each(design.allDirections(), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;		//	we won't find a piece outside the board-zone anyway
					var x = board.getPiece(p);
					if (x === null) return;
					group.push(p); done.push(p);
				});
			}
			groups.push(group);
		});
		
		board.allGroups = groups;
	}
	return board.allGroups;
}
Dagaz.Model.getGroups = getGroups;


//	returns a list[by group idx] of the sections that make up the group
var getGroupSections = function( design, board) {
	if (_.isUndefined( board.groupSections)) {		//	calculate only once for each board
		board.groupSections = _.map( Dagaz.Model.getGroups( design, board), function( group) {
									var grpSections = [];
									_.each( getSections( design, board), function( plrSections) {
//										if (!_.isUndefined( plrSections)) {
											grpSections = grpSections.concat( _.filter( plrSections, function( sctn) {
																				return _.intersection( group, sctn).length > 0;
																			}));
//										}
									});
									return grpSections;
								});

	}
	return board.groupSections;
}

//	returns a list[by group idx] of the nr of sections for each group
var getSectionCounts = function( design, board) {
	if (_.isUndefined( board.sectionCounts)) {		//	calculate only once for each board
//		board.sectionCounts = _.map( getGroups( design, board), function (group) {
//									var cnt = 0;
//									_.each( getSections( design, board), function( plrSections) {
//										_.each( plrSections, function( sctn) {
//											if (_.intersection( group, sctn).length > 0) {
//												cnt++;
//											}
//										});
//									});
//									return cnt;
//								});
		
		board.sectionCounts = _.map( getGroupSections( design, board), function( sections) {
									return sections.length;
								});
	}
	return board.sectionCounts;
}

var triangular = function( n) {
	return (n * (n + 1)) / 2;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
	var scores = [];
	_.each( design.allPlayers(), function( plr) { scores[ plr] = 0; });
	
	_.each( getGroupSections( design, board), function( grpSctns) {
		if (grpSctns.length == 2 && grpSctns[ 0].length != grpSctns[ 1].length) {	//	single-section groups or equally sized sections don't score; more then two sections in a group isn't allowed
			var i = (grpSctns[ 0].length > grpSctns[ 1].length) ? 0 : 1;
			scores[ i + 1] += triangular( grpSctns[ i].length);				//	first player (1) is always the first here (0) too
		}
	});
	
	return scores;
}


//	modifies the drops choice list MoveList.getDropPieces(pos), in move-list-v3-mod.js
Dagaz.Model.getFirstDropPiecesOnly = true;		//	pick only the piece from the first drop action into the getDropPieces() result

var Extension = Dagaz.Model.Extension;

Dagaz.Model.Extension = function(board) {

	//	display shows ghosting on the first true move of each piece, after using dropPiece() to do all flipping
	//	it seems using movePiece() resolves that issue, _and_ prevents the move-list to get confused
	//	still some display lagging occurs, so ... 
	setTimeout( function() { 
					var view = Dagaz.View.getView(); 
					view.reInit( view.controller.getBoard()); 
					view.invalidate();
						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();

	var stone = design.getPieceType("Stone");
	var stone2 = design.getPieceType("Stone2");
		
	_.each( board.moves, function( move) {
		if (!move.failed) {
			switch (move.mode) {
				case 1:			//	swap-type
					//	swap positions if drop on opponent
					var target = move.actions[0][1][0];
					var piece = board.getPiece( target);	
					if (piece !== null) {	//	 && piece.player != board.player	which is implicit with this mode (see zrf)
						//	flip all men (= promote them to a flipped one)
						_.each( _.keys( board.pieces), function( pos) {
							piece = board.pieces[ pos];
							if (piece.type == stone && pos != target) {	//	target is already 'flipped'
								move.movePiece( +pos, +pos, piece.flip(), 1);		//	dropPiece() interferes with the key move drop
							}
						});
						break;
					}
					//	don't break if drop on empty spot, which is effectively a normal-type

				case 0:			//	normal-type
					//	a group may never consist of more than two sections.
					if (_.some( getSectionCounts( design, board.apply( move)), function( cnt) { return cnt > 2; })) {
						move.failed = true;
					}
					break;

				case 2:			//	setup-type: follow-up White's Man2 drop with an opponent's Man drop
					move.dropPiece( move.actions[0][1][0], Dagaz.Model.createPiece( stone, design.nextPlayer( move.actions[0][2][0].player)));
					break;
			}
		}
	});

	Extension(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var board = app.board;
	var scores = Dagaz.Model.getScores( app.design, board);

	if (document.getElementById( "WhiteScore") != null) WhiteScore.innerHTML = scores[ 1];
	if (document.getElementById( "BlackScore") != null) BlackScore.innerHTML = scores[ 2];

	var toMoveText = "to move";
	var tipText = "";
	if (!board.move) {
		toMoveText = "to setup";
	}
	else {
		if (board.moves) {
			var modes = _.uniq( _.map( board.moves, function( move) { return move.mode; }));	//	should be only one
			if (modes.length > 0) {
				switch (modes[0]) {
					case 0:			//	normal-type
						break;
					case 1:			//	swap-type
						toMoveText = "to balance";
						tipText = "tip: drop a Black stone on a free spot to play on, or on the White stone to swap positions.";
						break;
					case 2:			//	setup-type
						toMoveText = "to setup";
						tipText = "";
						break;
				}
			}
		}
	}
	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


//	returns true if two passes in a row were made
var subsequentPass = function( board) {
	var ssPass = false;
	if (board && board.move && board.parent.move) {
		ssPass = board.move.isPass() && board.parent.move.isPass();
	}
	return ssPass;
}

var checkGoals = Dagaz.Model.checkGoals;

//	since we use forced passes, app-v5-mod has got a custom handler to make this work
Dagaz.Model.checkGoals = function( design, board, player) {
	//	look for an empty spot
	if (subsequentPass( board)	//	two passes in a row
//		|| _.isUndefined( _.find( design.allPositions(), function( pos) { return board.getPiece( pos) === null}))
//			//	or board is full - superfluous
		) {
		var scores = Dagaz.Model.getScores( design, board);
		var oppon = design.nextPlayer( player);
		if (scores[ player] > scores[ oppon])	return 1;
		if (scores[ player] < scores[ oppon])	return -1;
		return 0;
	}
	return checkGoals(design, board, player);
}

})();
