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
    design.checkVersion("smart-moves", "from");
    design.checkVersion("show-drops", "true");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("shared-pieces", "true");
    design.checkVersion("lox-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Red", [2, 4, 0, 5, 1, 3]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);			//	0		White drop
    design.addTurn(2, [0,2]);		//	1		Black drop or swap
    design.repeatMark();
    design.addTurn(1, [0,1]);		//	2		White drop or flip
    design.addTurn(2, [0,1]);		//	3		Black drop or flip


    design.addPosition("n14", [15, 0, 0, 1, 14, 0]);
    design.addPosition("m14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("l14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("k14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("j14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("i14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("h14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("g14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("f14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("e14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("d14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("c14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("b14", [15, 0, 0, 1, 14, -1]);
    design.addPosition("a14", [0, 0, 0, 0, 14, -1]);
    design.addPosition("n13", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b13", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a13", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n12", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b12", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a12", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n11", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b11", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a11", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n10", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b10", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a10", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n9", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b9", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a9", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n8", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b8", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a8", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n7", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b7", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a7", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n6", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b6", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a6", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n5", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b5", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a5", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n4", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b4", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a4", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n3", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b3", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a3", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n2", [15, -14, 0, 1, 14, 0]);
    design.addPosition("m2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("l2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("k2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("j2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("i2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("h2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("g2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("f2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("e2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("d2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("c2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("b2", [15, -14, -15, 1, 14, -1]);
    design.addPosition("a2", [0, -14, -15, 0, 14, -1]);
    design.addPosition("n1", [0, -14, 0, 1, 0, 0]);
    design.addPosition("m1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("l1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("k1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("j1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("i1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("h1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("g1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("f1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("e1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("d1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("c1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("b1", [0, -14, -15, 1, 0, -1]);
    design.addPosition("a1", [0, -14, -15, 0, 0, -1]);

    design.addZone("start-zone", 2, [195, 194, 193, 192, 191, 190, 189, 188, 187, 186, 185, 184, 183, 182]);
    design.addZone("start-zone", 1, [195, 181, 167, 153, 139, 125, 111, 97, 83, 69, 55, 41, 27, 13]);
    design.addZone("stop-zone", 2, [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    design.addZone("stop-zone", 1, [182, 168, 154, 140, 126, 112, 98, 84, 70, 56, 42, 28, 14, 0]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [], 2);

//    design.reserve("Red", "Stone", 100);
//    design.reserve("White", "Stone", 100);

}

Dagaz.View.loadImg( "RedControlled", "images/rcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("RedStone", "Red Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("RedControlled", "Red Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("n14", 208, 103, 14, 16);
    view.defPosition("m14", 222, 111, 14, 16);
    view.defPosition("l14", 236, 119, 14, 16);
    view.defPosition("k14", 250, 127, 14, 16);
    view.defPosition("j14", 264, 135, 14, 16);
    view.defPosition("i14", 278, 143, 14, 16);
    view.defPosition("h14", 292, 151, 14, 16);
    view.defPosition("g14", 306, 159, 14, 16);
    view.defPosition("f14", 320, 167, 14, 16);
    view.defPosition("e14", 334, 175, 14, 16);
    view.defPosition("d14", 348, 183, 14, 16);
    view.defPosition("c14", 362, 191, 14, 16);
    view.defPosition("b14", 376, 199, 14, 16);
    view.defPosition("a14", 390, 207, 14, 16);
    view.defPosition("n13", 194, 111, 14, 16);
    view.defPosition("m13", 208, 119, 14, 16);
    view.defPosition("l13", 222, 127, 14, 16);
    view.defPosition("k13", 236, 135, 14, 16);
    view.defPosition("j13", 250, 143, 14, 16);
    view.defPosition("i13", 264, 151, 14, 16);
    view.defPosition("h13", 278, 159, 14, 16);
    view.defPosition("g13", 292, 167, 14, 16);
    view.defPosition("f13", 306, 175, 14, 16);
    view.defPosition("e13", 320, 183, 14, 16);
    view.defPosition("d13", 334, 191, 14, 16);
    view.defPosition("c13", 348, 199, 14, 16);
    view.defPosition("b13", 362, 207, 14, 16);
    view.defPosition("a13", 376, 215, 14, 16);
    view.defPosition("n12", 180, 119, 14, 16);
    view.defPosition("m12", 194, 127, 14, 16);
    view.defPosition("l12", 208, 135, 14, 16);
    view.defPosition("k12", 222, 143, 14, 16);
    view.defPosition("j12", 236, 151, 14, 16);
    view.defPosition("i12", 250, 159, 14, 16);
    view.defPosition("h12", 264, 167, 14, 16);
    view.defPosition("g12", 278, 175, 14, 16);
    view.defPosition("f12", 292, 183, 14, 16);
    view.defPosition("e12", 306, 191, 14, 16);
    view.defPosition("d12", 320, 199, 14, 16);
    view.defPosition("c12", 334, 207, 14, 16);
    view.defPosition("b12", 348, 215, 14, 16);
    view.defPosition("a12", 362, 223, 14, 16);
    view.defPosition("n11", 166, 127, 14, 16);
    view.defPosition("m11", 180, 135, 14, 16);
    view.defPosition("l11", 194, 143, 14, 16);
    view.defPosition("k11", 208, 151, 14, 16);
    view.defPosition("j11", 222, 159, 14, 16);
    view.defPosition("i11", 236, 167, 14, 16);
    view.defPosition("h11", 250, 175, 14, 16);
    view.defPosition("g11", 264, 183, 14, 16);
    view.defPosition("f11", 278, 191, 14, 16);
    view.defPosition("e11", 292, 199, 14, 16);
    view.defPosition("d11", 306, 207, 14, 16);
    view.defPosition("c11", 320, 215, 14, 16);
    view.defPosition("b11", 334, 223, 14, 16);
    view.defPosition("a11", 348, 231, 14, 16);
    view.defPosition("n10", 152, 135, 14, 16);
    view.defPosition("m10", 166, 143, 14, 16);
    view.defPosition("l10", 180, 151, 14, 16);
    view.defPosition("k10", 194, 159, 14, 16);
    view.defPosition("j10", 208, 167, 14, 16);
    view.defPosition("i10", 222, 175, 14, 16);
    view.defPosition("h10", 236, 183, 14, 16);
    view.defPosition("g10", 250, 191, 14, 16);
    view.defPosition("f10", 264, 199, 14, 16);
    view.defPosition("e10", 278, 207, 14, 16);
    view.defPosition("d10", 292, 215, 14, 16);
    view.defPosition("c10", 306, 223, 14, 16);
    view.defPosition("b10", 320, 231, 14, 16);
    view.defPosition("a10", 334, 239, 14, 16);
    view.defPosition("n9", 138, 143, 14, 16);
    view.defPosition("m9", 152, 151, 14, 16);
    view.defPosition("l9", 166, 159, 14, 16);
    view.defPosition("k9", 180, 167, 14, 16);
    view.defPosition("j9", 194, 175, 14, 16);
    view.defPosition("i9", 208, 183, 14, 16);
    view.defPosition("h9", 222, 191, 14, 16);
    view.defPosition("g9", 236, 199, 14, 16);
    view.defPosition("f9", 250, 207, 14, 16);
    view.defPosition("e9", 264, 215, 14, 16);
    view.defPosition("d9", 278, 223, 14, 16);
    view.defPosition("c9", 292, 231, 14, 16);
    view.defPosition("b9", 306, 239, 14, 16);
    view.defPosition("a9", 320, 247, 14, 16);
    view.defPosition("n8", 124, 151, 14, 16);
    view.defPosition("m8", 138, 159, 14, 16);
    view.defPosition("l8", 152, 167, 14, 16);
    view.defPosition("k8", 166, 175, 14, 16);
    view.defPosition("j8", 180, 183, 14, 16);
    view.defPosition("i8", 194, 191, 14, 16);
    view.defPosition("h8", 208, 199, 14, 16);
    view.defPosition("g8", 222, 207, 14, 16);
    view.defPosition("f8", 236, 215, 14, 16);
    view.defPosition("e8", 250, 223, 14, 16);
    view.defPosition("d8", 264, 231, 14, 16);
    view.defPosition("c8", 278, 239, 14, 16);
    view.defPosition("b8", 292, 247, 14, 16);
    view.defPosition("a8", 306, 255, 14, 16);
    view.defPosition("n7", 110, 159, 14, 16);
    view.defPosition("m7", 124, 167, 14, 16);
    view.defPosition("l7", 138, 175, 14, 16);
    view.defPosition("k7", 152, 183, 14, 16);
    view.defPosition("j7", 166, 191, 14, 16);
    view.defPosition("i7", 180, 199, 14, 16);
    view.defPosition("h7", 194, 207, 14, 16);
    view.defPosition("g7", 208, 215, 14, 16);
    view.defPosition("f7", 222, 223, 14, 16);
    view.defPosition("e7", 236, 231, 14, 16);
    view.defPosition("d7", 250, 239, 14, 16);
    view.defPosition("c7", 264, 247, 14, 16);
    view.defPosition("b7", 278, 255, 14, 16);
    view.defPosition("a7", 292, 263, 14, 16);
    view.defPosition("n6", 96, 167, 14, 16);
    view.defPosition("m6", 110, 175, 14, 16);
    view.defPosition("l6", 124, 183, 14, 16);
    view.defPosition("k6", 138, 191, 14, 16);
    view.defPosition("j6", 152, 199, 14, 16);
    view.defPosition("i6", 166, 207, 14, 16);
    view.defPosition("h6", 180, 215, 14, 16);
    view.defPosition("g6", 194, 223, 14, 16);
    view.defPosition("f6", 208, 231, 14, 16);
    view.defPosition("e6", 222, 239, 14, 16);
    view.defPosition("d6", 236, 247, 14, 16);
    view.defPosition("c6", 250, 255, 14, 16);
    view.defPosition("b6", 264, 263, 14, 16);
    view.defPosition("a6", 278, 271, 14, 16);
    view.defPosition("n5", 82, 175, 14, 16);
    view.defPosition("m5", 96, 183, 14, 16);
    view.defPosition("l5", 110, 191, 14, 16);
    view.defPosition("k5", 124, 199, 14, 16);
    view.defPosition("j5", 138, 207, 14, 16);
    view.defPosition("i5", 152, 215, 14, 16);
    view.defPosition("h5", 166, 223, 14, 16);
    view.defPosition("g5", 180, 231, 14, 16);
    view.defPosition("f5", 194, 239, 14, 16);
    view.defPosition("e5", 208, 247, 14, 16);
    view.defPosition("d5", 222, 255, 14, 16);
    view.defPosition("c5", 236, 263, 14, 16);
    view.defPosition("b5", 250, 271, 14, 16);
    view.defPosition("a5", 264, 279, 14, 16);
    view.defPosition("n4", 68, 183, 14, 16);
    view.defPosition("m4", 82, 191, 14, 16);
    view.defPosition("l4", 96, 199, 14, 16);
    view.defPosition("k4", 110, 207, 14, 16);
    view.defPosition("j4", 124, 215, 14, 16);
    view.defPosition("i4", 138, 223, 14, 16);
    view.defPosition("h4", 152, 231, 14, 16);
    view.defPosition("g4", 166, 239, 14, 16);
    view.defPosition("f4", 180, 247, 14, 16);
    view.defPosition("e4", 194, 255, 14, 16);
    view.defPosition("d4", 208, 263, 14, 16);
    view.defPosition("c4", 222, 271, 14, 16);
    view.defPosition("b4", 236, 279, 14, 16);
    view.defPosition("a4", 250, 287, 14, 16);
    view.defPosition("n3", 54, 191, 14, 16);
    view.defPosition("m3", 68, 199, 14, 16);
    view.defPosition("l3", 82, 207, 14, 16);
    view.defPosition("k3", 96, 215, 14, 16);
    view.defPosition("j3", 110, 223, 14, 16);
    view.defPosition("i3", 124, 231, 14, 16);
    view.defPosition("h3", 138, 239, 14, 16);
    view.defPosition("g3", 152, 247, 14, 16);
    view.defPosition("f3", 166, 255, 14, 16);
    view.defPosition("e3", 180, 263, 14, 16);
    view.defPosition("d3", 194, 271, 14, 16);
    view.defPosition("c3", 208, 279, 14, 16);
    view.defPosition("b3", 222, 287, 14, 16);
    view.defPosition("a3", 236, 295, 14, 16);
    view.defPosition("n2", 40, 199, 14, 16);
    view.defPosition("m2", 54, 207, 14, 16);
    view.defPosition("l2", 68, 215, 14, 16);
    view.defPosition("k2", 82, 223, 14, 16);
    view.defPosition("j2", 96, 231, 14, 16);
    view.defPosition("i2", 110, 239, 14, 16);
    view.defPosition("h2", 124, 247, 14, 16);
    view.defPosition("g2", 138, 255, 14, 16);
    view.defPosition("f2", 152, 263, 14, 16);
    view.defPosition("e2", 166, 271, 14, 16);
    view.defPosition("d2", 180, 279, 14, 16);
    view.defPosition("c2", 194, 287, 14, 16);
    view.defPosition("b2", 208, 295, 14, 16);
    view.defPosition("a2", 222, 303, 14, 16);
    view.defPosition("n1", 26, 207, 14, 16);
    view.defPosition("m1", 40, 215, 14, 16);
    view.defPosition("l1", 54, 223, 14, 16);
    view.defPosition("k1", 68, 231, 14, 16);
    view.defPosition("j1", 82, 239, 14, 16);
    view.defPosition("i1", 96, 247, 14, 16);
    view.defPosition("h1", 110, 255, 14, 16);
    view.defPosition("g1", 124, 263, 14, 16);
    view.defPosition("f1", 138, 271, 14, 16);
    view.defPosition("e1", 152, 279, 14, 16);
    view.defPosition("d1", 166, 287, 14, 16);
    view.defPosition("c1", 180, 295, 14, 16);
    view.defPosition("b1", 194, 303, 14, 16);
    view.defPosition("a1", 208, 311, 14, 16);
}
