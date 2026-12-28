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
    design.checkVersion("grand-chess-invariant", "true");
    //	EvZ: added after conversion; copied from chess.js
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

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [0, 1, 4, 5, 2, 3, 7, 6]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a10", [0, 1, 10, 0, 0, 11, 0, 0]);
    design.addPosition("b10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("c10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("d10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("e10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("f10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("g10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("h10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("i10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("j10", [-1, 0, 10, 0, 0, 0, 9, 0]);
    design.addPosition("a9", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j9", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a8", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j8", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a7", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j7", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a6", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j6", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a5", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j5", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a4", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j4", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a3", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j3", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a2", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j2", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a1", [0, 1, 0, -9, -10, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("c1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("d1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("e1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("f1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("g1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("h1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("i1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("j1", [-1, 0, 0, 0, -10, 0, 0, -11]);

	Dagaz.Model.addPopupPositions( design, [0, 0, 0, 0, 0, 0, 0, 0]);
/*
    design.addPosition("X1", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X2", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X3", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X4", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X5", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X6", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X7", [0, 0, 0, 0, 0, 0, 0, 0]);
*/
    design.addZone("last-rank", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    design.addZone("last-rank", 2, [90, 91, 92, 93, 94, 95, 96, 97, 98, 99]);
    design.addZone("opt-promote", 1, [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]);
    design.addZone("opt-promote", 2, [80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79]);
    design.addZone("fourth-rank", 1, [60, 61, 62, 63, 64, 65, 66, 67, 68, 69]);
    design.addZone("fourth-rank", 2, [30, 31, 32, 33, 34, 35, 36, 37, 38, 39]);
    design.addZone("black-zone", 1, [1, 3, 5, 7, 9, 10, 12, 14, 16, 18, 21, 23, 25, 27, 29, 30, 32, 34, 36, 38, 41, 43, 45, 47, 49, 50, 52, 54, 56, 58, 61, 63, 65, 67, 69, 70, 72, 74, 76, 78, 81, 83, 85, 87, 89, 90, 92, 94, 96, 98]);
    design.addZone("black-zone", 2, [1, 3, 5, 7, 9, 10, 12, 14, 16, 18, 21, 23, 25, 27, 29, 30, 32, 34, 36, 38, 41, 43, 45, 47, 49, 50, 52, 54, 56, 58, 61, 63, 65, 67, 69, 70, 72, 74, 76, 78, 81, 83, 85, 87, 89, 90, 92, 94, 96, 98]);
    design.addZone("white-diagonal", 1, [0, 11, 22, 33, 44, 55, 66, 67, 88, 99]);
    design.addZone("white-diagonal", 2, [0, 11, 22, 33, 44, 55, 66, 67, 88, 99]);
    design.addZone("black-diagonal", 1, [90, 81, 72, 63, 54, 45, 36, 27, 18, 9]);
    design.addZone("black-diagonal", 2, [90, 81, 72, 63, 54, 45, 36, 27, 18, 9]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(0, ZRF.IF,	5);
    design.addCommand(0, ZRF.IN_ZONE,	1);	// opt-promote
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	6);	// Queen
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	2);	// fourth-rank
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	1);	// opt-promote
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PROMOTE,	6);	// Queen
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.LITERAL,	0);	// Pawn
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	26);	// capture
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	6);	// mark
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	4);	// last-from?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	7);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-8);
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end


    design.addPiece("Pawn", 0, 100);
    design.addMove(0, 0, [4], 0);
    design.addMove(0, 1, [4, 4], 0);
    design.addMove(0, 2, [7], 0);
    design.addMove(0, 2, [3], 0);
    design.addMove(0, 3, [1, 4, 4], 0);
    design.addMove(0, 3, [0, 4, 4], 0);

    design.addPiece("Knight", 1, 320);
    design.addMove(1, 4, [4, 7], 0);
    design.addMove(1, 4, [4, 3], 0);
    design.addMove(1, 4, [2, 6], 0);
    design.addMove(1, 4, [2, 5], 0);
    design.addMove(1, 4, [0, 7], 0);
    design.addMove(1, 4, [0, 6], 0);
    design.addMove(1, 4, [1, 3], 0);
    design.addMove(1, 4, [1, 5], 0);

    design.addPiece("Bishop", 2, 330);
    design.addMove(2, 5, [7, 7], 0);
    design.addMove(2, 5, [6, 6], 0);
    design.addMove(2, 5, [3, 3], 0);
    design.addMove(2, 5, [5, 5], 0);

    design.addPiece("Rook", 3, 500);
    design.addMove(3, 5, [4, 4], 0);
    design.addMove(3, 5, [2, 2], 0);
    design.addMove(3, 5, [0, 0], 0);
    design.addMove(3, 5, [1, 1], 0);

    design.addPiece("Cardinal", 4, 750);
    design.addMove(4, 5, [7, 7], 0);
    design.addMove(4, 5, [6, 6], 0);
    design.addMove(4, 5, [3, 3], 0);
    design.addMove(4, 5, [5, 5], 0);
    design.addMove(4, 4, [4, 7], 0);
    design.addMove(4, 4, [4, 3], 0);
    design.addMove(4, 4, [2, 6], 0);
    design.addMove(4, 4, [2, 5], 0);
    design.addMove(4, 4, [0, 7], 0);
    design.addMove(4, 4, [0, 6], 0);
    design.addMove(4, 4, [1, 3], 0);
    design.addMove(4, 4, [1, 5], 0);

    design.addPiece("Marshall", 5, 850);
    design.addMove(5, 5, [4, 4], 0);
    design.addMove(5, 5, [2, 2], 0);
    design.addMove(5, 5, [0, 0], 0);
    design.addMove(5, 5, [1, 1], 0);
    design.addMove(5, 4, [4, 7], 0);
    design.addMove(5, 4, [4, 3], 0);
    design.addMove(5, 4, [2, 6], 0);
    design.addMove(5, 4, [2, 5], 0);
    design.addMove(5, 4, [0, 7], 0);
    design.addMove(5, 4, [0, 6], 0);
    design.addMove(5, 4, [1, 3], 0);
    design.addMove(5, 4, [1, 5], 0);

    design.addPiece("Queen", 6, 900);
    design.addMove(6, 5, [4, 4], 0);
    design.addMove(6, 5, [2, 2], 0);
    design.addMove(6, 5, [0, 0], 0);
    design.addMove(6, 5, [1, 1], 0);
    design.addMove(6, 5, [7, 7], 0);
    design.addMove(6, 5, [6, 6], 0);
    design.addMove(6, 5, [3, 3], 0);
    design.addMove(6, 5, [5, 5], 0);

    design.addPiece("King", 7, 20000);
    design.addMove(7, 6, [4], 0);
    design.addMove(7, 6, [2], 0);
    design.addMove(7, 6, [0], 0);
    design.addMove(7, 6, [1], 0);
    design.addMove(7, 6, [7], 0);
    design.addMove(7, 6, [6], 0);
    design.addMove(7, 6, [3], 0);
    design.addMove(7, 6, [5], 0);

    design.setup("White", "Pawn", 70);
    design.setup("White", "Pawn", 71);
    design.setup("White", "Pawn", 72);
    design.setup("White", "Pawn", 73);
    design.setup("White", "Pawn", 74);
    design.setup("White", "Pawn", 75);
    design.setup("White", "Pawn", 76);
    design.setup("White", "Pawn", 77);
    design.setup("White", "Pawn", 78);
    design.setup("White", "Pawn", 79);
    design.setup("White", "Rook", 90);
    design.setup("White", "Rook", 99);
    design.setup("White", "Knight", 81);
    design.setup("White", "Knight", 88);
    design.setup("White", "Bishop", 82);
    design.setup("White", "Bishop", 87);
    design.setup("White", "Queen", 83);
    design.setup("White", "King", 84);
    design.setup("White", "Marshall", 85);
    design.setup("White", "Cardinal", 86);
    design.setup("Black", "Pawn", 20);
    design.setup("Black", "Pawn", 21);
    design.setup("Black", "Pawn", 22);
    design.setup("Black", "Pawn", 23);
    design.setup("Black", "Pawn", 24);
    design.setup("Black", "Pawn", 25);
    design.setup("Black", "Pawn", 26);
    design.setup("Black", "Pawn", 27);
    design.setup("Black", "Pawn", 28);
    design.setup("Black", "Pawn", 29);
    design.setup("Black", "Rook", 0);
    design.setup("Black", "Rook", 9);
    design.setup("Black", "Knight", 11);
    design.setup("Black", "Knight", 18);
    design.setup("Black", "Bishop", 12);
    design.setup("Black", "Bishop", 17);
    design.setup("Black", "Queen", 13);
    design.setup("Black", "King", 14);
    design.setup("Black", "Marshall", 15);
    design.setup("Black", "Cardinal", 16);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackPawn", "Black Pawn");
    view.defPiece("WhiteKnight", "White Knight");
    view.defPiece("BlackKnight", "Black Knight");
    view.defPiece("WhiteBishop", "White Bishop");
    view.defPiece("BlackBishop", "Black Bishop");
    view.defPiece("WhiteRook", "White Rook");
    view.defPiece("BlackRook", "Black Rook");
    view.defPiece("WhiteCardinal", "White Cardinal");
    view.defPiece("BlackCardinal", "Black Cardinal");
    view.defPiece("WhiteMarshall", "White Marshall");
    view.defPiece("BlackMarshall", "Black Marshall");
    view.defPiece("WhiteQueen", "White Queen");
    view.defPiece("BlackQueen", "Black Queen");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("a10", 20, 12, 40, 40);
    view.defPosition("b10", 60, 12, 40, 40);
    view.defPosition("c10", 100, 12, 40, 40);
    view.defPosition("d10", 140, 12, 40, 40);
    view.defPosition("e10", 180, 12, 40, 40);
    view.defPosition("f10", 220, 12, 40, 40);
    view.defPosition("g10", 260, 12, 40, 40);
    view.defPosition("h10", 300, 12, 40, 40);
    view.defPosition("i10", 340, 12, 40, 40);
    view.defPosition("j10", 380, 12, 40, 40);
    view.defPosition("a9", 20, 52, 40, 40);
    view.defPosition("b9", 60, 52, 40, 40);
    view.defPosition("c9", 100, 52, 40, 40);
    view.defPosition("d9", 140, 52, 40, 40);
    view.defPosition("e9", 180, 52, 40, 40);
    view.defPosition("f9", 220, 52, 40, 40);
    view.defPosition("g9", 260, 52, 40, 40);
    view.defPosition("h9", 300, 52, 40, 40);
    view.defPosition("i9", 340, 52, 40, 40);
    view.defPosition("j9", 380, 52, 40, 40);
    view.defPosition("a8", 20, 92, 40, 40);
    view.defPosition("b8", 60, 92, 40, 40);
    view.defPosition("c8", 100, 92, 40, 40);
    view.defPosition("d8", 140, 92, 40, 40);
    view.defPosition("e8", 180, 92, 40, 40);
    view.defPosition("f8", 220, 92, 40, 40);
    view.defPosition("g8", 260, 92, 40, 40);
    view.defPosition("h8", 300, 92, 40, 40);
    view.defPosition("i8", 340, 92, 40, 40);
    view.defPosition("j8", 380, 92, 40, 40);
    view.defPosition("a7", 20, 132, 40, 40);
    view.defPosition("b7", 60, 132, 40, 40);
    view.defPosition("c7", 100, 132, 40, 40);
    view.defPosition("d7", 140, 132, 40, 40);
    view.defPosition("e7", 180, 132, 40, 40);
    view.defPosition("f7", 220, 132, 40, 40);
    view.defPosition("g7", 260, 132, 40, 40);
    view.defPosition("h7", 300, 132, 40, 40);
    view.defPosition("i7", 340, 132, 40, 40);
    view.defPosition("j7", 380, 132, 40, 40);
    view.defPosition("a6", 20, 172, 40, 40);
    view.defPosition("b6", 60, 172, 40, 40);
    view.defPosition("c6", 100, 172, 40, 40);
    view.defPosition("d6", 140, 172, 40, 40);
    view.defPosition("e6", 180, 172, 40, 40);
    view.defPosition("f6", 220, 172, 40, 40);
    view.defPosition("g6", 260, 172, 40, 40);
    view.defPosition("h6", 300, 172, 40, 40);
    view.defPosition("i6", 340, 172, 40, 40);
    view.defPosition("j6", 380, 172, 40, 40);
    view.defPosition("a5", 20, 212, 40, 40);
    view.defPosition("b5", 60, 212, 40, 40);
    view.defPosition("c5", 100, 212, 40, 40);
    view.defPosition("d5", 140, 212, 40, 40);
    view.defPosition("e5", 180, 212, 40, 40);
    view.defPosition("f5", 220, 212, 40, 40);
    view.defPosition("g5", 260, 212, 40, 40);
    view.defPosition("h5", 300, 212, 40, 40);
    view.defPosition("i5", 340, 212, 40, 40);
    view.defPosition("j5", 380, 212, 40, 40);
    view.defPosition("a4", 20, 252, 40, 40);
    view.defPosition("b4", 60, 252, 40, 40);
    view.defPosition("c4", 100, 252, 40, 40);
    view.defPosition("d4", 140, 252, 40, 40);
    view.defPosition("e4", 180, 252, 40, 40);
    view.defPosition("f4", 220, 252, 40, 40);
    view.defPosition("g4", 260, 252, 40, 40);
    view.defPosition("h4", 300, 252, 40, 40);
    view.defPosition("i4", 340, 252, 40, 40);
    view.defPosition("j4", 380, 252, 40, 40);
    view.defPosition("a3", 20, 292, 40, 40);
    view.defPosition("b3", 60, 292, 40, 40);
    view.defPosition("c3", 100, 292, 40, 40);
    view.defPosition("d3", 140, 292, 40, 40);
    view.defPosition("e3", 180, 292, 40, 40);
    view.defPosition("f3", 220, 292, 40, 40);
    view.defPosition("g3", 260, 292, 40, 40);
    view.defPosition("h3", 300, 292, 40, 40);
    view.defPosition("i3", 340, 292, 40, 40);
    view.defPosition("j3", 380, 292, 40, 40);
    view.defPosition("a2", 20, 332, 40, 40);
    view.defPosition("b2", 60, 332, 40, 40);
    view.defPosition("c2", 100, 332, 40, 40);
    view.defPosition("d2", 140, 332, 40, 40);
    view.defPosition("e2", 180, 332, 40, 40);
    view.defPosition("f2", 220, 332, 40, 40);
    view.defPosition("g2", 260, 332, 40, 40);
    view.defPosition("h2", 300, 332, 40, 40);
    view.defPosition("i2", 340, 332, 40, 40);
    view.defPosition("j2", 380, 332, 40, 40);
    view.defPosition("a1", 20, 372, 40, 40);
    view.defPosition("b1", 60, 372, 40, 40);
    view.defPosition("c1", 100, 372, 40, 40);
    view.defPosition("d1", 140, 372, 40, 40);
    view.defPosition("e1", 180, 372, 40, 40);
    view.defPosition("f1", 220, 372, 40, 40);
    view.defPosition("g1", 260, 372, 40, 40);
    view.defPosition("h1", 300, 372, 40, 40);
    view.defPosition("i1", 340, 372, 40, 40);
    view.defPosition("j1", 380, 372, 40, 40);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "King");

	Dagaz.Model.defPopups( view);
/*
    view.defPopup("Promote2", 20 + (400 - (10 + 2*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);

    view.defPopup("Promote3", 20 + (400 - (10 + 3*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);
	view.defPopupPosition("X3", 10+2*42, 7, 40, 40);

	view.defPopup("Promote4", 20 + (400 - (10 + 4*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);
	view.defPopupPosition("X3", 10+2*42, 7, 40, 40);
	view.defPopupPosition("X4", 10+3*42, 7, 40, 40);

    view.defPopup("Promote5", 20 + (400 - (10 + 5*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);
	view.defPopupPosition("X3", 10+2*42, 7, 40, 40);
	view.defPopupPosition("X4", 10+3*42, 7, 40, 40);
	view.defPopupPosition("X5", 10+4*42, 7, 40, 40);

    view.defPopup("Promote6", 20 + (400 - (10 + 6*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);
	view.defPopupPosition("X3", 10+2*42, 7, 40, 40);
	view.defPopupPosition("X4", 10+3*42, 7, 40, 40);
	view.defPopupPosition("X5", 10+4*42, 7, 40, 40);
	view.defPopupPosition("X6", 10+5*42, 7, 40, 40);

    view.defPopup("Promote7", 20 + (400 - (10 + 7*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);
	view.defPopupPosition("X3", 10+2*42, 7, 40, 40);
	view.defPopupPosition("X4", 10+3*42, 7, 40, 40);
	view.defPopupPosition("X5", 10+4*42, 7, 40, 40);
	view.defPopupPosition("X6", 10+5*42, 7, 40, 40);
	view.defPopupPosition("X7", 10+6*42, 7, 40, 40);
*/
}
