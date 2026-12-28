(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "kings-castle-invariant") {
     checkVersion(design, name, value);
  }
}


//	extend moveToSaveString()
var moveToSaveString = Dagaz.Model.moveToSaveString;

Dagaz.Model.moveToSaveString = function( move, board) {
	return moveToSaveString( move, board, 0);				//	limit to first action only
}



//	returns an object with the direction that slides between from and to, and the distance between them
//			or null if not found
var findSlideDirectionDistance = function( design, board, from, to) {
	var dir = null;
	var dist;
	if (from != to) {
		dir = _.find( design.allDirections(), function( d) {
					dist = 0;
					for (var p = design.navigate( board.player, from, d) ; p !== null ; p = design.navigate( board.player, p, d)) {
						dist++;
						if (p == to) return true;
					}
					return false;
				});
	}
	return dir == null ? null : { direction:dir, distance:dist};
}

//	returns the position after repeated navigation
//		or null if not possible
var navigateRepeated = function( design, player, from, dir, repeat) {
	var res = from;
	while (repeat > 0 && res !== null) {
		res = design.navigate( player, res, dir);
		repeat--;
	}
	return res;
}

//	returns the phalanx (list of positions) found by sliding from given tail in direction dir, until the line of men breaks
//			or null if not found (i.e. tail doesn't hold a man)
var getPhalanx = function( design, board, tail, dir) {
	var phalanx = null;
	var piece = board.getPiece( tail);
	if (piece !== null) {
		var player = piece.player;
		phalanx = [ tail];
		for (var nxtPos = design.navigate( player, tail, dir) ; nxtPos !== null ; nxtPos = design.navigate( player, nxtPos, dir)) {
			var nxtPce = board.getPiece( nxtPos);
			if (nxtPce === null || nxtPce.player != player) {
				break;		//	past the head
			}
			phalanx.push( nxtPos);
		}
	
	}
	return phalanx;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {

	var design = Dagaz.Model.getDesign();
	var player = board.player;
	var oppon = design.nextPlayer( player);
		
	_.each( board.moves, function( move) {
		if (!move.failed) {
			switch (move.mode) {
				case 0:			//	new-type
					break;

				case 1:			//	swap-type
					break;

				case 2:			//	slide-type
					var from = move.actions[0][0][0];
					var to = move.actions[0][1][0];
					var dirDist = findSlideDirectionDistance( design, board, from, to);
					if (dirDist) {
						var toNbrPos = design.navigate( board.player, to, dirDist.direction);
						if (toNbrPos !== null) {
							var toNbrPce = board.getPiece( toNbrPos);
							if (toNbrPce !== null && toNbrPce.player != board.player) {
								//	unfortunately, auto-complete messes with other moves 
								move.movePiece( toNbrPos, design.navigate( board.player, to, design.opposite( dirDist.direction)), toNbrPce);
							}
						}
					}
					break;

				case 3:			//	phalanx-type
					var from = move.actions[0][0][0];
					var to = move.actions[0][1][0];
					var dirDist = findSlideDirectionDistance( design, board, from, to);
					if (dirDist) {
						var phalanx = getPhalanx( design, board, from, dirDist.direction);
						var phalanxLength = phalanx.length;
						var opponLength;
						//	move all phalanx pieces except from
						//	but the checks need to be performed for all
						for (var ip = 0 ; ip < phalanxLength ; ip++) {
							//	move each piece in the phalanx the same dirDist
							var pos = phalanx[ ip];
							var piece = board.getPiece( pos);
							var toPos = navigateRepeated( design, board.player, pos, dirDist.direction, dirDist.distance);
							if (toPos === null) {
								move.failed = true;
								break;
							}
							var toPce = board.getPiece( toPos);
							if (toPce !== null) {
								if (toPce.player != board.player) {
									opponLength = getPhalanx( design, board, toPos, dirDist.direction).length;
									if (phalanxLength <= opponLength) {
										move.failed = true;
										break;
									}
								}
								else {		//	my own man
									//	allowed only if part of same phalanx, since it will move away itself
									if (_.indexOf( phalanx, toPos) < 0) {
										move.failed = true;
										break;
									}
								}
							}
							if (pos != from) move.movePiece( pos, toPos, piece);
						}
					}
					break;
			}
		}

		if (!move.failed) {
			//	much quicker (see Morelli for slow one): 
			//	any new frame contains the move target or leapfrog spot(s), so checking these is enough
			var nxtBrd = board.apply( move);
			var newSpots = _.map( move.actions, function( action) { return action[1][0]; });
			newSpots = _.without( newSpots, getThrone( design, board));		//	just to be sure
			
			//	execute throne capture only when no new Man is put on the throne (otherwise it gets captured)
			if (_.some( newSpots, function( nsp) { return isCompleteFrame( nxtBrd, getFrame( design, nxtBrd, nsp), player); })) {
				//	a new frame emerged for current player
				move.dropPiece( getThrone( design, board), Dagaz.Model.createPiece( design.getPieceType( "Man"), player));
			}
			else if (_.some( newSpots, function( nsp) { return isCompleteFrame( nxtBrd, getFrame( design, nxtBrd, nsp), oppon); })) {
				//	a new frame emerged for opponent
				move.dropPiece( getThrone( design, board), Dagaz.Model.createPiece( design.getPieceType( "Man"), oppon));
			}
			else if (_.some( newSpots, function( nsp) { return isCompleteFrame( board, getFrame( design, board, nsp), oppon); }) ) {
				//	opponent currently holds the throne and player breaks the frame
				move.capturePiece( getThrone( design, board));
			}
		}
	});

	CheckInvariants(board);
}


//	--- code pattern copied from morelli-extension ---

var throneFlankZone;

Dagaz.Model.getThroneFlankZone = function( design, board) {
	if (_.isUndefined( throneFlankZone)) throneFlankZone = Array.from( design.zonePositions( design.getZone( "throne-flank-zone"), board.player));
	return throneFlankZone;
}

var getWidth = function() {
	if (_.isUndefined( Dagaz.Model.WIDTH)) Dagaz.Model.WIDTH = Math.sqrt( Dagaz.View.getView().pos.length) | 0;
	return Dagaz.Model.WIDTH;
}

//	returns the position diametrical opposite to given pos
Dagaz.Model.diametrical = function( design, pos) {
	var width = getWidth();		//	always start with this!
	var height = width;
	var x = Dagaz.Model.getX( pos);
	var y = Dagaz.Model.getY( pos);
	var diamx = width-1 - x;
	var diamy = height-1 - y;
	return diamy * width + diamx;
}


//	returns the list of positions that form a frame containing pos (ignoring occupation)
var getFrame = function( design, board, pos) {
	if (!_.contains( Dagaz.Model.getThroneFlankZone( design, board), pos)) return null;	//	verify in-zone
	var frame = [ pos];
	frame.push( Dagaz.Model.diametrical( design, pos));
	return frame;
}

//	returns true if given frame (position list) is completely occupied by the given player
var isCompleteFrame = function( board, frame, player) {
	return frame !== null 
			&& !_.some( frame, function( fp) { 	//	look for (absence of) empty or opponent's spot in frame
						var fpce = board.getPiece( fp);
						return (fpce === null || fpce.player != player);
					});
}


var throne;

var getThrone = function( design, board) {
	if (_.isUndefined( throne)) throne = design.zonePositions( design.getZone( "throne-zone"), board.player)[ 0];
	return +throne;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	var thronePce = board.getPiece( getThrone( design, board));
	if (thronePce && thronePce.player == board.player) return player == thronePce.player ? 1 : -1;
	return checkGoals(design, board, player);
}



})();
