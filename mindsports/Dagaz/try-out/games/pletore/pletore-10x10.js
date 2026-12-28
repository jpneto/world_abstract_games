ZRF = {
    JUMP:          0,
    IF:            1,
    FORK:          2,
    FUNCTION:      3,
    IN_ZONE:       4,
    FLAG:          5,
    SET_FLAG:      6,
    POS_FLAG:      7,
    SET_POS_FLAG:  8,
    ATTR:          9,
    SET_ATTR:      10,
    PROMOTE:       11,
    MODE:          12,
    ON_BOARD_DIR:  13,
    ON_BOARD_POS:  14,
    PARAM:         15,
    LITERAL:       16,
    VERIFY:        20
};

Dagaz.Model.BuildDesign = function(design) {
    design.checkVersion("z2j", "2");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("pletore-invariant", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("Black", [1, 0, 3, 2]);
    design.addPlayer("White", [0, 1, 2, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a10", [0, 1, 10, 0]);
    design.addPosition("b10", [-1, 1, 10, 0]);
    design.addPosition("c10", [-1, 1, 10, 0]);
    design.addPosition("d10", [-1, 1, 10, 0]);
    design.addPosition("e10", [-1, 1, 10, 0]);
    design.addPosition("f10", [-1, 1, 10, 0]);
    design.addPosition("g10", [-1, 1, 10, 0]);
    design.addPosition("h10", [-1, 1, 10, 0]);
    design.addPosition("i10", [-1, 1, 10, 0]);
    design.addPosition("j10", [-1, 0, 10, 0]);
    design.addPosition("a9", [0, 1, 10, -10]);
    design.addPosition("b9", [-1, 1, 10, -10]);
    design.addPosition("c9", [-1, 1, 10, -10]);
    design.addPosition("d9", [-1, 1, 10, -10]);
    design.addPosition("e9", [-1, 1, 10, -10]);
    design.addPosition("f9", [-1, 1, 10, -10]);
    design.addPosition("g9", [-1, 1, 10, -10]);
    design.addPosition("h9", [-1, 1, 10, -10]);
    design.addPosition("i9", [-1, 1, 10, -10]);
    design.addPosition("j9", [-1, 0, 10, -10]);
    design.addPosition("a8", [0, 1, 10, -10]);
    design.addPosition("b8", [-1, 1, 10, -10]);
    design.addPosition("c8", [-1, 1, 10, -10]);
    design.addPosition("d8", [-1, 1, 10, -10]);
    design.addPosition("e8", [-1, 1, 10, -10]);
    design.addPosition("f8", [-1, 1, 10, -10]);
    design.addPosition("g8", [-1, 1, 10, -10]);
    design.addPosition("h8", [-1, 1, 10, -10]);
    design.addPosition("i8", [-1, 1, 10, -10]);
    design.addPosition("j8", [-1, 0, 10, -10]);
    design.addPosition("a7", [0, 1, 10, -10]);
    design.addPosition("b7", [-1, 1, 10, -10]);
    design.addPosition("c7", [-1, 1, 10, -10]);
    design.addPosition("d7", [-1, 1, 10, -10]);
    design.addPosition("e7", [-1, 1, 10, -10]);
    design.addPosition("f7", [-1, 1, 10, -10]);
    design.addPosition("g7", [-1, 1, 10, -10]);
    design.addPosition("h7", [-1, 1, 10, -10]);
    design.addPosition("i7", [-1, 1, 10, -10]);
    design.addPosition("j7", [-1, 0, 10, -10]);
    design.addPosition("a6", [0, 1, 10, -10]);
    design.addPosition("b6", [-1, 1, 10, -10]);
    design.addPosition("c6", [-1, 1, 10, -10]);
    design.addPosition("d6", [-1, 1, 10, -10]);
    design.addPosition("e6", [-1, 1, 10, -10]);
    design.addPosition("f6", [-1, 1, 10, -10]);
    design.addPosition("g6", [-1, 1, 10, -10]);
    design.addPosition("h6", [-1, 1, 10, -10]);
    design.addPosition("i6", [-1, 1, 10, -10]);
    design.addPosition("j6", [-1, 0, 10, -10]);
    design.addPosition("a5", [0, 1, 10, -10]);
    design.addPosition("b5", [-1, 1, 10, -10]);
    design.addPosition("c5", [-1, 1, 10, -10]);
    design.addPosition("d5", [-1, 1, 10, -10]);
    design.addPosition("e5", [-1, 1, 10, -10]);
    design.addPosition("f5", [-1, 1, 10, -10]);
    design.addPosition("g5", [-1, 1, 10, -10]);
    design.addPosition("h5", [-1, 1, 10, -10]);
    design.addPosition("i5", [-1, 1, 10, -10]);
    design.addPosition("j5", [-1, 0, 10, -10]);
    design.addPosition("a4", [0, 1, 10, -10]);
    design.addPosition("b4", [-1, 1, 10, -10]);
    design.addPosition("c4", [-1, 1, 10, -10]);
    design.addPosition("d4", [-1, 1, 10, -10]);
    design.addPosition("e4", [-1, 1, 10, -10]);
    design.addPosition("f4", [-1, 1, 10, -10]);
    design.addPosition("g4", [-1, 1, 10, -10]);
    design.addPosition("h4", [-1, 1, 10, -10]);
    design.addPosition("i4", [-1, 1, 10, -10]);
    design.addPosition("j4", [-1, 0, 10, -10]);
    design.addPosition("a3", [0, 1, 10, -10]);
    design.addPosition("b3", [-1, 1, 10, -10]);
    design.addPosition("c3", [-1, 1, 10, -10]);
    design.addPosition("d3", [-1, 1, 10, -10]);
    design.addPosition("e3", [-1, 1, 10, -10]);
    design.addPosition("f3", [-1, 1, 10, -10]);
    design.addPosition("g3", [-1, 1, 10, -10]);
    design.addPosition("h3", [-1, 1, 10, -10]);
    design.addPosition("i3", [-1, 1, 10, -10]);
    design.addPosition("j3", [-1, 0, 10, -10]);
    design.addPosition("a2", [0, 1, 10, -10]);
    design.addPosition("b2", [-1, 1, 10, -10]);
    design.addPosition("c2", [-1, 1, 10, -10]);
    design.addPosition("d2", [-1, 1, 10, -10]);
    design.addPosition("e2", [-1, 1, 10, -10]);
    design.addPosition("f2", [-1, 1, 10, -10]);
    design.addPosition("g2", [-1, 1, 10, -10]);
    design.addPosition("h2", [-1, 1, 10, -10]);
    design.addPosition("i2", [-1, 1, 10, -10]);
    design.addPosition("j2", [-1, 0, 10, -10]);
    design.addPosition("a1", [0, 1, 0, -10]);
    design.addPosition("b1", [-1, 1, 0, -10]);
    design.addPosition("c1", [-1, 1, 0, -10]);
    design.addPosition("d1", [-1, 1, 0, -10]);
    design.addPosition("e1", [-1, 1, 0, -10]);
    design.addPosition("f1", [-1, 1, 0, -10]);
    design.addPosition("g1", [-1, 1, 0, -10]);
    design.addPosition("h1", [-1, 1, 0, -10]);
    design.addPosition("i1", [-1, 1, 0, -10]);
    design.addPosition("j1", [-1, 0, 0, -10]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [100]);
    design.addZone("button-zone", 1, [100]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// button-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// button-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.IN_ZONE,	0);	// button-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [], 2);

    design.addPiece("Button", 1);
    design.addDrop(1, 3, [], 3);

//    design.reserve("Black", "Stone", 100);
    design.reserve("Black", "Button", 1);
//    design.reserve("White", "Stone", 100);
    design.reserve("White", "Button", 1);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/10x10/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/10x10/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/10x10/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a10", 43, 8, 39, 38);
    view.defPosition("b10", 81, 8, 39, 38);
    view.defPosition("c10", 119, 8, 39, 38);
    view.defPosition("d10", 157, 8, 39, 38);
    view.defPosition("e10", 195, 8, 39, 38);
    view.defPosition("f10", 233, 8, 39, 38);
    view.defPosition("g10", 271, 8, 39, 38);
    view.defPosition("h10", 309, 8, 39, 38);
    view.defPosition("i10", 347, 8, 39, 38);
    view.defPosition("j10", 385, 8, 39, 38);
    view.defPosition("a9", 43, 46, 39, 38);
    view.defPosition("b9", 81, 46, 39, 38);
    view.defPosition("c9", 119, 46, 39, 38);
    view.defPosition("d9", 157, 46, 39, 38);
    view.defPosition("e9", 195, 46, 39, 38);
    view.defPosition("f9", 233, 46, 39, 38);
    view.defPosition("g9", 271, 46, 39, 38);
    view.defPosition("h9", 309, 46, 39, 38);
    view.defPosition("i9", 347, 46, 39, 38);
    view.defPosition("j9", 385, 46, 39, 38);
    view.defPosition("a8", 43, 84, 39, 38);
    view.defPosition("b8", 81, 84, 39, 38);
    view.defPosition("c8", 119, 84, 39, 38);
    view.defPosition("d8", 157, 84, 39, 38);
    view.defPosition("e8", 195, 84, 39, 38);
    view.defPosition("f8", 233, 84, 39, 38);
    view.defPosition("g8", 271, 84, 39, 38);
    view.defPosition("h8", 309, 84, 39, 38);
    view.defPosition("i8", 347, 84, 39, 38);
    view.defPosition("j8", 385, 84, 39, 38);
    view.defPosition("a7", 43, 122, 39, 38);
    view.defPosition("b7", 81, 122, 39, 38);
    view.defPosition("c7", 119, 122, 39, 38);
    view.defPosition("d7", 157, 122, 39, 38);
    view.defPosition("e7", 195, 122, 39, 38);
    view.defPosition("f7", 233, 122, 39, 38);
    view.defPosition("g7", 271, 122, 39, 38);
    view.defPosition("h7", 309, 122, 39, 38);
    view.defPosition("i7", 347, 122, 39, 38);
    view.defPosition("j7", 385, 122, 39, 38);
    view.defPosition("a6", 43, 160, 39, 38);
    view.defPosition("b6", 81, 160, 39, 38);
    view.defPosition("c6", 119, 160, 39, 38);
    view.defPosition("d6", 157, 160, 39, 38);
    view.defPosition("e6", 195, 160, 39, 38);
    view.defPosition("f6", 233, 160, 39, 38);
    view.defPosition("g6", 271, 160, 39, 38);
    view.defPosition("h6", 309, 160, 39, 38);
    view.defPosition("i6", 347, 160, 39, 38);
    view.defPosition("j6", 385, 160, 39, 38);
    view.defPosition("a5", 43, 198, 39, 38);
    view.defPosition("b5", 81, 198, 39, 38);
    view.defPosition("c5", 119, 198, 39, 38);
    view.defPosition("d5", 157, 198, 39, 38);
    view.defPosition("e5", 195, 198, 39, 38);
    view.defPosition("f5", 233, 198, 39, 38);
    view.defPosition("g5", 271, 198, 39, 38);
    view.defPosition("h5", 309, 198, 39, 38);
    view.defPosition("i5", 347, 198, 39, 38);
    view.defPosition("j5", 385, 198, 39, 38);
    view.defPosition("a4", 43, 236, 39, 38);
    view.defPosition("b4", 81, 236, 39, 38);
    view.defPosition("c4", 119, 236, 39, 38);
    view.defPosition("d4", 157, 236, 39, 38);
    view.defPosition("e4", 195, 236, 39, 38);
    view.defPosition("f4", 233, 236, 39, 38);
    view.defPosition("g4", 271, 236, 39, 38);
    view.defPosition("h4", 309, 236, 39, 38);
    view.defPosition("i4", 347, 236, 39, 38);
    view.defPosition("j4", 385, 236, 39, 38);
    view.defPosition("a3", 43, 274, 39, 38);
    view.defPosition("b3", 81, 274, 39, 38);
    view.defPosition("c3", 119, 274, 39, 38);
    view.defPosition("d3", 157, 274, 39, 38);
    view.defPosition("e3", 195, 274, 39, 38);
    view.defPosition("f3", 233, 274, 39, 38);
    view.defPosition("g3", 271, 274, 39, 38);
    view.defPosition("h3", 309, 274, 39, 38);
    view.defPosition("i3", 347, 274, 39, 38);
    view.defPosition("j3", 385, 274, 39, 38);
    view.defPosition("a2", 43, 312, 39, 38);
    view.defPosition("b2", 81, 312, 39, 38);
    view.defPosition("c2", 119, 312, 39, 38);
    view.defPosition("d2", 157, 312, 39, 38);
    view.defPosition("e2", 195, 312, 39, 38);
    view.defPosition("f2", 233, 312, 39, 38);
    view.defPosition("g2", 271, 312, 39, 38);
    view.defPosition("h2", 309, 312, 39, 38);
    view.defPosition("i2", 347, 312, 39, 38);
    view.defPosition("j2", 385, 312, 39, 38);
    view.defPosition("a1", 43, 350, 39, 38);
    view.defPosition("b1", 81, 350, 39, 38);
    view.defPosition("c1", 119, 350, 39, 38);
    view.defPosition("d1", 157, 350, 39, 38);
    view.defPosition("e1", 195, 350, 39, 38);
    view.defPosition("f1", 233, 350, 39, 38);
    view.defPosition("g1", 271, 350, 39, 38);
    view.defPosition("h1", 309, 350, 39, 38);
    view.defPosition("i1", 347, 350, 39, 38);
    view.defPosition("j1", 385, 350, 39, 38);
    view.defPosition("btn", 6, 388, 37, 37);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
