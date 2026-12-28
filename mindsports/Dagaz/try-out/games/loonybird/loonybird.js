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
	if (!_.isUndefined( Dagaz.Model.allow3foldKo)) design.checkVersion("ko", "3draw");
    design.checkVersion("loonybird-promotion", "true");
    design.checkVersion("loonybird-invariant", "true");
    design.checkVersion("loonybird-extension", "true");
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");
//    design.checkVersion("advisor-wait", "5");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("wr");
    design.addDirection("br");
    design.addDirection("nx");
    design.addDirection("wpr");
    design.addDirection("bpr");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5, 8, 9, 10, 11, 12]);
    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5, 9, 8, 10, 12, 11]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("Y8", [0, 0, 9, 0, 0, 10, 0, 0, 0, 9, 0, 10, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g8", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("Z8", [0, 0, 9, 0, 0, 0, 8, 0, 0, 0, 0, 0, 56]);
    design.addPosition("Y7", [0, 1, 9, 0, -9, 10, 0, 0, 0, 9, 0, 1, 0]);
    design.addPosition("a7", [-1, 1, 9, 0, 0, 10, 8, -10, 70, -10, 55, 1, 0]);
    design.addPosition("b7", [-1, 1, 9, 0, 0, 10, 8, 0, 69, -11, 55, 1, 0]);
    design.addPosition("c7", [-1, 1, 9, 0, 0, 10, 8, 0, 68, -12, 55, 1, 0]);
    design.addPosition("d7", [-1, 1, 9, 0, 0, 10, 8, 0, 67, -13, 55, 1, 0]);
    design.addPosition("e7", [-1, 1, 9, 0, 0, 10, 8, 0, 66, -14, 55, 1, 0]);
    design.addPosition("f7", [-1, 1, 9, 0, 0, 10, 8, 0, 65, -15, 55, 1, 0]);
    design.addPosition("g7", [-1, 1, 9, -8, 0, 10, 8, 0, 64, -16, 0, 0, 0]);
    design.addPosition("Z7", [-1, 0, 9, 0, -9, 0, 8, 0, -9, 0, 0, 0, 47]);
    design.addPosition("Y6", [0, 1, 9, -8, -9, 10, 0, 0, 0, 9, 0, -8, 0]);
    design.addPosition("a6", [-1, 1, 9, -8, -9, 10, 8, -10, 61, -19, -9, 0, 0]);
    design.addPosition("b6", [-1, 1, 9, -8, -9, 10, 8, -10, 60, -20, -9, 0, 0]);
    design.addPosition("c6", [-1, 1, 9, -8, -9, 10, 8, -10, 59, -21, -9, 0, 0]);
    design.addPosition("d6", [-1, 1, 9, -8, -9, 10, 8, -10, 58, -22, -9, 0, 0]);
    design.addPosition("e6", [-1, 1, 9, -8, -9, 10, 8, -10, 57, -23, -9, 0, 0]);
    design.addPosition("f6", [-1, 1, 9, -8, -9, 10, 8, -10, 56, -24, -9, 0, 0]);
    design.addPosition("g6", [-1, 1, 9, -8, -9, 10, 8, -10, 55, -25, -9, 0, 0]);
    design.addPosition("Z6", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 0, 0, 0, 38]);
    design.addPosition("Y5", [0, 1, 9, -8, -9, 10, 0, 0, 0, 9, 0, -17, 0]);
    design.addPosition("a5", [-1, 1, 9, -8, -9, 10, 8, -10, 52, -28, -9, 0, 0]);
    design.addPosition("b5", [-1, 1, 9, -8, -9, 10, 8, -10, 51, -29, -9, 0, 0]);
    design.addPosition("c5", [-1, 1, 9, -8, -9, 10, 8, -10, 50, -30, -9, 0, 0]);
    design.addPosition("d5", [-1, 1, 9, -8, -9, 10, 8, -10, 49, -31, -9, 0, 0]);
    design.addPosition("e5", [-1, 1, 9, -8, -9, 10, 8, -10, 48, -32, -9, 0, 0]);
    design.addPosition("f5", [-1, 1, 9, -8, -9, 10, 8, -10, 47, -33, -9, 0, 0]);
    design.addPosition("g5", [-1, 1, 9, -8, -9, 10, 8, -10, 46, -34, -9, 0, 0]);
    design.addPosition("Z5", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 0, 0, 0, 29]);
    design.addPosition("Y4", [0, 1, 9, -8, -9, 10, 0, 0, 0, 9, 0, -26, 0]);
    design.addPosition("a4", [-1, 1, 9, -8, -9, 10, 8, -10, 43, -37, -9, 0, 0]);
    design.addPosition("b4", [-1, 1, 9, -8, -9, 10, 8, -10, 42, -38, -9, 0, 0]);
    design.addPosition("c4", [-1, 1, 9, -8, -9, 10, 8, -10, 41, -39, -9, 0, 0]);
    design.addPosition("d4", [-1, 1, 9, -8, -9, 10, 8, -10, 40, -40, -9, 0, 0]);
    design.addPosition("e4", [-1, 1, 9, -8, -9, 10, 8, -10, 39, -41, -9, 0, 0]);
    design.addPosition("f4", [-1, 1, 9, -8, -9, 10, 8, -10, 38, -42, -9, 0, 0]);
    design.addPosition("g4", [-1, 1, 9, -8, -9, 10, 8, -10, 37, -43, -9, 0, 0]);
    design.addPosition("Z4", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 0, 0, 0, 20]);
    design.addPosition("Y3", [0, 1, 9, -8, -9, 10, 0, 0, 0, 9, 0, -35, 0]);
    design.addPosition("a3", [-1, 1, 9, -8, -9, 10, 8, -10, 34, -46, -9, 0, 0]);
    design.addPosition("b3", [-1, 1, 9, -8, -9, 10, 8, -10, 33, -47, -9, 0, 0]);
    design.addPosition("c3", [-1, 1, 9, -8, -9, 10, 8, -10, 32, -48, -9, 0, 0]);
    design.addPosition("d3", [-1, 1, 9, -8, -9, 10, 8, -10, 31, -49, -9, 0, 0]);
    design.addPosition("e3", [-1, 1, 9, -8, -9, 10, 8, -10, 30, -50, -9, 0, 0]);
    design.addPosition("f3", [-1, 1, 9, -8, -9, 10, 8, -10, 29, -51, -9, 0, 0]);
    design.addPosition("g3", [-1, 1, 9, -8, -9, 10, 8, -10, 28, -52, -9, 0, 0]);
    design.addPosition("Z3", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 0, 0, 0, 11]);
    design.addPosition("Y2", [0, 1, 9, -8, -9, 10, 0, 0, 0, 9, 0, -44, 0]);
    design.addPosition("a2", [-1, 1, 9, -8, -9, 10, 8, -10, 25, -55, -9, 0, 0]);
    design.addPosition("b2", [-1, 1, 9, -8, -9, 10, 8, -10, 24, -56, -9, 0, 0]);
    design.addPosition("c2", [-1, 1, 9, -8, -9, 10, 8, -10, 23, -57, -9, 0, 0]);
    design.addPosition("d2", [-1, 1, 9, -8, -9, 10, 8, -10, 22, -58, -9, 0, 0]);
    design.addPosition("e2", [-1, 1, 9, -8, -9, 10, 8, -10, 21, -59, -9, 0, 0]);
    design.addPosition("f2", [-1, 1, 9, -8, -9, 10, 8, -10, 20, -60, -9, 0, 0]);
    design.addPosition("g2", [-1, 1, 9, -8, -9, 10, 8, -10, 19, -61, -9, 0, 0]);
    design.addPosition("Z2", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 0, 0, 0, 2]);
    design.addPosition("Y1", [0, 1, 9, -8, -9, 0, 0, 0, 0, 9, 0, -53, 0]);
    design.addPosition("a1", [-1, 1, 0, -8, -9, 0, 8, -10, 16, -64, -9, 0, 1]);
    design.addPosition("b1", [-1, 1, 0, -8, -9, 0, 0, -10, 15, -65, -9, 0, 1]);
    design.addPosition("c1", [-1, 1, 0, -8, -9, 0, 0, -10, 14, -66, -9, 0, 1]);
    design.addPosition("d1", [-1, 1, 0, -8, -9, 0, 0, -10, 13, -67, -9, 0, 1]);
    design.addPosition("e1", [-1, 1, 0, -8, -9, 0, 0, -10, 12, -68, -9, 0, 1]);
    design.addPosition("f1", [-1, 1, 0, -8, -9, 0, 0, -10, 11, -69, -9, 0, 1]);
    design.addPosition("g1", [-1, 1, 0, -8, -9, 10, 0, -10, 10, -70, -9, 0, 0]);
    design.addPosition("Z1", [-1, 0, 9, 0, -9, 0, 0, -10, -9, 0, 0, 0, -7]);
    design.addPosition("Y0", [0, 0, 0, -8, -9, 0, 0, 0, 0, 0, 0, -62, 0]);
    design.addPosition("a0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g0", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("Z0", [0, 0, 0, 0, -9, 0, 0, -10, -9, 0, 0, 0, -16]);

    design.addZone("last-rank", 1, [10, 11, 12, 13, 14, 15, 16]);
    design.addZone("last-rank", 2, [64, 65, 66, 67, 68, 69, 70]);
    design.addZone("play-zone", 1, [10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 37, 38, 39, 40, 41, 42, 43, 46, 47, 48, 49, 50, 51, 52, 55, 56, 57, 58, 59, 60, 61, 64, 65, 66, 67, 68, 69, 70]);
    design.addZone("play-zone", 2, [10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 37, 38, 39, 40, 41, 42, 43, 46, 47, 48, 49, 50, 51, 52, 55, 56, 57, 58, 59, 60, 61, 64, 65, 66, 67, 68, 69, 70]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	4);	// BishopRook
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	6);
    design.addCommand(1, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.PROMOTE,	4);	// BishopRook
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-13);
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	21);	// position
    design.addCommand(4, ZRF.PARAM,	1);	// true
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	10);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	2);	// $3
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-11);
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	7);
    design.addCommand(5, ZRF.LITERAL,	0);	// Pawn
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-14);
    design.addCommand(5, ZRF.LITERAL,	0);	// Pawn
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	2);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	6);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	7);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-16);
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.PARAM,	0);	// $1
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.PARAM,	1);	// $2
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	6);
    design.addCommand(7, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	3);
    design.addCommand(7, ZRF.LITERAL,	1);	// true
    design.addCommand(7, ZRF.JUMP,	2);
    design.addCommand(7, ZRF.LITERAL,	0);	// false
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	0);	// $1
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.IF,	6);
    design.addCommand(8, ZRF.IN_ZONE,	1);	// play-zone
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	3);
    design.addCommand(8, ZRF.LITERAL,	1);	// true
    design.addCommand(8, ZRF.JUMP,	2);
    design.addCommand(8, ZRF.LITERAL,	0);	// false
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// drop-promote-type
    design.addPriority(1);			// normal-type

    design.addPiece("Pawn", 0, 100);
    design.addMove(0, 0, [4], 1);
    design.addMove(0, 1, [7], 1);
    design.addMove(0, 1, [3], 1);

    design.addPiece("KnightBishop", 1, 500);
    design.addMove(1, 2, [4, 7], 1);
    design.addMove(1, 2, [4, 3], 1);
    design.addMove(1, 2, [2, 6], 1);
    design.addMove(1, 2, [2, 5], 1);
    design.addMove(1, 2, [0, 7], 1);
    design.addMove(1, 2, [0, 6], 1);
    design.addMove(1, 2, [1, 3], 1);
    design.addMove(1, 2, [1, 5], 1);
    design.addMove(1, 3, [7, 7], 1);
    design.addMove(1, 3, [6, 6], 1);
    design.addMove(1, 3, [3, 3], 1);
    design.addMove(1, 3, [5, 5], 1);
    design.addMove(1, 4, [64, 1, 10], 1);
    design.addMove(1, 5, [11, 11], 0);

    design.addPiece("KnightRook", 2, 800);
    design.addMove(2, 2, [4, 7], 1);
    design.addMove(2, 2, [4, 3], 1);
    design.addMove(2, 2, [2, 6], 1);
    design.addMove(2, 2, [2, 5], 1);
    design.addMove(2, 2, [0, 7], 1);
    design.addMove(2, 2, [0, 6], 1);
    design.addMove(2, 2, [1, 3], 1);
    design.addMove(2, 2, [1, 5], 1);
    design.addMove(2, 3, [4, 4], 1);
    design.addMove(2, 3, [2, 2], 1);
    design.addMove(2, 3, [0, 0], 1);
    design.addMove(2, 3, [1, 1], 1);
    design.addMove(2, 4, [64, 1, 10], 1);
    design.addMove(2, 5, [11, 11], 0);

    design.addPiece("BishopKnight", 3, 600);
    design.addMove(3, 6, [7, 7], 1);
    design.addMove(3, 6, [6, 6], 1);
    design.addMove(3, 6, [3, 3], 1);
    design.addMove(3, 6, [5, 5], 1);
    design.addMove(3, 7, [4, 7], 1);
    design.addMove(3, 7, [4, 3], 1);
    design.addMove(3, 7, [2, 6], 1);
    design.addMove(3, 7, [2, 5], 1);
    design.addMove(3, 7, [0, 7], 1);
    design.addMove(3, 7, [0, 6], 1);
    design.addMove(3, 7, [1, 3], 1);
    design.addMove(3, 7, [1, 5], 1);
    design.addMove(3, 4, [64, 1, 10], 1);
    design.addMove(3, 5, [11, 11], 0);

    design.addPiece("BishopRook", 4, 1000);
    design.addMove(4, 6, [7, 7], 1);
    design.addMove(4, 6, [6, 6], 1);
    design.addMove(4, 6, [3, 3], 1);
    design.addMove(4, 6, [5, 5], 1);
    design.addMove(4, 3, [4, 4], 1);
    design.addMove(4, 3, [2, 2], 1);
    design.addMove(4, 3, [0, 0], 1);
    design.addMove(4, 3, [1, 1], 1);
    design.addMove(4, 4, [64, 1, 10], 1);
    design.addMove(4, 5, [11, 11], 0);

    design.addPiece("RookKnight", 5, 800);
    design.addMove(5, 6, [4, 4], 1);
    design.addMove(5, 6, [2, 2], 1);
    design.addMove(5, 6, [0, 0], 1);
    design.addMove(5, 6, [1, 1], 1);
    design.addMove(5, 7, [4, 7], 1);
    design.addMove(5, 7, [4, 3], 1);
    design.addMove(5, 7, [2, 6], 1);
    design.addMove(5, 7, [2, 5], 1);
    design.addMove(5, 7, [0, 7], 1);
    design.addMove(5, 7, [0, 6], 1);
    design.addMove(5, 7, [1, 3], 1);
    design.addMove(5, 7, [1, 5], 1);
    design.addMove(5, 4, [64, 1, 10], 1);
    design.addMove(5, 5, [11, 11], 0);

    design.addPiece("RookBishop", 6, 1000);
    design.addMove(6, 6, [4, 4], 1);
    design.addMove(6, 6, [2, 2], 1);
    design.addMove(6, 6, [0, 0], 1);
    design.addMove(6, 6, [1, 1], 1);
    design.addMove(6, 3, [7, 7], 1);
    design.addMove(6, 3, [6, 6], 1);
    design.addMove(6, 3, [3, 3], 1);
    design.addMove(6, 3, [5, 5], 1);
    design.addMove(6, 4, [64, 1, 10], 1);
    design.addMove(6, 5, [11, 11], 0);

    design.addPiece("King", 7, 20000);
    design.addMove(7, 8, [4], 1);
    design.addMove(7, 8, [2], 1);
    design.addMove(7, 8, [0], 1);
    design.addMove(7, 8, [1], 1);
    design.addMove(7, 8, [7], 1);
    design.addMove(7, 8, [6], 1);
    design.addMove(7, 8, [3], 1);
    design.addMove(7, 8, [5], 1);

    design.setup("White", "Pawn", 55);
    design.setup("White", "Pawn", 56);
    design.setup("White", "Pawn", 57);
    design.setup("White", "Pawn", 58);
    design.setup("White", "Pawn", 59);
    design.setup("White", "Pawn", 60);
    design.setup("White", "Pawn", 61);
    design.setup("White", "RookBishop", 64);
    design.setup("White", "KnightRook", 65);
    design.setup("White", "BishopKnight", 66);
    design.setup("White", "King", 67);
    design.setup("White", "RookKnight", 68);
    design.setup("White", "BishopRook", 69);
    design.setup("White", "KnightBishop", 70);
    design.setup("Black", "Pawn", 19);
    design.setup("Black", "Pawn", 20);
    design.setup("Black", "Pawn", 21);
    design.setup("Black", "Pawn", 22);
    design.setup("Black", "Pawn", 23);
    design.setup("Black", "Pawn", 24);
    design.setup("Black", "Pawn", 25);
    design.setup("Black", "RookBishop", 10);
    design.setup("Black", "KnightRook", 11);
    design.setup("Black", "BishopKnight", 12);
    design.setup("Black", "King", 13);
    design.setup("Black", "RookKnight", 14);
    design.setup("Black", "BishopRook", 15);
    design.setup("Black", "KnightBishop", 16);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackPawn", "Black Pawn");
    view.defPiece("WhiteKnightBishop", "White KnightBishop");
    view.defPiece("BlackKnightBishop", "Black KnightBishop");
    view.defPiece("WhiteKnightRook", "White KnightRook");
    view.defPiece("BlackKnightRook", "Black KnightRook");
    view.defPiece("WhiteBishopKnight", "White BishopKnight");
    view.defPiece("BlackBishopKnight", "Black BishopKnight");
    view.defPiece("WhiteBishopRook", "White BishopRook");
    view.defPiece("BlackBishopRook", "Black BishopRook");
    view.defPiece("WhiteRookKnight", "White RookKnight");
    view.defPiece("BlackRookKnight", "Black RookKnight");
    view.defPiece("WhiteRookBishop", "White RookBishop");
    view.defPiece("BlackRookBishop", "Black RookBishop");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("Y8", 18, 17, 44, 44);
    view.defPosition("a8", 62, 17, 44, 44);
    view.defPosition("b8", 106, 17, 44, 44);
    view.defPosition("c8", 150, 17, 44, 44);
    view.defPosition("d8", 194, 17, 44, 44);
    view.defPosition("e8", 238, 17, 44, 44);
    view.defPosition("f8", 282, 17, 44, 44);
    view.defPosition("g8", 326, 17, 44, 44);
    view.defPosition("Z8", 370, 17, 44, 44);
    view.defPosition("Y7", 18, 61, 44, 44);
    view.defPosition("a7", 62, 61, 44, 44);
    view.defPosition("b7", 106, 61, 44, 44);
    view.defPosition("c7", 150, 61, 44, 44);
    view.defPosition("d7", 194, 61, 44, 44);
    view.defPosition("e7", 238, 61, 44, 44);
    view.defPosition("f7", 282, 61, 44, 44);
    view.defPosition("g7", 326, 61, 44, 44);
    view.defPosition("Z7", 370, 61, 44, 44);
    view.defPosition("Y6", 18, 105, 44, 44);
    view.defPosition("a6", 62, 105, 44, 44);
    view.defPosition("b6", 106, 105, 44, 44);
    view.defPosition("c6", 150, 105, 44, 44);
    view.defPosition("d6", 194, 105, 44, 44);
    view.defPosition("e6", 238, 105, 44, 44);
    view.defPosition("f6", 282, 105, 44, 44);
    view.defPosition("g6", 326, 105, 44, 44);
    view.defPosition("Z6", 370, 105, 44, 44);
    view.defPosition("Y5", 18, 149, 44, 44);
    view.defPosition("a5", 62, 149, 44, 44);
    view.defPosition("b5", 106, 149, 44, 44);
    view.defPosition("c5", 150, 149, 44, 44);
    view.defPosition("d5", 194, 149, 44, 44);
    view.defPosition("e5", 238, 149, 44, 44);
    view.defPosition("f5", 282, 149, 44, 44);
    view.defPosition("g5", 326, 149, 44, 44);
    view.defPosition("Z5", 370, 149, 44, 44);
    view.defPosition("Y4", 18, 193, 44, 44);
    view.defPosition("a4", 62, 193, 44, 44);
    view.defPosition("b4", 106, 193, 44, 44);
    view.defPosition("c4", 150, 193, 44, 44);
    view.defPosition("d4", 194, 193, 44, 44);
    view.defPosition("e4", 238, 193, 44, 44);
    view.defPosition("f4", 282, 193, 44, 44);
    view.defPosition("g4", 326, 193, 44, 44);
    view.defPosition("Z4", 370, 193, 44, 44);
    view.defPosition("Y3", 18, 237, 44, 44);
    view.defPosition("a3", 62, 237, 44, 44);
    view.defPosition("b3", 106, 237, 44, 44);
    view.defPosition("c3", 150, 237, 44, 44);
    view.defPosition("d3", 194, 237, 44, 44);
    view.defPosition("e3", 238, 237, 44, 44);
    view.defPosition("f3", 282, 237, 44, 44);
    view.defPosition("g3", 326, 237, 44, 44);
    view.defPosition("Z3", 370, 237, 44, 44);
    view.defPosition("Y2", 18, 281, 44, 44);
    view.defPosition("a2", 62, 281, 44, 44);
    view.defPosition("b2", 106, 281, 44, 44);
    view.defPosition("c2", 150, 281, 44, 44);
    view.defPosition("d2", 194, 281, 44, 44);
    view.defPosition("e2", 238, 281, 44, 44);
    view.defPosition("f2", 282, 281, 44, 44);
    view.defPosition("g2", 326, 281, 44, 44);
    view.defPosition("Z2", 370, 281, 44, 44);
    view.defPosition("Y1", 18, 325, 44, 44);
    view.defPosition("a1", 62, 325, 44, 44);
    view.defPosition("b1", 106, 325, 44, 44);
    view.defPosition("c1", 150, 325, 44, 44);
    view.defPosition("d1", 194, 325, 44, 44);
    view.defPosition("e1", 238, 325, 44, 44);
    view.defPosition("f1", 282, 325, 44, 44);
    view.defPosition("g1", 326, 325, 44, 44);
    view.defPosition("Z1", 370, 325, 44, 44);
    view.defPosition("Y0", 18, 369, 44, 44);
    view.defPosition("a0", 62, 369, 44, 44);
    view.defPosition("b0", 106, 369, 44, 44);
    view.defPosition("c0", 150, 369, 44, 44);
    view.defPosition("d0", 194, 369, 44, 44);
    view.defPosition("e0", 238, 369, 44, 44);
    view.defPosition("f0", 282, 369, 44, 44);
    view.defPosition("g0", 326, 369, 44, 44);
    view.defPosition("Z0", 370, 369, 44, 44);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "King");
}
