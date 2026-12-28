(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "morelli-extension") {
      checkVersion(design, name, value);
  }
}


var outerZone;

Dagaz.Model.getOuterZone = function( design, board) {
//	if (_.isUndefined( outerZone)) outerZone = Array.from( design.zonePositions( design.getZone( Dagaz.Model.outerZoneName), board.player));
	if (_.isUndefined( outerZone)) outerZone = Array.from( design.zonePositions( design.zoneNames.length - 1, board.player));
	return outerZone;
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

//	returns the position turned 90 degrees clockwise from given pos
Dagaz.Model.rotate90 = function( design, pos) {
	var width = getWidth();		//	always start with this!
	var height = width;
	var x = Dagaz.Model.getX( pos);
	var y = Dagaz.Model.getY( pos);
	var rotx = width-1 - y;
	var roty = x;
	return roty * width + rotx;
}

//	returns the list of positions that form a frame containing pos (ignoring occupation)
var getFrame = function( design, board, pos) {
	if (_.indexOf( Dagaz.Model.getOuterZone( design, board), pos) >= 0) return null;	//	exclude outer zone
	var frame = [ pos];
	frame.push( Dagaz.Model.diametrical( design, pos));
	var rot = Dagaz.Model.rotate90(  design, pos);
	frame.push( rot);
	frame.push( Dagaz.Model.diametrical( design, rot));
	return frame;
}

//	returns true if given position list is completely occupied by the given player
var isCompleteFrame = function( board, frame, player) {
	return frame !== null 
			&& !_.some( frame, function( fp) { 	//	look for (absence of) empty or opponent's spot in frame
						var fpce = board.getPiece( fp);
						return (fpce === null || fpce.player != player);
					});
}


var throne;

var getThrone = function( design, board) {
	if (_.isUndefined( throne)) throne = design.zonePositions( design.getZone( "purple-zone"), board.player)[ 0];
	return throne;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function( design, board, player) {
	board.generate( design);
	if (board.moves.length == 0) {	//	opponent has no moves
		var thronePce = board.getPiece( getThrone( design, board));
		return thronePce === null ? 0 : (thronePce.player == player ? 1 : -1);
	}
	return checkGoals(design, board, player);
}


//	returns a list[ by player] of a list[ by frame id] of positions that
//	every frame is complete: fully occupied by the same player
var getFrames = function( design, board) {
	var frames = [];
	_.each( design.allPlayers(), function( plr) { frames[ plr] = []; });

	var done = [];
	var pce;
	_.each( design.allPositions(), function( pos) {
		if (_.indexOf( done, pos) >= 0) return;
		pce = board.getPiece( pos);
		if (pce !== null) {
			var frame = getFrame( design, board, pos);
			if (frame !== null) {
				done = _.union( done, frame);
				if (isCompleteFrame( board, frame, pce.player)) {
					frames[ pce.player].push( frame);
				}
			}
		}
	});
	
	return frames;
}

var getPiece = function( board, pos) {
  if (pos === null) return null;
  return board.getPiece(pos);
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
	var design = Dagaz.Model.design;
	_.each(board.moves, function(move) {
		if (move.mode == 1) {		//	normal-type, i.e. sliding after setup
			//	custodian flip
			if (move.isSimpleMove()) {	//	defensive
				var pos = move.actions[0][1][0];
				_.each( design.allDirections(), function( dir) {
					var p = design.navigate( board.player, pos, dir);
					if (p == getThrone( design, board)) return;
					var capPiece = getPiece( board, p);
					if ((capPiece !== null) && (capPiece.player != board.player)) {
						var q = design.navigate( board.player, p, dir);
						if (q == getThrone( design, board)) return;
						var piece = getPiece( board, q);
						if ((piece !== null) && (piece.player == board.player)) {
							capPiece = capPiece.changeOwner( board.player);
							move.movePiece( p, p, capPiece);
						}
					}
				});
			}
			//	see if a frame has been completed by this move
//			var oldFrames = getFrames( design, board);
//			var nxtBrd = board.apply( move);
//			var newFrames = getFrames( design, nxtBrd);
//			if (_.difference( _.flatten( newFrames[ board.player]), _.flatten( oldFrames[ board.player])).length > 0) {
//				//	a new frame emerged
//				move.dropPiece( getThrone( design, board), Dagaz.Model.createPiece( design.getPieceType( "King"), board.player));
//			}
			//	much quicker: any new frame contains the move target or flipping spot(s), so checking these is enough
			var nxtBrd = board.apply( move);
			var newSpots = _.map( move.actions, function( action) { return action[1][0]; });
			newSpots = _.without( newSpots, getThrone( design, board));		//	just to be sure
			if (_.some( newSpots, function( np) {
					return isCompleteFrame( nxtBrd, getFrame( design, nxtBrd, np), board.player);
				})) {
				//	a new frame emerged
				move.dropPiece( getThrone( design, board), Dagaz.Model.createPiece( design.getPieceType( "King"), board.player));
			}
		}
		else {		//	mode 0: setup-type
		}
	});
	CheckInvariants(board);
}


//	show seed, if applicable

var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {
	updateMSGameInfo( isThinking);

	if (document.getElementById( "setupSeedWrap") != null) {
		if (!_.isUndefined(Dagaz.Model.setupSeed) && Dagaz.Model.setupSeed !== null) {
			document.getElementById( "setupSeed").innerHTML = "" + Dagaz.Model.setupSeed;
			setupSeedWrap.style.visibility = 'visible';
		}
		else {
			setupSeedWrap.style.visibility = 'hidden';
		}
	}
}


})();
