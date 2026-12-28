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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("shared-pieces", "true");
    design.checkVersion("show-captures", "false");
    design.checkVersion("show-drops", "true");
    design.checkVersion("permute-extension", "true");

    design.addDirection("w");
    design.addDirection("dw");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("up");

    design.addPlayer("Orange", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("Yellow", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [2,3]);			//	0
    design.addTurn(1, [0]);				//	1
    design.addTurn(2, [1,2,3]);			//	2
    design.addTurn(2, [0]);				//	3
    design.repeatMark();
    design.addTurn(1, [2,3]);			//	4
    design.addTurn(1, [0]);				//	5
    design.addTurn(2, [2,3]);			//	6
    design.addTurn(2, [0]);				//	7


    design.addPosition("a12b", [0, 0, 1, 12, 0, 144]);
    design.addPosition("b12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("c12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("d12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("e12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("f12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("g12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("h12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("i12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("j12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("k12b", [-1, 0, 1, 12, 0, 144]);
    design.addPosition("l12b", [-1, 0, 0, 12, 0, 144]);
    design.addPosition("a11b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k11b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l11b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a10b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k10b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l10b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a9b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k9b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l9b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a8b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k8b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l8b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a7b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k7b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l7b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a6b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k6b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l6b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a5b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k5b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l5b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a4b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k4b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l4b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a3b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k3b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l3b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a2b", [0, 0, 1, 12, -12, 144]);
    design.addPosition("b2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("c2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("d2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("e2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("f2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("g2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("h2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("i2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("j2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("k2b", [-1, 0, 1, 12, -12, 144]);
    design.addPosition("l2b", [-1, 0, 0, 12, -12, 144]);
    design.addPosition("a1b", [0, 0, 1, 0, -12, 144]);
    design.addPosition("b1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("c1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("d1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("e1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("f1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("g1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("h1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("i1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("j1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("k1b", [-1, 0, 1, 0, -12, 144]);
    design.addPosition("l1b", [-1, 0, 0, 0, -12, 144]);
    design.addPosition("a12t", [0, -144, 1, 12, 0, 0]);
    design.addPosition("b12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("c12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("d12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("e12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("f12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("g12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("h12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("i12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("j12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("k12t", [-1, -144, 1, 12, 0, 0]);
    design.addPosition("l12t", [-1, -144, 0, 12, 0, 0]);
    design.addPosition("a11t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k11t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l11t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a10t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k10t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l10t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a9t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k9t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l9t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a8t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k8t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l8t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a7t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k7t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l7t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a6t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k6t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l6t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a5t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k5t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l5t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a4t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k4t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l4t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a3t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k3t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l3t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a2t", [0, -144, 1, 12, -12, 0]);
    design.addPosition("b2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("c2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("d2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("e2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("f2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("g2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("h2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("i2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("j2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("k2t", [-1, -144, 1, 12, -12, 0]);
    design.addPosition("l2t", [-1, -144, 0, 12, -12, 0]);
    design.addPosition("a1t", [0, -144, 1, 0, -12, 0]);
    design.addPosition("b1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("c1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("d1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("e1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("f1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("g1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("h1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("i1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("j1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("k1t", [-1, -144, 1, 0, -12, 0]);
    design.addPosition("l1t", [-1, -144, 0, 0, -12, 0]);

    design.addZone("top-board-zone", 2, [144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287]);
    design.addZone("top-board-zone", 1, [144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287]);
    design.addZone("bot-board-zone", 2, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131]);
    design.addZone("bot-board-zone", 1, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131]);
    design.addZone("bot-forbid-zone", 2, [0, 12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143]);
    design.addZone("bot-forbid-zone", 1, [0, 12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143]);

    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	6);	// mark
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.PARAM,	1);	// false
    design.addCommand(0, ZRF.SET_FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.LITERAL,	3);	// CC
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.LITERAL,	4);	// CW
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.PARAM,	2);	// true
    design.addCommand(0, ZRF.SET_FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	59);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.LITERAL,	3);	// CC
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.LITERAL,	4);	// CW
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.PARAM,	4);	// true
    design.addCommand(0, ZRF.SET_FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	37);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.LITERAL,	3);	// CC
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.LITERAL,	4);	// CW
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.PARAM,	6);	// true
    design.addCommand(0, ZRF.SET_FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.PARAM,	7);	// $8
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.LITERAL,	3);	// CC
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.LITERAL,	4);	// CW
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.PARAM,	8);	// true
    design.addCommand(0, ZRF.SET_FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.JUMP,	22);
    design.addCommand(0, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.PARAM,	9);	// $10
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.LITERAL,	3);	// CC
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.LITERAL,	4);	// CW
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.PARAM,	10);	// true
    design.addCommand(0, ZRF.SET_FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.FUNCTION,	7);	// back
    design.addCommand(0, ZRF.FLAG,	0);	// twister-present?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.LITERAL,	1);	// Stone2
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.LITERAL,	2);	// Face
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	0);	// Stone
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.SET_FLAG,	1);	// face-has-friend?
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.SET_FLAG,	2);	// face-has-enemy?
    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	0);	// Stone
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	2);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// face-has-friend?
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	3);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// face-has-enemy?
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	4);	// $5
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	0);	// Stone
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	5);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// face-has-friend?
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	6);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// face-has-enemy?
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	7);	// $8
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	0);	// Stone
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	8);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// face-has-friend?
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	9);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// face-has-enemy?
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	10);	// $11
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FLAG,	1);	// face-has-friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.FLAG,	2);	// face-has-enemy?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);

    design.addPiece("Stone2", 1);
    design.addDrop(1, 0, [1, 0, 1, 4, 1, 2, 1, 3, 1, 2, 1], 0);
    design.addDrop(1, 1, [], 1);

    design.addPiece("Face", 2);

    design.addPiece("CC", 3);
    design.addDrop(3, 2, [5, 0, 1, 1, 3, 1, 1, 2, 1, 1, 4], 2);

    design.addPiece("CW", 4);
    design.addDrop(4, 2, [5, 3, 1, 1, 0, 1, 1, 4, 1, 1, 2], 3);

    design.setupSelector(2);

    design.setup("Orange", "Stone", 144, 1);
    design.setup("Orange", "Stone", 146, 1);
    design.setup("Orange", "Stone", 148, 1);
    design.setup("Orange", "Stone", 150, 1);
    design.setup("Orange", "Stone", 152, 1);
    design.setup("Orange", "Stone", 154, 1);
    design.setup("Orange", "Stone", 157, 1);
    design.setup("Orange", "Stone", 159, 1);
    design.setup("Orange", "Stone", 161, 1);
    design.setup("Orange", "Stone", 163, 1);
    design.setup("Orange", "Stone", 165, 1);
    design.setup("Orange", "Stone", 167, 1);
    design.setup("Orange", "Stone", 168, 1);
    design.setup("Orange", "Stone", 170, 1);
    design.setup("Orange", "Stone", 172, 1);
    design.setup("Orange", "Stone", 174, 1);
    design.setup("Orange", "Stone", 176, 1);
    design.setup("Orange", "Stone", 178, 1);
    design.setup("Orange", "Stone", 181, 1);
    design.setup("Orange", "Stone", 183, 1);
    design.setup("Orange", "Stone", 185, 1);
    design.setup("Orange", "Stone", 187, 1);
    design.setup("Orange", "Stone", 189, 1);
    design.setup("Orange", "Stone", 191, 1);
    design.setup("Orange", "Stone", 192, 1);
    design.setup("Orange", "Stone", 194, 1);
    design.setup("Orange", "Stone", 196, 1);
    design.setup("Orange", "Stone", 198, 1);
    design.setup("Orange", "Stone", 200, 1);
    design.setup("Orange", "Stone", 202, 1);
    design.setup("Orange", "Stone", 205, 1);
    design.setup("Orange", "Stone", 207, 1);
    design.setup("Orange", "Stone", 209, 1);
    design.setup("Orange", "Stone", 211, 1);
    design.setup("Orange", "Stone", 213, 1);
    design.setup("Orange", "Stone", 215, 1);
    design.setup("Orange", "Stone", 216, 1);
    design.setup("Orange", "Stone", 218, 1);
    design.setup("Orange", "Stone", 220, 1);
    design.setup("Orange", "Stone", 222, 1);
    design.setup("Orange", "Stone", 224, 1);
    design.setup("Orange", "Stone", 226, 1);
    design.setup("Orange", "Stone", 229, 1);
    design.setup("Orange", "Stone", 231, 1);
    design.setup("Orange", "Stone", 233, 1);
    design.setup("Orange", "Stone", 235, 1);
    design.setup("Orange", "Stone", 237, 1);
    design.setup("Orange", "Stone", 239, 1);
    design.setup("Orange", "Stone", 240, 1);
    design.setup("Orange", "Stone", 242, 1);
    design.setup("Orange", "Stone", 244, 1);
    design.setup("Orange", "Stone", 246, 1);
    design.setup("Orange", "Stone", 248, 1);
    design.setup("Orange", "Stone", 250, 1);
    design.setup("Orange", "Stone", 253, 1);
    design.setup("Orange", "Stone", 255, 1);
    design.setup("Orange", "Stone", 257, 1);
    design.setup("Orange", "Stone", 259, 1);
    design.setup("Orange", "Stone", 261, 1);
    design.setup("Orange", "Stone", 263, 1);
    design.setup("Orange", "Stone", 264, 1);
    design.setup("Orange", "Stone", 266, 1);
    design.setup("Orange", "Stone", 268, 1);
    design.setup("Orange", "Stone", 270, 1);
    design.setup("Orange", "Stone", 272, 1);
    design.setup("Orange", "Stone", 274, 1);
    design.setup("Orange", "Stone", 277, 1);
    design.setup("Orange", "Stone", 279, 1);
    design.setup("Orange", "Stone", 281, 1);
    design.setup("Orange", "Stone", 283, 1);
    design.setup("Orange", "Stone", 285, 1);
    design.setup("Orange", "Stone", 287, 1);
    design.setup("Yellow", "Stone", 145, 1);
    design.setup("Yellow", "Stone", 147, 1);
    design.setup("Yellow", "Stone", 149, 1);
    design.setup("Yellow", "Stone", 151, 1);
    design.setup("Yellow", "Stone", 153, 1);
    design.setup("Yellow", "Stone", 155, 1);
    design.setup("Yellow", "Stone", 156, 1);
    design.setup("Yellow", "Stone", 158, 1);
    design.setup("Yellow", "Stone", 160, 1);
    design.setup("Yellow", "Stone", 162, 1);
    design.setup("Yellow", "Stone", 164, 1);
    design.setup("Yellow", "Stone", 166, 1);
    design.setup("Yellow", "Stone", 169, 1);
    design.setup("Yellow", "Stone", 171, 1);
    design.setup("Yellow", "Stone", 173, 1);
    design.setup("Yellow", "Stone", 175, 1);
    design.setup("Yellow", "Stone", 177, 1);
    design.setup("Yellow", "Stone", 179, 1);
    design.setup("Yellow", "Stone", 180, 1);
    design.setup("Yellow", "Stone", 182, 1);
    design.setup("Yellow", "Stone", 184, 1);
    design.setup("Yellow", "Stone", 186, 1);
    design.setup("Yellow", "Stone", 188, 1);
    design.setup("Yellow", "Stone", 190, 1);
    design.setup("Yellow", "Stone", 193, 1);
    design.setup("Yellow", "Stone", 195, 1);
    design.setup("Yellow", "Stone", 197, 1);
    design.setup("Yellow", "Stone", 199, 1);
    design.setup("Yellow", "Stone", 201, 1);
    design.setup("Yellow", "Stone", 203, 1);
    design.setup("Yellow", "Stone", 204, 1);
    design.setup("Yellow", "Stone", 206, 1);
    design.setup("Yellow", "Stone", 208, 1);
    design.setup("Yellow", "Stone", 210, 1);
    design.setup("Yellow", "Stone", 212, 1);
    design.setup("Yellow", "Stone", 214, 1);
    design.setup("Yellow", "Stone", 217, 1);
    design.setup("Yellow", "Stone", 219, 1);
    design.setup("Yellow", "Stone", 221, 1);
    design.setup("Yellow", "Stone", 223, 1);
    design.setup("Yellow", "Stone", 225, 1);
    design.setup("Yellow", "Stone", 227, 1);
    design.setup("Yellow", "Stone", 228, 1);
    design.setup("Yellow", "Stone", 230, 1);
    design.setup("Yellow", "Stone", 232, 1);
    design.setup("Yellow", "Stone", 234, 1);
    design.setup("Yellow", "Stone", 236, 1);
    design.setup("Yellow", "Stone", 238, 1);
    design.setup("Yellow", "Stone", 241, 1);
    design.setup("Yellow", "Stone", 243, 1);
    design.setup("Yellow", "Stone", 245, 1);
    design.setup("Yellow", "Stone", 247, 1);
    design.setup("Yellow", "Stone", 249, 1);
    design.setup("Yellow", "Stone", 251, 1);
    design.setup("Yellow", "Stone", 252, 1);
    design.setup("Yellow", "Stone", 254, 1);
    design.setup("Yellow", "Stone", 256, 1);
    design.setup("Yellow", "Stone", 258, 1);
    design.setup("Yellow", "Stone", 260, 1);
    design.setup("Yellow", "Stone", 262, 1);
    design.setup("Yellow", "Stone", 265, 1);
    design.setup("Yellow", "Stone", 267, 1);
    design.setup("Yellow", "Stone", 269, 1);
    design.setup("Yellow", "Stone", 271, 1);
    design.setup("Yellow", "Stone", 273, 1);
    design.setup("Yellow", "Stone", 275, 1);
    design.setup("Yellow", "Stone", 276, 1);
    design.setup("Yellow", "Stone", 278, 1);
    design.setup("Yellow", "Stone", 280, 1);
    design.setup("Yellow", "Stone", 282, 1);
    design.setup("Yellow", "Stone", 284, 1);
    design.setup("Yellow", "Stone", 286, 1);
    
    design.setup("Orange", "Stone", 146, 2);
    design.setup("Orange", "Stone", 147, 2);
    design.setup("Orange", "Stone", 150, 2);
    design.setup("Orange", "Stone", 151, 2);
    design.setup("Orange", "Stone", 154, 2);
    design.setup("Orange", "Stone", 155, 2);
    design.setup("Orange", "Stone", 156, 2);
    design.setup("Orange", "Stone", 157, 2);
    design.setup("Orange", "Stone", 160, 2);
    design.setup("Orange", "Stone", 161, 2);
    design.setup("Orange", "Stone", 164, 2);
    design.setup("Orange", "Stone", 165, 2);
    design.setup("Orange", "Stone", 170, 2);
    design.setup("Orange", "Stone", 171, 2);
    design.setup("Orange", "Stone", 174, 2);
    design.setup("Orange", "Stone", 175, 2);
    design.setup("Orange", "Stone", 178, 2);
    design.setup("Orange", "Stone", 179, 2);
    design.setup("Orange", "Stone", 180, 2);
    design.setup("Orange", "Stone", 181, 2);
    design.setup("Orange", "Stone", 184, 2);
    design.setup("Orange", "Stone", 185, 2);
    design.setup("Orange", "Stone", 188, 2);
    design.setup("Orange", "Stone", 189, 2);
    design.setup("Orange", "Stone", 194, 2);
    design.setup("Orange", "Stone", 195, 2);
    design.setup("Orange", "Stone", 198, 2);
    design.setup("Orange", "Stone", 199, 2);
    design.setup("Orange", "Stone", 202, 2);
    design.setup("Orange", "Stone", 203, 2);
    design.setup("Orange", "Stone", 204, 2);
    design.setup("Orange", "Stone", 205, 2);
    design.setup("Orange", "Stone", 208, 2);
    design.setup("Orange", "Stone", 209, 2);
    design.setup("Orange", "Stone", 212, 2);
    design.setup("Orange", "Stone", 213, 2);
    design.setup("Orange", "Stone", 218, 2);
    design.setup("Orange", "Stone", 219, 2);
    design.setup("Orange", "Stone", 222, 2);
    design.setup("Orange", "Stone", 223, 2);
    design.setup("Orange", "Stone", 226, 2);
    design.setup("Orange", "Stone", 227, 2);
    design.setup("Orange", "Stone", 228, 2);
    design.setup("Orange", "Stone", 229, 2);
    design.setup("Orange", "Stone", 232, 2);
    design.setup("Orange", "Stone", 233, 2);
    design.setup("Orange", "Stone", 236, 2);
    design.setup("Orange", "Stone", 237, 2);
    design.setup("Orange", "Stone", 242, 2);
    design.setup("Orange", "Stone", 243, 2);
    design.setup("Orange", "Stone", 246, 2);
    design.setup("Orange", "Stone", 247, 2);
    design.setup("Orange", "Stone", 250, 2);
    design.setup("Orange", "Stone", 251, 2);
    design.setup("Orange", "Stone", 252, 2);
    design.setup("Orange", "Stone", 253, 2);
    design.setup("Orange", "Stone", 256, 2);
    design.setup("Orange", "Stone", 257, 2);
    design.setup("Orange", "Stone", 260, 2);
    design.setup("Orange", "Stone", 261, 2);
    design.setup("Orange", "Stone", 266, 2);
    design.setup("Orange", "Stone", 267, 2);
    design.setup("Orange", "Stone", 270, 2);
    design.setup("Orange", "Stone", 271, 2);
    design.setup("Orange", "Stone", 274, 2);
    design.setup("Orange", "Stone", 275, 2);
    design.setup("Orange", "Stone", 276, 2);
    design.setup("Orange", "Stone", 277, 2);
    design.setup("Orange", "Stone", 280, 2);
    design.setup("Orange", "Stone", 281, 2);
    design.setup("Orange", "Stone", 284, 2);
    design.setup("Orange", "Stone", 285, 2);
    design.setup("Yellow", "Stone", 144, 2);
    design.setup("Yellow", "Stone", 145, 2);
    design.setup("Yellow", "Stone", 148, 2);
    design.setup("Yellow", "Stone", 149, 2);
    design.setup("Yellow", "Stone", 152, 2);
    design.setup("Yellow", "Stone", 153, 2);
    design.setup("Yellow", "Stone", 158, 2);
    design.setup("Yellow", "Stone", 159, 2);
    design.setup("Yellow", "Stone", 162, 2);
    design.setup("Yellow", "Stone", 163, 2);
    design.setup("Yellow", "Stone", 166, 2);
    design.setup("Yellow", "Stone", 167, 2);
    design.setup("Yellow", "Stone", 168, 2);
    design.setup("Yellow", "Stone", 169, 2);
    design.setup("Yellow", "Stone", 172, 2);
    design.setup("Yellow", "Stone", 173, 2);
    design.setup("Yellow", "Stone", 176, 2);
    design.setup("Yellow", "Stone", 177, 2);
    design.setup("Yellow", "Stone", 182, 2);
    design.setup("Yellow", "Stone", 183, 2);
    design.setup("Yellow", "Stone", 186, 2);
    design.setup("Yellow", "Stone", 187, 2);
    design.setup("Yellow", "Stone", 190, 2);
    design.setup("Yellow", "Stone", 191, 2);
    design.setup("Yellow", "Stone", 192, 2);
    design.setup("Yellow", "Stone", 193, 2);
    design.setup("Yellow", "Stone", 196, 2);
    design.setup("Yellow", "Stone", 197, 2);
    design.setup("Yellow", "Stone", 200, 2);
    design.setup("Yellow", "Stone", 201, 2);
    design.setup("Yellow", "Stone", 206, 2);
    design.setup("Yellow", "Stone", 207, 2);
    design.setup("Yellow", "Stone", 210, 2);
    design.setup("Yellow", "Stone", 211, 2);
    design.setup("Yellow", "Stone", 214, 2);
    design.setup("Yellow", "Stone", 215, 2);
    design.setup("Yellow", "Stone", 216, 2);
    design.setup("Yellow", "Stone", 217, 2);
    design.setup("Yellow", "Stone", 220, 2);
    design.setup("Yellow", "Stone", 221, 2);
    design.setup("Yellow", "Stone", 224, 2);
    design.setup("Yellow", "Stone", 225, 2);
    design.setup("Yellow", "Stone", 230, 2);
    design.setup("Yellow", "Stone", 231, 2);
    design.setup("Yellow", "Stone", 234, 2);
    design.setup("Yellow", "Stone", 235, 2);
    design.setup("Yellow", "Stone", 238, 2);
    design.setup("Yellow", "Stone", 239, 2);
    design.setup("Yellow", "Stone", 240, 2);
    design.setup("Yellow", "Stone", 241, 2);
    design.setup("Yellow", "Stone", 244, 2);
    design.setup("Yellow", "Stone", 245, 2);
    design.setup("Yellow", "Stone", 248, 2);
    design.setup("Yellow", "Stone", 249, 2);
    design.setup("Yellow", "Stone", 254, 2);
    design.setup("Yellow", "Stone", 255, 2);
    design.setup("Yellow", "Stone", 258, 2);
    design.setup("Yellow", "Stone", 259, 2);
    design.setup("Yellow", "Stone", 262, 2);
    design.setup("Yellow", "Stone", 263, 2);
    design.setup("Yellow", "Stone", 264, 2);
    design.setup("Yellow", "Stone", 265, 2);
    design.setup("Yellow", "Stone", 268, 2);
    design.setup("Yellow", "Stone", 269, 2);
    design.setup("Yellow", "Stone", 272, 2);
    design.setup("Yellow", "Stone", 273, 2);
    design.setup("Yellow", "Stone", 278, 2);
    design.setup("Yellow", "Stone", 279, 2);
    design.setup("Yellow", "Stone", 282, 2);
    design.setup("Yellow", "Stone", 283, 2);
    design.setup("Yellow", "Stone", 286, 2);
    design.setup("Yellow", "Stone", 287, 2);
    
    //	rest of setup is the same for every selector
    design.setup("Orange", "Face", 1);
    design.setup("Orange", "Face", 2);
    design.setup("Orange", "Face", 3);
    design.setup("Orange", "Face", 4);
    design.setup("Orange", "Face", 5);
    design.setup("Orange", "Face", 6);
    design.setup("Orange", "Face", 7);
    design.setup("Orange", "Face", 8);
    design.setup("Orange", "Face", 9);
    design.setup("Orange", "Face", 10);
    design.setup("Orange", "Face", 11);
    design.setup("Orange", "Face", 13);
    design.setup("Orange", "Face", 14);
    design.setup("Orange", "Face", 15);
    design.setup("Orange", "Face", 16);
    design.setup("Orange", "Face", 17);
    design.setup("Orange", "Face", 18);
    design.setup("Orange", "Face", 19);
    design.setup("Orange", "Face", 20);
    design.setup("Orange", "Face", 21);
    design.setup("Orange", "Face", 22);
    design.setup("Orange", "Face", 23);
    design.setup("Orange", "Face", 25);
    design.setup("Orange", "Face", 26);
    design.setup("Orange", "Face", 27);
    design.setup("Orange", "Face", 28);
    design.setup("Orange", "Face", 29);
    design.setup("Orange", "Face", 30);
    design.setup("Orange", "Face", 31);
    design.setup("Orange", "Face", 32);
    design.setup("Orange", "Face", 33);
    design.setup("Orange", "Face", 34);
    design.setup("Orange", "Face", 35);
    design.setup("Orange", "Face", 37);
    design.setup("Orange", "Face", 38);
    design.setup("Orange", "Face", 39);
    design.setup("Orange", "Face", 40);
    design.setup("Orange", "Face", 41);
    design.setup("Orange", "Face", 42);
    design.setup("Orange", "Face", 43);
    design.setup("Orange", "Face", 44);
    design.setup("Orange", "Face", 45);
    design.setup("Orange", "Face", 46);
    design.setup("Orange", "Face", 47);
    design.setup("Orange", "Face", 49);
    design.setup("Orange", "Face", 50);
    design.setup("Orange", "Face", 51);
    design.setup("Orange", "Face", 52);
    design.setup("Orange", "Face", 53);
    design.setup("Orange", "Face", 54);
    design.setup("Orange", "Face", 55);
    design.setup("Orange", "Face", 56);
    design.setup("Orange", "Face", 57);
    design.setup("Orange", "Face", 58);
    design.setup("Orange", "Face", 59);
    design.setup("Orange", "Face", 61);
    design.setup("Orange", "Face", 62);
    design.setup("Orange", "Face", 63);
    design.setup("Orange", "Face", 64);
    design.setup("Orange", "Face", 65);
    design.setup("Orange", "Face", 66);
    design.setup("Orange", "Face", 67);
    design.setup("Orange", "Face", 68);
    design.setup("Orange", "Face", 69);
    design.setup("Orange", "Face", 70);
    design.setup("Orange", "Face", 71);
    design.setup("Yellow", "Face", 73);
    design.setup("Yellow", "Face", 74);
    design.setup("Yellow", "Face", 75);
    design.setup("Yellow", "Face", 76);
    design.setup("Yellow", "Face", 77);
    design.setup("Yellow", "Face", 78);
    design.setup("Yellow", "Face", 79);
    design.setup("Yellow", "Face", 80);
    design.setup("Yellow", "Face", 81);
    design.setup("Yellow", "Face", 82);
    design.setup("Yellow", "Face", 83);
    design.setup("Yellow", "Face", 85);
    design.setup("Yellow", "Face", 86);
    design.setup("Yellow", "Face", 87);
    design.setup("Yellow", "Face", 88);
    design.setup("Yellow", "Face", 89);
    design.setup("Yellow", "Face", 90);
    design.setup("Yellow", "Face", 91);
    design.setup("Yellow", "Face", 92);
    design.setup("Yellow", "Face", 93);
    design.setup("Yellow", "Face", 94);
    design.setup("Yellow", "Face", 95);
    design.setup("Yellow", "Face", 97);
    design.setup("Yellow", "Face", 98);
    design.setup("Yellow", "Face", 99);
    design.setup("Yellow", "Face", 100);
    design.setup("Yellow", "Face", 101);
    design.setup("Yellow", "Face", 102);
    design.setup("Yellow", "Face", 103);
    design.setup("Yellow", "Face", 104);
    design.setup("Yellow", "Face", 105);
    design.setup("Yellow", "Face", 106);
    design.setup("Yellow", "Face", 107);
    design.setup("Yellow", "Face", 109);
    design.setup("Yellow", "Face", 110);
    design.setup("Yellow", "Face", 111);
    design.setup("Yellow", "Face", 112);
    design.setup("Yellow", "Face", 113);
    design.setup("Yellow", "Face", 114);
    design.setup("Yellow", "Face", 115);
    design.setup("Yellow", "Face", 116);
    design.setup("Yellow", "Face", 117);
    design.setup("Yellow", "Face", 118);
    design.setup("Yellow", "Face", 119);
    design.setup("Yellow", "Face", 121);
    design.setup("Yellow", "Face", 122);
    design.setup("Yellow", "Face", 123);
    design.setup("Yellow", "Face", 124);
    design.setup("Yellow", "Face", 125);
    design.setup("Yellow", "Face", 126);
    design.setup("Yellow", "Face", 127);
    design.setup("Yellow", "Face", 128);
    design.setup("Yellow", "Face", 129);
    design.setup("Yellow", "Face", 130);
    design.setup("Yellow", "Face", 131);    
