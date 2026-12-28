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
    design.checkVersion("symple-turncontinuation", "true");
    design.checkVersion("hexsymple-extension", "true");
    design.checkVersion("hexsymple-goal", "true");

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


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [2, 0, 1, 4, 3, 5], 0);
    design.addDrop(0, 1, [2, 0, 1, 4, 3, 5], 1);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("s19", 207, 23, 18, 20);
    view.defPosition("r19", 225, 33, 18, 20);
    view.defPosition("q19", 243, 43, 18, 20);
    view.defPosition("p19", 261, 53, 18, 20);
    view.defPosition("o19", 279, 63, 18, 20);
    view.defPosition("n19", 297, 73, 18, 20);
    view.defPosition("m19", 315, 83, 18, 20);
    view.defPosition("l19", 333, 93, 18, 20);
    view.defPosition("k19", 351, 103, 18, 20);
    view.defPosition("j19", 369, 113, 18, 20);
    view.defPosition("i19", 387, 123, 18, 20);
    view.defPosition("h19", 405, 133, 18, 20);
    view.defPosition("g19", 423, 143, 18, 20);
    view.defPosition("f19", 441, 153, 18, 20);
    view.defPosition("e19", 459, 163, 18, 20);
    view.defPosition("d19", 477, 173, 18, 20);
    view.defPosition("c19", 495, 183, 18, 20);
    view.defPosition("b19", 513, 193, 18, 20);
    view.defPosition("a19", 531, 203, 18, 20);
    view.defPosition("s18", 189, 33, 18, 20);
    view.defPosition("r18", 207, 43, 18, 20);
    view.defPosition("q18", 225, 53, 18, 20);
    view.defPosition("p18", 243, 63, 18, 20);
    view.defPosition("o18", 261, 73, 18, 20);
    view.defPosition("n18", 279, 83, 18, 20);
    view.defPosition("m18", 297, 93, 18, 20);
    view.defPosition("l18", 315, 103, 18, 20);
    view.defPosition("k18", 333, 113, 18, 20);
    view.defPosition("j18", 351, 123, 18, 20);
    view.defPosition("i18", 369, 133, 18, 20);
    view.defPosition("h18", 387, 143, 18, 20);
    view.defPosition("g18", 405, 153, 18, 20);
    view.defPosition("f18", 423, 163, 18, 20);
    view.defPosition("e18", 441, 173, 18, 20);
    view.defPosition("d18", 459, 183, 18, 20);
    view.defPosition("c18", 477, 193, 18, 20);
    view.defPosition("b18", 495, 203, 18, 20);
    view.defPosition("a18", 513, 213, 18, 20);
    view.defPosition("s17", 171, 43, 18, 20);
    view.defPosition("r17", 189, 53, 18, 20);
    view.defPosition("q17", 207, 63, 18, 20);
    view.defPosition("p17", 225, 73, 18, 20);
    view.defPosition("o17", 243, 83, 18, 20);
    view.defPosition("n17", 261, 93, 18, 20);
    view.defPosition("m17", 279, 103, 18, 20);
    view.defPosition("l17", 297, 113, 18, 20);
    view.defPosition("k17", 315, 123, 18, 20);
    view.defPosition("j17", 333, 133, 18, 20);
    view.defPosition("i17", 351, 143, 18, 20);
    view.defPosition("h17", 369, 153, 18, 20);
    view.defPosition("g17", 387, 163, 18, 20);
    view.defPosition("f17", 405, 173, 18, 20);
    view.defPosition("e17", 423, 183, 18, 20);
    view.defPosition("d17", 441, 193, 18, 20);
    view.defPosition("c17", 459, 203, 18, 20);
    view.defPosition("b17", 477, 213, 18, 20);
    view.defPosition("a17", 495, 223, 18, 20);
    view.defPosition("s16", 153, 53, 18, 20);
    view.defPosition("r16", 171, 63, 18, 20);
    view.defPosition("q16", 189, 73, 18, 20);
    view.defPosition("p16", 207, 83, 18, 20);
    view.defPosition("o16", 225, 93, 18, 20);
    view.defPosition("n16", 243, 103, 18, 20);
    view.defPosition("m16", 261, 113, 18, 20);
    view.defPosition("l16", 279, 123, 18, 20);
    view.defPosition("k16", 297, 133, 18, 20);
    view.defPosition("j16", 315, 143, 18, 20);
    view.defPosition("i16", 333, 153, 18, 20);
    view.defPosition("h16", 351, 163, 18, 20);
    view.defPosition("g16", 369, 173, 18, 20);
    view.defPosition("f16", 387, 183, 18, 20);
    view.defPosition("e16", 405, 193, 18, 20);
    view.defPosition("d16", 423, 203, 18, 20);
    view.defPosition("c16", 441, 213, 18, 20);
    view.defPosition("b16", 459, 223, 18, 20);
    view.defPosition("a16", 477, 233, 18, 20);
    view.defPosition("s15", 135, 63, 18, 20);
    view.defPosition("r15", 153, 73, 18, 20);
    view.defPosition("q15", 171, 83, 18, 20);
    view.defPosition("p15", 189, 93, 18, 20);
    view.defPosition("o15", 207, 103, 18, 20);
    view.defPosition("n15", 225, 113, 18, 20);
    view.defPosition("m15", 243, 123, 18, 20);
    view.defPosition("l15", 261, 133, 18, 20);
    view.defPosition("k15", 279, 143, 18, 20);
    view.defPosition("j15", 297, 153, 18, 20);
    view.defPosition("i15", 315, 163, 18, 20);
    view.defPosition("h15", 333, 173, 18, 20);
    view.defPosition("g15", 351, 183, 18, 20);
    view.defPosition("f15", 369, 193, 18, 20);
    view.defPosition("e15", 387, 203, 18, 20);
    view.defPosition("d15", 405, 213, 18, 20);
    view.defPosition("c15", 423, 223, 18, 20);
    view.defPosition("b15", 441, 233, 18, 20);
    view.defPosition("a15", 459, 243, 18, 20);
    view.defPosition("s14", 117, 73, 18, 20);
    view.defPosition("r14", 135, 83, 18, 20);
    view.defPosition("q14", 153, 93, 18, 20);
    view.defPosition("p14", 171, 103, 18, 20);
    view.defPosition("o14", 189, 113, 18, 20);
    view.defPosition("n14", 207, 123, 18, 20);
    view.defPosition("m14", 225, 133, 18, 20);
    view.defPosition("l14", 243, 143, 18, 20);
    view.defPosition("k14", 261, 153, 18, 20);
    view.defPosition("j14", 279, 163, 18, 20);
    view.defPosition("i14", 297, 173, 18, 20);
    view.defPosition("h14", 315, 183, 18, 20);
    view.defPosition("g14", 333, 193, 18, 20);
    view.defPosition("f14", 351, 203, 18, 20);
    view.defPosition("e14", 369, 213, 18, 20);
    view.defPosition("d14", 387, 223, 18, 20);
    view.defPosition("c14", 405, 233, 18, 20);
    view.defPosition("b14", 423, 243, 18, 20);
    view.defPosition("a14", 441, 253, 18, 20);
    view.defPosition("s13", 99, 83, 18, 20);
    view.defPosition("r13", 117, 93, 18, 20);
    view.defPosition("q13", 135, 103, 18, 20);
    view.defPosition("p13", 153, 113, 18, 20);
    view.defPosition("o13", 171, 123, 18, 20);
    view.defPosition("n13", 189, 133, 18, 20);
    view.defPosition("m13", 207, 143, 18, 20);
    view.defPosition("l13", 225, 153, 18, 20);
    view.defPosition("k13", 243, 163, 18, 20);
    view.defPosition("j13", 261, 173, 18, 20);
    view.defPosition("i13", 279, 183, 18, 20);
    view.defPosition("h13", 297, 193, 18, 20);
    view.defPosition("g13", 315, 203, 18, 20);
    view.defPosition("f13", 333, 213, 18, 20);
    view.defPosition("e13", 351, 223, 18, 20);
    view.defPosition("d13", 369, 233, 18, 20);
    view.defPosition("c13", 387, 243, 18, 20);
    view.defPosition("b13", 405, 253, 18, 20);
    view.defPosition("a13", 423, 263, 18, 20);
    view.defPosition("s12", 81, 93, 18, 20);
    view.defPosition("r12", 99, 103, 18, 20);
    view.defPosition("q12", 117, 113, 18, 20);
    view.defPosition("p12", 135, 123, 18, 20);
    view.defPosition("o12", 153, 133, 18, 20);
    view.defPosition("n12", 171, 143, 18, 20);
    view.defPosition("m12", 189, 153, 18, 20);
    view.defPosition("l12", 207, 163, 18, 20);
    view.defPosition("k12", 225, 173, 18, 20);
    view.defPosition("j12", 243, 183, 18, 20);
    view.defPosition("i12", 261, 193, 18, 20);
    view.defPosition("h12", 279, 203, 18, 20);
    view.defPosition("g12", 297, 213, 18, 20);
    view.defPosition("f12", 315, 223, 18, 20);
    view.defPosition("e12", 333, 233, 18, 20);
    view.defPosition("d12", 351, 243, 18, 20);
    view.defPosition("c12", 369, 253, 18, 20);
    view.defPosition("b12", 387, 263, 18, 20);
    view.defPosition("a12", 405, 273, 18, 20);
    view.defPosition("s11", 63, 103, 18, 20);
    view.defPosition("r11", 81, 113, 18, 20);
    view.defPosition("q11", 99, 123, 18, 20);
    view.defPosition("p11", 117, 133, 18, 20);
    view.defPosition("o11", 135, 143, 18, 20);
    view.defPosition("n11", 153, 153, 18, 20);
    view.defPosition("m11", 171, 163, 18, 20);
    view.defPosition("l11", 189, 173, 18, 20);
    view.defPosition("k11", 207, 183, 18, 20);
    view.defPosition("j11", 225, 193, 18, 20);
    view.defPosition("i11", 243, 203, 18, 20);
    view.defPosition("h11", 261, 213, 18, 20);
    view.defPosition("g11", 279, 223, 18, 20);
    view.defPosition("f11", 297, 233, 18, 20);
    view.defPosition("e11", 315, 243, 18, 20);
    view.defPosition("d11", 333, 253, 18, 20);
    view.defPosition("c11", 351, 263, 18, 20);
    view.defPosition("b11", 369, 273, 18, 20);
    view.defPosition("a11", 387, 283, 18, 20);
    view.defPosition("s10", 45, 113, 18, 20);
    view.defPosition("r10", 63, 123, 18, 20);
    view.defPosition("q10", 81, 133, 18, 20);
    view.defPosition("p10", 99, 143, 18, 20);
    view.defPosition("o10", 117, 153, 18, 20);
    view.defPosition("n10", 135, 163, 18, 20);
    view.defPosition("m10", 153, 173, 18, 20);
    view.defPosition("l10", 171, 183, 18, 20);
    view.defPosition("k10", 189, 193, 18, 20);
    view.defPosition("j10", 207, 203, 18, 20);
    view.defPosition("i10", 225, 213, 18, 20);
    view.defPosition("h10", 243, 223, 18, 20);
    view.defPosition("g10", 261, 233, 18, 20);
    view.defPosition("f10", 279, 243, 18, 20);
    view.defPosition("e10", 297, 253, 18, 20);
    view.defPosition("d10", 315, 263, 18, 20);
    view.defPosition("c10", 333, 273, 18, 20);
    view.defPosition("b10", 351, 283, 18, 20);
    view.defPosition("a10", 369, 293, 18, 20);
    view.defPosition("s9", 27, 123, 18, 20);
    view.defPosition("r9", 45, 133, 18, 20);
    view.defPosition("q9", 63, 143, 18, 20);
    view.defPosition("p9", 81, 153, 18, 20);
    view.defPosition("o9", 99, 163, 18, 20);
    view.defPosition("n9", 117, 173, 18, 20);
    view.defPosition("m9", 135, 183, 18, 20);
    view.defPosition("l9", 153, 193, 18, 20);
    view.defPosition("k9", 171, 203, 18, 20);
    view.defPosition("j9", 189, 213, 18, 20);
    view.defPosition("i9", 207, 223, 18, 20);
    view.defPosition("h9", 225, 233, 18, 20);
    view.defPosition("g9", 243, 243, 18, 20);
    view.defPosition("f9", 261, 253, 18, 20);
    view.defPosition("e9", 279, 263, 18, 20);
    view.defPosition("d9", 297, 273, 18, 20);
    view.defPosition("c9", 315, 283, 18, 20);
    view.defPosition("b9", 333, 293, 18, 20);
    view.defPosition("a9", 351, 303, 18, 20);
    view.defPosition("s8", 9, 133, 18, 20);
    view.defPosition("r8", 27, 143, 18, 20);
    view.defPosition("q8", 45, 153, 18, 20);
    view.defPosition("p8", 63, 163, 18, 20);
    view.defPosition("o8", 81, 173, 18, 20);
    view.defPosition("n8", 99, 183, 18, 20);
    view.defPosition("m8", 117, 193, 18, 20);
    view.defPosition("l8", 135, 203, 18, 20);
    view.defPosition("k8", 153, 213, 18, 20);
    view.defPosition("j8", 171, 223, 18, 20);
    view.defPosition("i8", 189, 233, 18, 20);
    view.defPosition("h8", 207, 243, 18, 20);
    view.defPosition("g8", 225, 253, 18, 20);
    view.defPosition("f8", 243, 263, 18, 20);
    view.defPosition("e8", 261, 273, 18, 20);
    view.defPosition("d8", 279, 283, 18, 20);
    view.defPosition("c8", 297, 293, 18, 20);
    view.defPosition("b8", 315, 303, 18, 20);
    view.defPosition("a8", 333, 313, 18, 20);
    view.defPosition("s7", -9, 143, 18, 20);
    view.defPosition("r7", 9, 153, 18, 20);
    view.defPosition("q7", 27, 163, 18, 20);
    view.defPosition("p7", 45, 173, 18, 20);
    view.defPosition("o7", 63, 183, 18, 20);
    view.defPosition("n7", 81, 193, 18, 20);
    view.defPosition("m7", 99, 203, 18, 20);
    view.defPosition("l7", 117, 213, 18, 20);
    view.defPosition("k7", 135, 223, 18, 20);
    view.defPosition("j7", 153, 233, 18, 20);
    view.defPosition("i7", 171, 243, 18, 20);
    view.defPosition("h7", 189, 253, 18, 20);
    view.defPosition("g7", 207, 263, 18, 20);
    view.defPosition("f7", 225, 273, 18, 20);
    view.defPosition("e7", 243, 283, 18, 20);
    view.defPosition("d7", 261, 293, 18, 20);
    view.defPosition("c7", 279, 303, 18, 20);
    view.defPosition("b7", 297, 313, 18, 20);
    view.defPosition("a7", 315, 323, 18, 20);
    view.defPosition("s6", -27, 153, 18, 20);
    view.defPosition("r6", -9, 163, 18, 20);
    view.defPosition("q6", 9, 173, 18, 20);
    view.defPosition("p6", 27, 183, 18, 20);
    view.defPosition("o6", 45, 193, 18, 20);
    view.defPosition("n6", 63, 203, 18, 20);
    view.defPosition("m6", 81, 213, 18, 20);
    view.defPosition("l6", 99, 223, 18, 20);
    view.defPosition("k6", 117, 233, 18, 20);
    view.defPosition("j6", 135, 243, 18, 20);
    view.defPosition("i6", 153, 253, 18, 20);
    view.defPosition("h6", 171, 263, 18, 20);
    view.defPosition("g6", 189, 273, 18, 20);
    view.defPosition("f6", 207, 283, 18, 20);
    view.defPosition("e6", 225, 293, 18, 20);
    view.defPosition("d6", 243, 303, 18, 20);
    view.defPosition("c6", 261, 313, 18, 20);
    view.defPosition("b6", 279, 323, 18, 20);
    view.defPosition("a6", 297, 333, 18, 20);
    view.defPosition("s5", -45, 163, 18, 20);
    view.defPosition("r5", -27, 173, 18, 20);
    view.defPosition("q5", -9, 183, 18, 20);
    view.defPosition("p5", 9, 193, 18, 20);
    view.defPosition("o5", 27, 203, 18, 20);
    view.defPosition("n5", 45, 213, 18, 20);
    view.defPosition("m5", 63, 223, 18, 20);
    view.defPosition("l5", 81, 233, 18, 20);
    view.defPosition("k5", 99, 243, 18, 20);
    view.defPosition("j5", 117, 253, 18, 20);
    view.defPosition("i5", 135, 263, 18, 20);
    view.defPosition("h5", 153, 273, 18, 20);
    view.defPosition("g5", 171, 283, 18, 20);
    view.defPosition("f5", 189, 293, 18, 20);
    view.defPosition("e5", 207, 303, 18, 20);
    view.defPosition("d5", 225, 313, 18, 20);
    view.defPosition("c5", 243, 323, 18, 20);
    view.defPosition("b5", 261, 333, 18, 20);
    view.defPosition("a5", 279, 343, 18, 20);
    view.defPosition("s4", -63, 173, 18, 20);
    view.defPosition("r4", -45, 183, 18, 20);
    view.defPosition("q4", -27, 193, 18, 20);
    view.defPosition("p4", -9, 203, 18, 20);
    view.defPosition("o4", 9, 213, 18, 20);
    view.defPosition("n4", 27, 223, 18, 20);
    view.defPosition("m4", 45, 233, 18, 20);
    view.defPosition("l4", 63, 243, 18, 20);
    view.defPosition("k4", 81, 253, 18, 20);
    view.defPosition("j4", 99, 263, 18, 20);
    view.defPosition("i4", 117, 273, 18, 20);
    view.defPosition("h4", 135, 283, 18, 20);
    view.defPosition("g4", 153, 293, 18, 20);
    view.defPosition("f4", 171, 303, 18, 20);
    view.defPosition("e4", 189, 313, 18, 20);
    view.defPosition("d4", 207, 323, 18, 20);
    view.defPosition("c4", 225, 333, 18, 20);
    view.defPosition("b4", 243, 343, 18, 20);
    view.defPosition("a4", 261, 353, 18, 20);
    view.defPosition("s3", -81, 183, 18, 20);
    view.defPosition("r3", -63, 193, 18, 20);
    view.defPosition("q3", -45, 203, 18, 20);
    view.defPosition("p3", -27, 213, 18, 20);
    view.defPosition("o3", -9, 223, 18, 20);
    view.defPosition("n3", 9, 233, 18, 20);
    view.defPosition("m3", 27, 243, 18, 20);
    view.defPosition("l3", 45, 253, 18, 20);
    view.defPosition("k3", 63, 263, 18, 20);
    view.defPosition("j3", 81, 273, 18, 20);
    view.defPosition("i3", 99, 283, 18, 20);
    view.defPosition("h3", 117, 293, 18, 20);
    view.defPosition("g3", 135, 303, 18, 20);
    view.defPosition("f3", 153, 313, 18, 20);
    view.defPosition("e3", 171, 323, 18, 20);
    view.defPosition("d3", 189, 333, 18, 20);
    view.defPosition("c3", 207, 343, 18, 20);
    view.defPosition("b3", 225, 353, 18, 20);
    view.defPosition("a3", 243, 363, 18, 20);
    view.defPosition("s2", -99, 193, 18, 20);
    view.defPosition("r2", -81, 203, 18, 20);
    view.defPosition("q2", -63, 213, 18, 20);
    view.defPosition("p2", -45, 223, 18, 20);
    view.defPosition("o2", -27, 233, 18, 20);
    view.defPosition("n2", -9, 243, 18, 20);
    view.defPosition("m2", 9, 253, 18, 20);
    view.defPosition("l2", 27, 263, 18, 20);
    view.defPosition("k2", 45, 273, 18, 20);
    view.defPosition("j2", 63, 283, 18, 20);
    view.defPosition("i2", 81, 293, 18, 20);
    view.defPosition("h2", 99, 303, 18, 20);
    view.defPosition("g2", 117, 313, 18, 20);
    view.defPosition("f2", 135, 323, 18, 20);
    view.defPosition("e2", 153, 333, 18, 20);
    view.defPosition("d2", 171, 343, 18, 20);
    view.defPosition("c2", 189, 353, 18, 20);
    view.defPosition("b2", 207, 363, 18, 20);
    view.defPosition("a2", 225, 373, 18, 20);
    view.defPosition("s1", -117, 203, 18, 20);
    view.defPosition("r1", -99, 213, 18, 20);
    view.defPosition("q1", -81, 223, 18, 20);
    view.defPosition("p1", -63, 233, 18, 20);
    view.defPosition("o1", -45, 243, 18, 20);
    view.defPosition("n1", -27, 253, 18, 20);
    view.defPosition("m1", -9, 263, 18, 20);
    view.defPosition("l1", 9, 273, 18, 20);
    view.defPosition("k1", 27, 283, 18, 20);
    view.defPosition("j1", 45, 293, 18, 20);
    view.defPosition("i1", 63, 303, 18, 20);
    view.defPosition("h1", 81, 313, 18, 20);
    view.defPosition("g1", 99, 323, 18, 20);
    view.defPosition("f1", 117, 333, 18, 20);
    view.defPosition("e1", 135, 343, 18, 20);
    view.defPosition("d1", 153, 353, 18, 20);
    view.defPosition("c1", 171, 363, 18, 20);
    view.defPosition("b1", 189, 373, 18, 20);
    view.defPosition("a1", 207, 383, 18, 20);
}
