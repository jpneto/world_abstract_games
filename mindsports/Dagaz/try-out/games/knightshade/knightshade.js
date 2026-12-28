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
    design.checkVersion("drag-n-drop", "false");
    design.checkVersion("knightshade-invariant", "true");

    design.addDirection("nw-ww");
    design.addDirection("n-nnw");
    design.addDirection("sw-ssw");
    design.addDirection("se-sse");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("s-ssw");
    design.addDirection("nw");
    design.addDirection("se-ee");
    design.addDirection("s");
    design.addDirection("ne-ee");
    design.addDirection("ne");
    design.addDirection("nw-nnw");
    design.addDirection("s-sse");
    design.addDirection("sw-ww");
    design.addDirection("n-nne");
    design.addDirection("sw");
    design.addDirection("ne-nne");

    design.addPlayer("White", [8, 13, 17, 12, 9, 7, 15, 5, 0, 4, 14, 16, 3, 1, 10, 6, 11, 2]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]);
    design.addTurn(1, [0]);			//	0
    design.addTurn(2, [0,2]);		//	1
    design.repeatMark();
    design.addTurn(1, [1,3,4]);		//	2
    design.addTurn(2, [1,3,4]);		//	3


    design.addPosition("o15", [0, 0, 46, 18, 0, 1, 47, 0, 0, 16, 0, 0, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n15", [0, 0, 46, 18, 0, 1, 47, -1, 0, 16, 0, 0, 0, 33, 29, 0, 15, 0]);
    design.addPosition("m15", [13, 0, 46, 18, 0, 1, 47, -1, 0, 16, 0, 0, 0, 33, 29, 0, 15, 0]);
    design.addPosition("l15", [13, 0, 46, 18, 0, 1, 47, -1, 0, 16, 0, 0, 0, 33, 29, 0, 15, 0]);
    design.addPosition("k15", [13, 0, 46, 18, 0, 1, 47, -1, 0, 16, 0, 0, 0, 33, 29, 0, 15, 0]);
    design.addPosition("j15", [13, 0, 46, 18, 0, 1, 47, -1, 0, 16, 0, 0, 0, 33, 29, 0, 15, 0]);
    design.addPosition("i15", [13, 0, 46, 0, 0, 1, 47, -1, 0, 16, 0, 0, 0, 33, 29, 0, 15, 0]);
    design.addPosition("h15", [13, 0, 46, 0, 0, 0, 47, -1, 0, 16, 0, 0, 0, 0, 29, 0, 15, 0]);
    design.addPosition("g15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a15", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o14", [0, 0, 46, 18, 0, 1, 47, 0, -13, 16, 0, -15, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n14", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, 0, -15, 0, 33, 29, 0, 15, 0]);
    design.addPosition("m14", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, 0, -15, 0, 33, 29, 0, 15, 0]);
    design.addPosition("l14", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("k14", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("j14", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("i14", [13, 0, 46, 18, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("h14", [13, 0, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("g14", [13, 0, 46, 0, -16, 0, 47, -1, 0, 16, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("f14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a14", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o13", [0, 0, 46, 18, 0, 1, 47, 0, -13, 16, -29, -15, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n13", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, 0, 15, 0]);
    design.addPosition("m13", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, 0, 15, 0]);
    design.addPosition("l13", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("k13", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("j13", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("i13", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("h13", [13, -33, 46, 18, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("g13", [13, -33, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, 0, 15, 0]);
    design.addPosition("f13", [13, -33, 46, 0, -16, 0, 47, -1, 0, 16, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("e13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o12", [0, 0, 46, 18, 0, 1, 47, 0, -13, 16, -29, -15, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n12", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, 0, 15, -46]);
    design.addPosition("m12", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, -47, 15, -46]);
    design.addPosition("l12", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("k12", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("j12", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i12", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h12", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g12", [13, -33, 46, 18, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f12", [13, -33, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, 0]);
    design.addPosition("e12", [13, -33, 46, 0, -16, 0, 47, -1, 0, 16, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o11", [0, 0, 46, 18, 0, 1, 47, 0, -13, 16, -29, -15, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n11", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, 0, 15, -46]);
    design.addPosition("m11", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, -47, 15, -46]);
    design.addPosition("l11", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("k11", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("j11", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i11", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h11", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g11", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f11", [13, -33, 46, 18, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e11", [13, -33, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, 0]);
    design.addPosition("d11", [13, -33, 46, 0, -16, 0, 47, -1, 0, 16, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o10", [0, 0, 46, 18, 0, 1, 47, 0, -13, 16, -29, -15, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n10", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, 0, 15, -46]);
    design.addPosition("m10", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, -47, 15, -46]);
    design.addPosition("l10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("k10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("j10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f10", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e10", [13, -33, 46, 18, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d10", [13, -33, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, 0]);
    design.addPosition("c10", [13, -33, 46, 0, -16, 0, 47, -1, 0, 16, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o9", [0, 0, 0, 18, 0, 1, 47, 0, -13, 16, -29, -15, 0, 33, 0, 0, 15, 0]);
    design.addPosition("n9", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, 0, 15, -46]);
    design.addPosition("m9", [13, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 29, -47, 15, -46]);
    design.addPosition("l9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("k9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("j9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e9", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d9", [13, -33, 46, 18, -16, 1, 47, -1, 0, 16, 0, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c9", [13, -33, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 0, 29, -47, 15, 0]);
    design.addPosition("b9", [13, -33, 46, 0, -16, 0, 0, -1, 0, 16, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("o8", [0, 0, 0, 18, 0, 1, 0, 0, -13, 16, -29, -15, 0, 33, 0, 0, 0, 0]);
    design.addPosition("n8", [0, 0, 0, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, 0, 15, -46]);
    design.addPosition("m8", [0, 0, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, -47, 15, -46]);
    design.addPosition("l8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("k8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("j8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d8", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c8", [13, -33, 46, 0, -16, 1, 47, -1, 0, 16, 0, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("b8", [13, -33, 46, 0, -16, 1, 0, -1, 0, 16, 0, -15, -18, 0, 29, -47, 15, 0]);
    design.addPosition("a8", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, 0, -18, 0, 29, 0, 15, 0]);
    design.addPosition("o7", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n7", [0, 0, 0, 18, -16, 1, 0, 0, -13, 16, -29, -15, 0, 33, 0, 0, 0, -46]);
    design.addPosition("m7", [0, 0, 0, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, -47, 15, -46]);
    design.addPosition("l7", [0, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 0, -47, 15, -46]);
    design.addPosition("k7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("j7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d7", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c7", [13, -33, 46, 0, -16, 1, 47, -1, -13, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("b7", [13, -33, 46, 0, -16, 1, 0, -1, 0, 16, 0, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("a7", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 29, -47, 15, 0]);
    design.addPosition("o6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m6", [0, 0, 0, 18, -16, 1, 0, 0, -13, 16, -29, -15, 0, 33, 0, -47, 0, -46]);
    design.addPosition("l6", [0, -33, 0, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, -47, 15, -46]);
    design.addPosition("k6", [0, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 0, -47, 15, -46]);
    design.addPosition("j6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("i6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d6", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c6", [13, -33, 46, 0, -16, 1, 47, -1, -13, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("b6", [13, -33, 46, 0, -16, 1, 0, -1, 0, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("a6", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("o5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l5", [0, 0, 0, 18, -16, 1, 0, 0, -13, 16, -29, -15, 0, 33, 0, -47, 0, -46]);
    design.addPosition("k5", [0, -33, 0, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, -47, 15, -46]);
    design.addPosition("j5", [0, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 0, -47, 15, -46]);
    design.addPosition("i5", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("h5", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g5", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f5", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e5", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d5", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c5", [13, -33, 46, 0, -16, 1, 47, -1, -13, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("b5", [13, -33, 46, 0, -16, 1, 0, -1, 0, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("a5", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("o4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k4", [0, 0, 0, 18, -16, 1, 0, 0, -13, 16, -29, -15, 0, 33, 0, -47, 0, -46]);
    design.addPosition("j4", [0, -33, 0, 18, -16, 1, 47, -1, -13, 16, -29, -15, 0, 33, 0, -47, 15, -46]);
    design.addPosition("i4", [0, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 0, -47, 15, -46]);
    design.addPosition("h4", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("g4", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f4", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e4", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d4", [13, -33, 46, 18, -16, 1, 47, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c4", [13, -33, 46, 0, -16, 1, 47, -1, -13, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("b4", [13, -33, 46, 0, -16, 1, 0, -1, 0, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("a4", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("o3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 18, -16, 1, 0, 0, -13, 16, -29, -15, 0, 33, 0, -47, 0, -46]);
    design.addPosition("i3", [0, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, 0, 33, 0, -47, 15, -46]);
    design.addPosition("h3", [0, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 33, 0, -47, 15, -46]);
    design.addPosition("g3", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("f3", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("e3", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("d3", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 33, 29, -47, 15, -46]);
    design.addPosition("c3", [13, -33, 0, 0, -16, 1, 0, -1, -13, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("b3", [13, -33, 0, 0, -16, 1, 0, -1, 0, 16, -29, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("a3", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 29, -47, 15, -46]);
    design.addPosition("o2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 18, -16, 1, 0, 0, -13, 16, -29, -15, 0, 0, 0, -47, 0, -46]);
    design.addPosition("h2", [0, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, 0, 0, 0, -47, 15, -46]);
    design.addPosition("g2", [0, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("f2", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("e2", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("d2", [13, -33, 0, 18, -16, 1, 0, -1, -13, 16, -29, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("c2", [13, -33, 0, 0, -16, 1, 0, -1, -13, 16, -29, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("b2", [13, -33, 0, 0, -16, 1, 0, -1, 0, 16, -29, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("a2", [13, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 0, -47, 15, -46]);
    design.addPosition("o1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("n1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, -16, 1, 0, 0, -13, 0, -29, -15, 0, 0, 0, -47, 0, -46]);
    design.addPosition("g1", [0, -33, 0, 0, -16, 1, 0, -1, -13, 0, -29, -15, 0, 0, 0, -47, 0, -46]);
    design.addPosition("f1", [0, -33, 0, 0, -16, 1, 0, -1, -13, 0, -29, -15, -18, 0, 0, -47, 0, -46]);
    design.addPosition("e1", [0, -33, 0, 0, -16, 1, 0, -1, -13, 0, -29, -15, -18, 0, 0, -47, 0, -46]);
    design.addPosition("d1", [0, -33, 0, 0, -16, 1, 0, -1, -13, 0, -29, -15, -18, 0, 0, -47, 0, -46]);
    design.addPosition("c1", [0, -33, 0, 0, -16, 1, 0, -1, -13, 0, -29, -15, -18, 0, 0, -47, 0, -46]);
    design.addPosition("b1", [0, -33, 0, 0, -16, 1, 0, -1, 0, 0, -29, -15, -18, 0, 0, -47, 0, -46]);
    design.addPosition("a1", [0, -33, 0, 0, -16, 0, 0, -1, 0, 0, 0, -15, -18, 0, 0, -47, 0, -46]);

    design.addZone("board-zone", 1, [0, 15, 1, 30, 16, 2, 45, 31, 17, 3, 60, 46, 32, 18, 4, 75, 61, 47, 33, 19, 5, 90, 76, 62, 48, 34, 20, 6, 105, 91, 77, 63, 49, 35, 21, 7, 106, 92, 78, 64, 50, 36, 22, 121, 107, 93, 79, 65, 51, 37, 23, 122, 108, 94, 80, 66, 52, 38, 137, 123, 109, 95, 81, 67, 53, 39, 138, 124, 110, 96, 82, 68, 54, 153, 139, 125, 111, 97, 83, 69, 55, 154, 140, 126, 112, 98, 84, 70, 169, 155, 141, 127, 113, 99, 85, 71, 170, 156, 142, 128, 114, 100, 86, 185, 171, 157, 143, 129, 115, 101, 87, 186, 172, 158, 144, 130, 116, 102, 201, 187, 173, 159, 145, 131, 117, 103, 202, 188, 174, 160, 146, 132, 118, 217, 203, 189, 175, 161, 147, 133, 119, 218, 204, 190, 176, 162, 148, 134, 219, 205, 191, 177, 163, 149, 220, 206, 192, 178, 164, 221, 207, 193, 179, 222, 208, 194, 223, 209, 224]);
    design.addZone("board-zone", 2, [0, 15, 1, 30, 16, 2, 45, 31, 17, 3, 60, 46, 32, 18, 4, 75, 61, 47, 33, 19, 5, 90, 76, 62, 48, 34, 20, 6, 105, 91, 77, 63, 49, 35, 21, 7, 106, 92, 78, 64, 50, 36, 22, 121, 107, 93, 79, 65, 51, 37, 23, 122, 108, 94, 80, 66, 52, 38, 137, 123, 109, 95, 81, 67, 53, 39, 138, 124, 110, 96, 82, 68, 54, 153, 139, 125, 111, 97, 83, 69, 55, 154, 140, 126, 112, 98, 84, 70, 169, 155, 141, 127, 113, 99, 85, 71, 170, 156, 142, 128, 114, 100, 86, 185, 171, 157, 143, 129, 115, 101, 87, 186, 172, 158, 144, 130, 116, 102, 201, 187, 173, 159, 145, 131, 117, 103, 202, 188, 174, 160, 146, 132, 118, 217, 203, 189, 175, 161, 147, 133, 119, 218, 204, 190, 176, 162, 148, 134, 219, 205, 191, 177, 163, 149, 220, 206, 192, 178, 164, 221, 207, 193, 179, 222, 208, 194, 223, 209, 224]);
    design.addZone("outer-ring-zone", 1, [0, 15, 1, 30, 2, 45, 3, 60, 4, 75, 5, 90, 6, 105, 7, 121, 23, 137, 39, 153, 55, 169, 71, 185, 87, 201, 103, 217, 119, 218, 134, 219, 149, 220, 164, 221, 179, 222, 194, 223, 209, 224]);
    design.addZone("outer-ring-zone", 2, [0, 15, 1, 30, 2, 45, 3, 60, 4, 75, 5, 90, 6, 105, 7, 121, 23, 137, 39, 153, 55, 169, 71, 185, 87, 201, 103, 217, 119, 218, 134, 219, 149, 220, 164, 221, 179, 222, 194, 223, 209, 224]);
    design.addZone("center-zone", 1, [112]);
    design.addZone("center-zone", 2, [112]);
    design.addZone("penul-ring-zone", 1, [16, 31, 17, 46, 18, 61, 19, 76, 20, 91, 21, 106, 22, 122, 38, 138, 54, 154, 70, 170, 86, 186, 102, 202, 118, 203, 133, 204, 148, 205, 163, 206, 178, 207, 193, 208]);
    design.addZone("penul-ring-zone", 2, [16, 31, 17, 46, 18, 61, 19, 76, 20, 91, 21, 106, 22, 122, 38, 138, 54, 154, 70, 170, 86, 186, 102, 202, 118, 203, 133, 204, 148, 205, 163, 206, 178, 207, 193, 208]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	25);
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	13);
    design.addCommand(3, ZRF.LITERAL,	1);	// Stone-n-Axe
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.JUMP,	5);
    design.addCommand(3, ZRF.FORK,	4);
    design.addCommand(3, ZRF.PROMOTE,	0);	// Stone
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.JUMP,	-32);
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 0, [], 1);
    design.addDrop(0, 1, [], 2);
    design.addMove(0, 2, [], 3);

    design.addPiece("Stone-n-Axe", 1);
    design.addDrop(1, 0, [], 1);
    design.addMove(1, 3, [4], 4);
    design.addMove(1, 3, [9], 4);
    design.addMove(1, 3, [11], 4);
    design.addMove(1, 3, [7], 4);
    design.addMove(1, 3, [5], 4);
    design.addMove(1, 3, [16], 4);
    design.addMove(1, 2, [], 3);

//    design.reserve("White", "Stone", 100);
//    design.reserve("White", "Stone-n-Axe", 100);
//    design.reserve("Black", "Stone", 100);
//    design.reserve("Black", "Stone-n-Axe", 100);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone-n-Axe", "White Stone-n-Axe");
    view.defPiece("BlackStone-n-Axe", "Black Stone-n-Axe");
 
    view.defPosition("o15", 203, 6, 24, 28);
    view.defPosition("n15", 227, 20, 24, 28);
    view.defPosition("m15", 251, 34, 24, 28);
    view.defPosition("l15", 275, 48, 24, 28);
    view.defPosition("k15", 299, 62, 24, 28);
    view.defPosition("j15", 323, 76, 24, 28);
    view.defPosition("i15", 347, 90, 24, 28);
    view.defPosition("h15", 371, 104, 24, 28);
    view.defPosition("g15", 395, 118, 24, 28);
    view.defPosition("f15", 419, 132, 24, 28);
    view.defPosition("e15", 443, 146, 24, 28);
    view.defPosition("d15", 467, 160, 24, 28);
    view.defPosition("c15", 491, 174, 24, 28);
    view.defPosition("b15", 515, 188, 24, 28);
    view.defPosition("a15", 539, 202, 24, 28);
    view.defPosition("o14", 179, 20, 24, 28);
    view.defPosition("n14", 203, 34, 24, 28);
    view.defPosition("m14", 227, 48, 24, 28);
    view.defPosition("l14", 251, 62, 24, 28);
    view.defPosition("k14", 275, 76, 24, 28);
    view.defPosition("j14", 299, 90, 24, 28);
    view.defPosition("i14", 323, 104, 24, 28);
    view.defPosition("h14", 347, 118, 24, 28);
    view.defPosition("g14", 371, 132, 24, 28);
    view.defPosition("f14", 395, 146, 24, 28);
    view.defPosition("e14", 419, 160, 24, 28);
    view.defPosition("d14", 443, 174, 24, 28);
    view.defPosition("c14", 467, 188, 24, 28);
    view.defPosition("b14", 491, 202, 24, 28);
    view.defPosition("a14", 515, 216, 24, 28);
    view.defPosition("o13", 155, 34, 24, 28);
    view.defPosition("n13", 179, 48, 24, 28);
    view.defPosition("m13", 203, 62, 24, 28);
    view.defPosition("l13", 227, 76, 24, 28);
    view.defPosition("k13", 251, 90, 24, 28);
    view.defPosition("j13", 275, 104, 24, 28);
    view.defPosition("i13", 299, 118, 24, 28);
    view.defPosition("h13", 323, 132, 24, 28);
    view.defPosition("g13", 347, 146, 24, 28);
    view.defPosition("f13", 371, 160, 24, 28);
    view.defPosition("e13", 395, 174, 24, 28);
    view.defPosition("d13", 419, 188, 24, 28);
    view.defPosition("c13", 443, 202, 24, 28);
    view.defPosition("b13", 467, 216, 24, 28);
    view.defPosition("a13", 491, 230, 24, 28);
    view.defPosition("o12", 131, 48, 24, 28);
    view.defPosition("n12", 155, 62, 24, 28);
    view.defPosition("m12", 179, 76, 24, 28);
    view.defPosition("l12", 203, 90, 24, 28);
    view.defPosition("k12", 227, 104, 24, 28);
    view.defPosition("j12", 251, 118, 24, 28);
    view.defPosition("i12", 275, 132, 24, 28);
    view.defPosition("h12", 299, 146, 24, 28);
    view.defPosition("g12", 323, 160, 24, 28);
    view.defPosition("f12", 347, 174, 24, 28);
    view.defPosition("e12", 371, 188, 24, 28);
    view.defPosition("d12", 395, 202, 24, 28);
    view.defPosition("c12", 419, 216, 24, 28);
    view.defPosition("b12", 443, 230, 24, 28);
    view.defPosition("a12", 467, 244, 24, 28);
    view.defPosition("o11", 107, 62, 24, 28);
    view.defPosition("n11", 131, 76, 24, 28);
    view.defPosition("m11", 155, 90, 24, 28);
    view.defPosition("l11", 179, 104, 24, 28);
    view.defPosition("k11", 203, 118, 24, 28);
    view.defPosition("j11", 227, 132, 24, 28);
    view.defPosition("i11", 251, 146, 24, 28);
    view.defPosition("h11", 275, 160, 24, 28);
    view.defPosition("g11", 299, 174, 24, 28);
    view.defPosition("f11", 323, 188, 24, 28);
    view.defPosition("e11", 347, 202, 24, 28);
    view.defPosition("d11", 371, 216, 24, 28);
    view.defPosition("c11", 395, 230, 24, 28);
    view.defPosition("b11", 419, 244, 24, 28);
    view.defPosition("a11", 443, 258, 24, 28);
    view.defPosition("o10", 83, 76, 24, 28);
    view.defPosition("n10", 107, 90, 24, 28);
    view.defPosition("m10", 131, 104, 24, 28);
    view.defPosition("l10", 155, 118, 24, 28);
    view.defPosition("k10", 179, 132, 24, 28);
    view.defPosition("j10", 203, 146, 24, 28);
    view.defPosition("i10", 227, 160, 24, 28);
    view.defPosition("h10", 251, 174, 24, 28);
    view.defPosition("g10", 275, 188, 24, 28);
    view.defPosition("f10", 299, 202, 24, 28);
    view.defPosition("e10", 323, 216, 24, 28);
    view.defPosition("d10", 347, 230, 24, 28);
    view.defPosition("c10", 371, 244, 24, 28);
    view.defPosition("b10", 395, 258, 24, 28);
    view.defPosition("a10", 419, 272, 24, 28);
    view.defPosition("o9", 59, 90, 24, 28);
    view.defPosition("n9", 83, 104, 24, 28);
    view.defPosition("m9", 107, 118, 24, 28);
    view.defPosition("l9", 131, 132, 24, 28);
    view.defPosition("k9", 155, 146, 24, 28);
    view.defPosition("j9", 179, 160, 24, 28);
    view.defPosition("i9", 203, 174, 24, 28);
    view.defPosition("h9", 227, 188, 24, 28);
    view.defPosition("g9", 251, 202, 24, 28);
    view.defPosition("f9", 275, 216, 24, 28);
    view.defPosition("e9", 299, 230, 24, 28);
    view.defPosition("d9", 323, 244, 24, 28);
    view.defPosition("c9", 347, 258, 24, 28);
    view.defPosition("b9", 371, 272, 24, 28);
    view.defPosition("a9", 395, 286, 24, 28);
    view.defPosition("o8", 35, 104, 24, 28);
    view.defPosition("n8", 59, 118, 24, 28);
    view.defPosition("m8", 83, 132, 24, 28);
    view.defPosition("l8", 107, 146, 24, 28);
    view.defPosition("k8", 131, 160, 24, 28);
    view.defPosition("j8", 155, 174, 24, 28);
    view.defPosition("i8", 179, 188, 24, 28);
    view.defPosition("h8", 203, 202, 24, 28);
    view.defPosition("g8", 227, 216, 24, 28);
    view.defPosition("f8", 251, 230, 24, 28);
    view.defPosition("e8", 275, 244, 24, 28);
    view.defPosition("d8", 299, 258, 24, 28);
    view.defPosition("c8", 323, 272, 24, 28);
    view.defPosition("b8", 347, 286, 24, 28);
    view.defPosition("a8", 371, 300, 24, 28);
    view.defPosition("o7", 11, 118, 24, 28);
    view.defPosition("n7", 35, 132, 24, 28);
    view.defPosition("m7", 59, 146, 24, 28);
    view.defPosition("l7", 83, 160, 24, 28);
    view.defPosition("k7", 107, 174, 24, 28);
    view.defPosition("j7", 131, 188, 24, 28);
    view.defPosition("i7", 155, 202, 24, 28);
    view.defPosition("h7", 179, 216, 24, 28);
    view.defPosition("g7", 203, 230, 24, 28);
    view.defPosition("f7", 227, 244, 24, 28);
    view.defPosition("e7", 251, 258, 24, 28);
    view.defPosition("d7", 275, 272, 24, 28);
    view.defPosition("c7", 299, 286, 24, 28);
    view.defPosition("b7", 323, 300, 24, 28);
    view.defPosition("a7", 347, 314, 24, 28);
    view.defPosition("o6", -13, 132, 24, 28);
    view.defPosition("n6", 11, 146, 24, 28);
    view.defPosition("m6", 35, 160, 24, 28);
    view.defPosition("l6", 59, 174, 24, 28);
    view.defPosition("k6", 83, 188, 24, 28);
    view.defPosition("j6", 107, 202, 24, 28);
    view.defPosition("i6", 131, 216, 24, 28);
    view.defPosition("h6", 155, 230, 24, 28);
    view.defPosition("g6", 179, 244, 24, 28);
    view.defPosition("f6", 203, 258, 24, 28);
    view.defPosition("e6", 227, 272, 24, 28);
    view.defPosition("d6", 251, 286, 24, 28);
    view.defPosition("c6", 275, 300, 24, 28);
    view.defPosition("b6", 299, 314, 24, 28);
    view.defPosition("a6", 323, 328, 24, 28);
    view.defPosition("o5", -37, 146, 24, 28);
    view.defPosition("n5", -13, 160, 24, 28);
    view.defPosition("m5", 11, 174, 24, 28);
    view.defPosition("l5", 35, 188, 24, 28);
    view.defPosition("k5", 59, 202, 24, 28);
    view.defPosition("j5", 83, 216, 24, 28);
    view.defPosition("i5", 107, 230, 24, 28);
    view.defPosition("h5", 131, 244, 24, 28);
    view.defPosition("g5", 155, 258, 24, 28);
    view.defPosition("f5", 179, 272, 24, 28);
    view.defPosition("e5", 203, 286, 24, 28);
    view.defPosition("d5", 227, 300, 24, 28);
    view.defPosition("c5", 251, 314, 24, 28);
    view.defPosition("b5", 275, 328, 24, 28);
    view.defPosition("a5", 299, 342, 24, 28);
    view.defPosition("o4", -61, 160, 24, 28);
    view.defPosition("n4", -37, 174, 24, 28);
    view.defPosition("m4", -13, 188, 24, 28);
    view.defPosition("l4", 11, 202, 24, 28);
    view.defPosition("k4", 35, 216, 24, 28);
    view.defPosition("j4", 59, 230, 24, 28);
    view.defPosition("i4", 83, 244, 24, 28);
    view.defPosition("h4", 107, 258, 24, 28);
    view.defPosition("g4", 131, 272, 24, 28);
    view.defPosition("f4", 155, 286, 24, 28);
    view.defPosition("e4", 179, 300, 24, 28);
    view.defPosition("d4", 203, 314, 24, 28);
    view.defPosition("c4", 227, 328, 24, 28);
    view.defPosition("b4", 251, 342, 24, 28);
    view.defPosition("a4", 275, 356, 24, 28);
    view.defPosition("o3", -85, 174, 24, 28);
    view.defPosition("n3", -61, 188, 24, 28);
    view.defPosition("m3", -37, 202, 24, 28);
    view.defPosition("l3", -13, 216, 24, 28);
    view.defPosition("k3", 11, 230, 24, 28);
    view.defPosition("j3", 35, 244, 24, 28);
    view.defPosition("i3", 59, 258, 24, 28);
    view.defPosition("h3", 83, 272, 24, 28);
    view.defPosition("g3", 107, 286, 24, 28);
    view.defPosition("f3", 131, 300, 24, 28);
    view.defPosition("e3", 155, 314, 24, 28);
    view.defPosition("d3", 179, 328, 24, 28);
    view.defPosition("c3", 203, 342, 24, 28);
    view.defPosition("b3", 227, 356, 24, 28);
    view.defPosition("a3", 251, 370, 24, 28);
    view.defPosition("o2", -109, 188, 24, 28);
    view.defPosition("n2", -85, 202, 24, 28);
    view.defPosition("m2", -61, 216, 24, 28);
    view.defPosition("l2", -37, 230, 24, 28);
    view.defPosition("k2", -13, 244, 24, 28);
    view.defPosition("j2", 11, 258, 24, 28);
    view.defPosition("i2", 35, 272, 24, 28);
    view.defPosition("h2", 59, 286, 24, 28);
    view.defPosition("g2", 83, 300, 24, 28);
    view.defPosition("f2", 107, 314, 24, 28);
    view.defPosition("e2", 131, 328, 24, 28);
    view.defPosition("d2", 155, 342, 24, 28);
    view.defPosition("c2", 179, 356, 24, 28);
    view.defPosition("b2", 203, 370, 24, 28);
    view.defPosition("a2", 227, 384, 24, 28);
    view.defPosition("o1", -133, 202, 24, 28);
    view.defPosition("n1", -109, 216, 24, 28);
    view.defPosition("m1", -85, 230, 24, 28);
    view.defPosition("l1", -61, 244, 24, 28);
    view.defPosition("k1", -37, 258, 24, 28);
    view.defPosition("j1", -13, 272, 24, 28);
    view.defPosition("i1", 11, 286, 24, 28);
    view.defPosition("h1", 35, 300, 24, 28);
    view.defPosition("g1", 59, 314, 24, 28);
    view.defPosition("f1", 83, 328, 24, 28);
    view.defPosition("e1", 107, 342, 24, 28);
    view.defPosition("d1", 131, 356, 24, 28);
    view.defPosition("c1", 155, 370, 24, 28);
    view.defPosition("b1", 179, 384, 24, 28);
    view.defPosition("a1", 203, 398, 24, 28);
}
