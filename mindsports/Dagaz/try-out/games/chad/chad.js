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
    design.checkVersion("smart-moves", "false");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("show-blink", "false");
//    design.checkVersion("advisor-wait", "5");
	design.checkVersion("ko", "3draw");
    design.checkVersion("chad-invariant", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a12", [0, 1, 12, 0, 0, 13, 0, 0]);
    design.addPosition("b12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("c12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("d12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("e12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("f12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("g12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("h12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("i12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("j12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("k12", [-1, 1, 12, 0, 0, 13, 11, 0]);
    design.addPosition("l12", [-1, 0, 12, 0, 0, 0, 11, 0]);
    design.addPosition("a11", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k11", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l11", [-1, 0, 12, 0, -12, 0, 11, -13]);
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
    design.addPosition("a2", [0, 1, 12, -11, -12, 13, 0, 0]);
    design.addPosition("b2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("c2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("d2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("e2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("f2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("g2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("h2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("i2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("j2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("k2", [-1, 1, 12, -11, -12, 13, 11, -13]);
    design.addPosition("l2", [-1, 0, 12, 0, -12, 0, 11, -13]);
    design.addPosition("a1", [0, 1, 0, -11, -12, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("c1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("d1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("e1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("f1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("g1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("h1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("i1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("j1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("k1", [-1, 1, 0, -11, -12, 0, 0, -13]);
    design.addPosition("l1", [-1, 0, 0, 0, -12, 0, 0, -13]);

    design.addZone("my-wall-zone", 1, [74, 75, 76, 85, 89, 97, 101, 109, 113, 122, 123, 124]);
    design.addZone("my-wall-zone", 2, [19, 20, 21, 30, 34, 42, 46, 54, 58, 67, 68, 69]);
    design.addZone("enemy-wall-zone", 1, [19, 20, 21, 30, 34, 42, 46, 54, 58, 67, 68, 69]);
    design.addZone("enemy-wall-zone", 2, [74, 75, 76, 85, 89, 97, 101, 109, 113, 122, 123, 124]);
    design.addZone("my-castle-zone", 1, [86, 87, 88, 98, 99, 100, 110, 111, 112]);
    design.addZone("my-castle-zone", 2, [31, 32, 33, 43, 44, 45, 55, 56, 57]);
    design.addZone("enemy-castle-zone", 1, [31, 32, 33, 43, 44, 45, 55, 56, 57]);
    design.addZone("enemy-castle-zone", 2, [86, 87, 88, 98, 99, 100, 110, 111, 112]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.FORK,	4);
    design.addCommand(0, ZRF.PROMOTE,	1);	// Queen
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.JUMP,	4);
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-16);
    design.addCommand(0, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.LITERAL,	2);	// King
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	1);	// Queen
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.IN_ZONE,	1);	// enemy-wall-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	6);
    design.addCommand(1, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-13);
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	6);
    design.addCommand(1, ZRF.LITERAL,	2);	// King
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.PROMOTE,	1);	// Queen
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	2);	// my-castle-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.IN_ZONE,	2);	// my-castle-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-13);
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// my-wall-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-8);
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.LITERAL,	2);	// King
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.IN_ZONE,	1);	// enemy-wall-zone
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	6);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-13);
    design.addCommand(4, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// enemy-castle-zone
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	6);
    design.addCommand(4, ZRF.LITERAL,	2);	// King
    design.addCommand(4, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.IF,	6);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// my-castle-zone
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.IF,	6);
    design.addCommand(6, ZRF.IN_ZONE,	2);	// my-castle-zone
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end


    design.addPiece("Rook", 0, 50);
    design.addMove(0, 0, [4, 4], 0);
    design.addMove(0, 0, [1, 1], 0);
    design.addMove(0, 0, [2, 2], 0);
    design.addMove(0, 0, [0, 0], 0);
    design.addMove(0, 1, [4, 4], 0);
    design.addMove(0, 1, [1, 1], 0);
    design.addMove(0, 1, [2, 2], 0);
    design.addMove(0, 1, [0, 0], 0);
    design.addMove(0, 2, [4, 4], 0);
    design.addMove(0, 2, [1, 1], 0);
    design.addMove(0, 2, [2, 2], 0);
    design.addMove(0, 2, [0, 0], 0);

    design.addPiece("Queen", 1, 200);
    design.addMove(1, 3, [4, 4], 0);
    design.addMove(1, 3, [1, 1], 0);
    design.addMove(1, 3, [2, 2], 0);
    design.addMove(1, 3, [0, 0], 0);
    design.addMove(1, 3, [3, 3], 0);
    design.addMove(1, 3, [7, 7], 0);
    design.addMove(1, 3, [5, 5], 0);
    design.addMove(1, 3, [6, 6], 0);
    design.addMove(1, 4, [4, 4], 0);
    design.addMove(1, 4, [1, 1], 0);
    design.addMove(1, 4, [2, 2], 0);
    design.addMove(1, 4, [0, 0], 0);
    design.addMove(1, 4, [3, 3], 0);
    design.addMove(1, 4, [7, 7], 0);
    design.addMove(1, 4, [5, 5], 0);
    design.addMove(1, 4, [6, 6], 0);
    design.addMove(1, 2, [4, 4], 0);
    design.addMove(1, 2, [1, 1], 0);
    design.addMove(1, 2, [2, 2], 0);
    design.addMove(1, 2, [0, 0], 0);
    design.addMove(1, 2, [3, 3], 0);
    design.addMove(1, 2, [7, 7], 0);
    design.addMove(1, 2, [5, 5], 0);
    design.addMove(1, 2, [6, 6], 0);

    design.addPiece("King", 2, 5000);
    design.addMove(2, 5, [4], 0);
    design.addMove(2, 5, [1], 0);
    design.addMove(2, 5, [2], 0);
    design.addMove(2, 5, [0], 0);
    design.addMove(2, 5, [3], 0);
    design.addMove(2, 5, [7], 0);
    design.addMove(2, 5, [5], 0);
    design.addMove(2, 5, [6], 0);
    design.addMove(2, 6, [4, 3], 0);
    design.addMove(2, 6, [4, 7], 0);
    design.addMove(2, 6, [2, 5], 0);
    design.addMove(2, 6, [2, 6], 0);
    design.addMove(2, 6, [1, 3], 0);
    design.addMove(2, 6, [1, 5], 0);
    design.addMove(2, 6, [0, 7], 0);
    design.addMove(2, 6, [0, 6], 0);

    design.setup("White", "Rook", 86);
    design.setup("White", "Rook", 87);
    design.setup("White", "Rook", 88);
    design.setup("White", "Rook", 98);
    design.setup("White", "Rook", 100);
    design.setup("White", "Rook", 110);
    design.setup("White", "Rook", 111);
    design.setup("White", "Rook", 112);
    design.setup("White", "King", 99);
    design.setup("Black", "Rook", 31);
    design.setup("Black", "Rook", 32);
    design.setup("Black", "Rook", 33);
    design.setup("Black", "Rook", 43);
    design.setup("Black", "Rook", 45);
    design.setup("Black", "Rook", 55);
    design.setup("Black", "Rook", 56);
    design.setup("Black", "Rook", 57);
    design.setup("Black", "King", 44);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteRook", "White Rook");
    view.defPiece("BlackRook", "Black Rook");
    view.defPiece("WhiteQueen", "White Queen");
    view.defPiece("BlackQueen", "Black Queen");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("a12", 16, 7, 34, 34);
    view.defPosition("b12", 50, 7, 34, 34);
    view.defPosition("c12", 84, 7, 34, 34);
    view.defPosition("d12", 118, 7, 34, 34);
    view.defPosition("e12", 152, 7, 34, 34);
    view.defPosition("f12", 186, 7, 34, 34);
    view.defPosition("g12", 220, 7, 34, 34);
    view.defPosition("h12", 254, 7, 34, 34);
    view.defPosition("i12", 288, 7, 34, 34);
    view.defPosition("j12", 322, 7, 34, 34);
    view.defPosition("k12", 356, 7, 34, 34);
    view.defPosition("l12", 390, 7, 34, 34);
    view.defPosition("a11", 16, 41, 34, 34);
    view.defPosition("b11", 50, 41, 34, 34);
    view.defPosition("c11", 84, 41, 34, 34);
    view.defPosition("d11", 118, 41, 34, 34);
    view.defPosition("e11", 152, 41, 34, 34);
    view.defPosition("f11", 186, 41, 34, 34);
    view.defPosition("g11", 220, 41, 34, 34);
    view.defPosition("h11", 254, 41, 34, 34);
    view.defPosition("i11", 288, 41, 34, 34);
    view.defPosition("j11", 322, 41, 34, 34);
    view.defPosition("k11", 356, 41, 34, 34);
    view.defPosition("l11", 390, 41, 34, 34);
    view.defPosition("a10", 16, 75, 34, 34);
    view.defPosition("b10", 50, 75, 34, 34);
    view.defPosition("c10", 84, 75, 34, 34);
    view.defPosition("d10", 118, 75, 34, 34);
    view.defPosition("e10", 152, 75, 34, 34);
    view.defPosition("f10", 186, 75, 34, 34);
    view.defPosition("g10", 220, 75, 34, 34);
    view.defPosition("h10", 254, 75, 34, 34);
    view.defPosition("i10", 288, 75, 34, 34);
    view.defPosition("j10", 322, 75, 34, 34);
    view.defPosition("k10", 356, 75, 34, 34);
    view.defPosition("l10", 390, 75, 34, 34);
    view.defPosition("a9", 16, 109, 34, 34);
    view.defPosition("b9", 50, 109, 34, 34);
    view.defPosition("c9", 84, 109, 34, 34);
    view.defPosition("d9", 118, 109, 34, 34);
    view.defPosition("e9", 152, 109, 34, 34);
    view.defPosition("f9", 186, 109, 34, 34);
    view.defPosition("g9", 220, 109, 34, 34);
    view.defPosition("h9", 254, 109, 34, 34);
    view.defPosition("i9", 288, 109, 34, 34);
    view.defPosition("j9", 322, 109, 34, 34);
    view.defPosition("k9", 356, 109, 34, 34);
    view.defPosition("l9", 390, 109, 34, 34);
    view.defPosition("a8", 16, 143, 34, 34);
    view.defPosition("b8", 50, 143, 34, 34);
    view.defPosition("c8", 84, 143, 34, 34);
    view.defPosition("d8", 118, 143, 34, 34);
    view.defPosition("e8", 152, 143, 34, 34);
    view.defPosition("f8", 186, 143, 34, 34);
    view.defPosition("g8", 220, 143, 34, 34);
    view.defPosition("h8", 254, 143, 34, 34);
    view.defPosition("i8", 288, 143, 34, 34);
    view.defPosition("j8", 322, 143, 34, 34);
    view.defPosition("k8", 356, 143, 34, 34);
    view.defPosition("l8", 390, 143, 34, 34);
    view.defPosition("a7", 16, 177, 34, 34);
    view.defPosition("b7", 50, 177, 34, 34);
    view.defPosition("c7", 84, 177, 34, 34);
    view.defPosition("d7", 118, 177, 34, 34);
    view.defPosition("e7", 152, 177, 34, 34);
    view.defPosition("f7", 186, 177, 34, 34);
    view.defPosition("g7", 220, 177, 34, 34);
    view.defPosition("h7", 254, 177, 34, 34);
    view.defPosition("i7", 288, 177, 34, 34);
    view.defPosition("j7", 322, 177, 34, 34);
    view.defPosition("k7", 356, 177, 34, 34);
    view.defPosition("l7", 390, 177, 34, 34);
    view.defPosition("a6", 16, 211, 34, 34);
    view.defPosition("b6", 50, 211, 34, 34);
    view.defPosition("c6", 84, 211, 34, 34);
    view.defPosition("d6", 118, 211, 34, 34);
    view.defPosition("e6", 152, 211, 34, 34);
    view.defPosition("f6", 186, 211, 34, 34);
    view.defPosition("g6", 220, 211, 34, 34);
    view.defPosition("h6", 254, 211, 34, 34);
    view.defPosition("i6", 288, 211, 34, 34);
    view.defPosition("j6", 322, 211, 34, 34);
    view.defPosition("k6", 356, 211, 34, 34);
    view.defPosition("l6", 390, 211, 34, 34);
    view.defPosition("a5", 16, 245, 34, 34);
    view.defPosition("b5", 50, 245, 34, 34);
    view.defPosition("c5", 84, 245, 34, 34);
    view.defPosition("d5", 118, 245, 34, 34);
    view.defPosition("e5", 152, 245, 34, 34);
    view.defPosition("f5", 186, 245, 34, 34);
    view.defPosition("g5", 220, 245, 34, 34);
    view.defPosition("h5", 254, 245, 34, 34);
    view.defPosition("i5", 288, 245, 34, 34);
    view.defPosition("j5", 322, 245, 34, 34);
    view.defPosition("k5", 356, 245, 34, 34);
    view.defPosition("l5", 390, 245, 34, 34);
    view.defPosition("a4", 16, 279, 34, 34);
    view.defPosition("b4", 50, 279, 34, 34);
    view.defPosition("c4", 84, 279, 34, 34);
    view.defPosition("d4", 118, 279, 34, 34);
    view.defPosition("e4", 152, 279, 34, 34);
    view.defPosition("f4", 186, 279, 34, 34);
    view.defPosition("g4", 220, 279, 34, 34);
    view.defPosition("h4", 254, 279, 34, 34);
    view.defPosition("i4", 288, 279, 34, 34);
    view.defPosition("j4", 322, 279, 34, 34);
    view.defPosition("k4", 356, 279, 34, 34);
    view.defPosition("l4", 390, 279, 34, 34);
    view.defPosition("a3", 16, 313, 34, 34);
    view.defPosition("b3", 50, 313, 34, 34);
    view.defPosition("c3", 84, 313, 34, 34);
    view.defPosition("d3", 118, 313, 34, 34);
    view.defPosition("e3", 152, 313, 34, 34);
    view.defPosition("f3", 186, 313, 34, 34);
    view.defPosition("g3", 220, 313, 34, 34);
    view.defPosition("h3", 254, 313, 34, 34);
    view.defPosition("i3", 288, 313, 34, 34);
    view.defPosition("j3", 322, 313, 34, 34);
    view.defPosition("k3", 356, 313, 34, 34);
    view.defPosition("l3", 390, 313, 34, 34);
    view.defPosition("a2", 16, 347, 34, 34);
    view.defPosition("b2", 50, 347, 34, 34);
    view.defPosition("c2", 84, 347, 34, 34);
    view.defPosition("d2", 118, 347, 34, 34);
    view.defPosition("e2", 152, 347, 34, 34);
    view.defPosition("f2", 186, 347, 34, 34);
    view.defPosition("g2", 220, 347, 34, 34);
    view.defPosition("h2", 254, 347, 34, 34);
    view.defPosition("i2", 288, 347, 34, 34);
    view.defPosition("j2", 322, 347, 34, 34);
    view.defPosition("k2", 356, 347, 34, 34);
    view.defPosition("l2", 390, 347, 34, 34);
    view.defPosition("a1", 16, 381, 34, 34);
    view.defPosition("b1", 50, 381, 34, 34);
    view.defPosition("c1", 84, 381, 34, 34);
    view.defPosition("d1", 118, 381, 34, 34);
    view.defPosition("e1", 152, 381, 34, 34);
    view.defPosition("f1", 186, 381, 34, 34);
    view.defPosition("g1", 220, 381, 34, 34);
    view.defPosition("h1", 254, 381, 34, 34);
    view.defPosition("i1", 288, 381, 34, 34);
    view.defPosition("j1", 322, 381, 34, 34);
    view.defPosition("k1", 356, 381, 34, 34);
    view.defPosition("l1", 390, 381, 34, 34);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "King");
}
