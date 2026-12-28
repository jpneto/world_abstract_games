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

    design.addZone("board-zone", 2, [0, 19, 1, 38, 20, 2, 57, 39, 21, 3, 76, 58, 40, 22, 4, 95, 77, 59, 41, 23, 5, 114, 96, 78, 60, 42, 24, 6, 133, 115, 97, 79, 61, 43, 25, 7, 152, 134, 116, 98, 80, 62, 44, 26, 8, 171, 153, 135, 117, 99, 81, 63, 45, 27, 9, 172, 154, 136, 118, 100, 82, 64, 46, 28, 191, 173, 155, 137, 119, 101, 83, 65, 47, 29, 192, 174, 156, 138, 120, 102, 84, 66, 48, 211, 193, 175, 157, 139, 121, 103, 85, 67, 49, 212, 194, 176, 158, 140, 122, 104, 86, 68, 231, 213, 195, 177, 159, 141, 123, 105, 87, 69, 232, 214, 196, 178, 160, 142, 124, 106, 88, 251, 233, 215, 197, 179, 161, 143, 125, 107, 89, 252, 234, 216, 198, 180, 162, 144, 126, 108, 271, 253, 235, 217, 199, 181, 163, 145, 127, 109, 272, 254, 236, 218, 200, 182, 164, 146, 128, 291, 273, 255, 237, 219, 201, 183, 165, 147, 129, 292, 274, 256, 238, 220, 202, 184, 166, 148, 311, 293, 275, 257, 239, 221, 203, 185, 167, 149, 312, 294, 276, 258, 240, 222, 204, 186, 168, 331, 313, 295, 277, 259, 241, 223, 205, 187, 169, 332, 314, 296, 278, 260, 242, 224, 206, 188, 351, 333, 315, 297, 279, 261, 243, 225, 207, 189, 352, 334, 316, 298, 280, 262, 244, 226, 208, 353, 335, 317, 299, 281, 263, 245, 227, 354, 336, 318, 300, 282, 264, 246, 355, 337, 319, 301, 283, 265, 356, 338, 320, 302, 284, 357, 339, 321, 303, 358, 340, 322, 359, 341, 360]);
    design.addZone("board-zone", 1, [0, 19, 1, 38, 20, 2, 57, 39, 21, 3, 76, 58, 40, 22, 4, 95, 77, 59, 41, 23, 5, 114, 96, 78, 60, 42, 24, 6, 133, 115, 97, 79, 61, 43, 25, 7, 152, 134, 116, 98, 80, 62, 44, 26, 8, 171, 153, 135, 117, 99, 81, 63, 45, 27, 9, 172, 154, 136, 118, 100, 82, 64, 46, 28, 191, 173, 155, 137, 119, 101, 83, 65, 47, 29, 192, 174, 156, 138, 120, 102, 84, 66, 48, 211, 193, 175, 157, 139, 121, 103, 85, 67, 49, 212, 194, 176, 158, 140, 122, 104, 86, 68, 231, 213, 195, 177, 159, 141, 123, 105, 87, 69, 232, 214, 196, 178, 160, 142, 124, 106, 88, 251, 233, 215, 197, 179, 161, 143, 125, 107, 89, 252, 234, 216, 198, 180, 162, 144, 126, 108, 271, 253, 235, 217, 199, 181, 163, 145, 127, 109, 272, 254, 236, 218, 200, 182, 164, 146, 128, 291, 273, 255, 237, 219, 201, 183, 165, 147, 129, 292, 274, 256, 238, 220, 202, 184, 166, 148, 311, 293, 275, 257, 239, 221, 203, 185, 167, 149, 312, 294, 276, 258, 240, 222, 204, 186, 168, 331, 313, 295, 277, 259, 241, 223, 205, 187, 169, 332, 314, 296, 278, 260, 242, 224, 206, 188, 351, 333, 315, 297, 279, 261, 243, 225, 207, 189, 352, 334, 316, 298, 280, 262, 244, 226, 208, 353, 335, 317, 299, 281, 263, 245, 227, 354, 336, 318, 300, 282, 264, 246, 355, 337, 319, 301, 283, 265, 356, 338, 320, 302, 284, 357, 339, 321, 303, 358, 340, 322, 359, 341, 360]);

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

