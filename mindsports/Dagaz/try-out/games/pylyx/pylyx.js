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
    design.checkVersion("zrf-compatible", "true");		//	catching non-prioritized move-types
//    design.checkVersion("include-off-pieces", "true");
    design.checkVersion("pylyx-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a12", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("c12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("d12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("e12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("f12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("g12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("h12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("i12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("j12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("k12", [-1, 0, 12, 0, 0, 13, 11, 0]);
    design.addPosition("l12", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 1, 12, -11, 0, 13, 0, 0]);
    design.addPosition("b11", [-1, 1, 12, -11, -12, 13, 11, 0]);
    design.addPosition("c11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k11", [-1, 1, 12, 0, -12, 13, 11, -13]);
    design.addPosition("l11", [-1, 0, 12, 0, 0, 0, 11, -13]);
    design.addPosition("a10", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k10", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l10", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a9", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k9", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l9", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a8", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k8", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l8", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a7", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k7", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l7", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a6", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k6", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l6", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a5", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k5", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l5", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a4", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k4", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l4", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a3", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k3", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l3", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a2", [0, 1, 0, -11, -12, 13, 0, 0]);
    design.addPosition("b2", [-1, 1, 12, -11, -12, 13, 0, -13]);
    design.addPosition("c2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k2", [-1, 1, 12, -11, -12, 0, 11, -13]);
    design.addPosition("l2", [-1, 0, 0, 0, -12, 0, 11, -13]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b1", [0, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("c1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("d1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("e1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("f1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("g1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("h1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("i1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("j1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("k1", [-1, 0, 0, -11, -12, 0, 0, -13]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0, 0, 0]);

	Dagaz.Model.addPopupPositions( design, [0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("fringe-zone", 1, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 23, 24, 35, 36, 47, 48, 59, 60, 71, 72, 83, 84, 95, 96, 107, 108, 119, 120, 131, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142]);
    design.addZone("fringe-zone", 2, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 23, 24, 35, 36, 47, 48, 59, 60, 71, 72, 83, 84, 95, 96, 107, 108, 119, 120, 131, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-8);
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// fringe-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	6);	// mark
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.IN_ZONE,	0);	// fringe-zone
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-7);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.FUNCTION,	6);	// mark
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.IN_ZONE,	0);	// fringe-zone
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-7);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.FUNCTION,	6);	// mark
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.IN_ZONE,	0);	// fringe-zone
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-7);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.FUNCTION,	6);	// mark
    design.addCommand(1, ZRF.PARAM,	6);	// $7
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.IN_ZONE,	0);	// fringe-zone
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	7);	// $8
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-7);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	8);
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Man
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-9);
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	8);
    design.addCommand(3, ZRF.FORK,	4);
    design.addCommand(3, ZRF.PROMOTE,	1);	// Man2
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-9);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	8);
    design.addCommand(4, ZRF.FORK,	4);
    design.addCommand(4, ZRF.PROMOTE,	2);	// Man3
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-9);
    design.addCommand(4, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// drop-type

    design.addPiece("Man", 0);
    design.addDrop(0, 1, [4, 4, 2, 2, 1, 1, 0, 0], 0);	//	drop-type
    design.addMove(0, 0, [7, 7], 1);					//	all-type
    design.addMove(0, 0, [6, 6], 1);
    design.addMove(0, 0, [3, 3], 1);
    design.addMove(0, 0, [5, 5], 1);

    design.addPiece("Man2", 1);
    design.addMove(1, 0, [4, 4], 1);					//	all-type
    design.addMove(1, 0, [2, 2], 1);
    design.addMove(1, 0, [1, 1], 1);
    design.addMove(1, 0, [0, 0], 1);
    design.addMove(1, 2, [7, 7], 2);					//	top1-type
    design.addMove(1, 2, [6, 6], 2);
    design.addMove(1, 2, [3, 3], 2);
    design.addMove(1, 2, [5, 5], 2);

    design.addPiece("Man3", 2);
    design.addMove(2, 0, [4, 4], 1);					//	all-type
    design.addMove(2, 0, [2, 2], 1);
    design.addMove(2, 0, [1, 1], 1);
    design.addMove(2, 0, [0, 0], 1);
    design.addMove(2, 0, [7, 7], 1);
    design.addMove(2, 0, [6, 6], 1);
    design.addMove(2, 0, [3, 3], 1);
    design.addMove(2, 0, [5, 5], 1);
    design.addMove(2, 2, [7, 7], 2);					//	top1-type
    design.addMove(2, 2, [6, 6], 2);
    design.addMove(2, 2, [3, 3], 2);
    design.addMove(2, 2, [5, 5], 2);
    design.addMove(2, 3, [4, 4], 3);					//	top2-type
    design.addMove(2, 3, [2, 2], 3);
    design.addMove(2, 3, [1, 1], 3);
    design.addMove(2, 3, [0, 0], 3);

    design.addPiece("Man4", 3);
    design.addMove(3, 2, [7, 7], 2);					//	top1-type
    design.addMove(3, 2, [6, 6], 2);
    design.addMove(3, 2, [3, 3], 2);
    design.addMove(3, 2, [5, 5], 2);
    design.addMove(3, 3, [4, 4], 3);					//	top2-type
    design.addMove(3, 3, [2, 2], 3);
    design.addMove(3, 3, [1, 1], 3);
    design.addMove(3, 3, [0, 0], 3);
    design.addMove(3, 4, [4, 4], 4);					//	top4-type
    design.addMove(3, 4, [2, 2], 4);
    design.addMove(3, 4, [1, 1], 4);
    design.addMove(3, 4, [0, 0], 4);
    design.addMove(3, 4, [7, 7], 4);
    design.addMove(3, 4, [6, 6], 4);
    design.addMove(3, 4, [3, 3], 4);
    design.addMove(3, 4, [5, 5], 4);

    design.addPiece("Man5", 4);
    design.addMove(4, 2, [7, 7], 2);
    design.addMove(4, 2, [6, 6], 2);
    design.addMove(4, 2, [3, 3], 2);
    design.addMove(4, 2, [5, 5], 2);
    design.addMove(4, 3, [4, 4], 3);
    design.addMove(4, 3, [2, 2], 3);
    design.addMove(4, 3, [1, 1], 3);
    design.addMove(4, 3, [0, 0], 3);
    design.addMove(4, 4, [4, 4], 4);
    design.addMove(4, 4, [2, 2], 4);
    design.addMove(4, 4, [1, 1], 4);
    design.addMove(4, 4, [0, 0], 4);
    design.addMove(4, 4, [7, 7], 4);
    design.addMove(4, 4, [6, 6], 4);
    design.addMove(4, 4, [3, 3], 4);
    design.addMove(4, 4, [5, 5], 4);

    design.addPiece("Man6", 5);
    design.addMove(5, 2, [7, 7], 2);
    design.addMove(5, 2, [6, 6], 2);
    design.addMove(5, 2, [3, 3], 2);
    design.addMove(5, 2, [5, 5], 2);
    design.addMove(5, 3, [4, 4], 3);
    design.addMove(5, 3, [2, 2], 3);
    design.addMove(5, 3, [1, 1], 3);
    design.addMove(5, 3, [0, 0], 3);
    design.addMove(5, 4, [4, 4], 4);
    design.addMove(5, 4, [2, 2], 4);
    design.addMove(5, 4, [1, 1], 4);
    design.addMove(5, 4, [0, 0], 4);
    design.addMove(5, 4, [7, 7], 4);
    design.addMove(5, 4, [6, 6], 4);
    design.addMove(5, 4, [3, 3], 4);
    design.addMove(5, 4, [5, 5], 4);

    design.addPiece("Man7", 6);
    design.addMove(6, 2, [7, 7], 2);
    design.addMove(6, 2, [6, 6], 2);
    design.addMove(6, 2, [3, 3], 2);
    design.addMove(6, 2, [5, 5], 2);
    design.addMove(6, 3, [4, 4], 3);
    design.addMove(6, 3, [2, 2], 3);
    design.addMove(6, 3, [1, 1], 3);
    design.addMove(6, 3, [0, 0], 3);
    design.addMove(6, 4, [4, 4], 4);
    design.addMove(6, 4, [2, 2], 4);
    design.addMove(6, 4, [1, 1], 4);
    design.addMove(6, 4, [0, 0], 4);
    design.addMove(6, 4, [7, 7], 4);
    design.addMove(6, 4, [6, 6], 4);
    design.addMove(6, 4, [3, 3], 4);
    design.addMove(6, 4, [5, 5], 4);

    design.addPiece("Man8", 7);
    design.addMove(7, 2, [7, 7], 2);
    design.addMove(7, 2, [6, 6], 2);
    design.addMove(7, 2, [3, 3], 2);
    design.addMove(7, 2, [5, 5], 2);
    design.addMove(7, 3, [4, 4], 3);
    design.addMove(7, 3, [2, 2], 3);
    design.addMove(7, 3, [1, 1], 3);
    design.addMove(7, 3, [0, 0], 3);
    design.addMove(7, 4, [4, 4], 4);
    design.addMove(7, 4, [2, 2], 4);
    design.addMove(7, 4, [1, 1], 4);
    design.addMove(7, 4, [0, 0], 4);
    design.addMove(7, 4, [7, 7], 4);
    design.addMove(7, 4, [6, 6], 4);
    design.addMove(7, 4, [3, 3], 4);
    design.addMove(7, 4, [5, 5], 4);

    design.addPiece("Man9", 8);
    design.addMove(8, 2, [7, 7], 2);
    design.addMove(8, 2, [6, 6], 2);
    design.addMove(8, 2, [3, 3], 2);
    design.addMove(8, 2, [5, 5], 2);
    design.addMove(8, 3, [4, 4], 3);
    design.addMove(8, 3, [2, 2], 3);
    design.addMove(8, 3, [1, 1], 3);
    design.addMove(8, 3, [0, 0], 3);
    design.addMove(8, 4, [4, 4], 4);
    design.addMove(8, 4, [2, 2], 4);
    design.addMove(8, 4, [1, 1], 4);
    design.addMove(8, 4, [0, 0], 4);
    design.addMove(8, 4, [7, 7], 4);
    design.addMove(8, 4, [6, 6], 4);
    design.addMove(8, 4, [3, 3], 4);
    design.addMove(8, 4, [5, 5], 4);

    design.addPiece("Man10", 9);

    design.reserve("White", "Man", 10);
    design.reserve("Black", "Man", 10);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteMan2", "White Man2");
    view.defPiece("BlackMan2", "Black Man2");
    view.defPiece("WhiteMan3", "White Man3");
    view.defPiece("BlackMan3", "Black Man3");
    view.defPiece("WhiteMan4", "White Man4");
    view.defPiece("BlackMan4", "Black Man4");
    view.defPiece("WhiteMan5", "White Man5");
    view.defPiece("BlackMan5", "Black Man5");
    view.defPiece("WhiteMan6", "White Man6");
    view.defPiece("BlackMan6", "Black Man6");
    view.defPiece("WhiteMan7", "White Man7");
    view.defPiece("BlackMan7", "Black Man7");
    view.defPiece("WhiteMan8", "White Man8");
    view.defPiece("BlackMan8", "Black Man8");
    view.defPiece("WhiteMan9", "White Man9");
    view.defPiece("BlackMan9", "Black Man9");
    view.defPiece("WhiteMan10", "White Man10");
    view.defPiece("BlackMan10", "Black Man10");
 
    view.defPosition("a12", 21, 15, 33, 33);
    view.defPosition("b12", 54, 15, 33, 33);
    view.defPosition("c12", 87, 15, 33, 33);
    view.defPosition("d12", 120, 15, 33, 33);
    view.defPosition("e12", 153, 15, 33, 33);
    view.defPosition("f12", 186, 15, 33, 33);
    view.defPosition("g12", 219, 15, 33, 33);
    view.defPosition("h12", 252, 15, 33, 33);
    view.defPosition("i12", 285, 15, 33, 33);
    view.defPosition("j12", 318, 15, 33, 33);
    view.defPosition("k12", 351, 15, 33, 33);
    view.defPosition("l12", 384, 15, 33, 33);
    view.defPosition("a11", 21, 48, 33, 33);
    view.defPosition("b11", 54, 48, 33, 33);
    view.defPosition("c11", 87, 48, 33, 33);
    view.defPosition("d11", 120, 48, 33, 33);
    view.defPosition("e11", 153, 48, 33, 33);
    view.defPosition("f11", 186, 48, 33, 33);
    view.defPosition("g11", 219, 48, 33, 33);
    view.defPosition("h11", 252, 48, 33, 33);
    view.defPosition("i11", 285, 48, 33, 33);
    view.defPosition("j11", 318, 48, 33, 33);
    view.defPosition("k11", 351, 48, 33, 33);
    view.defPosition("l11", 384, 48, 33, 33);
    view.defPosition("a10", 21, 81, 33, 33);
    view.defPosition("b10", 54, 81, 33, 33);
    view.defPosition("c10", 87, 81, 33, 33);
    view.defPosition("d10", 120, 81, 33, 33);
    view.defPosition("e10", 153, 81, 33, 33);
    view.defPosition("f10", 186, 81, 33, 33);
    view.defPosition("g10", 219, 81, 33, 33);
    view.defPosition("h10", 252, 81, 33, 33);
    view.defPosition("i10", 285, 81, 33, 33);
    view.defPosition("j10", 318, 81, 33, 33);
    view.defPosition("k10", 351, 81, 33, 33);
    view.defPosition("l10", 384, 81, 33, 33);
    view.defPosition("a9", 21, 114, 33, 33);
    view.defPosition("b9", 54, 114, 33, 33);
    view.defPosition("c9", 87, 114, 33, 33);
    view.defPosition("d9", 120, 114, 33, 33);
    view.defPosition("e9", 153, 114, 33, 33);
    view.defPosition("f9", 186, 114, 33, 33);
    view.defPosition("g9", 219, 114, 33, 33);
    view.defPosition("h9", 252, 114, 33, 33);
    view.defPosition("i9", 285, 114, 33, 33);
    view.defPosition("j9", 318, 114, 33, 33);
    view.defPosition("k9", 351, 114, 33, 33);
    view.defPosition("l9", 384, 114, 33, 33);
    view.defPosition("a8", 21, 147, 33, 33);
    view.defPosition("b8", 54, 147, 33, 33);
    view.defPosition("c8", 87, 147, 33, 33);
    view.defPosition("d8", 120, 147, 33, 33);
    view.defPosition("e8", 153, 147, 33, 33);
    view.defPosition("f8", 186, 147, 33, 33);
    view.defPosition("g8", 219, 147, 33, 33);
    view.defPosition("h8", 252, 147, 33, 33);
    view.defPosition("i8", 285, 147, 33, 33);
    view.defPosition("j8", 318, 147, 33, 33);
    view.defPosition("k8", 351, 147, 33, 33);
    view.defPosition("l8", 384, 147, 33, 33);
    view.defPosition("a7", 21, 180, 33, 33);
    view.defPosition("b7", 54, 180, 33, 33);
    view.defPosition("c7", 87, 180, 33, 33);
    view.defPosition("d7", 120, 180, 33, 33);
    view.defPosition("e7", 153, 180, 33, 33);
    view.defPosition("f7", 186, 180, 33, 33);
    view.defPosition("g7", 219, 180, 33, 33);
    view.defPosition("h7", 252, 180, 33, 33);
    view.defPosition("i7", 285, 180, 33, 33);
    view.defPosition("j7", 318, 180, 33, 33);
    view.defPosition("k7", 351, 180, 33, 33);
    view.defPosition("l7", 384, 180, 33, 33);
    view.defPosition("a6", 21, 213, 33, 33);
    view.defPosition("b6", 54, 213, 33, 33);
    view.defPosition("c6", 87, 213, 33, 33);
    view.defPosition("d6", 120, 213, 33, 33);
    view.defPosition("e6", 153, 213, 33, 33);
    view.defPosition("f6", 186, 213, 33, 33);
    view.defPosition("g6", 219, 213, 33, 33);
    view.defPosition("h6", 252, 213, 33, 33);
    view.defPosition("i6", 285, 213, 33, 33);
    view.defPosition("j6", 318, 213, 33, 33);
    view.defPosition("k6", 351, 213, 33, 33);
    view.defPosition("l6", 384, 213, 33, 33);
    view.defPosition("a5", 21, 246, 33, 33);
    view.defPosition("b5", 54, 246, 33, 33);
    view.defPosition("c5", 87, 246, 33, 33);
    view.defPosition("d5", 120, 246, 33, 33);
    view.defPosition("e5", 153, 246, 33, 33);
    view.defPosition("f5", 186, 246, 33, 33);
    view.defPosition("g5", 219, 246, 33, 33);
    view.defPosition("h5", 252, 246, 33, 33);
    view.defPosition("i5", 285, 246, 33, 33);
    view.defPosition("j5", 318, 246, 33, 33);
    view.defPosition("k5", 351, 246, 33, 33);
    view.defPosition("l5", 384, 246, 33, 33);
    view.defPosition("a4", 21, 279, 33, 33);
    view.defPosition("b4", 54, 279, 33, 33);
    view.defPosition("c4", 87, 279, 33, 33);
    view.defPosition("d4", 120, 279, 33, 33);
    view.defPosition("e4", 153, 279, 33, 33);
    view.defPosition("f4", 186, 279, 33, 33);
    view.defPosition("g4", 219, 279, 33, 33);
    view.defPosition("h4", 252, 279, 33, 33);
    view.defPosition("i4", 285, 279, 33, 33);
    view.defPosition("j4", 318, 279, 33, 33);
    view.defPosition("k4", 351, 279, 33, 33);
    view.defPosition("l4", 384, 279, 33, 33);
    view.defPosition("a3", 21, 312, 33, 33);
    view.defPosition("b3", 54, 312, 33, 33);
    view.defPosition("c3", 87, 312, 33, 33);
    view.defPosition("d3", 120, 312, 33, 33);
    view.defPosition("e3", 153, 312, 33, 33);
    view.defPosition("f3", 186, 312, 33, 33);
    view.defPosition("g3", 219, 312, 33, 33);
    view.defPosition("h3", 252, 312, 33, 33);
    view.defPosition("i3", 285, 312, 33, 33);
    view.defPosition("j3", 318, 312, 33, 33);
    view.defPosition("k3", 351, 312, 33, 33);
    view.defPosition("l3", 384, 312, 33, 33);
    view.defPosition("a2", 21, 345, 33, 33);
    view.defPosition("b2", 54, 345, 33, 33);
    view.defPosition("c2", 87, 345, 33, 33);
    view.defPosition("d2", 120, 345, 33, 33);
    view.defPosition("e2", 153, 345, 33, 33);
    view.defPosition("f2", 186, 345, 33, 33);
    view.defPosition("g2", 219, 345, 33, 33);
    view.defPosition("h2", 252, 345, 33, 33);
    view.defPosition("i2", 285, 345, 33, 33);
    view.defPosition("j2", 318, 345, 33, 33);
    view.defPosition("k2", 351, 345, 33, 33);
    view.defPosition("l2", 384, 345, 33, 33);
    view.defPosition("a1", 21, 378, 33, 33);
    view.defPosition("b1", 54, 378, 33, 33);
    view.defPosition("c1", 87, 378, 33, 33);
    view.defPosition("d1", 120, 378, 33, 33);
    view.defPosition("e1", 153, 378, 33, 33);
    view.defPosition("f1", 186, 378, 33, 33);
    view.defPosition("g1", 219, 378, 33, 33);
    view.defPosition("h1", 252, 378, 33, 33);
    view.defPosition("i1", 285, 378, 33, 33);
    view.defPosition("j1", 318, 378, 33, 33);
    view.defPosition("k1", 351, 378, 33, 33);
    view.defPosition("l1", 384, 378, 33, 33);

	Dagaz.Model.defPopups( view);
}
