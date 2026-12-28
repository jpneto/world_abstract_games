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
    design.checkVersion("drag-n-drop", "false");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("shared-pieces", "true");
	design.checkVersion("ko", "3");							//	3-fold is disallowed
    design.checkVersion("zumo-extension", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Black", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);		//	0	place
    design.addTurn(2, [1]);		//	1	swap
    design.repeatMark();
    design.addTurn(1, [0]);		//	2	place Black
    design.addTurn(1, [2]);		//	3	push opponent
    design.addTurn(2, [0]);		//	4	place White
    design.addTurn(2, [2]);		//	5	push opponent


    design.addPosition("p16", [18, 0, 0, 1, 0, 17]);
    design.addPosition("o16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("n16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("m16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("l16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("k16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("j16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("i16", [18, 0, 0, 1, -1, 17]);
    design.addPosition("h16", [18, 0, 0, 0, -1, 17]);
    design.addPosition("g16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p15", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h15", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g15", [18, 0, -18, 0, -1, 17]);
    design.addPosition("f15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p14", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g14", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f14", [18, 0, -18, 0, -1, 17]);
    design.addPosition("e14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p13", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f13", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e13", [18, 0, -18, 0, -1, 17]);
    design.addPosition("d13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p12", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e12", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d12", [18, 0, -18, 0, -1, 17]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p11", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d11", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c11", [18, 0, -18, 0, -1, 17]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p10", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c10", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b10", [18, 0, -18, 0, -1, 17]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p9", [18, -17, 0, 1, 0, 17]);
    design.addPosition("o9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b9", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a9", [18, 0, -18, 0, -1, 17]);
    design.addPosition("z9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p8", [18, -17, 0, 1, 0, 0]);
    design.addPosition("o8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a8", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z8", [0, 0, -18, 0, -1, 17]);
    design.addPosition("p7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o7", [18, -17, -18, 1, 0, 0]);
    design.addPosition("n7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a7", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z7", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n6", [18, -17, -18, 1, 0, 0]);
    design.addPosition("m6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a6", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z6", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m5", [18, -17, -18, 1, 0, 0]);
    design.addPosition("l5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a5", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z5", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l4", [18, -17, -18, 1, 0, 0]);
    design.addPosition("k4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a4", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z4", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [18, -17, -18, 1, 0, 0]);
    design.addPosition("j3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a3", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z3", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [18, -17, -18, 1, 0, 0]);
    design.addPosition("i2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a2", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z2", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [18, -17, -18, 1, 0, 0]);
    design.addPosition("h1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("g1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("f1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("e1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("d1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("c1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("b1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("a1", [18, -17, -18, 1, -1, 17]);
    design.addPosition("z1", [0, -17, -18, 0, -1, 17]);
    design.addPosition("p0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h0", [0, -17, -18, 1, 0, 0]);
    design.addPosition("g0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("f0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("e0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("d0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("c0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("b0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("a0", [0, -17, -18, 1, -1, 0]);
    design.addPosition("z0", [0, -17, -18, 0, -1, 0]);

    design.addZone("play-zone", 2, [18, 35, 19, 52, 36, 20, 69, 53, 37, 21, 86, 70, 54, 38, 22, 103, 87, 71, 55, 39, 23, 120, 104, 88, 72, 56, 40, 24, 137, 121, 105, 89, 73, 57, 41, 25, 138, 122, 106, 90, 74, 58, 42, 155, 139, 123, 107, 91, 75, 59, 43, 156, 140, 124, 108, 92, 76, 60, 173, 157, 141, 125, 109, 93, 77, 61, 174, 158, 142, 126, 110, 94, 78, 191, 175, 159, 143, 127, 111, 95, 79, 192, 176, 160, 144, 128, 112, 96, 209, 193, 177, 161, 145, 129, 113, 97, 210, 194, 178, 162, 146, 130, 114, 227, 211, 195, 179, 163, 147, 131, 115, 228, 212, 196, 180, 164, 148, 132, 245, 229, 213, 197, 181, 165, 149, 133, 246, 230, 214, 198, 182, 166, 150, 263, 247, 231, 215, 199, 183, 167, 151, 264, 248, 232, 216, 200, 184, 168, 265, 249, 233, 217, 201, 185, 266, 250, 234, 218, 202, 267, 251, 235, 219, 268, 252, 236, 269, 253, 270]);
    design.addZone("play-zone", 1, [18, 35, 19, 52, 36, 20, 69, 53, 37, 21, 86, 70, 54, 38, 22, 103, 87, 71, 55, 39, 23, 120, 104, 88, 72, 56, 40, 24, 137, 121, 105, 89, 73, 57, 41, 25, 138, 122, 106, 90, 74, 58, 42, 155, 139, 123, 107, 91, 75, 59, 43, 156, 140, 124, 108, 92, 76, 60, 173, 157, 141, 125, 109, 93, 77, 61, 174, 158, 142, 126, 110, 94, 78, 191, 175, 159, 143, 127, 111, 95, 79, 192, 176, 160, 144, 128, 112, 96, 209, 193, 177, 161, 145, 129, 113, 97, 210, 194, 178, 162, 146, 130, 114, 227, 211, 195, 179, 163, 147, 131, 115, 228, 212, 196, 180, 164, 148, 132, 245, 229, 213, 197, 181, 165, 149, 133, 246, 230, 214, 198, 182, 166, 150, 263, 247, 231, 215, 199, 183, 167, 151, 264, 248, 232, 216, 200, 184, 168, 265, 249, 233, 217, 201, 185, 266, 250, 234, 218, 202, 267, 251, 235, 219, 268, 252, 236, 269, 253, 270]);
    design.addZone("outer-zone", 2, [0, 17, 1, 34, 2, 51, 3, 68, 4, 85, 5, 102, 6, 119, 7, 136, 8, 154, 26, 172, 44, 190, 62, 208, 80, 226, 98, 244, 116, 262, 134, 280, 152, 281, 169, 282, 186, 283, 203, 284, 220, 285, 237, 286, 254, 287, 271, 288]);
    design.addZone("outer-zone", 1, [0, 17, 1, 34, 2, 51, 3, 68, 4, 85, 5, 102, 6, 119, 7, 136, 8, 154, 26, 172, 44, 190, 62, 208, 80, 226, 98, 244, 116, 262, 134, 280, 152, 281, 169, 282, 186, 283, 203, 284, 220, 285, 237, 286, 254, 287, 271, 288]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.PARAM,	1);	// true
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-8);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [1, 1, 1], 2);
    design.addMove(0, 2, [5, 1, 5], 2);
    design.addMove(0, 2, [4, 1, 4], 2);
    design.addMove(0, 2, [3, 1, 3], 2);
    design.addMove(0, 2, [2, 1, 2], 2);
    design.addMove(0, 2, [0, 1, 0], 2);
    design.addMove(0, 3, [], 2);

//    design.reserve("Black", "Stone", 200);
//    design.reserve("White", "Stone", 200);

}

Dagaz.View.loadImg( "KoMarker", "images/base8/ko.png");
Dagaz.View.loadImg( "PusherMarker", "images/base8/lastmovedmarker.png");
//Dagaz.View.loadImg( "PushableMarker", "images/base8/pushablemarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("KoMarker", "Ko");
    view.defPiece("PusherMarker", "PusherMarker");
//    view.defPiece("PushableMarker", "PushableMarker");
 
    view.defPosition("p16", 207, 43, 18, 20);
    view.defPosition("o16", 225, 53, 18, 20);
    view.defPosition("n16", 243, 63, 18, 20);
    view.defPosition("m16", 261, 73, 18, 20);
    view.defPosition("l16", 279, 83, 18, 20);
    view.defPosition("k16", 297, 93, 18, 20);
    view.defPosition("j16", 315, 103, 18, 20);
    view.defPosition("i16", 333, 113, 18, 20);
    view.defPosition("h16", 351, 123, 18, 20);
    view.defPosition("g16", 369, 133, 18, 20);
    view.defPosition("f16", 387, 143, 18, 20);
    view.defPosition("e16", 405, 153, 18, 20);
    view.defPosition("d16", 423, 163, 18, 20);
    view.defPosition("c16", 441, 173, 18, 20);
    view.defPosition("b16", 459, 183, 18, 20);
    view.defPosition("a16", 477, 193, 18, 20);
    view.defPosition("z16", 495, 203, 18, 20);
    view.defPosition("p15", 189, 53, 18, 20);
    view.defPosition("o15", 207, 63, 18, 20);
    view.defPosition("n15", 225, 73, 18, 20);
    view.defPosition("m15", 243, 83, 18, 20);
    view.defPosition("l15", 261, 93, 18, 20);
    view.defPosition("k15", 279, 103, 18, 20);
    view.defPosition("j15", 297, 113, 18, 20);
    view.defPosition("i15", 315, 123, 18, 20);
    view.defPosition("h15", 333, 133, 18, 20);
    view.defPosition("g15", 351, 143, 18, 20);
    view.defPosition("f15", 369, 153, 18, 20);
    view.defPosition("e15", 387, 163, 18, 20);
    view.defPosition("d15", 405, 173, 18, 20);
    view.defPosition("c15", 423, 183, 18, 20);
    view.defPosition("b15", 441, 193, 18, 20);
    view.defPosition("a15", 459, 203, 18, 20);
    view.defPosition("z15", 477, 213, 18, 20);
    view.defPosition("p14", 171, 63, 18, 20);
    view.defPosition("o14", 189, 73, 18, 20);
    view.defPosition("n14", 207, 83, 18, 20);
    view.defPosition("m14", 225, 93, 18, 20);
    view.defPosition("l14", 243, 103, 18, 20);
    view.defPosition("k14", 261, 113, 18, 20);
    view.defPosition("j14", 279, 123, 18, 20);
    view.defPosition("i14", 297, 133, 18, 20);
    view.defPosition("h14", 315, 143, 18, 20);
    view.defPosition("g14", 333, 153, 18, 20);
    view.defPosition("f14", 351, 163, 18, 20);
    view.defPosition("e14", 369, 173, 18, 20);
    view.defPosition("d14", 387, 183, 18, 20);
    view.defPosition("c14", 405, 193, 18, 20);
    view.defPosition("b14", 423, 203, 18, 20);
    view.defPosition("a14", 441, 213, 18, 20);
    view.defPosition("z14", 459, 223, 18, 20);
    view.defPosition("p13", 153, 73, 18, 20);
    view.defPosition("o13", 171, 83, 18, 20);
    view.defPosition("n13", 189, 93, 18, 20);
    view.defPosition("m13", 207, 103, 18, 20);
    view.defPosition("l13", 225, 113, 18, 20);
    view.defPosition("k13", 243, 123, 18, 20);
    view.defPosition("j13", 261, 133, 18, 20);
    view.defPosition("i13", 279, 143, 18, 20);
    view.defPosition("h13", 297, 153, 18, 20);
    view.defPosition("g13", 315, 163, 18, 20);
    view.defPosition("f13", 333, 173, 18, 20);
    view.defPosition("e13", 351, 183, 18, 20);
    view.defPosition("d13", 369, 193, 18, 20);
    view.defPosition("c13", 387, 203, 18, 20);
    view.defPosition("b13", 405, 213, 18, 20);
    view.defPosition("a13", 423, 223, 18, 20);
    view.defPosition("z13", 441, 233, 18, 20);
    view.defPosition("p12", 135, 83, 18, 20);
    view.defPosition("o12", 153, 93, 18, 20);
    view.defPosition("n12", 171, 103, 18, 20);
    view.defPosition("m12", 189, 113, 18, 20);
    view.defPosition("l12", 207, 123, 18, 20);
    view.defPosition("k12", 225, 133, 18, 20);
    view.defPosition("j12", 243, 143, 18, 20);
    view.defPosition("i12", 261, 153, 18, 20);
    view.defPosition("h12", 279, 163, 18, 20);
    view.defPosition("g12", 297, 173, 18, 20);
    view.defPosition("f12", 315, 183, 18, 20);
    view.defPosition("e12", 333, 193, 18, 20);
    view.defPosition("d12", 351, 203, 18, 20);
    view.defPosition("c12", 369, 213, 18, 20);
    view.defPosition("b12", 387, 223, 18, 20);
    view.defPosition("a12", 405, 233, 18, 20);
    view.defPosition("z12", 423, 243, 18, 20);
    view.defPosition("p11", 117, 93, 18, 20);
    view.defPosition("o11", 135, 103, 18, 20);
    view.defPosition("n11", 153, 113, 18, 20);
    view.defPosition("m11", 171, 123, 18, 20);
    view.defPosition("l11", 189, 133, 18, 20);
    view.defPosition("k11", 207, 143, 18, 20);
    view.defPosition("j11", 225, 153, 18, 20);
    view.defPosition("i11", 243, 163, 18, 20);
    view.defPosition("h11", 261, 173, 18, 20);
    view.defPosition("g11", 279, 183, 18, 20);
    view.defPosition("f11", 297, 193, 18, 20);
    view.defPosition("e11", 315, 203, 18, 20);
    view.defPosition("d11", 333, 213, 18, 20);
    view.defPosition("c11", 351, 223, 18, 20);
    view.defPosition("b11", 369, 233, 18, 20);
    view.defPosition("a11", 387, 243, 18, 20);
    view.defPosition("z11", 405, 253, 18, 20);
    view.defPosition("p10", 99, 103, 18, 20);
    view.defPosition("o10", 117, 113, 18, 20);
    view.defPosition("n10", 135, 123, 18, 20);
    view.defPosition("m10", 153, 133, 18, 20);
    view.defPosition("l10", 171, 143, 18, 20);
    view.defPosition("k10", 189, 153, 18, 20);
    view.defPosition("j10", 207, 163, 18, 20);
    view.defPosition("i10", 225, 173, 18, 20);
    view.defPosition("h10", 243, 183, 18, 20);
    view.defPosition("g10", 261, 193, 18, 20);
    view.defPosition("f10", 279, 203, 18, 20);
    view.defPosition("e10", 297, 213, 18, 20);
    view.defPosition("d10", 315, 223, 18, 20);
    view.defPosition("c10", 333, 233, 18, 20);
    view.defPosition("b10", 351, 243, 18, 20);
    view.defPosition("a10", 369, 253, 18, 20);
    view.defPosition("z10", 387, 263, 18, 20);
    view.defPosition("p9", 81, 113, 18, 20);
    view.defPosition("o9", 99, 123, 18, 20);
    view.defPosition("n9", 117, 133, 18, 20);
    view.defPosition("m9", 135, 143, 18, 20);
    view.defPosition("l9", 153, 153, 18, 20);
    view.defPosition("k9", 171, 163, 18, 20);
    view.defPosition("j9", 189, 173, 18, 20);
    view.defPosition("i9", 207, 183, 18, 20);
    view.defPosition("h9", 225, 193, 18, 20);
    view.defPosition("g9", 243, 203, 18, 20);
    view.defPosition("f9", 261, 213, 18, 20);
    view.defPosition("e9", 279, 223, 18, 20);
    view.defPosition("d9", 297, 233, 18, 20);
    view.defPosition("c9", 315, 243, 18, 20);
    view.defPosition("b9", 333, 253, 18, 20);
    view.defPosition("a9", 351, 263, 18, 20);
    view.defPosition("z9", 369, 273, 18, 20);
    view.defPosition("p8", 63, 123, 18, 20);
    view.defPosition("o8", 81, 133, 18, 20);
    view.defPosition("n8", 99, 143, 18, 20);
    view.defPosition("m8", 117, 153, 18, 20);
    view.defPosition("l8", 135, 163, 18, 20);
    view.defPosition("k8", 153, 173, 18, 20);
    view.defPosition("j8", 171, 183, 18, 20);
    view.defPosition("i8", 189, 193, 18, 20);
    view.defPosition("h8", 207, 203, 18, 20);
    view.defPosition("g8", 225, 213, 18, 20);
    view.defPosition("f8", 243, 223, 18, 20);
    view.defPosition("e8", 261, 233, 18, 20);
    view.defPosition("d8", 279, 243, 18, 20);
    view.defPosition("c8", 297, 253, 18, 20);
    view.defPosition("b8", 315, 263, 18, 20);
    view.defPosition("a8", 333, 273, 18, 20);
    view.defPosition("z8", 351, 283, 18, 20);
    view.defPosition("p7", 45, 133, 18, 20);
    view.defPosition("o7", 63, 143, 18, 20);
    view.defPosition("n7", 81, 153, 18, 20);
    view.defPosition("m7", 99, 163, 18, 20);
    view.defPosition("l7", 117, 173, 18, 20);
    view.defPosition("k7", 135, 183, 18, 20);
    view.defPosition("j7", 153, 193, 18, 20);
    view.defPosition("i7", 171, 203, 18, 20);
    view.defPosition("h7", 189, 213, 18, 20);
    view.defPosition("g7", 207, 223, 18, 20);
    view.defPosition("f7", 225, 233, 18, 20);
    view.defPosition("e7", 243, 243, 18, 20);
    view.defPosition("d7", 261, 253, 18, 20);
    view.defPosition("c7", 279, 263, 18, 20);
    view.defPosition("b7", 297, 273, 18, 20);
    view.defPosition("a7", 315, 283, 18, 20);
    view.defPosition("z7", 333, 293, 18, 20);
    view.defPosition("p6", 27, 143, 18, 20);
    view.defPosition("o6", 45, 153, 18, 20);
    view.defPosition("n6", 63, 163, 18, 20);
    view.defPosition("m6", 81, 173, 18, 20);
    view.defPosition("l6", 99, 183, 18, 20);
    view.defPosition("k6", 117, 193, 18, 20);
    view.defPosition("j6", 135, 203, 18, 20);
    view.defPosition("i6", 153, 213, 18, 20);
    view.defPosition("h6", 171, 223, 18, 20);
    view.defPosition("g6", 189, 233, 18, 20);
    view.defPosition("f6", 207, 243, 18, 20);
    view.defPosition("e6", 225, 253, 18, 20);
    view.defPosition("d6", 243, 263, 18, 20);
    view.defPosition("c6", 261, 273, 18, 20);
    view.defPosition("b6", 279, 283, 18, 20);
    view.defPosition("a6", 297, 293, 18, 20);
    view.defPosition("z6", 315, 303, 18, 20);
    view.defPosition("p5", 9, 153, 18, 20);
    view.defPosition("o5", 27, 163, 18, 20);
    view.defPosition("n5", 45, 173, 18, 20);
    view.defPosition("m5", 63, 183, 18, 20);
    view.defPosition("l5", 81, 193, 18, 20);
    view.defPosition("k5", 99, 203, 18, 20);
    view.defPosition("j5", 117, 213, 18, 20);
    view.defPosition("i5", 135, 223, 18, 20);
    view.defPosition("h5", 153, 233, 18, 20);
    view.defPosition("g5", 171, 243, 18, 20);
    view.defPosition("f5", 189, 253, 18, 20);
    view.defPosition("e5", 207, 263, 18, 20);
    view.defPosition("d5", 225, 273, 18, 20);
    view.defPosition("c5", 243, 283, 18, 20);
    view.defPosition("b5", 261, 293, 18, 20);
    view.defPosition("a5", 279, 303, 18, 20);
    view.defPosition("z5", 297, 313, 18, 20);
    view.defPosition("p4", -9, 163, 18, 20);
    view.defPosition("o4", 9, 173, 18, 20);
    view.defPosition("n4", 27, 183, 18, 20);
    view.defPosition("m4", 45, 193, 18, 20);
    view.defPosition("l4", 63, 203, 18, 20);
    view.defPosition("k4", 81, 213, 18, 20);
    view.defPosition("j4", 99, 223, 18, 20);
    view.defPosition("i4", 117, 233, 18, 20);
    view.defPosition("h4", 135, 243, 18, 20);
    view.defPosition("g4", 153, 253, 18, 20);
    view.defPosition("f4", 171, 263, 18, 20);
    view.defPosition("e4", 189, 273, 18, 20);
    view.defPosition("d4", 207, 283, 18, 20);
    view.defPosition("c4", 225, 293, 18, 20);
    view.defPosition("b4", 243, 303, 18, 20);
    view.defPosition("a4", 261, 313, 18, 20);
    view.defPosition("z4", 279, 323, 18, 20);
    view.defPosition("p3", -27, 173, 18, 20);
    view.defPosition("o3", -9, 183, 18, 20);
    view.defPosition("n3", 9, 193, 18, 20);
    view.defPosition("m3", 27, 203, 18, 20);
    view.defPosition("l3", 45, 213, 18, 20);
    view.defPosition("k3", 63, 223, 18, 20);
    view.defPosition("j3", 81, 233, 18, 20);
    view.defPosition("i3", 99, 243, 18, 20);
    view.defPosition("h3", 117, 253, 18, 20);
    view.defPosition("g3", 135, 263, 18, 20);
    view.defPosition("f3", 153, 273, 18, 20);
    view.defPosition("e3", 171, 283, 18, 20);
    view.defPosition("d3", 189, 293, 18, 20);
    view.defPosition("c3", 207, 303, 18, 20);
    view.defPosition("b3", 225, 313, 18, 20);
    view.defPosition("a3", 243, 323, 18, 20);
    view.defPosition("z3", 261, 333, 18, 20);
    view.defPosition("p2", -45, 183, 18, 20);
    view.defPosition("o2", -27, 193, 18, 20);
    view.defPosition("n2", -9, 203, 18, 20);
    view.defPosition("m2", 9, 213, 18, 20);
    view.defPosition("l2", 27, 223, 18, 20);
    view.defPosition("k2", 45, 233, 18, 20);
    view.defPosition("j2", 63, 243, 18, 20);
    view.defPosition("i2", 81, 253, 18, 20);
    view.defPosition("h2", 99, 263, 18, 20);
    view.defPosition("g2", 117, 273, 18, 20);
    view.defPosition("f2", 135, 283, 18, 20);
    view.defPosition("e2", 153, 293, 18, 20);
    view.defPosition("d2", 171, 303, 18, 20);
    view.defPosition("c2", 189, 313, 18, 20);
    view.defPosition("b2", 207, 323, 18, 20);
    view.defPosition("a2", 225, 333, 18, 20);
    view.defPosition("z2", 243, 343, 18, 20);
    view.defPosition("p1", -63, 193, 18, 20);
    view.defPosition("o1", -45, 203, 18, 20);
    view.defPosition("n1", -27, 213, 18, 20);
    view.defPosition("m1", -9, 223, 18, 20);
    view.defPosition("l1", 9, 233, 18, 20);
    view.defPosition("k1", 27, 243, 18, 20);
    view.defPosition("j1", 45, 253, 18, 20);
    view.defPosition("i1", 63, 263, 18, 20);
    view.defPosition("h1", 81, 273, 18, 20);
    view.defPosition("g1", 99, 283, 18, 20);
    view.defPosition("f1", 117, 293, 18, 20);
    view.defPosition("e1", 135, 303, 18, 20);
    view.defPosition("d1", 153, 313, 18, 20);
    view.defPosition("c1", 171, 323, 18, 20);
    view.defPosition("b1", 189, 333, 18, 20);
    view.defPosition("a1", 207, 343, 18, 20);
    view.defPosition("z1", 225, 353, 18, 20);
    view.defPosition("p0", -81, 203, 18, 20);
    view.defPosition("o0", -63, 213, 18, 20);
    view.defPosition("n0", -45, 223, 18, 20);
    view.defPosition("m0", -27, 233, 18, 20);
    view.defPosition("l0", -9, 243, 18, 20);
    view.defPosition("k0", 9, 253, 18, 20);
    view.defPosition("j0", 27, 263, 18, 20);
    view.defPosition("i0", 45, 273, 18, 20);
    view.defPosition("h0", 63, 283, 18, 20);
    view.defPosition("g0", 81, 293, 18, 20);
    view.defPosition("f0", 99, 303, 18, 20);
    view.defPosition("e0", 117, 313, 18, 20);
    view.defPosition("d0", 135, 323, 18, 20);
    view.defPosition("c0", 153, 333, 18, 20);
    view.defPosition("b0", 171, 343, 18, 20);
    view.defPosition("a0", 189, 353, 18, 20);
    view.defPosition("z0", 207, 363, 18, 20);
}
