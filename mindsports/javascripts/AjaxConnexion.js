/*	AjaxConnexion.js 

	Generic parts of any puzzle generator.
	
	Holds functions to Ajax as well as Connexion.
	
*/


var myConnexions = new Array();

var user_aborted = false;

//	===== json connexion ======

function push_json( jsonStr)
{	var json = eval( '(' + jsonStr + ')');		//	those parenthesis are required!
	var tempCnx = new Connexion( myConnexions.length + ': ' + jsonStr);
	process_json( json, tempCnx);
	myConnexions.push( tempCnx);

}	//	push_json


function process_json( jsonObj, cnx)
{	
	if (jsonObj.groups)		//	make sure "groups" is a property of json object
	{	var ig, group, pos;
		for (ig = 0 ; ig < jsonObj.groups.length ; ig++)
		{	group = jsonObj.groups[ ig];
			for (pos in group)		//	steps through each name (=position) of the group object
			{	cnx.Put( group[ pos], pos);
			}
		}
	}
}	//	process_json

//	===== end of json connexion ======


function abortSearch() {
	user_aborted = true;
}


//	===== Ajax ======

function loadUrl( url ) {
  if (window.localConnexions)
  {	//	local copy: use a saved solution instead of asking the server
	//	delayed, since the page may still be loading
	setTimeout( function() {
		push_json( JSON.stringify( localConnexions[ Math.floor( Math.random() * localConnexions.length)]));
		ShowLastConnexion();
		if (typeof endSearch === 'function') endSearch();
	}, 0);
	return;
  }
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
    user_aborted = false;		//	reset abort flag
    req.open('GET', url, true);
//	req.overrideMimeType('text/javascript');		//	needed? no!
    req.onreadystatechange = function () { processReqChange( req, url); };	//	trick to pass req object
    req.setRequestHeader("Cache-Control", "no-cache");
    req.send( null);
  }
}

function processReqChange( request, origurl) 
{
  if (request.readyState == 4 && request.status == 200 ) 
  {	var reloaded = false;

	var json_json = eval( '(' + request.responseText + ')');		//	those parenthesis are required!
	//	the request will hold an array of json string each representing a connexion
	//	usually there'll be only one though: the final connexion

	if (json_json.groups)
	{	//	only a single connexion
		var matches = origurl.match( /maxGrpCnt=(\d+)/);
		var maxGrpCnt = matches ? Math.max( +matches[1], 2) : 16;	//	16 groups is theoretical max for Octopuszle
		if ((json_json.state.free.length > 0 || json_json.state.demands.length > 0 || json_json.groups.length > maxGrpCnt)
			&& !user_aborted)
		{	//	unfinished or too many groups, and search not aborted by user
			loadUrl( origurl);		//	try again
			reloaded = true;
		}
		else
		{	push_json( request.responseText);
		}
	}
	else
	{	//	must be an array of json strings each holding a connexion
		for (var ic in json_json)
		{	push_json( json_json[ic]);
		}
	}
	if (!reloaded)
	{	ShowLastConnexion();
		if (typeof endSearch === 'function') endSearch();
	}
	//	done: de-associate - might solve a problem with IE6 on W2K: no chance!
//    request.onreadystatechange = function () { };	//	setting to null won't work
  }
  else
  {
//  	alert( 'readyState = ' + request.readyState + ' ; status = ' + request.status);
  }
}

//	===== end of Ajax ======


//	===== html form connexion ======

var ajaxConnexionURL;	//	be sure to set this in the enclosing script


var currentConnexion;

function fillTheGrid()
{
	currentConnexion = -1;
//	ShowNextConnexion();
	GetNextConnexion();

}	//	fillTheGrid

function GetNextConnexion( xparam)
{	var url = ajaxConnexionURL;

//	url += '?placeTile=' + document.forms[0].placeTile.options[ document.forms[0].placeTile.selectedIndex].value;
//	url += '&pickDemand=' + document.forms[0].pickDemand.options[ document.forms[0].pickDemand.selectedIndex].value;

	var args = new Array();
	
	if (typeof document.forms[0] != 'undefined')
	{	if (document.getElementById( 'placeTile') && placeTile.type.toLowerCase() == 'select-one')
		{	args.push( 'placeTile=' + placeTile.value);
		}
		if (document.getElementById( 'exclFirst') && exclFirst.type.toLowerCase() == 'select-one')
		{	args.push( 'exclFirst=' + exclFirst.value);
		}
		if (document.getElementById( 'pickDemand') && pickDemand.type.toLowerCase() == 'select-one')
		{	args.push( 'pickDemand=' + pickDemand.value);
		}
		if (document.getElementById( 'pickFails') && pickFails.type.toLowerCase() == 'checkbox')
		{	args.push( 'pickFails=' + (pickFails.checked ? 1 : 0));
		}
		if (document.getElementById( 'maxGrpCnt') && maxGrpCnt.type.toLowerCase() == 'select-one')
		{	args.push( 'maxGrpCnt=' + maxGrpCnt.value);
		}
		if (document.getElementById( 'compact') && compact.type.toLowerCase() == 'select-one')
		{	args.push( 'compact=' + compact.value);
		}
	}

	if (xparam != null)
	{	args.push( xparam);
	}
	args.push( 'startTime=' + ((Date.now() / 1000) | 0));		// propagate start time as seconds since January 1, 1970
	if (args.length > 0)
	{	url += '?' + args.join( '&');
	}
//	alert( 'loading url: ' + url);
	loadUrl( url);
	//	currently, this only works if requested from same domain
	//	but Yahoo applies a neat trick to circumvent that,
	//	see http://developer.yahoo.com/common/json.html
	//	"Using JSON (JavaScript Object Notation) with Yahoo! Web Services"

}	//	GetNextConnexion


function GetAllSteps()
{
	myConnexions = new Array();
	
	GetNextConnexion( 'result=1');
	
}	//	GetAllSteps


function ShowNextConnexion()
//	it actually cycles
{
	currentConnexion = (currentConnexion + 1) % myConnexions.length;
	myConnexions[ currentConnexion].Display( (currentConnexion + 1) + " of " + myConnexions.length);

}	//	ShowNextConnexion

function ShowPrevConnexion()
{
	currentConnexion += myConnexions.length - 2;		//	keep it positive!
	ShowNextConnexion();

}	//	ShowPrevConnexion

function ShowFirstConnexion()
{
	currentConnexion = -1;
	ShowNextConnexion();

}	//	ShowFirstConnexion

function ShowLastConnexion()
{
	currentConnexion = myConnexions.length - 2;	//	so ShowNextConnexion(); will show the (final) new one
	ShowNextConnexion();

}	//	ShowLastConnexion


function GetCookieConnexion()
{
	var tempCnx = new Connexion();
	if (!tempCnx.FromCookie())
	{
		GetNextConnexion();
//		alert( 'GetCookieConnexion() - !tempCnx.FromCookie() = ' + tempCnx);
	}
	else
	{	myConnexions.push( tempCnx);
		ShowLastConnexion();
//		alert( 'GetCookieConnexion() - tempCnx.FromCookie() = ' + tempCnx);
	}

}	//	GetCookieDivination



//	===== end of html form connexion ======

