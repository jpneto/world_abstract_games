
//	purpose: generate a (random) labyrinth setup to play the game on
//	Ajax part comes from AjaxConnexion.js 

(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "china-octangle-setup") {
     checkVersion(design, name, value);
  }
}

/*	=== object Rectangle ===	
	holds top left bottom right coordinates (of the rectangle enclosing all added points)
	defaults to Infinity Infinity -Infinity -Infinity (so any number is smaller resp. larger than the default)
*/
//	constructor
function Rectangle( top, left, bottom, right)
{
	this.top = (top == null ? Infinity : top);
	this.left = (left == null ? Infinity : left);
	this.bottom = (bottom == null ? -Infinity : bottom);
	this.right = (right == null ? -Infinity : right);
	//	methods
	this.addPt = function( col, row) {
					this.top = Math.min( this.top, row);
					this.bottom = Math.max( this.bottom, row);
					this.left = Math.min( this.left, col);
					this.right = Math.max( this.right, col);
				};
	this.getWidth = function() { return this.right - this.left + 1; };
	this.getHeight = function() { return this.bottom - this.top + 1; };
}


/*	=== end of object Rectangle ===	*/


//	===== Ajax ======

//	analogous to AjaxConnexion.js
var ajaxConnexionURL = '/cgi-bin/Connexion/get-octo-connexion.cgi?maxGrpCnt=2&pickDemand=4&placeTile=1&exclFirst=16';		
											//	pickDemand random seems quickest!; 
											//	pickFails default (true) seems quickest;
											//	placeTile concave first, favors loops and pushes high tiles outward;
											//	except the first 16 for spreading of the 7's;

var loadUrl = function( url ) {
  var req = null;
  if(window.XMLHttpRequest) {
    try { req = new XMLHttpRequest();
    } catch(e) { req = false; }
  } else if(window.ActiveXObject) {
    try { req = new ActiveXObject('Msxml2.XMLHTTP');
    } catch(e) {
    try { req = new ActiveXObject('Microsoft.XMLHTTP');
    } catch(e) { req = false; }
  } }
  if(req) {
    req.open('GET', url);		//	third param, asynch, defaults to true
//	req.overrideMimeType('text/javascript');		//	needed? no!
    req.onreadystatechange = function () { processReqChange( req, url); };	//	trick to pass req object
    req.setRequestHeader("Cache-Control", "no-cache");
    req.onerror = function() { request_error( req, url); };
    req.send();
  }
}

var processReqChange = function( request, origurl) 
{
  if (request.readyState == 4 && request.status == 200 ) 
  {
	var json_json = eval( '(' + request.responseText + ')');		//	those parenthesis are required!
	//	the response will hold an array of json string each representing a connexion
	//	usually there'll be only one though: the final connexion
	
	if (!json_json.groups) {
		//	must be an array of json strings each holding a connexion
		json_json = eval( '(' + json_json.pop() + ')');				//	evaluate the last one
	}

	if (json_json.groups)		//	defensive
	{	//	only a single connexion
		var matches = origurl.match( /maxGrpCnt=(\d+)/);
		var maxGrpCnt = matches ? Math.max( +matches[1], 2) : 16;	//	16 groups is theoretical max for Octopuszle
		if (json_json.state.free.length > 0 || json_json.state.demands.length > 0 || json_json.groups.length > maxGrpCnt)
		{	//	unfinished or too many groups
			loadUrl( origurl);		//	try again
		}
		else
		{	setupLabyrinth( json_json);
		}
	}
	//	done: de-associate - might solve a problem with IE6 on W2K: no chance!
//    request.onreadystatechange = function () { };	//	setting to null won't work
  }
  else
  {
//  	alert( 'readyState = ' + request.readyState + ' ; status = ' + request.status);
  }
}

var request_error = function( req, url) {

	alert( "Request failed for url " + url + "\n\nShowing a fixed and inappropriate labyrinth instead.");
	
	setupLabyrinth( static_json_cnx);
}

