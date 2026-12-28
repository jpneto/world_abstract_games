(function() {

var BuildDesign = Dagaz.Model.BuildDesign;

Dagaz.Model.BuildDesign = function(design) {
	
	BuildDesign(design);	//	common part

	//	Squeeze specific handling of slide move
	design.checkVersion("squeeze-invariant", "true");

	//	finish slide move commands (begin is in common part)
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

	//	complete piece Rook (0)'s moves with slide move (2) = move-type 3
    design.addMove(0, 2, [2, 2], 3);
    design.addMove(0, 2, [0, 0], 3);
    design.addMove(0, 2, [1, 1], 3);
    design.addMove(0, 2, [5, 5], 3);
    design.addMove(0, 2, [3, 3], 3);
    design.addMove(0, 2, [4, 4], 3);

}

})();
