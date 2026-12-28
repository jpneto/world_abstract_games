/*	ICC-Divination.js : I Ching Divination stuff

	To be included by ICC-Generator.js

*/

//	put out the html for the divination placeholders
function writeDivinationGrid()
{
	document.write( '<style type="text/css">div#divination {height:164px;margin:0px;} table.divgrid {padding:0px;margin:0px;} .divgrid tr {padding:0px;margin:0px;border:0px;} .divgrid td {padding:1px;margin:0px;vertical-align:top;} .divgrid td.divination a {font-weight:bold;}</style>');

	document.write( '<div id="divination">');
	
	document.write( '<table class="divgrid">');
	
	document.write( '<tr>');
	document.write( '<td>new question:&nbsp;</td>');
	document.write( '<td colspan="3"><input type="text" class="inputbox" id="inputNewQuest" maxlength="256" onkeypress="return TrapEnter_NQ(event)" \></td>');
	document.write( '</tr>');
	
	document.write( '<tr>');
	document.write( '<td>&nbsp;</td>');
	document.write( '<td colspan="3"></td>');
	document.write( '</tr>');
	
	document.write( '<tr>');
	document.write( '<td>Actual hexagram:&nbsp;</td>');
	document.write( '<td class="divination"><div id="divActual"></div></td>');
	document.write( '</tr>');
	
	document.write( '<tr>');
	document.write( '<td>Future hexagram:&nbsp;</td>');
	document.write( '<td class="divination"><div id="divFuture"></div></td>');
	document.write( '</tr>');
	
	document.write( '<tr>');
	document.write( '<td>Mediator:&nbsp;</td>');
	document.write( '<td class="divination"><div id="divMediator"></div></td>');
	document.write( '</tr>');
	
	document.write( '<tr>');
	document.write( '<td>thrown on:&nbsp;</td>');
	document.write( '<td colspan="3"><div id="divTime"></div></td>');
	document.write( '</tr>');
	
	document.write( '<tr>');
	document.write( '<td>your question:&nbsp;</td>');
	document.write( '<td colspan="3"><input type="text" class="inputbox" id="inputQuest" maxlength="256" onBlur="StoreQuestion( this);" \></td>');
	document.write( '</tr>');
	
	document.write( '</table>');

	document.write( '</div>');
	
}	//	writeDivinationGrid


//	onkeypress handler of New Question text field
//	opens new divination dialog on return key
function TrapEnter_NQ( e)		
{	var key;
	if (window.event)
		key = window.event.keyCode;		//	IE style
	else if (e)
		key = e.which;					//	NN4 style
	else
		return true;					//	no event, so no key to handle

	if (key == 13)						//	if return key
	{	ButtonNewDivination();			//	call the new divination dialog
		return false;					//	processing stops here
	}
	
	return true;	//	continue processing
	
}	//	TrapEnter_NQ


function StoreQuestion( inputElem)
{	
	currentDivination.question = inputElem.value;
	currentDivination.ToCookie();

}	//	StoreQuestion


function SelectQuestion()
{
	var inpElm = document.getElementById( 'inputQuest');
	inpElm.focus();
	inpElm.select();

}	//	SelectQuestion


function SetElementHTML( elemID, html)
{	var elem = document.getElementById( elemID);

	if (elem)
	{	elem.innerHTML = html;
	}
	
}	//	SetElementHTML


//	returns a random hexValue (0 - 63)
function RandomHexValue()
{
	return Math.floor( Math.random() * 64);
	
}	//	RandomHexVal


/*	=== object Divination ===	
	holds the data pertaining to one Divination
*/

//	constructor
function Divination( connexion)
{	this.connexion	= (connexion ? connexion : null);
	this.actualVal	= RandomHexValue();	//	the hexValue of the actual hexagram
	this.futureVal	= RandomHexValue();	//						future
	this.divTime	= new Date();	//	now
	this.question = '';
	//	methods
	this.GetMediatorVal = DivinationGetMediatorVal;
	this.Display = DivinationDisplay;
	this.ToCookie = DivinationToCookie;
	this.FromCookie = DivinationFromCookie;
}

//	return the mediator's hexValue
function DivinationGetMediatorVal()
{
	return this.actualVal ^ this.futureVal;
	
}	//	DivinationGetMediatorVal


//	show the divination data in the DivinationGrid
//	overwriting what was there
function DivinationDisplay()
{
	SetElementHTML( 'divActual', Hexagrams[ this.actualVal].GetLinkedDescription());
	SetElementHTML( 'divFuture', Hexagrams[ this.futureVal].GetLinkedDescription());
	SetElementHTML( 'divMediator', Hexagrams[ this.GetMediatorVal()].GetLinkedDescription());

	SetElementHTML( 'divTime', this.divTime.toLocaleString());
	
	document.getElementById( 'inputQuest').value = this.question;
	
	this.ToCookie();
	
}	//	DivinationDisplay


var divinationCookieKey = 'ICDivination';
var divinationCookieKey_OLD = 'ICC_divination';	//	used before cookie domain was generalized to "mindsport.nl"
							//	which was until 4-10-2008, so it'll be obsolete completely after 4-10-2009

function DivinationToCookie()
{	
	Cookie.write( divinationCookieKey
//				, Json.toString( 		//	mootools 1.0
				, JSON.encode( 			//	mootools 1.4.5
								{ actualVal: this.actualVal
								, futureVal: this.futureVal
								, divTimeStr: this.divTime.toUTCString()
								, question: this.question 
								})
				, ICC_CookieOptions()
			  );

}	//	DivinationToCookie

//	returns false if cookie didn't exist
function DivinationFromCookie()
{
	var divCookie = Cookie.read( divinationCookieKey) || Cookie.read( divinationCookieKey_OLD);
	
	if (divCookie)
	{
//		var divObj = Json.evaluate( divCookie);			//	mootools 1.0
		var divObj = JSON.decode( divCookie);			//	mootools 1.4.5
		this.actualVal = divObj.actualVal;
		this.futureVal = divObj.futureVal;
		this.divTime = new Date( divObj.divTimeStr);
		this.question = divObj.question;
		
//		alert( 'DivinationFromCookie() - divCookie = ' + divCookie);
	}
	
	return divCookie != null;

}	//	DivinationFromCookie


/*	=== end of object Divination ===	*/

var currentDivination;

function GetNewDivination()
{
	currentDivination = new Divination();
	currentDivination.Display();
	
	GetNextConnexion();

}	//	ShowNextDivination

function GetCookieDivination()
{
	currentDivination = new Divination();
	currentDivination.FromCookie();
	currentDivination.Display();
	
	GetCookieConnexion();

}	//	GetCookieDivination


function ICC_CookieOptions()
{	//	for the cookie domain, remove subdomain www, so it works with both variants
	//	or set to false (the default) when domain contains localhost, since it doesn't work otherwise
	return	{ duration: 365			//	remember for a year
			, domain: (document.domain.search( /localhost/i) < 0 ? document.domain.replace( /^www\./i, '') : false)
			};

}	//	ICC_CookieOptions
