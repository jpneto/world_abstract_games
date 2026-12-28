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
    design.checkVersion("smart-moves", "false");
    design.checkVersion("show-drops", "true");
    design.checkVersion("pass-turn", "true");			//	so a pass is always allowed (in saved string), even if an interactive pass-type move is not
    design.checkVersion("tumbleweed-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Red", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("Purple", [0, 1, 2, 3, 4, 5]);
    design.addPlayer("Neutral", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [1]);
    design.addTurn(1, [4]);
    design.addTurn(2, [2]);
    design.repeatMark();
    design.addTurn(1, [0,3]);
    design.addTurn(2, [0,3]);


    design.addPosition("u21", [22, 0, 0, 1, 0, 21]);
    design.addPosition("t21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("s21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("r21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("q21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("p21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("o21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("n21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("m21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("l21", [22, 0, 0, 1, -1, 21]);
    design.addPosition("k21", [22, 0, 0, 0, -1, 21]);
    design.addPosition("j21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a21", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u20", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k20", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j20", [22, 0, -22, 0, -1, 21]);
    design.addPosition("i20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a20", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u19", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j19", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i19", [22, 0, -22, 0, -1, 21]);
    design.addPosition("h19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a19", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u18", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i18", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h18", [22, 0, -22, 0, -1, 21]);
    design.addPosition("g18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a18", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u17", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h17", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g17", [22, 0, -22, 0, -1, 21]);
    design.addPosition("f17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a17", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u16", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g16", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f16", [22, 0, -22, 0, -1, 21]);
    design.addPosition("e16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a16", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u15", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f15", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e15", [22, 0, -22, 0, -1, 21]);
    design.addPosition("d15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u14", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e14", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d14", [22, 0, -22, 0, -1, 21]);
    design.addPosition("c14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u13", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d13", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c13", [22, 0, -22, 0, -1, 21]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u12", [22, -21, 0, 1, 0, 21]);
    design.addPosition("t12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c12", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b12", [22, 0, -22, 0, -1, 21]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("u11", [22, -21, 0, 1, 0, 0]);
    design.addPosition("t11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("s11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b11", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a11", [0, 0, -22, 0, -1, 21]);
    design.addPosition("u10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t10", [22, -21, -22, 1, 0, 0]);
    design.addPosition("s10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("r10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b10", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a10", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s9", [22, -21, -22, 1, 0, 0]);
    design.addPosition("r9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("q9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b9", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a9", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r8", [22, -21, -22, 1, 0, 0]);
    design.addPosition("q8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("p8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b8", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a8", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q7", [22, -21, -22, 1, 0, 0]);
    design.addPosition("p7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("o7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b7", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a7", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p6", [22, -21, -22, 1, 0, 0]);
    design.addPosition("o6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("n6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b6", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a6", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o5", [22, -21, -22, 1, 0, 0]);
    design.addPosition("n5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("m5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b5", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a5", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n4", [22, -21, -22, 1, 0, 0]);
    design.addPosition("m4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("l4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b4", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a4", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m3", [22, -21, -22, 1, 0, 0]);
    design.addPosition("l3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("k3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b3", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a3", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [22, -21, -22, 1, 0, 0]);
    design.addPosition("k2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("j2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("i2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("h2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("g2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("f2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("e2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("d2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("c2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("b2", [22, -21, -22, 1, -1, 21]);
    design.addPosition("a2", [0, -21, -22, 0, -1, 21]);
    design.addPosition("u1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("t1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("s1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("r1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("q1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("p1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, -21, -22, 1, 0, 0]);
    design.addPosition("j1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("i1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("h1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("g1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("f1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("e1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("d1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("c1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("b1", [0, -21, -22, 1, -1, 0]);
    design.addPosition("a1", [0, -21, -22, 0, -1, 0]);

    design.addZone("board-zone", 1, [0, 21, 1, 42, 22, 2, 63, 43, 23, 3, 84, 64, 44, 24, 4, 105, 85, 65, 45, 25, 5, 126, 106, 86, 66, 46, 26, 6, 147, 127, 107, 87, 67, 47, 27, 7, 168, 148, 128, 108, 88, 68, 48, 28, 8, 189, 169, 149, 129, 109, 89, 69, 49, 29, 9, 210, 190, 170, 150, 130, 110, 90, 70, 50, 30, 10, 211, 191, 171, 151, 131, 111, 91, 71, 51, 31, 232, 212, 192, 172, 152, 132, 112, 92, 72, 52, 32, 233, 213, 193, 173, 153, 133, 113, 93, 73, 53, 254, 234, 214, 194, 174, 154, 134, 114, 94, 74, 54, 255, 235, 215, 195, 175, 155, 135, 115, 95, 75, 276, 256, 236, 216, 196, 176, 156, 136, 116, 96, 76, 277, 257, 237, 217, 197, 177, 157, 137, 117, 97, 298, 278, 258, 238, 218, 198, 178, 158, 138, 118, 98, 299, 279, 259, 239, 219, 199, 179, 159, 139, 119, 320, 300, 280, 260, 240, 220, 200, 180, 160, 140, 120, 321, 301, 281, 261, 241, 221, 201, 181, 161, 141, 342, 322, 302, 282, 262, 242, 222, 202, 182, 162, 142, 343, 323, 303, 283, 263, 243, 223, 203, 183, 163, 364, 344, 324, 304, 284, 264, 244, 224, 204, 184, 164, 365, 345, 325, 305, 285, 265, 245, 225, 205, 185, 386, 366, 346, 326, 306, 286, 266, 246, 226, 206, 186, 387, 367, 347, 327, 307, 287, 267, 247, 227, 207, 408, 388, 368, 348, 328, 308, 288, 268, 248, 228, 208, 409, 389, 369, 349, 329, 309, 289, 269, 249, 229, 430, 410, 390, 370, 350, 330, 310, 290, 270, 250, 230, 431, 411, 391, 371, 351, 331, 311, 291, 271, 251, 432, 412, 392, 372, 352, 332, 312, 292, 272, 433, 413, 393, 373, 353, 333, 313, 293, 434, 414, 394, 374, 354, 334, 314, 435, 415, 395, 375, 355, 335, 436, 416, 396, 376, 356, 437, 417, 397, 377, 438, 418, 398, 439, 419, 440]);
    design.addZone("board-zone", 2, [0, 21, 1, 42, 22, 2, 63, 43, 23, 3, 84, 64, 44, 24, 4, 105, 85, 65, 45, 25, 5, 126, 106, 86, 66, 46, 26, 6, 147, 127, 107, 87, 67, 47, 27, 7, 168, 148, 128, 108, 88, 68, 48, 28, 8, 189, 169, 149, 129, 109, 89, 69, 49, 29, 9, 210, 190, 170, 150, 130, 110, 90, 70, 50, 30, 10, 211, 191, 171, 151, 131, 111, 91, 71, 51, 31, 232, 212, 192, 172, 152, 132, 112, 92, 72, 52, 32, 233, 213, 193, 173, 153, 133, 113, 93, 73, 53, 254, 234, 214, 194, 174, 154, 134, 114, 94, 74, 54, 255, 235, 215, 195, 175, 155, 135, 115, 95, 75, 276, 256, 236, 216, 196, 176, 156, 136, 116, 96, 76, 277, 257, 237, 217, 197, 177, 157, 137, 117, 97, 298, 278, 258, 238, 218, 198, 178, 158, 138, 118, 98, 299, 279, 259, 239, 219, 199, 179, 159, 139, 119, 320, 300, 280, 260, 240, 220, 200, 180, 160, 140, 120, 321, 301, 281, 261, 241, 221, 201, 181, 161, 141, 342, 322, 302, 282, 262, 242, 222, 202, 182, 162, 142, 343, 323, 303, 283, 263, 243, 223, 203, 183, 163, 364, 344, 324, 304, 284, 264, 244, 224, 204, 184, 164, 365, 345, 325, 305, 285, 265, 245, 225, 205, 185, 386, 366, 346, 326, 306, 286, 266, 246, 226, 206, 186, 387, 367, 347, 327, 307, 287, 267, 247, 227, 207, 408, 388, 368, 348, 328, 308, 288, 268, 248, 228, 208, 409, 389, 369, 349, 329, 309, 289, 269, 249, 229, 430, 410, 390, 370, 350, 330, 310, 290, 270, 250, 230, 431, 411, 391, 371, 351, 331, 311, 291, 271, 251, 432, 412, 392, 372, 352, 332, 312, 292, 272, 433, 413, 393, 373, 353, 333, 313, 293, 434, 414, 394, 374, 354, 334, 314, 435, 415, 395, 375, 355, 335, 436, 416, 396, 376, 356, 437, 417, 397, 377, 438, 418, 398, 439, 419, 440]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.IF,	14);
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	7);
    design.addCommand(4, ZRF.LITERAL,	2);	// Stack2
    design.addCommand(4, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.IF,	6);
    design.addCommand(5, ZRF.LITERAL,	2);	// Stack2
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	7);
    design.addCommand(6, ZRF.LITERAL,	3);	// Stack3
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.IF,	12);
    design.addCommand(7, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(7, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(7, ZRF.IF,	9);
    design.addCommand(7, ZRF.LITERAL,	2);	// Stack2
    design.addCommand(7, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(7, ZRF.IF,	6);
    design.addCommand(7, ZRF.LITERAL,	3);	// Stack3
    design.addCommand(7, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(7, ZRF.IF,	3);
    design.addCommand(7, ZRF.LITERAL,	0);	// false
    design.addCommand(7, ZRF.JUMP,	2);
    design.addCommand(7, ZRF.LITERAL,	1);	// true
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	7);
    design.addCommand(8, ZRF.LITERAL,	4);	// Stack4
    design.addCommand(8, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	3);
    design.addCommand(8, ZRF.LITERAL,	1);	// true
    design.addCommand(8, ZRF.JUMP,	2);
    design.addCommand(8, ZRF.LITERAL,	0);	// false
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end

    design.addCommand(9, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(9, ZRF.FUNCTION,	20);	// verify
    design.addCommand(9, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(9, ZRF.IF,	15);
    design.addCommand(9, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(9, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(9, ZRF.IF,	12);
    design.addCommand(9, ZRF.LITERAL,	2);	// Stack2
    design.addCommand(9, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(9, ZRF.IF,	9);
    design.addCommand(9, ZRF.LITERAL,	3);	// Stack3
    design.addCommand(9, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(9, ZRF.IF,	6);
    design.addCommand(9, ZRF.LITERAL,	4);	// Stack4
    design.addCommand(9, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(9, ZRF.IF,	3);
    design.addCommand(9, ZRF.LITERAL,	0);	// false
    design.addCommand(9, ZRF.JUMP,	2);
    design.addCommand(9, ZRF.LITERAL,	1);	// true
    design.addCommand(9, ZRF.FUNCTION,	20);	// verify
    design.addCommand(9, ZRF.FUNCTION,	25);	// to
    design.addCommand(9, ZRF.FUNCTION,	28);	// end

    design.addCommand(10, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.IF,	7);
    design.addCommand(10, ZRF.LITERAL,	5);	// Stack5
    design.addCommand(10, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.IF,	3);
    design.addCommand(10, ZRF.LITERAL,	1);	// true
    design.addCommand(10, ZRF.JUMP,	2);
    design.addCommand(10, ZRF.LITERAL,	0);	// false
    design.addCommand(10, ZRF.FUNCTION,	20);	// verify
    design.addCommand(10, ZRF.FUNCTION,	25);	// to
    design.addCommand(10, ZRF.FUNCTION,	28);	// end

    design.addCommand(11, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(11, ZRF.FUNCTION,	20);	// verify
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.IF,	18);
    design.addCommand(11, ZRF.LITERAL,	1);	// Stack1
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.IF,	15);
    design.addCommand(11, ZRF.LITERAL,	2);	// Stack2
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.IF,	12);
    design.addCommand(11, ZRF.LITERAL,	3);	// Stack3
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.IF,	9);
    design.addCommand(11, ZRF.LITERAL,	4);	// Stack4
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.IF,	6);
    design.addCommand(11, ZRF.LITERAL,	5);	// Stack5
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.FUNCTION,	20);	// verify
    design.addCommand(11, ZRF.FUNCTION,	25);	// to
    design.addCommand(11, ZRF.FUNCTION,	28);	// end

    design.addCommand(12, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	7);
    design.addCommand(12, ZRF.LITERAL,	6);	// Stack6
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	20);	// verify
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end


    design.addPiece("Token", 0);

    design.addPiece("Stack1", 1);
    design.addDrop(1, 0, [], 0);
    design.addDrop(1, 0, [], 1);
    design.addDrop(1, 1, [], 2);
    design.addDrop(1, 2, [], 3);

    design.addPiece("Stack2", 2);
    design.addDrop(2, 3, [], 0);
    design.addDrop(2, 4, [], 3);

    design.addPiece("Stack3", 3);
    design.addDrop(3, 5, [], 0);
    design.addDrop(3, 6, [], 3);

    design.addPiece("Stack4", 4);
    design.addDrop(4, 7, [], 0);
    design.addDrop(4, 8, [], 3);

    design.addPiece("Stack5", 5);
    design.addDrop(5, 9, [], 0);
    design.addDrop(5, 10, [], 3);

    design.addPiece("Stack6", 6);
    design.addDrop(6, 11, [], 0);
    design.addDrop(6, 12, [], 3);

    design.addPiece("Stack1-opp", 7);
    design.addDrop(7, 0, [], 4);

//    design.reserve("Red", "Stack1", 100);
//    design.reserve("Red", "Stack2", 100);
//    design.reserve("Red", "Stack3", 100);
//    design.reserve("Red", "Stack4", 100);
//    design.reserve("Red", "Stack5", 100);
//    design.reserve("Red", "Stack6", 100);
    design.reserve("Red", "Stack1-opp", 1);
//    design.reserve("Purple", "Stack1", 100);
//    design.reserve("Purple", "Stack2", 100);
//    design.reserve("Purple", "Stack3", 100);
//    design.reserve("Purple", "Stack4", 100);
//    design.reserve("Purple", "Stack5", 100);
//    design.reserve("Purple", "Stack6", 100);
    design.setup("Neutral", "Stack2", 220);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("RedToken", "Red Token");
    view.defPiece("PurpleToken", "Purple Token");
    view.defPiece("NeutralToken", "Neutral Token");
    view.defPiece("RedStack1", "Red Stack1");
    view.defPiece("PurpleStack1", "Purple Stack1");
    view.defPiece("NeutralStack1", "Neutral Stack1");
    view.defPiece("RedStack2", "Red Stack2");
    view.defPiece("PurpleStack2", "Purple Stack2");
    view.defPiece("NeutralStack2", "Neutral Stack2");
    view.defPiece("RedStack3", "Red Stack3");
    view.defPiece("PurpleStack3", "Purple Stack3");
    view.defPiece("NeutralStack3", "Neutral Stack3");
    view.defPiece("RedStack4", "Red Stack4");
    view.defPiece("PurpleStack4", "Purple Stack4");
    view.defPiece("NeutralStack4", "Neutral Stack4");
    view.defPiece("RedStack5", "Red Stack5");
    view.defPiece("PurpleStack5", "Purple Stack5");
    view.defPiece("NeutralStack5", "Neutral Stack5");
    view.defPiece("RedStack6", "Red Stack6");
    view.defPiece("PurpleStack6", "Purple Stack6");
    view.defPiece("NeutralStack6", "Neutral Stack6");
    view.defPiece("RedStack1-opp", "Red Stack1-opp");
    view.defPiece("PurpleStack1-opp", "Purple Stack1-opp");
    view.defPiece("NeutralStack1-opp", "Neutral Stack1-opp");
 
    view.defPosition("u21", 207, 6, 18, 20);
    view.defPosition("t21", 225, 16, 18, 20);
    view.defPosition("s21", 243, 26, 18, 20);
    view.defPosition("r21", 261, 36, 18, 20);
    view.defPosition("q21", 279, 46, 18, 20);
    view.defPosition("p21", 297, 56, 18, 20);
    view.defPosition("o21", 315, 66, 18, 20);
    view.defPosition("n21", 333, 76, 18, 20);
    view.defPosition("m21", 351, 86, 18, 20);
    view.defPosition("l21", 369, 96, 18, 20);
    view.defPosition("k21", 387, 106, 18, 20);
    view.defPosition("j21", 405, 116, 18, 20);
    view.defPosition("i21", 423, 126, 18, 20);
    view.defPosition("h21", 441, 136, 18, 20);
    view.defPosition("g21", 459, 146, 18, 20);
    view.defPosition("f21", 477, 156, 18, 20);
    view.defPosition("e21", 495, 166, 18, 20);
    view.defPosition("d21", 513, 176, 18, 20);
    view.defPosition("c21", 531, 186, 18, 20);
    view.defPosition("b21", 549, 196, 18, 20);
    view.defPosition("a21", 567, 206, 18, 20);
    view.defPosition("u20", 189, 16, 18, 20);
    view.defPosition("t20", 207, 26, 18, 20);
    view.defPosition("s20", 225, 36, 18, 20);
    view.defPosition("r20", 243, 46, 18, 20);
    view.defPosition("q20", 261, 56, 18, 20);
    view.defPosition("p20", 279, 66, 18, 20);
    view.defPosition("o20", 297, 76, 18, 20);
    view.defPosition("n20", 315, 86, 18, 20);
    view.defPosition("m20", 333, 96, 18, 20);
    view.defPosition("l20", 351, 106, 18, 20);
    view.defPosition("k20", 369, 116, 18, 20);
    view.defPosition("j20", 387, 126, 18, 20);
    view.defPosition("i20", 405, 136, 18, 20);
    view.defPosition("h20", 423, 146, 18, 20);
    view.defPosition("g20", 441, 156, 18, 20);
    view.defPosition("f20", 459, 166, 18, 20);
    view.defPosition("e20", 477, 176, 18, 20);
    view.defPosition("d20", 495, 186, 18, 20);
    view.defPosition("c20", 513, 196, 18, 20);
    view.defPosition("b20", 531, 206, 18, 20);
    view.defPosition("a20", 549, 216, 18, 20);
    view.defPosition("u19", 171, 26, 18, 20);
    view.defPosition("t19", 189, 36, 18, 20);
    view.defPosition("s19", 207, 46, 18, 20);
    view.defPosition("r19", 225, 56, 18, 20);
    view.defPosition("q19", 243, 66, 18, 20);
    view.defPosition("p19", 261, 76, 18, 20);
    view.defPosition("o19", 279, 86, 18, 20);
    view.defPosition("n19", 297, 96, 18, 20);
    view.defPosition("m19", 315, 106, 18, 20);
    view.defPosition("l19", 333, 116, 18, 20);
    view.defPosition("k19", 351, 126, 18, 20);
    view.defPosition("j19", 369, 136, 18, 20);
    view.defPosition("i19", 387, 146, 18, 20);
    view.defPosition("h19", 405, 156, 18, 20);
    view.defPosition("g19", 423, 166, 18, 20);
    view.defPosition("f19", 441, 176, 18, 20);
    view.defPosition("e19", 459, 186, 18, 20);
    view.defPosition("d19", 477, 196, 18, 20);
    view.defPosition("c19", 495, 206, 18, 20);
    view.defPosition("b19", 513, 216, 18, 20);
    view.defPosition("a19", 531, 226, 18, 20);
    view.defPosition("u18", 153, 36, 18, 20);
    view.defPosition("t18", 171, 46, 18, 20);
    view.defPosition("s18", 189, 56, 18, 20);
    view.defPosition("r18", 207, 66, 18, 20);
    view.defPosition("q18", 225, 76, 18, 20);
    view.defPosition("p18", 243, 86, 18, 20);
    view.defPosition("o18", 261, 96, 18, 20);
    view.defPosition("n18", 279, 106, 18, 20);
    view.defPosition("m18", 297, 116, 18, 20);
    view.defPosition("l18", 315, 126, 18, 20);
    view.defPosition("k18", 333, 136, 18, 20);
    view.defPosition("j18", 351, 146, 18, 20);
    view.defPosition("i18", 369, 156, 18, 20);
    view.defPosition("h18", 387, 166, 18, 20);
    view.defPosition("g18", 405, 176, 18, 20);
    view.defPosition("f18", 423, 186, 18, 20);
    view.defPosition("e18", 441, 196, 18, 20);
    view.defPosition("d18", 459, 206, 18, 20);
    view.defPosition("c18", 477, 216, 18, 20);
    view.defPosition("b18", 495, 226, 18, 20);
    view.defPosition("a18", 513, 236, 18, 20);
    view.defPosition("u17", 135, 46, 18, 20);
    view.defPosition("t17", 153, 56, 18, 20);
    view.defPosition("s17", 171, 66, 18, 20);
    view.defPosition("r17", 189, 76, 18, 20);
    view.defPosition("q17", 207, 86, 18, 20);
    view.defPosition("p17", 225, 96, 18, 20);
    view.defPosition("o17", 243, 106, 18, 20);
    view.defPosition("n17", 261, 116, 18, 20);
    view.defPosition("m17", 279, 126, 18, 20);
    view.defPosition("l17", 297, 136, 18, 20);
    view.defPosition("k17", 315, 146, 18, 20);
    view.defPosition("j17", 333, 156, 18, 20);
    view.defPosition("i17", 351, 166, 18, 20);
    view.defPosition("h17", 369, 176, 18, 20);
    view.defPosition("g17", 387, 186, 18, 20);
    view.defPosition("f17", 405, 196, 18, 20);
    view.defPosition("e17", 423, 206, 18, 20);
    view.defPosition("d17", 441, 216, 18, 20);
    view.defPosition("c17", 459, 226, 18, 20);
    view.defPosition("b17", 477, 236, 18, 20);
    view.defPosition("a17", 495, 246, 18, 20);
    view.defPosition("u16", 117, 56, 18, 20);
    view.defPosition("t16", 135, 66, 18, 20);
    view.defPosition("s16", 153, 76, 18, 20);
    view.defPosition("r16", 171, 86, 18, 20);
    view.defPosition("q16", 189, 96, 18, 20);
    view.defPosition("p16", 207, 106, 18, 20);
    view.defPosition("o16", 225, 116, 18, 20);
    view.defPosition("n16", 243, 126, 18, 20);
    view.defPosition("m16", 261, 136, 18, 20);
    view.defPosition("l16", 279, 146, 18, 20);
    view.defPosition("k16", 297, 156, 18, 20);
    view.defPosition("j16", 315, 166, 18, 20);
    view.defPosition("i16", 333, 176, 18, 20);
    view.defPosition("h16", 351, 186, 18, 20);
    view.defPosition("g16", 369, 196, 18, 20);
    view.defPosition("f16", 387, 206, 18, 20);
    view.defPosition("e16", 405, 216, 18, 20);
    view.defPosition("d16", 423, 226, 18, 20);
    view.defPosition("c16", 441, 236, 18, 20);
    view.defPosition("b16", 459, 246, 18, 20);
    view.defPosition("a16", 477, 256, 18, 20);
    view.defPosition("u15", 99, 66, 18, 20);
    view.defPosition("t15", 117, 76, 18, 20);
    view.defPosition("s15", 135, 86, 18, 20);
    view.defPosition("r15", 153, 96, 18, 20);
    view.defPosition("q15", 171, 106, 18, 20);
    view.defPosition("p15", 189, 116, 18, 20);
    view.defPosition("o15", 207, 126, 18, 20);
    view.defPosition("n15", 225, 136, 18, 20);
    view.defPosition("m15", 243, 146, 18, 20);
    view.defPosition("l15", 261, 156, 18, 20);
    view.defPosition("k15", 279, 166, 18, 20);
    view.defPosition("j15", 297, 176, 18, 20);
    view.defPosition("i15", 315, 186, 18, 20);
    view.defPosition("h15", 333, 196, 18, 20);
    view.defPosition("g15", 351, 206, 18, 20);
    view.defPosition("f15", 369, 216, 18, 20);
    view.defPosition("e15", 387, 226, 18, 20);
    view.defPosition("d15", 405, 236, 18, 20);
    view.defPosition("c15", 423, 246, 18, 20);
    view.defPosition("b15", 441, 256, 18, 20);
    view.defPosition("a15", 459, 266, 18, 20);
    view.defPosition("u14", 81, 76, 18, 20);
    view.defPosition("t14", 99, 86, 18, 20);
    view.defPosition("s14", 117, 96, 18, 20);
    view.defPosition("r14", 135, 106, 18, 20);
    view.defPosition("q14", 153, 116, 18, 20);
    view.defPosition("p14", 171, 126, 18, 20);
    view.defPosition("o14", 189, 136, 18, 20);
    view.defPosition("n14", 207, 146, 18, 20);
    view.defPosition("m14", 225, 156, 18, 20);
    view.defPosition("l14", 243, 166, 18, 20);
    view.defPosition("k14", 261, 176, 18, 20);
    view.defPosition("j14", 279, 186, 18, 20);
    view.defPosition("i14", 297, 196, 18, 20);
    view.defPosition("h14", 315, 206, 18, 20);
    view.defPosition("g14", 333, 216, 18, 20);
    view.defPosition("f14", 351, 226, 18, 20);
    view.defPosition("e14", 369, 236, 18, 20);
    view.defPosition("d14", 387, 246, 18, 20);
    view.defPosition("c14", 405, 256, 18, 20);
    view.defPosition("b14", 423, 266, 18, 20);
    view.defPosition("a14", 441, 276, 18, 20);
    view.defPosition("u13", 63, 86, 18, 20);
    view.defPosition("t13", 81, 96, 18, 20);
    view.defPosition("s13", 99, 106, 18, 20);
    view.defPosition("r13", 117, 116, 18, 20);
    view.defPosition("q13", 135, 126, 18, 20);
    view.defPosition("p13", 153, 136, 18, 20);
    view.defPosition("o13", 171, 146, 18, 20);
    view.defPosition("n13", 189, 156, 18, 20);
    view.defPosition("m13", 207, 166, 18, 20);
    view.defPosition("l13", 225, 176, 18, 20);
    view.defPosition("k13", 243, 186, 18, 20);
    view.defPosition("j13", 261, 196, 18, 20);
    view.defPosition("i13", 279, 206, 18, 20);
    view.defPosition("h13", 297, 216, 18, 20);
    view.defPosition("g13", 315, 226, 18, 20);
    view.defPosition("f13", 333, 236, 18, 20);
    view.defPosition("e13", 351, 246, 18, 20);
    view.defPosition("d13", 369, 256, 18, 20);
    view.defPosition("c13", 387, 266, 18, 20);
    view.defPosition("b13", 405, 276, 18, 20);
    view.defPosition("a13", 423, 286, 18, 20);
    view.defPosition("u12", 45, 96, 18, 20);
    view.defPosition("t12", 63, 106, 18, 20);
    view.defPosition("s12", 81, 116, 18, 20);
    view.defPosition("r12", 99, 126, 18, 20);
    view.defPosition("q12", 117, 136, 18, 20);
    view.defPosition("p12", 135, 146, 18, 20);
    view.defPosition("o12", 153, 156, 18, 20);
    view.defPosition("n12", 171, 166, 18, 20);
    view.defPosition("m12", 189, 176, 18, 20);
    view.defPosition("l12", 207, 186, 18, 20);
    view.defPosition("k12", 225, 196, 18, 20);
    view.defPosition("j12", 243, 206, 18, 20);
    view.defPosition("i12", 261, 216, 18, 20);
    view.defPosition("h12", 279, 226, 18, 20);
    view.defPosition("g12", 297, 236, 18, 20);
    view.defPosition("f12", 315, 246, 18, 20);
    view.defPosition("e12", 333, 256, 18, 20);
    view.defPosition("d12", 351, 266, 18, 20);
    view.defPosition("c12", 369, 276, 18, 20);
    view.defPosition("b12", 387, 286, 18, 20);
    view.defPosition("a12", 405, 296, 18, 20);
    view.defPosition("u11", 27, 106, 18, 20);
    view.defPosition("t11", 45, 116, 18, 20);
    view.defPosition("s11", 63, 126, 18, 20);
    view.defPosition("r11", 81, 136, 18, 20);
    view.defPosition("q11", 99, 146, 18, 20);
    view.defPosition("p11", 117, 156, 18, 20);
    view.defPosition("o11", 135, 166, 18, 20);
    view.defPosition("n11", 153, 176, 18, 20);
    view.defPosition("m11", 171, 186, 18, 20);
    view.defPosition("l11", 189, 196, 18, 20);
    view.defPosition("k11", 207, 206, 18, 20);
    view.defPosition("j11", 225, 216, 18, 20);
    view.defPosition("i11", 243, 226, 18, 20);
    view.defPosition("h11", 261, 236, 18, 20);
    view.defPosition("g11", 279, 246, 18, 20);
    view.defPosition("f11", 297, 256, 18, 20);
    view.defPosition("e11", 315, 266, 18, 20);
    view.defPosition("d11", 333, 276, 18, 20);
    view.defPosition("c11", 351, 286, 18, 20);
    view.defPosition("b11", 369, 296, 18, 20);
    view.defPosition("a11", 387, 306, 18, 20);
    view.defPosition("u10", 9, 116, 18, 20);
    view.defPosition("t10", 27, 126, 18, 20);
    view.defPosition("s10", 45, 136, 18, 20);
    view.defPosition("r10", 63, 146, 18, 20);
    view.defPosition("q10", 81, 156, 18, 20);
    view.defPosition("p10", 99, 166, 18, 20);
    view.defPosition("o10", 117, 176, 18, 20);
    view.defPosition("n10", 135, 186, 18, 20);
    view.defPosition("m10", 153, 196, 18, 20);
    view.defPosition("l10", 171, 206, 18, 20);
    view.defPosition("k10", 189, 216, 18, 20);
    view.defPosition("j10", 207, 226, 18, 20);
    view.defPosition("i10", 225, 236, 18, 20);
    view.defPosition("h10", 243, 246, 18, 20);
    view.defPosition("g10", 261, 256, 18, 20);
    view.defPosition("f10", 279, 266, 18, 20);
    view.defPosition("e10", 297, 276, 18, 20);
    view.defPosition("d10", 315, 286, 18, 20);
    view.defPosition("c10", 333, 296, 18, 20);
    view.defPosition("b10", 351, 306, 18, 20);
    view.defPosition("a10", 369, 316, 18, 20);
    view.defPosition("u9", -9, 126, 18, 20);
    view.defPosition("t9", 9, 136, 18, 20);
    view.defPosition("s9", 27, 146, 18, 20);
    view.defPosition("r9", 45, 156, 18, 20);
    view.defPosition("q9", 63, 166, 18, 20);
    view.defPosition("p9", 81, 176, 18, 20);
    view.defPosition("o9", 99, 186, 18, 20);
    view.defPosition("n9", 117, 196, 18, 20);
    view.defPosition("m9", 135, 206, 18, 20);
    view.defPosition("l9", 153, 216, 18, 20);
    view.defPosition("k9", 171, 226, 18, 20);
    view.defPosition("j9", 189, 236, 18, 20);
    view.defPosition("i9", 207, 246, 18, 20);
    view.defPosition("h9", 225, 256, 18, 20);
    view.defPosition("g9", 243, 266, 18, 20);
    view.defPosition("f9", 261, 276, 18, 20);
    view.defPosition("e9", 279, 286, 18, 20);
    view.defPosition("d9", 297, 296, 18, 20);
    view.defPosition("c9", 315, 306, 18, 20);
    view.defPosition("b9", 333, 316, 18, 20);
    view.defPosition("a9", 351, 326, 18, 20);
    view.defPosition("u8", -27, 136, 18, 20);
    view.defPosition("t8", -9, 146, 18, 20);
    view.defPosition("s8", 9, 156, 18, 20);
    view.defPosition("r8", 27, 166, 18, 20);
    view.defPosition("q8", 45, 176, 18, 20);
    view.defPosition("p8", 63, 186, 18, 20);
    view.defPosition("o8", 81, 196, 18, 20);
    view.defPosition("n8", 99, 206, 18, 20);
    view.defPosition("m8", 117, 216, 18, 20);
    view.defPosition("l8", 135, 226, 18, 20);
    view.defPosition("k8", 153, 236, 18, 20);
    view.defPosition("j8", 171, 246, 18, 20);
    view.defPosition("i8", 189, 256, 18, 20);
    view.defPosition("h8", 207, 266, 18, 20);
    view.defPosition("g8", 225, 276, 18, 20);
    view.defPosition("f8", 243, 286, 18, 20);
    view.defPosition("e8", 261, 296, 18, 20);
    view.defPosition("d8", 279, 306, 18, 20);
    view.defPosition("c8", 297, 316, 18, 20);
    view.defPosition("b8", 315, 326, 18, 20);
    view.defPosition("a8", 333, 336, 18, 20);
    view.defPosition("u7", -45, 146, 18, 20);
    view.defPosition("t7", -27, 156, 18, 20);
    view.defPosition("s7", -9, 166, 18, 20);
    view.defPosition("r7", 9, 176, 18, 20);
    view.defPosition("q7", 27, 186, 18, 20);
    view.defPosition("p7", 45, 196, 18, 20);
    view.defPosition("o7", 63, 206, 18, 20);
    view.defPosition("n7", 81, 216, 18, 20);
    view.defPosition("m7", 99, 226, 18, 20);
    view.defPosition("l7", 117, 236, 18, 20);
    view.defPosition("k7", 135, 246, 18, 20);
    view.defPosition("j7", 153, 256, 18, 20);
    view.defPosition("i7", 171, 266, 18, 20);
    view.defPosition("h7", 189, 276, 18, 20);
    view.defPosition("g7", 207, 286, 18, 20);
    view.defPosition("f7", 225, 296, 18, 20);
    view.defPosition("e7", 243, 306, 18, 20);
    view.defPosition("d7", 261, 316, 18, 20);
    view.defPosition("c7", 279, 326, 18, 20);
    view.defPosition("b7", 297, 336, 18, 20);
    view.defPosition("a7", 315, 346, 18, 20);
    view.defPosition("u6", -63, 156, 18, 20);
    view.defPosition("t6", -45, 166, 18, 20);
    view.defPosition("s6", -27, 176, 18, 20);
    view.defPosition("r6", -9, 186, 18, 20);
    view.defPosition("q6", 9, 196, 18, 20);
    view.defPosition("p6", 27, 206, 18, 20);
    view.defPosition("o6", 45, 216, 18, 20);
    view.defPosition("n6", 63, 226, 18, 20);
    view.defPosition("m6", 81, 236, 18, 20);
    view.defPosition("l6", 99, 246, 18, 20);
    view.defPosition("k6", 117, 256, 18, 20);
    view.defPosition("j6", 135, 266, 18, 20);
    view.defPosition("i6", 153, 276, 18, 20);
    view.defPosition("h6", 171, 286, 18, 20);
    view.defPosition("g6", 189, 296, 18, 20);
    view.defPosition("f6", 207, 306, 18, 20);
    view.defPosition("e6", 225, 316, 18, 20);
    view.defPosition("d6", 243, 326, 18, 20);
    view.defPosition("c6", 261, 336, 18, 20);
    view.defPosition("b6", 279, 346, 18, 20);
    view.defPosition("a6", 297, 356, 18, 20);
    view.defPosition("u5", -81, 166, 18, 20);
    view.defPosition("t5", -63, 176, 18, 20);
    view.defPosition("s5", -45, 186, 18, 20);
    view.defPosition("r5", -27, 196, 18, 20);
    view.defPosition("q5", -9, 206, 18, 20);
    view.defPosition("p5", 9, 216, 18, 20);
    view.defPosition("o5", 27, 226, 18, 20);
    view.defPosition("n5", 45, 236, 18, 20);
    view.defPosition("m5", 63, 246, 18, 20);
    view.defPosition("l5", 81, 256, 18, 20);
    view.defPosition("k5", 99, 266, 18, 20);
    view.defPosition("j5", 117, 276, 18, 20);
    view.defPosition("i5", 135, 286, 18, 20);
    view.defPosition("h5", 153, 296, 18, 20);
    view.defPosition("g5", 171, 306, 18, 20);
    view.defPosition("f5", 189, 316, 18, 20);
    view.defPosition("e5", 207, 326, 18, 20);
    view.defPosition("d5", 225, 336, 18, 20);
    view.defPosition("c5", 243, 346, 18, 20);
    view.defPosition("b5", 261, 356, 18, 20);
    view.defPosition("a5", 279, 366, 18, 20);
    view.defPosition("u4", -99, 176, 18, 20);
    view.defPosition("t4", -81, 186, 18, 20);
    view.defPosition("s4", -63, 196, 18, 20);
    view.defPosition("r4", -45, 206, 18, 20);
    view.defPosition("q4", -27, 216, 18, 20);
    view.defPosition("p4", -9, 226, 18, 20);
    view.defPosition("o4", 9, 236, 18, 20);
    view.defPosition("n4", 27, 246, 18, 20);
    view.defPosition("m4", 45, 256, 18, 20);
    view.defPosition("l4", 63, 266, 18, 20);
    view.defPosition("k4", 81, 276, 18, 20);
    view.defPosition("j4", 99, 286, 18, 20);
    view.defPosition("i4", 117, 296, 18, 20);
    view.defPosition("h4", 135, 306, 18, 20);
    view.defPosition("g4", 153, 316, 18, 20);
    view.defPosition("f4", 171, 326, 18, 20);
    view.defPosition("e4", 189, 336, 18, 20);
    view.defPosition("d4", 207, 346, 18, 20);
    view.defPosition("c4", 225, 356, 18, 20);
    view.defPosition("b4", 243, 366, 18, 20);
    view.defPosition("a4", 261, 376, 18, 20);
    view.defPosition("u3", -117, 186, 18, 20);
    view.defPosition("t3", -99, 196, 18, 20);
    view.defPosition("s3", -81, 206, 18, 20);
    view.defPosition("r3", -63, 216, 18, 20);
    view.defPosition("q3", -45, 226, 18, 20);
    view.defPosition("p3", -27, 236, 18, 20);
    view.defPosition("o3", -9, 246, 18, 20);
    view.defPosition("n3", 9, 256, 18, 20);
    view.defPosition("m3", 27, 266, 18, 20);
    view.defPosition("l3", 45, 276, 18, 20);
    view.defPosition("k3", 63, 286, 18, 20);
    view.defPosition("j3", 81, 296, 18, 20);
    view.defPosition("i3", 99, 306, 18, 20);
    view.defPosition("h3", 117, 316, 18, 20);
    view.defPosition("g3", 135, 326, 18, 20);
    view.defPosition("f3", 153, 336, 18, 20);
    view.defPosition("e3", 171, 346, 18, 20);
    view.defPosition("d3", 189, 356, 18, 20);
    view.defPosition("c3", 207, 366, 18, 20);
    view.defPosition("b3", 225, 376, 18, 20);
    view.defPosition("a3", 243, 386, 18, 20);
    view.defPosition("u2", -135, 196, 18, 20);
    view.defPosition("t2", -117, 206, 18, 20);
    view.defPosition("s2", -99, 216, 18, 20);
    view.defPosition("r2", -81, 226, 18, 20);
    view.defPosition("q2", -63, 236, 18, 20);
    view.defPosition("p2", -45, 246, 18, 20);
    view.defPosition("o2", -27, 256, 18, 20);
    view.defPosition("n2", -9, 266, 18, 20);
    view.defPosition("m2", 9, 276, 18, 20);
    view.defPosition("l2", 27, 286, 18, 20);
    view.defPosition("k2", 45, 296, 18, 20);
    view.defPosition("j2", 63, 306, 18, 20);
    view.defPosition("i2", 81, 316, 18, 20);
    view.defPosition("h2", 99, 326, 18, 20);
    view.defPosition("g2", 117, 336, 18, 20);
    view.defPosition("f2", 135, 346, 18, 20);
    view.defPosition("e2", 153, 356, 18, 20);
    view.defPosition("d2", 171, 366, 18, 20);
    view.defPosition("c2", 189, 376, 18, 20);
    view.defPosition("b2", 207, 386, 18, 20);
    view.defPosition("a2", 225, 396, 18, 20);
    view.defPosition("u1", -153, 206, 18, 20);
    view.defPosition("t1", -135, 216, 18, 20);
    view.defPosition("s1", -117, 226, 18, 20);
    view.defPosition("r1", -99, 236, 18, 20);
    view.defPosition("q1", -81, 246, 18, 20);
    view.defPosition("p1", -63, 256, 18, 20);
    view.defPosition("o1", -45, 266, 18, 20);
    view.defPosition("n1", -27, 276, 18, 20);
    view.defPosition("m1", -9, 286, 18, 20);
    view.defPosition("l1", 9, 296, 18, 20);
    view.defPosition("k1", 27, 306, 18, 20);
    view.defPosition("j1", 45, 316, 18, 20);
    view.defPosition("i1", 63, 326, 18, 20);
    view.defPosition("h1", 81, 336, 18, 20);
    view.defPosition("g1", 99, 346, 18, 20);
    view.defPosition("f1", 117, 356, 18, 20);
    view.defPosition("e1", 135, 366, 18, 20);
    view.defPosition("d1", 153, 376, 18, 20);
    view.defPosition("c1", 171, 386, 18, 20);
    view.defPosition("b1", 189, 396, 18, 20);
    view.defPosition("a1", 207, 406, 18, 20);
}
