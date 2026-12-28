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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("show-drops", "true");
    design.checkVersion("ko", "true");
    design.checkVersion("gonnect-invariant", "true");
    design.checkVersion("gonnect-goal", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("Black", [1, 0, 3, 2]);
    design.addPlayer("White", [0, 1, 2, 3]);
    design.addTurn(1, [0]);
    design.addTurn(2, [1]);
    design.repeatMark();
    design.addTurn(1, [0]);
    design.addTurn(2, [0]);


    design.addPosition("a13", [0, 1, 13, 0]);
    design.addPosition("b13", [-1, 1, 13, 0]);
    design.addPosition("c13", [-1, 1, 13, 0]);
    design.addPosition("d13", [-1, 1, 13, 0]);
    design.addPosition("e13", [-1, 1, 13, 0]);
    design.addPosition("f13", [-1, 1, 13, 0]);
    design.addPosition("g13", [-1, 1, 13, 0]);
    design.addPosition("h13", [-1, 1, 13, 0]);
    design.addPosition("i13", [-1, 1, 13, 0]);
    design.addPosition("j13", [-1, 1, 13, 0]);
    design.addPosition("k13", [-1, 1, 13, 0]);
    design.addPosition("l13", [-1, 1, 13, 0]);
    design.addPosition("m13", [-1, 0, 13, 0]);
    design.addPosition("a12", [0, 1, 13, -13]);
    design.addPosition("b12", [-1, 1, 13, -13]);
    design.addPosition("c12", [-1, 1, 13, -13]);
    design.addPosition("d12", [-1, 1, 13, -13]);
    design.addPosition("e12", [-1, 1, 13, -13]);
    design.addPosition("f12", [-1, 1, 13, -13]);
    design.addPosition("g12", [-1, 1, 13, -13]);
    design.addPosition("h12", [-1, 1, 13, -13]);
    design.addPosition("i12", [-1, 1, 13, -13]);
    design.addPosition("j12", [-1, 1, 13, -13]);
    design.addPosition("k12", [-1, 1, 13, -13]);
    design.addPosition("l12", [-1, 1, 13, -13]);
    design.addPosition("m12", [-1, 0, 13, -13]);
    design.addPosition("a11", [0, 1, 13, -13]);
    design.addPosition("b11", [-1, 1, 13, -13]);
    design.addPosition("c11", [-1, 1, 13, -13]);
    design.addPosition("d11", [-1, 1, 13, -13]);
    design.addPosition("e11", [-1, 1, 13, -13]);
    design.addPosition("f11", [-1, 1, 13, -13]);
    design.addPosition("g11", [-1, 1, 13, -13]);
    design.addPosition("h11", [-1, 1, 13, -13]);
    design.addPosition("i11", [-1, 1, 13, -13]);
    design.addPosition("j11", [-1, 1, 13, -13]);
    design.addPosition("k11", [-1, 1, 13, -13]);
    design.addPosition("l11", [-1, 1, 13, -13]);
    design.addPosition("m11", [-1, 0, 13, -13]);
    design.addPosition("a10", [0, 1, 13, -13]);
    design.addPosition("b10", [-1, 1, 13, -13]);
    design.addPosition("c10", [-1, 1, 13, -13]);
    design.addPosition("d10", [-1, 1, 13, -13]);
    design.addPosition("e10", [-1, 1, 13, -13]);
    design.addPosition("f10", [-1, 1, 13, -13]);
    design.addPosition("g10", [-1, 1, 13, -13]);
    design.addPosition("h10", [-1, 1, 13, -13]);
    design.addPosition("i10", [-1, 1, 13, -13]);
    design.addPosition("j10", [-1, 1, 13, -13]);
    design.addPosition("k10", [-1, 1, 13, -13]);
    design.addPosition("l10", [-1, 1, 13, -13]);
    design.addPosition("m10", [-1, 0, 13, -13]);
    design.addPosition("a9", [0, 1, 13, -13]);
    design.addPosition("b9", [-1, 1, 13, -13]);
    design.addPosition("c9", [-1, 1, 13, -13]);
    design.addPosition("d9", [-1, 1, 13, -13]);
    design.addPosition("e9", [-1, 1, 13, -13]);
    design.addPosition("f9", [-1, 1, 13, -13]);
    design.addPosition("g9", [-1, 1, 13, -13]);
    design.addPosition("h9", [-1, 1, 13, -13]);
    design.addPosition("i9", [-1, 1, 13, -13]);
    design.addPosition("j9", [-1, 1, 13, -13]);
    design.addPosition("k9", [-1, 1, 13, -13]);
    design.addPosition("l9", [-1, 1, 13, -13]);
    design.addPosition("m9", [-1, 0, 13, -13]);
    design.addPosition("a8", [0, 1, 13, -13]);
    design.addPosition("b8", [-1, 1, 13, -13]);
    design.addPosition("c8", [-1, 1, 13, -13]);
    design.addPosition("d8", [-1, 1, 13, -13]);
    design.addPosition("e8", [-1, 1, 13, -13]);
    design.addPosition("f8", [-1, 1, 13, -13]);
    design.addPosition("g8", [-1, 1, 13, -13]);
    design.addPosition("h8", [-1, 1, 13, -13]);
    design.addPosition("i8", [-1, 1, 13, -13]);
    design.addPosition("j8", [-1, 1, 13, -13]);
    design.addPosition("k8", [-1, 1, 13, -13]);
    design.addPosition("l8", [-1, 1, 13, -13]);
    design.addPosition("m8", [-1, 0, 13, -13]);
    design.addPosition("a7", [0, 1, 13, -13]);
    design.addPosition("b7", [-1, 1, 13, -13]);
    design.addPosition("c7", [-1, 1, 13, -13]);
    design.addPosition("d7", [-1, 1, 13, -13]);
    design.addPosition("e7", [-1, 1, 13, -13]);
    design.addPosition("f7", [-1, 1, 13, -13]);
    design.addPosition("g7", [-1, 1, 13, -13]);
    design.addPosition("h7", [-1, 1, 13, -13]);
    design.addPosition("i7", [-1, 1, 13, -13]);
    design.addPosition("j7", [-1, 1, 13, -13]);
    design.addPosition("k7", [-1, 1, 13, -13]);
    design.addPosition("l7", [-1, 1, 13, -13]);
    design.addPosition("m7", [-1, 0, 13, -13]);
    design.addPosition("a6", [0, 1, 13, -13]);
    design.addPosition("b6", [-1, 1, 13, -13]);
    design.addPosition("c6", [-1, 1, 13, -13]);
    design.addPosition("d6", [-1, 1, 13, -13]);
    design.addPosition("e6", [-1, 1, 13, -13]);
    design.addPosition("f6", [-1, 1, 13, -13]);
    design.addPosition("g6", [-1, 1, 13, -13]);
    design.addPosition("h6", [-1, 1, 13, -13]);
    design.addPosition("i6", [-1, 1, 13, -13]);
    design.addPosition("j6", [-1, 1, 13, -13]);
    design.addPosition("k6", [-1, 1, 13, -13]);
    design.addPosition("l6", [-1, 1, 13, -13]);
    design.addPosition("m6", [-1, 0, 13, -13]);
    design.addPosition("a5", [0, 1, 13, -13]);
    design.addPosition("b5", [-1, 1, 13, -13]);
    design.addPosition("c5", [-1, 1, 13, -13]);
    design.addPosition("d5", [-1, 1, 13, -13]);
    design.addPosition("e5", [-1, 1, 13, -13]);
    design.addPosition("f5", [-1, 1, 13, -13]);
    design.addPosition("g5", [-1, 1, 13, -13]);
    design.addPosition("h5", [-1, 1, 13, -13]);
    design.addPosition("i5", [-1, 1, 13, -13]);
    design.addPosition("j5", [-1, 1, 13, -13]);
    design.addPosition("k5", [-1, 1, 13, -13]);
    design.addPosition("l5", [-1, 1, 13, -13]);
    design.addPosition("m5", [-1, 0, 13, -13]);
    design.addPosition("a4", [0, 1, 13, -13]);
    design.addPosition("b4", [-1, 1, 13, -13]);
    design.addPosition("c4", [-1, 1, 13, -13]);
    design.addPosition("d4", [-1, 1, 13, -13]);
    design.addPosition("e4", [-1, 1, 13, -13]);
    design.addPosition("f4", [-1, 1, 13, -13]);
    design.addPosition("g4", [-1, 1, 13, -13]);
    design.addPosition("h4", [-1, 1, 13, -13]);
    design.addPosition("i4", [-1, 1, 13, -13]);
    design.addPosition("j4", [-1, 1, 13, -13]);
    design.addPosition("k4", [-1, 1, 13, -13]);
    design.addPosition("l4", [-1, 1, 13, -13]);
    design.addPosition("m4", [-1, 0, 13, -13]);
    design.addPosition("a3", [0, 1, 13, -13]);
    design.addPosition("b3", [-1, 1, 13, -13]);
    design.addPosition("c3", [-1, 1, 13, -13]);
    design.addPosition("d3", [-1, 1, 13, -13]);
    design.addPosition("e3", [-1, 1, 13, -13]);
    design.addPosition("f3", [-1, 1, 13, -13]);
    design.addPosition("g3", [-1, 1, 13, -13]);
    design.addPosition("h3", [-1, 1, 13, -13]);
    design.addPosition("i3", [-1, 1, 13, -13]);
    design.addPosition("j3", [-1, 1, 13, -13]);
    design.addPosition("k3", [-1, 1, 13, -13]);
    design.addPosition("l3", [-1, 1, 13, -13]);
    design.addPosition("m3", [-1, 0, 13, -13]);
    design.addPosition("a2", [0, 1, 13, -13]);
    design.addPosition("b2", [-1, 1, 13, -13]);
    design.addPosition("c2", [-1, 1, 13, -13]);
    design.addPosition("d2", [-1, 1, 13, -13]);
    design.addPosition("e2", [-1, 1, 13, -13]);
    design.addPosition("f2", [-1, 1, 13, -13]);
    design.addPosition("g2", [-1, 1, 13, -13]);
    design.addPosition("h2", [-1, 1, 13, -13]);
    design.addPosition("i2", [-1, 1, 13, -13]);
    design.addPosition("j2", [-1, 1, 13, -13]);
    design.addPosition("k2", [-1, 1, 13, -13]);
    design.addPosition("l2", [-1, 1, 13, -13]);
    design.addPosition("m2", [-1, 0, 13, -13]);
    design.addPosition("a1", [0, 1, 0, -13]);
    design.addPosition("b1", [-1, 1, 0, -13]);
    design.addPosition("c1", [-1, 1, 0, -13]);
    design.addPosition("d1", [-1, 1, 0, -13]);
    design.addPosition("e1", [-1, 1, 0, -13]);
    design.addPosition("f1", [-1, 1, 0, -13]);
    design.addPosition("g1", [-1, 1, 0, -13]);
    design.addPosition("h1", [-1, 1, 0, -13]);
    design.addPosition("i1", [-1, 1, 0, -13]);
    design.addPosition("j1", [-1, 1, 0, -13]);
    design.addPosition("k1", [-1, 1, 0, -13]);
    design.addPosition("l1", [-1, 1, 0, -13]);
    design.addPosition("m1", [-1, 0, 0, -13]);

    design.addZone("n-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    design.addZone("n-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    design.addZone("s-zone", 2, [156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168]);
    design.addZone("s-zone", 1, [156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168]);
    design.addZone("w-zone", 2, [156, 143, 130, 117, 104, 91, 78, 65, 52, 39, 26, 13, 0]);
    design.addZone("w-zone", 1, [156, 143, 130, 117, 104, 91, 78, 65, 52, 39, 26, 13, 0]);
    design.addZone("e-zone", 2, [168, 155, 142, 129, 116, 103, 90, 77, 64, 51, 38, 25, 12]);
    design.addZone("e-zone", 1, [168, 155, 142, 129, 116, 103, 90, 77, 64, 51, 38, 25, 12]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);

//    design.reserve("Black", "Stone", 200);
//    design.reserve("White", "Stone", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("Ko", "Ko"); 
 
    view.defPosition("a13", 32, 10, 30, 30);
    view.defPosition("b13", 62, 10, 30, 30);
    view.defPosition("c13", 92, 10, 30, 30);
    view.defPosition("d13", 122, 10, 30, 30);
    view.defPosition("e13", 152, 10, 30, 30);
    view.defPosition("f13", 182, 10, 30, 30);
    view.defPosition("g13", 212, 10, 30, 30);
    view.defPosition("h13", 242, 10, 30, 30);
    view.defPosition("i13", 272, 10, 30, 30);
    view.defPosition("j13", 302, 10, 30, 30);
    view.defPosition("k13", 332, 10, 30, 30);
    view.defPosition("l13", 362, 10, 30, 30);
    view.defPosition("m13", 392, 10, 30, 30);
    view.defPosition("a12", 32, 40, 30, 30);
    view.defPosition("b12", 62, 40, 30, 30);
    view.defPosition("c12", 92, 40, 30, 30);
    view.defPosition("d12", 122, 40, 30, 30);
    view.defPosition("e12", 152, 40, 30, 30);
    view.defPosition("f12", 182, 40, 30, 30);
    view.defPosition("g12", 212, 40, 30, 30);
    view.defPosition("h12", 242, 40, 30, 30);
    view.defPosition("i12", 272, 40, 30, 30);
    view.defPosition("j12", 302, 40, 30, 30);
    view.defPosition("k12", 332, 40, 30, 30);
    view.defPosition("l12", 362, 40, 30, 30);
    view.defPosition("m12", 392, 40, 30, 30);
    view.defPosition("a11", 32, 70, 30, 30);
    view.defPosition("b11", 62, 70, 30, 30);
    view.defPosition("c11", 92, 70, 30, 30);
    view.defPosition("d11", 122, 70, 30, 30);
    view.defPosition("e11", 152, 70, 30, 30);
    view.defPosition("f11", 182, 70, 30, 30);
    view.defPosition("g11", 212, 70, 30, 30);
    view.defPosition("h11", 242, 70, 30, 30);
    view.defPosition("i11", 272, 70, 30, 30);
    view.defPosition("j11", 302, 70, 30, 30);
    view.defPosition("k11", 332, 70, 30, 30);
    view.defPosition("l11", 362, 70, 30, 30);
    view.defPosition("m11", 392, 70, 30, 30);
    view.defPosition("a10", 32, 100, 30, 30);
    view.defPosition("b10", 62, 100, 30, 30);
    view.defPosition("c10", 92, 100, 30, 30);
    view.defPosition("d10", 122, 100, 30, 30);
    view.defPosition("e10", 152, 100, 30, 30);
    view.defPosition("f10", 182, 100, 30, 30);
    view.defPosition("g10", 212, 100, 30, 30);
    view.defPosition("h10", 242, 100, 30, 30);
    view.defPosition("i10", 272, 100, 30, 30);
    view.defPosition("j10", 302, 100, 30, 30);
    view.defPosition("k10", 332, 100, 30, 30);
    view.defPosition("l10", 362, 100, 30, 30);
    view.defPosition("m10", 392, 100, 30, 30);
    view.defPosition("a9", 32, 130, 30, 30);
    view.defPosition("b9", 62, 130, 30, 30);
    view.defPosition("c9", 92, 130, 30, 30);
    view.defPosition("d9", 122, 130, 30, 30);
    view.defPosition("e9", 152, 130, 30, 30);
    view.defPosition("f9", 182, 130, 30, 30);
    view.defPosition("g9", 212, 130, 30, 30);
    view.defPosition("h9", 242, 130, 30, 30);
    view.defPosition("i9", 272, 130, 30, 30);
    view.defPosition("j9", 302, 130, 30, 30);
    view.defPosition("k9", 332, 130, 30, 30);
    view.defPosition("l9", 362, 130, 30, 30);
    view.defPosition("m9", 392, 130, 30, 30);
    view.defPosition("a8", 32, 160, 30, 30);
    view.defPosition("b8", 62, 160, 30, 30);
    view.defPosition("c8", 92, 160, 30, 30);
    view.defPosition("d8", 122, 160, 30, 30);
    view.defPosition("e8", 152, 160, 30, 30);
    view.defPosition("f8", 182, 160, 30, 30);
    view.defPosition("g8", 212, 160, 30, 30);
    view.defPosition("h8", 242, 160, 30, 30);
    view.defPosition("i8", 272, 160, 30, 30);
    view.defPosition("j8", 302, 160, 30, 30);
    view.defPosition("k8", 332, 160, 30, 30);
    view.defPosition("l8", 362, 160, 30, 30);
    view.defPosition("m8", 392, 160, 30, 30);
    view.defPosition("a7", 32, 190, 30, 30);
    view.defPosition("b7", 62, 190, 30, 30);
    view.defPosition("c7", 92, 190, 30, 30);
    view.defPosition("d7", 122, 190, 30, 30);
    view.defPosition("e7", 152, 190, 30, 30);
    view.defPosition("f7", 182, 190, 30, 30);
    view.defPosition("g7", 212, 190, 30, 30);
    view.defPosition("h7", 242, 190, 30, 30);
    view.defPosition("i7", 272, 190, 30, 30);
    view.defPosition("j7", 302, 190, 30, 30);
    view.defPosition("k7", 332, 190, 30, 30);
    view.defPosition("l7", 362, 190, 30, 30);
    view.defPosition("m7", 392, 190, 30, 30);
    view.defPosition("a6", 32, 220, 30, 30);
    view.defPosition("b6", 62, 220, 30, 30);
    view.defPosition("c6", 92, 220, 30, 30);
    view.defPosition("d6", 122, 220, 30, 30);
    view.defPosition("e6", 152, 220, 30, 30);
    view.defPosition("f6", 182, 220, 30, 30);
    view.defPosition("g6", 212, 220, 30, 30);
    view.defPosition("h6", 242, 220, 30, 30);
    view.defPosition("i6", 272, 220, 30, 30);
    view.defPosition("j6", 302, 220, 30, 30);
    view.defPosition("k6", 332, 220, 30, 30);
    view.defPosition("l6", 362, 220, 30, 30);
    view.defPosition("m6", 392, 220, 30, 30);
    view.defPosition("a5", 32, 250, 30, 30);
    view.defPosition("b5", 62, 250, 30, 30);
    view.defPosition("c5", 92, 250, 30, 30);
    view.defPosition("d5", 122, 250, 30, 30);
    view.defPosition("e5", 152, 250, 30, 30);
    view.defPosition("f5", 182, 250, 30, 30);
    view.defPosition("g5", 212, 250, 30, 30);
    view.defPosition("h5", 242, 250, 30, 30);
    view.defPosition("i5", 272, 250, 30, 30);
    view.defPosition("j5", 302, 250, 30, 30);
    view.defPosition("k5", 332, 250, 30, 30);
    view.defPosition("l5", 362, 250, 30, 30);
    view.defPosition("m5", 392, 250, 30, 30);
    view.defPosition("a4", 32, 280, 30, 30);
    view.defPosition("b4", 62, 280, 30, 30);
    view.defPosition("c4", 92, 280, 30, 30);
    view.defPosition("d4", 122, 280, 30, 30);
    view.defPosition("e4", 152, 280, 30, 30);
    view.defPosition("f4", 182, 280, 30, 30);
    view.defPosition("g4", 212, 280, 30, 30);
    view.defPosition("h4", 242, 280, 30, 30);
    view.defPosition("i4", 272, 280, 30, 30);
    view.defPosition("j4", 302, 280, 30, 30);
    view.defPosition("k4", 332, 280, 30, 30);
    view.defPosition("l4", 362, 280, 30, 30);
    view.defPosition("m4", 392, 280, 30, 30);
    view.defPosition("a3", 32, 310, 30, 30);
    view.defPosition("b3", 62, 310, 30, 30);
    view.defPosition("c3", 92, 310, 30, 30);
    view.defPosition("d3", 122, 310, 30, 30);
    view.defPosition("e3", 152, 310, 30, 30);
    view.defPosition("f3", 182, 310, 30, 30);
    view.defPosition("g3", 212, 310, 30, 30);
    view.defPosition("h3", 242, 310, 30, 30);
    view.defPosition("i3", 272, 310, 30, 30);
    view.defPosition("j3", 302, 310, 30, 30);
    view.defPosition("k3", 332, 310, 30, 30);
    view.defPosition("l3", 362, 310, 30, 30);
    view.defPosition("m3", 392, 310, 30, 30);
    view.defPosition("a2", 32, 340, 30, 30);
    view.defPosition("b2", 62, 340, 30, 30);
    view.defPosition("c2", 92, 340, 30, 30);
    view.defPosition("d2", 122, 340, 30, 30);
    view.defPosition("e2", 152, 340, 30, 30);
    view.defPosition("f2", 182, 340, 30, 30);
    view.defPosition("g2", 212, 340, 30, 30);
    view.defPosition("h2", 242, 340, 30, 30);
    view.defPosition("i2", 272, 340, 30, 30);
    view.defPosition("j2", 302, 340, 30, 30);
    view.defPosition("k2", 332, 340, 30, 30);
    view.defPosition("l2", 362, 340, 30, 30);
    view.defPosition("m2", 392, 340, 30, 30);
    view.defPosition("a1", 32, 370, 30, 30);
    view.defPosition("b1", 62, 370, 30, 30);
    view.defPosition("c1", 92, 370, 30, 30);
    view.defPosition("d1", 122, 370, 30, 30);
    view.defPosition("e1", 152, 370, 30, 30);
    view.defPosition("f1", 182, 370, 30, 30);
    view.defPosition("g1", 212, 370, 30, 30);
    view.defPosition("h1", 242, 370, 30, 30);
    view.defPosition("i1", 272, 370, 30, 30);
    view.defPosition("j1", 302, 370, 30, 30);
    view.defPosition("k1", 332, 370, 30, 30);
    view.defPosition("l1", 362, 370, 30, 30);
    view.defPosition("m1", 392, 370, 30, 30);
}
