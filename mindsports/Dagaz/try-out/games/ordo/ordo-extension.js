(function() {

Dagaz.Model.WIDTH = 10;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "ordo-extension") {
      checkVersion(design, name, value);
  }
}

var sign = function(x) {
  if (x > 0) return 1;
  if (x < 0) return -1;
  return 0;
}

Dagaz.Model.closure = function(board, move, group) {
  var design = board.game.design;
  var r = [];
  _.each(group, function(pos) {
      r.push(pos);
  });
  for (var i = 0; i < r.length; i++) {
      var pos = r[i];
      _.each(move.actions, function(a) {
          if ((a[0] !== null) && (a[1] !== null) && (a[0][0] == pos)) {
               var target = a[1][0];
               var x   = Dagaz.Model.getX(pos);
               var y   = Dagaz.Model.getY(pos);
               var dx  = sign(Dagaz.Model.getX(target) - x);
               var dy  = sign(Dagaz.Model.getY(target) - y);
               var dir = design.findDirection(pos, pos + (dy * Dagaz.Model.WIDTH) + dx);
               if (dir !== null) {
                   while ((pos !== null) && (pos != target)) {
                       var piece = board.getPiece(pos);
                       if ((piece === null) || (piece.player != board.player)) break;
                       if (_.indexOf(r, pos) < 0) {
                           r.push(pos);
                       }
                       pos = design.navigate(board.player, pos, dir);
                   }
               }
          }
      });
  }
  return r;
}

var expand = function(design, board, player, group) {
  for (var i = 0; i < group.length; i++) {
      _.each(design.allDirections(), function(dir) {
           var p = design.navigate(player, group[i], dir);
           if ((p !== null) && (_.indexOf(group, p) < 0)) {
               var piece = board.getPiece(p);
               if ((piece !== null) && (piece.player == player)) {
                   group.push(p);
               }
           }
      });
  }
}

var isCoherence = function(design, board, player) {
  var r = true;
  var group = [];
  _.each(design.allPositions(), function(pos) {
      if (r) {
          var piece = board.getPiece(pos);
          if ((piece !== null) && (piece.player == player)) {
              if (group.length == 0) {
                  group.push(pos);
                  expand(design, board, player, group);
              } else {
                  if (_.indexOf(group, pos) < 0) r = false;
              }
          }
      }
  });
  return r;
}


//	returns the unity direction of (the first proper action in) given move
//	or null if not found
var getMoveDirection = function( design, board, move) {
      var dir = null;
      _.find( move.actions, function(a) {
          if ((a[0] !== null) && (a[1] !== null) && a[0][0] != a[1][0]) {
               var pos = a[0][0];
			   var target = a[1][0];
               var x   = Dagaz.Model.getX(pos);
               var y   = Dagaz.Model.getY(pos);
               var dx  = sign(Dagaz.Model.getX(target) - x);
               var dy  = sign(Dagaz.Model.getY(target) - y);
               dir = design.findDirection(pos, pos + (dy * Dagaz.Model.WIDTH) + dx);
			   return true;
          }
		  return false;
      });
	  return dir;
}


var backwardDirections;

var getBackwardDirections = function( design) {
	if (_.isUndefined( backwardDirections)) {
		backwardDirections = [ design.getDirection( "s"), design.getDirection( "sw"), design.getDirection( "se")];
	}
	return backwardDirections;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  var isCoherent = isCoherence(design, board, board.player);
  _.each(board.moves, function(move) {
	  if (isCoherent) {
		  //	disallow any backward moves
		  var movDir = getMoveDirection( design, board, move);
		  if (!_.isUndefined( design.players[ board.player])) {
			  movDir = design.players[ board.player][ movDir];		//	correct for symmetry
		  }
		  if (_.indexOf( getBackwardDirections( design), movDir) >= 0) {
			  move.failed = true;
		  }
	  }
	  if (!move.failed) {
		  var b = board.apply(move);
		  if (!isCoherence(design, b, board.player)) {
			  move.failed = true;
		  }
		  else {
			  //	EvZ: to distinguish between / select from different side-moves, the involved pieces get
			  //	their attribute 0 set to the total action-count of this move.
			  //	That will effectively create a new piece instance 
			  //	that is a different object than the ones in a move with another action-count.
			  var actCnt = move.actions.length;
			  _.each( move.actions, function( action) {
				  if (action[ 2] !== null) {
					  action[ 2] = [ action[ 2][ 0].setValue( 0, actCnt)];
				  }
			  });
		  }
	  }
  });
  CheckInvariants(board);
}

//	--- flipping support, Rotary style ---

var familyNames = [];
//	order of the names must be in rotation order (counter- or clockwise doesn't matter)
familyNames[ "Man"] = [ "Man", "Man-flip"];

//var familyTypes = [];

var getFamilyName = function( design, typeName) {
	return typeName.replace( /-.*/, '');		//	remove hyphen and all the rest
}

