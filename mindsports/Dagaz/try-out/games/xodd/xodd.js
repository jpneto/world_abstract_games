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
    design.checkVersion("pass-turn", "false");		//	handled myself
    design.checkVersion("show-drops", "true");
    design.checkVersion("xodd-invariant", "true");
    design.checkVersion("xodd-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("Black", [1, 0, 3, 2]);
    design.addPlayer("White", [0, 1, 2, 3]);
    design.addTurn(1);
    design.repeatMark();
    design.addTurn(2, [0]);
    design.addTurn(2);
    design.addTurn(1, [0]);
    design.addTurn(1);


    design.addPosition("a11", [0, 1, 11, 0]);
    design.addPosition("b11", [-1, 1, 11, 0]);
    design.addPosition("c11", [-1, 1, 11, 0]);
    design.addPosition("d11", [-1, 1, 11, 0]);
    design.addPosition("e11", [-1, 1, 11, 0]);
    design.addPosition("f11", [-1, 1, 11, 0]);
    design.addPosition("g11", [-1, 1, 11, 0]);
    design.addPosition("h11", [-1, 1, 11, 0]);
    design.addPosition("i11", [-1, 1, 11, 0]);
    design.addPosition("j11", [-1, 1, 11, 0]);
    design.addPosition("k11", [-1, 0, 11, 0]);
    design.addPosition("a10", [0, 1, 11, -11]);
    design.addPosition("b10", [-1, 1, 11, -11]);
    design.addPosition("c10", [-1, 1, 11, -11]);
    design.addPosition("d10", [-1, 1, 11, -11]);
    design.addPosition("e10", [-1, 1, 11, -11]);
    design.addPosition("f10", [-1, 1, 11, -11]);
    design.addPosition("g10", [-1, 1, 11, -11]);
    design.addPosition("h10", [-1, 1, 11, -11]);
    design.addPosition("i10", [-1, 1, 11, -11]);
    design.addPosition("j10", [-1, 1, 11, -11]);
    design.addPosition("k10", [-1, 0, 11, -11]);
    design.addPosition("a9", [0, 1, 11, -11]);
    design.addPosition("b9", [-1, 1, 11, -11]);
    design.addPosition("c9", [-1, 1, 11, -11]);
    design.addPosition("d9", [-1, 1, 11, -11]);
    design.addPosition("e9", [-1, 1, 11, -11]);
    design.addPosition("f9", [-1, 1, 11, -11]);
    design.addPosition("g9", [-1, 1, 11, -11]);
    design.addPosition("h9", [-1, 1, 11, -11]);
    design.addPosition("i9", [-1, 1, 11, -11]);
    design.addPosition("j9", [-1, 1, 11, -11]);
    design.addPosition("k9", [-1, 0, 11, -11]);
    design.addPosition("a8", [0, 1, 11, -11]);
    design.addPosition("b8", [-1, 1, 11, -11]);
    design.addPosition("c8", [-1, 1, 11, -11]);
    design.addPosition("d8", [-1, 1, 11, -11]);
    design.addPosition("e8", [-1, 1, 11, -11]);
    design.addPosition("f8", [-1, 1, 11, -11]);
    design.addPosition("g8", [-1, 1, 11, -11]);
    design.addPosition("h8", [-1, 1, 11, -11]);
    design.addPosition("i8", [-1, 1, 11, -11]);
    design.addPosition("j8", [-1, 1, 11, -11]);
    design.addPosition("k8", [-1, 0, 11, -11]);
    design.addPosition("a7", [0, 1, 11, -11]);
    design.addPosition("b7", [-1, 1, 11, -11]);
    design.addPosition("c7", [-1, 1, 11, -11]);
    design.addPosition("d7", [-1, 1, 11, -11]);
    design.addPosition("e7", [-1, 1, 11, -11]);
    design.addPosition("f7", [-1, 1, 11, -11]);
    design.addPosition("g7", [-1, 1, 11, -11]);
    design.addPosition("h7", [-1, 1, 11, -11]);
    design.addPosition("i7", [-1, 1, 11, -11]);
    design.addPosition("j7", [-1, 1, 11, -11]);
    design.addPosition("k7", [-1, 0, 11, -11]);
    design.addPosition("a6", [0, 1, 11, -11]);
    design.addPosition("b6", [-1, 1, 11, -11]);
    design.addPosition("c6", [-1, 1, 11, -11]);
    design.addPosition("d6", [-1, 1, 11, -11]);
    design.addPosition("e6", [-1, 1, 11, -11]);
    design.addPosition("f6", [-1, 1, 11, -11]);
    design.addPosition("g6", [-1, 1, 11, -11]);
    design.addPosition("h6", [-1, 1, 11, -11]);
    design.addPosition("i6", [-1, 1, 11, -11]);
    design.addPosition("j6", [-1, 1, 11, -11]);
    design.addPosition("k6", [-1, 0, 11, -11]);
    design.addPosition("a5", [0, 1, 11, -11]);
    design.addPosition("b5", [-1, 1, 11, -11]);
    design.addPosition("c5", [-1, 1, 11, -11]);
    design.addPosition("d5", [-1, 1, 11, -11]);
    design.addPosition("e5", [-1, 1, 11, -11]);
    design.addPosition("f5", [-1, 1, 11, -11]);
    design.addPosition("g5", [-1, 1, 11, -11]);
    design.addPosition("h5", [-1, 1, 11, -11]);
    design.addPosition("i5", [-1, 1, 11, -11]);
    design.addPosition("j5", [-1, 1, 11, -11]);
    design.addPosition("k5", [-1, 0, 11, -11]);
    design.addPosition("a4", [0, 1, 11, -11]);
    design.addPosition("b4", [-1, 1, 11, -11]);
    design.addPosition("c4", [-1, 1, 11, -11]);
    design.addPosition("d4", [-1, 1, 11, -11]);
    design.addPosition("e4", [-1, 1, 11, -11]);
    design.addPosition("f4", [-1, 1, 11, -11]);
    design.addPosition("g4", [-1, 1, 11, -11]);
    design.addPosition("h4", [-1, 1, 11, -11]);
    design.addPosition("i4", [-1, 1, 11, -11]);
    design.addPosition("j4", [-1, 1, 11, -11]);
    design.addPosition("k4", [-1, 0, 11, -11]);
    design.addPosition("a3", [0, 1, 11, -11]);
    design.addPosition("b3", [-1, 1, 11, -11]);
    design.addPosition("c3", [-1, 1, 11, -11]);
    design.addPosition("d3", [-1, 1, 11, -11]);
    design.addPosition("e3", [-1, 1, 11, -11]);
    design.addPosition("f3", [-1, 1, 11, -11]);
    design.addPosition("g3", [-1, 1, 11, -11]);
    design.addPosition("h3", [-1, 1, 11, -11]);
    design.addPosition("i3", [-1, 1, 11, -11]);
    design.addPosition("j3", [-1, 1, 11, -11]);
    design.addPosition("k3", [-1, 0, 11, -11]);
    design.addPosition("a2", [0, 1, 11, -11]);
    design.addPosition("b2", [-1, 1, 11, -11]);
    design.addPosition("c2", [-1, 1, 11, -11]);
    design.addPosition("d2", [-1, 1, 11, -11]);
    design.addPosition("e2", [-1, 1, 11, -11]);
    design.addPosition("f2", [-1, 1, 11, -11]);
    design.addPosition("g2", [-1, 1, 11, -11]);
    design.addPosition("h2", [-1, 1, 11, -11]);
    design.addPosition("i2", [-1, 1, 11, -11]);
    design.addPosition("j2", [-1, 1, 11, -11]);
    design.addPosition("k2", [-1, 0, 11, -11]);
    design.addPosition("a1", [0, 1, 0, -11]);
    design.addPosition("b1", [-1, 1, 0, -11]);
    design.addPosition("c1", [-1, 1, 0, -11]);
    design.addPosition("d1", [-1, 1, 0, -11]);
    design.addPosition("e1", [-1, 1, 0, -11]);
    design.addPosition("f1", [-1, 1, 0, -11]);
    design.addPosition("g1", [-1, 1, 0, -11]);
    design.addPosition("h1", [-1, 1, 0, -11]);
    design.addPosition("i1", [-1, 1, 0, -11]);
    design.addPosition("j1", [-1, 1, 0, -11]);
    design.addPosition("k1", [-1, 0, 0, -11]);


    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);

    design.addPiece("Stone2", 1);
    design.addDrop(1, 0, [], 0);

 //   design.reserve("Black", "Stone", 200);
 //   design.reserve("Black", "Stone2", 200);
 //   design.reserve("White", "Stone", 200);
 //   design.reserve("White", "Stone2", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone2", "White Stone2");
    view.defPiece("BlackStone2", "Black Stone2");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a11", 47, 32, 32, 32);
    view.defPosition("b11", 79, 32, 32, 32);
    view.defPosition("c11", 111, 32, 32, 32);
    view.defPosition("d11", 143, 32, 32, 32);
    view.defPosition("e11", 175, 32, 32, 32);
    view.defPosition("f11", 207, 32, 32, 32);
    view.defPosition("g11", 239, 32, 32, 32);
    view.defPosition("h11", 271, 32, 32, 32);
    view.defPosition("i11", 303, 32, 32, 32);
    view.defPosition("j11", 335, 32, 32, 32);
    view.defPosition("k11", 367, 32, 32, 32);
    view.defPosition("a10", 47, 64, 32, 32);
    view.defPosition("b10", 79, 64, 32, 32);
    view.defPosition("c10", 111, 64, 32, 32);
    view.defPosition("d10", 143, 64, 32, 32);
    view.defPosition("e10", 175, 64, 32, 32);
    view.defPosition("f10", 207, 64, 32, 32);
    view.defPosition("g10", 239, 64, 32, 32);
    view.defPosition("h10", 271, 64, 32, 32);
    view.defPosition("i10", 303, 64, 32, 32);
    view.defPosition("j10", 335, 64, 32, 32);
    view.defPosition("k10", 367, 64, 32, 32);
    view.defPosition("a9", 47, 96, 32, 32);
    view.defPosition("b9", 79, 96, 32, 32);
    view.defPosition("c9", 111, 96, 32, 32);
    view.defPosition("d9", 143, 96, 32, 32);
    view.defPosition("e9", 175, 96, 32, 32);
    view.defPosition("f9", 207, 96, 32, 32);
    view.defPosition("g9", 239, 96, 32, 32);
    view.defPosition("h9", 271, 96, 32, 32);
    view.defPosition("i9", 303, 96, 32, 32);
    view.defPosition("j9", 335, 96, 32, 32);
    view.defPosition("k9", 367, 96, 32, 32);
    view.defPosition("a8", 47, 128, 32, 32);
    view.defPosition("b8", 79, 128, 32, 32);
    view.defPosition("c8", 111, 128, 32, 32);
    view.defPosition("d8", 143, 128, 32, 32);
    view.defPosition("e8", 175, 128, 32, 32);
    view.defPosition("f8", 207, 128, 32, 32);
    view.defPosition("g8", 239, 128, 32, 32);
    view.defPosition("h8", 271, 128, 32, 32);
    view.defPosition("i8", 303, 128, 32, 32);
    view.defPosition("j8", 335, 128, 32, 32);
    view.defPosition("k8", 367, 128, 32, 32);
    view.defPosition("a7", 47, 160, 32, 32);
    view.defPosition("b7", 79, 160, 32, 32);
    view.defPosition("c7", 111, 160, 32, 32);
    view.defPosition("d7", 143, 160, 32, 32);
    view.defPosition("e7", 175, 160, 32, 32);
    view.defPosition("f7", 207, 160, 32, 32);
    view.defPosition("g7", 239, 160, 32, 32);
    view.defPosition("h7", 271, 160, 32, 32);
    view.defPosition("i7", 303, 160, 32, 32);
    view.defPosition("j7", 335, 160, 32, 32);
    view.defPosition("k7", 367, 160, 32, 32);
    view.defPosition("a6", 47, 192, 32, 32);
    view.defPosition("b6", 79, 192, 32, 32);
    view.defPosition("c6", 111, 192, 32, 32);
    view.defPosition("d6", 143, 192, 32, 32);
    view.defPosition("e6", 175, 192, 32, 32);
    view.defPosition("f6", 207, 192, 32, 32);
    view.defPosition("g6", 239, 192, 32, 32);
    view.defPosition("h6", 271, 192, 32, 32);
    view.defPosition("i6", 303, 192, 32, 32);
    view.defPosition("j6", 335, 192, 32, 32);
    view.defPosition("k6", 367, 192, 32, 32);
    view.defPosition("a5", 47, 224, 32, 32);
    view.defPosition("b5", 79, 224, 32, 32);
    view.defPosition("c5", 111, 224, 32, 32);
    view.defPosition("d5", 143, 224, 32, 32);
    view.defPosition("e5", 175, 224, 32, 32);
    view.defPosition("f5", 207, 224, 32, 32);
    view.defPosition("g5", 239, 224, 32, 32);
    view.defPosition("h5", 271, 224, 32, 32);
    view.defPosition("i5", 303, 224, 32, 32);
    view.defPosition("j5", 335, 224, 32, 32);
    view.defPosition("k5", 367, 224, 32, 32);
    view.defPosition("a4", 47, 256, 32, 32);
    view.defPosition("b4", 79, 256, 32, 32);
    view.defPosition("c4", 111, 256, 32, 32);
    view.defPosition("d4", 143, 256, 32, 32);
    view.defPosition("e4", 175, 256, 32, 32);
    view.defPosition("f4", 207, 256, 32, 32);
    view.defPosition("g4", 239, 256, 32, 32);
    view.defPosition("h4", 271, 256, 32, 32);
    view.defPosition("i4", 303, 256, 32, 32);
    view.defPosition("j4", 335, 256, 32, 32);
    view.defPosition("k4", 367, 256, 32, 32);
    view.defPosition("a3", 47, 288, 32, 32);
    view.defPosition("b3", 79, 288, 32, 32);
    view.defPosition("c3", 111, 288, 32, 32);
    view.defPosition("d3", 143, 288, 32, 32);
    view.defPosition("e3", 175, 288, 32, 32);
    view.defPosition("f3", 207, 288, 32, 32);
    view.defPosition("g3", 239, 288, 32, 32);
    view.defPosition("h3", 271, 288, 32, 32);
    view.defPosition("i3", 303, 288, 32, 32);
    view.defPosition("j3", 335, 288, 32, 32);
    view.defPosition("k3", 367, 288, 32, 32);
    view.defPosition("a2", 47, 320, 32, 32);
    view.defPosition("b2", 79, 320, 32, 32);
    view.defPosition("c2", 111, 320, 32, 32);
    view.defPosition("d2", 143, 320, 32, 32);
    view.defPosition("e2", 175, 320, 32, 32);
    view.defPosition("f2", 207, 320, 32, 32);
    view.defPosition("g2", 239, 320, 32, 32);
    view.defPosition("h2", 271, 320, 32, 32);
    view.defPosition("i2", 303, 320, 32, 32);
    view.defPosition("j2", 335, 320, 32, 32);
    view.defPosition("k2", 367, 320, 32, 32);
    view.defPosition("a1", 47, 352, 32, 32);
    view.defPosition("b1", 79, 352, 32, 32);
    view.defPosition("c1", 111, 352, 32, 32);
    view.defPosition("d1", 143, 352, 32, 32);
    view.defPosition("e1", 175, 352, 32, 32);
    view.defPosition("f1", 207, 352, 32, 32);
    view.defPosition("g1", 239, 352, 32, 32);
    view.defPosition("h1", 271, 352, 32, 32);
    view.defPosition("i1", 303, 352, 32, 32);
    view.defPosition("j1", 335, 352, 32, 32);
    view.defPosition("k1", 367, 352, 32, 32);
}
