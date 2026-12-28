(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "hoop-goal") {
     checkVersion(design, name, value);
  }
}

var borderPoss;
var getBorderPositions = function( design) {
	if (_.isUndefined( borderPoss)) {
		borderPoss = Array.from( design.zonePositions( design.getZone( "border-zone"), 1));	//	same for any player
	}
	return borderPoss;
}

//	returns the number of neighbouring Stones of the Stone on pos
var arity = function( design, board, pos) {
	var piece = board.getPiece(pos);
	if (piece === null || piece.type != 1) return 0;
	var r = 0;
	_.each( design.allDirections(), function(dir) {
		var p = design.navigate( piece.player, pos, dir);
		if (p === null) return;
		var x = board.getPiece( p);
		if (x === null || x.type != 1) return;
		r++;
	});
	return r;
}

//	returns true if every position in the group of Stones has 2 neighbouring Stones (this is tricky) or one has 6.
//	this doesn't cover all/most ring configurations! isSurroundingRing takes care of all others
var isObviousRing = function( design, board, group) {
  var result = true;
  for (var i = 0; i < group.length; i++) {
       switch (arity( design, board, group[i]))
       {	case 6:		//	fully surrounded by friends, so those form a ring
       			return true;
       			break;
       		
       		case 0:
       		case 1:
       		case 3:
       		case 4:
       		case 5:
       			result = false;
       			break;
       }
  }
  return result;
}

//	returns true if the group of Stones surrounds a position not part of that group
var isSurroundingRing = function( design, board, group) {
  //	make a negative of given group
//  var neggroups = [];
  var player = board.getPiece( group[0]).player;
  //	(first) negative group grows from the border
  var neggroup = [];
  _.each( getBorderPositions( design), function( pos) {
      if (_.indexOf( group, pos) >= 0) return;		//	ignore positions from given group
      if (_.indexOf( neggroup, pos) >= 0) return;
      neggroup.push( pos);
      for (var i = 0; i < neggroup.length; i++) {
          _.each( design.allDirections(), function(dir) {
               var p = design.navigate( player, neggroup[i], dir);
               if (p === null || _.indexOf( neggroup, p) >= 0) return;	//	ignore already visited
               if (_.indexOf( group, p) >= 0) return;	//	ignore positions from given group
               neggroup.push(p);
          });
      }
  });
//  neggroups.push( neggroup);		//	first neg group - superfluous
  //	now, if there remain board positions not belonging to the (first) negative group nor to the given group
  //	then it must be surrounded by the given group. There's no need to determine the full negative.
  return _.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {
				  return _.indexOf( neggroup, pos) < 0 && _.indexOf( group, pos) < 0;
			  });
}

var isWin = function( design, board, group) {
  if (group.length < 6) return false;
  if (isObviousRing( design, board, group)) return true;
  return isSurroundingRing( design, board, group);
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
  //	find all groups of connected Stones
  var done = []; var groups = [];
  _.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
      var piece = board.getPiece( pos);
      if (piece === null || piece.type != 1) return;
      if (_.indexOf( done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
          _.each( design.allDirections(), function( dir) {
               var p = design.navigate( piece.player, group[i], dir);
               if (p === null || _.indexOf(group, p) >= 0) return;
               var x = board.getPiece( p);
               if (x === null || x.type != 1) return;
               group.push(p); done.push(p);
          });
      }
      groups.push(group);
  });
  //	check for winning formation
  for (var i = 0; i < groups.length; i++) {
      if (isWin( design, board, groups[i])) {
          //	last player that moved wins
          if (board.parent.player == player) {
                return 1;
          } else {
                return -1;
          }
      }
  }
  return checkGoals( design, board, player);
}



var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function( board) {

	if (board.move && board.move.mode == 1) {		//	played move is of stone-type = possible drop on tile
		//	limiting this trick to specific moves prevents display flicker on others.
		//	(display can be off, so use this ugly brute force method to clear up.()
		setTimeout( function() { 
						var view = Dagaz.View.getView(); 
						view.reInit( view.controller.getBoard()); 
						view.invalidate();
							} , 10);		//	well, reInit and invalidate together seems to do the trick :-!

	}

	var design = Dagaz.Model.getDesign();
	_.each( board.moves, function( move) {
		switch (move.mode) {		
			case 1:		//	stone-type
				var brd = board.apply( move);
				if (!_.some( Dagaz.Model.getAllBoardPositions( design), function( pos) {
						return brd.getPiece( pos) === null;
					})) {
					//	no empty spot after this Stone drop, so skip Tile drop
					move.goTo( board.player == 1 ? 1 : 3);					
				}
				else {
					if (Dagaz.Model.checkGoals( design, brd, brd.player) !== null) {
						//	game ends after this Stone drop, so skip Tile drop to properly end the ply.
						move.goTo( board.player == 1 ? 1 : 3);					
					}
				}
				break;
		}
		
	});

	CheckInvariants( board);
}


})();