//	===== end of Ajax ======



//	the decoded json string yields a structure that holds (among others)
//	an element, named "groups", whose value is
//		an array of groups - each group is
//			one or more positon:orthovalue pairs
//
//	The reason for the reversed pair is that it allows for 
//	incomplete connexions (e.g. a group!) and 
//	the first element of a json object must be a string.
//
//	a position is a string structured like "<iCol>,<iRow>"
//	both are 0-based indexes, but the app-coordinates are a-based resp. 1-based


//	For now, we use this static object (from ICC)
//	Although the top object seems redundant (here), 
//	it allows for extending or upgrading the object later.
var static_json_cnx = 
{ "groups" :
	[
		{ "3,2" : 4
		, "4,3" : 38
		, "5,4" : 35
		, "4,4" : 30
		, "9,5" : 2
		, "5,5" : 51
		, "4,5" : 28
		, "2,5" : 7
		, "1,5" : 12
		, "9,6" : 17
		, "8,6" : 9
		, "7,6" : 10
		, "5,6" : 54
		, "3,6" : 37
		, "2,6" : 56
		, "7,7" : 23
		, "6,7" : 45
		, "5,7" : 27
		, "4,7" : 46
		, "9,8" : 5		//	mediator
		, "8,8" : 41
		, "7,8" : 58
		, "5,8" : 53
		, "4,8" : 26
		, "10,9" : 32
		, "7,9" : 21
		, "6,9" : 42
		, "4,9" : 22
		, "9,10" : 1
		, "8,10" : 40
		, "6,10" : 19
		, "5,10" : 47
		, "4,10" : 29
		, "3,10" : 11
		, "2,10" : 13		//	future
		, "1,10" : 8		//	actual
		, "6,11" : 55
		, "5,11" : 62
		, "3,11" : 52
		, "11,12" : 3
		, "10,12" : 15
		, "9,12" : 14
		, "7,12" : 39
		, "6,12" : 63
		, "5,12" : 31
		, "4,12" : 44
		, "11,13" : 49
		, "10,13" : 57
		, "9,13" : 25
		, "8,13" : 43
		, "7,13" : 61
		, "6,13" : 59
		, "5,13" : 60
		, "8,14" : 50
		, "6,14" : 48
		, "8,15" : 20
		, "9,16" : 36
		, "10,17" : 34
		, "10,18" : 18
		, "10,19" : 16
		}
	,	{ "15,9" : 6
		, "16,10" : 33
		, "15,10" : 24
		}
	,	{ "15,14" : 0
		}
	]
};


var sepCoord = ',';

//	to be called from Dagaz.Model.BuildDesign() as the last thing to do
//	Note: the design is almost complete, but the view is not!
var my_design;

Dagaz.Model.GenerateLabyrinthSetup = function( design) {
	my_design = design;
	
	//	first clear the existing setup, if any
	var board = Dagaz.Model.getInitBoard();
	_.each( _.keys( board.pieces), function( pos) {
		board.setPiece( pos, null);
	});
	
	if (document.getElementById( "initLabyrinthSetup") != null) {
		setupLabyrinth( eval( '(' + document.getElementById( "initLabyrinthSetup").value + ')'));
	}
	else {
		Dagaz.Controller.waitingForSetup = true;		//	flag for Dagaz app to wait
		Dagaz.View.showInitialMessage( 'please wait ... (minutes)');
	
		if (document.URL.startsWith( "file://"))  ajaxConnexionURL = "http://imac.local" + ajaxConnexionURL;	//	testing from local file - requires "Disable Local File Restrictions"
	
		if (Dagaz.Model.labyrinthSetups) {
			//	local copy: use a saved labyrinth instead of asking the server
			setupLabyrinth( _.sample( Dagaz.Model.labyrinthSetups));
			return;
		}

		loadUrl( ajaxConnexionURL);
	}
}

