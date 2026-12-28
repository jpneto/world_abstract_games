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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("pass-turn", "forced");		//	to kick in when all legal moves are passes anyway
    design.checkVersion("notubytu-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5, 6, 7]);
    design.addTurn(1, [0]);		//	0	Black 'swap'
    design.addTurn(2, [0]);		//	1	White swap
    design.addTurn(1, [3]);		//	2	Black capt
    design.addTurn(2, [3]);		//	3	White capt
    design.repeatMark();
    design.addTurn(1, [1,2]);	//	4	Black place,pass
    design.addTurn(2, [1,2]);	//	5	White place,pass


    design.addPosition("a9", [0, 1, 9, 0, 0, 10, 0, 0]);
    design.addPosition("b9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("c9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("d9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("e9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("f9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("g9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("h9", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("i9", [-1, 0, 9, 0, 0, 0, 8, 0]);
    design.addPosition("a8", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i8", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a7", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i7", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a6", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i6", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a5", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i5", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a4", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i4", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a3", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i3", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a2", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i2", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a1", [0, 1, 0, -8, -9, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("c1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("d1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("e1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("f1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("g1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("h1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("i1", [-1, 0, 0, 0, -9, 0, 0, -10]);


    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addDrop(0, 2, [], 2);
    design.addDrop(0, 3, [], 3);

//    design.reserve("Black", "Stone", 200);
//    design.reserve("White", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");
Dagaz.View.loadImg( "CaptureMarker", "images/capturemarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("CaptureMarker", "Ko");		//	use ko facility to mark possible captures
 
    view.defPosition("a9", 33, 21, 42, 42);
    view.defPosition("b9", 75, 21, 42, 42);
    view.defPosition("c9", 117, 21, 42, 42);
    view.defPosition("d9", 159, 21, 42, 42);
    view.defPosition("e9", 201, 21, 42, 42);
    view.defPosition("f9", 243, 21, 42, 42);
    view.defPosition("g9", 285, 21, 42, 42);
    view.defPosition("h9", 327, 21, 42, 42);
    view.defPosition("i9", 369, 21, 42, 42);
    view.defPosition("a8", 33, 63, 42, 42);
    view.defPosition("b8", 75, 63, 42, 42);
    view.defPosition("c8", 117, 63, 42, 42);
    view.defPosition("d8", 159, 63, 42, 42);
    view.defPosition("e8", 201, 63, 42, 42);
    view.defPosition("f8", 243, 63, 42, 42);
    view.defPosition("g8", 285, 63, 42, 42);
    view.defPosition("h8", 327, 63, 42, 42);
    view.defPosition("i8", 369, 63, 42, 42);
    view.defPosition("a7", 33, 105, 42, 42);
    view.defPosition("b7", 75, 105, 42, 42);
    view.defPosition("c7", 117, 105, 42, 42);
    view.defPosition("d7", 159, 105, 42, 42);
    view.defPosition("e7", 201, 105, 42, 42);
    view.defPosition("f7", 243, 105, 42, 42);
    view.defPosition("g7", 285, 105, 42, 42);
    view.defPosition("h7", 327, 105, 42, 42);
    view.defPosition("i7", 369, 105, 42, 42);
    view.defPosition("a6", 33, 147, 42, 42);
    view.defPosition("b6", 75, 147, 42, 42);
    view.defPosition("c6", 117, 147, 42, 42);
    view.defPosition("d6", 159, 147, 42, 42);
    view.defPosition("e6", 201, 147, 42, 42);
    view.defPosition("f6", 243, 147, 42, 42);
    view.defPosition("g6", 285, 147, 42, 42);
    view.defPosition("h6", 327, 147, 42, 42);
    view.defPosition("i6", 369, 147, 42, 42);
    view.defPosition("a5", 33, 189, 42, 42);
    view.defPosition("b5", 75, 189, 42, 42);
    view.defPosition("c5", 117, 189, 42, 42);
    view.defPosition("d5", 159, 189, 42, 42);
    view.defPosition("e5", 201, 189, 42, 42);
    view.defPosition("f5", 243, 189, 42, 42);
    view.defPosition("g5", 285, 189, 42, 42);
    view.defPosition("h5", 327, 189, 42, 42);
    view.defPosition("i5", 369, 189, 42, 42);
    view.defPosition("a4", 33, 231, 42, 42);
    view.defPosition("b4", 75, 231, 42, 42);
    view.defPosition("c4", 117, 231, 42, 42);
    view.defPosition("d4", 159, 231, 42, 42);
    view.defPosition("e4", 201, 231, 42, 42);
    view.defPosition("f4", 243, 231, 42, 42);
    view.defPosition("g4", 285, 231, 42, 42);
    view.defPosition("h4", 327, 231, 42, 42);
    view.defPosition("i4", 369, 231, 42, 42);
    view.defPosition("a3", 33, 273, 42, 42);
    view.defPosition("b3", 75, 273, 42, 42);
    view.defPosition("c3", 117, 273, 42, 42);
    view.defPosition("d3", 159, 273, 42, 42);
    view.defPosition("e3", 201, 273, 42, 42);
    view.defPosition("f3", 243, 273, 42, 42);
    view.defPosition("g3", 285, 273, 42, 42);
    view.defPosition("h3", 327, 273, 42, 42);
    view.defPosition("i3", 369, 273, 42, 42);
    view.defPosition("a2", 33, 315, 42, 42);
    view.defPosition("b2", 75, 315, 42, 42);
    view.defPosition("c2", 117, 315, 42, 42);
    view.defPosition("d2", 159, 315, 42, 42);
    view.defPosition("e2", 201, 315, 42, 42);
    view.defPosition("f2", 243, 315, 42, 42);
    view.defPosition("g2", 285, 315, 42, 42);
    view.defPosition("h2", 327, 315, 42, 42);
    view.defPosition("i2", 369, 315, 42, 42);
    view.defPosition("a1", 33, 357, 42, 42);
    view.defPosition("b1", 75, 357, 42, 42);
    view.defPosition("c1", 117, 357, 42, 42);
    view.defPosition("d1", 159, 357, 42, 42);
    view.defPosition("e1", 201, 357, 42, 42);
    view.defPosition("f1", 243, 357, 42, 42);
    view.defPosition("g1", 285, 357, 42, 42);
    view.defPosition("h1", 327, 357, 42, 42);
    view.defPosition("i1", 369, 357, 42, 42);
}
