(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "sytransquare-extension") {
     checkVersion(design, name, value);
  }
}


var moveToSaveString = Dagaz.Model.moveToSaveString;
var swapNotation =  "Swap";
var passNotation =  ".";		//	no pass allowed, but keep it in the code

Dagaz.Model.moveToSaveString = function( move, board) {
	//	very different from the usual way: 
	if (move.mode == 1) return swapNotation;
	if (move.mode == 3) return passNotation;
	//	otherwise, return just the pos that is dropped on
	var design = Dagaz.Model.getDesign();
	var action = _.find( move.actions, function( action) {	//	find drop action
					return action[0] === null && action[1] !== null;
				});
	if (!action) return "?";	//	shouldn't occur
	return posToSaveString( action[1][0], board, design);
}
 
var posToSaveString = function( pos, board, design) {
	return Dagaz.Model.posToString( pos, design);
}

//	override if present
if (Dagaz.Model.skipDropsGenerationOnLoad) {
	Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
		//	return true (skip generation for pos) if notation doesn't fit pos
		if (!_.contains( Dagaz.Model.getAllBoardPositions( design), +pos)) return true;	//	skip all positions not above the board
		if (notation == swapNotation || notation == passNotation) {
			return board.getPiece( pos) == null;			//	skip empty spot
		}
		return posToSaveString( +pos, board, design) != notation && notation != "";		
	}
}


//	returns the hex directions in order of ICC Connexion
var getAllOrthoDirections = function( design) {
	if (_.isUndefined( design.allOrthoDirections)) {
		design.allOrthoDirections = _.map( [ "n", "e", "s", "w"], function( d) { return design.getDirection( d)} );
	}
	return design.allOrthoDirections;
}
//	make available globally
Dagaz.Model.getAllOrthoDirections = getAllOrthoDirections;


//	(local) getGroups( design, board)
//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function(plr) { groups[plr] = []; });

		_.each( Dagaz.Model.getAllBoardPositions( design), function(pos) {
			var piece = board.getPiece(pos);
			if (piece === null) return;
			if (_.indexOf(done, pos) >= 0) return;
			var group = [pos];
			for (var i = 0; i < group.length; i++) {
				_.each( getAllOrthoDirections( design), function(dir) {
					var p = design.navigate(piece.player, group[i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece(p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push(p); done.push(p);
				});
			}
			groups[ piece.player].push( group);
		});
		board.allGroups = groups;
	}
	return board.allGroups;
}
//	make available globally
Dagaz.Model.getGroups = getGroups;


//	returns list[by player] of group count
var countGroups = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		if (!_.isUndefined( grpList)) {
			cnts[ plr] = grpList.length;
		}
	});
	return cnts;
}

//	returns list[by player] of stone count
var countStones = function( groups) {
	var cnts = [];
	_.each( groups, function( grpList, plr) {
		cnts[ plr] = 0;
		_.each( grpList, function( posList) {
			cnts[ plr] += posList.length;
		});
	});
	return cnts;
}

//	returns the list[by player] of the score for each
Dagaz.Model.getScores = function( design, board) {
//	if (_.isUndefined( board.allScores)) {		//	always calculate, since GroupPenalty may have changed
		var scores = [];
		var groups = Dagaz.Model.getGroups( design, board);
		var groupCnt = countGroups( groups);
		var stoneCnt = countStones( groups);
	
		var grpPen = 4;	//	default
		if (document.getElementById( "GroupPenalty") != null) {
			grpPen = parseInt( GroupPenalty.value);
		} 
		_.each( design.allPlayers(), function( plr) {
			scores[ plr] = stoneCnt[ plr] - groupCnt[ plr] * grpPen;
		});
	
		board.allScores = scores;
//	}
	return board.allScores;
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;
	var scores = Dagaz.Model.getScores( app.design, app.board);
	
	_.each( [ "WhiteScore", "BlackScore"], function( cntrName, i) {
		var plr = i + 1;
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) cntrElem.innerHTML = scores[ plr];
	});

	var groups = Dagaz.Model.getGroups( app.design, app.board);
	var stoneCnt = countStones( groups);
	_.each( [ "WhiteStones", "BlackStones"], function( cntrName, i) {
		var plr = i + 1;
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) cntrElem.innerHTML = stoneCnt[ plr];
	});
	var groupCnt = countGroups( groups);
	_.each( [ "WhiteGroups", "BlackGroups"], function( cntrName, i) {
		var plr = i + 1;
		var cntrElem = document.getElementById( cntrName);
		if (cntrElem != null) cntrElem.innerHTML = groupCnt[ plr];
	});
	
	var toMoveText = "to place";
	var tipText = "";
	
	if (_.some( app.board.moves, function( move) { return move.mode == 1;}) ) toMoveText += "/swap<br />&nbsp;";
	else if (!_.isUndefined( app.board.furtherCnt)) toMoveText += "<br />"+ (app.board.furtherCnt > 1 ? "max " : "") +"<span style='font-color:purple;font-weight:bold;'>" + app.board.furtherCnt + "</span> more";
		else toMoveText += "<br />&nbsp;";

	if (!app.board.isGameConcluded) PlayerToMoveText.innerHTML = toMoveText;
	if (document.getElementById( "TipTextID") != null) {
		TipTextID.innerHTML = tipText;
	}
}


})();