//	returns the clockwise rotated piece and piece positions
//	if given bbox it must be the current bounding box
var rotatePiecePositions = function( pce_positions, bbox) {
	if (_.isUndefined( bbox)) bbox = getBBox( pce_positions);
	var rotated = [];
	_.each( pce_positions, function( iCoords, pce) {
					//	rotate pce 2 steps clockwise
		if (iCoords) rotated[ Dagaz.Util.rotateBits( Dagaz.Util.rotateBits( pce))] = { c:bbox.bottom-iCoords.r , r:iCoords.c }
	});
	return rotated;
}

//	returns the bounding box of given pce_positions
var getBBox = function( pce_positions) {
	var bbox = new Rectangle();
	_.each( pce_positions, function( iCoords) {
		if (iCoords) bbox.addPt( iCoords.c, iCoords.r);
	});
	return bbox;
}

var setupLabyrinth = function( json_cnx) {
	var design = my_design;
	
	var appGrid = { width:36 , height:42 };		//	app holds 36 columns (is max within Joomla iFrame) and 42 rows (seen 40)
	
	var groups = _.filter( json_cnx.groups, function( grp) { return _.keys( grp).length > 1});		//	trim the '0' group
	
	//	first, transpose into more manageable list[by piece nr] of { col, diag} structures
	var pce_positions = [];
	_.each( groups, function( group) {
		for (cnx_coord in group) {		//	steps through each name (=position) of the group object
			var coords = cnx_coord.split( sepCoord);	//	yielding [ col, diag ] array
			pce_positions[ +group[ cnx_coord]] = { c:+coords[ 0] , r:+coords[ 1] };		//	make sure they're all numbers
		}
	});
	
	//	get bounding box and center that into view - like ConnexionMoveIntoView() of ICC-Generator.js
	var bbox = getBBox( pce_positions);
	//	rotate connexion if it's too wide
	if (bbox.getWidth() > appGrid.width) {			//	too wide for app
		if (bbox.getHeight() <= appGrid.width) {	//	otherwise rotating is no use; fingers crossed this never fails
			pce_positions = rotatePiecePositions( pce_positions, bbox);
			//	adjust bbox
			bbox = getBBox( pce_positions);
		}
	}
	var shiftRight = (((appGrid.width - bbox.getWidth()) / 2) | 0) - bbox.left;	
	var shiftDown = (((appGrid.height - bbox.getHeight()) / 2) | 0) - bbox.top; 
//	var viewbox = new Rectangle();
	_.each( pce_positions, function( iCoords) {
		if (iCoords) {
			iCoords.c += shiftRight;
			iCoords.r += shiftDown;
//			viewbox.addPt( iCoords.c, iCoords.r);
		} 
	});
	
	//	finally put it in the design
	_.each( pce_positions, function( iCoords, iPce) {
		if (iCoords) {		//	make sure it's defined
			var aPce = "P" + iPce;
			var charCode = iCoords.c < 26 ? 'a'.charCodeAt( 0) + iCoords.c : 'A'.charCodeAt( 0) + (iCoords.c - 26)
			var aCol = String.fromCharCode( charCode);	//	transform to a-based: a-z followed by A-J (or more)
			var iRow = iCoords.r + 1;					//	transform to 1-based
			//	put aPce on the bottom layer
			design.setup( "Neutral", aPce, Dagaz.Model.stringToPos( aCol + iRow + "b", design));
		}
	});
	
	//	move generation speed-up hack: minimize board-zone - doesn't make a noticeable difference; 
	//	maybe we must kill all irrelevant positions, though that probably only has effect on navigate()
	var miniBoardZone = Dagaz.int32Array( Dagaz.Model.getAllAboveLabyrinthPositions( design, Dagaz.Model.getInitBoard()));	//	zrf-model does int32Array conversion too for zones; don't know if it matters
	var brdZone = design.getZone( "board-zone");
	if (brdZone !== null) {
		_.each( [ 1, 2], function( plr) {
			design.zones[ brdZone][ plr] = miniBoardZone;
		});
	}

	Dagaz.Controller.waitingForSetup = false;		//	release the app wait !
}

})();