//    design.reserve("Orange", "Stone2", 100);
//    design.reserve("Orange", "CC", 100);
//    design.reserve("Orange", "CW", 100);
//    design.reserve("Yellow", "Stone2", 100);
//    design.reserve("Yellow", "CC", 100);
//    design.reserve("Yellow", "CW", 100);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("OrangeStone", "Orange Stone");
    view.defPiece("YellowStone", "Yellow Stone");
    view.defPiece("OrangeStone2", "Orange Stone2");
    view.defPiece("YellowStone2", "Yellow Stone2");
    view.defPiece("OrangeFace", "Orange Face");
    view.defPiece("YellowFace", "Yellow Face");
    view.defPiece("OrangeCC", "Orange CC");
    view.defPiece("YellowCC", "Yellow CC");
    view.defPiece("OrangeCW", "Orange CW");
    view.defPiece("YellowCW", "Yellow CW");
 
    view.defPosition("a12b", 12, 38, 17, 17);
    view.defPosition("b12b", 45, 38, 17, 17);
    view.defPosition("c12b", 78, 38, 17, 17);
    view.defPosition("d12b", 111, 38, 17, 17);
    view.defPosition("e12b", 144, 38, 17, 17);
    view.defPosition("f12b", 177, 38, 17, 17);
    view.defPosition("g12b", 210, 38, 17, 17);
    view.defPosition("h12b", 243, 38, 17, 17);
    view.defPosition("i12b", 276, 38, 17, 17);
    view.defPosition("j12b", 309, 38, 17, 17);
    view.defPosition("k12b", 342, 38, 17, 17);
    view.defPosition("l12b", 375, 38, 17, 17);
    view.defPosition("a11b", 12, 71, 17, 17);
    view.defPosition("b11b", 45, 71, 17, 17);
    view.defPosition("c11b", 78, 71, 17, 17);
    view.defPosition("d11b", 111, 71, 17, 17);
    view.defPosition("e11b", 144, 71, 17, 17);
    view.defPosition("f11b", 177, 71, 17, 17);
    view.defPosition("g11b", 210, 71, 17, 17);
    view.defPosition("h11b", 243, 71, 17, 17);
    view.defPosition("i11b", 276, 71, 17, 17);
    view.defPosition("j11b", 309, 71, 17, 17);
    view.defPosition("k11b", 342, 71, 17, 17);
    view.defPosition("l11b", 375, 71, 17, 17);
    view.defPosition("a10b", 12, 104, 17, 17);
    view.defPosition("b10b", 45, 104, 17, 17);
    view.defPosition("c10b", 78, 104, 17, 17);
    view.defPosition("d10b", 111, 104, 17, 17);
    view.defPosition("e10b", 144, 104, 17, 17);
    view.defPosition("f10b", 177, 104, 17, 17);
    view.defPosition("g10b", 210, 104, 17, 17);
    view.defPosition("h10b", 243, 104, 17, 17);
    view.defPosition("i10b", 276, 104, 17, 17);
    view.defPosition("j10b", 309, 104, 17, 17);
    view.defPosition("k10b", 342, 104, 17, 17);
    view.defPosition("l10b", 375, 104, 17, 17);
    view.defPosition("a9b", 12, 137, 17, 17);
    view.defPosition("b9b", 45, 137, 17, 17);
    view.defPosition("c9b", 78, 137, 17, 17);
    view.defPosition("d9b", 111, 137, 17, 17);
    view.defPosition("e9b", 144, 137, 17, 17);
    view.defPosition("f9b", 177, 137, 17, 17);
    view.defPosition("g9b", 210, 137, 17, 17);
    view.defPosition("h9b", 243, 137, 17, 17);
    view.defPosition("i9b", 276, 137, 17, 17);
    view.defPosition("j9b", 309, 137, 17, 17);
    view.defPosition("k9b", 342, 137, 17, 17);
    view.defPosition("l9b", 375, 137, 17, 17);
    view.defPosition("a8b", 12, 170, 17, 17);
    view.defPosition("b8b", 45, 170, 17, 17);
    view.defPosition("c8b", 78, 170, 17, 17);
    view.defPosition("d8b", 111, 170, 17, 17);
    view.defPosition("e8b", 144, 170, 17, 17);
    view.defPosition("f8b", 177, 170, 17, 17);
    view.defPosition("g8b", 210, 170, 17, 17);
    view.defPosition("h8b", 243, 170, 17, 17);
    view.defPosition("i8b", 276, 170, 17, 17);
    view.defPosition("j8b", 309, 170, 17, 17);
    view.defPosition("k8b", 342, 170, 17, 17);
    view.defPosition("l8b", 375, 170, 17, 17);
    view.defPosition("a7b", 12, 203, 17, 17);
    view.defPosition("b7b", 45, 203, 17, 17);
    view.defPosition("c7b", 78, 203, 17, 17);
    view.defPosition("d7b", 111, 203, 17, 17);
    view.defPosition("e7b", 144, 203, 17, 17);
    view.defPosition("f7b", 177, 203, 17, 17);
    view.defPosition("g7b", 210, 203, 17, 17);
    view.defPosition("h7b", 243, 203, 17, 17);
    view.defPosition("i7b", 276, 203, 17, 17);
    view.defPosition("j7b", 309, 203, 17, 17);
    view.defPosition("k7b", 342, 203, 17, 17);
    view.defPosition("l7b", 375, 203, 17, 17);
    view.defPosition("a6b", 12, 236, 17, 17);
    view.defPosition("b6b", 45, 236, 17, 17);
    view.defPosition("c6b", 78, 236, 17, 17);
    view.defPosition("d6b", 111, 236, 17, 17);
    view.defPosition("e6b", 144, 236, 17, 17);
    view.defPosition("f6b", 177, 236, 17, 17);
    view.defPosition("g6b", 210, 236, 17, 17);
    view.defPosition("h6b", 243, 236, 17, 17);
    view.defPosition("i6b", 276, 236, 17, 17);
    view.defPosition("j6b", 309, 236, 17, 17);
    view.defPosition("k6b", 342, 236, 17, 17);
    view.defPosition("l6b", 375, 236, 17, 17);
    view.defPosition("a5b", 12, 269, 17, 17);
    view.defPosition("b5b", 45, 269, 17, 17);
    view.defPosition("c5b", 78, 269, 17, 17);
    view.defPosition("d5b", 111, 269, 17, 17);
    view.defPosition("e5b", 144, 269, 17, 17);
    view.defPosition("f5b", 177, 269, 17, 17);
    view.defPosition("g5b", 210, 269, 17, 17);
    view.defPosition("h5b", 243, 269, 17, 17);
    view.defPosition("i5b", 276, 269, 17, 17);
    view.defPosition("j5b", 309, 269, 17, 17);
    view.defPosition("k5b", 342, 269, 17, 17);
    view.defPosition("l5b", 375, 269, 17, 17);
    view.defPosition("a4b", 12, 302, 17, 17);
    view.defPosition("b4b", 45, 302, 17, 17);
    view.defPosition("c4b", 78, 302, 17, 17);
    view.defPosition("d4b", 111, 302, 17, 17);
    view.defPosition("e4b", 144, 302, 17, 17);
    view.defPosition("f4b", 177, 302, 17, 17);
    view.defPosition("g4b", 210, 302, 17, 17);
    view.defPosition("h4b", 243, 302, 17, 17);
    view.defPosition("i4b", 276, 302, 17, 17);
    view.defPosition("j4b", 309, 302, 17, 17);
    view.defPosition("k4b", 342, 302, 17, 17);
    view.defPosition("l4b", 375, 302, 17, 17);
    view.defPosition("a3b", 12, 335, 17, 17);
    view.defPosition("b3b", 45, 335, 17, 17);
    view.defPosition("c3b", 78, 335, 17, 17);
    view.defPosition("d3b", 111, 335, 17, 17);
    view.defPosition("e3b", 144, 335, 17, 17);
    view.defPosition("f3b", 177, 335, 17, 17);
    view.defPosition("g3b", 210, 335, 17, 17);
    view.defPosition("h3b", 243, 335, 17, 17);
    view.defPosition("i3b", 276, 335, 17, 17);
    view.defPosition("j3b", 309, 335, 17, 17);
    view.defPosition("k3b", 342, 335, 17, 17);
    view.defPosition("l3b", 375, 335, 17, 17);
    view.defPosition("a2b", 12, 368, 17, 17);
    view.defPosition("b2b", 45, 368, 17, 17);
    view.defPosition("c2b", 78, 368, 17, 17);
    view.defPosition("d2b", 111, 368, 17, 17);
    view.defPosition("e2b", 144, 368, 17, 17);
    view.defPosition("f2b", 177, 368, 17, 17);
    view.defPosition("g2b", 210, 368, 17, 17);
    view.defPosition("h2b", 243, 368, 17, 17);
    view.defPosition("i2b", 276, 368, 17, 17);
    view.defPosition("j2b", 309, 368, 17, 17);
    view.defPosition("k2b", 342, 368, 17, 17);
    view.defPosition("l2b", 375, 368, 17, 17);
    view.defPosition("a1b", 12, 401, 17, 17);
    view.defPosition("b1b", 45, 401, 17, 17);
    view.defPosition("c1b", 78, 401, 17, 17);
    view.defPosition("d1b", 111, 401, 17, 17);
    view.defPosition("e1b", 144, 401, 17, 17);
    view.defPosition("f1b", 177, 401, 17, 17);
    view.defPosition("g1b", 210, 401, 17, 17);
    view.defPosition("h1b", 243, 401, 17, 17);
    view.defPosition("i1b", 276, 401, 17, 17);
    view.defPosition("j1b", 309, 401, 17, 17);
    view.defPosition("k1b", 342, 401, 17, 17);
    view.defPosition("l1b", 375, 401, 17, 17);
    view.defPosition("a12t", 28, 22, 17, 17);
    view.defPosition("b12t", 61, 22, 17, 17);
    view.defPosition("c12t", 94, 22, 17, 17);
    view.defPosition("d12t", 127, 22, 17, 17);
    view.defPosition("e12t", 160, 22, 17, 17);
    view.defPosition("f12t", 193, 22, 17, 17);
    view.defPosition("g12t", 226, 22, 17, 17);
    view.defPosition("h12t", 259, 22, 17, 17);
    view.defPosition("i12t", 292, 22, 17, 17);
    view.defPosition("j12t", 325, 22, 17, 17);
    view.defPosition("k12t", 358, 22, 17, 17);
    view.defPosition("l12t", 391, 22, 17, 17);
    view.defPosition("a11t", 28, 55, 17, 17);
    view.defPosition("b11t", 61, 55, 17, 17);
    view.defPosition("c11t", 94, 55, 17, 17);
    view.defPosition("d11t", 127, 55, 17, 17);
    view.defPosition("e11t", 160, 55, 17, 17);
    view.defPosition("f11t", 193, 55, 17, 17);
    view.defPosition("g11t", 226, 55, 17, 17);
    view.defPosition("h11t", 259, 55, 17, 17);
    view.defPosition("i11t", 292, 55, 17, 17);
    view.defPosition("j11t", 325, 55, 17, 17);
    view.defPosition("k11t", 358, 55, 17, 17);
    view.defPosition("l11t", 391, 55, 17, 17);
    view.defPosition("a10t", 28, 88, 17, 17);
    view.defPosition("b10t", 61, 88, 17, 17);
    view.defPosition("c10t", 94, 88, 17, 17);
    view.defPosition("d10t", 127, 88, 17, 17);
    view.defPosition("e10t", 160, 88, 17, 17);
    view.defPosition("f10t", 193, 88, 17, 17);
    view.defPosition("g10t", 226, 88, 17, 17);
    view.defPosition("h10t", 259, 88, 17, 17);
    view.defPosition("i10t", 292, 88, 17, 17);
    view.defPosition("j10t", 325, 88, 17, 17);
    view.defPosition("k10t", 358, 88, 17, 17);
    view.defPosition("l10t", 391, 88, 17, 17);
    view.defPosition("a9t", 28, 121, 17, 17);
    view.defPosition("b9t", 61, 121, 17, 17);
    view.defPosition("c9t", 94, 121, 17, 17);
    view.defPosition("d9t", 127, 121, 17, 17);
    view.defPosition("e9t", 160, 121, 17, 17);
    view.defPosition("f9t", 193, 121, 17, 17);
    view.defPosition("g9t", 226, 121, 17, 17);
    view.defPosition("h9t", 259, 121, 17, 17);
    view.defPosition("i9t", 292, 121, 17, 17);
    view.defPosition("j9t", 325, 121, 17, 17);
    view.defPosition("k9t", 358, 121, 17, 17);
    view.defPosition("l9t", 391, 121, 17, 17);
    view.defPosition("a8t", 28, 154, 17, 17);
    view.defPosition("b8t", 61, 154, 17, 17);
    view.defPosition("c8t", 94, 154, 17, 17);
    view.defPosition("d8t", 127, 154, 17, 17);
    view.defPosition("e8t", 160, 154, 17, 17);
    view.defPosition("f8t", 193, 154, 17, 17);
    view.defPosition("g8t", 226, 154, 17, 17);
    view.defPosition("h8t", 259, 154, 17, 17);
    view.defPosition("i8t", 292, 154, 17, 17);
    view.defPosition("j8t", 325, 154, 17, 17);
    view.defPosition("k8t", 358, 154, 17, 17);
    view.defPosition("l8t", 391, 154, 17, 17);
    view.defPosition("a7t", 28, 187, 17, 17);
    view.defPosition("b7t", 61, 187, 17, 17);
    view.defPosition("c7t", 94, 187, 17, 17);
    view.defPosition("d7t", 127, 187, 17, 17);
    view.defPosition("e7t", 160, 187, 17, 17);
    view.defPosition("f7t", 193, 187, 17, 17);
    view.defPosition("g7t", 226, 187, 17, 17);
    view.defPosition("h7t", 259, 187, 17, 17);
    view.defPosition("i7t", 292, 187, 17, 17);
    view.defPosition("j7t", 325, 187, 17, 17);
    view.defPosition("k7t", 358, 187, 17, 17);
    view.defPosition("l7t", 391, 187, 17, 17);
    view.defPosition("a6t", 28, 220, 17, 17);
    view.defPosition("b6t", 61, 220, 17, 17);
    view.defPosition("c6t", 94, 220, 17, 17);
    view.defPosition("d6t", 127, 220, 17, 17);
    view.defPosition("e6t", 160, 220, 17, 17);
    view.defPosition("f6t", 193, 220, 17, 17);
    view.defPosition("g6t", 226, 220, 17, 17);
    view.defPosition("h6t", 259, 220, 17, 17);
    view.defPosition("i6t", 292, 220, 17, 17);
    view.defPosition("j6t", 325, 220, 17, 17);
    view.defPosition("k6t", 358, 220, 17, 17);
    view.defPosition("l6t", 391, 220, 17, 17);
    view.defPosition("a5t", 28, 253, 17, 17);
    view.defPosition("b5t", 61, 253, 17, 17);
    view.defPosition("c5t", 94, 253, 17, 17);
    view.defPosition("d5t", 127, 253, 17, 17);
    view.defPosition("e5t", 160, 253, 17, 17);
    view.defPosition("f5t", 193, 253, 17, 17);
    view.defPosition("g5t", 226, 253, 17, 17);
    view.defPosition("h5t", 259, 253, 17, 17);
    view.defPosition("i5t", 292, 253, 17, 17);
    view.defPosition("j5t", 325, 253, 17, 17);
    view.defPosition("k5t", 358, 253, 17, 17);
    view.defPosition("l5t", 391, 253, 17, 17);
    view.defPosition("a4t", 28, 286, 17, 17);
    view.defPosition("b4t", 61, 286, 17, 17);
    view.defPosition("c4t", 94, 286, 17, 17);
    view.defPosition("d4t", 127, 286, 17, 17);
    view.defPosition("e4t", 160, 286, 17, 17);
    view.defPosition("f4t", 193, 286, 17, 17);
    view.defPosition("g4t", 226, 286, 17, 17);
    view.defPosition("h4t", 259, 286, 17, 17);
    view.defPosition("i4t", 292, 286, 17, 17);
    view.defPosition("j4t", 325, 286, 17, 17);
    view.defPosition("k4t", 358, 286, 17, 17);
    view.defPosition("l4t", 391, 286, 17, 17);
    view.defPosition("a3t", 28, 319, 17, 17);
    view.defPosition("b3t", 61, 319, 17, 17);
    view.defPosition("c3t", 94, 319, 17, 17);
    view.defPosition("d3t", 127, 319, 17, 17);
    view.defPosition("e3t", 160, 319, 17, 17);
    view.defPosition("f3t", 193, 319, 17, 17);
    view.defPosition("g3t", 226, 319, 17, 17);
    view.defPosition("h3t", 259, 319, 17, 17);
    view.defPosition("i3t", 292, 319, 17, 17);
    view.defPosition("j3t", 325, 319, 17, 17);
    view.defPosition("k3t", 358, 319, 17, 17);
    view.defPosition("l3t", 391, 319, 17, 17);
    view.defPosition("a2t", 28, 352, 17, 17);
    view.defPosition("b2t", 61, 352, 17, 17);
    view.defPosition("c2t", 94, 352, 17, 17);
    view.defPosition("d2t", 127, 352, 17, 17);
    view.defPosition("e2t", 160, 352, 17, 17);
    view.defPosition("f2t", 193, 352, 17, 17);
    view.defPosition("g2t", 226, 352, 17, 17);
    view.defPosition("h2t", 259, 352, 17, 17);
    view.defPosition("i2t", 292, 352, 17, 17);
    view.defPosition("j2t", 325, 352, 17, 17);
    view.defPosition("k2t", 358, 352, 17, 17);
    view.defPosition("l2t", 391, 352, 17, 17);
    view.defPosition("a1t", 28, 385, 17, 17);
    view.defPosition("b1t", 61, 385, 17, 17);
    view.defPosition("c1t", 94, 385, 17, 17);
    view.defPosition("d1t", 127, 385, 17, 17);
    view.defPosition("e1t", 160, 385, 17, 17);
    view.defPosition("f1t", 193, 385, 17, 17);
    view.defPosition("g1t", 226, 385, 17, 17);
    view.defPosition("h1t", 259, 385, 17, 17);
    view.defPosition("i1t", 292, 385, 17, 17);
    view.defPosition("j1t", 325, 385, 17, 17);
    view.defPosition("k1t", 358, 385, 17, 17);
    view.defPosition("l1t", 391, 385, 17, 17);
}
