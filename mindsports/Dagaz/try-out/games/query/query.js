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
    design.checkVersion("show-drops", "true");
    design.checkVersion("query-invariant", "true");
    design.checkVersion("query-goal", "true");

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
    design.addTurn(1, [0]);
    design.addTurn(2);
    design.repeatMark();
    design.addTurn(1, [0]);
    design.addTurn(2, [0]);


    design.addPosition("a13", [0, 1, 13, 0, 0, 14, 0, 0]);
    design.addPosition("b13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("c13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("d13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("e13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("f13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("g13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("h13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("i13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("j13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("k13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("l13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("m13", [-1, 0, 13, 0, 0, 0, 12, 0]);
    design.addPosition("a12", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m12", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a11", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m11", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a10", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m10", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a9", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m9", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a8", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m8", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a7", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m7", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a6", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m6", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a5", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m5", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a4", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m4", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a3", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m3", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a2", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m2", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a1", [0, 1, 0, -12, -13, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("c1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("d1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("e1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("f1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("g1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("h1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("i1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("j1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("k1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("l1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("m1", [-1, 0, 0, 0, -13, 0, 0, -14]);

    design.addZone("start-zone", 2, [156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168]);
    design.addZone("start-zone", 1, [156, 143, 130, 117, 104, 91, 78, 65, 52, 39, 26, 13, 0]);
    design.addZone("stop-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    design.addZone("stop-zone", 1, [168, 155, 142, 129, 116, 103, 90, 77, 64, 51, 38, 25, 12]);
    design.addZone("c4-zone", 2, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 63, 65, 67, 69, 71, 73, 75, 77, 79, 81, 83, 85, 87, 89, 91, 93, 95, 97, 99, 101, 103, 105, 107, 109, 111, 113, 115, 117, 119, 121, 123, 125, 127, 129, 131, 133, 135, 137, 139, 141, 143, 145, 147, 149, 151, 153, 155, 157, 159, 161, 163, 165, 167]);
    design.addZone("c4-zone", 1, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 63, 65, 67, 69, 71, 73, 75, 77, 79, 81, 83, 85, 87, 89, 91, 93, 95, 97, 99, 101, 103, 105, 107, 109, 111, 113, 115, 117, 119, 121, 123, 125, 127, 129, 131, 133, 135, 137, 139, 141, 143, 145, 147, 149, 151, 153, 155, 157, 159, 161, 163, 165, 167]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);

//    design.reserve("Black", "Stone", 100);
//    design.reserve("White", "Stone", 100);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
 
    view.defPosition("a13", 19, 9, 31, 31);
    view.defPosition("b13", 50, 9, 31, 31);
    view.defPosition("c13", 81, 9, 31, 31);
    view.defPosition("d13", 112, 9, 31, 31);
    view.defPosition("e13", 143, 9, 31, 31);
    view.defPosition("f13", 174, 9, 31, 31);
    view.defPosition("g13", 205, 9, 31, 31);
    view.defPosition("h13", 236, 9, 31, 31);
    view.defPosition("i13", 267, 9, 31, 31);
    view.defPosition("j13", 298, 9, 31, 31);
    view.defPosition("k13", 329, 9, 31, 31);
    view.defPosition("l13", 360, 9, 31, 31);
    view.defPosition("m13", 391, 9, 31, 31);
    view.defPosition("a12", 19, 40, 31, 31);
    view.defPosition("b12", 50, 40, 31, 31);
    view.defPosition("c12", 81, 40, 31, 31);
    view.defPosition("d12", 112, 40, 31, 31);
    view.defPosition("e12", 143, 40, 31, 31);
    view.defPosition("f12", 174, 40, 31, 31);
    view.defPosition("g12", 205, 40, 31, 31);
    view.defPosition("h12", 236, 40, 31, 31);
    view.defPosition("i12", 267, 40, 31, 31);
    view.defPosition("j12", 298, 40, 31, 31);
    view.defPosition("k12", 329, 40, 31, 31);
    view.defPosition("l12", 360, 40, 31, 31);
    view.defPosition("m12", 391, 40, 31, 31);
    view.defPosition("a11", 19, 71, 31, 31);
    view.defPosition("b11", 50, 71, 31, 31);
    view.defPosition("c11", 81, 71, 31, 31);
    view.defPosition("d11", 112, 71, 31, 31);
    view.defPosition("e11", 143, 71, 31, 31);
    view.defPosition("f11", 174, 71, 31, 31);
    view.defPosition("g11", 205, 71, 31, 31);
    view.defPosition("h11", 236, 71, 31, 31);
    view.defPosition("i11", 267, 71, 31, 31);
    view.defPosition("j11", 298, 71, 31, 31);
    view.defPosition("k11", 329, 71, 31, 31);
    view.defPosition("l11", 360, 71, 31, 31);
    view.defPosition("m11", 391, 71, 31, 31);
    view.defPosition("a10", 19, 102, 31, 31);
    view.defPosition("b10", 50, 102, 31, 31);
    view.defPosition("c10", 81, 102, 31, 31);
    view.defPosition("d10", 112, 102, 31, 31);
    view.defPosition("e10", 143, 102, 31, 31);
    view.defPosition("f10", 174, 102, 31, 31);
    view.defPosition("g10", 205, 102, 31, 31);
    view.defPosition("h10", 236, 102, 31, 31);
    view.defPosition("i10", 267, 102, 31, 31);
    view.defPosition("j10", 298, 102, 31, 31);
    view.defPosition("k10", 329, 102, 31, 31);
    view.defPosition("l10", 360, 102, 31, 31);
    view.defPosition("m10", 391, 102, 31, 31);
    view.defPosition("a9", 19, 133, 31, 31);
    view.defPosition("b9", 50, 133, 31, 31);
    view.defPosition("c9", 81, 133, 31, 31);
    view.defPosition("d9", 112, 133, 31, 31);
    view.defPosition("e9", 143, 133, 31, 31);
    view.defPosition("f9", 174, 133, 31, 31);
    view.defPosition("g9", 205, 133, 31, 31);
    view.defPosition("h9", 236, 133, 31, 31);
    view.defPosition("i9", 267, 133, 31, 31);
    view.defPosition("j9", 298, 133, 31, 31);
    view.defPosition("k9", 329, 133, 31, 31);
    view.defPosition("l9", 360, 133, 31, 31);
    view.defPosition("m9", 391, 133, 31, 31);
    view.defPosition("a8", 19, 164, 31, 31);
    view.defPosition("b8", 50, 164, 31, 31);
    view.defPosition("c8", 81, 164, 31, 31);
    view.defPosition("d8", 112, 164, 31, 31);
    view.defPosition("e8", 143, 164, 31, 31);
    view.defPosition("f8", 174, 164, 31, 31);
    view.defPosition("g8", 205, 164, 31, 31);
    view.defPosition("h8", 236, 164, 31, 31);
    view.defPosition("i8", 267, 164, 31, 31);
    view.defPosition("j8", 298, 164, 31, 31);
    view.defPosition("k8", 329, 164, 31, 31);
    view.defPosition("l8", 360, 164, 31, 31);
    view.defPosition("m8", 391, 164, 31, 31);
    view.defPosition("a7", 19, 195, 31, 31);
    view.defPosition("b7", 50, 195, 31, 31);
    view.defPosition("c7", 81, 195, 31, 31);
    view.defPosition("d7", 112, 195, 31, 31);
    view.defPosition("e7", 143, 195, 31, 31);
    view.defPosition("f7", 174, 195, 31, 31);
    view.defPosition("g7", 205, 195, 31, 31);
    view.defPosition("h7", 236, 195, 31, 31);
    view.defPosition("i7", 267, 195, 31, 31);
    view.defPosition("j7", 298, 195, 31, 31);
    view.defPosition("k7", 329, 195, 31, 31);
    view.defPosition("l7", 360, 195, 31, 31);
    view.defPosition("m7", 391, 195, 31, 31);
    view.defPosition("a6", 19, 226, 31, 31);
    view.defPosition("b6", 50, 226, 31, 31);
    view.defPosition("c6", 81, 226, 31, 31);
    view.defPosition("d6", 112, 226, 31, 31);
    view.defPosition("e6", 143, 226, 31, 31);
    view.defPosition("f6", 174, 226, 31, 31);
    view.defPosition("g6", 205, 226, 31, 31);
    view.defPosition("h6", 236, 226, 31, 31);
    view.defPosition("i6", 267, 226, 31, 31);
    view.defPosition("j6", 298, 226, 31, 31);
    view.defPosition("k6", 329, 226, 31, 31);
    view.defPosition("l6", 360, 226, 31, 31);
    view.defPosition("m6", 391, 226, 31, 31);
    view.defPosition("a5", 19, 257, 31, 31);
    view.defPosition("b5", 50, 257, 31, 31);
    view.defPosition("c5", 81, 257, 31, 31);
    view.defPosition("d5", 112, 257, 31, 31);
    view.defPosition("e5", 143, 257, 31, 31);
    view.defPosition("f5", 174, 257, 31, 31);
    view.defPosition("g5", 205, 257, 31, 31);
    view.defPosition("h5", 236, 257, 31, 31);
    view.defPosition("i5", 267, 257, 31, 31);
    view.defPosition("j5", 298, 257, 31, 31);
    view.defPosition("k5", 329, 257, 31, 31);
    view.defPosition("l5", 360, 257, 31, 31);
    view.defPosition("m5", 391, 257, 31, 31);
    view.defPosition("a4", 19, 288, 31, 31);
    view.defPosition("b4", 50, 288, 31, 31);
    view.defPosition("c4", 81, 288, 31, 31);
    view.defPosition("d4", 112, 288, 31, 31);
    view.defPosition("e4", 143, 288, 31, 31);
    view.defPosition("f4", 174, 288, 31, 31);
    view.defPosition("g4", 205, 288, 31, 31);
    view.defPosition("h4", 236, 288, 31, 31);
    view.defPosition("i4", 267, 288, 31, 31);
    view.defPosition("j4", 298, 288, 31, 31);
    view.defPosition("k4", 329, 288, 31, 31);
    view.defPosition("l4", 360, 288, 31, 31);
    view.defPosition("m4", 391, 288, 31, 31);
    view.defPosition("a3", 19, 319, 31, 31);
    view.defPosition("b3", 50, 319, 31, 31);
    view.defPosition("c3", 81, 319, 31, 31);
    view.defPosition("d3", 112, 319, 31, 31);
    view.defPosition("e3", 143, 319, 31, 31);
    view.defPosition("f3", 174, 319, 31, 31);
    view.defPosition("g3", 205, 319, 31, 31);
    view.defPosition("h3", 236, 319, 31, 31);
    view.defPosition("i3", 267, 319, 31, 31);
    view.defPosition("j3", 298, 319, 31, 31);
    view.defPosition("k3", 329, 319, 31, 31);
    view.defPosition("l3", 360, 319, 31, 31);
    view.defPosition("m3", 391, 319, 31, 31);
    view.defPosition("a2", 19, 350, 31, 31);
    view.defPosition("b2", 50, 350, 31, 31);
    view.defPosition("c2", 81, 350, 31, 31);
    view.defPosition("d2", 112, 350, 31, 31);
    view.defPosition("e2", 143, 350, 31, 31);
    view.defPosition("f2", 174, 350, 31, 31);
    view.defPosition("g2", 205, 350, 31, 31);
    view.defPosition("h2", 236, 350, 31, 31);
    view.defPosition("i2", 267, 350, 31, 31);
    view.defPosition("j2", 298, 350, 31, 31);
    view.defPosition("k2", 329, 350, 31, 31);
    view.defPosition("l2", 360, 350, 31, 31);
    view.defPosition("m2", 391, 350, 31, 31);
    view.defPosition("a1", 19, 381, 31, 31);
    view.defPosition("b1", 50, 381, 31, 31);
    view.defPosition("c1", 81, 381, 31, 31);
    view.defPosition("d1", 112, 381, 31, 31);
    view.defPosition("e1", 143, 381, 31, 31);
    view.defPosition("f1", 174, 381, 31, 31);
    view.defPosition("g1", 205, 381, 31, 31);
    view.defPosition("h1", 236, 381, 31, 31);
    view.defPosition("i1", 267, 381, 31, 31);
    view.defPosition("j1", 298, 381, 31, 31);
    view.defPosition("k1", 329, 381, 31, 31);
    view.defPosition("l1", 360, 381, 31, 31);
    view.defPosition("m1", 391, 381, 31, 31);
}
