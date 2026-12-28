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
    design.checkVersion("qascade-turncontinuation", "true");
    design.checkVersion("qascade-invariant", "true");
    design.checkVersion("qascade-extension", "true");
    design.checkVersion("qascade-cascading-score", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("bsw");
    design.addDirection("bw");
    design.addDirection("se");
    design.addDirection("bnw");
    design.addDirection("bse");
    design.addDirection("bne");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("be");

    design.addPlayer("White", [2, 9, 0, 8, 11, 10, 7, 6, 3, 1, 5, 4]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    design.addTurn(1, [1]);	//	0	White free
    design.addTurn(2, [0]);	//	1	Black bound
    design.addTurn(2, [1]);	//	2	Black free
    design.addTurn(1, [0]);	//	3	White bound
    design.repeatMark();
    design.addTurn(2, [2]);	//	4	Black place
    design.addTurn(2, [3,4]);	//	5	Black opt-pass, opt-twist
    design.addTurn(1, [2]);	//	6	White place
    design.addTurn(1, [3,4]);	//	7	White opt-pass, opt-twist


    design.addPosition("s19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f19", [20, 0, 0, 19, 18, 0, 0, 1, 0, 37, 17, 0]);
    design.addPosition("e19", [20, 0, 0, 19, 18, 0, -1, 0, 0, 37, 17, 0]);
    design.addPosition("d19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a19", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h18", [20, 0, 0, 19, 18, -17, 0, 1, 0, 37, 17, 0]);
    design.addPosition("g18", [20, 0, 0, 19, 18, -17, -1, 1, 0, 37, 17, -18]);
    design.addPosition("f18", [20, 0, 0, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e18", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, 0]);
    design.addPosition("d18", [20, 0, -20, 19, 18, 0, -1, 0, 0, 37, 17, 0]);
    design.addPosition("c18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a18", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j17", [20, 0, 0, 19, 18, -17, 0, 1, 0, 37, 17, 0]);
    design.addPosition("i17", [20, 0, 0, 19, 18, -17, -1, 1, 0, 37, 17, -18]);
    design.addPosition("h17", [20, 0, 0, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g17", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f17", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e17", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d17", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, 0]);
    design.addPosition("c17", [20, 0, -20, 19, 18, 0, -1, 0, 0, 37, 17, 0]);
    design.addPosition("b17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a17", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l16", [20, 0, 0, 19, 18, -17, 0, 1, 0, 37, 17, 0]);
    design.addPosition("k16", [20, 0, 0, 19, 18, -17, -1, 1, 0, 37, 17, -18]);
    design.addPosition("j16", [20, 0, 0, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i16", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h16", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g16", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f16", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e16", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d16", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c16", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, 0]);
    design.addPosition("b16", [20, 0, -20, 19, 18, 0, -1, 0, 0, 37, 17, 0]);
    design.addPosition("a16", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n15", [20, 0, 0, 19, 18, -17, 0, 1, 0, 37, 0, 0]);
    design.addPosition("m15", [20, 0, 0, 19, 18, -17, -1, 1, 0, 37, 17, -18]);
    design.addPosition("l15", [20, 0, 0, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d15", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c15", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("b15", [20, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, 0]);
    design.addPosition("a15", [0, 0, -20, 19, 18, 0, -1, 0, 0, 37, 17, 0]);
    design.addPosition("s14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o14", [20, 0, 0, 19, 0, -17, 0, 1, 0, 37, 0, -18]);
    design.addPosition("n14", [20, 0, 0, 19, 18, -17, -1, 1, -19, 37, 0, -18]);
    design.addPosition("m14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c14", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("b14", [0, 0, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("a14", [0, 0, -20, 0, 18, 0, -1, 0, -19, 37, 17, 0]);
    design.addPosition("s13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o13", [20, -37, 0, 19, 18, -17, 0, 1, -19, 37, 0, -18]);
    design.addPosition("n13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c13", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("b13", [0, -37, -20, 19, 18, 0, -1, 0, -19, 37, 17, -18]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p12", [20, -37, 0, 19, 0, -17, 0, 1, 0, 37, 0, -18]);
    design.addPosition("o12", [20, -37, 0, 19, 18, -17, -1, 1, -19, 37, 0, -18]);
    design.addPosition("n12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d12", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c12", [0, -37, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("b12", [0, -37, -20, 0, 18, 0, -1, 0, -19, 37, 17, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p11", [20, -37, 0, 19, 18, -17, 0, 1, -19, 37, 0, -18]);
    design.addPosition("o11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d11", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c11", [0, -37, -20, 19, 18, 0, -1, 0, -19, 37, 17, -18]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q10", [20, -37, 0, 19, 0, -17, 0, 1, 0, 37, 0, -18]);
    design.addPosition("p10", [20, -37, 0, 19, 18, -17, -1, 1, -19, 37, 0, -18]);
    design.addPosition("o10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e10", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d10", [0, -37, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("c10", [0, -37, -20, 0, 18, 0, -1, 0, -19, 37, 17, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q9", [20, -37, 0, 19, 18, -17, 0, 1, -19, 37, 0, -18]);
    design.addPosition("p9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("o9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e9", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d9", [0, -37, -20, 19, 18, 0, -1, 0, -19, 37, 17, -18]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r8", [20, -37, 0, 19, 0, -17, 0, 1, 0, 37, 0, -18]);
    design.addPosition("q8", [20, -37, 0, 19, 18, -17, -1, 1, -19, 37, 0, -18]);
    design.addPosition("p8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("o8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f8", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e8", [0, -37, -20, 19, 18, 0, -1, 1, -19, 37, 17, -18]);
    design.addPosition("d8", [0, -37, -20, 0, 18, 0, -1, 0, -19, 37, 17, 0]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s7", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r7", [20, -37, 0, 19, 18, -17, 0, 1, -19, 37, 0, -18]);
    design.addPosition("q7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("p7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("o7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f7", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("e7", [0, -37, -20, 19, 18, 0, -1, 0, -19, 37, 17, -18]);
    design.addPosition("d7", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c7", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b7", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s6", [20, -37, 0, 19, 0, -17, 0, 1, 0, 0, 0, -18]);
    design.addPosition("r6", [20, -37, 0, 19, 18, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("q6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("p6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("o6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("g6", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("f6", [0, -37, -20, 19, 18, 0, -1, 1, -19, 0, 17, -18]);
    design.addPosition("e6", [0, -37, -20, 0, 18, 0, -1, 0, -19, 0, 17, 0]);
    design.addPosition("d6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s5", [20, -37, 0, 0, 0, -17, 0, 1, -19, 0, 0, -18]);
    design.addPosition("r5", [20, -37, -20, 19, 0, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("q5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("p5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("o5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("i5", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("h5", [0, -37, -20, 19, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("g5", [0, -37, -20, 0, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("f5", [0, -37, -20, 0, 0, 0, -1, 0, -19, 0, 17, -18]);
    design.addPosition("e5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r4", [20, -37, -20, 0, 0, -17, 0, 1, -19, 0, 0, -18]);
    design.addPosition("q4", [20, -37, -20, 19, 0, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("p4", [20, -37, -20, 19, 18, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("o4", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("n4", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m4", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l4", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("k4", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("j4", [0, -37, -20, 19, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("i4", [0, -37, -20, 0, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("h4", [0, -37, -20, 0, 0, -17, -1, 0, -19, 0, 17, -18]);
    design.addPosition("g4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q3", [20, -37, -20, 0, 0, -17, 0, 1, -19, 0, 0, -18]);
    design.addPosition("p3", [20, -37, -20, 19, 0, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("o3", [20, -37, -20, 19, 18, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("n3", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("m3", [20, -37, -20, 19, 18, -17, -1, 1, -19, 37, 17, -18]);
    design.addPosition("l3", [0, -37, -20, 19, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("k3", [0, -37, -20, 0, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("j3", [0, -37, -20, 0, 0, -17, -1, 0, -19, 0, 17, -18]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p2", [20, -37, -20, 0, 0, -17, 0, 1, -19, 0, 0, -18]);
    design.addPosition("o2", [20, -37, -20, 19, 0, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("n2", [0, -37, -20, 19, 18, -17, -1, 1, -19, 0, 0, -18]);
    design.addPosition("m2", [0, -37, -20, 0, 18, -17, -1, 1, -19, 0, 17, -18]);
    design.addPosition("l2", [0, -37, -20, 0, 0, -17, -1, 0, -19, 0, 17, -18]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("r1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("q1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("p1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o1", [0, -37, -20, 0, 0, -17, 0, 1, -19, 0, 0, -18]);
    design.addPosition("n1", [0, -37, -20, 0, 0, -17, -1, 0, -19, 0, 0, -18]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("hexhex-zone", 1, [100, 137, 83, 174, 120, 66, 211, 157, 103, 49, 248, 194, 140, 86, 32, 231, 177, 123, 69, 268, 214, 160, 106, 52, 251, 197, 143, 89, 288, 234, 180, 126, 72, 271, 217, 163, 109, 308, 254, 200, 146, 92, 291, 237, 183, 129, 328, 274, 220, 166, 112, 311, 257, 203, 149, 294, 240, 186, 277, 223, 260]);
    design.addZone("hexhex-zone", 2, [100, 137, 83, 174, 120, 66, 211, 157, 103, 49, 248, 194, 140, 86, 32, 231, 177, 123, 69, 268, 214, 160, 106, 52, 251, 197, 143, 89, 288, 234, 180, 126, 72, 271, 217, 163, 109, 308, 254, 200, 146, 92, 291, 237, 183, 129, 328, 274, 220, 166, 112, 311, 257, 203, 149, 294, 240, 186, 277, 223, 260]);
    design.addZone("visual-hexhex-zone", 1, [200, 219, 201, 238, 220, 202, 257, 239, 221, 203, 276, 258, 240, 222, 204, 277, 259, 241, 223, 296, 278, 260, 242, 224, 297, 279, 261, 243, 316, 298, 280, 262, 244, 317, 299, 281, 263, 336, 318, 300, 282, 264, 337, 319, 301, 283, 356, 338, 320, 302, 284, 357, 339, 321, 303, 358, 340, 322, 359, 341, 360]);
    design.addZone("visual-hexhex-zone", 2, [200, 219, 201, 238, 220, 202, 257, 239, 221, 203, 276, 258, 240, 222, 204, 277, 259, 241, 223, 296, 278, 260, 242, 224, 297, 279, 261, 243, 316, 298, 280, 262, 244, 317, 299, 281, 263, 336, 318, 300, 282, 264, 337, 319, 301, 283, 356, 338, 320, 302, 284, 357, 339, 321, 303, 358, 340, 322, 359, 341, 360]);
    design.addZone("vertices-zone", 1, [99, 81, 136, 118, 82, 64, 173, 155, 119, 101, 65, 47, 210, 192, 156, 138, 102, 84, 48, 30, 247, 229, 193, 175, 139, 121, 85, 67, 31, 13, 266, 230, 212, 176, 158, 122, 104, 68, 50, 14, 267, 249, 213, 195, 159, 141, 105, 87, 51, 33, 286, 250, 232, 196, 178, 142, 124, 88, 70, 34, 287, 269, 233, 215, 179, 161, 125, 107, 71, 53, 306, 270, 252, 216, 198, 162, 144, 108, 90, 54, 307, 289, 253, 235, 199, 181, 145, 127, 91, 73, 326, 290, 272, 236, 218, 182, 164, 128, 110, 74, 327, 309, 273, 255, 219, 201, 165, 147, 111, 93, 346, 310, 292, 256, 238, 202, 184, 148, 130, 94, 347, 329, 293, 275, 239, 221, 185, 167, 131, 113, 330, 312, 276, 258, 222, 204, 168, 150, 313, 295, 259, 241, 205, 187, 296, 278, 242, 224, 279, 261]);
    design.addZone("vertices-zone", 2, [99, 81, 136, 118, 82, 64, 173, 155, 119, 101, 65, 47, 210, 192, 156, 138, 102, 84, 48, 30, 247, 229, 193, 175, 139, 121, 85, 67, 31, 13, 266, 230, 212, 176, 158, 122, 104, 68, 50, 14, 267, 249, 213, 195, 159, 141, 105, 87, 51, 33, 286, 250, 232, 196, 178, 142, 124, 88, 70, 34, 287, 269, 233, 215, 179, 161, 125, 107, 71, 53, 306, 270, 252, 216, 198, 162, 144, 108, 90, 54, 307, 289, 253, 235, 199, 181, 145, 127, 91, 73, 326, 290, 272, 236, 218, 182, 164, 128, 110, 74, 327, 309, 273, 255, 219, 201, 165, 147, 111, 93, 346, 310, 292, 256, 238, 202, 184, 148, 130, 94, 347, 329, 293, 275, 239, 221, 185, 167, 131, 113, 330, 312, 276, 258, 222, 204, 168, 150, 313, 295, 259, 241, 205, 187, 296, 278, 242, 224, 279, 261]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// hexhex-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	33);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	21);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	9);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// hexhex-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	38);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	31);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	24);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	17);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.IN_ZONE,	0);	// hexhex-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.IN_ZONE,	2);	// vertices-zone
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	0);	// hexhex-zone
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.LITERAL,	0);	// Stone
    design.addCommand(4, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	6);
    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.JUMP,	3);
    design.addCommand(4, ZRF.PARAM,	2);	// $3
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.LITERAL,	0);	// Stone
    design.addCommand(4, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	6);
    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	3);	// $4
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.JUMP,	3);
    design.addCommand(4, ZRF.PARAM,	4);	// $5
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.LITERAL,	0);	// Stone
    design.addCommand(4, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	6);
    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	5);	// $6
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.JUMP,	3);
    design.addCommand(4, ZRF.PARAM,	6);	// $7
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.PARAM,	7);	// $8
    design.addCommand(4, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	26);	// capture
    design.addCommand(4, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [2, 0, 10, 1, 9, 5], 0);
    design.addDrop(0, 1, [2, 0, 10, 1, 9, 5], 1);
    design.addDrop(0, 2, [], 2);
    design.addMove(0, 3, [], 3);

    design.addPiece("AC", 1);
    design.addDrop(1, 4, [4, 5, 5, 2, 2, 9, 9, 4], 4);
    design.addDrop(1, 4, [11, 10, 10, 0, 0, 1, 1, 11], 4);

    design.addPiece("CW", 2);
    design.addDrop(2, 4, [4, 1, 1, 0, 0, 10, 10, 4], 4);
    design.addDrop(2, 4, [11, 9, 9, 2, 2, 5, 5, 11], 4);

//    design.reserve("White", "Stone", 200);
//    design.reserve("White", "AC", 200);
//    design.reserve("White", "CW", 200);
//    design.reserve("Black", "Stone", 200);
//    design.reserve("Black", "AC", 200);
//    design.reserve("Black", "CW", 200);

}

//Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteAC", "White AC");
    view.defPiece("BlackAC", "Black AC");
    view.defPiece("WhiteCW", "White CW");
    view.defPiece("BlackCW", "Black CW");
//    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("s19", 203, -210, 25, 23);
    view.defPosition("r19", 216, -187, 25, 23);
    view.defPosition("q19", 229, -164, 25, 23);
    view.defPosition("p19", 242, -141, 25, 23);
    view.defPosition("o19", 255, -118, 25, 23);
    view.defPosition("n19", 268, -95, 25, 23);
    view.defPosition("m19", 281, -72, 25, 23);
    view.defPosition("l19", 294, -49, 25, 23);
    view.defPosition("k19", 307, -26, 25, 23);
    view.defPosition("j19", 320, -3, 25, 23);
    view.defPosition("i19", 333, 20, 25, 23);
    view.defPosition("h19", 346, 43, 25, 23);
    view.defPosition("g19", 359, 66, 25, 23);
    view.defPosition("f19", 372, 89, 25, 23);
    view.defPosition("e19", 385, 112, 25, 23);
    view.defPosition("d19", 398, 135, 25, 23);
    view.defPosition("c19", 411, 158, 25, 23);
    view.defPosition("b19", 424, 181, 25, 23);
    view.defPosition("a19", 437, 204, 25, 23);
    view.defPosition("s18", 190, -187, 25, 23);
    view.defPosition("r18", 203, -164, 25, 23);
    view.defPosition("q18", 216, -141, 25, 23);
    view.defPosition("p18", 229, -118, 25, 23);
    view.defPosition("o18", 242, -95, 25, 23);
    view.defPosition("n18", 255, -72, 25, 23);
    view.defPosition("m18", 268, -49, 25, 23);
    view.defPosition("l18", 281, -26, 25, 23);
    view.defPosition("k18", 294, -3, 25, 23);
    view.defPosition("j18", 307, 20, 25, 23);
    view.defPosition("i18", 320, 43, 25, 23);
    view.defPosition("h18", 333, 66, 25, 23);
    view.defPosition("g18", 346, 89, 25, 23);
    view.defPosition("f18", 359, 112, 25, 23);
    view.defPosition("e18", 372, 135, 25, 23);
    view.defPosition("d18", 385, 158, 25, 23);
    view.defPosition("c18", 398, 181, 25, 23);
    view.defPosition("b18", 411, 204, 25, 23);
    view.defPosition("a18", 424, 227, 25, 23);
    view.defPosition("s17", 177, -164, 25, 23);
    view.defPosition("r17", 190, -141, 25, 23);
    view.defPosition("q17", 203, -118, 25, 23);
    view.defPosition("p17", 216, -95, 25, 23);
    view.defPosition("o17", 229, -72, 25, 23);
    view.defPosition("n17", 242, -49, 25, 23);
    view.defPosition("m17", 255, -26, 25, 23);
    view.defPosition("l17", 268, -3, 25, 23);
    view.defPosition("k17", 281, 20, 25, 23);
    view.defPosition("j17", 294, 43, 25, 23);
    view.defPosition("i17", 307, 66, 25, 23);
    view.defPosition("h17", 320, 89, 25, 23);
    view.defPosition("g17", 333, 112, 25, 23);
    view.defPosition("f17", 346, 135, 25, 23);
    view.defPosition("e17", 359, 158, 25, 23);
    view.defPosition("d17", 372, 181, 25, 23);
    view.defPosition("c17", 385, 204, 25, 23);
    view.defPosition("b17", 398, 227, 25, 23);
    view.defPosition("a17", 411, 250, 25, 23);
    view.defPosition("s16", 164, -141, 25, 23);
    view.defPosition("r16", 177, -118, 25, 23);
    view.defPosition("q16", 190, -95, 25, 23);
    view.defPosition("p16", 203, -72, 25, 23);
    view.defPosition("o16", 216, -49, 25, 23);
    view.defPosition("n16", 229, -26, 25, 23);
    view.defPosition("m16", 242, -3, 25, 23);
    view.defPosition("l16", 255, 20, 25, 23);
    view.defPosition("k16", 268, 43, 25, 23);
    view.defPosition("j16", 281, 66, 25, 23);
    view.defPosition("i16", 294, 89, 25, 23);
    view.defPosition("h16", 307, 112, 25, 23);
    view.defPosition("g16", 320, 135, 25, 23);
    view.defPosition("f16", 333, 158, 25, 23);
    view.defPosition("e16", 346, 181, 25, 23);
    view.defPosition("d16", 359, 204, 25, 23);
    view.defPosition("c16", 372, 227, 25, 23);
    view.defPosition("b16", 385, 250, 25, 23);
    view.defPosition("a16", 398, 273, 25, 23);
    view.defPosition("s15", 151, -118, 25, 23);
    view.defPosition("r15", 164, -95, 25, 23);
    view.defPosition("q15", 177, -72, 25, 23);
    view.defPosition("p15", 190, -49, 25, 23);
    view.defPosition("o15", 203, -26, 25, 23);
    view.defPosition("n15", 216, -3, 25, 23);
    view.defPosition("m15", 229, 20, 25, 23);
    view.defPosition("l15", 242, 43, 25, 23);
    view.defPosition("k15", 255, 66, 25, 23);
    view.defPosition("j15", 268, 89, 25, 23);
    view.defPosition("i15", 281, 112, 25, 23);
    view.defPosition("h15", 294, 135, 25, 23);
    view.defPosition("g15", 307, 158, 25, 23);
    view.defPosition("f15", 320, 181, 25, 23);
    view.defPosition("e15", 333, 204, 25, 23);
    view.defPosition("d15", 346, 227, 25, 23);
    view.defPosition("c15", 359, 250, 25, 23);
    view.defPosition("b15", 372, 273, 25, 23);
    view.defPosition("a15", 385, 296, 25, 23);
    view.defPosition("s14", 138, -95, 25, 23);
    view.defPosition("r14", 151, -72, 25, 23);
    view.defPosition("q14", 164, -49, 25, 23);
    view.defPosition("p14", 177, -26, 25, 23);
    view.defPosition("o14", 190, -3, 25, 23);
    view.defPosition("n14", 203, 20, 25, 23);
    view.defPosition("m14", 216, 43, 25, 23);
    view.defPosition("l14", 229, 66, 25, 23);
    view.defPosition("k14", 242, 89, 25, 23);
    view.defPosition("j14", 255, 112, 25, 23);
    view.defPosition("i14", 268, 135, 25, 23);
    view.defPosition("h14", 281, 158, 25, 23);
    view.defPosition("g14", 294, 181, 25, 23);
    view.defPosition("f14", 307, 204, 25, 23);
    view.defPosition("e14", 320, 227, 25, 23);
    view.defPosition("d14", 333, 250, 25, 23);
    view.defPosition("c14", 346, 273, 25, 23);
    view.defPosition("b14", 359, 296, 25, 23);
    view.defPosition("a14", 372, 319, 25, 23);
    view.defPosition("s13", 125, -72, 25, 23);
    view.defPosition("r13", 138, -49, 25, 23);
    view.defPosition("q13", 151, -26, 25, 23);
    view.defPosition("p13", 164, -3, 25, 23);
    view.defPosition("o13", 177, 20, 25, 23);
    view.defPosition("n13", 190, 43, 25, 23);
    view.defPosition("m13", 203, 66, 25, 23);
    view.defPosition("l13", 216, 89, 25, 23);
    view.defPosition("k13", 229, 112, 25, 23);
    view.defPosition("j13", 242, 135, 25, 23);
    view.defPosition("i13", 255, 158, 25, 23);
    view.defPosition("h13", 268, 181, 25, 23);
    view.defPosition("g13", 281, 204, 25, 23);
    view.defPosition("f13", 294, 227, 25, 23);
    view.defPosition("e13", 307, 250, 25, 23);
    view.defPosition("d13", 320, 273, 25, 23);
    view.defPosition("c13", 333, 296, 25, 23);
    view.defPosition("b13", 346, 319, 25, 23);
    view.defPosition("a13", 359, 342, 25, 23);
    view.defPosition("s12", 112, -49, 25, 23);
    view.defPosition("r12", 125, -26, 25, 23);
    view.defPosition("q12", 138, -3, 25, 23);
    view.defPosition("p12", 151, 20, 25, 23);
    view.defPosition("o12", 164, 43, 25, 23);
    view.defPosition("n12", 177, 66, 25, 23);
    view.defPosition("m12", 190, 89, 25, 23);
    view.defPosition("l12", 203, 112, 25, 23);
    view.defPosition("k12", 216, 135, 25, 23);
    view.defPosition("j12", 229, 158, 25, 23);
    view.defPosition("i12", 242, 181, 25, 23);
    view.defPosition("h12", 255, 204, 25, 23);
    view.defPosition("g12", 268, 227, 25, 23);
    view.defPosition("f12", 281, 250, 25, 23);
    view.defPosition("e12", 294, 273, 25, 23);
    view.defPosition("d12", 307, 296, 25, 23);
    view.defPosition("c12", 320, 319, 25, 23);
    view.defPosition("b12", 333, 342, 25, 23);
    view.defPosition("a12", 346, 365, 25, 23);
    view.defPosition("s11", 99, -26, 25, 23);
    view.defPosition("r11", 112, -3, 25, 23);
    view.defPosition("q11", 125, 20, 25, 23);
    view.defPosition("p11", 138, 43, 25, 23);
    view.defPosition("o11", 151, 66, 25, 23);
    view.defPosition("n11", 164, 89, 25, 23);
    view.defPosition("m11", 177, 112, 25, 23);
    view.defPosition("l11", 190, 135, 25, 23);
    view.defPosition("k11", 203, 158, 25, 23);
    view.defPosition("j11", 216, 181, 25, 23);
    view.defPosition("i11", 229, 204, 25, 23);
    view.defPosition("h11", 242, 227, 25, 23);
    view.defPosition("g11", 255, 250, 25, 23);
    view.defPosition("f11", 268, 273, 25, 23);
    view.defPosition("e11", 281, 296, 25, 23);
    view.defPosition("d11", 294, 319, 25, 23);
    view.defPosition("c11", 307, 342, 25, 23);
    view.defPosition("b11", 320, 365, 25, 23);
    view.defPosition("a11", 333, 388, 25, 23);
    view.defPosition("s10", 86, -3, 25, 23);
    view.defPosition("r10", 99, 20, 25, 23);
    view.defPosition("q10", 112, 43, 25, 23);
    view.defPosition("p10", 125, 66, 25, 23);
    view.defPosition("o10", 138, 89, 25, 23);
    view.defPosition("n10", 151, 112, 25, 23);
    view.defPosition("m10", 164, 135, 25, 23);
    view.defPosition("l10", 177, 158, 25, 23);
    view.defPosition("k10", 190, 181, 25, 23);
    view.defPosition("j10", 203, 204, 25, 23);
    view.defPosition("i10", 216, 227, 25, 23);
    view.defPosition("h10", 229, 250, 25, 23);
    view.defPosition("g10", 242, 273, 25, 23);
    view.defPosition("f10", 255, 296, 25, 23);
    view.defPosition("e10", 268, 319, 25, 23);
    view.defPosition("d10", 281, 342, 25, 23);
    view.defPosition("c10", 294, 365, 25, 23);
    view.defPosition("b10", 307, 388, 25, 23);
    view.defPosition("a10", 320, 411, 25, 23);
    view.defPosition("s9", 73, 20, 25, 23);
    view.defPosition("r9", 86, 43, 25, 23);
    view.defPosition("q9", 99, 66, 25, 23);
    view.defPosition("p9", 112, 89, 25, 23);
    view.defPosition("o9", 125, 112, 25, 23);
    view.defPosition("n9", 138, 135, 25, 23);
    view.defPosition("m9", 151, 158, 25, 23);
    view.defPosition("l9", 164, 181, 25, 23);
    view.defPosition("k9", 177, 204, 25, 23);
    view.defPosition("j9", 190, 227, 25, 23);
    view.defPosition("i9", 203, 250, 25, 23);
    view.defPosition("h9", 216, 273, 25, 23);
    view.defPosition("g9", 229, 296, 25, 23);
    view.defPosition("f9", 242, 319, 25, 23);
    view.defPosition("e9", 255, 342, 25, 23);
    view.defPosition("d9", 268, 365, 25, 23);
    view.defPosition("c9", 281, 388, 25, 23);
    view.defPosition("b9", 294, 411, 25, 23);
    view.defPosition("a9", 307, 434, 25, 23);
    view.defPosition("s8", 60, 43, 25, 23);
    view.defPosition("r8", 73, 66, 25, 23);
    view.defPosition("q8", 86, 89, 25, 23);
    view.defPosition("p8", 99, 112, 25, 23);
    view.defPosition("o8", 112, 135, 25, 23);
    view.defPosition("n8", 125, 158, 25, 23);
    view.defPosition("m8", 138, 181, 25, 23);
    view.defPosition("l8", 151, 204, 25, 23);
    view.defPosition("k8", 164, 227, 25, 23);
    view.defPosition("j8", 177, 250, 25, 23);
    view.defPosition("i8", 190, 273, 25, 23);
    view.defPosition("h8", 203, 296, 25, 23);
    view.defPosition("g8", 216, 319, 25, 23);
    view.defPosition("f8", 229, 342, 25, 23);
    view.defPosition("e8", 242, 365, 25, 23);
    view.defPosition("d8", 255, 388, 25, 23);
    view.defPosition("c8", 268, 411, 25, 23);
    view.defPosition("b8", 281, 434, 25, 23);
    view.defPosition("a8", 294, 457, 25, 23);
    view.defPosition("s7", 47, 66, 25, 23);
    view.defPosition("r7", 60, 89, 25, 23);
    view.defPosition("q7", 73, 112, 25, 23);
    view.defPosition("p7", 86, 135, 25, 23);
    view.defPosition("o7", 99, 158, 25, 23);
    view.defPosition("n7", 112, 181, 25, 23);
    view.defPosition("m7", 125, 204, 25, 23);
    view.defPosition("l7", 138, 227, 25, 23);
    view.defPosition("k7", 151, 250, 25, 23);
    view.defPosition("j7", 164, 273, 25, 23);
    view.defPosition("i7", 177, 296, 25, 23);
    view.defPosition("h7", 190, 319, 25, 23);
    view.defPosition("g7", 203, 342, 25, 23);
    view.defPosition("f7", 216, 365, 25, 23);
    view.defPosition("e7", 229, 388, 25, 23);
    view.defPosition("d7", 242, 411, 25, 23);
    view.defPosition("c7", 255, 434, 25, 23);
    view.defPosition("b7", 268, 457, 25, 23);
    view.defPosition("a7", 281, 480, 25, 23);
    view.defPosition("s6", 34, 89, 25, 23);
    view.defPosition("r6", 47, 112, 25, 23);
    view.defPosition("q6", 60, 135, 25, 23);
    view.defPosition("p6", 73, 158, 25, 23);
    view.defPosition("o6", 86, 181, 25, 23);
    view.defPosition("n6", 99, 204, 25, 23);
    view.defPosition("m6", 112, 227, 25, 23);
    view.defPosition("l6", 125, 250, 25, 23);
    view.defPosition("k6", 138, 273, 25, 23);
    view.defPosition("j6", 151, 296, 25, 23);
    view.defPosition("i6", 164, 319, 25, 23);
    view.defPosition("h6", 177, 342, 25, 23);
    view.defPosition("g6", 190, 365, 25, 23);
    view.defPosition("f6", 203, 388, 25, 23);
    view.defPosition("e6", 216, 411, 25, 23);
    view.defPosition("d6", 229, 434, 25, 23);
    view.defPosition("c6", 242, 457, 25, 23);
    view.defPosition("b6", 255, 480, 25, 23);
    view.defPosition("a6", 268, 503, 25, 23);
    view.defPosition("s5", 21, 112, 25, 23);
    view.defPosition("r5", 34, 135, 25, 23);
    view.defPosition("q5", 47, 158, 25, 23);
    view.defPosition("p5", 60, 181, 25, 23);
    view.defPosition("o5", 73, 204, 25, 23);
    view.defPosition("n5", 86, 227, 25, 23);
    view.defPosition("m5", 99, 250, 25, 23);
    view.defPosition("l5", 112, 273, 25, 23);
    view.defPosition("k5", 125, 296, 25, 23);
    view.defPosition("j5", 138, 319, 25, 23);
    view.defPosition("i5", 151, 342, 25, 23);
    view.defPosition("h5", 164, 365, 25, 23);
    view.defPosition("g5", 177, 388, 25, 23);
    view.defPosition("f5", 190, 411, 25, 23);
    view.defPosition("e5", 203, 434, 25, 23);
    view.defPosition("d5", 216, 457, 25, 23);
    view.defPosition("c5", 229, 480, 25, 23);
    view.defPosition("b5", 242, 503, 25, 23);
    view.defPosition("a5", 255, 526, 25, 23);
    view.defPosition("s4", 8, 135, 25, 23);
    view.defPosition("r4", 21, 158, 25, 23);
    view.defPosition("q4", 34, 181, 25, 23);
    view.defPosition("p4", 47, 204, 25, 23);
    view.defPosition("o4", 60, 227, 25, 23);
    view.defPosition("n4", 73, 250, 25, 23);
    view.defPosition("m4", 86, 273, 25, 23);
    view.defPosition("l4", 99, 296, 25, 23);
    view.defPosition("k4", 112, 319, 25, 23);
    view.defPosition("j4", 125, 342, 25, 23);
    view.defPosition("i4", 138, 365, 25, 23);
    view.defPosition("h4", 151, 388, 25, 23);
    view.defPosition("g4", 164, 411, 25, 23);
    view.defPosition("f4", 177, 434, 25, 23);
    view.defPosition("e4", 190, 457, 25, 23);
    view.defPosition("d4", 203, 480, 25, 23);
    view.defPosition("c4", 216, 503, 25, 23);
    view.defPosition("b4", 229, 526, 25, 23);
    view.defPosition("a4", 242, 549, 25, 23);
    view.defPosition("s3", -5, 158, 25, 23);
    view.defPosition("r3", 8, 181, 25, 23);
    view.defPosition("q3", 21, 204, 25, 23);
    view.defPosition("p3", 34, 227, 25, 23);
    view.defPosition("o3", 47, 250, 25, 23);
    view.defPosition("n3", 60, 273, 25, 23);
    view.defPosition("m3", 73, 296, 25, 23);
    view.defPosition("l3", 86, 319, 25, 23);
    view.defPosition("k3", 99, 342, 25, 23);
    view.defPosition("j3", 112, 365, 25, 23);
    view.defPosition("i3", 125, 388, 25, 23);
    view.defPosition("h3", 138, 411, 25, 23);
    view.defPosition("g3", 151, 434, 25, 23);
    view.defPosition("f3", 164, 457, 25, 23);
    view.defPosition("e3", 177, 480, 25, 23);
    view.defPosition("d3", 190, 503, 25, 23);
    view.defPosition("c3", 203, 526, 25, 23);
    view.defPosition("b3", 216, 549, 25, 23);
    view.defPosition("a3", 229, 572, 25, 23);
    view.defPosition("s2", -18, 181, 25, 23);
    view.defPosition("r2", -5, 204, 25, 23);
    view.defPosition("q2", 8, 227, 25, 23);
    view.defPosition("p2", 21, 250, 25, 23);
    view.defPosition("o2", 34, 273, 25, 23);
    view.defPosition("n2", 47, 296, 25, 23);
    view.defPosition("m2", 60, 319, 25, 23);
    view.defPosition("l2", 73, 342, 25, 23);
    view.defPosition("k2", 86, 365, 25, 23);
    view.defPosition("j2", 99, 388, 25, 23);
    view.defPosition("i2", 112, 411, 25, 23);
    view.defPosition("h2", 125, 434, 25, 23);
    view.defPosition("g2", 138, 457, 25, 23);
    view.defPosition("f2", 151, 480, 25, 23);
    view.defPosition("e2", 164, 503, 25, 23);
    view.defPosition("d2", 177, 526, 25, 23);
    view.defPosition("c2", 190, 549, 25, 23);
    view.defPosition("b2", 203, 572, 25, 23);
    view.defPosition("a2", 216, 595, 25, 23);
    view.defPosition("s1", -31, 204, 25, 23);
    view.defPosition("r1", -18, 227, 25, 23);
    view.defPosition("q1", -5, 250, 25, 23);
    view.defPosition("p1", 8, 273, 25, 23);
    view.defPosition("o1", 21, 296, 25, 23);
    view.defPosition("n1", 34, 319, 25, 23);
    view.defPosition("m1", 47, 342, 25, 23);
    view.defPosition("l1", 60, 365, 25, 23);
    view.defPosition("k1", 73, 388, 25, 23);
    view.defPosition("j1", 86, 411, 25, 23);
    view.defPosition("i1", 99, 434, 25, 23);
    view.defPosition("h1", 112, 457, 25, 23);
    view.defPosition("g1", 125, 480, 25, 23);
    view.defPosition("f1", 138, 503, 25, 23);
    view.defPosition("e1", 151, 526, 25, 23);
    view.defPosition("d1", 164, 549, 25, 23);
    view.defPosition("c1", 177, 572, 25, 23);
    view.defPosition("b1", 190, 595, 25, 23);
    view.defPosition("a1", 203, 618, 25, 23);
    
    if (Dagaz.View.adjustPositions) Dagaz.View.adjustPositions( view);		//	correct for fractions
}
