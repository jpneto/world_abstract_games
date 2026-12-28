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
	if (!_.isUndefined( Dagaz.Model.allow3foldKo)) design.checkVersion("ko", "3draw");
    design.checkVersion("yarishogi-invariant", "true");
    design.checkVersion("yarishogi-extension", "true");
    design.checkVersion("yarishogi-promotion", "true");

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

    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5, 8, 9, 10]);
    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5, 9, 8, 10]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("Y9", [0, 1, 9, 0, 0, 10, 0, 0, 0, 9, 0]);
    design.addPosition("a9", [-1, 1, 9, 0, 0, 10, 8, 0, 79, -1, 73]);
    design.addPosition("b9", [-1, 1, 9, 0, 0, 10, 8, 0, 78, -2, 73]);
    design.addPosition("c9", [-1, 1, 9, 0, 0, 10, 8, 0, 77, -3, 73]);
    design.addPosition("d9", [-1, 1, 9, 0, 0, 10, 8, 0, 76, -4, 73]);
    design.addPosition("e9", [-1, 1, 9, 0, 0, 10, 8, 0, 75, -5, 73]);
    design.addPosition("f9", [-1, 1, 9, 0, 0, 10, 8, 0, 74, -6, 73]);
    design.addPosition("g9", [-1, 1, 9, 0, 0, 10, 8, 0, 73, -7, 0]);
    design.addPosition("Z9", [-1, 0, 9, 0, 0, 0, 8, 0, 64, 9, 0]);
    design.addPosition("Y8", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a8", [-1, 1, 9, -8, -9, 10, 8, -10, 70, -10, -9]);
    design.addPosition("b8", [-1, 1, 9, -8, -9, 10, 8, -10, 69, -11, -9]);
    design.addPosition("c8", [-1, 1, 9, -8, -9, 10, 8, -10, 68, -12, -9]);
    design.addPosition("d8", [-1, 1, 9, -8, -9, 10, 8, -10, 67, -13, -9]);
    design.addPosition("e8", [-1, 1, 9, -8, -9, 10, 8, -10, 66, -14, -9]);
    design.addPosition("f8", [-1, 1, 9, -8, -9, 10, 8, -10, 65, -15, -9]);
    design.addPosition("g8", [-1, 1, 9, -8, -9, 10, 8, -10, 64, -16, -9]);
    design.addPosition("Z8", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y7", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a7", [-1, 1, 9, -8, -9, 10, 8, -10, 61, -19, -9]);
    design.addPosition("b7", [-1, 1, 9, -8, -9, 10, 8, -10, 60, -20, -9]);
    design.addPosition("c7", [-1, 1, 9, -8, -9, 10, 8, -10, 59, -21, -9]);
    design.addPosition("d7", [-1, 1, 9, -8, -9, 10, 8, -10, 58, -22, -9]);
    design.addPosition("e7", [-1, 1, 9, -8, -9, 10, 8, -10, 57, -23, -9]);
    design.addPosition("f7", [-1, 1, 9, -8, -9, 10, 8, -10, 56, -24, -9]);
    design.addPosition("g7", [-1, 1, 9, -8, -9, 10, 8, -10, 55, -25, -9]);
    design.addPosition("Z7", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y6", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a6", [-1, 1, 9, -8, -9, 10, 8, -10, 52, -28, -9]);
    design.addPosition("b6", [-1, 1, 9, -8, -9, 10, 8, -10, 51, -29, -9]);
    design.addPosition("c6", [-1, 1, 9, -8, -9, 10, 8, -10, 50, -30, -9]);
    design.addPosition("d6", [-1, 1, 9, -8, -9, 10, 8, -10, 49, -31, -9]);
    design.addPosition("e6", [-1, 1, 9, -8, -9, 10, 8, -10, 48, -32, -9]);
    design.addPosition("f6", [-1, 1, 9, -8, -9, 10, 8, -10, 47, -33, -9]);
    design.addPosition("g6", [-1, 1, 9, -8, -9, 10, 8, -10, 46, -34, -9]);
    design.addPosition("Z6", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y5", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a5", [-1, 1, 9, -8, -9, 10, 8, -10, 43, -37, -9]);
    design.addPosition("b5", [-1, 1, 9, -8, -9, 10, 8, -10, 42, -38, -9]);
    design.addPosition("c5", [-1, 1, 9, -8, -9, 10, 8, -10, 41, -39, -9]);
    design.addPosition("d5", [-1, 1, 9, -8, -9, 10, 8, -10, 40, -40, -9]);
    design.addPosition("e5", [-1, 1, 9, -8, -9, 10, 8, -10, 39, -41, -9]);
    design.addPosition("f5", [-1, 1, 9, -8, -9, 10, 8, -10, 38, -42, -9]);
    design.addPosition("g5", [-1, 1, 9, -8, -9, 10, 8, -10, 37, -43, -9]);
    design.addPosition("Z5", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y4", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a4", [-1, 1, 9, -8, -9, 10, 8, -10, 34, -46, -9]);
    design.addPosition("b4", [-1, 1, 9, -8, -9, 10, 8, -10, 33, -47, -9]);
    design.addPosition("c4", [-1, 1, 9, -8, -9, 10, 8, -10, 32, -48, -9]);
    design.addPosition("d4", [-1, 1, 9, -8, -9, 10, 8, -10, 31, -49, -9]);
    design.addPosition("e4", [-1, 1, 9, -8, -9, 10, 8, -10, 30, -50, -9]);
    design.addPosition("f4", [-1, 1, 9, -8, -9, 10, 8, -10, 29, -51, -9]);
    design.addPosition("g4", [-1, 1, 9, -8, -9, 10, 8, -10, 28, -52, -9]);
    design.addPosition("Z4", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y3", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a3", [-1, 1, 9, -8, -9, 10, 8, -10, 25, -55, -9]);
    design.addPosition("b3", [-1, 1, 9, -8, -9, 10, 8, -10, 24, -56, -9]);
    design.addPosition("c3", [-1, 1, 9, -8, -9, 10, 8, -10, 23, -57, -9]);
    design.addPosition("d3", [-1, 1, 9, -8, -9, 10, 8, -10, 22, -58, -9]);
    design.addPosition("e3", [-1, 1, 9, -8, -9, 10, 8, -10, 21, -59, -9]);
    design.addPosition("f3", [-1, 1, 9, -8, -9, 10, 8, -10, 20, -60, -9]);
    design.addPosition("g3", [-1, 1, 9, -8, -9, 10, 8, -10, 19, -61, -9]);
    design.addPosition("Z3", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y2", [0, 1, 9, -8, -9, 10, 0, 0, -9, 9, 0]);
    design.addPosition("a2", [-1, 1, 9, -8, -9, 10, 8, -10, 16, -64, -9]);
    design.addPosition("b2", [-1, 1, 9, -8, -9, 10, 8, -10, 15, -65, -9]);
    design.addPosition("c2", [-1, 1, 9, -8, -9, 10, 8, -10, 14, -66, -9]);
    design.addPosition("d2", [-1, 1, 9, -8, -9, 10, 8, -10, 13, -67, -9]);
    design.addPosition("e2", [-1, 1, 9, -8, -9, 10, 8, -10, 12, -68, -9]);
    design.addPosition("f2", [-1, 1, 9, -8, -9, 10, 8, -10, 11, -69, -9]);
    design.addPosition("g2", [-1, 1, 9, -8, -9, 10, 8, -10, 10, -70, -9]);
    design.addPosition("Z2", [-1, 0, 9, 0, -9, 0, 8, -10, -9, 9, 0]);
    design.addPosition("Y1", [0, 1, 0, -8, -9, 0, 0, 0, -9, -64, 0]);
    design.addPosition("a1", [-1, 1, 0, -8, -9, 0, 0, -10, 7, -73, -9]);
    design.addPosition("b1", [-1, 1, 0, -8, -9, 0, 0, -10, 6, -74, -9]);
    design.addPosition("c1", [-1, 1, 0, -8, -9, 0, 0, -10, 5, -75, -9]);
    design.addPosition("d1", [-1, 1, 0, -8, -9, 0, 0, -10, 4, -76, -9]);
    design.addPosition("e1", [-1, 1, 0, -8, -9, 0, 0, -10, 3, -77, -9]);
    design.addPosition("f1", [-1, 1, 0, -8, -9, 0, 0, -10, 2, -78, -9]);
    design.addPosition("g1", [-1, 1, 0, -8, -9, 0, 0, -10, 1, -79, -9]);
    design.addPosition("Z1", [-1, 0, 0, 0, -9, 0, 0, -10, -9, 0, 0]);

    design.addZone("play-zone", 2, [1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 37, 38, 39, 40, 41, 42, 43, 46, 47, 48, 49, 50, 51, 52, 55, 56, 57, 58, 59, 60, 61, 64, 65, 66, 67, 68, 69, 70, 73, 74, 75, 76, 77, 78, 79]);
    design.addZone("play-zone", 1, [1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 37, 38, 39, 40, 41, 42, 43, 46, 47, 48, 49, 50, 51, 52, 55, 56, 57, 58, 59, 60, 61, 64, 65, 66, 67, 68, 69, 70, 73, 74, 75, 76, 77, 78, 79]);
    design.addZone("promotion-zone", 2, [55, 56, 57, 58, 59, 60, 61, 64, 65, 66, 67, 68, 69, 70, 73, 74, 75, 76, 77, 78, 79]);
    design.addZone("promotion-zone", 1, [1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25]);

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
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.IF,	6);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-16);
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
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
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	21);	// position
    design.addCommand(3, ZRF.PARAM,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	10);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-11);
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

    design.addPiece("Knight", 1, 20);
    design.addMove(1, 1, [4, 7], 0);
    design.addMove(1, 1, [4, 3], 0);
    design.addMove(1, 2, [4, 4], 0);
    design.addMove(1, 3, [73, 1, 10], 0);

    design.addPiece("Bishop", 2, 20);
    design.addMove(2, 0, [7], 0);
    design.addMove(2, 0, [3], 0);
    design.addMove(2, 2, [4, 4], 0);
    design.addMove(2, 3, [73, 1, 10], 0);

    design.addPiece("Rook", 3, 30);
    design.addMove(3, 2, [4, 4], 0);
    design.addMove(3, 2, [1, 1], 0);
    design.addMove(3, 2, [0, 0], 0);
    design.addMove(3, 3, [73, 1, 10], 0);

    design.addPiece("Pawn", 4, 1);
    design.addMove(4, 0, [4], 0);
    design.addMove(4, 3, [73, 1, 10], 0);

    design.addPiece("KnightP", 5, 30);
    design.addMove(5, 0, [7], 0);
    design.addMove(5, 0, [4], 0);
    design.addMove(5, 0, [3], 0);
    design.addMove(5, 0, [0], 0);
    design.addMove(5, 0, [1], 0);
    design.addMove(5, 2, [2, 2], 0);

    design.addPiece("BishopP", 6, 30);
    design.addMove(6, 0, [7], 0);
    design.addMove(6, 0, [4], 0);
    design.addMove(6, 0, [3], 0);
    design.addMove(6, 0, [0], 0);
    design.addMove(6, 0, [1], 0);
    design.addMove(6, 2, [2, 2], 0);

    design.addPiece("RookP", 7, 34);
    design.addMove(7, 2, [4, 4], 0);
    design.addMove(7, 2, [1, 1], 0);
    design.addMove(7, 2, [0, 0], 0);
    design.addMove(7, 2, [2, 2], 0);

    design.addPiece("PawnP", 8, 18);
    design.addMove(8, 0, [7], 0);
    design.addMove(8, 0, [4], 0);
    design.addMove(8, 0, [3], 0);
    design.addMove(8, 2, [2, 2], 0);

    design.setup("Black", "King", 76);
    design.setup("Black", "Knight", 77);
    design.setup("Black", "Knight", 78);
    design.setup("Black", "Bishop", 74);
    design.setup("Black", "Bishop", 75);
    design.setup("Black", "Rook", 73);
    design.setup("Black", "Rook", 79);
    design.setup("Black", "Pawn", 55);
    design.setup("Black", "Pawn", 56);
    design.setup("Black", "Pawn", 57);
    design.setup("Black", "Pawn", 58);
    design.setup("Black", "Pawn", 59);
    design.setup("Black", "Pawn", 60);
    design.setup("Black", "Pawn", 61);
    design.setup("White", "King", 4);
    design.setup("White", "Knight", 2);
    design.setup("White", "Knight", 3);
    design.setup("White", "Bishop", 5);
    design.setup("White", "Bishop", 6);
    design.setup("White", "Rook", 1);
    design.setup("White", "Rook", 7);
    design.setup("White", "Pawn", 19);
    design.setup("White", "Pawn", 20);
    design.setup("White", "Pawn", 21);
    design.setup("White", "Pawn", 22);
    design.setup("White", "Pawn", 23);
    design.setup("White", "Pawn", 24);
    design.setup("White", "Pawn", 25);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackKing", "Black King");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKnight", "Black Knight");
    view.defPiece("WhiteKnight", "White Knight");
    view.defPiece("BlackBishop", "Black Bishop");
    view.defPiece("WhiteBishop", "White Bishop");
    view.defPiece("BlackRook", "Black Rook");
    view.defPiece("WhiteRook", "White Rook");
    view.defPiece("BlackPawn", "Black Pawn");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackKnightP", "Black KnightP");
    view.defPiece("WhiteKnightP", "White KnightP");
    view.defPiece("BlackBishopP", "Black BishopP");
    view.defPiece("WhiteBishopP", "White BishopP");
    view.defPiece("BlackRookP", "Black RookP");
    view.defPiece("WhiteRookP", "White RookP");
    view.defPiece("BlackPawnP", "Black PawnP");
    view.defPiece("WhitePawnP", "White PawnP");
 
    view.defPosition("Y9", 18, 15, 44, 44);
    view.defPosition("a9", 62, 15, 44, 44);
    view.defPosition("b9", 106, 15, 44, 44);
    view.defPosition("c9", 150, 15, 44, 44);
    view.defPosition("d9", 194, 15, 44, 44);
    view.defPosition("e9", 238, 15, 44, 44);
    view.defPosition("f9", 282, 15, 44, 44);
    view.defPosition("g9", 326, 15, 44, 44);
    view.defPosition("Z9", 370, 15, 44, 44);
    view.defPosition("Y8", 18, 59, 44, 44);
    view.defPosition("a8", 62, 59, 44, 44);
    view.defPosition("b8", 106, 59, 44, 44);
    view.defPosition("c8", 150, 59, 44, 44);
    view.defPosition("d8", 194, 59, 44, 44);
    view.defPosition("e8", 238, 59, 44, 44);
    view.defPosition("f8", 282, 59, 44, 44);
    view.defPosition("g8", 326, 59, 44, 44);
    view.defPosition("Z8", 370, 59, 44, 44);
    view.defPosition("Y7", 18, 103, 44, 44);
    view.defPosition("a7", 62, 103, 44, 44);
    view.defPosition("b7", 106, 103, 44, 44);
    view.defPosition("c7", 150, 103, 44, 44);
    view.defPosition("d7", 194, 103, 44, 44);
    view.defPosition("e7", 238, 103, 44, 44);
    view.defPosition("f7", 282, 103, 44, 44);
    view.defPosition("g7", 326, 103, 44, 44);
    view.defPosition("Z7", 370, 103, 44, 44);
    view.defPosition("Y6", 18, 147, 44, 44);
    view.defPosition("a6", 62, 147, 44, 44);
    view.defPosition("b6", 106, 147, 44, 44);
    view.defPosition("c6", 150, 147, 44, 44);
    view.defPosition("d6", 194, 147, 44, 44);
    view.defPosition("e6", 238, 147, 44, 44);
    view.defPosition("f6", 282, 147, 44, 44);
    view.defPosition("g6", 326, 147, 44, 44);
    view.defPosition("Z6", 370, 147, 44, 44);
    view.defPosition("Y5", 18, 191, 44, 44);
    view.defPosition("a5", 62, 191, 44, 44);
    view.defPosition("b5", 106, 191, 44, 44);
    view.defPosition("c5", 150, 191, 44, 44);
    view.defPosition("d5", 194, 191, 44, 44);
    view.defPosition("e5", 238, 191, 44, 44);
    view.defPosition("f5", 282, 191, 44, 44);
    view.defPosition("g5", 326, 191, 44, 44);
    view.defPosition("Z5", 370, 191, 44, 44);
    view.defPosition("Y4", 18, 235, 44, 44);
    view.defPosition("a4", 62, 235, 44, 44);
    view.defPosition("b4", 106, 235, 44, 44);
    view.defPosition("c4", 150, 235, 44, 44);
    view.defPosition("d4", 194, 235, 44, 44);
    view.defPosition("e4", 238, 235, 44, 44);
    view.defPosition("f4", 282, 235, 44, 44);
    view.defPosition("g4", 326, 235, 44, 44);
    view.defPosition("Z4", 370, 235, 44, 44);
    view.defPosition("Y3", 18, 279, 44, 44);
    view.defPosition("a3", 62, 279, 44, 44);
    view.defPosition("b3", 106, 279, 44, 44);
    view.defPosition("c3", 150, 279, 44, 44);
    view.defPosition("d3", 194, 279, 44, 44);
    view.defPosition("e3", 238, 279, 44, 44);
    view.defPosition("f3", 282, 279, 44, 44);
    view.defPosition("g3", 326, 279, 44, 44);
    view.defPosition("Z3", 370, 279, 44, 44);
    view.defPosition("Y2", 18, 323, 44, 44);
    view.defPosition("a2", 62, 323, 44, 44);
    view.defPosition("b2", 106, 323, 44, 44);
    view.defPosition("c2", 150, 323, 44, 44);
    view.defPosition("d2", 194, 323, 44, 44);
    view.defPosition("e2", 238, 323, 44, 44);
    view.defPosition("f2", 282, 323, 44, 44);
    view.defPosition("g2", 326, 323, 44, 44);
    view.defPosition("Z2", 370, 323, 44, 44);
    view.defPosition("Y1", 18, 367, 44, 44);
    view.defPosition("a1", 62, 367, 44, 44);
    view.defPosition("b1", 106, 367, 44, 44);
    view.defPosition("c1", 150, 367, 44, 44);
    view.defPosition("d1", 194, 367, 44, 44);
    view.defPosition("e1", 238, 367, 44, 44);
    view.defPosition("f1", 282, 367, 44, 44);
    view.defPosition("g1", 326, 367, 44, 44);
    view.defPosition("Z1", 370, 367, 44, 44);
}
