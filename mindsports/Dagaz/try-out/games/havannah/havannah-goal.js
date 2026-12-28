(function() {

//var nodes = [360, 351, 171, 0, 9, 189];
//var edges = [152, 133, 114, 95, 76, 57, 38, 19, 1, 2, 3, 4, 5, 6, 7, 8, 191, 211, 231, 251, 271, 291, 311, 331, 29, 49, 69, 89, 109, 129, 149, 169, 352, 353, 354, 355, 356, 357, 358, 359, 341, 322, 303, 284, 265, 246, 227, 208];
//	note: the positions of all six edge-zones must not be mixed - keep each zone together

var nodes;
var edges;
var edgeLen;
var border;

//	for any base:
//	determine nodes & edges _after_ initialisation!
var determineBorder = function() {
	var design = Dagaz.Model.getDesign();
	nodes = Array.from( design.zonePositions( design.getZone( "corner-zone"), 1));	//	same for any player

	edges = Array.from( design.zonePositions( design.getZone( "nw-zone"), 1)).concat( 
					Array.from( design.zonePositions( design.getZone( "ne-zone"), 1)), 
					Array.from( design.zonePositions( design.getZone( "w-zone"), 1)),
					Array.from( design.zonePositions( design.getZone( "e-zone"), 1)),
					Array.from( design.zonePositions( design.getZone( "sw-zone"), 1)),
					Array.from( design.zonePositions( design.getZone( "se-zone"), 1))
					);
	edgeLen = edges.length / 6;		//	each edge has edgeLen positions

	border = nodes.concat( edges);
}

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "havannah-goal") {
     checkVersion(design, name, value);
  }
}

//	returns the number of friendly neighbours of the piece on pos
var arity = function(design, board, pos) {
  var piece = board.getPiece(pos);
  if (piece === null) return 0;
  var r = 0;
  _.each(design.allDirections(), function(dir) {
      var p = design.navigate(piece.player, pos, dir);
      if (p === null) return;
      var x = board.getPiece(p);
      if ((x === null) || (x.player != piece.player)) return;
      r++;
  });
  return r;
}

//	returns true if every position in the group has 2 friendly neighbours (this is tricky) or one has 6.
//	this doesn't cover all/most ring configurations! isSurroundingRing takes care of all others
var isObviousRing = function(design, board, group) {
  var result = true;
  for (var i = 0; i < group.length; i++) {
       // if (arity(design, board, group[i]) != 2) return false;
       switch ((arity(design, board, group[i])))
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

//	returns true if the group surrounds a position not part of that group
var isSurroundingRing = function(design, board, group) {
  //	make a negative of given group
  var neggroups = [];
  var player = board.getPiece( group[0]).player;
  //	(first) negative group grows from the border
  var neggroup = [];
  _.each( border, function(pos) {
      if (_.indexOf(group, pos) >= 0) return;	//	ignore positions from given group
      if (_.indexOf(neggroup, pos) >= 0) return;
      neggroup.push( pos);
      for (var i = 0; i < neggroup.length; i++) {
          _.each(design.allDirections(), function(dir) {
               var p = design.navigate( player, neggroup[i], dir);
               if ((p === null) || (_.indexOf(neggroup, p) >= 0)) return;	//	ignore already visited
               if (_.indexOf(group, p) >= 0) return;	//	ignore positions from given group
               neggroup.push(p);
          });
      }
  });
  neggroups.push(neggroup);		//	first neg group - superfluous
  //	now, if there remain positions not belonging to the (first) negative group nor to the given group
  //	then it must be surrounded by the given group. There's no need to determine the full negative.
  var brdzone = design.getZone( "board-zone");
  return !_.isUndefined ( _.find( design.allPositions(), function(pos) {
								  if (_.indexOf(neggroup, pos) >= 0) return false;
								  if (_.indexOf(group, pos) >= 0) return false;
								  return design.inZone( brdzone, player, pos);
							  }));
}

//	returns true if at least 2 positions in the group are on a node/corner
var isBridge = function(design, board, group) {
  var c = 0;
  for (var i = 0; i < group.length; i++) {
      if (_.indexOf(nodes, group[i]) >= 0) c++;
  }
  return c >= 2;
}

//	returns true if at least 3 unique edges are visited by the group
var isY = function(design, board, group) {
  var r = [];
  for (var i = 0; i < group.length; i++) {
       var ix = _.indexOf(edges, group[i]);
       if (ix >= 0) {
           ix = (ix / edgeLen) | 0;		//	translate to specific edge
           if (_.indexOf(r, ix) < 0) {	//	if this edge not already visited ...
               r.push(ix);				//	... add it to result
           }
       }
  }
  return r.length >= 3;
}

var isWin = function(design, board, group) {
  if (group.length < 6) return false;
  if (isBridge(design, board, group)) return true;
  if (isY(design, board, group)) return true;
  if (isObviousRing(design, board, group)) return true;
  return isSurroundingRing(design, board, group);
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (_.isUndefined( border)) determineBorder();
  var done = []; var groups = [];
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if (_.indexOf(done, pos) >= 0) return;
      var group = [pos];
      for (var i = 0; i < group.length; i++) {
          _.each(design.allDirections(), function(dir) {
               var p = design.navigate(piece.player, group[i], dir);
               if ((p === null) || (_.indexOf(group, p) >= 0)) return;
               var x = board.getPiece(p);
               if ((x === null) || (x.player != piece.player)) return;
               group.push(p); done.push(p);
          });
      }
      groups.push(group);
  });
  for (var i = 0; i < groups.length; i++) {
      if (isWin(design, board, groups[i])) {
          var piece = board.getPiece(groups[i][0]);
          if (piece !== null) {
              if (piece.player == player) {
                  return 1;
              } else {
                  return -1;
              }
          }
      }
  }
  return checkGoals(design, board, player);
}

})();
