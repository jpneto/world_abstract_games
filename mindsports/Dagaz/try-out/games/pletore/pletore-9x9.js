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


    design.addPosition("a9", [0, 1, 9, 0]);
    design.addPosition("b9", [-1, 1, 9, 0]);
    design.addPosition("c9", [-1, 1, 9, 0]);
    design.addPosition("d9", [-1, 1, 9, 0]);
    design.addPosition("e9", [-1, 1, 9, 0]);
    design.addPosition("f9", [-1, 1, 9, 0]);
    design.addPosition("g9", [-1, 1, 9, 0]);
    design.addPosition("h9", [-1, 1, 9, 0]);
    design.addPosition("i9", [-1, 0, 9, 0]);
    design.addPosition("a8", [0, 1, 9, -9]);
    design.addPosition("b8", [-1, 1, 9, -9]);
    design.addPosition("c8", [-1, 1, 9, -9]);
    design.addPosition("d8", [-1, 1, 9, -9]);
    design.addPosition("e8", [-1, 1, 9, -9]);
    design.addPosition("f8", [-1, 1, 9, -9]);
    design.addPosition("g8", [-1, 1, 9, -9]);
    design.addPosition("h8", [-1, 1, 9, -9]);
    design.addPosition("i8", [-1, 0, 9, -9]);
    design.addPosition("a7", [0, 1, 9, -9]);
    design.addPosition("b7", [-1, 1, 9, -9]);
    design.addPosition("c7", [-1, 1, 9, -9]);
    design.addPosition("d7", [-1, 1, 9, -9]);
    design.addPosition("e7", [-1, 1, 9, -9]);
    design.addPosition("f7", [-1, 1, 9, -9]);
    design.addPosition("g7", [-1, 1, 9, -9]);
    design.addPosition("h7", [-1, 1, 9, -9]);
    design.addPosition("i7", [-1, 0, 9, -9]);
    design.addPosition("a6", [0, 1, 9, -9]);
    design.addPosition("b6", [-1, 1, 9, -9]);
    design.addPosition("c6", [-1, 1, 9, -9]);
    design.addPosition("d6", [-1, 1, 9, -9]);
    design.addPosition("e6", [-1, 1, 9, -9]);
    design.addPosition("f6", [-1, 1, 9, -9]);
    design.addPosition("g6", [-1, 1, 9, -9]);
    design.addPosition("h6", [-1, 1, 9, -9]);
    design.addPosition("i6", [-1, 0, 9, -9]);
    design.addPosition("a5", [0, 1, 9, -9]);
    design.addPosition("b5", [-1, 1, 9, -9]);
    design.addPosition("c5", [-1, 1, 9, -9]);
    design.addPosition("d5", [-1, 1, 9, -9]);
    design.addPosition("e5", [-1, 1, 9, -9]);
    design.addPosition("f5", [-1, 1, 9, -9]);
    design.addPosition("g5", [-1, 1, 9, -9]);
    design.addPosition("h5", [-1, 1, 9, -9]);
    design.addPosition("i5", [-1, 0, 9, -9]);
    design.addPosition("a4", [0, 1, 9, -9]);
    design.addPosition("b4", [-1, 1, 9, -9]);
    design.addPosition("c4", [-1, 1, 9, -9]);
    design.addPosition("d4", [-1, 1, 9, -9]);
    design.addPosition("e4", [-1, 1, 9, -9]);
    design.addPosition("f4", [-1, 1, 9, -9]);
    design.addPosition("g4", [-1, 1, 9, -9]);
    design.addPosition("h4", [-1, 1, 9, -9]);
    design.addPosition("i4", [-1, 0, 9, -9]);
    design.addPosition("a3", [0, 1, 9, -9]);
    design.addPosition("b3", [-1, 1, 9, -9]);
    design.addPosition("c3", [-1, 1, 9, -9]);
    design.addPosition("d3", [-1, 1, 9, -9]);
    design.addPosition("e3", [-1, 1, 9, -9]);
    design.addPosition("f3", [-1, 1, 9, -9]);
    design.addPosition("g3", [-1, 1, 9, -9]);
    design.addPosition("h3", [-1, 1, 9, -9]);
    design.addPosition("i3", [-1, 0, 9, -9]);
    design.addPosition("a2", [0, 1, 9, -9]);
    design.addPosition("b2", [-1, 1, 9, -9]);
    design.addPosition("c2", [-1, 1, 9, -9]);
    design.addPosition("d2", [-1, 1, 9, -9]);
    design.addPosition("e2", [-1, 1, 9, -9]);
    design.addPosition("f2", [-1, 1, 9, -9]);
    design.addPosition("g2", [-1, 1, 9, -9]);
    design.addPosition("h2", [-1, 1, 9, -9]);
    design.addPosition("i2", [-1, 0, 9, -9]);
    design.addPosition("a1", [0, 1, 0, -9]);
    design.addPosition("b1", [-1, 1, 0, -9]);
    design.addPosition("c1", [-1, 1, 0, -9]);
    design.addPosition("d1", [-1, 1, 0, -9]);
    design.addPosition("e1", [-1, 1, 0, -9]);
    design.addPosition("f1", [-1, 1, 0, -9]);
    design.addPosition("g1", [-1, 1, 0, -9]);
    design.addPosition("h1", [-1, 1, 0, -9]);
    design.addPosition("i1", [-1, 0, 0, -9]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [81]);
    design.addZone("button-zone", 1, [81]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/9x9/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/9x9/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/9x9/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a9", 48, 6, 42, 42);
    view.defPosition("b9", 90, 6, 42, 42);
    view.defPosition("c9", 132, 6, 42, 42);
    view.defPosition("d9", 174, 6, 42, 42);
    view.defPosition("e9", 216, 6, 42, 42);
    view.defPosition("f9", 258, 6, 42, 42);
    view.defPosition("g9", 300, 6, 42, 42);
    view.defPosition("h9", 342, 6, 42, 42);
    view.defPosition("i9", 384, 6, 42, 42);
    view.defPosition("a8", 48, 48, 42, 42);
    view.defPosition("b8", 90, 48, 42, 42);
    view.defPosition("c8", 132, 48, 42, 42);
    view.defPosition("d8", 174, 48, 42, 42);
    view.defPosition("e8", 216, 48, 42, 42);
    view.defPosition("f8", 258, 48, 42, 42);
    view.defPosition("g8", 300, 48, 42, 42);
    view.defPosition("h8", 342, 48, 42, 42);
    view.defPosition("i8", 384, 48, 42, 42);
    view.defPosition("a7", 48, 90, 42, 42);
    view.defPosition("b7", 90, 90, 42, 42);
    view.defPosition("c7", 132, 90, 42, 42);
    view.defPosition("d7", 174, 90, 42, 42);
    view.defPosition("e7", 216, 90, 42, 42);
    view.defPosition("f7", 258, 90, 42, 42);
    view.defPosition("g7", 300, 90, 42, 42);
    view.defPosition("h7", 342, 90, 42, 42);
    view.defPosition("i7", 384, 90, 42, 42);
    view.defPosition("a6", 48, 132, 42, 42);
    view.defPosition("b6", 90, 132, 42, 42);
    view.defPosition("c6", 132, 132, 42, 42);
    view.defPosition("d6", 174, 132, 42, 42);
    view.defPosition("e6", 216, 132, 42, 42);
    view.defPosition("f6", 258, 132, 42, 42);
    view.defPosition("g6", 300, 132, 42, 42);
    view.defPosition("h6", 342, 132, 42, 42);
    view.defPosition("i6", 384, 132, 42, 42);
    view.defPosition("a5", 48, 174, 42, 42);
    view.defPosition("b5", 90, 174, 42, 42);
    view.defPosition("c5", 132, 174, 42, 42);
    view.defPosition("d5", 174, 174, 42, 42);
    view.defPosition("e5", 216, 174, 42, 42);
    view.defPosition("f5", 258, 174, 42, 42);
    view.defPosition("g5", 300, 174, 42, 42);
    view.defPosition("h5", 342, 174, 42, 42);
    view.defPosition("i5", 384, 174, 42, 42);
    view.defPosition("a4", 48, 216, 42, 42);
    view.defPosition("b4", 90, 216, 42, 42);
    view.defPosition("c4", 132, 216, 42, 42);
    view.defPosition("d4", 174, 216, 42, 42);
    view.defPosition("e4", 216, 216, 42, 42);
    view.defPosition("f4", 258, 216, 42, 42);
    view.defPosition("g4", 300, 216, 42, 42);
    view.defPosition("h4", 342, 216, 42, 42);
    view.defPosition("i4", 384, 216, 42, 42);
    view.defPosition("a3", 48, 258, 42, 42);
    view.defPosition("b3", 90, 258, 42, 42);
    view.defPosition("c3", 132, 258, 42, 42);
    view.defPosition("d3", 174, 258, 42, 42);
    view.defPosition("e3", 216, 258, 42, 42);
    view.defPosition("f3", 258, 258, 42, 42);
    view.defPosition("g3", 300, 258, 42, 42);
    view.defPosition("h3", 342, 258, 42, 42);
    view.defPosition("i3", 384, 258, 42, 42);
    view.defPosition("a2", 48, 300, 42, 42);
    view.defPosition("b2", 90, 300, 42, 42);
    view.defPosition("c2", 132, 300, 42, 42);
    view.defPosition("d2", 174, 300, 42, 42);
    view.defPosition("e2", 216, 300, 42, 42);
    view.defPosition("f2", 258, 300, 42, 42);
    view.defPosition("g2", 300, 300, 42, 42);
    view.defPosition("h2", 342, 300, 42, 42);
    view.defPosition("i2", 384, 300, 42, 42);
    view.defPosition("a1", 48, 342, 42, 42);
    view.defPosition("b1", 90, 342, 42, 42);
    view.defPosition("c1", 132, 342, 42, 42);
    view.defPosition("d1", 174, 342, 42, 42);
    view.defPosition("e1", 216, 342, 42, 42);
    view.defPosition("f1", 258, 342, 42, 42);
    view.defPosition("g1", 300, 342, 42, 42);
    view.defPosition("h1", 342, 342, 42, 42);
    view.defPosition("i1", 384, 342, 42, 42);
    view.defPosition("btn", 6, 384, 41, 41);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
