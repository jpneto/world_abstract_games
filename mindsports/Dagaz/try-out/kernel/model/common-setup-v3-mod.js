/*	mod by EvZ: include piece values in the setup string, and the turn-indicator

	this mod is based on common-setup-v3 from 22-10-2019, 
	because the later one introduce incompatible formats (for reserve) and setup parts (global, game)
	
	So we also refrain from using setup persistence (in a cookie).
*/

(function() {
	
var getSearch = function() {
	return (_.isUndefined( Dagaz.Model.getHtmlSearch) ? window.location.search.toString() : Dagaz.Model.getHtmlSearch());
}

//Dagaz.Controller.persistense = "setup";		//	EvZ: disabled for now

var getName = function() {
  var str = window.location.pathname.toString();
  var result = str.match(/\/([^.\/]+)\./);
  if (result) {
      return result[1].replace("-board", "");
  } else {
      return str;
  }
}

var badName = function(str) {
  var result = str.match(/[?&]game=([^&*]*)/);
  if (result) {
      return result[1] != getName();
  } else {
      return true;
  }
}

var getCookie = function() {
  if (Dagaz.Controller.persistense == "setup") {			//	EvZ added condition
	  var result = localStorage.getItem('dagaz.setup');
	  if (result) {
		  if (badName(result)) return "";
		  return "?setup=" + result;
	  }
  }
  return "";
}

var getSetup = function() {
  var str = getSearch();
  var result = str.match(/[?&]setup=([^&]*)/);
  if (result) {
      return result[1];
  } else {
      str = getCookie();
      result = str.match(/[?&]setup=([^&]*)/);
      if (result) {
          return result[1];
      } else {
          return "";
      }
  }
}

var getTurn = function() {
  var str = getSearch();
  var result = str.match(/[?&]turn=(\d+)/);
  if (result) {
      return result[1];
  } else {
      str = getCookie();
      result = str.match(/[?&]turn=(\d+)/);
      if (result) {
          return result[1];
      } else {
          return "";
      }
  }
}

var getSeed = function() {
  var str = getSearch();
  var result = str.match(/[?&]seed=(\d+)/);
  if (result) {
      return result[1];
  } else {
      str = getCookie();
      result = str.match(/[?&]seed=(\d+)/);
      if (result) {
          return result[1];
      } else {
          return "";
      }
  }
}

var getReserve = function() {
  var str = getSearch();
  var result = str.match(/[?&]reserve=([^&]*)/);
  if (result) {
      return result[1];
  } else {
      str = getCookie();
      result = str.match(/[?&]reserve=([^&]*)/);
      if (result) {
          return result[1];
      } else {
          return "";
      }
  }
}

/*	EvZ: don't want (global) board values restored
var getGlobal = function() {
  var str = window.location.search.toString();
  var result = str.match(/[?&]global=([;\d]+)/);
  if (result) {
      return result[1];
  } else {
      str = getCookie();
      result = str.match(/[?&]global=([;\d]+)/);
      if (result) {
          return result[1];
      } else {
          return "";
      }
  }
}
*/

var getNum = function(c) {
  if ((c >= "0".charCodeAt(0)) && (c <= "9".charCodeAt(0))) {
      return c - "0".charCodeAt(0);
  }
  if ((c >= "A".charCodeAt(0)) && (c <= "Z".charCodeAt(0))) {
      return c - "A".charCodeAt(0) + 10;
  }
  //	EvZ don't stop at Z (type = 35) - also see toChar()
  if ((c >= "a".charCodeAt(0)) && (c <= "z".charCodeAt(0))) {
      return c - "a".charCodeAt(0) + 10 + 26;
  }
  return null;
}

Dagaz.Model.setup = function(board) {
  var design = Dagaz.Model.design;
  var setup  = getSetup();
  var player = 1;
  if (setup) {
      setup = setup + ";";
      board.clear();
      var type = null;
      var pos  = null;
	  var values = [];
	  var iVal = 0;
      for (var i = 0; i < setup.length; i++) {
           var c = setup.charCodeAt(i);
           if (c == "-".charCodeAt(0)) {
               player++;
               continue;
           }
           if (c == ";".charCodeAt(0)) {
               if ((type === null) || (pos === null)) break;
               var piece = Dagaz.Model.createPiece(type, player);
			   for (var iv = 0 ; iv < values.length ; iv++) piece = piece.setValue( iv, values[ iv]);
               board.setPiece(Dagaz.Model.stringToPos(pos), piece);
               type = null;
               pos  = null;
			   values = [];
			   iVal = 0;
               continue;
           }
           if (type === null) {
               var n = getNum(c);
               type = n;
               continue;
           }
           if (pos === null) {
//               pos = setup[i] + setup[++i];
				//	EvZ: allow for more than 2 characters for the pos
			   pos = "";
			   for ( ; i < setup.length - 1 ; i++) {
				   pos += setup[i];
				   c = setup.charCodeAt(i + 1);
				   if (c == "=".charCodeAt(0) || c == ";".charCodeAt(0)) break;
			   }
               continue;
           }
		   if (c == "=".charCodeAt(0)) {
			   var v = "";
			   for ( ; i < setup.length - 1 ; i++) {
				   c = setup.charCodeAt(i + 1);
				   if (c == "=".charCodeAt(0) || c == ";".charCodeAt(0)) break;
				   v += String.fromCharCode( c);
			   }
//			   if (v != "") values[ iVal++] = v;
			   if (v != "") values[ iVal++] = (v == "true") ? true : (v == "false") ? false : v;	//	convert (back) to logical
		   }
      }
      
	  //	(only) if setup then look for (turn and) (clear) reserve
	  if (_.isUndefined( board.reserve)) board.reserve = [];
	  _.each(_.keys(board.reserve), function(t) {
	  	  if (_.isUndefined( board.reserve[t])) board.reserve[t] = [];
		  _.each(_.keys(board.reserve[t]), function(p) {
			  board.reserve[t][p] = 0;
		  });
	  });

//	  var turn = getTurn();
//	  if (turn) {
//		  board.turn   = +turn;
//		  board.player = design.currPlayer(board.turn);
//	  }
  
	  var reserve = getReserve();
	  if (reserve) {
		  player = 1;
		  reserve += ";";
		  var type = null;
		  var rsrv  = null;
		  for (var i = 0; i < reserve.length; i++) {
			   var c = reserve.charCodeAt(i);
			   if (c == "-".charCodeAt(0)) {
				   player++;
				   continue;
			   }
			   if (c == ";".charCodeAt(0)) {
				   if ((type === null) || (rsrv === null)) break;
	  	  		   if (_.isUndefined( board.reserve[type])) board.reserve[type] = [];
				   board.reserve[ type][ player] = rsrv;
				   type = null;
				   rsrv  = null;
				   continue;
			   }
			   if (type === null) {
				   var n = getNum(c);
				   type = n;
				   continue;
			   }
			   if (c == ":".charCodeAt(0)) {
				   var v = "";
				   for ( ; i < reserve.length - 1 ; i++) {
					   c = reserve.charCodeAt(i + 1);
					   if (c == ";".charCodeAt(0)) break;
					   v += String.fromCharCode( c);
				   }
//				   console.log( "v = " + v);
				   rsrv = (v != "") ? parseInt( v) : 0;
				   continue;
			   }
		  }
	  }
//		EvZ: don't want (global) board values restored
//      var g = getGlobal();
//      if (g) {
//          Dagaz.Model.setGlobal(design, board, g);
//      }
  }
  
  //	EvZ: look for turn in any case - it allows the AI to play first with "?&turn=1" (at least in some cases)
  var turn = getTurn();
  if (turn) {
	  board.turn   = +turn;
	  board.player = design.currPlayer(board.turn);
  }
}

var toChar = function(n) {
  if (n < 10) {
      return String.fromCharCode("0".charCodeAt(0) + n);
  } else if (n < 10 + 26) {
      return String.fromCharCode("A".charCodeAt(0) + n - 10);
  } else { 					 //	EvZ allow for more than 35 as piece type
      return String.fromCharCode("a".charCodeAt(0) + n - 10 - 26);	//	still trouble if more than 61
  }
}

/*	EvZ: don't want (global) board values restored
Dagaz.Model.getGlobal = function(design, board) {
  var r = "";
  var k = _.keys(board.values);
  if (k.length > 0) {
     for (var i = 0; i <= _.max(k); i++) {
          var v = board.getValue(i);
          if (v !== null) {
              r = r + v;
          }
          r = r + ";";
     }
  }
  return r;
}

Dagaz.Model.setGlobal = function(design, board, str) {
  var ix = 0; var n = null;
  for (var i = 0; i < str.length; i++) {
       if (str[i] == ';') {
           if (n !== null) {
               board.setValue(ix, n);
           }
           n = null;
           ix++;
       } else {
           if (n !== null) {
               n = n * 10;
           } else {
               n = 0;
           }
           n += +str[i];
       }
  }
}
*/

/*	EvZ: I have different reserve format
Dagaz.Model.getReserve = function(design, board) {
  var r = "";
  for (var o = 1; o < design.playerNames.length; o++) {
       if (r != "") r = r + ";";
       _.each(_.keys(design.pieceNames), function(t) {
           if (_.isUndefined(board.reserve[t])) return;
           if (_.isUndefined(board.reserve[t][o])) {
               r = r + "0,";
           } else {
               r = r + board.reserve[t][o] + ",";
           }
       });
  }
  return r;
}

Dagaz.Model.setReserve = function(design, board, str) {
  design.reserve = [];
  var o = 1; var t = 0; var n = 0;
  for (var i = 0; i < str.length; i++) {
       if (str[i] == ';') {
           o++;
           t = 0;
       } else if (str[i] == ',') {
           if (_.isUndefined(design.reserve[t])) {
               design.reserve[t] = [];
           }
           design.reserve[t][o] = n;
           t++; n = 0;
       } else {
           n = n * 10;
           n += +str[i];
       }
  }
  board.reserve = design.reserve;
}
*/

Dagaz.Model.getSetup = function(design, board) {
  var str = "";
  var rsrv = "";
  var gotRsrv = false;
  for (var player = 1; player < design.playerNames.length; player++) {
//      if (str != "") str = str + "-";		//	EvZ: not robust
      if (player != 1) {
		  str = str + "-";
		  rsrv += "-";
	  }
      _.each(design.allPositions(), function(pos) {
            var piece = board.getPiece(pos);
            if ((piece !== null) && (piece.player == player)) {
                str = str + toChar(piece.type);
                str = str + Dagaz.Model.posToString(pos);
				  //	EvZ: added values, assuming they have an integer key starting at 0
				  for (var i = 0; i < 10; i++) {
					   var value = piece.getValue(i);
					   if (value === null) break;
					   str += "=" + value;
				  }
                str = str + ";";
            }
      });

	  _.each(_.keys(board.reserve), function(t) {
		  if (!_.isUndefined( board.reserve[ t]) && !_.isUndefined( board.reserve[ t][ player])) {
			  if (board.reserve[ t][ player] > 0) {
				  rsrv += toChar( +t) + ":" + board.reserve[ t][ player] + ";";
				  gotRsrv = true;
			  }
		  }
	  });
  }
  rsrv = gotRsrv ? "&reserve=" + rsrv : "";
  
  str += rsrv + "&turn=" + board.turn;	//	EvZ: added turn and reserve

//	EvZ: don't want (global) board values restored
//  var g = Dagaz.Model.getGlobal(design, board);
//  if (g != "") {
//      str = str + "&global=" + g;
//  }
  if (!_.isUndefined(Dagaz.Controller.seed)) {
      str = str + "&seed=" + Dagaz.Controller.seed;
  }
  if (Dagaz.Controller.persistense == "setup") {
      var s = str + "&game=" + getName() + "*";
      localStorage.setItem('dagaz.setup', s);
  }
  
  return "?setup=" + str;
}


var getSetupSelector = Dagaz.Model.getSetupSelector;

Dagaz.Model.getSetupSelector = function(val) {
  if (Dagaz.Controller.randomized && _.isUndefined(Dagaz.Controller.seed)) {
      Dagaz.Controller.seed = getSeed();
      if (!Dagaz.Controller.seed) {
          Dagaz.Controller.seed = _.random(0, 10000);
      }
      console.log("Seed: " + Dagaz.Controller.seed);
      Math.seedrandom(+Dagaz.Controller.seed);
  }
  return getSetupSelector(val);
}

var clearGame = Dagaz.Controller.clearGame;

Dagaz.Controller.clearGame = function() {
   localStorage.setItem('dagaz.setup', '');
   if (!_.isUndefined(clearGame)) {
       clearGame();
   }
}

})();