Dagaz.View.loadImg( "Ko", "images/base10/ko.png");
Dagaz.View.loadImg( "LastMovedMarker", "images/base10/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
// don't show    view.defPiece("Ko", "Ko"); 
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("s19", 206, 7, 19, 22);
    view.defPosition("r19", 225, 18, 19, 22);
    view.defPosition("q19", 244, 29, 19, 22);
    view.defPosition("p19", 263, 40, 19, 22);
    view.defPosition("o19", 282, 51, 19, 22);
    view.defPosition("n19", 301, 62, 19, 22);
    view.defPosition("m19", 320, 73, 19, 22);
    view.defPosition("l19", 339, 84, 19, 22);
    view.defPosition("k19", 358, 95, 19, 22);
    view.defPosition("j19", 377, 106, 19, 22);
    view.defPosition("i19", 396, 117, 19, 22);
    view.defPosition("h19", 415, 128, 19, 22);
    view.defPosition("g19", 434, 139, 19, 22);
    view.defPosition("f19", 453, 150, 19, 22);
    view.defPosition("e19", 472, 161, 19, 22);
    view.defPosition("d19", 491, 172, 19, 22);
    view.defPosition("c19", 510, 183, 19, 22);
    view.defPosition("b19", 529, 194, 19, 22);
    view.defPosition("a19", 548, 205, 19, 22);
    view.defPosition("s18", 187, 18, 19, 22);
    view.defPosition("r18", 206, 29, 19, 22);
    view.defPosition("q18", 225, 40, 19, 22);
    view.defPosition("p18", 244, 51, 19, 22);
    view.defPosition("o18", 263, 62, 19, 22);
    view.defPosition("n18", 282, 73, 19, 22);
    view.defPosition("m18", 301, 84, 19, 22);
    view.defPosition("l18", 320, 95, 19, 22);
    view.defPosition("k18", 339, 106, 19, 22);
    view.defPosition("j18", 358, 117, 19, 22);
    view.defPosition("i18", 377, 128, 19, 22);
    view.defPosition("h18", 396, 139, 19, 22);
    view.defPosition("g18", 415, 150, 19, 22);
    view.defPosition("f18", 434, 161, 19, 22);
    view.defPosition("e18", 453, 172, 19, 22);
    view.defPosition("d18", 472, 183, 19, 22);
    view.defPosition("c18", 491, 194, 19, 22);
    view.defPosition("b18", 510, 205, 19, 22);
    view.defPosition("a18", 529, 216, 19, 22);
    view.defPosition("s17", 168, 29, 19, 22);
    view.defPosition("r17", 187, 40, 19, 22);
    view.defPosition("q17", 206, 51, 19, 22);
    view.defPosition("p17", 225, 62, 19, 22);
    view.defPosition("o17", 244, 73, 19, 22);
    view.defPosition("n17", 263, 84, 19, 22);
    view.defPosition("m17", 282, 95, 19, 22);
    view.defPosition("l17", 301, 106, 19, 22);
    view.defPosition("k17", 320, 117, 19, 22);
    view.defPosition("j17", 339, 128, 19, 22);
    view.defPosition("i17", 358, 139, 19, 22);
    view.defPosition("h17", 377, 150, 19, 22);
    view.defPosition("g17", 396, 161, 19, 22);
    view.defPosition("f17", 415, 172, 19, 22);
    view.defPosition("e17", 434, 183, 19, 22);
    view.defPosition("d17", 453, 194, 19, 22);
    view.defPosition("c17", 472, 205, 19, 22);
    view.defPosition("b17", 491, 216, 19, 22);
    view.defPosition("a17", 510, 227, 19, 22);
    view.defPosition("s16", 149, 40, 19, 22);
    view.defPosition("r16", 168, 51, 19, 22);
    view.defPosition("q16", 187, 62, 19, 22);
    view.defPosition("p16", 206, 73, 19, 22);
    view.defPosition("o16", 225, 84, 19, 22);
    view.defPosition("n16", 244, 95, 19, 22);
    view.defPosition("m16", 263, 106, 19, 22);
    view.defPosition("l16", 282, 117, 19, 22);
    view.defPosition("k16", 301, 128, 19, 22);
    view.defPosition("j16", 320, 139, 19, 22);
    view.defPosition("i16", 339, 150, 19, 22);
    view.defPosition("h16", 358, 161, 19, 22);
    view.defPosition("g16", 377, 172, 19, 22);
    view.defPosition("f16", 396, 183, 19, 22);
    view.defPosition("e16", 415, 194, 19, 22);
    view.defPosition("d16", 434, 205, 19, 22);
    view.defPosition("c16", 453, 216, 19, 22);
    view.defPosition("b16", 472, 227, 19, 22);
    view.defPosition("a16", 491, 238, 19, 22);
    view.defPosition("s15", 130, 51, 19, 22);
    view.defPosition("r15", 149, 62, 19, 22);
    view.defPosition("q15", 168, 73, 19, 22);
    view.defPosition("p15", 187, 84, 19, 22);
    view.defPosition("o15", 206, 95, 19, 22);
    view.defPosition("n15", 225, 106, 19, 22);
    view.defPosition("m15", 244, 117, 19, 22);
    view.defPosition("l15", 263, 128, 19, 22);
    view.defPosition("k15", 282, 139, 19, 22);
    view.defPosition("j15", 301, 150, 19, 22);
    view.defPosition("i15", 320, 161, 19, 22);
    view.defPosition("h15", 339, 172, 19, 22);
    view.defPosition("g15", 358, 183, 19, 22);
    view.defPosition("f15", 377, 194, 19, 22);
    view.defPosition("e15", 396, 205, 19, 22);
    view.defPosition("d15", 415, 216, 19, 22);
    view.defPosition("c15", 434, 227, 19, 22);
    view.defPosition("b15", 453, 238, 19, 22);
    view.defPosition("a15", 472, 249, 19, 22);
    view.defPosition("s14", 111, 62, 19, 22);
    view.defPosition("r14", 130, 73, 19, 22);
    view.defPosition("q14", 149, 84, 19, 22);
    view.defPosition("p14", 168, 95, 19, 22);
    view.defPosition("o14", 187, 106, 19, 22);
    view.defPosition("n14", 206, 117, 19, 22);
    view.defPosition("m14", 225, 128, 19, 22);
    view.defPosition("l14", 244, 139, 19, 22);
    view.defPosition("k14", 263, 150, 19, 22);
    view.defPosition("j14", 282, 161, 19, 22);
    view.defPosition("i14", 301, 172, 19, 22);
    view.defPosition("h14", 320, 183, 19, 22);
    view.defPosition("g14", 339, 194, 19, 22);
    view.defPosition("f14", 358, 205, 19, 22);
    view.defPosition("e14", 377, 216, 19, 22);
    view.defPosition("d14", 396, 227, 19, 22);
    view.defPosition("c14", 415, 238, 19, 22);
    view.defPosition("b14", 434, 249, 19, 22);
    view.defPosition("a14", 453, 260, 19, 22);
    view.defPosition("s13", 92, 73, 19, 22);
    view.defPosition("r13", 111, 84, 19, 22);
    view.defPosition("q13", 130, 95, 19, 22);
    view.defPosition("p13", 149, 106, 19, 22);
    view.defPosition("o13", 168, 117, 19, 22);
    view.defPosition("n13", 187, 128, 19, 22);
    view.defPosition("m13", 206, 139, 19, 22);
    view.defPosition("l13", 225, 150, 19, 22);
    view.defPosition("k13", 244, 161, 19, 22);
    view.defPosition("j13", 263, 172, 19, 22);
    view.defPosition("i13", 282, 183, 19, 22);
    view.defPosition("h13", 301, 194, 19, 22);
    view.defPosition("g13", 320, 205, 19, 22);
    view.defPosition("f13", 339, 216, 19, 22);
    view.defPosition("e13", 358, 227, 19, 22);
    view.defPosition("d13", 377, 238, 19, 22);
    view.defPosition("c13", 396, 249, 19, 22);
    view.defPosition("b13", 415, 260, 19, 22);
    view.defPosition("a13", 434, 271, 19, 22);
    view.defPosition("s12", 73, 84, 19, 22);
    view.defPosition("r12", 92, 95, 19, 22);
    view.defPosition("q12", 111, 106, 19, 22);
    view.defPosition("p12", 130, 117, 19, 22);
    view.defPosition("o12", 149, 128, 19, 22);
    view.defPosition("n12", 168, 139, 19, 22);
    view.defPosition("m12", 187, 150, 19, 22);
    view.defPosition("l12", 206, 161, 19, 22);
    view.defPosition("k12", 225, 172, 19, 22);
    view.defPosition("j12", 244, 183, 19, 22);
    view.defPosition("i12", 263, 194, 19, 22);
    view.defPosition("h12", 282, 205, 19, 22);
    view.defPosition("g12", 301, 216, 19, 22);
    view.defPosition("f12", 320, 227, 19, 22);
    view.defPosition("e12", 339, 238, 19, 22);
    view.defPosition("d12", 358, 249, 19, 22);
    view.defPosition("c12", 377, 260, 19, 22);
    view.defPosition("b12", 396, 271, 19, 22);
    view.defPosition("a12", 415, 282, 19, 22);
    view.defPosition("s11", 54, 95, 19, 22);
    view.defPosition("r11", 73, 106, 19, 22);
    view.defPosition("q11", 92, 117, 19, 22);
    view.defPosition("p11", 111, 128, 19, 22);
    view.defPosition("o11", 130, 139, 19, 22);
    view.defPosition("n11", 149, 150, 19, 22);
    view.defPosition("m11", 168, 161, 19, 22);
    view.defPosition("l11", 187, 172, 19, 22);
    view.defPosition("k11", 206, 183, 19, 22);
    view.defPosition("j11", 225, 194, 19, 22);
    view.defPosition("i11", 244, 205, 19, 22);
    view.defPosition("h11", 263, 216, 19, 22);
    view.defPosition("g11", 282, 227, 19, 22);
    view.defPosition("f11", 301, 238, 19, 22);
    view.defPosition("e11", 320, 249, 19, 22);
    view.defPosition("d11", 339, 260, 19, 22);
    view.defPosition("c11", 358, 271, 19, 22);
    view.defPosition("b11", 377, 282, 19, 22);
    view.defPosition("a11", 396, 293, 19, 22);
    view.defPosition("s10", 35, 106, 19, 22);
    view.defPosition("r10", 54, 117, 19, 22);
    view.defPosition("q10", 73, 128, 19, 22);
    view.defPosition("p10", 92, 139, 19, 22);
    view.defPosition("o10", 111, 150, 19, 22);
    view.defPosition("n10", 130, 161, 19, 22);
    view.defPosition("m10", 149, 172, 19, 22);
    view.defPosition("l10", 168, 183, 19, 22);
    view.defPosition("k10", 187, 194, 19, 22);
    view.defPosition("j10", 206, 205, 19, 22);
    view.defPosition("i10", 225, 216, 19, 22);
    view.defPosition("h10", 244, 227, 19, 22);
    view.defPosition("g10", 263, 238, 19, 22);
    view.defPosition("f10", 282, 249, 19, 22);
    view.defPosition("e10", 301, 260, 19, 22);
    view.defPosition("d10", 320, 271, 19, 22);
    view.defPosition("c10", 339, 282, 19, 22);
    view.defPosition("b10", 358, 293, 19, 22);
    view.defPosition("a10", 377, 304, 19, 22);
    view.defPosition("s9", 16, 117, 19, 22);
    view.defPosition("r9", 35, 128, 19, 22);
    view.defPosition("q9", 54, 139, 19, 22);
    view.defPosition("p9", 73, 150, 19, 22);
    view.defPosition("o9", 92, 161, 19, 22);
    view.defPosition("n9", 111, 172, 19, 22);
    view.defPosition("m9", 130, 183, 19, 22);
    view.defPosition("l9", 149, 194, 19, 22);
    view.defPosition("k9", 168, 205, 19, 22);
    view.defPosition("j9", 187, 216, 19, 22);
    view.defPosition("i9", 206, 227, 19, 22);
    view.defPosition("h9", 225, 238, 19, 22);
    view.defPosition("g9", 244, 249, 19, 22);
    view.defPosition("f9", 263, 260, 19, 22);
    view.defPosition("e9", 282, 271, 19, 22);
    view.defPosition("d9", 301, 282, 19, 22);
    view.defPosition("c9", 320, 293, 19, 22);
    view.defPosition("b9", 339, 304, 19, 22);
    view.defPosition("a9", 358, 315, 19, 22);
    view.defPosition("s8", -3, 128, 19, 22);
    view.defPosition("r8", 16, 139, 19, 22);
    view.defPosition("q8", 35, 150, 19, 22);
    view.defPosition("p8", 54, 161, 19, 22);
    view.defPosition("o8", 73, 172, 19, 22);
    view.defPosition("n8", 92, 183, 19, 22);
    view.defPosition("m8", 111, 194, 19, 22);
    view.defPosition("l8", 130, 205, 19, 22);
    view.defPosition("k8", 149, 216, 19, 22);
    view.defPosition("j8", 168, 227, 19, 22);
    view.defPosition("i8", 187, 238, 19, 22);
    view.defPosition("h8", 206, 249, 19, 22);
    view.defPosition("g8", 225, 260, 19, 22);
    view.defPosition("f8", 244, 271, 19, 22);
    view.defPosition("e8", 263, 282, 19, 22);
    view.defPosition("d8", 282, 293, 19, 22);
    view.defPosition("c8", 301, 304, 19, 22);
    view.defPosition("b8", 320, 315, 19, 22);
    view.defPosition("a8", 339, 326, 19, 22);
    view.defPosition("s7", -22, 139, 19, 22);
    view.defPosition("r7", -3, 150, 19, 22);
    view.defPosition("q7", 16, 161, 19, 22);
    view.defPosition("p7", 35, 172, 19, 22);
    view.defPosition("o7", 54, 183, 19, 22);
    view.defPosition("n7", 73, 194, 19, 22);
    view.defPosition("m7", 92, 205, 19, 22);
    view.defPosition("l7", 111, 216, 19, 22);
    view.defPosition("k7", 130, 227, 19, 22);
    view.defPosition("j7", 149, 238, 19, 22);
    view.defPosition("i7", 168, 249, 19, 22);
    view.defPosition("h7", 187, 260, 19, 22);
    view.defPosition("g7", 206, 271, 19, 22);
    view.defPosition("f7", 225, 282, 19, 22);
    view.defPosition("e7", 244, 293, 19, 22);
    view.defPosition("d7", 263, 304, 19, 22);
    view.defPosition("c7", 282, 315, 19, 22);
    view.defPosition("b7", 301, 326, 19, 22);
    view.defPosition("a7", 320, 337, 19, 22);
    view.defPosition("s6", -41, 150, 19, 22);
    view.defPosition("r6", -22, 161, 19, 22);
    view.defPosition("q6", -3, 172, 19, 22);
    view.defPosition("p6", 16, 183, 19, 22);
    view.defPosition("o6", 35, 194, 19, 22);
    view.defPosition("n6", 54, 205, 19, 22);
    view.defPosition("m6", 73, 216, 19, 22);
    view.defPosition("l6", 92, 227, 19, 22);
    view.defPosition("k6", 111, 238, 19, 22);
    view.defPosition("j6", 130, 249, 19, 22);
    view.defPosition("i6", 149, 260, 19, 22);
    view.defPosition("h6", 168, 271, 19, 22);
    view.defPosition("g6", 187, 282, 19, 22);
    view.defPosition("f6", 206, 293, 19, 22);
    view.defPosition("e6", 225, 304, 19, 22);
    view.defPosition("d6", 244, 315, 19, 22);
    view.defPosition("c6", 263, 326, 19, 22);
    view.defPosition("b6", 282, 337, 19, 22);
    view.defPosition("a6", 301, 348, 19, 22);
    view.defPosition("s5", -60, 161, 19, 22);
    view.defPosition("r5", -41, 172, 19, 22);
    view.defPosition("q5", -22, 183, 19, 22);
    view.defPosition("p5", -3, 194, 19, 22);
    view.defPosition("o5", 16, 205, 19, 22);
    view.defPosition("n5", 35, 216, 19, 22);
    view.defPosition("m5", 54, 227, 19, 22);
    view.defPosition("l5", 73, 238, 19, 22);
    view.defPosition("k5", 92, 249, 19, 22);
    view.defPosition("j5", 111, 260, 19, 22);
    view.defPosition("i5", 130, 271, 19, 22);
    view.defPosition("h5", 149, 282, 19, 22);
    view.defPosition("g5", 168, 293, 19, 22);
    view.defPosition("f5", 187, 304, 19, 22);
    view.defPosition("e5", 206, 315, 19, 22);
    view.defPosition("d5", 225, 326, 19, 22);
    view.defPosition("c5", 244, 337, 19, 22);
    view.defPosition("b5", 263, 348, 19, 22);
    view.defPosition("a5", 282, 359, 19, 22);
    view.defPosition("s4", -79, 172, 19, 22);
    view.defPosition("r4", -60, 183, 19, 22);
    view.defPosition("q4", -41, 194, 19, 22);
    view.defPosition("p4", -22, 205, 19, 22);
    view.defPosition("o4", -3, 216, 19, 22);
    view.defPosition("n4", 16, 227, 19, 22);
    view.defPosition("m4", 35, 238, 19, 22);
    view.defPosition("l4", 54, 249, 19, 22);
    view.defPosition("k4", 73, 260, 19, 22);
    view.defPosition("j4", 92, 271, 19, 22);
    view.defPosition("i4", 111, 282, 19, 22);
    view.defPosition("h4", 130, 293, 19, 22);
    view.defPosition("g4", 149, 304, 19, 22);
    view.defPosition("f4", 168, 315, 19, 22);
    view.defPosition("e4", 187, 326, 19, 22);
    view.defPosition("d4", 206, 337, 19, 22);
    view.defPosition("c4", 225, 348, 19, 22);
    view.defPosition("b4", 244, 359, 19, 22);
    view.defPosition("a4", 263, 370, 19, 22);
    view.defPosition("s3", -98, 183, 19, 22);
    view.defPosition("r3", -79, 194, 19, 22);
    view.defPosition("q3", -60, 205, 19, 22);
    view.defPosition("p3", -41, 216, 19, 22);
    view.defPosition("o3", -22, 227, 19, 22);
    view.defPosition("n3", -3, 238, 19, 22);
    view.defPosition("m3", 16, 249, 19, 22);
    view.defPosition("l3", 35, 260, 19, 22);
    view.defPosition("k3", 54, 271, 19, 22);
    view.defPosition("j3", 73, 282, 19, 22);
    view.defPosition("i3", 92, 293, 19, 22);
    view.defPosition("h3", 111, 304, 19, 22);
    view.defPosition("g3", 130, 315, 19, 22);
    view.defPosition("f3", 149, 326, 19, 22);
    view.defPosition("e3", 168, 337, 19, 22);
    view.defPosition("d3", 187, 348, 19, 22);
    view.defPosition("c3", 206, 359, 19, 22);
    view.defPosition("b3", 225, 370, 19, 22);
    view.defPosition("a3", 244, 381, 19, 22);
    view.defPosition("s2", -117, 194, 19, 22);
    view.defPosition("r2", -98, 205, 19, 22);
    view.defPosition("q2", -79, 216, 19, 22);
    view.defPosition("p2", -60, 227, 19, 22);
    view.defPosition("o2", -41, 238, 19, 22);
    view.defPosition("n2", -22, 249, 19, 22);
    view.defPosition("m2", -3, 260, 19, 22);
    view.defPosition("l2", 16, 271, 19, 22);
    view.defPosition("k2", 35, 282, 19, 22);
    view.defPosition("j2", 54, 293, 19, 22);
    view.defPosition("i2", 73, 304, 19, 22);
    view.defPosition("h2", 92, 315, 19, 22);
    view.defPosition("g2", 111, 326, 19, 22);
    view.defPosition("f2", 130, 337, 19, 22);
    view.defPosition("e2", 149, 348, 19, 22);
    view.defPosition("d2", 168, 359, 19, 22);
    view.defPosition("c2", 187, 370, 19, 22);
    view.defPosition("b2", 206, 381, 19, 22);
    view.defPosition("a2", 225, 392, 19, 22);
    view.defPosition("s1", -136, 205, 19, 22);
    view.defPosition("r1", -117, 216, 19, 22);
    view.defPosition("q1", -98, 227, 19, 22);
    view.defPosition("p1", -79, 238, 19, 22);
    view.defPosition("o1", -60, 249, 19, 22);
    view.defPosition("n1", -41, 260, 19, 22);
    view.defPosition("m1", -22, 271, 19, 22);
    view.defPosition("l1", -3, 282, 19, 22);
    view.defPosition("k1", 16, 293, 19, 22);
    view.defPosition("j1", 35, 304, 19, 22);
    view.defPosition("i1", 54, 315, 19, 22);
    view.defPosition("h1", 73, 326, 19, 22);
    view.defPosition("g1", 92, 337, 19, 22);
    view.defPosition("f1", 111, 348, 19, 22);
    view.defPosition("e1", 130, 359, 19, 22);
    view.defPosition("d1", 149, 370, 19, 22);
    view.defPosition("c1", 168, 381, 19, 22);
    view.defPosition("b1", 187, 392, 19, 22);
    view.defPosition("a1", 206, 403, 19, 22);
}
