(function() {

var checkVersion = Dagaz.Model.checkVersion;
var superKo = null;
var numKo = 1;
var asymmetric = false;
var immediate = false;		//	EvZ

//	EvZ: implement draw on 3-fold ko
var draw3foldKo = false;		//	default/standard = forbid to play on ko position

//	EvZ: if true, don't fail the ko-move when numKo == 2, 
//	but the board still receives the ko-positions, so it can be detected (see chad for example).
//	now superseded by option "3draw", but kept for backwards compatibility 
//	(and other use besides 3draw; e.g. check if ko-mod is loaded)
Dagaz.Model.allow3foldKo = false;		//	default/standard


Dagaz.Model.checkVersion = function(design, name, value) {
  if (name == "ko") {
     if (value == "true") {
         superKo = 0;
     }
     if (value == "immediate") {		//	EvZ: added option - like position, but for immediate parent board only (used in Lifeline)
         superKo = 0;					//											so definitely not superKo
         immediate = true;
     }
     if (value == "position") {
         superKo = 1;
     }
     if (value == "situation") {
         superKo = 2;
     }
     if (value == "asymmetric") {
         superKo = 2;
         asymmetric = true;
     }
     if (value == "3") {
         superKo = 2;
         numKo   = 2;
     }
     if (value == "3draw") {		//	EvZ: added option
         superKo = 2;
         numKo   = 2;
		 draw3foldKo = true;
		 Dagaz.Model.allow3foldKo = true;
     }
  } else {
     checkVersion(design, name, value);
  }
}

var zplayer = Dagaz.Model.zplayer;

Dagaz.Model.zplayer = function(value, player) {
  if (superKo == 1 || immediate) return value;		//	disregard player
  return zplayer(value, player);
}

//	EvZ: can be overriden 
//	returns true if given move is a pass
Dagaz.Model.isPass = function( move, board) {
	if (_.isUndefined( move)) return false;
	return move.isPass();
}

//	EvZ: can be overriden 
//	returns true if Ko-situation applies, i.e. if equality needs to be determined between the two given boards
//	default: same player to move
Dagaz.Model.isKoSituation = function( prevBrd, nextBrd) {
	return prevBrd.player == nextBrd.player;
}


var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  if ((superKo !== null) && (!asymmetric || (board.player > 1))) {
      for (var i = 0; i < board.moves.length; i++) {
           var r = 0;
           var m = board.moves[i];
           if (!Dagaz.Model.isPass( m, board) && _.isUndefined( m.failed)) {	//	EvZ: never ko on a pass or a failed move
			   var b = board.apply(m);
			   if (superKo == 0) {
				   if (immediate) {						//	EvZ
					   if (b.zSign == board.zSign) {	//	compare positions at end and start of this turn
						   r = 1;
					   }
				   }
				   else if (board.parent) {
					   if (b.zSign == board.parent.zSign) {	//	compare positions at the end of this and previous turn (of same player)
						   r = 1;
					   }
				   }
			   } else {
				   var p = b;
				   while (p.parent) {
					   var q = p.parent;
//					   if ((superKo == 1) || (q.player == b.player)) {
					   if ((superKo == 1) || Dagaz.Model.isKoSituation( q, b)) {	//	EvZ: generalized
						   if (b.zSign == q.zSign) {
							   r++;
							   if ((numKo < 2) || (r >= numKo)) {
								   break;
							   }
						   }
					   }
					   p = q;
				   }
			   }
			   if (r >= numKo) {
				   if ((m.actions.length > 0) && (m.actions[0][1] !== null)) {
					   pos = m.actions[0][1][0];
					   if (_.isUndefined(board.ko)) {
						   board.ko = [];
					   }
					   if (_.indexOf(board.ko, pos) < 0) {
						   board.ko.push(pos);
					   }
				   }
//				   if (numKo != 2 || !Dagaz.Model.allow3foldKo) m.failed = true;
					//	EvZ: don't fail on draw3foldKo (or allow3foldKo); instead detect play on ko pos in checkGoals() below
				   if (numKo != 2 || !(draw3foldKo || Dagaz.Model.allow3foldKo)) m.failed = true;
			   }
           }
      }
  }
  CheckInvariants(board);
}


var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
	if (draw3foldKo) {
		if (board.parent && !_.isUndefined( board.parent.ko)) {
			if (board.move && board.move.actions.length > 0 && board.move.actions[0][1] !== null) {
				if (_.indexOf( board.parent.ko, board.move.actions[0][1][0]) >= 0) {
					//	3-fold was detected and played
					return 0;
				}
			}
		}
	}
	return checkGoals(design, board, player);
}


Dagaz.View.showKoOff = false;

Dagaz.View.showKoText = "Barred mark";

//	toggler, assumed to be called (only) by "showKo" element
Dagaz.Controller.showKo = function() {
    if (Dagaz.View.showKoOff) {
		showKo.innerHTML = "no " + Dagaz.View.showKoText;
        Dagaz.View.showKoOff = false;
        localStorage.setItem('dagaz.showKo', 'on');
    } else {
        showKo.innerHTML = Dagaz.View.showKoText;
        Dagaz.View.showKoOff = true;
        localStorage.setItem('dagaz.showKo', 'off');
    }
}

Dagaz.Controller.checkShowKo = function() {
	if (document.getElementById( "showKo") != null) {
		var result = localStorage.getItem('dagaz.showKo');
		if (result == 'off') {
			showKo.innerHTML = Dagaz.View.showKoText;
			Dagaz.View.showKoOff = true;
		} else {
			showKo.innerHTML = "no " + Dagaz.View.showKoText;
			Dagaz.View.showKoOff = false;
		}
	}
	else {		//	always show Ko mark when toggler is absent
		Dagaz.View.showKoOff = false;
	}
}


})();


Dagaz.Controller.checkShowKo();

