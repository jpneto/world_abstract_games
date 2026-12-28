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
    design.checkVersion("show-captures", "false");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("lifeline-invariant", "true");
    design.checkVersion("ko", "immediate");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Black", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [1]);			//	0	Black setup
    design.addTurn(1, [1]);			//	1	Black setup
    design.addTurn(2, [1,2]);		//	2	White setup/swap
    design.addTurn(2, [1]);			//	3	White setup
    design.repeatMark();
    design.addTurn(1, [0]);			//	4	Black normal
    design.addTurn(2, [0]);			//	5	White normal


    design.addPosition("q17", [18, 0, 0, 1, 0, 17]);
    design.addPosition("p17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("o17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("n17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("m17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("l17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("k17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("j17", [18, 0, 0, 1, -1, 17]);
    design.addPosition("i17", [18, 0, 0, 0, -1, 17]);
    design.addPosition("h17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q16", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("o16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("n16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("m16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("l16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("k16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("j16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("i16", [18, -17, -18, 1, -1, 17]);
    design.addPosition("h16", [18, 0, -18, 0, -1, 17]);
    design.addPosition("g16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q15", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p15", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("q14", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p14", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("q13", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p13", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("q12", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p12", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("q11", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p11", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("q10", [18, -17, 0, 1, 0, 17]);
    design.addPosition("p10", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("q9", [18, -17, 0, 1, 0, 0]);
    design.addPosition("p9", [18, -17, -18, 1, -1, 17]);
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
    design.addPosition("a9", [0, 0, -18, 0, -1, 17]);
    design.addPosition("q8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p8", [18, -17, -18, 1, 0, 0]);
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
    design.addPosition("a8", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q7", [0, 0, 0, 0, 0, 0]);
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
    design.addPosition("a7", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q6", [0, 0, 0, 0, 0, 0]);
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
    design.addPosition("a6", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q5", [0, 0, 0, 0, 0, 0]);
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
    design.addPosition("a5", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q4", [0, 0, 0, 0, 0, 0]);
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
    design.addPosition("a4", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q3", [0, 0, 0, 0, 0, 0]);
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
    design.addPosition("a3", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q2", [0, 0, 0, 0, 0, 0]);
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
    design.addPosition("a2", [0, -17, -18, 0, -1, 17]);
    design.addPosition("q1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, -17, -18, 1, 0, 0]);
    design.addPosition("h1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("g1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("f1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("e1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("d1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("c1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("b1", [0, -17, -18, 1, -1, 0]);
    design.addPosition("a1", [0, -17, -18, 0, -1, 0]);

    design.addZone("board-zone", 2, [0, 17, 1, 34, 18, 2, 51, 35, 19, 3, 68, 52, 36, 20, 4, 85, 69, 53, 37, 21, 5, 102, 86, 70, 54, 38, 22, 6, 119, 103, 87, 71, 55, 39, 23, 7, 136, 120, 104, 88, 72, 56, 40, 24, 8, 137, 121, 105, 89, 73, 57, 41, 25, 154, 138, 122, 106, 90, 74, 58, 42, 26, 155, 139, 123, 107, 91, 75, 59, 43, 172, 156, 140, 124, 108, 92, 76, 60, 44, 173, 157, 141, 125, 109, 93, 77, 61, 190, 174, 158, 142, 126, 110, 94, 78, 62, 191, 175, 159, 143, 127, 111, 95, 79, 208, 192, 176, 160, 144, 128, 112, 96, 80, 209, 193, 177, 161, 145, 129, 113, 97, 226, 210, 194, 178, 162, 146, 130, 114, 98, 227, 211, 195, 179, 163, 147, 131, 115, 244, 228, 212, 196, 180, 164, 148, 132, 116, 245, 229, 213, 197, 181, 165, 149, 133, 262, 246, 230, 214, 198, 182, 166, 150, 134, 263, 247, 231, 215, 199, 183, 167, 151, 280, 264, 248, 232, 216, 200, 184, 168, 152, 281, 265, 249, 233, 217, 201, 185, 169, 282, 266, 250, 234, 218, 202, 186, 283, 267, 251, 235, 219, 203, 284, 268, 252, 236, 220, 285, 269, 253, 237, 286, 270, 254, 287, 271, 288]);
    design.addZone("board-zone", 1, [0, 17, 1, 34, 18, 2, 51, 35, 19, 3, 68, 52, 36, 20, 4, 85, 69, 53, 37, 21, 5, 102, 86, 70, 54, 38, 22, 6, 119, 103, 87, 71, 55, 39, 23, 7, 136, 120, 104, 88, 72, 56, 40, 24, 8, 137, 121, 105, 89, 73, 57, 41, 25, 154, 138, 122, 106, 90, 74, 58, 42, 26, 155, 139, 123, 107, 91, 75, 59, 43, 172, 156, 140, 124, 108, 92, 76, 60, 44, 173, 157, 141, 125, 109, 93, 77, 61, 190, 174, 158, 142, 126, 110, 94, 78, 62, 191, 175, 159, 143, 127, 111, 95, 79, 208, 192, 176, 160, 144, 128, 112, 96, 80, 209, 193, 177, 161, 145, 129, 113, 97, 226, 210, 194, 178, 162, 146, 130, 114, 98, 227, 211, 195, 179, 163, 147, 131, 115, 244, 228, 212, 196, 180, 164, 148, 132, 116, 245, 229, 213, 197, 181, 165, 149, 133, 262, 246, 230, 214, 198, 182, 166, 150, 134, 263, 247, 231, 215, 199, 183, 167, 151, 280, 264, 248, 232, 216, 200, 184, 168, 152, 281, 265, 249, 233, 217, 201, 185, 169, 282, 266, 250, 234, 218, 202, 186, 283, 267, 251, 235, 219, 203, 284, 268, 252, 236, 220, 285, 269, 253, 237, 286, 270, 254, 287, 271, 288]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	43);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	35);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	27);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	19);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	11);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [2, 0, 4, 1, 5, 3], 1);
    design.addDrop(0, 2, [], 2);

//    design.reserve("Black", "Stone", 100);
//    design.reserve("White", "Stone", 100);

}

Dagaz.View.loadImg( "Ko", "images/base9/ko.png");
Dagaz.View.loadImg( "LastMovedMarker", "images/base9/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
// don't show    view.defPiece("Ko", "Ko"); 
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("q17", 205, 12, 21, 24);
    view.defPosition("p17", 226, 24, 21, 24);
    view.defPosition("o17", 247, 36, 21, 24);
    view.defPosition("n17", 268, 48, 21, 24);
    view.defPosition("m17", 289, 60, 21, 24);
    view.defPosition("l17", 310, 72, 21, 24);
    view.defPosition("k17", 331, 84, 21, 24);
    view.defPosition("j17", 352, 96, 21, 24);
    view.defPosition("i17", 373, 108, 21, 24);
    view.defPosition("h17", 394, 120, 21, 24);
    view.defPosition("g17", 415, 132, 21, 24);
    view.defPosition("f17", 436, 144, 21, 24);
    view.defPosition("e17", 457, 156, 21, 24);
    view.defPosition("d17", 478, 168, 21, 24);
    view.defPosition("c17", 499, 180, 21, 24);
    view.defPosition("b17", 520, 192, 21, 24);
    view.defPosition("a17", 541, 204, 21, 24);
    view.defPosition("q16", 184, 24, 21, 24);
    view.defPosition("p16", 205, 36, 21, 24);
    view.defPosition("o16", 226, 48, 21, 24);
    view.defPosition("n16", 247, 60, 21, 24);
    view.defPosition("m16", 268, 72, 21, 24);
    view.defPosition("l16", 289, 84, 21, 24);
    view.defPosition("k16", 310, 96, 21, 24);
    view.defPosition("j16", 331, 108, 21, 24);
    view.defPosition("i16", 352, 120, 21, 24);
    view.defPosition("h16", 373, 132, 21, 24);
    view.defPosition("g16", 394, 144, 21, 24);
    view.defPosition("f16", 415, 156, 21, 24);
    view.defPosition("e16", 436, 168, 21, 24);
    view.defPosition("d16", 457, 180, 21, 24);
    view.defPosition("c16", 478, 192, 21, 24);
    view.defPosition("b16", 499, 204, 21, 24);
    view.defPosition("a16", 520, 216, 21, 24);
    view.defPosition("q15", 163, 36, 21, 24);
    view.defPosition("p15", 184, 48, 21, 24);
    view.defPosition("o15", 205, 60, 21, 24);
    view.defPosition("n15", 226, 72, 21, 24);
    view.defPosition("m15", 247, 84, 21, 24);
    view.defPosition("l15", 268, 96, 21, 24);
    view.defPosition("k15", 289, 108, 21, 24);
    view.defPosition("j15", 310, 120, 21, 24);
    view.defPosition("i15", 331, 132, 21, 24);
    view.defPosition("h15", 352, 144, 21, 24);
    view.defPosition("g15", 373, 156, 21, 24);
    view.defPosition("f15", 394, 168, 21, 24);
    view.defPosition("e15", 415, 180, 21, 24);
    view.defPosition("d15", 436, 192, 21, 24);
    view.defPosition("c15", 457, 204, 21, 24);
    view.defPosition("b15", 478, 216, 21, 24);
    view.defPosition("a15", 499, 228, 21, 24);
    view.defPosition("q14", 142, 48, 21, 24);
    view.defPosition("p14", 163, 60, 21, 24);
    view.defPosition("o14", 184, 72, 21, 24);
    view.defPosition("n14", 205, 84, 21, 24);
    view.defPosition("m14", 226, 96, 21, 24);
    view.defPosition("l14", 247, 108, 21, 24);
    view.defPosition("k14", 268, 120, 21, 24);
    view.defPosition("j14", 289, 132, 21, 24);
    view.defPosition("i14", 310, 144, 21, 24);
    view.defPosition("h14", 331, 156, 21, 24);
    view.defPosition("g14", 352, 168, 21, 24);
    view.defPosition("f14", 373, 180, 21, 24);
    view.defPosition("e14", 394, 192, 21, 24);
    view.defPosition("d14", 415, 204, 21, 24);
    view.defPosition("c14", 436, 216, 21, 24);
    view.defPosition("b14", 457, 228, 21, 24);
    view.defPosition("a14", 478, 240, 21, 24);
    view.defPosition("q13", 121, 60, 21, 24);
    view.defPosition("p13", 142, 72, 21, 24);
    view.defPosition("o13", 163, 84, 21, 24);
    view.defPosition("n13", 184, 96, 21, 24);
    view.defPosition("m13", 205, 108, 21, 24);
    view.defPosition("l13", 226, 120, 21, 24);
    view.defPosition("k13", 247, 132, 21, 24);
    view.defPosition("j13", 268, 144, 21, 24);
    view.defPosition("i13", 289, 156, 21, 24);
    view.defPosition("h13", 310, 168, 21, 24);
    view.defPosition("g13", 331, 180, 21, 24);
    view.defPosition("f13", 352, 192, 21, 24);
    view.defPosition("e13", 373, 204, 21, 24);
    view.defPosition("d13", 394, 216, 21, 24);
    view.defPosition("c13", 415, 228, 21, 24);
    view.defPosition("b13", 436, 240, 21, 24);
    view.defPosition("a13", 457, 252, 21, 24);
    view.defPosition("q12", 100, 72, 21, 24);
    view.defPosition("p12", 121, 84, 21, 24);
    view.defPosition("o12", 142, 96, 21, 24);
    view.defPosition("n12", 163, 108, 21, 24);
    view.defPosition("m12", 184, 120, 21, 24);
    view.defPosition("l12", 205, 132, 21, 24);
    view.defPosition("k12", 226, 144, 21, 24);
    view.defPosition("j12", 247, 156, 21, 24);
    view.defPosition("i12", 268, 168, 21, 24);
    view.defPosition("h12", 289, 180, 21, 24);
    view.defPosition("g12", 310, 192, 21, 24);
    view.defPosition("f12", 331, 204, 21, 24);
    view.defPosition("e12", 352, 216, 21, 24);
    view.defPosition("d12", 373, 228, 21, 24);
    view.defPosition("c12", 394, 240, 21, 24);
    view.defPosition("b12", 415, 252, 21, 24);
    view.defPosition("a12", 436, 264, 21, 24);
    view.defPosition("q11", 79, 84, 21, 24);
    view.defPosition("p11", 100, 96, 21, 24);
    view.defPosition("o11", 121, 108, 21, 24);
    view.defPosition("n11", 142, 120, 21, 24);
    view.defPosition("m11", 163, 132, 21, 24);
    view.defPosition("l11", 184, 144, 21, 24);
    view.defPosition("k11", 205, 156, 21, 24);
    view.defPosition("j11", 226, 168, 21, 24);
    view.defPosition("i11", 247, 180, 21, 24);
    view.defPosition("h11", 268, 192, 21, 24);
    view.defPosition("g11", 289, 204, 21, 24);
    view.defPosition("f11", 310, 216, 21, 24);
    view.defPosition("e11", 331, 228, 21, 24);
    view.defPosition("d11", 352, 240, 21, 24);
    view.defPosition("c11", 373, 252, 21, 24);
    view.defPosition("b11", 394, 264, 21, 24);
    view.defPosition("a11", 415, 276, 21, 24);
    view.defPosition("q10", 58, 96, 21, 24);
    view.defPosition("p10", 79, 108, 21, 24);
    view.defPosition("o10", 100, 120, 21, 24);
    view.defPosition("n10", 121, 132, 21, 24);
    view.defPosition("m10", 142, 144, 21, 24);
    view.defPosition("l10", 163, 156, 21, 24);
    view.defPosition("k10", 184, 168, 21, 24);
    view.defPosition("j10", 205, 180, 21, 24);
    view.defPosition("i10", 226, 192, 21, 24);
    view.defPosition("h10", 247, 204, 21, 24);
    view.defPosition("g10", 268, 216, 21, 24);
    view.defPosition("f10", 289, 228, 21, 24);
    view.defPosition("e10", 310, 240, 21, 24);
    view.defPosition("d10", 331, 252, 21, 24);
    view.defPosition("c10", 352, 264, 21, 24);
    view.defPosition("b10", 373, 276, 21, 24);
    view.defPosition("a10", 394, 288, 21, 24);
    view.defPosition("q9", 37, 108, 21, 24);
    view.defPosition("p9", 58, 120, 21, 24);
    view.defPosition("o9", 79, 132, 21, 24);
    view.defPosition("n9", 100, 144, 21, 24);
    view.defPosition("m9", 121, 156, 21, 24);
    view.defPosition("l9", 142, 168, 21, 24);
    view.defPosition("k9", 163, 180, 21, 24);
    view.defPosition("j9", 184, 192, 21, 24);
    view.defPosition("i9", 205, 204, 21, 24);
    view.defPosition("h9", 226, 216, 21, 24);
    view.defPosition("g9", 247, 228, 21, 24);
    view.defPosition("f9", 268, 240, 21, 24);
    view.defPosition("e9", 289, 252, 21, 24);
    view.defPosition("d9", 310, 264, 21, 24);
    view.defPosition("c9", 331, 276, 21, 24);
    view.defPosition("b9", 352, 288, 21, 24);
    view.defPosition("a9", 373, 300, 21, 24);
    view.defPosition("q8", 16, 120, 21, 24);
    view.defPosition("p8", 37, 132, 21, 24);
    view.defPosition("o8", 58, 144, 21, 24);
    view.defPosition("n8", 79, 156, 21, 24);
    view.defPosition("m8", 100, 168, 21, 24);
    view.defPosition("l8", 121, 180, 21, 24);
    view.defPosition("k8", 142, 192, 21, 24);
    view.defPosition("j8", 163, 204, 21, 24);
    view.defPosition("i8", 184, 216, 21, 24);
    view.defPosition("h8", 205, 228, 21, 24);
    view.defPosition("g8", 226, 240, 21, 24);
    view.defPosition("f8", 247, 252, 21, 24);
    view.defPosition("e8", 268, 264, 21, 24);
    view.defPosition("d8", 289, 276, 21, 24);
    view.defPosition("c8", 310, 288, 21, 24);
    view.defPosition("b8", 331, 300, 21, 24);
    view.defPosition("a8", 352, 312, 21, 24);
    view.defPosition("q7", -5, 132, 21, 24);
    view.defPosition("p7", 16, 144, 21, 24);
    view.defPosition("o7", 37, 156, 21, 24);
    view.defPosition("n7", 58, 168, 21, 24);
    view.defPosition("m7", 79, 180, 21, 24);
    view.defPosition("l7", 100, 192, 21, 24);
    view.defPosition("k7", 121, 204, 21, 24);
    view.defPosition("j7", 142, 216, 21, 24);
    view.defPosition("i7", 163, 228, 21, 24);
    view.defPosition("h7", 184, 240, 21, 24);
    view.defPosition("g7", 205, 252, 21, 24);
    view.defPosition("f7", 226, 264, 21, 24);
    view.defPosition("e7", 247, 276, 21, 24);
    view.defPosition("d7", 268, 288, 21, 24);
    view.defPosition("c7", 289, 300, 21, 24);
    view.defPosition("b7", 310, 312, 21, 24);
    view.defPosition("a7", 331, 324, 21, 24);
    view.defPosition("q6", -26, 144, 21, 24);
    view.defPosition("p6", -5, 156, 21, 24);
    view.defPosition("o6", 16, 168, 21, 24);
    view.defPosition("n6", 37, 180, 21, 24);
    view.defPosition("m6", 58, 192, 21, 24);
    view.defPosition("l6", 79, 204, 21, 24);
    view.defPosition("k6", 100, 216, 21, 24);
    view.defPosition("j6", 121, 228, 21, 24);
    view.defPosition("i6", 142, 240, 21, 24);
    view.defPosition("h6", 163, 252, 21, 24);
    view.defPosition("g6", 184, 264, 21, 24);
    view.defPosition("f6", 205, 276, 21, 24);
    view.defPosition("e6", 226, 288, 21, 24);
    view.defPosition("d6", 247, 300, 21, 24);
    view.defPosition("c6", 268, 312, 21, 24);
    view.defPosition("b6", 289, 324, 21, 24);
    view.defPosition("a6", 310, 336, 21, 24);
    view.defPosition("q5", -47, 156, 21, 24);
    view.defPosition("p5", -26, 168, 21, 24);
    view.defPosition("o5", -5, 180, 21, 24);
    view.defPosition("n5", 16, 192, 21, 24);
    view.defPosition("m5", 37, 204, 21, 24);
    view.defPosition("l5", 58, 216, 21, 24);
    view.defPosition("k5", 79, 228, 21, 24);
    view.defPosition("j5", 100, 240, 21, 24);
    view.defPosition("i5", 121, 252, 21, 24);
    view.defPosition("h5", 142, 264, 21, 24);
    view.defPosition("g5", 163, 276, 21, 24);
    view.defPosition("f5", 184, 288, 21, 24);
    view.defPosition("e5", 205, 300, 21, 24);
    view.defPosition("d5", 226, 312, 21, 24);
    view.defPosition("c5", 247, 324, 21, 24);
    view.defPosition("b5", 268, 336, 21, 24);
    view.defPosition("a5", 289, 348, 21, 24);
    view.defPosition("q4", -68, 168, 21, 24);
    view.defPosition("p4", -47, 180, 21, 24);
    view.defPosition("o4", -26, 192, 21, 24);
    view.defPosition("n4", -5, 204, 21, 24);
    view.defPosition("m4", 16, 216, 21, 24);
    view.defPosition("l4", 37, 228, 21, 24);
    view.defPosition("k4", 58, 240, 21, 24);
    view.defPosition("j4", 79, 252, 21, 24);
    view.defPosition("i4", 100, 264, 21, 24);
    view.defPosition("h4", 121, 276, 21, 24);
    view.defPosition("g4", 142, 288, 21, 24);
    view.defPosition("f4", 163, 300, 21, 24);
    view.defPosition("e4", 184, 312, 21, 24);
    view.defPosition("d4", 205, 324, 21, 24);
    view.defPosition("c4", 226, 336, 21, 24);
    view.defPosition("b4", 247, 348, 21, 24);
    view.defPosition("a4", 268, 360, 21, 24);
    view.defPosition("q3", -89, 180, 21, 24);
    view.defPosition("p3", -68, 192, 21, 24);
    view.defPosition("o3", -47, 204, 21, 24);
    view.defPosition("n3", -26, 216, 21, 24);
    view.defPosition("m3", -5, 228, 21, 24);
    view.defPosition("l3", 16, 240, 21, 24);
    view.defPosition("k3", 37, 252, 21, 24);
    view.defPosition("j3", 58, 264, 21, 24);
    view.defPosition("i3", 79, 276, 21, 24);
    view.defPosition("h3", 100, 288, 21, 24);
    view.defPosition("g3", 121, 300, 21, 24);
    view.defPosition("f3", 142, 312, 21, 24);
    view.defPosition("e3", 163, 324, 21, 24);
    view.defPosition("d3", 184, 336, 21, 24);
    view.defPosition("c3", 205, 348, 21, 24);
    view.defPosition("b3", 226, 360, 21, 24);
    view.defPosition("a3", 247, 372, 21, 24);
    view.defPosition("q2", -110, 192, 21, 24);
    view.defPosition("p2", -89, 204, 21, 24);
    view.defPosition("o2", -68, 216, 21, 24);
    view.defPosition("n2", -47, 228, 21, 24);
    view.defPosition("m2", -26, 240, 21, 24);
    view.defPosition("l2", -5, 252, 21, 24);
    view.defPosition("k2", 16, 264, 21, 24);
    view.defPosition("j2", 37, 276, 21, 24);
    view.defPosition("i2", 58, 288, 21, 24);
    view.defPosition("h2", 79, 300, 21, 24);
    view.defPosition("g2", 100, 312, 21, 24);
    view.defPosition("f2", 121, 324, 21, 24);
    view.defPosition("e2", 142, 336, 21, 24);
    view.defPosition("d2", 163, 348, 21, 24);
    view.defPosition("c2", 184, 360, 21, 24);
    view.defPosition("b2", 205, 372, 21, 24);
    view.defPosition("a2", 226, 384, 21, 24);
    view.defPosition("q1", -131, 204, 21, 24);
    view.defPosition("p1", -110, 216, 21, 24);
    view.defPosition("o1", -89, 228, 21, 24);
    view.defPosition("n1", -68, 240, 21, 24);
    view.defPosition("m1", -47, 252, 21, 24);
    view.defPosition("l1", -26, 264, 21, 24);
    view.defPosition("k1", -5, 276, 21, 24);
    view.defPosition("j1", 16, 288, 21, 24);
    view.defPosition("i1", 37, 300, 21, 24);
    view.defPosition("h1", 58, 312, 21, 24);
    view.defPosition("g1", 79, 324, 21, 24);
    view.defPosition("f1", 100, 336, 21, 24);
    view.defPosition("e1", 121, 348, 21, 24);
    view.defPosition("d1", 142, 360, 21, 24);
    view.defPosition("c1", 163, 372, 21, 24);
    view.defPosition("b1", 184, 384, 21, 24);
    view.defPosition("a1", 205, 396, 21, 24);
}
