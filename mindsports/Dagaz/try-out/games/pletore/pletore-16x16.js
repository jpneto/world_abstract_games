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


    design.addPosition("a16", [0, 1, 16, 0]);
    design.addPosition("b16", [-1, 1, 16, 0]);
    design.addPosition("c16", [-1, 1, 16, 0]);
    design.addPosition("d16", [-1, 1, 16, 0]);
    design.addPosition("e16", [-1, 1, 16, 0]);
    design.addPosition("f16", [-1, 1, 16, 0]);
    design.addPosition("g16", [-1, 1, 16, 0]);
    design.addPosition("h16", [-1, 1, 16, 0]);
    design.addPosition("i16", [-1, 1, 16, 0]);
    design.addPosition("j16", [-1, 1, 16, 0]);
    design.addPosition("k16", [-1, 1, 16, 0]);
    design.addPosition("l16", [-1, 1, 16, 0]);
    design.addPosition("m16", [-1, 1, 16, 0]);
    design.addPosition("n16", [-1, 1, 16, 0]);
    design.addPosition("o16", [-1, 1, 16, 0]);
    design.addPosition("p16", [-1, 0, 16, 0]);
    design.addPosition("a15", [0, 1, 16, -16]);
    design.addPosition("b15", [-1, 1, 16, -16]);
    design.addPosition("c15", [-1, 1, 16, -16]);
    design.addPosition("d15", [-1, 1, 16, -16]);
    design.addPosition("e15", [-1, 1, 16, -16]);
    design.addPosition("f15", [-1, 1, 16, -16]);
    design.addPosition("g15", [-1, 1, 16, -16]);
    design.addPosition("h15", [-1, 1, 16, -16]);
    design.addPosition("i15", [-1, 1, 16, -16]);
    design.addPosition("j15", [-1, 1, 16, -16]);
    design.addPosition("k15", [-1, 1, 16, -16]);
    design.addPosition("l15", [-1, 1, 16, -16]);
    design.addPosition("m15", [-1, 1, 16, -16]);
    design.addPosition("n15", [-1, 1, 16, -16]);
    design.addPosition("o15", [-1, 1, 16, -16]);
    design.addPosition("p15", [-1, 0, 16, -16]);
    design.addPosition("a14", [0, 1, 16, -16]);
    design.addPosition("b14", [-1, 1, 16, -16]);
    design.addPosition("c14", [-1, 1, 16, -16]);
    design.addPosition("d14", [-1, 1, 16, -16]);
    design.addPosition("e14", [-1, 1, 16, -16]);
    design.addPosition("f14", [-1, 1, 16, -16]);
    design.addPosition("g14", [-1, 1, 16, -16]);
    design.addPosition("h14", [-1, 1, 16, -16]);
    design.addPosition("i14", [-1, 1, 16, -16]);
    design.addPosition("j14", [-1, 1, 16, -16]);
    design.addPosition("k14", [-1, 1, 16, -16]);
    design.addPosition("l14", [-1, 1, 16, -16]);
    design.addPosition("m14", [-1, 1, 16, -16]);
    design.addPosition("n14", [-1, 1, 16, -16]);
    design.addPosition("o14", [-1, 1, 16, -16]);
    design.addPosition("p14", [-1, 0, 16, -16]);
    design.addPosition("a13", [0, 1, 16, -16]);
    design.addPosition("b13", [-1, 1, 16, -16]);
    design.addPosition("c13", [-1, 1, 16, -16]);
    design.addPosition("d13", [-1, 1, 16, -16]);
    design.addPosition("e13", [-1, 1, 16, -16]);
    design.addPosition("f13", [-1, 1, 16, -16]);
    design.addPosition("g13", [-1, 1, 16, -16]);
    design.addPosition("h13", [-1, 1, 16, -16]);
    design.addPosition("i13", [-1, 1, 16, -16]);
    design.addPosition("j13", [-1, 1, 16, -16]);
    design.addPosition("k13", [-1, 1, 16, -16]);
    design.addPosition("l13", [-1, 1, 16, -16]);
    design.addPosition("m13", [-1, 1, 16, -16]);
    design.addPosition("n13", [-1, 1, 16, -16]);
    design.addPosition("o13", [-1, 1, 16, -16]);
    design.addPosition("p13", [-1, 0, 16, -16]);
    design.addPosition("a12", [0, 1, 16, -16]);
    design.addPosition("b12", [-1, 1, 16, -16]);
    design.addPosition("c12", [-1, 1, 16, -16]);
    design.addPosition("d12", [-1, 1, 16, -16]);
    design.addPosition("e12", [-1, 1, 16, -16]);
    design.addPosition("f12", [-1, 1, 16, -16]);
    design.addPosition("g12", [-1, 1, 16, -16]);
    design.addPosition("h12", [-1, 1, 16, -16]);
    design.addPosition("i12", [-1, 1, 16, -16]);
    design.addPosition("j12", [-1, 1, 16, -16]);
    design.addPosition("k12", [-1, 1, 16, -16]);
    design.addPosition("l12", [-1, 1, 16, -16]);
    design.addPosition("m12", [-1, 1, 16, -16]);
    design.addPosition("n12", [-1, 1, 16, -16]);
    design.addPosition("o12", [-1, 1, 16, -16]);
    design.addPosition("p12", [-1, 0, 16, -16]);
    design.addPosition("a11", [0, 1, 16, -16]);
    design.addPosition("b11", [-1, 1, 16, -16]);
    design.addPosition("c11", [-1, 1, 16, -16]);
    design.addPosition("d11", [-1, 1, 16, -16]);
    design.addPosition("e11", [-1, 1, 16, -16]);
    design.addPosition("f11", [-1, 1, 16, -16]);
    design.addPosition("g11", [-1, 1, 16, -16]);
    design.addPosition("h11", [-1, 1, 16, -16]);
    design.addPosition("i11", [-1, 1, 16, -16]);
    design.addPosition("j11", [-1, 1, 16, -16]);
    design.addPosition("k11", [-1, 1, 16, -16]);
    design.addPosition("l11", [-1, 1, 16, -16]);
    design.addPosition("m11", [-1, 1, 16, -16]);
    design.addPosition("n11", [-1, 1, 16, -16]);
    design.addPosition("o11", [-1, 1, 16, -16]);
    design.addPosition("p11", [-1, 0, 16, -16]);
    design.addPosition("a10", [0, 1, 16, -16]);
    design.addPosition("b10", [-1, 1, 16, -16]);
    design.addPosition("c10", [-1, 1, 16, -16]);
    design.addPosition("d10", [-1, 1, 16, -16]);
    design.addPosition("e10", [-1, 1, 16, -16]);
    design.addPosition("f10", [-1, 1, 16, -16]);
    design.addPosition("g10", [-1, 1, 16, -16]);
    design.addPosition("h10", [-1, 1, 16, -16]);
    design.addPosition("i10", [-1, 1, 16, -16]);
    design.addPosition("j10", [-1, 1, 16, -16]);
    design.addPosition("k10", [-1, 1, 16, -16]);
    design.addPosition("l10", [-1, 1, 16, -16]);
    design.addPosition("m10", [-1, 1, 16, -16]);
    design.addPosition("n10", [-1, 1, 16, -16]);
    design.addPosition("o10", [-1, 1, 16, -16]);
    design.addPosition("p10", [-1, 0, 16, -16]);
    design.addPosition("a9", [0, 1, 16, -16]);
    design.addPosition("b9", [-1, 1, 16, -16]);
    design.addPosition("c9", [-1, 1, 16, -16]);
    design.addPosition("d9", [-1, 1, 16, -16]);
    design.addPosition("e9", [-1, 1, 16, -16]);
    design.addPosition("f9", [-1, 1, 16, -16]);
    design.addPosition("g9", [-1, 1, 16, -16]);
    design.addPosition("h9", [-1, 1, 16, -16]);
    design.addPosition("i9", [-1, 1, 16, -16]);
    design.addPosition("j9", [-1, 1, 16, -16]);
    design.addPosition("k9", [-1, 1, 16, -16]);
    design.addPosition("l9", [-1, 1, 16, -16]);
    design.addPosition("m9", [-1, 1, 16, -16]);
    design.addPosition("n9", [-1, 1, 16, -16]);
    design.addPosition("o9", [-1, 1, 16, -16]);
    design.addPosition("p9", [-1, 0, 16, -16]);
    design.addPosition("a8", [0, 1, 16, -16]);
    design.addPosition("b8", [-1, 1, 16, -16]);
    design.addPosition("c8", [-1, 1, 16, -16]);
    design.addPosition("d8", [-1, 1, 16, -16]);
    design.addPosition("e8", [-1, 1, 16, -16]);
    design.addPosition("f8", [-1, 1, 16, -16]);
    design.addPosition("g8", [-1, 1, 16, -16]);
    design.addPosition("h8", [-1, 1, 16, -16]);
    design.addPosition("i8", [-1, 1, 16, -16]);
    design.addPosition("j8", [-1, 1, 16, -16]);
    design.addPosition("k8", [-1, 1, 16, -16]);
    design.addPosition("l8", [-1, 1, 16, -16]);
    design.addPosition("m8", [-1, 1, 16, -16]);
    design.addPosition("n8", [-1, 1, 16, -16]);
    design.addPosition("o8", [-1, 1, 16, -16]);
    design.addPosition("p8", [-1, 0, 16, -16]);
    design.addPosition("a7", [0, 1, 16, -16]);
    design.addPosition("b7", [-1, 1, 16, -16]);
    design.addPosition("c7", [-1, 1, 16, -16]);
    design.addPosition("d7", [-1, 1, 16, -16]);
    design.addPosition("e7", [-1, 1, 16, -16]);
    design.addPosition("f7", [-1, 1, 16, -16]);
    design.addPosition("g7", [-1, 1, 16, -16]);
    design.addPosition("h7", [-1, 1, 16, -16]);
    design.addPosition("i7", [-1, 1, 16, -16]);
    design.addPosition("j7", [-1, 1, 16, -16]);
    design.addPosition("k7", [-1, 1, 16, -16]);
    design.addPosition("l7", [-1, 1, 16, -16]);
    design.addPosition("m7", [-1, 1, 16, -16]);
    design.addPosition("n7", [-1, 1, 16, -16]);
    design.addPosition("o7", [-1, 1, 16, -16]);
    design.addPosition("p7", [-1, 0, 16, -16]);
    design.addPosition("a6", [0, 1, 16, -16]);
    design.addPosition("b6", [-1, 1, 16, -16]);
    design.addPosition("c6", [-1, 1, 16, -16]);
    design.addPosition("d6", [-1, 1, 16, -16]);
    design.addPosition("e6", [-1, 1, 16, -16]);
    design.addPosition("f6", [-1, 1, 16, -16]);
    design.addPosition("g6", [-1, 1, 16, -16]);
    design.addPosition("h6", [-1, 1, 16, -16]);
    design.addPosition("i6", [-1, 1, 16, -16]);
    design.addPosition("j6", [-1, 1, 16, -16]);
    design.addPosition("k6", [-1, 1, 16, -16]);
    design.addPosition("l6", [-1, 1, 16, -16]);
    design.addPosition("m6", [-1, 1, 16, -16]);
    design.addPosition("n6", [-1, 1, 16, -16]);
    design.addPosition("o6", [-1, 1, 16, -16]);
    design.addPosition("p6", [-1, 0, 16, -16]);
    design.addPosition("a5", [0, 1, 16, -16]);
    design.addPosition("b5", [-1, 1, 16, -16]);
    design.addPosition("c5", [-1, 1, 16, -16]);
    design.addPosition("d5", [-1, 1, 16, -16]);
    design.addPosition("e5", [-1, 1, 16, -16]);
    design.addPosition("f5", [-1, 1, 16, -16]);
    design.addPosition("g5", [-1, 1, 16, -16]);
    design.addPosition("h5", [-1, 1, 16, -16]);
    design.addPosition("i5", [-1, 1, 16, -16]);
    design.addPosition("j5", [-1, 1, 16, -16]);
    design.addPosition("k5", [-1, 1, 16, -16]);
    design.addPosition("l5", [-1, 1, 16, -16]);
    design.addPosition("m5", [-1, 1, 16, -16]);
    design.addPosition("n5", [-1, 1, 16, -16]);
    design.addPosition("o5", [-1, 1, 16, -16]);
    design.addPosition("p5", [-1, 0, 16, -16]);
    design.addPosition("a4", [0, 1, 16, -16]);
    design.addPosition("b4", [-1, 1, 16, -16]);
    design.addPosition("c4", [-1, 1, 16, -16]);
    design.addPosition("d4", [-1, 1, 16, -16]);
    design.addPosition("e4", [-1, 1, 16, -16]);
    design.addPosition("f4", [-1, 1, 16, -16]);
    design.addPosition("g4", [-1, 1, 16, -16]);
    design.addPosition("h4", [-1, 1, 16, -16]);
    design.addPosition("i4", [-1, 1, 16, -16]);
    design.addPosition("j4", [-1, 1, 16, -16]);
    design.addPosition("k4", [-1, 1, 16, -16]);
    design.addPosition("l4", [-1, 1, 16, -16]);
    design.addPosition("m4", [-1, 1, 16, -16]);
    design.addPosition("n4", [-1, 1, 16, -16]);
    design.addPosition("o4", [-1, 1, 16, -16]);
    design.addPosition("p4", [-1, 0, 16, -16]);
    design.addPosition("a3", [0, 1, 16, -16]);
    design.addPosition("b3", [-1, 1, 16, -16]);
    design.addPosition("c3", [-1, 1, 16, -16]);
    design.addPosition("d3", [-1, 1, 16, -16]);
    design.addPosition("e3", [-1, 1, 16, -16]);
    design.addPosition("f3", [-1, 1, 16, -16]);
    design.addPosition("g3", [-1, 1, 16, -16]);
    design.addPosition("h3", [-1, 1, 16, -16]);
    design.addPosition("i3", [-1, 1, 16, -16]);
    design.addPosition("j3", [-1, 1, 16, -16]);
    design.addPosition("k3", [-1, 1, 16, -16]);
    design.addPosition("l3", [-1, 1, 16, -16]);
    design.addPosition("m3", [-1, 1, 16, -16]);
    design.addPosition("n3", [-1, 1, 16, -16]);
    design.addPosition("o3", [-1, 1, 16, -16]);
    design.addPosition("p3", [-1, 0, 16, -16]);
    design.addPosition("a2", [0, 1, 16, -16]);
    design.addPosition("b2", [-1, 1, 16, -16]);
    design.addPosition("c2", [-1, 1, 16, -16]);
    design.addPosition("d2", [-1, 1, 16, -16]);
    design.addPosition("e2", [-1, 1, 16, -16]);
    design.addPosition("f2", [-1, 1, 16, -16]);
    design.addPosition("g2", [-1, 1, 16, -16]);
    design.addPosition("h2", [-1, 1, 16, -16]);
    design.addPosition("i2", [-1, 1, 16, -16]);
    design.addPosition("j2", [-1, 1, 16, -16]);
    design.addPosition("k2", [-1, 1, 16, -16]);
    design.addPosition("l2", [-1, 1, 16, -16]);
    design.addPosition("m2", [-1, 1, 16, -16]);
    design.addPosition("n2", [-1, 1, 16, -16]);
    design.addPosition("o2", [-1, 1, 16, -16]);
    design.addPosition("p2", [-1, 0, 16, -16]);
    design.addPosition("a1", [0, 1, 0, -16]);
    design.addPosition("b1", [-1, 1, 0, -16]);
    design.addPosition("c1", [-1, 1, 0, -16]);
    design.addPosition("d1", [-1, 1, 0, -16]);
    design.addPosition("e1", [-1, 1, 0, -16]);
    design.addPosition("f1", [-1, 1, 0, -16]);
    design.addPosition("g1", [-1, 1, 0, -16]);
    design.addPosition("h1", [-1, 1, 0, -16]);
    design.addPosition("i1", [-1, 1, 0, -16]);
    design.addPosition("j1", [-1, 1, 0, -16]);
    design.addPosition("k1", [-1, 1, 0, -16]);
    design.addPosition("l1", [-1, 1, 0, -16]);
    design.addPosition("m1", [-1, 1, 0, -16]);
    design.addPosition("n1", [-1, 1, 0, -16]);
    design.addPosition("o1", [-1, 1, 0, -16]);
    design.addPosition("p1", [-1, 0, 0, -16]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [256]);
    design.addZone("button-zone", 1, [256]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/16x16/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/16x16/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/16x16/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a16", 34, 14, 24, 24);
    view.defPosition("b16", 58, 14, 24, 24);
    view.defPosition("c16", 82, 14, 24, 24);
    view.defPosition("d16", 106, 14, 24, 24);
    view.defPosition("e16", 130, 14, 24, 24);
    view.defPosition("f16", 154, 14, 24, 24);
    view.defPosition("g16", 178, 14, 24, 24);
    view.defPosition("h16", 202, 14, 24, 24);
    view.defPosition("i16", 226, 14, 24, 24);
    view.defPosition("j16", 250, 14, 24, 24);
    view.defPosition("k16", 274, 14, 24, 24);
    view.defPosition("l16", 298, 14, 24, 24);
    view.defPosition("m16", 322, 14, 24, 24);
    view.defPosition("n16", 346, 14, 24, 24);
    view.defPosition("o16", 370, 14, 24, 24);
    view.defPosition("p16", 394, 14, 24, 24);
    view.defPosition("a15", 34, 38, 24, 24);
    view.defPosition("b15", 58, 38, 24, 24);
    view.defPosition("c15", 82, 38, 24, 24);
    view.defPosition("d15", 106, 38, 24, 24);
    view.defPosition("e15", 130, 38, 24, 24);
    view.defPosition("f15", 154, 38, 24, 24);
    view.defPosition("g15", 178, 38, 24, 24);
    view.defPosition("h15", 202, 38, 24, 24);
    view.defPosition("i15", 226, 38, 24, 24);
    view.defPosition("j15", 250, 38, 24, 24);
    view.defPosition("k15", 274, 38, 24, 24);
    view.defPosition("l15", 298, 38, 24, 24);
    view.defPosition("m15", 322, 38, 24, 24);
    view.defPosition("n15", 346, 38, 24, 24);
    view.defPosition("o15", 370, 38, 24, 24);
    view.defPosition("p15", 394, 38, 24, 24);
    view.defPosition("a14", 34, 62, 24, 24);
    view.defPosition("b14", 58, 62, 24, 24);
    view.defPosition("c14", 82, 62, 24, 24);
    view.defPosition("d14", 106, 62, 24, 24);
    view.defPosition("e14", 130, 62, 24, 24);
    view.defPosition("f14", 154, 62, 24, 24);
    view.defPosition("g14", 178, 62, 24, 24);
    view.defPosition("h14", 202, 62, 24, 24);
    view.defPosition("i14", 226, 62, 24, 24);
    view.defPosition("j14", 250, 62, 24, 24);
    view.defPosition("k14", 274, 62, 24, 24);
    view.defPosition("l14", 298, 62, 24, 24);
    view.defPosition("m14", 322, 62, 24, 24);
    view.defPosition("n14", 346, 62, 24, 24);
    view.defPosition("o14", 370, 62, 24, 24);
    view.defPosition("p14", 394, 62, 24, 24);
    view.defPosition("a13", 34, 86, 24, 24);
    view.defPosition("b13", 58, 86, 24, 24);
    view.defPosition("c13", 82, 86, 24, 24);
    view.defPosition("d13", 106, 86, 24, 24);
    view.defPosition("e13", 130, 86, 24, 24);
    view.defPosition("f13", 154, 86, 24, 24);
    view.defPosition("g13", 178, 86, 24, 24);
    view.defPosition("h13", 202, 86, 24, 24);
    view.defPosition("i13", 226, 86, 24, 24);
    view.defPosition("j13", 250, 86, 24, 24);
    view.defPosition("k13", 274, 86, 24, 24);
    view.defPosition("l13", 298, 86, 24, 24);
    view.defPosition("m13", 322, 86, 24, 24);
    view.defPosition("n13", 346, 86, 24, 24);
    view.defPosition("o13", 370, 86, 24, 24);
    view.defPosition("p13", 394, 86, 24, 24);
    view.defPosition("a12", 34, 110, 24, 24);
    view.defPosition("b12", 58, 110, 24, 24);
    view.defPosition("c12", 82, 110, 24, 24);
    view.defPosition("d12", 106, 110, 24, 24);
    view.defPosition("e12", 130, 110, 24, 24);
    view.defPosition("f12", 154, 110, 24, 24);
    view.defPosition("g12", 178, 110, 24, 24);
    view.defPosition("h12", 202, 110, 24, 24);
    view.defPosition("i12", 226, 110, 24, 24);
    view.defPosition("j12", 250, 110, 24, 24);
    view.defPosition("k12", 274, 110, 24, 24);
    view.defPosition("l12", 298, 110, 24, 24);
    view.defPosition("m12", 322, 110, 24, 24);
    view.defPosition("n12", 346, 110, 24, 24);
    view.defPosition("o12", 370, 110, 24, 24);
    view.defPosition("p12", 394, 110, 24, 24);
    view.defPosition("a11", 34, 134, 24, 24);
    view.defPosition("b11", 58, 134, 24, 24);
    view.defPosition("c11", 82, 134, 24, 24);
    view.defPosition("d11", 106, 134, 24, 24);
    view.defPosition("e11", 130, 134, 24, 24);
    view.defPosition("f11", 154, 134, 24, 24);
    view.defPosition("g11", 178, 134, 24, 24);
    view.defPosition("h11", 202, 134, 24, 24);
    view.defPosition("i11", 226, 134, 24, 24);
    view.defPosition("j11", 250, 134, 24, 24);
    view.defPosition("k11", 274, 134, 24, 24);
    view.defPosition("l11", 298, 134, 24, 24);
    view.defPosition("m11", 322, 134, 24, 24);
    view.defPosition("n11", 346, 134, 24, 24);
    view.defPosition("o11", 370, 134, 24, 24);
    view.defPosition("p11", 394, 134, 24, 24);
    view.defPosition("a10", 34, 158, 24, 24);
    view.defPosition("b10", 58, 158, 24, 24);
    view.defPosition("c10", 82, 158, 24, 24);
    view.defPosition("d10", 106, 158, 24, 24);
    view.defPosition("e10", 130, 158, 24, 24);
    view.defPosition("f10", 154, 158, 24, 24);
    view.defPosition("g10", 178, 158, 24, 24);
    view.defPosition("h10", 202, 158, 24, 24);
    view.defPosition("i10", 226, 158, 24, 24);
    view.defPosition("j10", 250, 158, 24, 24);
    view.defPosition("k10", 274, 158, 24, 24);
    view.defPosition("l10", 298, 158, 24, 24);
    view.defPosition("m10", 322, 158, 24, 24);
    view.defPosition("n10", 346, 158, 24, 24);
    view.defPosition("o10", 370, 158, 24, 24);
    view.defPosition("p10", 394, 158, 24, 24);
    view.defPosition("a9", 34, 182, 24, 24);
    view.defPosition("b9", 58, 182, 24, 24);
    view.defPosition("c9", 82, 182, 24, 24);
    view.defPosition("d9", 106, 182, 24, 24);
    view.defPosition("e9", 130, 182, 24, 24);
    view.defPosition("f9", 154, 182, 24, 24);
    view.defPosition("g9", 178, 182, 24, 24);
    view.defPosition("h9", 202, 182, 24, 24);
    view.defPosition("i9", 226, 182, 24, 24);
    view.defPosition("j9", 250, 182, 24, 24);
    view.defPosition("k9", 274, 182, 24, 24);
    view.defPosition("l9", 298, 182, 24, 24);
    view.defPosition("m9", 322, 182, 24, 24);
    view.defPosition("n9", 346, 182, 24, 24);
    view.defPosition("o9", 370, 182, 24, 24);
    view.defPosition("p9", 394, 182, 24, 24);
    view.defPosition("a8", 34, 206, 24, 24);
    view.defPosition("b8", 58, 206, 24, 24);
    view.defPosition("c8", 82, 206, 24, 24);
    view.defPosition("d8", 106, 206, 24, 24);
    view.defPosition("e8", 130, 206, 24, 24);
    view.defPosition("f8", 154, 206, 24, 24);
    view.defPosition("g8", 178, 206, 24, 24);
    view.defPosition("h8", 202, 206, 24, 24);
    view.defPosition("i8", 226, 206, 24, 24);
    view.defPosition("j8", 250, 206, 24, 24);
    view.defPosition("k8", 274, 206, 24, 24);
    view.defPosition("l8", 298, 206, 24, 24);
    view.defPosition("m8", 322, 206, 24, 24);
    view.defPosition("n8", 346, 206, 24, 24);
    view.defPosition("o8", 370, 206, 24, 24);
    view.defPosition("p8", 394, 206, 24, 24);
    view.defPosition("a7", 34, 230, 24, 24);
    view.defPosition("b7", 58, 230, 24, 24);
    view.defPosition("c7", 82, 230, 24, 24);
    view.defPosition("d7", 106, 230, 24, 24);
    view.defPosition("e7", 130, 230, 24, 24);
    view.defPosition("f7", 154, 230, 24, 24);
    view.defPosition("g7", 178, 230, 24, 24);
    view.defPosition("h7", 202, 230, 24, 24);
    view.defPosition("i7", 226, 230, 24, 24);
    view.defPosition("j7", 250, 230, 24, 24);
    view.defPosition("k7", 274, 230, 24, 24);
    view.defPosition("l7", 298, 230, 24, 24);
    view.defPosition("m7", 322, 230, 24, 24);
    view.defPosition("n7", 346, 230, 24, 24);
    view.defPosition("o7", 370, 230, 24, 24);
    view.defPosition("p7", 394, 230, 24, 24);
    view.defPosition("a6", 34, 254, 24, 24);
    view.defPosition("b6", 58, 254, 24, 24);
    view.defPosition("c6", 82, 254, 24, 24);
    view.defPosition("d6", 106, 254, 24, 24);
    view.defPosition("e6", 130, 254, 24, 24);
    view.defPosition("f6", 154, 254, 24, 24);
    view.defPosition("g6", 178, 254, 24, 24);
    view.defPosition("h6", 202, 254, 24, 24);
    view.defPosition("i6", 226, 254, 24, 24);
    view.defPosition("j6", 250, 254, 24, 24);
    view.defPosition("k6", 274, 254, 24, 24);
    view.defPosition("l6", 298, 254, 24, 24);
    view.defPosition("m6", 322, 254, 24, 24);
    view.defPosition("n6", 346, 254, 24, 24);
    view.defPosition("o6", 370, 254, 24, 24);
    view.defPosition("p6", 394, 254, 24, 24);
    view.defPosition("a5", 34, 278, 24, 24);
    view.defPosition("b5", 58, 278, 24, 24);
    view.defPosition("c5", 82, 278, 24, 24);
    view.defPosition("d5", 106, 278, 24, 24);
    view.defPosition("e5", 130, 278, 24, 24);
    view.defPosition("f5", 154, 278, 24, 24);
    view.defPosition("g5", 178, 278, 24, 24);
    view.defPosition("h5", 202, 278, 24, 24);
    view.defPosition("i5", 226, 278, 24, 24);
    view.defPosition("j5", 250, 278, 24, 24);
    view.defPosition("k5", 274, 278, 24, 24);
    view.defPosition("l5", 298, 278, 24, 24);
    view.defPosition("m5", 322, 278, 24, 24);
    view.defPosition("n5", 346, 278, 24, 24);
    view.defPosition("o5", 370, 278, 24, 24);
    view.defPosition("p5", 394, 278, 24, 24);
    view.defPosition("a4", 34, 302, 24, 24);
    view.defPosition("b4", 58, 302, 24, 24);
    view.defPosition("c4", 82, 302, 24, 24);
    view.defPosition("d4", 106, 302, 24, 24);
    view.defPosition("e4", 130, 302, 24, 24);
    view.defPosition("f4", 154, 302, 24, 24);
    view.defPosition("g4", 178, 302, 24, 24);
    view.defPosition("h4", 202, 302, 24, 24);
    view.defPosition("i4", 226, 302, 24, 24);
    view.defPosition("j4", 250, 302, 24, 24);
    view.defPosition("k4", 274, 302, 24, 24);
    view.defPosition("l4", 298, 302, 24, 24);
    view.defPosition("m4", 322, 302, 24, 24);
    view.defPosition("n4", 346, 302, 24, 24);
    view.defPosition("o4", 370, 302, 24, 24);
    view.defPosition("p4", 394, 302, 24, 24);
    view.defPosition("a3", 34, 326, 24, 24);
    view.defPosition("b3", 58, 326, 24, 24);
    view.defPosition("c3", 82, 326, 24, 24);
    view.defPosition("d3", 106, 326, 24, 24);
    view.defPosition("e3", 130, 326, 24, 24);
    view.defPosition("f3", 154, 326, 24, 24);
    view.defPosition("g3", 178, 326, 24, 24);
    view.defPosition("h3", 202, 326, 24, 24);
    view.defPosition("i3", 226, 326, 24, 24);
    view.defPosition("j3", 250, 326, 24, 24);
    view.defPosition("k3", 274, 326, 24, 24);
    view.defPosition("l3", 298, 326, 24, 24);
    view.defPosition("m3", 322, 326, 24, 24);
    view.defPosition("n3", 346, 326, 24, 24);
    view.defPosition("o3", 370, 326, 24, 24);
    view.defPosition("p3", 394, 326, 24, 24);
    view.defPosition("a2", 34, 350, 24, 24);
    view.defPosition("b2", 58, 350, 24, 24);
    view.defPosition("c2", 82, 350, 24, 24);
    view.defPosition("d2", 106, 350, 24, 24);
    view.defPosition("e2", 130, 350, 24, 24);
    view.defPosition("f2", 154, 350, 24, 24);
    view.defPosition("g2", 178, 350, 24, 24);
    view.defPosition("h2", 202, 350, 24, 24);
    view.defPosition("i2", 226, 350, 24, 24);
    view.defPosition("j2", 250, 350, 24, 24);
    view.defPosition("k2", 274, 350, 24, 24);
    view.defPosition("l2", 298, 350, 24, 24);
    view.defPosition("m2", 322, 350, 24, 24);
    view.defPosition("n2", 346, 350, 24, 24);
    view.defPosition("o2", 370, 350, 24, 24);
    view.defPosition("p2", 394, 350, 24, 24);
    view.defPosition("a1", 34, 374, 24, 24);
    view.defPosition("b1", 58, 374, 24, 24);
    view.defPosition("c1", 82, 374, 24, 24);
    view.defPosition("d1", 106, 374, 24, 24);
    view.defPosition("e1", 130, 374, 24, 24);
    view.defPosition("f1", 154, 374, 24, 24);
    view.defPosition("g1", 178, 374, 24, 24);
    view.defPosition("h1", 202, 374, 24, 24);
    view.defPosition("i1", 226, 374, 24, 24);
    view.defPosition("j1", 250, 374, 24, 24);
    view.defPosition("k1", 274, 374, 24, 24);
    view.defPosition("l1", 298, 374, 24, 24);
    view.defPosition("m1", 322, 374, 24, 24);
    view.defPosition("n1", 346, 374, 24, 24);
    view.defPosition("o1", 370, 374, 24, 24);
    view.defPosition("p1", 394, 374, 24, 24);
    view.defPosition("btn", 6, 402, 23, 23);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
