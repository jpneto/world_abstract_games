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
    design.checkVersion("sygo-turncontinuation", "true");
    design.checkVersion("hexsygo-extension", "true");
    design.checkVersion("hexsygo-goal", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("White", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("s19", [20, 0, 0, 1, 0, 19]);
    design.addPosition("r19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("q19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("p19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("o19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("n19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("m19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("l19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("k19", [20, 0, 0, 1, -1, 19]);
    design.addPosition("j19", [20, 0, 0, 0, -1, 19]);
    design.addPosition("i19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s18", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j18", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i18", [20, 0, -20, 0, -1, 19]);
    design.addPosition("h18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s17", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i17", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h17", [20, 0, -20, 0, -1, 19]);
    design.addPosition("g17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s16", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h16", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g16", [20, 0, -20, 0, -1, 19]);
    design.addPosition("f16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s15", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g15", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f15", [20, 0, -20, 0, -1, 19]);
    design.addPosition("e15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s14", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f14", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e14", [20, 0, -20, 0, -1, 19]);
    design.addPosition("d14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s13", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e13", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d13", [20, 0, -20, 0, -1, 19]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s12", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d12", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c12", [20, 0, -20, 0, -1, 19]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s11", [20, -19, 0, 1, 0, 19]);
    design.addPosition("r11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c11", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b11", [20, 0, -20, 0, -1, 19]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s10", [20, -19, 0, 1, 0, 0]);
    design.addPosition("r10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("q10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b10", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a10", [0, 0, -20, 0, -1, 19]);
    design.addPosition("s9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r9", [20, -19, -20, 1, 0, 0]);
    design.addPosition("q9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("p9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b9", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a9", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q8", [20, -19, -20, 1, 0, 0]);
    design.addPosition("p8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("o8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b8", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a8", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p7", [20, -19, -20, 1, 0, 0]);
    design.addPosition("o7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("n7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b7", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a7", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o6", [20, -19, -20, 1, 0, 0]);
    design.addPosition("n6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("m6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b6", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a6", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n5", [20, -19, -20, 1, 0, 0]);
    design.addPosition("m5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("l5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b5", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a5", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m4", [20, -19, -20, 1, 0, 0]);
    design.addPosition("l4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("k4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b4", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a4", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [20, -19, -20, 1, 0, 0]);
    design.addPosition("k3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("j3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b3", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a3", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [20, -19, -20, 1, 0, 0]);
    design.addPosition("j2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("i2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("h2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("g2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("f2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("e2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("d2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("c2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("b2", [20, -19, -20, 1, -1, 19]);
    design.addPosition("a2", [0, -19, -20, 0, -1, 19]);
    design.addPosition("s1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, -19, -20, 1, 0, 0]);
    design.addPosition("i1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("h1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("g1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("f1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("e1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("d1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("c1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("b1", [0, -19, -20, 1, -1, 0]);
    design.addPosition("a1", [0, -19, -20, 0, -1, 0]);

    design.addZone("board-zone", 1, [0, 19, 1, 38, 20, 2, 57, 39, 21, 3, 76, 58, 40, 22, 4, 95, 77, 59, 41, 23, 5, 114, 96, 78, 60, 42, 24, 6, 133, 115, 97, 79, 61, 43, 25, 7, 152, 134, 116, 98, 80, 62, 44, 26, 8, 171, 153, 135, 117, 99, 81, 63, 45, 27, 9, 172, 154, 136, 118, 100, 82, 64, 46, 28, 191, 173, 155, 137, 119, 101, 83, 65, 47, 29, 192, 174, 156, 138, 120, 102, 84, 66, 48, 211, 193, 175, 157, 139, 121, 103, 85, 67, 49, 212, 194, 176, 158, 140, 122, 104, 86, 68, 231, 213, 195, 177, 159, 141, 123, 105, 87, 69, 232, 214, 196, 178, 160, 142, 124, 106, 88, 251, 233, 215, 197, 179, 161, 143, 125, 107, 89, 252, 234, 216, 198, 180, 162, 144, 126, 108, 271, 253, 235, 217, 199, 181, 163, 145, 127, 109, 272, 254, 236, 218, 200, 182, 164, 146, 128, 291, 273, 255, 237, 219, 201, 183, 165, 147, 129, 292, 274, 256, 238, 220, 202, 184, 166, 148, 311, 293, 275, 257, 239, 221, 203, 185, 167, 149, 312, 294, 276, 258, 240, 222, 204, 186, 168, 331, 313, 295, 277, 259, 241, 223, 205, 187, 169, 332, 314, 296, 278, 260, 242, 224, 206, 188, 351, 333, 315, 297, 279, 261, 243, 225, 207, 189, 352, 334, 316, 298, 280, 262, 244, 226, 208, 353, 335, 317, 299, 281, 263, 245, 227, 354, 336, 318, 300, 282, 264, 246, 355, 337, 319, 301, 283, 265, 356, 338, 320, 302, 284, 357, 339, 321, 303, 358, 340, 322, 359, 341, 360]);
    design.addZone("board-zone", 2, [0, 19, 1, 38, 20, 2, 57, 39, 21, 3, 76, 58, 40, 22, 4, 95, 77, 59, 41, 23, 5, 114, 96, 78, 60, 42, 24, 6, 133, 115, 97, 79, 61, 43, 25, 7, 152, 134, 116, 98, 80, 62, 44, 26, 8, 171, 153, 135, 117, 99, 81, 63, 45, 27, 9, 172, 154, 136, 118, 100, 82, 64, 46, 28, 191, 173, 155, 137, 119, 101, 83, 65, 47, 29, 192, 174, 156, 138, 120, 102, 84, 66, 48, 211, 193, 175, 157, 139, 121, 103, 85, 67, 49, 212, 194, 176, 158, 140, 122, 104, 86, 68, 231, 213, 195, 177, 159, 141, 123, 105, 87, 69, 232, 214, 196, 178, 160, 142, 124, 106, 88, 251, 233, 215, 197, 179, 161, 143, 125, 107, 89, 252, 234, 216, 198, 180, 162, 144, 126, 108, 271, 253, 235, 217, 199, 181, 163, 145, 127, 109, 272, 254, 236, 218, 200, 182, 164, 146, 128, 291, 273, 255, 237, 219, 201, 183, 165, 147, 129, 292, 274, 256, 238, 220, 202, 184, 166, 148, 311, 293, 275, 257, 239, 221, 203, 185, 167, 149, 312, 294, 276, 258, 240, 222, 204, 186, 168, 331, 313, 295, 277, 259, 241, 223, 205, 187, 169, 332, 314, 296, 278, 260, 242, 224, 206, 188, 351, 333, 315, 297, 279, 261, 243, 225, 207, 189, 352, 334, 316, 298, 280, 262, 244, 226, 208, 353, 335, 317, 299, 281, 263, 245, 227, 354, 336, 318, 300, 282, 264, 246, 355, 337, 319, 301, 283, 265, 356, 338, 320, 302, 284, 357, 339, 321, 303, 358, 340, 322, 359, 341, 360]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	43);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	35);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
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
    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	33);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	27);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	15);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in hexsymple-extension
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
    design.addDrop(0, 0, [2, 0, 1, 4, 3, 5], 0);
    design.addDrop(0, 1, [2, 0, 1, 4, 3, 5], 1);
    design.addDrop(0, 2, [], 2);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
 
    view.defPosition("s19", 206, 22, 18, 20);
    view.defPosition("r19", 224, 32, 18, 20);
    view.defPosition("q19", 242, 42, 18, 20);
    view.defPosition("p19", 260, 52, 18, 20);
    view.defPosition("o19", 278, 62, 18, 20);
    view.defPosition("n19", 296, 72, 18, 20);
    view.defPosition("m19", 314, 82, 18, 20);
    view.defPosition("l19", 332, 92, 18, 20);
    view.defPosition("k19", 350, 102, 18, 20);
    view.defPosition("j19", 368, 112, 18, 20);
    view.defPosition("i19", 386, 122, 18, 20);
    view.defPosition("h19", 404, 132, 18, 20);
    view.defPosition("g19", 422, 142, 18, 20);
    view.defPosition("f19", 440, 152, 18, 20);
    view.defPosition("e19", 458, 162, 18, 20);
    view.defPosition("d19", 476, 172, 18, 20);
    view.defPosition("c19", 494, 182, 18, 20);
    view.defPosition("b19", 512, 192, 18, 20);
    view.defPosition("a19", 530, 202, 18, 20);
    view.defPosition("s18", 188, 32, 18, 20);
    view.defPosition("r18", 206, 42, 18, 20);
    view.defPosition("q18", 224, 52, 18, 20);
    view.defPosition("p18", 242, 62, 18, 20);
    view.defPosition("o18", 260, 72, 18, 20);
    view.defPosition("n18", 278, 82, 18, 20);
    view.defPosition("m18", 296, 92, 18, 20);
    view.defPosition("l18", 314, 102, 18, 20);
    view.defPosition("k18", 332, 112, 18, 20);
    view.defPosition("j18", 350, 122, 18, 20);
    view.defPosition("i18", 368, 132, 18, 20);
    view.defPosition("h18", 386, 142, 18, 20);
    view.defPosition("g18", 404, 152, 18, 20);
    view.defPosition("f18", 422, 162, 18, 20);
    view.defPosition("e18", 440, 172, 18, 20);
    view.defPosition("d18", 458, 182, 18, 20);
    view.defPosition("c18", 476, 192, 18, 20);
    view.defPosition("b18", 494, 202, 18, 20);
    view.defPosition("a18", 512, 212, 18, 20);
    view.defPosition("s17", 170, 42, 18, 20);
    view.defPosition("r17", 188, 52, 18, 20);
    view.defPosition("q17", 206, 62, 18, 20);
    view.defPosition("p17", 224, 72, 18, 20);
    view.defPosition("o17", 242, 82, 18, 20);
    view.defPosition("n17", 260, 92, 18, 20);
    view.defPosition("m17", 278, 102, 18, 20);
    view.defPosition("l17", 296, 112, 18, 20);
    view.defPosition("k17", 314, 122, 18, 20);
    view.defPosition("j17", 332, 132, 18, 20);
    view.defPosition("i17", 350, 142, 18, 20);
    view.defPosition("h17", 368, 152, 18, 20);
    view.defPosition("g17", 386, 162, 18, 20);
    view.defPosition("f17", 404, 172, 18, 20);
    view.defPosition("e17", 422, 182, 18, 20);
    view.defPosition("d17", 440, 192, 18, 20);
    view.defPosition("c17", 458, 202, 18, 20);
    view.defPosition("b17", 476, 212, 18, 20);
    view.defPosition("a17", 494, 222, 18, 20);
    view.defPosition("s16", 152, 52, 18, 20);
    view.defPosition("r16", 170, 62, 18, 20);
    view.defPosition("q16", 188, 72, 18, 20);
    view.defPosition("p16", 206, 82, 18, 20);
    view.defPosition("o16", 224, 92, 18, 20);
    view.defPosition("n16", 242, 102, 18, 20);
    view.defPosition("m16", 260, 112, 18, 20);
    view.defPosition("l16", 278, 122, 18, 20);
    view.defPosition("k16", 296, 132, 18, 20);
    view.defPosition("j16", 314, 142, 18, 20);
    view.defPosition("i16", 332, 152, 18, 20);
    view.defPosition("h16", 350, 162, 18, 20);
    view.defPosition("g16", 368, 172, 18, 20);
    view.defPosition("f16", 386, 182, 18, 20);
    view.defPosition("e16", 404, 192, 18, 20);
    view.defPosition("d16", 422, 202, 18, 20);
    view.defPosition("c16", 440, 212, 18, 20);
    view.defPosition("b16", 458, 222, 18, 20);
    view.defPosition("a16", 476, 232, 18, 20);
    view.defPosition("s15", 134, 62, 18, 20);
    view.defPosition("r15", 152, 72, 18, 20);
    view.defPosition("q15", 170, 82, 18, 20);
    view.defPosition("p15", 188, 92, 18, 20);
    view.defPosition("o15", 206, 102, 18, 20);
    view.defPosition("n15", 224, 112, 18, 20);
    view.defPosition("m15", 242, 122, 18, 20);
    view.defPosition("l15", 260, 132, 18, 20);
    view.defPosition("k15", 278, 142, 18, 20);
    view.defPosition("j15", 296, 152, 18, 20);
    view.defPosition("i15", 314, 162, 18, 20);
    view.defPosition("h15", 332, 172, 18, 20);
    view.defPosition("g15", 350, 182, 18, 20);
    view.defPosition("f15", 368, 192, 18, 20);
    view.defPosition("e15", 386, 202, 18, 20);
    view.defPosition("d15", 404, 212, 18, 20);
    view.defPosition("c15", 422, 222, 18, 20);
    view.defPosition("b15", 440, 232, 18, 20);
    view.defPosition("a15", 458, 242, 18, 20);
    view.defPosition("s14", 116, 72, 18, 20);
    view.defPosition("r14", 134, 82, 18, 20);
    view.defPosition("q14", 152, 92, 18, 20);
    view.defPosition("p14", 170, 102, 18, 20);
    view.defPosition("o14", 188, 112, 18, 20);
    view.defPosition("n14", 206, 122, 18, 20);
    view.defPosition("m14", 224, 132, 18, 20);
    view.defPosition("l14", 242, 142, 18, 20);
    view.defPosition("k14", 260, 152, 18, 20);
    view.defPosition("j14", 278, 162, 18, 20);
    view.defPosition("i14", 296, 172, 18, 20);
    view.defPosition("h14", 314, 182, 18, 20);
    view.defPosition("g14", 332, 192, 18, 20);
    view.defPosition("f14", 350, 202, 18, 20);
    view.defPosition("e14", 368, 212, 18, 20);
    view.defPosition("d14", 386, 222, 18, 20);
    view.defPosition("c14", 404, 232, 18, 20);
    view.defPosition("b14", 422, 242, 18, 20);
    view.defPosition("a14", 440, 252, 18, 20);
    view.defPosition("s13", 98, 82, 18, 20);
    view.defPosition("r13", 116, 92, 18, 20);
    view.defPosition("q13", 134, 102, 18, 20);
    view.defPosition("p13", 152, 112, 18, 20);
    view.defPosition("o13", 170, 122, 18, 20);
    view.defPosition("n13", 188, 132, 18, 20);
    view.defPosition("m13", 206, 142, 18, 20);
    view.defPosition("l13", 224, 152, 18, 20);
    view.defPosition("k13", 242, 162, 18, 20);
    view.defPosition("j13", 260, 172, 18, 20);
    view.defPosition("i13", 278, 182, 18, 20);
    view.defPosition("h13", 296, 192, 18, 20);
    view.defPosition("g13", 314, 202, 18, 20);
    view.defPosition("f13", 332, 212, 18, 20);
    view.defPosition("e13", 350, 222, 18, 20);
    view.defPosition("d13", 368, 232, 18, 20);
    view.defPosition("c13", 386, 242, 18, 20);
    view.defPosition("b13", 404, 252, 18, 20);
    view.defPosition("a13", 422, 262, 18, 20);
    view.defPosition("s12", 80, 92, 18, 20);
    view.defPosition("r12", 98, 102, 18, 20);
    view.defPosition("q12", 116, 112, 18, 20);
    view.defPosition("p12", 134, 122, 18, 20);
    view.defPosition("o12", 152, 132, 18, 20);
    view.defPosition("n12", 170, 142, 18, 20);
    view.defPosition("m12", 188, 152, 18, 20);
    view.defPosition("l12", 206, 162, 18, 20);
    view.defPosition("k12", 224, 172, 18, 20);
    view.defPosition("j12", 242, 182, 18, 20);
    view.defPosition("i12", 260, 192, 18, 20);
    view.defPosition("h12", 278, 202, 18, 20);
    view.defPosition("g12", 296, 212, 18, 20);
    view.defPosition("f12", 314, 222, 18, 20);
    view.defPosition("e12", 332, 232, 18, 20);
    view.defPosition("d12", 350, 242, 18, 20);
    view.defPosition("c12", 368, 252, 18, 20);
    view.defPosition("b12", 386, 262, 18, 20);
    view.defPosition("a12", 404, 272, 18, 20);
    view.defPosition("s11", 62, 102, 18, 20);
    view.defPosition("r11", 80, 112, 18, 20);
    view.defPosition("q11", 98, 122, 18, 20);
    view.defPosition("p11", 116, 132, 18, 20);
    view.defPosition("o11", 134, 142, 18, 20);
    view.defPosition("n11", 152, 152, 18, 20);
    view.defPosition("m11", 170, 162, 18, 20);
    view.defPosition("l11", 188, 172, 18, 20);
    view.defPosition("k11", 206, 182, 18, 20);
    view.defPosition("j11", 224, 192, 18, 20);
    view.defPosition("i11", 242, 202, 18, 20);
    view.defPosition("h11", 260, 212, 18, 20);
    view.defPosition("g11", 278, 222, 18, 20);
    view.defPosition("f11", 296, 232, 18, 20);
    view.defPosition("e11", 314, 242, 18, 20);
    view.defPosition("d11", 332, 252, 18, 20);
    view.defPosition("c11", 350, 262, 18, 20);
    view.defPosition("b11", 368, 272, 18, 20);
    view.defPosition("a11", 386, 282, 18, 20);
    view.defPosition("s10", 44, 112, 18, 20);
    view.defPosition("r10", 62, 122, 18, 20);
    view.defPosition("q10", 80, 132, 18, 20);
    view.defPosition("p10", 98, 142, 18, 20);
    view.defPosition("o10", 116, 152, 18, 20);
    view.defPosition("n10", 134, 162, 18, 20);
    view.defPosition("m10", 152, 172, 18, 20);
    view.defPosition("l10", 170, 182, 18, 20);
    view.defPosition("k10", 188, 192, 18, 20);
    view.defPosition("j10", 206, 202, 18, 20);
    view.defPosition("i10", 224, 212, 18, 20);
    view.defPosition("h10", 242, 222, 18, 20);
    view.defPosition("g10", 260, 232, 18, 20);
    view.defPosition("f10", 278, 242, 18, 20);
    view.defPosition("e10", 296, 252, 18, 20);
    view.defPosition("d10", 314, 262, 18, 20);
    view.defPosition("c10", 332, 272, 18, 20);
    view.defPosition("b10", 350, 282, 18, 20);
    view.defPosition("a10", 368, 292, 18, 20);
    view.defPosition("s9", 26, 122, 18, 20);
    view.defPosition("r9", 44, 132, 18, 20);
    view.defPosition("q9", 62, 142, 18, 20);
    view.defPosition("p9", 80, 152, 18, 20);
    view.defPosition("o9", 98, 162, 18, 20);
    view.defPosition("n9", 116, 172, 18, 20);
    view.defPosition("m9", 134, 182, 18, 20);
    view.defPosition("l9", 152, 192, 18, 20);
    view.defPosition("k9", 170, 202, 18, 20);
    view.defPosition("j9", 188, 212, 18, 20);
    view.defPosition("i9", 206, 222, 18, 20);
    view.defPosition("h9", 224, 232, 18, 20);
    view.defPosition("g9", 242, 242, 18, 20);
    view.defPosition("f9", 260, 252, 18, 20);
    view.defPosition("e9", 278, 262, 18, 20);
    view.defPosition("d9", 296, 272, 18, 20);
    view.defPosition("c9", 314, 282, 18, 20);
    view.defPosition("b9", 332, 292, 18, 20);
    view.defPosition("a9", 350, 302, 18, 20);
    view.defPosition("s8", 8, 132, 18, 20);
    view.defPosition("r8", 26, 142, 18, 20);
    view.defPosition("q8", 44, 152, 18, 20);
    view.defPosition("p8", 62, 162, 18, 20);
    view.defPosition("o8", 80, 172, 18, 20);
    view.defPosition("n8", 98, 182, 18, 20);
    view.defPosition("m8", 116, 192, 18, 20);
    view.defPosition("l8", 134, 202, 18, 20);
    view.defPosition("k8", 152, 212, 18, 20);
    view.defPosition("j8", 170, 222, 18, 20);
    view.defPosition("i8", 188, 232, 18, 20);
    view.defPosition("h8", 206, 242, 18, 20);
    view.defPosition("g8", 224, 252, 18, 20);
    view.defPosition("f8", 242, 262, 18, 20);
    view.defPosition("e8", 260, 272, 18, 20);
    view.defPosition("d8", 278, 282, 18, 20);
    view.defPosition("c8", 296, 292, 18, 20);
    view.defPosition("b8", 314, 302, 18, 20);
    view.defPosition("a8", 332, 312, 18, 20);
    view.defPosition("s7", -10, 142, 18, 20);
    view.defPosition("r7", 8, 152, 18, 20);
    view.defPosition("q7", 26, 162, 18, 20);
    view.defPosition("p7", 44, 172, 18, 20);
    view.defPosition("o7", 62, 182, 18, 20);
    view.defPosition("n7", 80, 192, 18, 20);
    view.defPosition("m7", 98, 202, 18, 20);
    view.defPosition("l7", 116, 212, 18, 20);
    view.defPosition("k7", 134, 222, 18, 20);
    view.defPosition("j7", 152, 232, 18, 20);
    view.defPosition("i7", 170, 242, 18, 20);
    view.defPosition("h7", 188, 252, 18, 20);
    view.defPosition("g7", 206, 262, 18, 20);
    view.defPosition("f7", 224, 272, 18, 20);
    view.defPosition("e7", 242, 282, 18, 20);
    view.defPosition("d7", 260, 292, 18, 20);
    view.defPosition("c7", 278, 302, 18, 20);
    view.defPosition("b7", 296, 312, 18, 20);
    view.defPosition("a7", 314, 322, 18, 20);
    view.defPosition("s6", -28, 152, 18, 20);
    view.defPosition("r6", -10, 162, 18, 20);
    view.defPosition("q6", 8, 172, 18, 20);
    view.defPosition("p6", 26, 182, 18, 20);
    view.defPosition("o6", 44, 192, 18, 20);
    view.defPosition("n6", 62, 202, 18, 20);
    view.defPosition("m6", 80, 212, 18, 20);
    view.defPosition("l6", 98, 222, 18, 20);
    view.defPosition("k6", 116, 232, 18, 20);
    view.defPosition("j6", 134, 242, 18, 20);
    view.defPosition("i6", 152, 252, 18, 20);
    view.defPosition("h6", 170, 262, 18, 20);
    view.defPosition("g6", 188, 272, 18, 20);
    view.defPosition("f6", 206, 282, 18, 20);
    view.defPosition("e6", 224, 292, 18, 20);
    view.defPosition("d6", 242, 302, 18, 20);
    view.defPosition("c6", 260, 312, 18, 20);
    view.defPosition("b6", 278, 322, 18, 20);
    view.defPosition("a6", 296, 332, 18, 20);
    view.defPosition("s5", -46, 162, 18, 20);
    view.defPosition("r5", -28, 172, 18, 20);
    view.defPosition("q5", -10, 182, 18, 20);
    view.defPosition("p5", 8, 192, 18, 20);
    view.defPosition("o5", 26, 202, 18, 20);
    view.defPosition("n5", 44, 212, 18, 20);
    view.defPosition("m5", 62, 222, 18, 20);
    view.defPosition("l5", 80, 232, 18, 20);
    view.defPosition("k5", 98, 242, 18, 20);
    view.defPosition("j5", 116, 252, 18, 20);
    view.defPosition("i5", 134, 262, 18, 20);
    view.defPosition("h5", 152, 272, 18, 20);
    view.defPosition("g5", 170, 282, 18, 20);
    view.defPosition("f5", 188, 292, 18, 20);
    view.defPosition("e5", 206, 302, 18, 20);
    view.defPosition("d5", 224, 312, 18, 20);
    view.defPosition("c5", 242, 322, 18, 20);
    view.defPosition("b5", 260, 332, 18, 20);
    view.defPosition("a5", 278, 342, 18, 20);
    view.defPosition("s4", -64, 172, 18, 20);
    view.defPosition("r4", -46, 182, 18, 20);
    view.defPosition("q4", -28, 192, 18, 20);
    view.defPosition("p4", -10, 202, 18, 20);
    view.defPosition("o4", 8, 212, 18, 20);
    view.defPosition("n4", 26, 222, 18, 20);
    view.defPosition("m4", 44, 232, 18, 20);
    view.defPosition("l4", 62, 242, 18, 20);
    view.defPosition("k4", 80, 252, 18, 20);
    view.defPosition("j4", 98, 262, 18, 20);
    view.defPosition("i4", 116, 272, 18, 20);
    view.defPosition("h4", 134, 282, 18, 20);
    view.defPosition("g4", 152, 292, 18, 20);
    view.defPosition("f4", 170, 302, 18, 20);
    view.defPosition("e4", 188, 312, 18, 20);
    view.defPosition("d4", 206, 322, 18, 20);
    view.defPosition("c4", 224, 332, 18, 20);
    view.defPosition("b4", 242, 342, 18, 20);
    view.defPosition("a4", 260, 352, 18, 20);
    view.defPosition("s3", -82, 182, 18, 20);
    view.defPosition("r3", -64, 192, 18, 20);
    view.defPosition("q3", -46, 202, 18, 20);
    view.defPosition("p3", -28, 212, 18, 20);
    view.defPosition("o3", -10, 222, 18, 20);
    view.defPosition("n3", 8, 232, 18, 20);
    view.defPosition("m3", 26, 242, 18, 20);
    view.defPosition("l3", 44, 252, 18, 20);
    view.defPosition("k3", 62, 262, 18, 20);
    view.defPosition("j3", 80, 272, 18, 20);
    view.defPosition("i3", 98, 282, 18, 20);
    view.defPosition("h3", 116, 292, 18, 20);
    view.defPosition("g3", 134, 302, 18, 20);
    view.defPosition("f3", 152, 312, 18, 20);
    view.defPosition("e3", 170, 322, 18, 20);
    view.defPosition("d3", 188, 332, 18, 20);
    view.defPosition("c3", 206, 342, 18, 20);
    view.defPosition("b3", 224, 352, 18, 20);
    view.defPosition("a3", 242, 362, 18, 20);
    view.defPosition("s2", -100, 192, 18, 20);
    view.defPosition("r2", -82, 202, 18, 20);
    view.defPosition("q2", -64, 212, 18, 20);
    view.defPosition("p2", -46, 222, 18, 20);
    view.defPosition("o2", -28, 232, 18, 20);
    view.defPosition("n2", -10, 242, 18, 20);
    view.defPosition("m2", 8, 252, 18, 20);
    view.defPosition("l2", 26, 262, 18, 20);
    view.defPosition("k2", 44, 272, 18, 20);
    view.defPosition("j2", 62, 282, 18, 20);
    view.defPosition("i2", 80, 292, 18, 20);
    view.defPosition("h2", 98, 302, 18, 20);
    view.defPosition("g2", 116, 312, 18, 20);
    view.defPosition("f2", 134, 322, 18, 20);
    view.defPosition("e2", 152, 332, 18, 20);
    view.defPosition("d2", 170, 342, 18, 20);
    view.defPosition("c2", 188, 352, 18, 20);
    view.defPosition("b2", 206, 362, 18, 20);
    view.defPosition("a2", 224, 372, 18, 20);
    view.defPosition("s1", -118, 202, 18, 20);
    view.defPosition("r1", -100, 212, 18, 20);
    view.defPosition("q1", -82, 222, 18, 20);
    view.defPosition("p1", -64, 232, 18, 20);
    view.defPosition("o1", -46, 242, 18, 20);
    view.defPosition("n1", -28, 252, 18, 20);
    view.defPosition("m1", -10, 262, 18, 20);
    view.defPosition("l1", 8, 272, 18, 20);
    view.defPosition("k1", 26, 282, 18, 20);
    view.defPosition("j1", 44, 292, 18, 20);
    view.defPosition("i1", 62, 302, 18, 20);
    view.defPosition("h1", 80, 312, 18, 20);
    view.defPosition("g1", 98, 322, 18, 20);
    view.defPosition("f1", 116, 332, 18, 20);
    view.defPosition("e1", 134, 342, 18, 20);
    view.defPosition("d1", 152, 352, 18, 20);
    view.defPosition("c1", 170, 362, 18, 20);
    view.defPosition("b1", 188, 372, 18, 20);
    view.defPosition("a1", 206, 382, 18, 20);
}
