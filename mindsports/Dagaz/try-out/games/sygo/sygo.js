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
    design.checkVersion("show-drops", "true");
    design.checkVersion("sygo-turncontinuation", "true");
    design.checkVersion("sygo-extension", "true");
    design.checkVersion("sygo-goal", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("White", [1, 0, 3, 2]);
    design.addPlayer("Black", [0, 1, 2, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a19", [0, 1, 19, 0]);
    design.addPosition("b19", [-1, 1, 19, 0]);
    design.addPosition("c19", [-1, 1, 19, 0]);
    design.addPosition("d19", [-1, 1, 19, 0]);
    design.addPosition("e19", [-1, 1, 19, 0]);
    design.addPosition("f19", [-1, 1, 19, 0]);
    design.addPosition("g19", [-1, 1, 19, 0]);
    design.addPosition("h19", [-1, 1, 19, 0]);
    design.addPosition("i19", [-1, 1, 19, 0]);
    design.addPosition("j19", [-1, 1, 19, 0]);
    design.addPosition("k19", [-1, 1, 19, 0]);
    design.addPosition("l19", [-1, 1, 19, 0]);
    design.addPosition("m19", [-1, 1, 19, 0]);
    design.addPosition("n19", [-1, 1, 19, 0]);
    design.addPosition("o19", [-1, 1, 19, 0]);
    design.addPosition("p19", [-1, 1, 19, 0]);
    design.addPosition("q19", [-1, 1, 19, 0]);
    design.addPosition("r19", [-1, 1, 19, 0]);
    design.addPosition("s19", [-1, 0, 19, 0]);
    design.addPosition("a18", [0, 1, 19, -19]);
    design.addPosition("b18", [-1, 1, 19, -19]);
    design.addPosition("c18", [-1, 1, 19, -19]);
    design.addPosition("d18", [-1, 1, 19, -19]);
    design.addPosition("e18", [-1, 1, 19, -19]);
    design.addPosition("f18", [-1, 1, 19, -19]);
    design.addPosition("g18", [-1, 1, 19, -19]);
    design.addPosition("h18", [-1, 1, 19, -19]);
    design.addPosition("i18", [-1, 1, 19, -19]);
    design.addPosition("j18", [-1, 1, 19, -19]);
    design.addPosition("k18", [-1, 1, 19, -19]);
    design.addPosition("l18", [-1, 1, 19, -19]);
    design.addPosition("m18", [-1, 1, 19, -19]);
    design.addPosition("n18", [-1, 1, 19, -19]);
    design.addPosition("o18", [-1, 1, 19, -19]);
    design.addPosition("p18", [-1, 1, 19, -19]);
    design.addPosition("q18", [-1, 1, 19, -19]);
    design.addPosition("r18", [-1, 1, 19, -19]);
    design.addPosition("s18", [-1, 0, 19, -19]);
    design.addPosition("a17", [0, 1, 19, -19]);
    design.addPosition("b17", [-1, 1, 19, -19]);
    design.addPosition("c17", [-1, 1, 19, -19]);
    design.addPosition("d17", [-1, 1, 19, -19]);
    design.addPosition("e17", [-1, 1, 19, -19]);
    design.addPosition("f17", [-1, 1, 19, -19]);
    design.addPosition("g17", [-1, 1, 19, -19]);
    design.addPosition("h17", [-1, 1, 19, -19]);
    design.addPosition("i17", [-1, 1, 19, -19]);
    design.addPosition("j17", [-1, 1, 19, -19]);
    design.addPosition("k17", [-1, 1, 19, -19]);
    design.addPosition("l17", [-1, 1, 19, -19]);
    design.addPosition("m17", [-1, 1, 19, -19]);
    design.addPosition("n17", [-1, 1, 19, -19]);
    design.addPosition("o17", [-1, 1, 19, -19]);
    design.addPosition("p17", [-1, 1, 19, -19]);
    design.addPosition("q17", [-1, 1, 19, -19]);
    design.addPosition("r17", [-1, 1, 19, -19]);
    design.addPosition("s17", [-1, 0, 19, -19]);
    design.addPosition("a16", [0, 1, 19, -19]);
    design.addPosition("b16", [-1, 1, 19, -19]);
    design.addPosition("c16", [-1, 1, 19, -19]);
    design.addPosition("d16", [-1, 1, 19, -19]);
    design.addPosition("e16", [-1, 1, 19, -19]);
    design.addPosition("f16", [-1, 1, 19, -19]);
    design.addPosition("g16", [-1, 1, 19, -19]);
    design.addPosition("h16", [-1, 1, 19, -19]);
    design.addPosition("i16", [-1, 1, 19, -19]);
    design.addPosition("j16", [-1, 1, 19, -19]);
    design.addPosition("k16", [-1, 1, 19, -19]);
    design.addPosition("l16", [-1, 1, 19, -19]);
    design.addPosition("m16", [-1, 1, 19, -19]);
    design.addPosition("n16", [-1, 1, 19, -19]);
    design.addPosition("o16", [-1, 1, 19, -19]);
    design.addPosition("p16", [-1, 1, 19, -19]);
    design.addPosition("q16", [-1, 1, 19, -19]);
    design.addPosition("r16", [-1, 1, 19, -19]);
    design.addPosition("s16", [-1, 0, 19, -19]);
    design.addPosition("a15", [0, 1, 19, -19]);
    design.addPosition("b15", [-1, 1, 19, -19]);
    design.addPosition("c15", [-1, 1, 19, -19]);
    design.addPosition("d15", [-1, 1, 19, -19]);
    design.addPosition("e15", [-1, 1, 19, -19]);
    design.addPosition("f15", [-1, 1, 19, -19]);
    design.addPosition("g15", [-1, 1, 19, -19]);
    design.addPosition("h15", [-1, 1, 19, -19]);
    design.addPosition("i15", [-1, 1, 19, -19]);
    design.addPosition("j15", [-1, 1, 19, -19]);
    design.addPosition("k15", [-1, 1, 19, -19]);
    design.addPosition("l15", [-1, 1, 19, -19]);
    design.addPosition("m15", [-1, 1, 19, -19]);
    design.addPosition("n15", [-1, 1, 19, -19]);
    design.addPosition("o15", [-1, 1, 19, -19]);
    design.addPosition("p15", [-1, 1, 19, -19]);
    design.addPosition("q15", [-1, 1, 19, -19]);
    design.addPosition("r15", [-1, 1, 19, -19]);
    design.addPosition("s15", [-1, 0, 19, -19]);
    design.addPosition("a14", [0, 1, 19, -19]);
    design.addPosition("b14", [-1, 1, 19, -19]);
    design.addPosition("c14", [-1, 1, 19, -19]);
    design.addPosition("d14", [-1, 1, 19, -19]);
    design.addPosition("e14", [-1, 1, 19, -19]);
    design.addPosition("f14", [-1, 1, 19, -19]);
    design.addPosition("g14", [-1, 1, 19, -19]);
    design.addPosition("h14", [-1, 1, 19, -19]);
    design.addPosition("i14", [-1, 1, 19, -19]);
    design.addPosition("j14", [-1, 1, 19, -19]);
    design.addPosition("k14", [-1, 1, 19, -19]);
    design.addPosition("l14", [-1, 1, 19, -19]);
    design.addPosition("m14", [-1, 1, 19, -19]);
    design.addPosition("n14", [-1, 1, 19, -19]);
    design.addPosition("o14", [-1, 1, 19, -19]);
    design.addPosition("p14", [-1, 1, 19, -19]);
    design.addPosition("q14", [-1, 1, 19, -19]);
    design.addPosition("r14", [-1, 1, 19, -19]);
    design.addPosition("s14", [-1, 0, 19, -19]);
    design.addPosition("a13", [0, 1, 19, -19]);
    design.addPosition("b13", [-1, 1, 19, -19]);
    design.addPosition("c13", [-1, 1, 19, -19]);
    design.addPosition("d13", [-1, 1, 19, -19]);
    design.addPosition("e13", [-1, 1, 19, -19]);
    design.addPosition("f13", [-1, 1, 19, -19]);
    design.addPosition("g13", [-1, 1, 19, -19]);
    design.addPosition("h13", [-1, 1, 19, -19]);
    design.addPosition("i13", [-1, 1, 19, -19]);
    design.addPosition("j13", [-1, 1, 19, -19]);
    design.addPosition("k13", [-1, 1, 19, -19]);
    design.addPosition("l13", [-1, 1, 19, -19]);
    design.addPosition("m13", [-1, 1, 19, -19]);
    design.addPosition("n13", [-1, 1, 19, -19]);
    design.addPosition("o13", [-1, 1, 19, -19]);
    design.addPosition("p13", [-1, 1, 19, -19]);
    design.addPosition("q13", [-1, 1, 19, -19]);
    design.addPosition("r13", [-1, 1, 19, -19]);
    design.addPosition("s13", [-1, 0, 19, -19]);
    design.addPosition("a12", [0, 1, 19, -19]);
    design.addPosition("b12", [-1, 1, 19, -19]);
    design.addPosition("c12", [-1, 1, 19, -19]);
    design.addPosition("d12", [-1, 1, 19, -19]);
    design.addPosition("e12", [-1, 1, 19, -19]);
    design.addPosition("f12", [-1, 1, 19, -19]);
    design.addPosition("g12", [-1, 1, 19, -19]);
    design.addPosition("h12", [-1, 1, 19, -19]);
    design.addPosition("i12", [-1, 1, 19, -19]);
    design.addPosition("j12", [-1, 1, 19, -19]);
    design.addPosition("k12", [-1, 1, 19, -19]);
    design.addPosition("l12", [-1, 1, 19, -19]);
    design.addPosition("m12", [-1, 1, 19, -19]);
    design.addPosition("n12", [-1, 1, 19, -19]);
    design.addPosition("o12", [-1, 1, 19, -19]);
    design.addPosition("p12", [-1, 1, 19, -19]);
    design.addPosition("q12", [-1, 1, 19, -19]);
    design.addPosition("r12", [-1, 1, 19, -19]);
    design.addPosition("s12", [-1, 0, 19, -19]);
    design.addPosition("a11", [0, 1, 19, -19]);
    design.addPosition("b11", [-1, 1, 19, -19]);
    design.addPosition("c11", [-1, 1, 19, -19]);
    design.addPosition("d11", [-1, 1, 19, -19]);
    design.addPosition("e11", [-1, 1, 19, -19]);
    design.addPosition("f11", [-1, 1, 19, -19]);
    design.addPosition("g11", [-1, 1, 19, -19]);
    design.addPosition("h11", [-1, 1, 19, -19]);
    design.addPosition("i11", [-1, 1, 19, -19]);
    design.addPosition("j11", [-1, 1, 19, -19]);
    design.addPosition("k11", [-1, 1, 19, -19]);
    design.addPosition("l11", [-1, 1, 19, -19]);
    design.addPosition("m11", [-1, 1, 19, -19]);
    design.addPosition("n11", [-1, 1, 19, -19]);
    design.addPosition("o11", [-1, 1, 19, -19]);
    design.addPosition("p11", [-1, 1, 19, -19]);
    design.addPosition("q11", [-1, 1, 19, -19]);
    design.addPosition("r11", [-1, 1, 19, -19]);
    design.addPosition("s11", [-1, 0, 19, -19]);
    design.addPosition("a10", [0, 1, 19, -19]);
    design.addPosition("b10", [-1, 1, 19, -19]);
    design.addPosition("c10", [-1, 1, 19, -19]);
    design.addPosition("d10", [-1, 1, 19, -19]);
    design.addPosition("e10", [-1, 1, 19, -19]);
    design.addPosition("f10", [-1, 1, 19, -19]);
    design.addPosition("g10", [-1, 1, 19, -19]);
    design.addPosition("h10", [-1, 1, 19, -19]);
    design.addPosition("i10", [-1, 1, 19, -19]);
    design.addPosition("j10", [-1, 1, 19, -19]);
    design.addPosition("k10", [-1, 1, 19, -19]);
    design.addPosition("l10", [-1, 1, 19, -19]);
    design.addPosition("m10", [-1, 1, 19, -19]);
    design.addPosition("n10", [-1, 1, 19, -19]);
    design.addPosition("o10", [-1, 1, 19, -19]);
    design.addPosition("p10", [-1, 1, 19, -19]);
    design.addPosition("q10", [-1, 1, 19, -19]);
    design.addPosition("r10", [-1, 1, 19, -19]);
    design.addPosition("s10", [-1, 0, 19, -19]);
    design.addPosition("a9", [0, 1, 19, -19]);
    design.addPosition("b9", [-1, 1, 19, -19]);
    design.addPosition("c9", [-1, 1, 19, -19]);
    design.addPosition("d9", [-1, 1, 19, -19]);
    design.addPosition("e9", [-1, 1, 19, -19]);
    design.addPosition("f9", [-1, 1, 19, -19]);
    design.addPosition("g9", [-1, 1, 19, -19]);
    design.addPosition("h9", [-1, 1, 19, -19]);
    design.addPosition("i9", [-1, 1, 19, -19]);
    design.addPosition("j9", [-1, 1, 19, -19]);
    design.addPosition("k9", [-1, 1, 19, -19]);
    design.addPosition("l9", [-1, 1, 19, -19]);
    design.addPosition("m9", [-1, 1, 19, -19]);
    design.addPosition("n9", [-1, 1, 19, -19]);
    design.addPosition("o9", [-1, 1, 19, -19]);
    design.addPosition("p9", [-1, 1, 19, -19]);
    design.addPosition("q9", [-1, 1, 19, -19]);
    design.addPosition("r9", [-1, 1, 19, -19]);
    design.addPosition("s9", [-1, 0, 19, -19]);
    design.addPosition("a8", [0, 1, 19, -19]);
    design.addPosition("b8", [-1, 1, 19, -19]);
    design.addPosition("c8", [-1, 1, 19, -19]);
    design.addPosition("d8", [-1, 1, 19, -19]);
    design.addPosition("e8", [-1, 1, 19, -19]);
    design.addPosition("f8", [-1, 1, 19, -19]);
    design.addPosition("g8", [-1, 1, 19, -19]);
    design.addPosition("h8", [-1, 1, 19, -19]);
    design.addPosition("i8", [-1, 1, 19, -19]);
    design.addPosition("j8", [-1, 1, 19, -19]);
    design.addPosition("k8", [-1, 1, 19, -19]);
    design.addPosition("l8", [-1, 1, 19, -19]);
    design.addPosition("m8", [-1, 1, 19, -19]);
    design.addPosition("n8", [-1, 1, 19, -19]);
    design.addPosition("o8", [-1, 1, 19, -19]);
    design.addPosition("p8", [-1, 1, 19, -19]);
    design.addPosition("q8", [-1, 1, 19, -19]);
    design.addPosition("r8", [-1, 1, 19, -19]);
    design.addPosition("s8", [-1, 0, 19, -19]);
    design.addPosition("a7", [0, 1, 19, -19]);
    design.addPosition("b7", [-1, 1, 19, -19]);
    design.addPosition("c7", [-1, 1, 19, -19]);
    design.addPosition("d7", [-1, 1, 19, -19]);
    design.addPosition("e7", [-1, 1, 19, -19]);
    design.addPosition("f7", [-1, 1, 19, -19]);
    design.addPosition("g7", [-1, 1, 19, -19]);
    design.addPosition("h7", [-1, 1, 19, -19]);
    design.addPosition("i7", [-1, 1, 19, -19]);
    design.addPosition("j7", [-1, 1, 19, -19]);
    design.addPosition("k7", [-1, 1, 19, -19]);
    design.addPosition("l7", [-1, 1, 19, -19]);
    design.addPosition("m7", [-1, 1, 19, -19]);
    design.addPosition("n7", [-1, 1, 19, -19]);
    design.addPosition("o7", [-1, 1, 19, -19]);
    design.addPosition("p7", [-1, 1, 19, -19]);
    design.addPosition("q7", [-1, 1, 19, -19]);
    design.addPosition("r7", [-1, 1, 19, -19]);
    design.addPosition("s7", [-1, 0, 19, -19]);
    design.addPosition("a6", [0, 1, 19, -19]);
    design.addPosition("b6", [-1, 1, 19, -19]);
    design.addPosition("c6", [-1, 1, 19, -19]);
    design.addPosition("d6", [-1, 1, 19, -19]);
    design.addPosition("e6", [-1, 1, 19, -19]);
    design.addPosition("f6", [-1, 1, 19, -19]);
    design.addPosition("g6", [-1, 1, 19, -19]);
    design.addPosition("h6", [-1, 1, 19, -19]);
    design.addPosition("i6", [-1, 1, 19, -19]);
    design.addPosition("j6", [-1, 1, 19, -19]);
    design.addPosition("k6", [-1, 1, 19, -19]);
    design.addPosition("l6", [-1, 1, 19, -19]);
    design.addPosition("m6", [-1, 1, 19, -19]);
    design.addPosition("n6", [-1, 1, 19, -19]);
    design.addPosition("o6", [-1, 1, 19, -19]);
    design.addPosition("p6", [-1, 1, 19, -19]);
    design.addPosition("q6", [-1, 1, 19, -19]);
    design.addPosition("r6", [-1, 1, 19, -19]);
    design.addPosition("s6", [-1, 0, 19, -19]);
    design.addPosition("a5", [0, 1, 19, -19]);
    design.addPosition("b5", [-1, 1, 19, -19]);
    design.addPosition("c5", [-1, 1, 19, -19]);
    design.addPosition("d5", [-1, 1, 19, -19]);
    design.addPosition("e5", [-1, 1, 19, -19]);
    design.addPosition("f5", [-1, 1, 19, -19]);
    design.addPosition("g5", [-1, 1, 19, -19]);
    design.addPosition("h5", [-1, 1, 19, -19]);
    design.addPosition("i5", [-1, 1, 19, -19]);
    design.addPosition("j5", [-1, 1, 19, -19]);
    design.addPosition("k5", [-1, 1, 19, -19]);
    design.addPosition("l5", [-1, 1, 19, -19]);
    design.addPosition("m5", [-1, 1, 19, -19]);
    design.addPosition("n5", [-1, 1, 19, -19]);
    design.addPosition("o5", [-1, 1, 19, -19]);
    design.addPosition("p5", [-1, 1, 19, -19]);
    design.addPosition("q5", [-1, 1, 19, -19]);
    design.addPosition("r5", [-1, 1, 19, -19]);
    design.addPosition("s5", [-1, 0, 19, -19]);
    design.addPosition("a4", [0, 1, 19, -19]);
    design.addPosition("b4", [-1, 1, 19, -19]);
    design.addPosition("c4", [-1, 1, 19, -19]);
    design.addPosition("d4", [-1, 1, 19, -19]);
    design.addPosition("e4", [-1, 1, 19, -19]);
    design.addPosition("f4", [-1, 1, 19, -19]);
    design.addPosition("g4", [-1, 1, 19, -19]);
    design.addPosition("h4", [-1, 1, 19, -19]);
    design.addPosition("i4", [-1, 1, 19, -19]);
    design.addPosition("j4", [-1, 1, 19, -19]);
    design.addPosition("k4", [-1, 1, 19, -19]);
    design.addPosition("l4", [-1, 1, 19, -19]);
    design.addPosition("m4", [-1, 1, 19, -19]);
    design.addPosition("n4", [-1, 1, 19, -19]);
    design.addPosition("o4", [-1, 1, 19, -19]);
    design.addPosition("p4", [-1, 1, 19, -19]);
    design.addPosition("q4", [-1, 1, 19, -19]);
    design.addPosition("r4", [-1, 1, 19, -19]);
    design.addPosition("s4", [-1, 0, 19, -19]);
    design.addPosition("a3", [0, 1, 19, -19]);
    design.addPosition("b3", [-1, 1, 19, -19]);
    design.addPosition("c3", [-1, 1, 19, -19]);
    design.addPosition("d3", [-1, 1, 19, -19]);
    design.addPosition("e3", [-1, 1, 19, -19]);
    design.addPosition("f3", [-1, 1, 19, -19]);
    design.addPosition("g3", [-1, 1, 19, -19]);
    design.addPosition("h3", [-1, 1, 19, -19]);
    design.addPosition("i3", [-1, 1, 19, -19]);
    design.addPosition("j3", [-1, 1, 19, -19]);
    design.addPosition("k3", [-1, 1, 19, -19]);
    design.addPosition("l3", [-1, 1, 19, -19]);
    design.addPosition("m3", [-1, 1, 19, -19]);
    design.addPosition("n3", [-1, 1, 19, -19]);
    design.addPosition("o3", [-1, 1, 19, -19]);
    design.addPosition("p3", [-1, 1, 19, -19]);
    design.addPosition("q3", [-1, 1, 19, -19]);
    design.addPosition("r3", [-1, 1, 19, -19]);
    design.addPosition("s3", [-1, 0, 19, -19]);
    design.addPosition("a2", [0, 1, 19, -19]);
    design.addPosition("b2", [-1, 1, 19, -19]);
    design.addPosition("c2", [-1, 1, 19, -19]);
    design.addPosition("d2", [-1, 1, 19, -19]);
    design.addPosition("e2", [-1, 1, 19, -19]);
    design.addPosition("f2", [-1, 1, 19, -19]);
    design.addPosition("g2", [-1, 1, 19, -19]);
    design.addPosition("h2", [-1, 1, 19, -19]);
    design.addPosition("i2", [-1, 1, 19, -19]);
    design.addPosition("j2", [-1, 1, 19, -19]);
    design.addPosition("k2", [-1, 1, 19, -19]);
    design.addPosition("l2", [-1, 1, 19, -19]);
    design.addPosition("m2", [-1, 1, 19, -19]);
    design.addPosition("n2", [-1, 1, 19, -19]);
    design.addPosition("o2", [-1, 1, 19, -19]);
    design.addPosition("p2", [-1, 1, 19, -19]);
    design.addPosition("q2", [-1, 1, 19, -19]);
    design.addPosition("r2", [-1, 1, 19, -19]);
    design.addPosition("s2", [-1, 0, 19, -19]);
    design.addPosition("a1", [0, 1, 0, -19]);
    design.addPosition("b1", [-1, 1, 0, -19]);
    design.addPosition("c1", [-1, 1, 0, -19]);
    design.addPosition("d1", [-1, 1, 0, -19]);
    design.addPosition("e1", [-1, 1, 0, -19]);
    design.addPosition("f1", [-1, 1, 0, -19]);
    design.addPosition("g1", [-1, 1, 0, -19]);
    design.addPosition("h1", [-1, 1, 0, -19]);
    design.addPosition("i1", [-1, 1, 0, -19]);
    design.addPosition("j1", [-1, 1, 0, -19]);
    design.addPosition("k1", [-1, 1, 0, -19]);
    design.addPosition("l1", [-1, 1, 0, -19]);
    design.addPosition("m1", [-1, 1, 0, -19]);
    design.addPosition("n1", [-1, 1, 0, -19]);
    design.addPosition("o1", [-1, 1, 0, -19]);
    design.addPosition("p1", [-1, 1, 0, -19]);
    design.addPosition("q1", [-1, 1, 0, -19]);
    design.addPosition("r1", [-1, 1, 0, -19]);
    design.addPosition("s1", [-1, 0, 0, -19]);


    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	15);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in sygo-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [3, 2, 1, 0], 0);
    design.addDrop(0, 1, [3, 2, 1, 0], 1);
    design.addDrop(0, 2, [], 2);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
 
    view.defPosition("a19", 22, 10, 21, 21);
    view.defPosition("b19", 43, 10, 21, 21);
    view.defPosition("c19", 64, 10, 21, 21);
    view.defPosition("d19", 85, 10, 21, 21);
    view.defPosition("e19", 106, 10, 21, 21);
    view.defPosition("f19", 127, 10, 21, 21);
    view.defPosition("g19", 148, 10, 21, 21);
    view.defPosition("h19", 169, 10, 21, 21);
    view.defPosition("i19", 190, 10, 21, 21);
    view.defPosition("j19", 211, 10, 21, 21);
    view.defPosition("k19", 232, 10, 21, 21);
    view.defPosition("l19", 253, 10, 21, 21);
    view.defPosition("m19", 274, 10, 21, 21);
    view.defPosition("n19", 295, 10, 21, 21);
    view.defPosition("o19", 316, 10, 21, 21);
    view.defPosition("p19", 337, 10, 21, 21);
    view.defPosition("q19", 358, 10, 21, 21);
    view.defPosition("r19", 379, 10, 21, 21);
    view.defPosition("s19", 400, 10, 21, 21);
    view.defPosition("a18", 22, 31, 21, 21);
    view.defPosition("b18", 43, 31, 21, 21);
    view.defPosition("c18", 64, 31, 21, 21);
    view.defPosition("d18", 85, 31, 21, 21);
    view.defPosition("e18", 106, 31, 21, 21);
    view.defPosition("f18", 127, 31, 21, 21);
    view.defPosition("g18", 148, 31, 21, 21);
    view.defPosition("h18", 169, 31, 21, 21);
    view.defPosition("i18", 190, 31, 21, 21);
    view.defPosition("j18", 211, 31, 21, 21);
    view.defPosition("k18", 232, 31, 21, 21);
    view.defPosition("l18", 253, 31, 21, 21);
    view.defPosition("m18", 274, 31, 21, 21);
    view.defPosition("n18", 295, 31, 21, 21);
    view.defPosition("o18", 316, 31, 21, 21);
    view.defPosition("p18", 337, 31, 21, 21);
    view.defPosition("q18", 358, 31, 21, 21);
    view.defPosition("r18", 379, 31, 21, 21);
    view.defPosition("s18", 400, 31, 21, 21);
    view.defPosition("a17", 22, 52, 21, 21);
    view.defPosition("b17", 43, 52, 21, 21);
    view.defPosition("c17", 64, 52, 21, 21);
    view.defPosition("d17", 85, 52, 21, 21);
    view.defPosition("e17", 106, 52, 21, 21);
    view.defPosition("f17", 127, 52, 21, 21);
    view.defPosition("g17", 148, 52, 21, 21);
    view.defPosition("h17", 169, 52, 21, 21);
    view.defPosition("i17", 190, 52, 21, 21);
    view.defPosition("j17", 211, 52, 21, 21);
    view.defPosition("k17", 232, 52, 21, 21);
    view.defPosition("l17", 253, 52, 21, 21);
    view.defPosition("m17", 274, 52, 21, 21);
    view.defPosition("n17", 295, 52, 21, 21);
    view.defPosition("o17", 316, 52, 21, 21);
    view.defPosition("p17", 337, 52, 21, 21);
    view.defPosition("q17", 358, 52, 21, 21);
    view.defPosition("r17", 379, 52, 21, 21);
    view.defPosition("s17", 400, 52, 21, 21);
    view.defPosition("a16", 22, 73, 21, 21);
    view.defPosition("b16", 43, 73, 21, 21);
    view.defPosition("c16", 64, 73, 21, 21);
    view.defPosition("d16", 85, 73, 21, 21);
    view.defPosition("e16", 106, 73, 21, 21);
    view.defPosition("f16", 127, 73, 21, 21);
    view.defPosition("g16", 148, 73, 21, 21);
    view.defPosition("h16", 169, 73, 21, 21);
    view.defPosition("i16", 190, 73, 21, 21);
    view.defPosition("j16", 211, 73, 21, 21);
    view.defPosition("k16", 232, 73, 21, 21);
    view.defPosition("l16", 253, 73, 21, 21);
    view.defPosition("m16", 274, 73, 21, 21);
    view.defPosition("n16", 295, 73, 21, 21);
    view.defPosition("o16", 316, 73, 21, 21);
    view.defPosition("p16", 337, 73, 21, 21);
    view.defPosition("q16", 358, 73, 21, 21);
    view.defPosition("r16", 379, 73, 21, 21);
    view.defPosition("s16", 400, 73, 21, 21);
    view.defPosition("a15", 22, 94, 21, 21);
    view.defPosition("b15", 43, 94, 21, 21);
    view.defPosition("c15", 64, 94, 21, 21);
    view.defPosition("d15", 85, 94, 21, 21);
    view.defPosition("e15", 106, 94, 21, 21);
    view.defPosition("f15", 127, 94, 21, 21);
    view.defPosition("g15", 148, 94, 21, 21);
    view.defPosition("h15", 169, 94, 21, 21);
    view.defPosition("i15", 190, 94, 21, 21);
    view.defPosition("j15", 211, 94, 21, 21);
    view.defPosition("k15", 232, 94, 21, 21);
    view.defPosition("l15", 253, 94, 21, 21);
    view.defPosition("m15", 274, 94, 21, 21);
    view.defPosition("n15", 295, 94, 21, 21);
    view.defPosition("o15", 316, 94, 21, 21);
    view.defPosition("p15", 337, 94, 21, 21);
    view.defPosition("q15", 358, 94, 21, 21);
    view.defPosition("r15", 379, 94, 21, 21);
    view.defPosition("s15", 400, 94, 21, 21);
    view.defPosition("a14", 22, 115, 21, 21);
    view.defPosition("b14", 43, 115, 21, 21);
    view.defPosition("c14", 64, 115, 21, 21);
    view.defPosition("d14", 85, 115, 21, 21);
    view.defPosition("e14", 106, 115, 21, 21);
    view.defPosition("f14", 127, 115, 21, 21);
    view.defPosition("g14", 148, 115, 21, 21);
    view.defPosition("h14", 169, 115, 21, 21);
    view.defPosition("i14", 190, 115, 21, 21);
    view.defPosition("j14", 211, 115, 21, 21);
    view.defPosition("k14", 232, 115, 21, 21);
    view.defPosition("l14", 253, 115, 21, 21);
    view.defPosition("m14", 274, 115, 21, 21);
    view.defPosition("n14", 295, 115, 21, 21);
    view.defPosition("o14", 316, 115, 21, 21);
    view.defPosition("p14", 337, 115, 21, 21);
    view.defPosition("q14", 358, 115, 21, 21);
    view.defPosition("r14", 379, 115, 21, 21);
    view.defPosition("s14", 400, 115, 21, 21);
    view.defPosition("a13", 22, 136, 21, 21);
    view.defPosition("b13", 43, 136, 21, 21);
    view.defPosition("c13", 64, 136, 21, 21);
    view.defPosition("d13", 85, 136, 21, 21);
    view.defPosition("e13", 106, 136, 21, 21);
    view.defPosition("f13", 127, 136, 21, 21);
    view.defPosition("g13", 148, 136, 21, 21);
    view.defPosition("h13", 169, 136, 21, 21);
    view.defPosition("i13", 190, 136, 21, 21);
    view.defPosition("j13", 211, 136, 21, 21);
    view.defPosition("k13", 232, 136, 21, 21);
    view.defPosition("l13", 253, 136, 21, 21);
    view.defPosition("m13", 274, 136, 21, 21);
    view.defPosition("n13", 295, 136, 21, 21);
    view.defPosition("o13", 316, 136, 21, 21);
    view.defPosition("p13", 337, 136, 21, 21);
    view.defPosition("q13", 358, 136, 21, 21);
    view.defPosition("r13", 379, 136, 21, 21);
    view.defPosition("s13", 400, 136, 21, 21);
    view.defPosition("a12", 22, 157, 21, 21);
    view.defPosition("b12", 43, 157, 21, 21);
    view.defPosition("c12", 64, 157, 21, 21);
    view.defPosition("d12", 85, 157, 21, 21);
    view.defPosition("e12", 106, 157, 21, 21);
    view.defPosition("f12", 127, 157, 21, 21);
    view.defPosition("g12", 148, 157, 21, 21);
    view.defPosition("h12", 169, 157, 21, 21);
    view.defPosition("i12", 190, 157, 21, 21);
    view.defPosition("j12", 211, 157, 21, 21);
    view.defPosition("k12", 232, 157, 21, 21);
    view.defPosition("l12", 253, 157, 21, 21);
    view.defPosition("m12", 274, 157, 21, 21);
    view.defPosition("n12", 295, 157, 21, 21);
    view.defPosition("o12", 316, 157, 21, 21);
    view.defPosition("p12", 337, 157, 21, 21);
    view.defPosition("q12", 358, 157, 21, 21);
    view.defPosition("r12", 379, 157, 21, 21);
    view.defPosition("s12", 400, 157, 21, 21);
    view.defPosition("a11", 22, 178, 21, 21);
    view.defPosition("b11", 43, 178, 21, 21);
    view.defPosition("c11", 64, 178, 21, 21);
    view.defPosition("d11", 85, 178, 21, 21);
    view.defPosition("e11", 106, 178, 21, 21);
    view.defPosition("f11", 127, 178, 21, 21);
    view.defPosition("g11", 148, 178, 21, 21);
    view.defPosition("h11", 169, 178, 21, 21);
    view.defPosition("i11", 190, 178, 21, 21);
    view.defPosition("j11", 211, 178, 21, 21);
    view.defPosition("k11", 232, 178, 21, 21);
    view.defPosition("l11", 253, 178, 21, 21);
    view.defPosition("m11", 274, 178, 21, 21);
    view.defPosition("n11", 295, 178, 21, 21);
    view.defPosition("o11", 316, 178, 21, 21);
    view.defPosition("p11", 337, 178, 21, 21);
    view.defPosition("q11", 358, 178, 21, 21);
    view.defPosition("r11", 379, 178, 21, 21);
    view.defPosition("s11", 400, 178, 21, 21);
    view.defPosition("a10", 22, 199, 21, 21);
    view.defPosition("b10", 43, 199, 21, 21);
    view.defPosition("c10", 64, 199, 21, 21);
    view.defPosition("d10", 85, 199, 21, 21);
    view.defPosition("e10", 106, 199, 21, 21);
    view.defPosition("f10", 127, 199, 21, 21);
    view.defPosition("g10", 148, 199, 21, 21);
    view.defPosition("h10", 169, 199, 21, 21);
    view.defPosition("i10", 190, 199, 21, 21);
    view.defPosition("j10", 211, 199, 21, 21);
    view.defPosition("k10", 232, 199, 21, 21);
    view.defPosition("l10", 253, 199, 21, 21);
    view.defPosition("m10", 274, 199, 21, 21);
    view.defPosition("n10", 295, 199, 21, 21);
    view.defPosition("o10", 316, 199, 21, 21);
    view.defPosition("p10", 337, 199, 21, 21);
    view.defPosition("q10", 358, 199, 21, 21);
    view.defPosition("r10", 379, 199, 21, 21);
    view.defPosition("s10", 400, 199, 21, 21);
    view.defPosition("a9", 22, 220, 21, 21);
    view.defPosition("b9", 43, 220, 21, 21);
    view.defPosition("c9", 64, 220, 21, 21);
    view.defPosition("d9", 85, 220, 21, 21);
    view.defPosition("e9", 106, 220, 21, 21);
    view.defPosition("f9", 127, 220, 21, 21);
    view.defPosition("g9", 148, 220, 21, 21);
    view.defPosition("h9", 169, 220, 21, 21);
    view.defPosition("i9", 190, 220, 21, 21);
    view.defPosition("j9", 211, 220, 21, 21);
    view.defPosition("k9", 232, 220, 21, 21);
    view.defPosition("l9", 253, 220, 21, 21);
    view.defPosition("m9", 274, 220, 21, 21);
    view.defPosition("n9", 295, 220, 21, 21);
    view.defPosition("o9", 316, 220, 21, 21);
    view.defPosition("p9", 337, 220, 21, 21);
    view.defPosition("q9", 358, 220, 21, 21);
    view.defPosition("r9", 379, 220, 21, 21);
    view.defPosition("s9", 400, 220, 21, 21);
    view.defPosition("a8", 22, 241, 21, 21);
    view.defPosition("b8", 43, 241, 21, 21);
    view.defPosition("c8", 64, 241, 21, 21);
    view.defPosition("d8", 85, 241, 21, 21);
    view.defPosition("e8", 106, 241, 21, 21);
    view.defPosition("f8", 127, 241, 21, 21);
    view.defPosition("g8", 148, 241, 21, 21);
    view.defPosition("h8", 169, 241, 21, 21);
    view.defPosition("i8", 190, 241, 21, 21);
    view.defPosition("j8", 211, 241, 21, 21);
    view.defPosition("k8", 232, 241, 21, 21);
    view.defPosition("l8", 253, 241, 21, 21);
    view.defPosition("m8", 274, 241, 21, 21);
    view.defPosition("n8", 295, 241, 21, 21);
    view.defPosition("o8", 316, 241, 21, 21);
    view.defPosition("p8", 337, 241, 21, 21);
    view.defPosition("q8", 358, 241, 21, 21);
    view.defPosition("r8", 379, 241, 21, 21);
    view.defPosition("s8", 400, 241, 21, 21);
    view.defPosition("a7", 22, 262, 21, 21);
    view.defPosition("b7", 43, 262, 21, 21);
    view.defPosition("c7", 64, 262, 21, 21);
    view.defPosition("d7", 85, 262, 21, 21);
    view.defPosition("e7", 106, 262, 21, 21);
    view.defPosition("f7", 127, 262, 21, 21);
    view.defPosition("g7", 148, 262, 21, 21);
    view.defPosition("h7", 169, 262, 21, 21);
    view.defPosition("i7", 190, 262, 21, 21);
    view.defPosition("j7", 211, 262, 21, 21);
    view.defPosition("k7", 232, 262, 21, 21);
    view.defPosition("l7", 253, 262, 21, 21);
    view.defPosition("m7", 274, 262, 21, 21);
    view.defPosition("n7", 295, 262, 21, 21);
    view.defPosition("o7", 316, 262, 21, 21);
    view.defPosition("p7", 337, 262, 21, 21);
    view.defPosition("q7", 358, 262, 21, 21);
    view.defPosition("r7", 379, 262, 21, 21);
    view.defPosition("s7", 400, 262, 21, 21);
    view.defPosition("a6", 22, 283, 21, 21);
    view.defPosition("b6", 43, 283, 21, 21);
    view.defPosition("c6", 64, 283, 21, 21);
    view.defPosition("d6", 85, 283, 21, 21);
    view.defPosition("e6", 106, 283, 21, 21);
    view.defPosition("f6", 127, 283, 21, 21);
    view.defPosition("g6", 148, 283, 21, 21);
    view.defPosition("h6", 169, 283, 21, 21);
    view.defPosition("i6", 190, 283, 21, 21);
    view.defPosition("j6", 211, 283, 21, 21);
    view.defPosition("k6", 232, 283, 21, 21);
    view.defPosition("l6", 253, 283, 21, 21);
    view.defPosition("m6", 274, 283, 21, 21);
    view.defPosition("n6", 295, 283, 21, 21);
    view.defPosition("o6", 316, 283, 21, 21);
    view.defPosition("p6", 337, 283, 21, 21);
    view.defPosition("q6", 358, 283, 21, 21);
    view.defPosition("r6", 379, 283, 21, 21);
    view.defPosition("s6", 400, 283, 21, 21);
    view.defPosition("a5", 22, 304, 21, 21);
    view.defPosition("b5", 43, 304, 21, 21);
    view.defPosition("c5", 64, 304, 21, 21);
    view.defPosition("d5", 85, 304, 21, 21);
    view.defPosition("e5", 106, 304, 21, 21);
    view.defPosition("f5", 127, 304, 21, 21);
    view.defPosition("g5", 148, 304, 21, 21);
    view.defPosition("h5", 169, 304, 21, 21);
    view.defPosition("i5", 190, 304, 21, 21);
    view.defPosition("j5", 211, 304, 21, 21);
    view.defPosition("k5", 232, 304, 21, 21);
    view.defPosition("l5", 253, 304, 21, 21);
    view.defPosition("m5", 274, 304, 21, 21);
    view.defPosition("n5", 295, 304, 21, 21);
    view.defPosition("o5", 316, 304, 21, 21);
    view.defPosition("p5", 337, 304, 21, 21);
    view.defPosition("q5", 358, 304, 21, 21);
    view.defPosition("r5", 379, 304, 21, 21);
    view.defPosition("s5", 400, 304, 21, 21);
    view.defPosition("a4", 22, 325, 21, 21);
    view.defPosition("b4", 43, 325, 21, 21);
    view.defPosition("c4", 64, 325, 21, 21);
    view.defPosition("d4", 85, 325, 21, 21);
    view.defPosition("e4", 106, 325, 21, 21);
    view.defPosition("f4", 127, 325, 21, 21);
    view.defPosition("g4", 148, 325, 21, 21);
    view.defPosition("h4", 169, 325, 21, 21);
    view.defPosition("i4", 190, 325, 21, 21);
    view.defPosition("j4", 211, 325, 21, 21);
    view.defPosition("k4", 232, 325, 21, 21);
    view.defPosition("l4", 253, 325, 21, 21);
    view.defPosition("m4", 274, 325, 21, 21);
    view.defPosition("n4", 295, 325, 21, 21);
    view.defPosition("o4", 316, 325, 21, 21);
    view.defPosition("p4", 337, 325, 21, 21);
    view.defPosition("q4", 358, 325, 21, 21);
    view.defPosition("r4", 379, 325, 21, 21);
    view.defPosition("s4", 400, 325, 21, 21);
    view.defPosition("a3", 22, 346, 21, 21);
    view.defPosition("b3", 43, 346, 21, 21);
    view.defPosition("c3", 64, 346, 21, 21);
    view.defPosition("d3", 85, 346, 21, 21);
    view.defPosition("e3", 106, 346, 21, 21);
    view.defPosition("f3", 127, 346, 21, 21);
    view.defPosition("g3", 148, 346, 21, 21);
    view.defPosition("h3", 169, 346, 21, 21);
    view.defPosition("i3", 190, 346, 21, 21);
    view.defPosition("j3", 211, 346, 21, 21);
    view.defPosition("k3", 232, 346, 21, 21);
    view.defPosition("l3", 253, 346, 21, 21);
    view.defPosition("m3", 274, 346, 21, 21);
    view.defPosition("n3", 295, 346, 21, 21);
    view.defPosition("o3", 316, 346, 21, 21);
    view.defPosition("p3", 337, 346, 21, 21);
    view.defPosition("q3", 358, 346, 21, 21);
    view.defPosition("r3", 379, 346, 21, 21);
    view.defPosition("s3", 400, 346, 21, 21);
    view.defPosition("a2", 22, 367, 21, 21);
    view.defPosition("b2", 43, 367, 21, 21);
    view.defPosition("c2", 64, 367, 21, 21);
    view.defPosition("d2", 85, 367, 21, 21);
    view.defPosition("e2", 106, 367, 21, 21);
    view.defPosition("f2", 127, 367, 21, 21);
    view.defPosition("g2", 148, 367, 21, 21);
    view.defPosition("h2", 169, 367, 21, 21);
    view.defPosition("i2", 190, 367, 21, 21);
    view.defPosition("j2", 211, 367, 21, 21);
    view.defPosition("k2", 232, 367, 21, 21);
    view.defPosition("l2", 253, 367, 21, 21);
    view.defPosition("m2", 274, 367, 21, 21);
    view.defPosition("n2", 295, 367, 21, 21);
    view.defPosition("o2", 316, 367, 21, 21);
    view.defPosition("p2", 337, 367, 21, 21);
    view.defPosition("q2", 358, 367, 21, 21);
    view.defPosition("r2", 379, 367, 21, 21);
    view.defPosition("s2", 400, 367, 21, 21);
    view.defPosition("a1", 22, 388, 21, 21);
    view.defPosition("b1", 43, 388, 21, 21);
    view.defPosition("c1", 64, 388, 21, 21);
    view.defPosition("d1", 85, 388, 21, 21);
    view.defPosition("e1", 106, 388, 21, 21);
    view.defPosition("f1", 127, 388, 21, 21);
    view.defPosition("g1", 148, 388, 21, 21);
    view.defPosition("h1", 169, 388, 21, 21);
    view.defPosition("i1", 190, 388, 21, 21);
    view.defPosition("j1", 211, 388, 21, 21);
    view.defPosition("k1", 232, 388, 21, 21);
    view.defPosition("l1", 253, 388, 21, 21);
    view.defPosition("m1", 274, 388, 21, 21);
    view.defPosition("n1", 295, 388, 21, 21);
    view.defPosition("o1", 316, 388, 21, 21);
    view.defPosition("p1", 337, 388, 21, 21);
    view.defPosition("q1", 358, 388, 21, 21);
    view.defPosition("r1", 379, 388, 21, 21);
    view.defPosition("s1", 400, 388, 21, 21);
}
