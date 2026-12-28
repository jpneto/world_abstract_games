/*	ms-quick-load.js
	
	hack to limit generating moves & drops when loading a game which will speed it up a little resp. a lot
	
	the implementation below is pretty generic
	some games (Chess+ (not anymore), Glass Bead Game, a.o.) require adjustment
*/

(function() {

//			pos			position to generate for
//			notation	notation of (previously) saved move
//	returns true if moves resp. drops generation for given pos can be skipped on loading a saved game
//		or false if generation must proceed

//	pos is string
Dagaz.Model.skipMovesGenerationOnLoad = function( design, board, pos, notation) {
	//	return true (skip generation for pos) if notation doesn't start with pos nor is a pass
	return !notation.startsWith( Dagaz.Model.posToString( pos, design)) && notation != "";		
}

//	pos is number
Dagaz.Model.skipDropsGenerationOnLoad = function( design, board, pos, notation) {
	if (Dagaz.Model.saveDroppedType) notation = notation.replace( /^[A-Z]/, "");	//	trim first capital = dropped type (should work for Chess+ a.o.)
	return notation != "" && notation.split( "-", 1)[0] != Dagaz.Model.posToString( pos, design);
}


})();
