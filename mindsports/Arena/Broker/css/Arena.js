/*	Arena.js - works in combo with Arena.css 
	Colouring the games that are Java-free
	in the Arena register and preferences pages.
*/

(function () {
	//	assuming the accompanying css is named the same as and next to this js:
	var scripts = document.getElementsByTagName('script');
	document.write( "<link rel='stylesheet' type='text/css' href='" + scripts[ scripts.length -1].src.replace(/js$/, 'css') + "'>");
})();

//	do this _after_ the DOM is ready
document.addEventListener( 'DOMContentLoaded', function() {

	var javaRequired = 
		[	
		];
//	as of 25-10-2020 default
//	var javaFree = 
//		[	'Chess', 'Chess_plus', 'GrandChess', 'Chad', 'Caissa', 'YariShogi', 'Shogi', 'Shakti', 'Cyclix'
//		,	'Dragonfly', 'Loonybird', 'Rotary'
//		,	'Congo', 'Chess960'
//		,	'Draughts', 'Dameo', 'HexDame', 'KillerDraughts', 'FrisianDraughts', 'Croda', 'Bushka'
//		,	'Go', 'Sygo', 'HexSygo', 'Symple', 'HexSymple', 'Pente', 'Gonnect', 'Bashni'
//		,	'Xodd', 'Yodd', 'Ayu', 'Oust', 'HexOust', 'Othello'
//		,	'Havannah', 'Io', 'Starweb', 'GlassBeadGame', 'MacBeth', 'Inertia', 'Multiplicity', 'Triccs'
//		,	'Stapeldammen', 'Emergo', 'HexEmergo'
//		,	'Focus', 'Crossfire', 'Explocus', 'Hexplocus'
//		,	'Hex', 'SympleHex', 'Scware', 'PitOfPillars', 'Hexade'
//		,	'Storisende', 'Dominions', 'Mu_velox', 'Mu_levis', 'Grabber', 'JumpSturdy', 'Breakthrough'
//		,	'Fanorona', 'LinesOfAction', 'Amazons', 'Xiangqi', 'Morelli', 'Catchup'
//		,	'Bolotoudou', 'Rithmomachia', 'Turnover'
//		];
	
	var x;
	javaRequired.forEach( function( game) {		//	change color of games that require Java
		x = document.querySelector("input[name=" + game + "] + a");
		if (x !== null) {
			x.className = "JavaReqd";	//	doesn't pick up the css color !?!
			x.style.color = "darkred";
		}
	});
});

