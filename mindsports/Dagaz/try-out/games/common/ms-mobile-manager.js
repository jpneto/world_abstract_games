
/*	ms-mobile-manager.js
	
	Present an alternative interface for mobile devices.
	In particular, when a mouse wheel is absent.
*/

(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function( design, name, value) {
	if (name == "ms-mobile-manager") {
	} 
	else {
		checkVersion( design, name, value);
	}
}

var pieceToDrop = null;

//	limit MoveList.getDrops() - and other methods - to actions that drop the chosen pieceToDrop
Dagaz.Controller.filterGetDrops = function( action) {
	if (pieceToDrop && action[2]) {
		var actPce = action[2][0];
		return actPce.type == pieceToDrop.type && actPce.player == pieceToDrop.player;
	}
	return true;	//	don't limit when no pieceToDrop is set or action doesn't look like a drop
}

//	extend Dagaz.Controller.updateMSGameInfo( isThinking)
//	input	isThinking	boolean: (optional) flag to indicate AI is busy
var updateMSGameInfo = Dagaz.Controller.updateMSGameInfo;

Dagaz.Controller.updateMSGameInfo = function( isThinking) {

	updateMSGameInfo( isThinking);

	var app = Dagaz.Controller.app;

	if (document.getElementById( "MousewheelOffUI") !== null && document.getElementById( "PieceToDropImage") !== null) {
		if (Dagaz.Controller.mousewheelOff) {
			if (pieceToDrop === null 
				|| !_.find( getAllDroppables( app.board), function( drpPce) {
						return drpPce.type == pieceToDrop.type && drpPce.player == pieceToDrop.player;
					})) {
				Dagaz.Controller.nextPieceToDrop( true);	//	skip calling updateMSGameInfo
			}
			if (pieceToDrop === null) {
				MousewheelOffUI.style.display = "none";
			}
			else {
				MousewheelOffUI.style.display = "block";
				PieceToDropImage.src = app.view.piece[ pieceToDrop.toString()].h.src;
			}
		}
		else {
			pieceToDrop = null;
			MousewheelOffUI.style.display = "none";
		}
	}
	else {
		pieceToDrop = null;
	}
}

//	returns all (unique) pieces that could be dropped somewhere on the current board
//	pieces are ordered by type
var getAllDroppables = function( board) {
	if (_.isUndefined( board.allDroppables)) {
		var droppables = [];
		_.each( board.moves, function( move) {
			if (move.isDropMove() && !move.failed) {
				for (var ia = 0 ; ia < move.actions.length ; ia++) {
					var action = move.actions[ia];
					if ((action[0] === null) && (action[1] !== null) && (action[2] !== null)) {
						droppables.push( action[2][0]);
						if (Dagaz.Model.getFirstDropPiecesOnly)	break;		//	for Xodd/Yodd
					}
				}
			}
		});
		droppables = _.uniq( droppables, function( piece) {
							return (piece.type * 10) + piece.player;
						});

		board.allDroppables = _.sortBy( droppables, function( piece) {
									return piece.type;
								});
	}
	return board.allDroppables;
}

//	cycle through possible droppable pieces
//	optional param skipUpdateMSGameInfo is to prevent a call loop
Dagaz.Controller.nextPieceToDrop = function( skipUpdateMSGameInfo) {
	var app = Dagaz.Controller.app;
	var droppables = getAllDroppables( app.board);
	
	switch (droppables.length) {
		case 0:
			pieceToDrop = null;
			break
		case 1:
			pieceToDrop = droppables[0];
			break
		default:
			var ind = 0;
			if (pieceToDrop !== null) {
				var ind = _.find( _.range( droppables.length), function( idx) {
								return droppables[ idx].type == pieceToDrop.type && droppables[ idx].player == pieceToDrop.player;
							});
				if (_.isUndefined( ind) || ++ind >= droppables.length) {
					ind = 0;
				}
			}
			pieceToDrop = droppables[ ind];
			app.clearPositions();			//	make sure the app shows/recalculates all legal drops of the new pieceToDrop
											//	app.setBoard( app.board) might be the proper way, but it's a bit heavy
			break;
	}

    if (!skipUpdateMSGameInfo) Dagaz.Controller.updateMSGameInfo();
}


//	superfluous, really
//Dagaz.Controller.mousewheelOff = false;		//	default: assume there's a mouse wheel

var setWheelTogglerTitle = function() {
	if (document.getElementById( "mousewheel") !== null) {
		mousewheel.innerHTML = Dagaz.Controller.mousewheelOff ? "Wheel" : "no Wheel";
	} 
}

//	Dagaz.Controller.mousewheel()	
//	Toggles the mouse-wheel option between on and off.
//	adjusts the toggler element in the html-document accordingly.
Dagaz.Controller.mousewheel = function() {
    if (Dagaz.Controller.mousewheelOff) {
        Dagaz.Controller.mousewheelOff = false;
        localStorage.setItem('dagaz.mousewheel', 'on');
    } else {
        Dagaz.Controller.mousewheelOff = true;
        localStorage.setItem('dagaz.mousewheel', 'off');
    }
    setWheelTogglerTitle();
    Dagaz.Controller.updateMSGameInfo();
}

//	set mousewheelOff from cookie (false if absent)
Dagaz.Controller.checkMousewheel = function() {
	var result = localStorage.getItem('dagaz.mousewheel');
	if (result == 'off') {
		Dagaz.Controller.mousewheelOff = true;
	} 
	else if (result == 'on') {
		Dagaz.Controller.mousewheelOff = false;
	}
	else {		//	default: assume mouse wheel is absent on phone and tablet
		Dagaz.Controller.mousewheelOff = mobileAndTabletCheck();
	}
    setWheelTogglerTitle();
}

//	Note !! from whichbrowser.net:
//	This is an extremely complicated and almost completely useless [mobile/tablet detector]. Useless because you shouldn't use browser sniffing. 
//	So stop right now [downloading] and go read something about feature detecting instead. I'm serious. Go away. You'll thank me later.

//	https://stackoverflow.com/questions/11381673/detecting-a-mobile-browser
//	Here's a function that uses a Regex (from detectmobilebrowsers.com) which returns a true or false value depending on whether or not the user is browsing with a mobile.
var mobileCheck = function() {
  let check = false;
  (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
  return check;
};

//	For those wishing to include tablets in this test (though arguably, you shouldn't)
//	my iPhone X is detected, but my iPad 2 isn't seen as a tablet though; oh well, that's erring on the safe side
var mobileAndTabletCheck = function() {
  let check = false;
  (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
  return check;
};

})();

//	initialize mousewheelOff from cookie (false if absent)
Dagaz.Controller.checkMousewheel();
