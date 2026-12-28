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
//    design.checkVersion("smart-moves", "from");		//	prevents auto-complete !?!
    design.checkVersion("complete-partial", "true");		//	auto-complete
    design.checkVersion("pass-turn", "false");
    design.checkVersion("shared-pieces", "true");
	if (!_.isUndefined( Dagaz.Model.allow3foldKo)) design.checkVersion("ko", "3draw");
    design.checkVersion("roocala-invariant", "true");

    design.addDirection("toc");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("tor");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("next-pit");

    design.addPlayer("White", [5, 3, 6, 1, 7, 0, 2, 4, 8]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7, 8]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("g7c", [0, 8, 0, 0, 1, 49, 7, 0, 7]);
    design.addPosition("f7c", [0, 8, 0, 0, 1, 49, 7, -1, -1]);
    design.addPosition("e7c", [0, 8, 0, 0, 1, 49, 7, -1, -1]);
    design.addPosition("d7c", [0, 8, 0, 0, 0, 49, 7, -1, -1]);
    design.addPosition("c7c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b7c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a7c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g6c", [0, 8, -7, 0, 1, 49, 7, 0, 7]);
    design.addPosition("f6c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("e6c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("d6c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("c6c", [0, 8, 0, -8, 0, 49, 7, -1, -8]);
    design.addPosition("b6c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a6c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g5c", [0, 8, -7, 0, 1, 49, 7, 0, 7]);
    design.addPosition("f5c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("e5c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("d5c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("c5c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("b5c", [0, 8, 0, -8, 0, 49, 7, -1, -8]);
    design.addPosition("a5c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g4c", [0, 8, -7, 0, 1, 49, 0, 0, 8]);
    design.addPosition("f4c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("e4c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("d4c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("c4c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("b4c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("a4c", [0, 0, 0, -8, 0, 49, 7, -1, -8]);
    design.addPosition("g3c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f3c", [0, 8, -7, -8, 1, 49, 0, 0, 8]);
    design.addPosition("e3c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("d3c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("c3c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("b3c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("a3c", [0, 0, -7, -8, 0, 49, 7, -1, -7]);
    design.addPosition("g2c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f2c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e2c", [0, 8, -7, -8, 1, 49, 0, 0, 8]);
    design.addPosition("d2c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("c2c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("b2c", [0, 8, -7, -8, 1, 49, 7, -1, 0]);
    design.addPosition("a2c", [0, 0, -7, -8, 0, 49, 7, -1, -7]);
    design.addPosition("g1c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f1c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e1c", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d1c", [0, 0, -7, -8, 1, 49, 0, 0, 1]);
    design.addPosition("c1c", [0, 0, -7, -8, 1, 49, 0, -1, 1]);
    design.addPosition("b1c", [0, 0, -7, -8, 1, 49, 0, -1, 1]);
    design.addPosition("a1c", [0, 0, -7, -8, 0, 49, 0, -1, -7]);
    design.addPosition("g7r", [-49, 8, 0, 0, 1, 0, 7, 0, 0]);
    design.addPosition("f7r", [-49, 8, 0, 0, 1, 0, 7, -1, 0]);
    design.addPosition("e7r", [-49, 8, 0, 0, 1, 0, 7, -1, 0]);
    design.addPosition("d7r", [-49, 8, 0, 0, 0, 0, 7, -1, 0]);
    design.addPosition("c7r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b7r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a7r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g6r", [-49, 8, -7, 0, 1, 0, 7, 0, 0]);
    design.addPosition("f6r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("e6r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("d6r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("c6r", [-49, 8, 0, -8, 0, 0, 7, -1, 0]);
    design.addPosition("b6r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a6r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g5r", [-49, 8, -7, 0, 1, 0, 7, 0, 0]);
    design.addPosition("f5r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("e5r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("d5r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("c5r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("b5r", [-49, 8, 0, -8, 0, 0, 7, -1, 0]);
    design.addPosition("a5r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g4r", [-49, 8, -7, 0, 1, 0, 0, 0, 0]);
    design.addPosition("f4r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("e4r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("d4r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("c4r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("b4r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("a4r", [-49, 0, 0, -8, 0, 0, 7, -1, 0]);
    design.addPosition("g3r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f3r", [-49, 8, -7, -8, 1, 0, 0, 0, 0]);
    design.addPosition("e3r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("d3r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("c3r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("b3r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("a3r", [-49, 0, -7, -8, 0, 0, 7, -1, 0]);
    design.addPosition("g2r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f2r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e2r", [-49, 8, -7, -8, 1, 0, 0, 0, 0]);
    design.addPosition("d2r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("c2r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("b2r", [-49, 8, -7, -8, 1, 0, 7, -1, 0]);
    design.addPosition("a2r", [-49, 0, -7, -8, 0, 0, 7, -1, 0]);
    design.addPosition("g1r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f1r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e1r", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d1r", [-49, 0, -7, -8, 1, 0, 0, 0, 0]);
    design.addPosition("c1r", [-49, 0, -7, -8, 1, 0, 0, -1, 0]);
    design.addPosition("b1r", [-49, 0, -7, -8, 1, 0, 0, -1, 0]);
    design.addPosition("a1r", [-49, 0, -7, -8, 0, 0, 0, -1, 0]);
    design.addPosition("wcpt", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("bcpt", [0, 0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("board-zone", 1, [49, 56, 50, 63, 57, 51, 70, 64, 58, 52, 71, 65, 59, 78, 72, 66, 60, 79, 73, 67, 86, 80, 74, 68, 87, 81, 75, 94, 88, 82, 76, 95, 89, 83, 96, 90, 97, 0, 7, 1, 14, 8, 2, 21, 15, 9, 3, 22, 16, 10, 29, 23, 17, 11, 30, 24, 18, 37, 31, 25, 19, 38, 32, 26, 45, 39, 33, 27, 46, 40, 34, 47, 41, 48]);
    design.addZone("board-zone", 2, [49, 56, 50, 63, 57, 51, 70, 64, 58, 52, 71, 65, 59, 78, 72, 66, 60, 79, 73, 67, 86, 80, 74, 68, 87, 81, 75, 94, 88, 82, 76, 95, 89, 83, 96, 90, 97, 0, 7, 1, 14, 8, 2, 21, 15, 9, 3, 22, 16, 10, 29, 23, 17, 11, 30, 24, 18, 37, 31, 25, 19, 38, 32, 26, 45, 39, 33, 27, 46, 40, 34, 47, 41, 48]);
    design.addZone("owned-zone", 1, [86, 68, 94, 76, 95, 83, 96, 90, 97, 37, 19, 45, 27, 46, 34, 47, 41, 48]);
    design.addZone("owned-zone", 2, [49, 56, 50, 63, 51, 70, 52, 78, 60, 0, 7, 1, 14, 2, 21, 3, 29, 11]);
    design.addZone("oppon-zone", 1, [49, 56, 50, 63, 51, 70, 52, 78, 60, 0, 7, 1, 14, 2, 21, 3, 29, 11]);
    design.addZone("oppon-zone", 2, [86, 68, 94, 76, 95, 83, 96, 90, 97, 37, 19, 45, 27, 46, 34, 47, 41, 48]);
    design.addZone("capt-zone", 1, [98]);
    design.addZone("capt-zone", 2, [99]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	10);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-17);
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.IN_ZONE,	2);	// oppon-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	2);	// oppon-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Rook", 0);
    design.addMove(0, 0, [0, 3, 0, 3, 0], 0);
    design.addMove(0, 0, [0, 1, 0, 1, 0], 0);
    design.addMove(0, 0, [0, 2, 0, 2, 0], 0);
    design.addMove(0, 0, [0, 4, 0, 4, 0], 0);
    design.addMove(0, 0, [0, 7, 0, 7, 0], 0);
    design.addMove(0, 0, [0, 6, 0, 6, 0], 0);
    design.addMove(0, 1, [0, 3], 1);
    design.addMove(0, 1, [0, 1], 1);
    design.addMove(0, 1, [0, 2], 1);
    design.addMove(0, 1, [0, 4], 1);
    design.addMove(0, 1, [0, 7], 1);
    design.addMove(0, 1, [0, 6], 1);

    design.addPiece("Checker", 1);
    design.addMove(1, 2, [3], 2);
    design.addMove(1, 2, [1], 2);
    design.addMove(1, 2, [2], 2);
    design.addMove(1, 2, [4], 2);
    design.addMove(1, 2, [7], 2);
    design.addMove(1, 2, [6], 2);

    design.addPiece("Checker2", 2);
    design.addMove(2, 2, [3], 2);
    design.addMove(2, 2, [1], 2);
    design.addMove(2, 2, [2], 2);
    design.addMove(2, 2, [4], 2);
    design.addMove(2, 2, [7], 2);
    design.addMove(2, 2, [6], 2);

    design.addPiece("Checker3", 3);
    design.addMove(3, 2, [3], 2);
    design.addMove(3, 2, [1], 2);
    design.addMove(3, 2, [2], 2);
    design.addMove(3, 2, [4], 2);
    design.addMove(3, 2, [7], 2);
    design.addMove(3, 2, [6], 2);

    design.addPiece("Checker4", 4);
    design.addMove(4, 2, [3], 2);
    design.addMove(4, 2, [1], 2);
    design.addMove(4, 2, [2], 2);
    design.addMove(4, 2, [4], 2);
    design.addMove(4, 2, [7], 2);
    design.addMove(4, 2, [6], 2);

    design.addPiece("Checker5", 5);
    design.addMove(5, 2, [3], 2);
    design.addMove(5, 2, [1], 2);
    design.addMove(5, 2, [2], 2);
    design.addMove(5, 2, [4], 2);
    design.addMove(5, 2, [7], 2);
    design.addMove(5, 2, [6], 2);

    design.addPiece("Checker6", 6);
    design.addMove(6, 2, [3], 2);
    design.addMove(6, 2, [1], 2);
    design.addMove(6, 2, [2], 2);
    design.addMove(6, 2, [4], 2);
    design.addMove(6, 2, [7], 2);
    design.addMove(6, 2, [6], 2);

    design.addPiece("Checker7", 7);
    design.addMove(7, 2, [3], 2);
    design.addMove(7, 2, [1], 2);
    design.addMove(7, 2, [2], 2);
    design.addMove(7, 2, [4], 2);
    design.addMove(7, 2, [7], 2);
    design.addMove(7, 2, [6], 2);

    design.addPiece("Checker8", 8);
    design.addMove(8, 2, [3], 2);
    design.addMove(8, 2, [1], 2);
    design.addMove(8, 2, [2], 2);
    design.addMove(8, 2, [4], 2);
    design.addMove(8, 2, [7], 2);
    design.addMove(8, 2, [6], 2);

    design.addPiece("Checker9", 9);
    design.addMove(9, 2, [3], 2);
    design.addMove(9, 2, [1], 2);
    design.addMove(9, 2, [2], 2);
    design.addMove(9, 2, [4], 2);
    design.addMove(9, 2, [7], 2);
    design.addMove(9, 2, [6], 2);

    design.addPiece("Checker10", 10);
    design.addMove(10, 2, [3], 2);
    design.addMove(10, 2, [1], 2);
    design.addMove(10, 2, [2], 2);
    design.addMove(10, 2, [4], 2);
    design.addMove(10, 2, [7], 2);
    design.addMove(10, 2, [6], 2);

    design.addPiece("Checker11", 11);
    design.addMove(11, 2, [3], 2);
    design.addMove(11, 2, [1], 2);
    design.addMove(11, 2, [2], 2);
    design.addMove(11, 2, [4], 2);
    design.addMove(11, 2, [7], 2);
    design.addMove(11, 2, [6], 2);

    design.addPiece("Checker12", 12);
    design.addMove(12, 2, [3], 2);
    design.addMove(12, 2, [1], 2);
    design.addMove(12, 2, [2], 2);
    design.addMove(12, 2, [4], 2);
    design.addMove(12, 2, [7], 2);
    design.addMove(12, 2, [6], 2);

    design.addPiece("Checker13", 13);
    design.addMove(13, 2, [3], 2);
    design.addMove(13, 2, [1], 2);
    design.addMove(13, 2, [2], 2);
    design.addMove(13, 2, [4], 2);
    design.addMove(13, 2, [7], 2);
    design.addMove(13, 2, [6], 2);

    design.addPiece("Checker14", 14);
    design.addMove(14, 2, [3], 2);
    design.addMove(14, 2, [1], 2);
    design.addMove(14, 2, [2], 2);
    design.addMove(14, 2, [4], 2);
    design.addMove(14, 2, [7], 2);
    design.addMove(14, 2, [6], 2);

    design.addPiece("Checker15", 15);
    design.addMove(15, 2, [3], 2);
    design.addMove(15, 2, [1], 2);
    design.addMove(15, 2, [2], 2);
    design.addMove(15, 2, [4], 2);
    design.addMove(15, 2, [7], 2);
    design.addMove(15, 2, [6], 2);

    design.addPiece("Checker16", 16);
    design.addMove(16, 2, [3], 2);
    design.addMove(16, 2, [1], 2);
    design.addMove(16, 2, [2], 2);
    design.addMove(16, 2, [4], 2);
    design.addMove(16, 2, [7], 2);
    design.addMove(16, 2, [6], 2);

    design.addPiece("Checker17", 17);
    design.addMove(17, 2, [3], 2);
    design.addMove(17, 2, [1], 2);
    design.addMove(17, 2, [2], 2);
    design.addMove(17, 2, [4], 2);
    design.addMove(17, 2, [7], 2);
    design.addMove(17, 2, [6], 2);

    design.addPiece("Checker18", 18);
    design.addMove(18, 2, [3], 2);
    design.addMove(18, 2, [1], 2);
    design.addMove(18, 2, [2], 2);
    design.addMove(18, 2, [4], 2);
    design.addMove(18, 2, [7], 2);
    design.addMove(18, 2, [6], 2);

    design.addPiece("Checker19", 19);
    design.addMove(19, 2, [3], 2);
    design.addMove(19, 2, [1], 2);
    design.addMove(19, 2, [2], 2);
    design.addMove(19, 2, [4], 2);
    design.addMove(19, 2, [7], 2);
    design.addMove(19, 2, [6], 2);

    design.addPiece("Checker20", 20);
    design.addMove(20, 2, [3], 2);
    design.addMove(20, 2, [1], 2);
    design.addMove(20, 2, [2], 2);
    design.addMove(20, 2, [4], 2);
    design.addMove(20, 2, [7], 2);
    design.addMove(20, 2, [6], 2);

    design.addPiece("Checker21", 21);
    design.addMove(21, 2, [3], 2);
    design.addMove(21, 2, [1], 2);
    design.addMove(21, 2, [2], 2);
    design.addMove(21, 2, [4], 2);
    design.addMove(21, 2, [7], 2);
    design.addMove(21, 2, [6], 2);

    design.addPiece("Checker22", 22);
    design.addMove(22, 2, [3], 2);
    design.addMove(22, 2, [1], 2);
    design.addMove(22, 2, [2], 2);
    design.addMove(22, 2, [4], 2);
    design.addMove(22, 2, [7], 2);
    design.addMove(22, 2, [6], 2);

    design.addPiece("Checker23", 23);
    design.addMove(23, 2, [3], 2);
    design.addMove(23, 2, [1], 2);
    design.addMove(23, 2, [2], 2);
    design.addMove(23, 2, [4], 2);
    design.addMove(23, 2, [7], 2);
    design.addMove(23, 2, [6], 2);

    design.addPiece("Checker24", 24);
    design.addMove(24, 2, [3], 2);
    design.addMove(24, 2, [1], 2);
    design.addMove(24, 2, [2], 2);
    design.addMove(24, 2, [4], 2);
    design.addMove(24, 2, [7], 2);
    design.addMove(24, 2, [6], 2);

    design.addPiece("Checker25", 25);
    design.addMove(25, 2, [3], 2);
    design.addMove(25, 2, [1], 2);
    design.addMove(25, 2, [2], 2);
    design.addMove(25, 2, [4], 2);
    design.addMove(25, 2, [7], 2);
    design.addMove(25, 2, [6], 2);

    design.addPiece("Checker26", 26);
    design.addMove(26, 2, [3], 2);
    design.addMove(26, 2, [1], 2);
    design.addMove(26, 2, [2], 2);
    design.addMove(26, 2, [4], 2);
    design.addMove(26, 2, [7], 2);
    design.addMove(26, 2, [6], 2);

    design.addPiece("Checker27", 27);
    design.addMove(27, 2, [3], 2);
    design.addMove(27, 2, [1], 2);
    design.addMove(27, 2, [2], 2);
    design.addMove(27, 2, [4], 2);
    design.addMove(27, 2, [7], 2);
    design.addMove(27, 2, [6], 2);

    design.addPiece("Checker28", 28);
    design.addMove(28, 2, [3], 2);
    design.addMove(28, 2, [1], 2);
    design.addMove(28, 2, [2], 2);
    design.addMove(28, 2, [4], 2);
    design.addMove(28, 2, [7], 2);
    design.addMove(28, 2, [6], 2);

    design.addPiece("Checker29", 29);
    design.addMove(29, 2, [3], 2);
    design.addMove(29, 2, [1], 2);
    design.addMove(29, 2, [2], 2);
    design.addMove(29, 2, [4], 2);
    design.addMove(29, 2, [7], 2);
    design.addMove(29, 2, [6], 2);

    design.addPiece("Checker30", 30);
    design.addMove(30, 2, [3], 2);
    design.addMove(30, 2, [1], 2);
    design.addMove(30, 2, [2], 2);
    design.addMove(30, 2, [4], 2);
    design.addMove(30, 2, [7], 2);
    design.addMove(30, 2, [6], 2);

    design.addPiece("Checker31", 31);
    design.addMove(31, 2, [3], 2);
    design.addMove(31, 2, [1], 2);
    design.addMove(31, 2, [2], 2);
    design.addMove(31, 2, [4], 2);
    design.addMove(31, 2, [7], 2);
    design.addMove(31, 2, [6], 2);

    design.addPiece("Checker32", 32);
    design.addMove(32, 2, [3], 2);
    design.addMove(32, 2, [1], 2);
    design.addMove(32, 2, [2], 2);
    design.addMove(32, 2, [4], 2);
    design.addMove(32, 2, [7], 2);
    design.addMove(32, 2, [6], 2);

    design.addPiece("Checker33", 33);
    design.addMove(33, 2, [3], 2);
    design.addMove(33, 2, [1], 2);
    design.addMove(33, 2, [2], 2);
    design.addMove(33, 2, [4], 2);
    design.addMove(33, 2, [7], 2);
    design.addMove(33, 2, [6], 2);

    design.addPiece("Checker34", 34);
    design.addMove(34, 2, [3], 2);
    design.addMove(34, 2, [1], 2);
    design.addMove(34, 2, [2], 2);
    design.addMove(34, 2, [4], 2);
    design.addMove(34, 2, [7], 2);
    design.addMove(34, 2, [6], 2);

    design.addPiece("Checker35", 35);
    design.addMove(35, 2, [3], 2);
    design.addMove(35, 2, [1], 2);
    design.addMove(35, 2, [2], 2);
    design.addMove(35, 2, [4], 2);
    design.addMove(35, 2, [7], 2);
    design.addMove(35, 2, [6], 2);

    design.addPiece("Checker36", 36);
    design.addMove(36, 2, [3], 2);
    design.addMove(36, 2, [1], 2);
    design.addMove(36, 2, [2], 2);
    design.addMove(36, 2, [4], 2);
    design.addMove(36, 2, [7], 2);
    design.addMove(36, 2, [6], 2);

    design.setup("Black", "Rook", 71);
    design.setup("Black", "Rook", 59);
    design.setup("Black", "Checker2", 0);
    design.setup("Black", "Checker2", 7);
    design.setup("Black", "Checker2", 1);
    design.setup("Black", "Checker2", 14);
    design.setup("Black", "Checker2", 2);
    design.setup("Black", "Checker2", 21);
    design.setup("Black", "Checker2", 3);
    design.setup("Black", "Checker2", 29);
    design.setup("Black", "Checker2", 11);
    design.setup("White", "Checker2", 37);
    design.setup("White", "Checker2", 19);
    design.setup("White", "Checker2", 45);
    design.setup("White", "Checker2", 27);
    design.setup("White", "Checker2", 46);
    design.setup("White", "Checker2", 34);
    design.setup("White", "Checker2", 47);
    design.setup("White", "Checker2", 41);
    design.setup("White", "Checker2", 48);
    design.setup("White", "Rook", 87);
    design.setup("White", "Rook", 75);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteRook", "White Rook");
    view.defPiece("BlackRook", "Black Rook");
    view.defPiece("WhiteChecker", "White Checker");
    view.defPiece("BlackChecker", "Black Checker");
    view.defPiece("WhiteChecker2", "White Checker2");
    view.defPiece("BlackChecker2", "Black Checker2");
    view.defPiece("WhiteChecker3", "White Checker3");
    view.defPiece("BlackChecker3", "Black Checker3");
    view.defPiece("WhiteChecker4", "White Checker4");
    view.defPiece("BlackChecker4", "Black Checker4");
    view.defPiece("WhiteChecker5", "White Checker5");
    view.defPiece("BlackChecker5", "Black Checker5");
    view.defPiece("WhiteChecker6", "White Checker6");
    view.defPiece("BlackChecker6", "Black Checker6");
    view.defPiece("WhiteChecker7", "White Checker7");
    view.defPiece("BlackChecker7", "Black Checker7");
    view.defPiece("WhiteChecker8", "White Checker8");
    view.defPiece("BlackChecker8", "Black Checker8");
    view.defPiece("WhiteChecker9", "White Checker9");
    view.defPiece("BlackChecker9", "Black Checker9");
    view.defPiece("WhiteChecker10", "White Checker10");
    view.defPiece("BlackChecker10", "Black Checker10");
    view.defPiece("WhiteChecker11", "White Checker11");
    view.defPiece("BlackChecker11", "Black Checker11");
    view.defPiece("WhiteChecker12", "White Checker12");
    view.defPiece("BlackChecker12", "Black Checker12");
    view.defPiece("WhiteChecker13", "White Checker13");
    view.defPiece("BlackChecker13", "Black Checker13");
    view.defPiece("WhiteChecker14", "White Checker14");
    view.defPiece("BlackChecker14", "Black Checker14");
    view.defPiece("WhiteChecker15", "White Checker15");
    view.defPiece("BlackChecker15", "Black Checker15");
    view.defPiece("WhiteChecker16", "White Checker16");
    view.defPiece("BlackChecker16", "Black Checker16");
    view.defPiece("WhiteChecker17", "White Checker17");
    view.defPiece("BlackChecker17", "Black Checker17");
    view.defPiece("WhiteChecker18", "White Checker18");
    view.defPiece("BlackChecker18", "Black Checker18");
    view.defPiece("WhiteChecker19", "White Checker19");
    view.defPiece("BlackChecker19", "Black Checker19");
    view.defPiece("WhiteChecker20", "White Checker20");
    view.defPiece("BlackChecker20", "Black Checker20");
    view.defPiece("WhiteChecker21", "White Checker21");
    view.defPiece("BlackChecker21", "Black Checker21");
    view.defPiece("WhiteChecker22", "White Checker22");
    view.defPiece("BlackChecker22", "Black Checker22");
    view.defPiece("WhiteChecker23", "White Checker23");
    view.defPiece("BlackChecker23", "Black Checker23");
    view.defPiece("WhiteChecker24", "White Checker24");
    view.defPiece("BlackChecker24", "Black Checker24");
    view.defPiece("WhiteChecker25", "White Checker25");
    view.defPiece("BlackChecker25", "Black Checker25");
    view.defPiece("WhiteChecker26", "White Checker26");
    view.defPiece("BlackChecker26", "Black Checker26");
    view.defPiece("WhiteChecker27", "White Checker27");
    view.defPiece("BlackChecker27", "Black Checker27");
    view.defPiece("WhiteChecker28", "White Checker28");
    view.defPiece("BlackChecker28", "Black Checker28");
    view.defPiece("WhiteChecker29", "White Checker29");
    view.defPiece("BlackChecker29", "Black Checker29");
    view.defPiece("WhiteChecker30", "White Checker30");
    view.defPiece("BlackChecker30", "Black Checker30");
    view.defPiece("WhiteChecker31", "White Checker31");
    view.defPiece("BlackChecker31", "Black Checker31");
    view.defPiece("WhiteChecker32", "White Checker32");
    view.defPiece("BlackChecker32", "Black Checker32");
    view.defPiece("WhiteChecker33", "White Checker33");
    view.defPiece("BlackChecker33", "Black Checker33");
    view.defPiece("WhiteChecker34", "White Checker34");
    view.defPiece("BlackChecker34", "Black Checker34");
    view.defPiece("WhiteChecker35", "White Checker35");
    view.defPiece("BlackChecker35", "Black Checker35");
    view.defPiece("WhiteChecker36", "White Checker36");
    view.defPiece("BlackChecker36", "Black Checker36");
 
    view.defPosition("g7c", 216, 55, 23, 45);
    view.defPosition("f7c", 264, 78, 23, 45);
    view.defPosition("e7c", 312, 101, 23, 45);
    view.defPosition("d7c", 360, 124, 23, 45);
    view.defPosition("c7c", 408, 147, 23, 45);
    view.defPosition("b7c", 456, 170, 23, 45);
    view.defPosition("a7c", 504, 193, 23, 45);
    view.defPosition("g6c", 168, 78, 23, 45);
    view.defPosition("f6c", 216, 101, 23, 45);
    view.defPosition("e6c", 264, 124, 23, 45);
    view.defPosition("d6c", 312, 147, 23, 45);
    view.defPosition("c6c", 360, 170, 23, 45);
    view.defPosition("b6c", 408, 193, 23, 45);
    view.defPosition("a6c", 456, 216, 23, 45);
    view.defPosition("g5c", 120, 101, 23, 45);
    view.defPosition("f5c", 168, 124, 23, 45);
    view.defPosition("e5c", 216, 147, 23, 45);
    view.defPosition("d5c", 264, 170, 23, 45);
    view.defPosition("c5c", 312, 193, 23, 45);
    view.defPosition("b5c", 360, 216, 23, 45);
    view.defPosition("a5c", 408, 239, 23, 45);
    view.defPosition("g4c", 72, 124, 23, 45);
    view.defPosition("f4c", 120, 147, 23, 45);
    view.defPosition("e4c", 168, 170, 23, 45);
    view.defPosition("d4c", 216, 193, 23, 45);
    view.defPosition("c4c", 264, 216, 23, 45);
    view.defPosition("b4c", 312, 239, 23, 45);
    view.defPosition("a4c", 360, 262, 23, 45);
    view.defPosition("g3c", 24, 147, 23, 45);
    view.defPosition("f3c", 72, 170, 23, 45);
    view.defPosition("e3c", 120, 193, 23, 45);
    view.defPosition("d3c", 168, 216, 23, 45);
    view.defPosition("c3c", 216, 239, 23, 45);
    view.defPosition("b3c", 264, 262, 23, 45);
    view.defPosition("a3c", 312, 285, 23, 45);
    view.defPosition("g2c", -24, 170, 23, 45);
    view.defPosition("f2c", 24, 193, 23, 45);
    view.defPosition("e2c", 72, 216, 23, 45);
    view.defPosition("d2c", 120, 239, 23, 45);
    view.defPosition("c2c", 168, 262, 23, 45);
    view.defPosition("b2c", 216, 285, 23, 45);
    view.defPosition("a2c", 264, 308, 23, 45);
    view.defPosition("g1c", -72, 193, 23, 45);
    view.defPosition("f1c", -24, 216, 23, 45);
    view.defPosition("e1c", 24, 239, 23, 45);
    view.defPosition("d1c", 72, 262, 23, 45);
    view.defPosition("c1c", 120, 285, 23, 45);
    view.defPosition("b1c", 168, 308, 23, 45);
    view.defPosition("a1c", 216, 331, 23, 45);
    view.defPosition("g7r", 193, 55, 23, 45);
    view.defPosition("f7r", 241, 78, 23, 45);
    view.defPosition("e7r", 289, 101, 23, 45);
    view.defPosition("d7r", 337, 124, 23, 45);
    view.defPosition("c7r", 385, 147, 23, 45);
    view.defPosition("b7r", 433, 170, 23, 45);
    view.defPosition("a7r", 481, 193, 23, 45);
    view.defPosition("g6r", 145, 78, 23, 45);
    view.defPosition("f6r", 193, 101, 23, 45);
    view.defPosition("e6r", 241, 124, 23, 45);
    view.defPosition("d6r", 289, 147, 23, 45);
    view.defPosition("c6r", 337, 170, 23, 45);
    view.defPosition("b6r", 385, 193, 23, 45);
    view.defPosition("a6r", 433, 216, 23, 45);
    view.defPosition("g5r", 97, 101, 23, 45);
    view.defPosition("f5r", 145, 124, 23, 45);
    view.defPosition("e5r", 193, 147, 23, 45);
    view.defPosition("d5r", 241, 170, 23, 45);
    view.defPosition("c5r", 289, 193, 23, 45);
    view.defPosition("b5r", 337, 216, 23, 45);
    view.defPosition("a5r", 385, 239, 23, 45);
    view.defPosition("g4r", 49, 124, 23, 45);
    view.defPosition("f4r", 97, 147, 23, 45);
    view.defPosition("e4r", 145, 170, 23, 45);
    view.defPosition("d4r", 193, 193, 23, 45);
    view.defPosition("c4r", 241, 216, 23, 45);
    view.defPosition("b4r", 289, 239, 23, 45);
    view.defPosition("a4r", 337, 262, 23, 45);
    view.defPosition("g3r", 1, 147, 23, 45);
    view.defPosition("f3r", 49, 170, 23, 45);
    view.defPosition("e3r", 97, 193, 23, 45);
    view.defPosition("d3r", 145, 216, 23, 45);
    view.defPosition("c3r", 193, 239, 23, 45);
    view.defPosition("b3r", 241, 262, 23, 45);
    view.defPosition("a3r", 289, 285, 23, 45);
    view.defPosition("g2r", -47, 170, 23, 45);
    view.defPosition("f2r", 1, 193, 23, 45);
    view.defPosition("e2r", 49, 216, 23, 45);
    view.defPosition("d2r", 97, 239, 23, 45);
    view.defPosition("c2r", 145, 262, 23, 45);
    view.defPosition("b2r", 193, 285, 23, 45);
    view.defPosition("a2r", 241, 308, 23, 45);
    view.defPosition("g1r", -95, 193, 23, 45);
    view.defPosition("f1r", -47, 216, 23, 45);
    view.defPosition("e1r", 1, 239, 23, 45);
    view.defPosition("d1r", 49, 262, 23, 45);
    view.defPosition("c1r", 97, 285, 23, 45);
    view.defPosition("b1r", 145, 308, 23, 45);
    view.defPosition("a1r", 193, 331, 23, 45);
    view.defPosition("wcpt", 445, 200, 30, 30);
    view.defPosition("bcpt", 495, 200, 30, 30);

	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	var playLayerLen = ((view.pos.length - 2) / 2) | 0;		//	two scoring cups are excluded from play
	viewExt.setViewLayerCount( 3, [ playLayerLen, playLayerLen]);	//	and form the third layer
}
