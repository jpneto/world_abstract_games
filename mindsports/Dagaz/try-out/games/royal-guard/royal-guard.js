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
    design.checkVersion("royal-guard-invariant", "true");
    design.checkVersion("royal-guard-promotion", "true");
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");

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


    design.addPosition("a8", [0, 1, 8, 0, 0, 9, 0, 0]);
    design.addPosition("b8", [-1, 1, 8, 0, 0, 9, 7, 0]);
    design.addPosition("c8", [-1, 1, 8, 0, 0, 9, 7, 0]);
    design.addPosition("d8", [-1, 1, 8, 0, 0, 9, 7, 0]);
    design.addPosition("e8", [-1, 1, 8, 0, 0, 9, 7, 0]);
    design.addPosition("f8", [-1, 1, 8, 0, 0, 9, 7, 0]);
    design.addPosition("g8", [-1, 1, 8, 0, 0, 9, 7, 0]);
    design.addPosition("h8", [-1, 0, 8, 0, 0, 0, 7, 0]);
    design.addPosition("a7", [0, 1, 8, -7, -8, 9, 0, 0]);
    design.addPosition("b7", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("c7", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("d7", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("e7", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("f7", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("g7", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("h7", [-1, 0, 8, 0, -8, 0, 7, -9]);
    design.addPosition("a6", [0, 1, 8, -7, -8, 9, 0, 0]);
    design.addPosition("b6", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("c6", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("d6", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("e6", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("f6", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("g6", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("h6", [-1, 0, 8, 0, -8, 0, 7, -9]);
    design.addPosition("a5", [0, 1, 8, -7, -8, 9, 0, 0]);
    design.addPosition("b5", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("c5", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("d5", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("e5", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("f5", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("g5", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("h5", [-1, 0, 8, 0, -8, 0, 7, -9]);
    design.addPosition("a4", [0, 1, 8, -7, -8, 9, 0, 0]);
    design.addPosition("b4", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("c4", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("d4", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("e4", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("f4", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("g4", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("h4", [-1, 0, 8, 0, -8, 0, 7, -9]);
    design.addPosition("a3", [0, 1, 8, -7, -8, 9, 0, 0]);
    design.addPosition("b3", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("c3", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("d3", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("e3", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("f3", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("g3", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("h3", [-1, 0, 8, 0, -8, 0, 7, -9]);
    design.addPosition("a2", [0, 1, 8, -7, -8, 9, 0, 0]);
    design.addPosition("b2", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("c2", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("d2", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("e2", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("f2", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("g2", [-1, 1, 8, -7, -8, 9, 7, -9]);
    design.addPosition("h2", [-1, 0, 8, 0, -8, 0, 7, -9]);
    design.addPosition("a1", [0, 1, 0, -7, -8, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -7, -8, 0, 0, -9]);
    design.addPosition("c1", [-1, 1, 0, -7, -8, 0, 0, -9]);
    design.addPosition("d1", [-1, 1, 0, -7, -8, 0, 0, -9]);
    design.addPosition("e1", [-1, 1, 0, -7, -8, 0, 0, -9]);
    design.addPosition("f1", [-1, 1, 0, -7, -8, 0, 0, -9]);
    design.addPosition("g1", [-1, 1, 0, -7, -8, 0, 0, -9]);
    design.addPosition("h1", [-1, 0, 0, 0, -8, 0, 0, -9]);
    design.addPosition("X1", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X2", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X3", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("X4", [0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("last-rank", 1, [0, 1, 2, 3, 4, 5, 6, 7]);
    design.addZone("last-rank", 2, [56, 57, 58, 59, 60, 61, 62, 63]);
    design.addZone("third-rank", 1, [40, 41, 42, 43, 44, 45, 46, 47]);
    design.addZone("third-rank", 2, [16, 17, 18, 19, 20, 21, 22, 23]);
    design.addZone("black-zone", 1, [56, 58, 60, 62, 49, 51, 53, 55, 40, 42, 44, 46, 33, 35, 37, 39, 24, 26, 28, 30, 17, 19, 21, 23, 8, 10, 12, 14, 1, 3, 5, 7]);
    design.addZone("black-zone", 2, [56, 58, 60, 62, 49, 51, 53, 55, 40, 42, 44, 46, 33, 35, 37, 39, 24, 26, 28, 30, 17, 19, 21, 23, 8, 10, 12, 14, 1, 3, 5, 7]);
    design.addZone("white-diagonal", 1, [0, 9, 18, 27, 36, 37, 54, 63]);
    design.addZone("white-diagonal", 2, [0, 9, 18, 27, 36, 37, 54, 63]);
    design.addZone("black-diagonal", 1, [56, 49, 42, 35, 28, 21, 14, 7]);
    design.addZone("black-diagonal", 2, [56, 49, 42, 35, 28, 21, 14, 7]);
    design.addZone("colour-1-zone", 1, [8, 10, 12, 14, 24, 26, 28, 30, 40, 42, 44, 46, 56, 58, 60, 62]);
    design.addZone("colour-1-zone", 2, [8, 10, 12, 14, 24, 26, 28, 30, 40, 42, 44, 46, 56, 58, 60, 62]);
    design.addZone("colour-2-zone", 1, [0, 2, 4, 6, 16, 18, 20, 22, 32, 34, 36, 38, 48, 50, 52, 54]);
    design.addZone("colour-2-zone", 2, [0, 2, 4, 6, 16, 18, 20, 22, 32, 34, 36, 38, 48, 50, 52, 54]);
    design.addZone("colour-3-zone", 1, [9, 11, 13, 15, 25, 27, 29, 31, 41, 43, 45, 47, 57, 59, 61, 63]);
    design.addZone("colour-3-zone", 2, [9, 11, 13, 15, 25, 27, 29, 31, 41, 43, 45, 47, 57, 59, 61, 63]);
    design.addZone("colour-4-zone", 1, [1, 3, 5, 7, 17, 19, 21, 23, 33, 35, 37, 39, 49, 51, 53, 55]);
    design.addZone("colour-4-zone", 2, [1, 3, 5, 7, 17, 19, 21, 23, 33, 35, 37, 39, 49, 51, 53, 55]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	8);	// Queen
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	1);	// third-rank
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
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PROMOTE,	8);	// Queen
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
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	7);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-8);
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.PARAM,	0);	// $1
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.PARAM,	1);	// $2
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.PARAM,	2);	// $3
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.LITERAL,	6);	// Rook
    design.addCommand(7, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.PARAM,	3);	// $4
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.PARAM,	4);	// $5
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.PARAM,	0);	// $1
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	1);	// $2
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.PARAM,	2);	// $3
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	3);	// $4
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.LITERAL,	7);	// Rook-RG
    design.addCommand(8, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.PARAM,	4);	// $5
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.PARAM,	5);	// $6
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.PARAM,	6);	// $7
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.PROMOTE,	6);	// Rook
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end


    design.addPiece("Pawn", 0, 100);
    design.addMove(0, 0, [4], 0);
    design.addMove(0, 1, [4, 4], 0);
    design.addMove(0, 2, [7], 0);
    design.addMove(0, 2, [3], 0);
    design.addMove(0, 3, [1, 4, 4], 0);
    design.addMove(0, 3, [0, 4, 4], 0);

    design.addPiece("Pawn-RG", 1, 130);
    design.addMove(1, 0, [4], 0);
    design.addMove(1, 1, [4, 4], 0);
    design.addMove(1, 2, [7], 0);
    design.addMove(1, 2, [3], 0);
    design.addMove(1, 3, [1, 4, 4], 0);
    design.addMove(1, 3, [0, 4, 4], 0);
    design.addMove(1, 2, [4], 0);

    design.addPiece("Knight", 2, 320);
    design.addMove(2, 4, [4, 7], 0);
    design.addMove(2, 4, [4, 3], 0);
    design.addMove(2, 4, [2, 6], 0);
    design.addMove(2, 4, [2, 5], 0);
    design.addMove(2, 4, [0, 7], 0);
    design.addMove(2, 4, [0, 6], 0);
    design.addMove(2, 4, [1, 3], 0);
    design.addMove(2, 4, [1, 5], 0);

    design.addPiece("Knight-RG", 3, 370);
    design.addMove(3, 4, [4, 7], 0);
    design.addMove(3, 4, [4, 3], 0);
    design.addMove(3, 4, [2, 6], 0);
    design.addMove(3, 4, [2, 5], 0);
    design.addMove(3, 4, [0, 7], 0);
    design.addMove(3, 4, [0, 6], 0);
    design.addMove(3, 4, [1, 3], 0);
    design.addMove(3, 4, [1, 5], 0);
    design.addMove(3, 5, [4], 0);
    design.addMove(3, 5, [2], 0);
    design.addMove(3, 5, [0], 0);
    design.addMove(3, 5, [1], 0);
    design.addMove(3, 5, [7], 0);
    design.addMove(3, 5, [6], 0);
    design.addMove(3, 5, [3], 0);
    design.addMove(3, 5, [5], 0);

    design.addPiece("Bishop", 4, 330);
    design.addMove(4, 6, [7, 7], 0);
    design.addMove(4, 6, [6, 6], 0);
    design.addMove(4, 6, [3, 3], 0);
    design.addMove(4, 6, [5, 5], 0);

    design.addPiece("Bishop-RG", 5, 380);
    design.addMove(5, 6, [7, 7], 0);
    design.addMove(5, 6, [6, 6], 0);
    design.addMove(5, 6, [3, 3], 0);
    design.addMove(5, 6, [5, 5], 0);
    design.addMove(5, 5, [4], 0);
    design.addMove(5, 5, [2], 0);
    design.addMove(5, 5, [0], 0);
    design.addMove(5, 5, [1], 0);

    design.addPiece("Rook", 6, 500);
    design.addMove(6, 6, [4, 4], 0);
    design.addMove(6, 6, [2, 2], 0);
    design.addMove(6, 6, [0, 0], 0);
    design.addMove(6, 6, [1, 1], 0);

    design.addPiece("Rook-RG", 7, 550);
    design.addMove(7, 6, [4, 4], 0);
    design.addMove(7, 6, [2, 2], 0);
    design.addMove(7, 6, [0, 0], 0);
    design.addMove(7, 6, [1, 1], 0);
    design.addMove(7, 5, [7], 0);
    design.addMove(7, 5, [6], 0);
    design.addMove(7, 5, [3], 0);
    design.addMove(7, 5, [5], 0);

    design.addPiece("Queen", 8, 900);
    design.addMove(8, 6, [4, 4], 0);
    design.addMove(8, 6, [2, 2], 0);
    design.addMove(8, 6, [0, 0], 0);
    design.addMove(8, 6, [1, 1], 0);
    design.addMove(8, 6, [7, 7], 0);
    design.addMove(8, 6, [6, 6], 0);
    design.addMove(8, 6, [3, 3], 0);
    design.addMove(8, 6, [5, 5], 0);

    design.addPiece("King", 9, 20000);
    design.addMove(9, 5, [4], 0);
    design.addMove(9, 5, [2], 0);
    design.addMove(9, 5, [0], 0);
    design.addMove(9, 5, [1], 0);
    design.addMove(9, 5, [7], 0);
    design.addMove(9, 5, [6], 0);
    design.addMove(9, 5, [3], 0);
    design.addMove(9, 5, [5], 0);
    design.addMove(9, 7, [1, 1, 1, 0, 0], 0);
    design.addMove(9, 8, [0, 0, 0, 0, 1, 1, 1], 0);

    design.setup("White", "Pawn", 48);
    design.setup("White", "Pawn", 49);
    design.setup("White", "Pawn", 50);
    design.setup("White", "Pawn", 51);
    design.setup("White", "Pawn", 52);
    design.setup("White", "Pawn", 53);
    design.setup("White", "Pawn", 54);
    design.setup("White", "Pawn", 55);
    design.setup("White", "Rook-RG", 56);
    design.setup("White", "Rook", 63);
    design.setup("White", "Knight", 57);
    design.setup("White", "Knight-RG", 62);
    design.setup("White", "Bishop-RG", 58);
    design.setup("White", "Bishop", 61);
    design.setup("White", "Queen", 59);
    design.setup("White", "King", 60);
    design.setup("Black", "Pawn", 8);
    design.setup("Black", "Pawn", 9);
    design.setup("Black", "Pawn", 10);
    design.setup("Black", "Pawn", 11);
    design.setup("Black", "Pawn", 12);
    design.setup("Black", "Pawn", 13);
    design.setup("Black", "Pawn", 14);
    design.setup("Black", "Pawn", 15);
    design.setup("Black", "Rook-RG", 0);
    design.setup("Black", "Rook", 7);
    design.setup("Black", "Knight", 1);
    design.setup("Black", "Knight-RG", 6);
    design.setup("Black", "Bishop-RG", 2);
    design.setup("Black", "Bishop", 5);
    design.setup("Black", "Queen", 3);
    design.setup("Black", "King", 4);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackPawn", "Black Pawn");
    view.defPiece("WhitePawn-RG", "White Pawn-RG");
    view.defPiece("BlackPawn-RG", "Black Pawn-RG");
    view.defPiece("WhiteKnight", "White Knight");
    view.defPiece("BlackKnight", "Black Knight");
    view.defPiece("WhiteKnight-RG", "White Knight-RG");
    view.defPiece("BlackKnight-RG", "Black Knight-RG");
    view.defPiece("WhiteBishop", "White Bishop");
    view.defPiece("BlackBishop", "Black Bishop");
    view.defPiece("WhiteBishop-RG", "White Bishop-RG");
    view.defPiece("BlackBishop-RG", "Black Bishop-RG");
    view.defPiece("WhiteRook", "White Rook");
    view.defPiece("BlackRook", "Black Rook");
    view.defPiece("WhiteRook-RG", "White Rook-RG");
    view.defPiece("BlackRook-RG", "Black Rook-RG");
    view.defPiece("WhiteQueen", "White Queen");
    view.defPiece("BlackQueen", "Black Queen");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("a8", 20, 12, 50, 50);
    view.defPosition("b8", 70, 12, 50, 50);
    view.defPosition("c8", 120, 12, 50, 50);
    view.defPosition("d8", 170, 12, 50, 50);
    view.defPosition("e8", 220, 12, 50, 50);
    view.defPosition("f8", 270, 12, 50, 50);
    view.defPosition("g8", 320, 12, 50, 50);
    view.defPosition("h8", 370, 12, 50, 50);
    view.defPosition("a7", 20, 62, 50, 50);
    view.defPosition("b7", 70, 62, 50, 50);
    view.defPosition("c7", 120, 62, 50, 50);
    view.defPosition("d7", 170, 62, 50, 50);
    view.defPosition("e7", 220, 62, 50, 50);
    view.defPosition("f7", 270, 62, 50, 50);
    view.defPosition("g7", 320, 62, 50, 50);
    view.defPosition("h7", 370, 62, 50, 50);
    view.defPosition("a6", 20, 112, 50, 50);
    view.defPosition("b6", 70, 112, 50, 50);
    view.defPosition("c6", 120, 112, 50, 50);
    view.defPosition("d6", 170, 112, 50, 50);
    view.defPosition("e6", 220, 112, 50, 50);
    view.defPosition("f6", 270, 112, 50, 50);
    view.defPosition("g6", 320, 112, 50, 50);
    view.defPosition("h6", 370, 112, 50, 50);
    view.defPosition("a5", 20, 162, 50, 50);
    view.defPosition("b5", 70, 162, 50, 50);
    view.defPosition("c5", 120, 162, 50, 50);
    view.defPosition("d5", 170, 162, 50, 50);
    view.defPosition("e5", 220, 162, 50, 50);
    view.defPosition("f5", 270, 162, 50, 50);
    view.defPosition("g5", 320, 162, 50, 50);
    view.defPosition("h5", 370, 162, 50, 50);
    view.defPosition("a4", 20, 212, 50, 50);
    view.defPosition("b4", 70, 212, 50, 50);
    view.defPosition("c4", 120, 212, 50, 50);
    view.defPosition("d4", 170, 212, 50, 50);
    view.defPosition("e4", 220, 212, 50, 50);
    view.defPosition("f4", 270, 212, 50, 50);
    view.defPosition("g4", 320, 212, 50, 50);
    view.defPosition("h4", 370, 212, 50, 50);
    view.defPosition("a3", 20, 262, 50, 50);
    view.defPosition("b3", 70, 262, 50, 50);
    view.defPosition("c3", 120, 262, 50, 50);
    view.defPosition("d3", 170, 262, 50, 50);
    view.defPosition("e3", 220, 262, 50, 50);
    view.defPosition("f3", 270, 262, 50, 50);
    view.defPosition("g3", 320, 262, 50, 50);
    view.defPosition("h3", 370, 262, 50, 50);
    view.defPosition("a2", 20, 312, 50, 50);
    view.defPosition("b2", 70, 312, 50, 50);
    view.defPosition("c2", 120, 312, 50, 50);
    view.defPosition("d2", 170, 312, 50, 50);
    view.defPosition("e2", 220, 312, 50, 50);
    view.defPosition("f2", 270, 312, 50, 50);
    view.defPosition("g2", 320, 312, 50, 50);
    view.defPosition("h2", 370, 312, 50, 50);
    view.defPosition("a1", 20, 362, 50, 50);
    view.defPosition("b1", 70, 362, 50, 50);
    view.defPosition("c1", 120, 362, 50, 50);
    view.defPosition("d1", 170, 362, 50, 50);
    view.defPosition("e1", 220, 362, 50, 50);
    view.defPosition("f1", 270, 362, 50, 50);
    view.defPosition("g1", 320, 362, 50, 50);
    view.defPosition("h1", 370, 362, 50, 50);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "King");


	view.defPopup("Promote4", 20 + (400 - (10 + 4*(40+2) + 8))/2, 100);
	view.defPopupPosition("X1", 10, 7, 40, 40);
	view.defPopupPosition("X2", 10+42, 7, 40, 40);
	view.defPopupPosition("X3", 10+2*42, 7, 40, 40);
	view.defPopupPosition("X4", 10+3*42, 7, 40, 40);
}
