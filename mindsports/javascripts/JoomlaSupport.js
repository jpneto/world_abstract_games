//	JavaScript & CSS support for incorporating the old Arena Broker with Joomla

//	local copy: folder that holds 'javascripts/', wherever the site is placed
var localRoot = document.currentScript.src.replace( /javascripts\/[^\/]*$/, '');

function getStyleSheet( url)
{
	document.write('<link rel="stylesheet" href="' + url + '" type="text/css" />	');

}	//	getStyleSheet


function getJavaScript( url)
{
	document.write('<script type="text/javascript" src="' + url + '"></scr'+'ipt>');
	//	Note that you should split the closing script tag into two parts.
}	//	getJavaScript


if (window != top)	// inside a frame - assume Joomla
{	//	get template styles: first from Joomla general
//	getStyleSheet( '/cms/Joomla15/templates/system/css/general.css');
	//	SiteGround's nr 22 for Joomla 1.5
//	getStyleSheet( '/cms/Joomla15/templates/siteground-j15-22/css/template.css');
//	getStyleSheet( '/cms/Joomla15/templates/siteground-j15-22/css/grey.css');
	//	SiteGround's nr 1 for Joomla 1.6 / 3.2
	getStyleSheet( localRoot + 'templates/siteground-j16-1/css/template.css');
	
	//	define some appropriate custom styles
	getStyleSheet( localRoot + 'javascripts/JoomlaOn.css');
}
else
{	//	old style
	//	define some appropriate custom styles
	getStyleSheet( localRoot + 'javascripts/JoomlaOff.css');
}


//	see if there are any (separate) Arena specific things in the url
//	when called from Joomla, and redirect when necesary
//
//	Be very carefull not to loop when calling this !!
//	It's called only from /Arena/Broker/index.html, 
//	since that's where the Joomla wrapper is pointing to
function DispatchFromJoomla()
{	
	if (window != top)	// inside a frame - assume Joomla
	{	//	now see if we need to redirect to a subpage
		//	be defensive!
		
		//	work around Safari's problem with going Back or Forward (it blanks the referrer)
		//	since the cgi scripts defer to Joomla on an emtpy referrer, we get a Droste box effect
		//	it's ugly, but it works, sort of (the Droste effect flashes, than corrects itself)
		var win2replace = (window.parent == top) ? window : window.parent;
		var win2check = window.parent;
		var newloc = null;
	
		//	Joomla 3 method, with '/' as separator after "/players-section"
		if (win2check.location.href.indexOf( "/players-section/Serve.cgi") > 0)		//	game page
		{	newloc = "/cgi-bin/Arena/Serve.cgi" + win2check.location.search;
		}
		else if (win2check.location.href.indexOf( "/players-section/ListGames.cgi") > 0)		//	game page
		{	newloc = "/cgi-bin/Arena/ListGames.cgi" + win2check.location.search;
		}
		else if (win2check.location.href.indexOf( "/players-section/ListScores.cgi") > 0)		//	game page
		{	newloc = "/cgi-bin/Arena/ListScores.cgi" + win2check.location.search;
		}
		else if (win2check.location.href.indexOf( "/players-section/Broker/") > 0)		//	Broker pages, like About and FAQ
		{	var subpage = win2check.location.href.substring( win2check.location.href.indexOf("/Broker/"));
			if (subpage.length > "/Broker/".length) {		//	truly a sub (primary broker index.html is set in Joomla's iframe definition)
				newloc = localRoot + "Arena" + subpage;
			}
		}
		
		if (newloc == null)		//	then try new separator token '#' (instead of '/'), forced by Joomla 4
		{
			if (win2check.location.href.indexOf( "/players-section#Serve.cgi") > 0				//	game page
				|| win2check.location.href.indexOf( "/players-section#ListGames.cgi") > 0
				|| win2check.location.href.indexOf( "/players-section#ListScores.cgi") > 0
				)
			{	newloc = "/cgi-bin/Arena/" + win2check.location.hash.substring(1);	//	trim first character ('?') from query string
			}
			else if (/\/players-section(\/about)?(\.html)?#Broker\//.test( win2check.location.href))		//	Broker pages, like About and FAQ
			{	var subpage = win2check.location.href.substring( win2check.location.href.indexOf("#Broker/"));
				if (subpage.length > "#Broker/".length) {		//	truly a sub (primary broker index.html is set in Joomla's iframe definition)			
					newloc = localRoot + "Arena/" + win2check.location.hash.substring(1);	//	trim first character ('#') from hash string;
				}
			}
		}
		
		if (newloc != null)
		{
			//	trim '/<menu-alias>' after '.html', if present (atually, it's appended after the path, before the # or ?)
			//	(Joomla 3 adds that to an external url that starts with index.php - since it treats that as internal !?!)
			newloc = newloc.replace( /(\.html)\/.*/i, '$1');
		
			//	see http://www.quirksmode.org/js/detect.html
			//	for this Opera detection
//			if (window.opera)
//			{	//	(older?) Opera doesn't like changing the location of an iframe
//				//	instead the src of the iframe has to be changed
//				//	see http://www.quirksmode.org/js/iframe.html
//				win2replace.parent.document.getElementById( 'blockrandom').src = newloc;
//				//	note the iframe id is defined in Joomla!
//				//	so, although this works for all browsers, we limit usage to Opera anyway
//			}
//			else
//			{	//	this seems to work fine with Opera 9.52 too, so commented the previous bit

				win2replace.location.replace( newloc);

//			}
		}
	}
	else	//	window == top
	{	//	/Arena/Broker/index.html _not_ inside a frame
		if (top.location.href.indexOf( "/Arena/Broker/") > 0)		//	doesn't fix Safari's bug :( but can't hurt
		{	//	nothing fancy
			top.location.replace( localRoot + "index.php/players-section.html");		//	Joomla wrapper
		}
	}

}	//	DispatchFromJoomla


//	make sure the other (old) broker files open within Joomla too
//	2022-06:
//	added redirect for broker scripts too, to fix the problem with "open in new tab" in Chrome and Firefox (they fill in the referrer :-(, Safari doesn't :-)), 
//									so the redirect on !&MatchReferer doesn't fire (see Serve.cgi), when it should.
//
//	don't use DispatchFromJoomla for this, or it will loop indefinitely
function DispatchFromOldBroker()
{
	if (window == top)	// not inside a frame - so not in Joomla
	{
		var newloc = null;

		//	Joomla 4 method only, with separator token '#' (instead of '/')
		if (top.location.href.indexOf( "/Arena/Broker/") > 0)		//	Broker pages, like About and FAQ
		{	newloc = localRoot + "index.php/players-section.html#" + top.location.href.substring( top.location.href.indexOf("Broker/"));
		}
		else if (top.location.href.indexOf( "/cgi-bin/Arena/") > 0		//	Broker script(s), like Serve, ListGames and ListScores
				&& document.referrer.indexOf( "/cgi-bin/Arena/sec/") < 0	//	but not when called from a Manager script
				&& document.referrer.indexOf( "/Arena/Broker/Manager/") < 0	//		nor when called from a Manager page
				)
		{	newloc = localRoot + "index.php/players-section.html#" + top.location.href.substring( top.location.href.indexOf("/Arena/") + "/Arena/".length);
		}
		
		if (newloc != null)
		{	window.location.replace( newloc);
		}

	}

}	//	DispatchFromOldBroker


//	Now, execute immediately (unless access is from the Arena Manager - see above),
//	so we don't have to modify each wrapper to do it,
//	in order for a user to always see every Broker page in Joomla context
DispatchFromOldBroker();