////	returns the list of types that make up the family (possible rotations) of given type
//var getFamilyTypes = function( design, type) {
//	if (_.isUndefined( familyTypes[ type])) {
//		var famName = getFamilyName( design, design.pieceNames[ type]);
//		familyTypes[ type] = _.map( familyNames[ famName], function( typeName) {
//									return design.getPieceType( typeName);
//								});
//	}
//	return familyTypes[ type];
//}

//	returns the name of the flipped type
Dagaz.Model.getFlipTypeName = function( design, typeName) {
	var famName = getFamilyName( design, typeName);
	var idx = _.indexOf( familyNames[ famName], typeName);
	if (idx < 0) return null;
	return familyNames[ famName][ (idx + 1) % familyNames[ famName].length];
}


var flipBoard = Dagaz.View.flipBoard;

Dagaz.View.flipBoard = function() {
	flipBoard();
	
	if (Dagaz.View.boardIsFlipped !== null) {
		//	flip all piece images too
		var view = Dagaz.View.getView();
		var design = Dagaz.Model.getDesign();
		var done = [];
		_.each( _.keys( view.piece), function( vwPceName) {
			if (_.indexOf( done, vwPceName) >= 0) return;
			var pceNameParts = vwPceName.match( /(.+) (.+)/);	//	result[0] holds complete match
			var playerName = pceNameParts[ 1];
			var typeName = pceNameParts[ 2];
			if (typeName) {
				var flipTypeName = Dagaz.Model.getFlipTypeName( design, typeName);
				var vwFlipPceName = playerName + " " + flipTypeName;
				//	now swap image elements
				var tmph = view.piece[ vwPceName].h;
				view.piece[ vwPceName].h = view.piece[ vwFlipPceName].h;
				view.piece[ vwFlipPceName].h = tmph;
				done.push( vwPceName);
				done.push( vwFlipPceName);
			}
		});

		Dagaz.Controller.updateMSGameInfo();
	}
}


//	Ordo: key actions may not differ at all, but moves differ in the other actions) - let player choose
//	for the moment we pretend the difference is in the target piece - see CheckInvariants() on how a difference is forced
Dagaz.Model.chooseFromEqualMoves = true;	//	flag for move-list-v3-mod & app-v5-mod

//	--- helpers for popup-dialog ---

var popupPosCnt = 8;	//	max number of positions in a movement choice popup; for now the zrf doesn't expect more than 6

Dagaz.Model.addPopupPositions = function( design, dirs) {
	_.each( _.range( popupPosCnt), function( i) {
	    design.addPosition( "X" + i, dirs);
	});
}

Dagaz.Model.defPopups = function( view) {
	var dialogY = (12 + (396 - 55) / 2) | 0;	//	55 = height of dialog
	//	create all popups from 2 and up to popupPosCnt positions
	_.each( _.range( 2, popupPosCnt + 1), function( posCnt) {
		//	create a popup for posCnt positions 
		view.defPopup( "Promote" + posCnt, 24 + (396 - (10 + posCnt*(40+2) + 8))/2, dialogY);		//	center on the playing area
		//	define its view positions
		_.each( _.range( posCnt), function( ip) {
			view.defPopupPosition( "X" + ip, 10 + ip*(40+2), 8, 40, 40);
		});
	});
}


//	now show the action count in the dialog
//
//	well, the showPiece() override won't work with popups, since it's not called from drawPopups()
//	so the only way to show anything in a popup, is to have a piece image that's prepared and used as the key action target
//
//var isPopupPos = function( pos) {
//	console.log( "pos = " + pos);
//	return Dagaz.Model.posToString( pos).charAt( 0) == 'X';
//}
//
//var actionCntSize = 14;	
//var actionCntColors = [ '#262626', '#e6e6e6'];	//	default, good for players White & Black
//
//var showPiece = Dagaz.View.showPiece;
//
///*	Dagaz.View.showPiece( view, ctx, frame, pos, piece, model, x, y)
//	input	...
//			piece 	view piece object (with img, name, dimensions)
//			model	ZrfPiece object (with type, player, value)
//*/
//Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
//	//	first, draw the piece regularly.
//	showPiece( view, ctx, frame, pos, piece, model, x, y);
//	
////	if (isPopupPos( pos)) {
//	if (frame.name.charAt( 0) == 'X') {
//		if (model) {
//			var value = model.getValue(0);
//			if ((value !== null) && ((typeof value) == 'number')) {
//				//	value is the action count of the move this model/piece belongs to
//				//	draw the number on top, centered, not wider than the piece
//				ctx.font = actionCntSize + 'px Verdana';
//				ctx.fillStyle = actionCntColors[ model.player - 1];
//				ctx.textAlign = "center";		//	horizontal centered
//				ctx.textBaseline = "middle";	//	vertical centered
//				ctx.fillText( value + '', x + piece.dx/2, y + piece.dy/2, piece.dx-6);
//			}
//		}
//	}
//}



//	--- end of helpers for popup-dialog ---

})();
