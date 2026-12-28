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
    design.checkVersion("show-blink", "true");
    design.checkVersion("show-hints", "false");
    design.checkVersion("common-shogi-invariant", "true");
    design.checkVersion("shogi-invariant", "true");
    design.checkVersion("shogi-extension", "true");
    design.checkVersion("shogi-promotion", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("sr");
    design.addDirection("nr");
    design.addDirection("nx");

    design.addPlayer("South", [1, 0, 4, 6, 2, 7, 3, 5, 8, 9, 10]);
    design.addPlayer("North", [1, 0, 4, 6, 2, 7, 3, 5, 9, 8, 10]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a10", [0, 9, 1, 0, 0, 10, 0, 0, 0, 1, 0]);
    design.addPosition("b10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("c10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("d10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("e10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("f10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("g10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("h10", [0, 9, 1, 8, -1, 10, 0, 0, -1, 1, 0]);
    design.addPosition("i10", [0, 9, 0, 8, -1, 0, 0, 0, -1, 82, 0]);
    design.addPosition("a9", [-9, 9, 1, 0, 0, 10, -8, 0, 89, -9, 73]);
    design.addPosition("b9", [-9, 9, 1, 8, -1, 10, -8, -10, 88, -10, 73]);
    design.addPosition("c9", [-9, 9, 1, 8, -1, 10, -8, -10, 87, -11, 73]);
    design.addPosition("d9", [-9, 9, 1, 8, -1, 10, -8, -10, 86, -12, 73]);
    design.addPosition("e9", [-9, 9, 1, 8, -1, 10, -8, -10, 85, -13, 73]);
    design.addPosition("f9", [-9, 9, 1, 8, -1, 10, -8, -10, 84, -14, 73]);
    design.addPosition("g9", [-9, 9, 1, 8, -1, 10, -8, -10, 83, -15, 73]);
    design.addPosition("h9", [-9, 9, 1, 8, -1, 10, -8, -10, 82, -16, 73]);
    design.addPosition("i9", [-9, 9, 0, 8, -1, 0, 0, -10, 81, -17, 0]);
    design.addPosition("a8", [-9, 9, 1, 0, 0, 10, -8, 0, 80, -18, -9]);
    design.addPosition("b8", [-9, 9, 1, 8, -1, 10, -8, -10, 79, -19, -9]);
    design.addPosition("c8", [-9, 9, 1, 8, -1, 10, -8, -10, 78, -20, -9]);
    design.addPosition("d8", [-9, 9, 1, 8, -1, 10, -8, -10, 77, -21, -9]);
    design.addPosition("e8", [-9, 9, 1, 8, -1, 10, -8, -10, 76, -22, -9]);
    design.addPosition("f8", [-9, 9, 1, 8, -1, 10, -8, -10, 75, -23, -9]);
    design.addPosition("g8", [-9, 9, 1, 8, -1, 10, -8, -10, 74, -24, -9]);
    design.addPosition("h8", [-9, 9, 1, 8, -1, 10, -8, -10, 73, -25, -9]);
    design.addPosition("i8", [-9, 9, 0, 8, -1, 0, 0, -10, 72, -26, -9]);
    design.addPosition("a7", [-9, 9, 1, 0, 0, 10, -8, 0, 71, -27, -9]);
    design.addPosition("b7", [-9, 9, 1, 8, -1, 10, -8, -10, 70, -28, -9]);
    design.addPosition("c7", [-9, 9, 1, 8, -1, 10, -8, -10, 69, -29, -9]);
    design.addPosition("d7", [-9, 9, 1, 8, -1, 10, -8, -10, 68, -30, -9]);
    design.addPosition("e7", [-9, 9, 1, 8, -1, 10, -8, -10, 67, -31, -9]);
    design.addPosition("f7", [-9, 9, 1, 8, -1, 10, -8, -10, 66, -32, -9]);
    design.addPosition("g7", [-9, 9, 1, 8, -1, 10, -8, -10, 65, -33, -9]);
    design.addPosition("h7", [-9, 9, 1, 8, -1, 10, -8, -10, 64, -34, -9]);
    design.addPosition("i7", [-9, 9, 0, 8, -1, 0, 0, -10, 63, -35, -9]);
    design.addPosition("a6", [-9, 9, 1, 0, 0, 10, -8, 0, 62, -36, -9]);
    design.addPosition("b6", [-9, 9, 1, 8, -1, 10, -8, -10, 61, -37, -9]);
    design.addPosition("c6", [-9, 9, 1, 8, -1, 10, -8, -10, 60, -38, -9]);
    design.addPosition("d6", [-9, 9, 1, 8, -1, 10, -8, -10, 59, -39, -9]);
    design.addPosition("e6", [-9, 9, 1, 8, -1, 10, -8, -10, 58, -40, -9]);
    design.addPosition("f6", [-9, 9, 1, 8, -1, 10, -8, -10, 57, -41, -9]);
    design.addPosition("g6", [-9, 9, 1, 8, -1, 10, -8, -10, 56, -42, -9]);
    design.addPosition("h6", [-9, 9, 1, 8, -1, 10, -8, -10, 55, -43, -9]);
    design.addPosition("i6", [-9, 9, 0, 8, -1, 0, 0, -10, 54, -44, -9]);
    design.addPosition("a5", [-9, 9, 1, 0, 0, 10, -8, 0, 53, -45, -9]);
    design.addPosition("b5", [-9, 9, 1, 8, -1, 10, -8, -10, 52, -46, -9]);
    design.addPosition("c5", [-9, 9, 1, 8, -1, 10, -8, -10, 51, -47, -9]);
    design.addPosition("d5", [-9, 9, 1, 8, -1, 10, -8, -10, 50, -48, -9]);
    design.addPosition("e5", [-9, 9, 1, 8, -1, 10, -8, -10, 49, -49, -9]);
    design.addPosition("f5", [-9, 9, 1, 8, -1, 10, -8, -10, 48, -50, -9]);
    design.addPosition("g5", [-9, 9, 1, 8, -1, 10, -8, -10, 47, -51, -9]);
    design.addPosition("h5", [-9, 9, 1, 8, -1, 10, -8, -10, 46, -52, -9]);
    design.addPosition("i5", [-9, 9, 0, 8, -1, 0, 0, -10, 45, -53, -9]);
    design.addPosition("a4", [-9, 9, 1, 0, 0, 10, -8, 0, 44, -54, -9]);
    design.addPosition("b4", [-9, 9, 1, 8, -1, 10, -8, -10, 43, -55, -9]);
    design.addPosition("c4", [-9, 9, 1, 8, -1, 10, -8, -10, 42, -56, -9]);
    design.addPosition("d4", [-9, 9, 1, 8, -1, 10, -8, -10, 41, -57, -9]);
    design.addPosition("e4", [-9, 9, 1, 8, -1, 10, -8, -10, 40, -58, -9]);
    design.addPosition("f4", [-9, 9, 1, 8, -1, 10, -8, -10, 39, -59, -9]);
    design.addPosition("g4", [-9, 9, 1, 8, -1, 10, -8, -10, 38, -60, -9]);
    design.addPosition("h4", [-9, 9, 1, 8, -1, 10, -8, -10, 37, -61, -9]);
    design.addPosition("i4", [-9, 9, 0, 8, -1, 0, 0, -10, 36, -62, -9]);
    design.addPosition("a3", [-9, 9, 1, 0, 0, 10, -8, 0, 35, -63, -9]);
    design.addPosition("b3", [-9, 9, 1, 8, -1, 10, -8, -10, 34, -64, -9]);
    design.addPosition("c3", [-9, 9, 1, 8, -1, 10, -8, -10, 33, -65, -9]);
    design.addPosition("d3", [-9, 9, 1, 8, -1, 10, -8, -10, 32, -66, -9]);
    design.addPosition("e3", [-9, 9, 1, 8, -1, 10, -8, -10, 31, -67, -9]);
    design.addPosition("f3", [-9, 9, 1, 8, -1, 10, -8, -10, 30, -68, -9]);
    design.addPosition("g3", [-9, 9, 1, 8, -1, 10, -8, -10, 29, -69, -9]);
    design.addPosition("h3", [-9, 9, 1, 8, -1, 10, -8, -10, 28, -70, -9]);
    design.addPosition("i3", [-9, 9, 0, 8, -1, 0, 0, -10, 27, -71, -9]);
    design.addPosition("a2", [-9, 9, 1, 0, 0, 10, -8, 0, 26, -72, -9]);
    design.addPosition("b2", [-9, 9, 1, 8, -1, 10, -8, -10, 25, -73, -9]);
    design.addPosition("c2", [-9, 9, 1, 8, -1, 10, -8, -10, 24, -74, -9]);
    design.addPosition("d2", [-9, 9, 1, 8, -1, 10, -8, -10, 23, -75, -9]);
    design.addPosition("e2", [-9, 9, 1, 8, -1, 10, -8, -10, 22, -76, -9]);
    design.addPosition("f2", [-9, 9, 1, 8, -1, 10, -8, -10, 21, -77, -9]);
    design.addPosition("g2", [-9, 9, 1, 8, -1, 10, -8, -10, 20, -78, -9]);
    design.addPosition("h2", [-9, 9, 1, 8, -1, 10, -8, -10, 19, -79, -9]);
    design.addPosition("i2", [-9, 9, 0, 8, -1, 0, 0, -10, 18, -80, -9]);
    design.addPosition("a1", [-9, 9, 1, 0, 0, 10, -8, 0, 17, -81, -9]);
    design.addPosition("b1", [-9, 9, 1, 8, -1, 10, -8, -10, 16, -82, -9]);
    design.addPosition("c1", [-9, 9, 1, 8, -1, 10, -8, -10, 15, -83, -9]);
    design.addPosition("d1", [-9, 9, 1, 8, -1, 10, -8, -10, 14, -84, -9]);
    design.addPosition("e1", [-9, 9, 1, 8, -1, 10, -8, -10, 13, -85, -9]);
    design.addPosition("f1", [-9, 9, 1, 8, -1, 10, -8, -10, 12, -86, -9]);
    design.addPosition("g1", [-9, 9, 1, 8, -1, 10, -8, -10, 11, -87, -9]);
    design.addPosition("h1", [-9, 9, 1, 8, -1, 10, -8, -10, 10, -88, -9]);
    design.addPosition("i1", [-9, 9, 0, 8, -1, 0, 0, -10, 9, -89, -9]);
    design.addPosition("a0", [-9, 0, 1, 0, 0, 0, -8, 0, -82, 1, 0]);
    design.addPosition("b0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("c0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("d0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("e0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("f0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("g0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("h0", [-9, 0, 1, 0, -1, 0, -8, -10, -1, 1, 0]);
    design.addPosition("i0", [-9, 0, 0, 0, -1, 0, 0, -10, -1, 0, 0]);

    design.addZone("play-zone", 2, [9, 18, 27, 36, 45, 54, 63, 72, 81, 10, 19, 28, 37, 46, 55, 64, 73, 82, 11, 20, 29, 38, 47, 56, 65, 74, 83, 12, 21, 30, 39, 48, 57, 66, 75, 84, 13, 22, 31, 40, 49, 58, 67, 76, 85, 14, 23, 32, 41, 50, 59, 68, 77, 86, 15, 24, 33, 42, 51, 60, 69, 78, 87, 16, 25, 34, 43, 52, 61, 70, 79, 88, 17, 26, 35, 44, 53, 62, 71, 80, 89]);
    design.addZone("play-zone", 1, [9, 18, 27, 36, 45, 54, 63, 72, 81, 10, 19, 28, 37, 46, 55, 64, 73, 82, 11, 20, 29, 38, 47, 56, 65, 74, 83, 12, 21, 30, 39, 48, 57, 66, 75, 84, 13, 22, 31, 40, 49, 58, 67, 76, 85, 14, 23, 32, 41, 50, 59, 68, 77, 86, 15, 24, 33, 42, 51, 60, 69, 78, 87, 16, 25, 34, 43, 52, 61, 70, 79, 88, 17, 26, 35, 44, 53, 62, 71, 80, 89]);
    design.addZone("promotion-zone", 2, [15, 24, 33, 42, 51, 60, 69, 78, 87, 16, 25, 34, 43, 52, 61, 70, 79, 88, 17, 26, 35, 44, 53, 62, 71, 80, 89]);
    design.addZone("promotion-zone", 1, [9, 18, 27, 36, 45, 54, 63, 72, 81, 10, 19, 28, 37, 46, 55, 64, 73, 82, 11, 20, 29, 38, 47, 56, 65, 74, 83]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	21);	// position
    design.addCommand(1, ZRF.PARAM,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-11);
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-16);
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addPiece("King", 0, 1000);
    design.addMove(0, 0, [4], 0);
    design.addMove(0, 0, [7], 0);
    design.addMove(0, 0, [2], 0);
    design.addMove(0, 0, [5], 0);
    design.addMove(0, 0, [0], 0);
    design.addMove(0, 0, [6], 0);
    design.addMove(0, 0, [1], 0);
    design.addMove(0, 0, [3], 0);

    design.addPiece("Gold", 1, 18);
    design.addMove(1, 0, [4], 0);
    design.addMove(1, 0, [7], 0);
    design.addMove(1, 0, [2], 0);
    design.addMove(1, 0, [3], 0);
    design.addMove(1, 0, [0], 0);
    design.addMove(1, 0, [1], 0);
    design.addMove(1, 1, [81, 1, 10], 0);

    design.addPiece("Silver", 2, 16);
    design.addMove(2, 0, [7], 0);
    design.addMove(2, 0, [6], 0);
    design.addMove(2, 0, [5], 0);
    design.addMove(2, 0, [3], 0);
    design.addMove(2, 0, [4], 0);
    design.addMove(2, 1, [81, 1, 10], 0);

    design.addPiece("Knight", 3, 12);
    design.addMove(3, 2, [4, 7], 0);
    design.addMove(3, 2, [4, 3], 0);
    design.addMove(3, 1, [81, 1, 10], 0);

    design.addPiece("Lance", 4, 10);
    design.addMove(4, 3, [4, 4], 0);
    design.addMove(4, 1, [81, 1, 10], 0);

    design.addPiece("Bishop", 5, 26);
    design.addMove(5, 3, [7, 7], 0);
    design.addMove(5, 3, [5, 5], 0);
    design.addMove(5, 3, [6, 6], 0);
    design.addMove(5, 3, [3, 3], 0);
    design.addMove(5, 1, [81, 1, 10], 0);

    design.addPiece("Rook", 6, 30);
    design.addMove(6, 3, [4, 4], 0);
    design.addMove(6, 3, [1, 1], 0);
    design.addMove(6, 3, [0, 0], 0);
    design.addMove(6, 3, [2, 2], 0);
    design.addMove(6, 1, [81, 1, 10], 0);

    design.addPiece("Pawn", 7, 1);
    design.addMove(7, 0, [4], 0);
    design.addMove(7, 1, [81, 1, 10], 0);

    design.addPiece("SilverP", 8, 18);
    design.addMove(8, 0, [4], 0);
    design.addMove(8, 0, [7], 0);
    design.addMove(8, 0, [2], 0);
    design.addMove(8, 0, [3], 0);
    design.addMove(8, 0, [0], 0);
    design.addMove(8, 0, [1], 0);

    design.addPiece("KnightP", 9, 18);
    design.addMove(9, 0, [4], 0);
    design.addMove(9, 0, [7], 0);
    design.addMove(9, 0, [2], 0);
    design.addMove(9, 0, [3], 0);
    design.addMove(9, 0, [0], 0);
    design.addMove(9, 0, [1], 0);

    design.addPiece("LanceP", 10, 20);
    design.addMove(10, 0, [4], 0);
    design.addMove(10, 0, [7], 0);
    design.addMove(10, 0, [2], 0);
    design.addMove(10, 0, [3], 0);
    design.addMove(10, 0, [0], 0);
    design.addMove(10, 0, [1], 0);

    design.addPiece("BishopP", 11, 30);
    design.addMove(11, 3, [7, 7], 0);
    design.addMove(11, 0, [4], 0);
    design.addMove(11, 3, [5, 5], 0);
    design.addMove(11, 0, [2], 0);
    design.addMove(11, 3, [6, 6], 0);
    design.addMove(11, 0, [0], 0);
    design.addMove(11, 3, [3, 3], 0);
    design.addMove(11, 0, [1], 0);

    design.addPiece("RookP", 12, 34);
    design.addMove(12, 3, [4, 4], 0);
    design.addMove(12, 0, [7], 0);
    design.addMove(12, 3, [1, 1], 0);
    design.addMove(12, 0, [3], 0);
    design.addMove(12, 3, [0, 0], 0);
    design.addMove(12, 0, [6], 0);
    design.addMove(12, 3, [2, 2], 0);
    design.addMove(12, 0, [5], 0);

    design.addPiece("PawnP", 13, 18);
    design.addMove(13, 0, [4], 0);
    design.addMove(13, 0, [7], 0);
    design.addMove(13, 0, [2], 0);
    design.addMove(13, 0, [3], 0);
    design.addMove(13, 0, [0], 0);
    design.addMove(13, 0, [1], 0);

    design.setup("South", "King", 53);
    design.setup("South", "Gold", 44);
    design.setup("South", "Gold", 62);
    design.setup("South", "Silver", 35);
    design.setup("South", "Silver", 71);
    design.setup("South", "Knight", 26);
    design.setup("South", "Knight", 80);
    design.setup("South", "Lance", 17);
    design.setup("South", "Lance", 89);
    design.setup("South", "Bishop", 25);
    design.setup("South", "Rook", 79);
    design.setup("South", "Pawn", 15);
    design.setup("South", "Pawn", 24);
    design.setup("South", "Pawn", 33);
    design.setup("South", "Pawn", 42);
    design.setup("South", "Pawn", 51);
    design.setup("South", "Pawn", 60);
    design.setup("South", "Pawn", 69);
    design.setup("South", "Pawn", 78);
    design.setup("South", "Pawn", 87);
    design.setup("North", "King", 45);
    design.setup("North", "Gold", 36);
    design.setup("North", "Gold", 54);
    design.setup("North", "Silver", 27);
    design.setup("North", "Silver", 63);
    design.setup("North", "Knight", 18);
    design.setup("North", "Knight", 72);
    design.setup("North", "Lance", 9);
    design.setup("North", "Lance", 81);
    design.setup("North", "Bishop", 73);
    design.setup("North", "Rook", 19);
    design.setup("North", "Pawn", 11);
    design.setup("North", "Pawn", 20);
    design.setup("North", "Pawn", 29);
    design.setup("North", "Pawn", 38);
    design.setup("North", "Pawn", 47);
    design.setup("North", "Pawn", 56);
    design.setup("North", "Pawn", 65);
    design.setup("North", "Pawn", 74);
    design.setup("North", "Pawn", 83);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("SouthKing", "South King");
    view.defPiece("NorthKing", "North King");
    view.defPiece("SouthGold", "South Gold");
    view.defPiece("NorthGold", "North Gold");
    view.defPiece("SouthSilver", "South Silver");
    view.defPiece("NorthSilver", "North Silver");
    view.defPiece("SouthKnight", "South Knight");
    view.defPiece("NorthKnight", "North Knight");
    view.defPiece("SouthLance", "South Lance");
    view.defPiece("NorthLance", "North Lance");
    view.defPiece("SouthBishop", "South Bishop");
    view.defPiece("NorthBishop", "North Bishop");
    view.defPiece("SouthRook", "South Rook");
    view.defPiece("NorthRook", "North Rook");
    view.defPiece("SouthPawn", "South Pawn");
    view.defPiece("NorthPawn", "North Pawn");
    view.defPiece("SouthSilverP", "South SilverP");
    view.defPiece("NorthSilverP", "North SilverP");
    view.defPiece("SouthKnightP", "South KnightP");
    view.defPiece("NorthKnightP", "North KnightP");
    view.defPiece("SouthLanceP", "South LanceP");
    view.defPiece("NorthLanceP", "North LanceP");
    view.defPiece("SouthBishopP", "South BishopP");
    view.defPiece("NorthBishopP", "North BishopP");
    view.defPiece("SouthRookP", "South RookP");
    view.defPiece("NorthRookP", "North RookP");
    view.defPiece("SouthPawnP", "South PawnP");
    view.defPiece("NorthPawnP", "North PawnP");
 
    view.defPosition("a10", 11, 36, 36, 40);
    view.defPosition("b10", 11, 76, 36, 40);
    view.defPosition("c10", 11, 116, 36, 40);
    view.defPosition("d10", 11, 156, 36, 40);
    view.defPosition("e10", 11, 196, 36, 40);
    view.defPosition("f10", 11, 236, 36, 40);
    view.defPosition("g10", 11, 276, 36, 40);
    view.defPosition("h10", 11, 316, 36, 40);
    view.defPosition("i10", 11, 356, 36, 40);
    view.defPosition("a9", 47, 36, 36, 40);
    view.defPosition("b9", 47, 76, 36, 40);
    view.defPosition("c9", 47, 116, 36, 40);
    view.defPosition("d9", 47, 156, 36, 40);
    view.defPosition("e9", 47, 196, 36, 40);
    view.defPosition("f9", 47, 236, 36, 40);
    view.defPosition("g9", 47, 276, 36, 40);
    view.defPosition("h9", 47, 316, 36, 40);
    view.defPosition("i9", 47, 356, 36, 40);
    view.defPosition("a8", 83, 36, 36, 40);
    view.defPosition("b8", 83, 76, 36, 40);
    view.defPosition("c8", 83, 116, 36, 40);
    view.defPosition("d8", 83, 156, 36, 40);
    view.defPosition("e8", 83, 196, 36, 40);
    view.defPosition("f8", 83, 236, 36, 40);
    view.defPosition("g8", 83, 276, 36, 40);
    view.defPosition("h8", 83, 316, 36, 40);
    view.defPosition("i8", 83, 356, 36, 40);
    view.defPosition("a7", 119, 36, 36, 40);
    view.defPosition("b7", 119, 76, 36, 40);
    view.defPosition("c7", 119, 116, 36, 40);
    view.defPosition("d7", 119, 156, 36, 40);
    view.defPosition("e7", 119, 196, 36, 40);
    view.defPosition("f7", 119, 236, 36, 40);
    view.defPosition("g7", 119, 276, 36, 40);
    view.defPosition("h7", 119, 316, 36, 40);
    view.defPosition("i7", 119, 356, 36, 40);
    view.defPosition("a6", 155, 36, 36, 40);
    view.defPosition("b6", 155, 76, 36, 40);
    view.defPosition("c6", 155, 116, 36, 40);
    view.defPosition("d6", 155, 156, 36, 40);
    view.defPosition("e6", 155, 196, 36, 40);
    view.defPosition("f6", 155, 236, 36, 40);
    view.defPosition("g6", 155, 276, 36, 40);
    view.defPosition("h6", 155, 316, 36, 40);
    view.defPosition("i6", 155, 356, 36, 40);
    view.defPosition("a5", 191, 36, 36, 40);
    view.defPosition("b5", 191, 76, 36, 40);
    view.defPosition("c5", 191, 116, 36, 40);
    view.defPosition("d5", 191, 156, 36, 40);
    view.defPosition("e5", 191, 196, 36, 40);
    view.defPosition("f5", 191, 236, 36, 40);
    view.defPosition("g5", 191, 276, 36, 40);
    view.defPosition("h5", 191, 316, 36, 40);
    view.defPosition("i5", 191, 356, 36, 40);
    view.defPosition("a4", 227, 36, 36, 40);
    view.defPosition("b4", 227, 76, 36, 40);
    view.defPosition("c4", 227, 116, 36, 40);
    view.defPosition("d4", 227, 156, 36, 40);
    view.defPosition("e4", 227, 196, 36, 40);
    view.defPosition("f4", 227, 236, 36, 40);
    view.defPosition("g4", 227, 276, 36, 40);
    view.defPosition("h4", 227, 316, 36, 40);
    view.defPosition("i4", 227, 356, 36, 40);
    view.defPosition("a3", 263, 36, 36, 40);
    view.defPosition("b3", 263, 76, 36, 40);
    view.defPosition("c3", 263, 116, 36, 40);
    view.defPosition("d3", 263, 156, 36, 40);
    view.defPosition("e3", 263, 196, 36, 40);
    view.defPosition("f3", 263, 236, 36, 40);
    view.defPosition("g3", 263, 276, 36, 40);
    view.defPosition("h3", 263, 316, 36, 40);
    view.defPosition("i3", 263, 356, 36, 40);
    view.defPosition("a2", 299, 36, 36, 40);
    view.defPosition("b2", 299, 76, 36, 40);
    view.defPosition("c2", 299, 116, 36, 40);
    view.defPosition("d2", 299, 156, 36, 40);
    view.defPosition("e2", 299, 196, 36, 40);
    view.defPosition("f2", 299, 236, 36, 40);
    view.defPosition("g2", 299, 276, 36, 40);
    view.defPosition("h2", 299, 316, 36, 40);
    view.defPosition("i2", 299, 356, 36, 40);
    view.defPosition("a1", 335, 36, 36, 40);
    view.defPosition("b1", 335, 76, 36, 40);
    view.defPosition("c1", 335, 116, 36, 40);
    view.defPosition("d1", 335, 156, 36, 40);
    view.defPosition("e1", 335, 196, 36, 40);
    view.defPosition("f1", 335, 236, 36, 40);
    view.defPosition("g1", 335, 276, 36, 40);
    view.defPosition("h1", 335, 316, 36, 40);
    view.defPosition("i1", 335, 356, 36, 40);
    view.defPosition("a0", 371, 36, 36, 40);
    view.defPosition("b0", 371, 76, 36, 40);
    view.defPosition("c0", 371, 116, 36, 40);
    view.defPosition("d0", 371, 156, 36, 40);
    view.defPosition("e0", 371, 196, 36, 40);
    view.defPosition("f0", 371, 236, 36, 40);
    view.defPosition("g0", 371, 276, 36, 40);
    view.defPosition("h0", 371, 316, 36, 40);
    view.defPosition("i0", 371, 356, 36, 40);
}
