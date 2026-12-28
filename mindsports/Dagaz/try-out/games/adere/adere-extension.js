(function() {

//	needed when Dagaz.Model.getX() | Dagaz.Model.getY() is used.
//Dagaz.Model.WIDTH  = 6;		//	which is only the case on the diamond board, for which WIDTH is calculated below

//	guess: used for blinking=shaking (comes from Pilare)
Dagaz.View.SHIFT_X = 2;
Dagaz.View.SHIFT_Y = 1;

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "adere-extension") {
      checkVersion(design, name, value);
  }
}

//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {		//	limit to first actions, after catching the Diamond swap move (whose target is ignored, so its notation equals that of a drop-swap)
	return (move.mode == 1 && isDiamondBoard( Dagaz.Model.getDesign())) ? Dagaz.Model.posToString( move.actions[0][0][0]) : moveToSaveString( move, board, 0);
}

var isDiamondBoard = function( design) {
	return design.positions.length == 36;
}

//	returns the list of side-I-zones
//	assumes I ranges from 1..N (see zrf's)
var getSideZones = function( design) {
	if (_.isUndefined( design.allSideZones)) {
		design.allSideZones = [];
		for (var i = 1, zone = -1 ; zone !== null ; i++) {
			zone = design.getZone( "side-" + i + "-zone");
			if (zone !== null) design.allSideZones.push( zone);
		}
	}
	return design.allSideZones;
}

//	returns a list of lists of side-zone-positions for given player
var getSides = function( design, player) {
	if (_.isUndefined( design.allSides)) {
		design.allSides = [];
		_.each( design.allPlayers(), function( plr) { 
			design.allSides[ plr] = _.map( getSideZones( design), function( zone) { 
										return design.zonePositions( zone, plr); 
									});
		});
	}
	return design.allSides[ player];
}


var blink = 1;

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
  var dx = 0;
  var value = null;
  if (model) {
      value = model.getValue(0);	//	string that lists the men('s owner) in the stack from top to bottom (excluding the piece's owner)
  }
  if (Dagaz.Model.showBlink && (_.indexOf(view.current, pos) >= 0)) {
      dx = blink;
      blink = -blink;
  }
  if (value) {
      var stack = [];
      while (value) {
          stack.push(+value.substr( 0, 1));
          value = value.substr( 1);
      }
      y += Math.min( (stack.length - 1) * 2, 6);		//	max dip: 6
      while (stack.length > 0) {
          var player = stack.pop();
          var p = view.piece[ Dagaz.Model.getDesign().playerNames[ player] + " Disc"];
          ctx.drawImage(p.h, x + dx, y, piece.dx, piece.dy);
          y -= 6;		//	offset next disc
      }
  }
  ctx.drawImage(piece.h, x + dx, y, piece.dx, piece.dy);
}

//	puts a man of player on top of piece
//	returns the resulting piece
var pushToTop = function( piece, player) {
	var value  = piece.getValue( 0);
	value = piece.player + (value ? value : "");
	return Dagaz.Model.createPiece( 0, +player).setValue( 0, value);
}

//	removes the top man from given piece
//	returns the resulting piece or null when no piece remains
var removeTop = function( piece) {
	var value = piece.getValue(0);
	if (!value) return null;
	var player = value.substr( 0, 1);
	value = value.substr( 1);
	return Dagaz.Model.createPiece( 0, +player).setValue( 0, value ? value : null);
}

var getHeight = function( piece) {
	if (!piece) return null;
	var value = piece.getValue(0);
	return 1 + (value ? value.length : 0);
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	//	display lags behind sometimes
//	setTimeout( function() { 
//					var view = Dagaz.View.getView(); 
//					view.reInit( view.controller.getBoard()); 
//					view.invalidate();
//						} , 250);		//	well, reInit and invalidate together seems to do the trick :-!

	var design = Dagaz.Model.getDesign();

	_.each(board.moves, function(move) {
		if (!move.failed) {
			switch (move.mode) {
				case 0:				//	place-type
					break;
				
				case 1:				//	swap-type
					if (isDiamondBoard( design)) {
						//	find equivalent position: swap X <-> Y and flip the piece
						Dagaz.Model.WIDTH = Math.sqrt( design.positions.length);		//	square board
						var pos = move.actions[0][0][0];
						move.actions[0][1][0] = Dagaz.Model.getY( pos) + Dagaz.Model.getX( pos) * Dagaz.Model.WIDTH;		//	X <-> Y !
						move.actions[0][2][0] = move.actions[0][2][0].flip();						
					}
					break;
				
				case 2:				//	step-type
					var from = move.actions[ 0][ 0][ 0];
					var movingPce = board.getPiece( from);
					var targetPce = board.getPiece( move.actions[ 0][ 1][ 0]);
					if (!targetPce || getHeight( movingPce) != getHeight( targetPce)) {
						move.failed = true;
						break;
					}
					//	modify the step action
					move.actions[ 0][ 2][ 0] = pushToTop( targetPce, movingPce.player);
					//	leave remainder behind
					var remPce = removeTop( movingPce);
					if (remPce) move.dropPiece( from, remPce);
					break;
			}
		}
	
	});
	CheckInvariants(board);
}


var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

//	...
}


//	returns the list[ by player] of the lists[ by grpIdx] of grouppositions on the board
var getGroups = function( design, board) {
	if (_.isUndefined( board.allGroups)) {
		var done = []; var groups = [];
		_.each( design.allPlayers(), function( plr) { groups[plr] = []; });
  
		_.each( Dagaz.Model.getAllBoardPositions( design), function( pos) {
			var piece = board.getPiece( pos);
			if (piece === null) return;
			if (_.indexOf( done, pos) >= 0) return;
			var group = [ pos];
			for (var i = 0; i < group.length; i++) {
				_.each( design.allDirections(), function( dir) {
					var p = design.navigate( piece.player, group[ i], dir);
					if ((p === null) || (_.indexOf(group, p) >= 0)) return;
					var x = board.getPiece( p);
					if ((x === null) || (x.player != piece.player)) return;
					group.push( p); done.push( p);
				});
			}
			groups[ piece.player].push( group);
		});
	  
		board.allGroups = groups;
	}
	return board.allGroups;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	//	Triangle: "You win if, at the start of your turn, a single group of your stacks connects the 3 sides of the board"
	//	Diamond: "You win if, at the start of your turn, a single group of your stacks connects the 2 edges of the board marked with your color."
	//	i.o.w. when player about to move finds such a connection before moving
	var plr2move = board.player;

	if (_.some( getGroups( design, board)[ plr2move], function( group) {
				return _.every( getSides( design, plr2move), function( side) {
							return _.intersection( side, group).length > 0;
						});
			})
		) {
		return plr2move == player ? 1 : -1;
	}
	
	return checkGoals( design, board, player);
}


})();
