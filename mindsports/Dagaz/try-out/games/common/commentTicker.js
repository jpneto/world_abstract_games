/*	*** Ticker object ***

	Adapted to be used as comment scroller in the Players Section
*/

// activate dynamic part _after_ div ID's are known (or page has loaded completely)
var commentTicker = null;

document.addEventListener( 'DOMContentLoaded', function() {
	if (document.getElementById( 'commentTickerID') != null)
		commentTicker = document.createTicker('commentTickerID', 20);
});

(function () {
	//	assuming the accompanying css is named the same as and next to this js:
	var scripts = document.getElementsByTagName('script');
	document.write( "<link rel='stylesheet' type='text/css' href='" + scripts[ scripts.length -1].src.replace(/js$/, 'css') + "'>");
})();


(function() {

/*	<constructor>( id, shiftBy, interval)
*/
function Ticker( id, shiftBy, interval)
{
	this.id       = id;
	this.shiftBy  = shiftBy ? shiftBy : 1;
	this.interval = interval ? interval : 20;
	this.previnterval = this.interval;
	this.runId	= null;
	this.div = document.getElementById(id);

	var node = this.div.firstChild;
	var next;
	while (node)
	{
		next = node.nextSibling;
		if (node.nodeType == 3) this.div.removeChild(node);	//	3 = TEXT_NODE
		node = next;
	}
	
	this.initialComment = this.div.firstChild.innerHTML;

	this.left = 0;
	this.shiftLeftAt = this.div.firstChild.offsetWidth;
	this.div.style.height	= this.div.firstChild.offsetHeight;
	this.div.style.width = (10 * screen.availWidth) + 'px';			//	make very wide or long comments get line breaks (very long ones still do)
	this.div.style.visibility = 'visible';
	
	//	make sure it doubles up if appropriate - also starts the ticker
	this.changeMessage( this.div.firstChild.innerHTML + ' ');
	
	//	present the (long) comment in an alert when clicked on; see changeMessage() for setting the proper tooltip
	this.div.onclick = function() { showMessage( this.firstChild.innerHTML); };	//	'this' inside the function() will be the element clicked on, i.e. the div
}

var showMessage = function( msg) {
	if (msg.trim()) top.alert( msg);
}

document.createTicker = function( tickerID, interval)
{	var ticker = null;

	if (document.getElementById( tickerID))
	{	ticker = new Ticker( tickerID, 1, interval); // interval regelt de snelheid
//		ticker.start();
	}
	return ticker;
}


Ticker.prototype.getTotalOffsetWidth = function()
{	var totWidth = 0;
	for (var node = this.div.firstChild ; node != null ; node = node.nextSibling)
	{	totWidth += node.offsetWidth;
	}
	return totWidth;
}

Ticker.prototype.start = function()
{
	this.stop();
	var totWidth = this.getTotalOffsetWidth();
	if (this.div.parentElement.clientWidth > totWidth)
	{	//	no need to scroll; put message in the middle
		this.left = (this.div.parentElement.clientWidth - totWidth) / 2;
		this.div.style.left = (this.left + 'px');
	}
	else
	{
		this.left -= this.shiftBy;
		if (this.left <= -this.shiftLeftAt)
		{
			this.left = 0;
			this.div.appendChild(this.div.firstChild);
			this.shiftLeftAt = this.div.firstChild.offsetWidth;
		}
		this.div.style.left = (this.left + 'px');
	//	console.log( "div.clientWidth = " + this.div.clientWidth + " ; div.firstChild.scrollWidth = " + this.div.firstChild.scrollWidth);
		this.runId = setTimeout(this.start.bind(this), this.interval);
	}
}	//	startTicker

Ticker.prototype.stop = function()
{
	if (this.runId) clearTimeout(this.runId);
	this.runId = null;
}

Ticker.prototype.changeInterval = function( newinterval)
{
	if (typeof(newinterval) == 'string') newinterval = parseInt('0' + newinterval, 10);
	if (typeof(newinterval) == 'number' && newinterval > 0)
	{	this.previnterval = this.interval;
		this.interval = newinterval;
		this.stop();
		this.start();
	}
}	//	changeTickerInterval

Ticker.prototype.slow = function()
{	this.changeInterval( 6 * this.interval);
}

Ticker.prototype.go = function()
{	this.changeInterval( this.previnterval);
}

Ticker.prototype.changeMessage = function( msg)
{	if (msg == this.div.firstChild.innerHTML) return;
	this.div.firstChild.innerHTML = '';
	//	remove all other childs
	var next;
	for (var node = this.div.firstChild.nextSibling ; node != null ; node = next)
	{	next = node.nextSibling;
		this.div.removeChild( node);
	}
	this.div.firstChild.innerHTML = msg;
	if (this.div.parentElement.clientWidth <= this.getTotalOffsetWidth())
	{	//	we need to scroll, so copy the message as the second element.
		this.div.appendChild( this.div.firstChild.cloneNode( true));
		this.left = -this.shiftLeftAt;	//	reset scroller
	}
	this.div.title = msg ? "Show full comment" : "";		//	tooltip
	this.start();
}


//	*** end of Ticker object ***

})();
