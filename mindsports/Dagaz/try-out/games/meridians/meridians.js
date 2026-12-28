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
    design.checkVersion("show-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("meridians-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Light", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("Dark", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [1]);
    design.addTurn(2, [1]);
    design.addTurn(1, [2]);
    design.addTurn(2, [2]);
    design.repeatMark();
    design.addTurn(1, [0]);
    design.addTurn(2, [0]);


    design.addPosition("l12", [13, 0, 0, 1, 0, 12]);
    design.addPosition("k12", [13, 0, 0, 1, -1, 12]);
    design.addPosition("j12", [13, 0, 0, 1, -1, 12]);
    design.addPosition("i12", [13, 0, 0, 1, -1, 12]);
    design.addPosition("h12", [13, 0, 0, 1, -1, 12]);
    design.addPosition("g12", [13, 0, 0, 1, -1, 12]);
    design.addPosition("f12", [13, 0, 0, 0, -1, 12]);
    design.addPosition("e12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l11", [13, -12, 0, 1, 0, 12]);
    design.addPosition("k11", [13, -12, -13, 1, -1, 12]);
    design.addPosition("j11", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i11", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h11", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g11", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f11", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e11", [13, 0, -13, 0, -1, 12]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l10", [13, -12, 0, 1, 0, 12]);
    design.addPosition("k10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("j10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e10", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d10", [13, 0, -13, 0, -1, 12]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l9", [13, -12, 0, 1, 0, 12]);
    design.addPosition("k9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("j9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d9", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c9", [13, 0, -13, 0, -1, 12]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l8", [13, -12, 0, 1, 0, 12]);
    design.addPosition("k8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("j8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c8", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b8", [13, 0, -13, 0, -1, 12]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l7", [13, -12, 0, 1, 0, 12]);
    design.addPosition("k7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("j7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b7", [13, -12, -13, 1, -1, 12]);
    design.addPosition("a7", [0, 0, -13, 0, -1, 12]);
    design.addPosition("l6", [13, -12, 0, 1, 0, 0]);
    design.addPosition("k6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("j6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b6", [13, -12, -13, 1, -1, 12]);
    design.addPosition("a6", [0, -12, -13, 0, -1, 12]);
    design.addPosition("l5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k5", [13, -12, -13, 1, 0, 0]);
    design.addPosition("j5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("i5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b5", [13, -12, -13, 1, -1, 12]);
    design.addPosition("a5", [0, -12, -13, 0, -1, 12]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [13, -12, -13, 1, 0, 0]);
    design.addPosition("i4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("h4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b4", [13, -12, -13, 1, -1, 12]);
    design.addPosition("a4", [0, -12, -13, 0, -1, 12]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [13, -12, -13, 1, 0, 0]);
    design.addPosition("h3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("g3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b3", [13, -12, -13, 1, -1, 12]);
    design.addPosition("a3", [0, -12, -13, 0, -1, 12]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [13, -12, -13, 1, 0, 0]);
    design.addPosition("g2", [13, -12, -13, 1, -1, 12]);
    design.addPosition("f2", [13, -12, -13, 1, -1, 12]);
    design.addPosition("e2", [13, -12, -13, 1, -1, 12]);
    design.addPosition("d2", [13, -12, -13, 1, -1, 12]);
    design.addPosition("c2", [13, -12, -13, 1, -1, 12]);
    design.addPosition("b2", [13, -12, -13, 1, -1, 12]);
    design.addPosition("a2", [0, -12, -13, 0, -1, 12]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, -12, -13, 1, 0, 0]);
    design.addPosition("f1", [0, -12, -13, 1, -1, 0]);
    design.addPosition("e1", [0, -12, -13, 1, -1, 0]);
    design.addPosition("d1", [0, -12, -13, 1, -1, 0]);
    design.addPosition("c1", [0, -12, -13, 1, -1, 0]);
    design.addPosition("b1", [0, -12, -13, 1, -1, 0]);
    design.addPosition("a1", [0, -12, -13, 0, -1, 0]);

    design.addZone("board-zone", 2, [0, 12, 1, 24, 13, 2, 36, 25, 14, 3, 48, 37, 26, 15, 4, 60, 49, 38, 27, 16, 5, 72, 61, 50, 39, 28, 17, 6, 73, 62, 51, 40, 29, 18, 85, 74, 63, 52, 41, 30, 19, 86, 75, 64, 53, 42, 31, 98, 87, 76, 65, 54, 43, 32, 99, 88, 77, 66, 55, 44, 111, 100, 89, 78, 67, 56, 45, 112, 101, 90, 79, 68, 57, 124, 113, 102, 91, 80, 69, 58, 125, 114, 103, 92, 81, 70, 137, 126, 115, 104, 93, 82, 71, 138, 127, 116, 105, 94, 83, 139, 128, 117, 106, 95, 140, 129, 118, 107, 141, 130, 119, 142, 131, 143]);
    design.addZone("board-zone", 1, [0, 12, 1, 24, 13, 2, 36, 25, 14, 3, 48, 37, 26, 15, 4, 60, 49, 38, 27, 16, 5, 72, 61, 50, 39, 28, 17, 6, 73, 62, 51, 40, 29, 18, 85, 74, 63, 52, 41, 30, 19, 86, 75, 64, 53, 42, 31, 98, 87, 76, 65, 54, 43, 32, 99, 88, 77, 66, 55, 44, 111, 100, 89, 78, 67, 56, 45, 112, 101, 90, 79, 68, 57, 124, 113, 102, 91, 80, 69, 58, 125, 114, 103, 92, 81, 70, 137, 126, 115, 104, 93, 82, 71, 138, 127, 116, 105, 94, 83, 139, 128, 117, 106, 95, 140, 129, 118, 107, 141, 130, 119, 142, 131, 143]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 0, [], 1);
    design.addDrop(0, 0, [], 2);

//    design.reserve("Light", "Stone", 200);
//    design.reserve("Dark", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("LightStone", "Light Stone");
    view.defPiece("DarkStone", "Dark Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("l12", 202, 30, 28, 16);
    view.defPosition("k12", 230, 46, 28, 16);
    view.defPosition("j12", 258, 62, 28, 16);
    view.defPosition("i12", 286, 78, 28, 16);
    view.defPosition("h12", 314, 94, 28, 16);
    view.defPosition("g12", 342, 110, 28, 16);
    view.defPosition("f12", 370, 126, 28, 16);
    view.defPosition("e12", 398, 142, 28, 16);
    view.defPosition("d12", 426, 158, 28, 16);
    view.defPosition("c12", 454, 174, 28, 16);
    view.defPosition("b12", 482, 190, 28, 16);
    view.defPosition("a12", 510, 206, 28, 16);
    view.defPosition("l11", 174, 46, 28, 16);
    view.defPosition("k11", 202, 62, 28, 16);
    view.defPosition("j11", 230, 78, 28, 16);
    view.defPosition("i11", 258, 94, 28, 16);
    view.defPosition("h11", 286, 110, 28, 16);
    view.defPosition("g11", 314, 126, 28, 16);
    view.defPosition("f11", 342, 142, 28, 16);
    view.defPosition("e11", 370, 158, 28, 16);
    view.defPosition("d11", 398, 174, 28, 16);
    view.defPosition("c11", 426, 190, 28, 16);
    view.defPosition("b11", 454, 206, 28, 16);
    view.defPosition("a11", 482, 222, 28, 16);
    view.defPosition("l10", 146, 62, 28, 16);
    view.defPosition("k10", 174, 78, 28, 16);
    view.defPosition("j10", 202, 94, 28, 16);
    view.defPosition("i10", 230, 110, 28, 16);
    view.defPosition("h10", 258, 126, 28, 16);
    view.defPosition("g10", 286, 142, 28, 16);
    view.defPosition("f10", 314, 158, 28, 16);
    view.defPosition("e10", 342, 174, 28, 16);
    view.defPosition("d10", 370, 190, 28, 16);
    view.defPosition("c10", 398, 206, 28, 16);
    view.defPosition("b10", 426, 222, 28, 16);
    view.defPosition("a10", 454, 238, 28, 16);
    view.defPosition("l9", 118, 78, 28, 16);
    view.defPosition("k9", 146, 94, 28, 16);
    view.defPosition("j9", 174, 110, 28, 16);
    view.defPosition("i9", 202, 126, 28, 16);
    view.defPosition("h9", 230, 142, 28, 16);
    view.defPosition("g9", 258, 158, 28, 16);
    view.defPosition("f9", 286, 174, 28, 16);
    view.defPosition("e9", 314, 190, 28, 16);
    view.defPosition("d9", 342, 206, 28, 16);
    view.defPosition("c9", 370, 222, 28, 16);
    view.defPosition("b9", 398, 238, 28, 16);
    view.defPosition("a9", 426, 254, 28, 16);
    view.defPosition("l8", 90, 94, 28, 16);
    view.defPosition("k8", 118, 110, 28, 16);
    view.defPosition("j8", 146, 126, 28, 16);
    view.defPosition("i8", 174, 142, 28, 16);
    view.defPosition("h8", 202, 158, 28, 16);
    view.defPosition("g8", 230, 174, 28, 16);
    view.defPosition("f8", 258, 190, 28, 16);
    view.defPosition("e8", 286, 206, 28, 16);
    view.defPosition("d8", 314, 222, 28, 16);
    view.defPosition("c8", 342, 238, 28, 16);
    view.defPosition("b8", 370, 254, 28, 16);
    view.defPosition("a8", 398, 270, 28, 16);
    view.defPosition("l7", 62, 110, 28, 16);
    view.defPosition("k7", 90, 126, 28, 16);
    view.defPosition("j7", 118, 142, 28, 16);
    view.defPosition("i7", 146, 158, 28, 16);
    view.defPosition("h7", 174, 174, 28, 16);
    view.defPosition("g7", 202, 190, 28, 16);
    view.defPosition("f7", 230, 206, 28, 16);
    view.defPosition("e7", 258, 222, 28, 16);
    view.defPosition("d7", 286, 238, 28, 16);
    view.defPosition("c7", 314, 254, 28, 16);
    view.defPosition("b7", 342, 270, 28, 16);
    view.defPosition("a7", 370, 286, 28, 16);
    view.defPosition("l6", 34, 126, 28, 16);
    view.defPosition("k6", 62, 142, 28, 16);
    view.defPosition("j6", 90, 158, 28, 16);
    view.defPosition("i6", 118, 174, 28, 16);
    view.defPosition("h6", 146, 190, 28, 16);
    view.defPosition("g6", 174, 206, 28, 16);
    view.defPosition("f6", 202, 222, 28, 16);
    view.defPosition("e6", 230, 238, 28, 16);
    view.defPosition("d6", 258, 254, 28, 16);
    view.defPosition("c6", 286, 270, 28, 16);
    view.defPosition("b6", 314, 286, 28, 16);
    view.defPosition("a6", 342, 302, 28, 16);
    view.defPosition("l5", 6, 142, 28, 16);
    view.defPosition("k5", 34, 158, 28, 16);
    view.defPosition("j5", 62, 174, 28, 16);
    view.defPosition("i5", 90, 190, 28, 16);
    view.defPosition("h5", 118, 206, 28, 16);
    view.defPosition("g5", 146, 222, 28, 16);
    view.defPosition("f5", 174, 238, 28, 16);
    view.defPosition("e5", 202, 254, 28, 16);
    view.defPosition("d5", 230, 270, 28, 16);
    view.defPosition("c5", 258, 286, 28, 16);
    view.defPosition("b5", 286, 302, 28, 16);
    view.defPosition("a5", 314, 318, 28, 16);
    view.defPosition("l4", -22, 158, 28, 16);
    view.defPosition("k4", 6, 174, 28, 16);
    view.defPosition("j4", 34, 190, 28, 16);
    view.defPosition("i4", 62, 206, 28, 16);
    view.defPosition("h4", 90, 222, 28, 16);
    view.defPosition("g4", 118, 238, 28, 16);
    view.defPosition("f4", 146, 254, 28, 16);
    view.defPosition("e4", 174, 270, 28, 16);
    view.defPosition("d4", 202, 286, 28, 16);
    view.defPosition("c4", 230, 302, 28, 16);
    view.defPosition("b4", 258, 318, 28, 16);
    view.defPosition("a4", 286, 334, 28, 16);
    view.defPosition("l3", -50, 174, 28, 16);
    view.defPosition("k3", -22, 190, 28, 16);
    view.defPosition("j3", 6, 206, 28, 16);
    view.defPosition("i3", 34, 222, 28, 16);
    view.defPosition("h3", 62, 238, 28, 16);
    view.defPosition("g3", 90, 254, 28, 16);
    view.defPosition("f3", 118, 270, 28, 16);
    view.defPosition("e3", 146, 286, 28, 16);
    view.defPosition("d3", 174, 302, 28, 16);
    view.defPosition("c3", 202, 318, 28, 16);
    view.defPosition("b3", 230, 334, 28, 16);
    view.defPosition("a3", 258, 350, 28, 16);
    view.defPosition("l2", -78, 190, 28, 16);
    view.defPosition("k2", -50, 206, 28, 16);
    view.defPosition("j2", -22, 222, 28, 16);
    view.defPosition("i2", 6, 238, 28, 16);
    view.defPosition("h2", 34, 254, 28, 16);
    view.defPosition("g2", 62, 270, 28, 16);
    view.defPosition("f2", 90, 286, 28, 16);
    view.defPosition("e2", 118, 302, 28, 16);
    view.defPosition("d2", 146, 318, 28, 16);
    view.defPosition("c2", 174, 334, 28, 16);
    view.defPosition("b2", 202, 350, 28, 16);
    view.defPosition("a2", 230, 366, 28, 16);
    view.defPosition("l1", -106, 206, 28, 16);
    view.defPosition("k1", -78, 222, 28, 16);
    view.defPosition("j1", -50, 238, 28, 16);
    view.defPosition("i1", -22, 254, 28, 16);
    view.defPosition("h1", 6, 270, 28, 16);
    view.defPosition("g1", 34, 286, 28, 16);
    view.defPosition("f1", 62, 302, 28, 16);
    view.defPosition("e1", 90, 318, 28, 16);
    view.defPosition("d1", 118, 334, 28, 16);
    view.defPosition("c1", 146, 350, 28, 16);
    view.defPosition("b1", 174, 366, 28, 16);
    view.defPosition("a1", 202, 382, 28, 16);
}
