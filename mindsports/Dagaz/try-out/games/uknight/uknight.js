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
//    design.checkVersion("pass-turn", "true");
    design.checkVersion("uknight-invariant", "true");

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
    design.addPlayer("Red", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]);
    design.addTurn(1, [0,2,3,4]);		//	0
    design.addTurn(2, [0,2,3,4]);		//	1
    design.repeatMark();
    design.addTurn(1, [1,2,3,4]);		//	2
    design.addTurn(2, [1,2,3,4]);		//	3


    design.addPosition("m13", [0, 0, 40, 16, 0, 1, 41, 0, 0, 14, 0, 0, 0, 29, 0, 0, 13, 0]);
    design.addPosition("l13", [0, 0, 40, 16, 0, 1, 41, -1, 0, 14, 0, 0, 0, 29, 25, 0, 13, 0]);
    design.addPosition("k13", [11, 0, 40, 16, 0, 1, 41, -1, 0, 14, 0, 0, 0, 29, 25, 0, 13, 0]);
    design.addPosition("j13", [11, 0, 40, 16, 0, 1, 41, -1, 0, 14, 0, 0, 0, 29, 25, 0, 13, 0]);
    design.addPosition("i13", [11, 0, 40, 16, 0, 1, 41, -1, 0, 14, 0, 0, 0, 29, 25, 0, 13, 0]);
    design.addPosition("h13", [11, 0, 40, 0, 0, 1, 41, -1, 0, 14, 0, 0, 0, 29, 25, 0, 13, 0]);
    design.addPosition("g13", [11, 0, 40, 0, 0, 0, 41, -1, 0, 14, 0, 0, 0, 0, 25, 0, 13, 0]);
    design.addPosition("f13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m12", [0, 0, 40, 16, 0, 1, 41, 0, -11, 14, 0, -13, 0, 29, 0, 0, 13, 0]);
    design.addPosition("l12", [0, 0, 40, 16, -14, 1, 41, -1, -11, 14, 0, -13, 0, 29, 25, 0, 13, 0]);
    design.addPosition("k12", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, 0, -13, 0, 29, 25, 0, 13, 0]);
    design.addPosition("j12", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, 0, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("i12", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, 0, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("h12", [11, 0, 40, 16, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("g12", [11, 0, 40, 0, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("f12", [11, 0, 40, 0, -14, 0, 41, -1, 0, 14, 0, 0, -16, 0, 25, 0, 13, 0]);
    design.addPosition("e12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m11", [0, 0, 40, 16, 0, 1, 41, 0, -11, 14, -25, -13, 0, 29, 0, 0, 13, 0]);
    design.addPosition("l11", [0, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, 0, 13, 0]);
    design.addPosition("k11", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, 0, 13, 0]);
    design.addPosition("j11", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("i11", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("h11", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("g11", [11, -29, 40, 16, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("f11", [11, -29, 40, 0, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, 0, 13, 0]);
    design.addPosition("e11", [11, -29, 40, 0, -14, 0, 41, -1, 0, 14, 0, 0, -16, 0, 25, 0, 13, 0]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m10", [0, 0, 40, 16, 0, 1, 41, 0, -11, 14, -25, -13, 0, 29, 0, 0, 13, 0]);
    design.addPosition("l10", [0, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, 0, 13, -40]);
    design.addPosition("k10", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, -41, 13, -40]);
    design.addPosition("j10", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("i10", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("h10", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("g10", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f10", [11, -29, 40, 16, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e10", [11, -29, 40, 0, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, -41, 13, 0]);
    design.addPosition("d10", [11, -29, 40, 0, -14, 0, 41, -1, 0, 14, 0, 0, -16, 0, 25, 0, 13, 0]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m9", [0, 0, 40, 16, 0, 1, 41, 0, -11, 14, -25, -13, 0, 29, 0, 0, 13, 0]);
    design.addPosition("l9", [0, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, 0, 13, -40]);
    design.addPosition("k9", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, -41, 13, -40]);
    design.addPosition("j9", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("i9", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("h9", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("g9", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f9", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e9", [11, -29, 40, 16, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d9", [11, -29, 40, 0, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, -41, 13, 0]);
    design.addPosition("c9", [11, -29, 40, 0, -14, 0, 41, -1, 0, 14, 0, 0, -16, 0, 25, 0, 13, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m8", [0, 0, 0, 16, 0, 1, 41, 0, -11, 14, -25, -13, 0, 29, 0, 0, 13, 0]);
    design.addPosition("l8", [0, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 0, 0, 13, -40]);
    design.addPosition("k8", [11, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 25, -41, 13, -40]);
    design.addPosition("j8", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("i8", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("h8", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("g8", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f8", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e8", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d8", [11, -29, 40, 16, -14, 1, 41, -1, 0, 14, 0, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("c8", [11, -29, 40, 0, -14, 1, 41, -1, 0, 14, 0, -13, -16, 0, 25, -41, 13, 0]);
    design.addPosition("b8", [11, -29, 40, 0, -14, 0, 0, -1, 0, 14, 0, 0, -16, 0, 25, 0, 13, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m7", [0, 0, 0, 16, 0, 1, 0, 0, -11, 14, -25, -13, 0, 29, 0, 0, 0, 0]);
    design.addPosition("l7", [0, 0, 0, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 0, 0, 13, -40]);
    design.addPosition("k7", [0, 0, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 0, -41, 13, -40]);
    design.addPosition("j7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("i7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("h7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("g7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d7", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("c7", [11, -29, 40, 0, -14, 1, 41, -1, 0, 14, 0, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("b7", [11, -29, 40, 0, -14, 1, 0, -1, 0, 14, 0, -13, -16, 0, 25, -41, 13, 0]);
    design.addPosition("a7", [11, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, 0, -16, 0, 25, 0, 13, 0]);
    design.addPosition("m6", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l6", [0, 0, 0, 16, -14, 1, 0, 0, -11, 14, -25, -13, 0, 29, 0, 0, 0, -40]);
    design.addPosition("k6", [0, 0, 0, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 0, -41, 13, -40]);
    design.addPosition("j6", [0, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 0, -41, 13, -40]);
    design.addPosition("i6", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("h6", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("g6", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f6", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e6", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d6", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("c6", [11, -29, 40, 0, -14, 1, 41, -1, -11, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("b6", [11, -29, 40, 0, -14, 1, 0, -1, 0, 14, 0, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("a6", [11, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, -13, -16, 0, 25, -41, 13, 0]);
    design.addPosition("m5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l5", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k5", [0, 0, 0, 16, -14, 1, 0, 0, -11, 14, -25, -13, 0, 29, 0, -41, 0, -40]);
    design.addPosition("j5", [0, -29, 0, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 0, -41, 13, -40]);
    design.addPosition("i5", [0, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 0, -41, 13, -40]);
    design.addPosition("h5", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("g5", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f5", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e5", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d5", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("c5", [11, -29, 40, 0, -14, 1, 41, -1, -11, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("b5", [11, -29, 40, 0, -14, 1, 0, -1, 0, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("a5", [11, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [0, 0, 0, 16, -14, 1, 0, 0, -11, 14, -25, -13, 0, 29, 0, -41, 0, -40]);
    design.addPosition("i4", [0, -29, 0, 16, -14, 1, 41, -1, -11, 14, -25, -13, 0, 29, 0, -41, 13, -40]);
    design.addPosition("h4", [0, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 0, -41, 13, -40]);
    design.addPosition("g4", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("f4", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e4", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d4", [11, -29, 40, 16, -14, 1, 41, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("c4", [11, -29, 40, 0, -14, 1, 41, -1, -11, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("b4", [11, -29, 40, 0, -14, 1, 0, -1, 0, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("a4", [11, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [0, 0, 0, 16, -14, 1, 0, 0, -11, 14, -25, -13, 0, 29, 0, -41, 0, -40]);
    design.addPosition("h3", [0, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, 0, 29, 0, -41, 13, -40]);
    design.addPosition("g3", [0, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 29, 0, -41, 13, -40]);
    design.addPosition("f3", [11, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("e3", [11, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("d3", [11, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 29, 25, -41, 13, -40]);
    design.addPosition("c3", [11, -29, 0, 0, -14, 1, 0, -1, -11, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("b3", [11, -29, 0, 0, -14, 1, 0, -1, 0, 14, -25, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("a3", [11, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, -13, -16, 0, 25, -41, 13, -40]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 16, -14, 1, 0, 0, -11, 14, -25, -13, 0, 0, 0, -41, 0, -40]);
    design.addPosition("g2", [0, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, 0, 0, 0, -41, 13, -40]);
    design.addPosition("f2", [0, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 0, 0, -41, 13, -40]);
    design.addPosition("e2", [11, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 0, 0, -41, 13, -40]);
    design.addPosition("d2", [11, -29, 0, 16, -14, 1, 0, -1, -11, 14, -25, -13, -16, 0, 0, -41, 13, -40]);
    design.addPosition("c2", [11, -29, 0, 0, -14, 1, 0, -1, -11, 14, -25, -13, -16, 0, 0, -41, 13, -40]);
    design.addPosition("b2", [11, -29, 0, 0, -14, 1, 0, -1, 0, 14, -25, -13, -16, 0, 0, -41, 13, -40]);
    design.addPosition("a2", [11, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, -13, -16, 0, 0, -41, 13, -40]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, -14, 1, 0, 0, -11, 0, -25, -13, 0, 0, 0, -41, 0, -40]);
    design.addPosition("f1", [0, -29, 0, 0, -14, 1, 0, -1, -11, 0, -25, -13, 0, 0, 0, -41, 0, -40]);
    design.addPosition("e1", [0, -29, 0, 0, -14, 1, 0, -1, -11, 0, -25, -13, -16, 0, 0, -41, 0, -40]);
    design.addPosition("d1", [0, -29, 0, 0, -14, 1, 0, -1, -11, 0, -25, -13, -16, 0, 0, -41, 0, -40]);
    design.addPosition("c1", [0, -29, 0, 0, -14, 1, 0, -1, -11, 0, -25, -13, -16, 0, 0, -41, 0, -40]);
    design.addPosition("b1", [0, -29, 0, 0, -14, 1, 0, -1, 0, 0, -25, -13, -16, 0, 0, -41, 0, -40]);
    design.addPosition("a1", [0, -29, 0, 0, -14, 0, 0, -1, 0, 0, 0, -13, -16, 0, 0, -41, 0, -40]);

    design.addZone("board-zone", 1, [0, 13, 1, 26, 14, 2, 39, 27, 15, 3, 52, 40, 28, 16, 4, 65, 53, 41, 29, 17, 5, 78, 66, 54, 42, 30, 18, 6, 79, 67, 55, 43, 31, 19, 92, 80, 68, 56, 44, 32, 20, 93, 81, 69, 57, 45, 33, 106, 94, 82, 70, 58, 46, 34, 107, 95, 83, 71, 59, 47, 120, 108, 96, 84, 72, 60, 48, 121, 109, 97, 85, 73, 61, 134, 122, 110, 98, 86, 74, 62, 135, 123, 111, 99, 87, 75, 148, 136, 124, 112, 100, 88, 76, 149, 137, 125, 113, 101, 89, 162, 150, 138, 126, 114, 102, 90, 163, 151, 139, 127, 115, 103, 164, 152, 140, 128, 116, 165, 153, 141, 129, 166, 154, 142, 167, 155, 168]);
    design.addZone("board-zone", 2, [0, 13, 1, 26, 14, 2, 39, 27, 15, 3, 52, 40, 28, 16, 4, 65, 53, 41, 29, 17, 5, 78, 66, 54, 42, 30, 18, 6, 79, 67, 55, 43, 31, 19, 92, 80, 68, 56, 44, 32, 20, 93, 81, 69, 57, 45, 33, 106, 94, 82, 70, 58, 46, 34, 107, 95, 83, 71, 59, 47, 120, 108, 96, 84, 72, 60, 48, 121, 109, 97, 85, 73, 61, 134, 122, 110, 98, 86, 74, 62, 135, 123, 111, 99, 87, 75, 148, 136, 124, 112, 100, 88, 76, 149, 137, 125, 113, 101, 89, 162, 150, 138, 126, 114, 102, 90, 163, 151, 139, 127, 115, 103, 164, 152, 140, 128, 116, 165, 153, 141, 129, 166, 154, 142, 167, 155, 168]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	2);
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

    design.addCommand(4, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.LITERAL,	0);	// Stone
    design.addCommand(4, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addMove(0, 1, [1], 1);
    design.addMove(0, 1, [15], 1);
    design.addMove(0, 1, [12], 1);
    design.addMove(0, 1, [17], 1);
    design.addMove(0, 1, [0], 1);
    design.addMove(0, 1, [10], 1);
    design.addMove(0, 1, [14], 1);
    design.addMove(0, 1, [8], 1);
    design.addMove(0, 1, [2], 1);
    design.addMove(0, 1, [3], 1);
    design.addMove(0, 1, [6], 1);
    design.addMove(0, 1, [13], 1);
    design.addMove(0, 2, [], 2);

    design.addPiece("Stone-n-Axe", 1);
    design.addDrop(1, 0, [], 0);
    design.addMove(1, 3, [4], 3);
    design.addMove(1, 3, [9], 3);
    design.addMove(1, 3, [11], 3);
    design.addMove(1, 3, [7], 3);
    design.addMove(1, 3, [5], 3);
    design.addMove(1, 3, [16], 3);
    design.addMove(1, 1, [1], 1);
    design.addMove(1, 1, [15], 1);
    design.addMove(1, 1, [12], 1);
    design.addMove(1, 1, [17], 1);
    design.addMove(1, 1, [0], 1);
    design.addMove(1, 1, [10], 1);
    design.addMove(1, 1, [14], 1);
    design.addMove(1, 1, [8], 1);
    design.addMove(1, 1, [2], 1);
    design.addMove(1, 1, [3], 1);
    design.addMove(1, 1, [6], 1);
    design.addMove(1, 1, [13], 1);
    design.addMove(1, 2, [], 2);

    design.addPiece("Eraser", 2);
    design.addDrop(2, 4, [], 4);

//    design.reserve("White", "Eraser", 100);
//    design.reserve("White", "Stone", 100);
//    design.reserve("White", "Stone-n-Axe", 100);
    design.setup("White", "Stone", 167);
    design.setup("White", "Stone", 155);
    design.setup("White", "Stone", 92);
    design.setup("White", "Stone", 65);
    design.setup("White", "Stone", 20);
    design.setup("White", "Stone", 5);
//    design.reserve("Red", "Eraser", 100);
//    design.reserve("Red", "Stone", 100);
//    design.reserve("Red", "Stone-n-Axe", 100);
    design.setup("Red", "Stone", 13);
    design.setup("Red", "Stone", 1);
    design.setup("Red", "Stone", 163);
    design.setup("Red", "Stone", 148);
    design.setup("Red", "Stone", 103);
    design.setup("Red", "Stone", 76);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("RedStone", "Red Stone");
    view.defPiece("WhiteStone-n-Axe", "White Stone-n-Axe");
    view.defPiece("RedStone-n-Axe", "Red Stone-n-Axe");
    view.defPiece("WhiteEraser", "White Eraser");
    view.defPiece("RedEraser", "Red Eraser");
 
    view.defPosition("m13", 201, 7, 29, 32);
    view.defPosition("l13", 230, 23, 29, 32);
    view.defPosition("k13", 259, 39, 29, 32);
    view.defPosition("j13", 288, 55, 29, 32);
    view.defPosition("i13", 317, 71, 29, 32);
    view.defPosition("h13", 346, 87, 29, 32);
    view.defPosition("g13", 375, 103, 29, 32);
    view.defPosition("f13", 404, 119, 29, 32);
    view.defPosition("e13", 433, 135, 29, 32);
    view.defPosition("d13", 462, 151, 29, 32);
    view.defPosition("c13", 491, 167, 29, 32);
    view.defPosition("b13", 520, 183, 29, 32);
    view.defPosition("a13", 549, 199, 29, 32);
    view.defPosition("m12", 172, 23, 29, 32);
    view.defPosition("l12", 201, 39, 29, 32);
    view.defPosition("k12", 230, 55, 29, 32);
    view.defPosition("j12", 259, 71, 29, 32);
    view.defPosition("i12", 288, 87, 29, 32);
    view.defPosition("h12", 317, 103, 29, 32);
    view.defPosition("g12", 346, 119, 29, 32);
    view.defPosition("f12", 375, 135, 29, 32);
    view.defPosition("e12", 404, 151, 29, 32);
    view.defPosition("d12", 433, 167, 29, 32);
    view.defPosition("c12", 462, 183, 29, 32);
    view.defPosition("b12", 491, 199, 29, 32);
    view.defPosition("a12", 520, 215, 29, 32);
    view.defPosition("m11", 143, 39, 29, 32);
    view.defPosition("l11", 172, 55, 29, 32);
    view.defPosition("k11", 201, 71, 29, 32);
    view.defPosition("j11", 230, 87, 29, 32);
    view.defPosition("i11", 259, 103, 29, 32);
    view.defPosition("h11", 288, 119, 29, 32);
    view.defPosition("g11", 317, 135, 29, 32);
    view.defPosition("f11", 346, 151, 29, 32);
    view.defPosition("e11", 375, 167, 29, 32);
    view.defPosition("d11", 404, 183, 29, 32);
    view.defPosition("c11", 433, 199, 29, 32);
    view.defPosition("b11", 462, 215, 29, 32);
    view.defPosition("a11", 491, 231, 29, 32);
    view.defPosition("m10", 114, 55, 29, 32);
    view.defPosition("l10", 143, 71, 29, 32);
    view.defPosition("k10", 172, 87, 29, 32);
    view.defPosition("j10", 201, 103, 29, 32);
    view.defPosition("i10", 230, 119, 29, 32);
    view.defPosition("h10", 259, 135, 29, 32);
    view.defPosition("g10", 288, 151, 29, 32);
    view.defPosition("f10", 317, 167, 29, 32);
    view.defPosition("e10", 346, 183, 29, 32);
    view.defPosition("d10", 375, 199, 29, 32);
    view.defPosition("c10", 404, 215, 29, 32);
    view.defPosition("b10", 433, 231, 29, 32);
    view.defPosition("a10", 462, 247, 29, 32);
    view.defPosition("m9", 85, 71, 29, 32);
    view.defPosition("l9", 114, 87, 29, 32);
    view.defPosition("k9", 143, 103, 29, 32);
    view.defPosition("j9", 172, 119, 29, 32);
    view.defPosition("i9", 201, 135, 29, 32);
    view.defPosition("h9", 230, 151, 29, 32);
    view.defPosition("g9", 259, 167, 29, 32);
    view.defPosition("f9", 288, 183, 29, 32);
    view.defPosition("e9", 317, 199, 29, 32);
    view.defPosition("d9", 346, 215, 29, 32);
    view.defPosition("c9", 375, 231, 29, 32);
    view.defPosition("b9", 404, 247, 29, 32);
    view.defPosition("a9", 433, 263, 29, 32);
    view.defPosition("m8", 56, 87, 29, 32);
    view.defPosition("l8", 85, 103, 29, 32);
    view.defPosition("k8", 114, 119, 29, 32);
    view.defPosition("j8", 143, 135, 29, 32);
    view.defPosition("i8", 172, 151, 29, 32);
    view.defPosition("h8", 201, 167, 29, 32);
    view.defPosition("g8", 230, 183, 29, 32);
    view.defPosition("f8", 259, 199, 29, 32);
    view.defPosition("e8", 288, 215, 29, 32);
    view.defPosition("d8", 317, 231, 29, 32);
    view.defPosition("c8", 346, 247, 29, 32);
    view.defPosition("b8", 375, 263, 29, 32);
    view.defPosition("a8", 404, 279, 29, 32);
    view.defPosition("m7", 27, 103, 29, 32);
    view.defPosition("l7", 56, 119, 29, 32);
    view.defPosition("k7", 85, 135, 29, 32);
    view.defPosition("j7", 114, 151, 29, 32);
    view.defPosition("i7", 143, 167, 29, 32);
    view.defPosition("h7", 172, 183, 29, 32);
    view.defPosition("g7", 201, 199, 29, 32);
    view.defPosition("f7", 230, 215, 29, 32);
    view.defPosition("e7", 259, 231, 29, 32);
    view.defPosition("d7", 288, 247, 29, 32);
    view.defPosition("c7", 317, 263, 29, 32);
    view.defPosition("b7", 346, 279, 29, 32);
    view.defPosition("a7", 375, 295, 29, 32);
    view.defPosition("m6", -2, 119, 29, 32);
    view.defPosition("l6", 27, 135, 29, 32);
    view.defPosition("k6", 56, 151, 29, 32);
    view.defPosition("j6", 85, 167, 29, 32);
    view.defPosition("i6", 114, 183, 29, 32);
    view.defPosition("h6", 143, 199, 29, 32);
    view.defPosition("g6", 172, 215, 29, 32);
    view.defPosition("f6", 201, 231, 29, 32);
    view.defPosition("e6", 230, 247, 29, 32);
    view.defPosition("d6", 259, 263, 29, 32);
    view.defPosition("c6", 288, 279, 29, 32);
    view.defPosition("b6", 317, 295, 29, 32);
    view.defPosition("a6", 346, 311, 29, 32);
    view.defPosition("m5", -31, 135, 29, 32);
    view.defPosition("l5", -2, 151, 29, 32);
    view.defPosition("k5", 27, 167, 29, 32);
    view.defPosition("j5", 56, 183, 29, 32);
    view.defPosition("i5", 85, 199, 29, 32);
    view.defPosition("h5", 114, 215, 29, 32);
    view.defPosition("g5", 143, 231, 29, 32);
    view.defPosition("f5", 172, 247, 29, 32);
    view.defPosition("e5", 201, 263, 29, 32);
    view.defPosition("d5", 230, 279, 29, 32);
    view.defPosition("c5", 259, 295, 29, 32);
    view.defPosition("b5", 288, 311, 29, 32);
    view.defPosition("a5", 317, 327, 29, 32);
    view.defPosition("m4", -60, 151, 29, 32);
    view.defPosition("l4", -31, 167, 29, 32);
    view.defPosition("k4", -2, 183, 29, 32);
    view.defPosition("j4", 27, 199, 29, 32);
    view.defPosition("i4", 56, 215, 29, 32);
    view.defPosition("h4", 85, 231, 29, 32);
    view.defPosition("g4", 114, 247, 29, 32);
    view.defPosition("f4", 143, 263, 29, 32);
    view.defPosition("e4", 172, 279, 29, 32);
    view.defPosition("d4", 201, 295, 29, 32);
    view.defPosition("c4", 230, 311, 29, 32);
    view.defPosition("b4", 259, 327, 29, 32);
    view.defPosition("a4", 288, 343, 29, 32);
    view.defPosition("m3", -89, 167, 29, 32);
    view.defPosition("l3", -60, 183, 29, 32);
    view.defPosition("k3", -31, 199, 29, 32);
    view.defPosition("j3", -2, 215, 29, 32);
    view.defPosition("i3", 27, 231, 29, 32);
    view.defPosition("h3", 56, 247, 29, 32);
    view.defPosition("g3", 85, 263, 29, 32);
    view.defPosition("f3", 114, 279, 29, 32);
    view.defPosition("e3", 143, 295, 29, 32);
    view.defPosition("d3", 172, 311, 29, 32);
    view.defPosition("c3", 201, 327, 29, 32);
    view.defPosition("b3", 230, 343, 29, 32);
    view.defPosition("a3", 259, 359, 29, 32);
    view.defPosition("m2", -118, 183, 29, 32);
    view.defPosition("l2", -89, 199, 29, 32);
    view.defPosition("k2", -60, 215, 29, 32);
    view.defPosition("j2", -31, 231, 29, 32);
    view.defPosition("i2", -2, 247, 29, 32);
    view.defPosition("h2", 27, 263, 29, 32);
    view.defPosition("g2", 56, 279, 29, 32);
    view.defPosition("f2", 85, 295, 29, 32);
    view.defPosition("e2", 114, 311, 29, 32);
    view.defPosition("d2", 143, 327, 29, 32);
    view.defPosition("c2", 172, 343, 29, 32);
    view.defPosition("b2", 201, 359, 29, 32);
    view.defPosition("a2", 230, 375, 29, 32);
    view.defPosition("m1", -147, 199, 29, 32);
    view.defPosition("l1", -118, 215, 29, 32);
    view.defPosition("k1", -89, 231, 29, 32);
    view.defPosition("j1", -60, 247, 29, 32);
    view.defPosition("i1", -31, 263, 29, 32);
    view.defPosition("h1", -2, 279, 29, 32);
    view.defPosition("g1", 27, 295, 29, 32);
    view.defPosition("f1", 56, 311, 29, 32);
    view.defPosition("e1", 85, 327, 29, 32);
    view.defPosition("d1", 114, 343, 29, 32);
    view.defPosition("c1", 143, 359, 29, 32);
    view.defPosition("b1", 172, 375, 29, 32);
    view.defPosition("a1", 201, 391, 29, 32);
}
