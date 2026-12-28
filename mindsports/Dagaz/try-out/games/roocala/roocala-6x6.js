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

    design.addDirection("w");
    design.addDirection("toc");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("tor");
    design.addDirection("next-pit");

    design.addPlayer("White", [2, 5, 0, 4, 3, 1, 6]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("a6c", [0, 0, 1, 6, 0, 36, 6]);
    design.addPosition("b6c", [-1, 0, 1, 6, 0, 36, -1]);
    design.addPosition("c6c", [-1, 0, 1, 6, 0, 36, -1]);
    design.addPosition("d6c", [-1, 0, 1, 6, 0, 36, -1]);
    design.addPosition("e6c", [-1, 0, 1, 6, 0, 36, -1]);
    design.addPosition("f6c", [-1, 0, 0, 6, 0, 36, -1]);
    design.addPosition("a5c", [0, 0, 1, 6, -6, 36, 6]);
    design.addPosition("b5c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("c5c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("d5c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("e5c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("f5c", [-1, 0, 0, 6, -6, 36, -6]);
    design.addPosition("a4c", [0, 0, 1, 6, -6, 36, 6]);
    design.addPosition("b4c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("c4c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("d4c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("e4c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("f4c", [-1, 0, 0, 6, -6, 36, -6]);
    design.addPosition("a3c", [0, 0, 1, 6, -6, 36, 6]);
    design.addPosition("b3c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("c3c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("d3c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("e3c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("f3c", [-1, 0, 0, 6, -6, 36, -6]);
    design.addPosition("a2c", [0, 0, 1, 6, -6, 36, 6]);
    design.addPosition("b2c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("c2c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("d2c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("e2c", [-1, 0, 1, 6, -6, 36, 0]);
    design.addPosition("f2c", [-1, 0, 0, 6, -6, 36, -6]);
    design.addPosition("a1c", [0, 0, 1, 0, -6, 36, 1]);
    design.addPosition("b1c", [-1, 0, 1, 0, -6, 36, 1]);
    design.addPosition("c1c", [-1, 0, 1, 0, -6, 36, 1]);
    design.addPosition("d1c", [-1, 0, 1, 0, -6, 36, 1]);
    design.addPosition("e1c", [-1, 0, 1, 0, -6, 36, 1]);
    design.addPosition("f1c", [-1, 0, 0, 0, -6, 36, -6]);
    design.addPosition("a6r", [0, -36, 1, 6, 0, 0, 0]);
    design.addPosition("b6r", [-1, -36, 1, 6, 0, 0, 0]);
    design.addPosition("c6r", [-1, -36, 1, 6, 0, 0, 0]);
    design.addPosition("d6r", [-1, -36, 1, 6, 0, 0, 0]);
    design.addPosition("e6r", [-1, -36, 1, 6, 0, 0, 0]);
    design.addPosition("f6r", [-1, -36, 0, 6, 0, 0, 0]);
    design.addPosition("a5r", [0, -36, 1, 6, -6, 0, 0]);
    design.addPosition("b5r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("c5r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("d5r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("e5r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("f5r", [-1, -36, 0, 6, -6, 0, 0]);
    design.addPosition("a4r", [0, -36, 1, 6, -6, 0, 0]);
    design.addPosition("b4r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("c4r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("d4r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("e4r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("f4r", [-1, -36, 0, 6, -6, 0, 0]);
    design.addPosition("a3r", [0, -36, 1, 6, -6, 0, 0]);
    design.addPosition("b3r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("c3r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("d3r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("e3r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("f3r", [-1, -36, 0, 6, -6, 0, 0]);
    design.addPosition("a2r", [0, -36, 1, 6, -6, 0, 0]);
    design.addPosition("b2r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("c2r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("d2r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("e2r", [-1, -36, 1, 6, -6, 0, 0]);
    design.addPosition("f2r", [-1, -36, 0, 6, -6, 0, 0]);
    design.addPosition("a1r", [0, -36, 1, 0, -6, 0, 0]);
    design.addPosition("b1r", [-1, -36, 1, 0, -6, 0, 0]);
    design.addPosition("c1r", [-1, -36, 1, 0, -6, 0, 0]);
    design.addPosition("d1r", [-1, -36, 1, 0, -6, 0, 0]);
    design.addPosition("e1r", [-1, -36, 1, 0, -6, 0, 0]);
    design.addPosition("f1r", [-1, -36, 0, 0, -6, 0, 0]);
    design.addPosition("wcpt", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("bcpt", [0, 0, 0, 0, 0, 0, 0]);

    design.addZone("board-zone", 1, [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]);
    design.addZone("board-zone", 2, [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]);
    design.addZone("owned-zone", 1, [54, 59, 60, 65, 66, 67, 68, 69, 70, 71, 18, 23, 24, 29, 30, 31, 32, 33, 34, 35]);
    design.addZone("owned-zone", 2, [36, 37, 38, 39, 40, 41, 42, 47, 48, 53, 0, 1, 2, 3, 4, 5, 6, 11, 12, 17]);
    design.addZone("oppon-zone", 1, [36, 37, 38, 39, 40, 41, 42, 47, 48, 53, 0, 1, 2, 3, 4, 5, 6, 11, 12, 17]);
    design.addZone("oppon-zone", 2, [54, 59, 60, 65, 66, 67, 68, 69, 70, 71, 18, 23, 24, 29, 30, 31, 32, 33, 34, 35]);
    design.addZone("capt-zone", 1, [72]);
    design.addZone("capt-zone", 2, [73]);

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
    design.addMove(0, 0, [1, 4, 1, 4, 1], 0);
    design.addMove(0, 0, [1, 3, 1, 3, 1], 0);
    design.addMove(0, 0, [1, 2, 1, 2, 1], 0);
    design.addMove(0, 0, [1, 0, 1, 0, 1], 0);
    design.addMove(0, 1, [1, 4], 1);
    design.addMove(0, 1, [1, 3], 1);
    design.addMove(0, 1, [1, 2], 1);
    design.addMove(0, 1, [1, 0], 1);

    design.addPiece("Checker", 1);
    design.addMove(1, 2, [4], 2);
    design.addMove(1, 2, [3], 2);
    design.addMove(1, 2, [2], 2);
    design.addMove(1, 2, [0], 2);

    design.addPiece("Checker2", 2);
    design.addMove(2, 2, [4], 2);
    design.addMove(2, 2, [3], 2);
    design.addMove(2, 2, [2], 2);
    design.addMove(2, 2, [0], 2);

    design.addPiece("Checker3", 3);
    design.addMove(3, 2, [4], 2);
    design.addMove(3, 2, [3], 2);
    design.addMove(3, 2, [2], 2);
    design.addMove(3, 2, [0], 2);

    design.addPiece("Checker4", 4);
    design.addMove(4, 2, [4], 2);
    design.addMove(4, 2, [3], 2);
    design.addMove(4, 2, [2], 2);
    design.addMove(4, 2, [0], 2);

    design.addPiece("Checker5", 5);
    design.addMove(5, 2, [4], 2);
    design.addMove(5, 2, [3], 2);
    design.addMove(5, 2, [2], 2);
    design.addMove(5, 2, [0], 2);

    design.addPiece("Checker6", 6);
    design.addMove(6, 2, [4], 2);
    design.addMove(6, 2, [3], 2);
    design.addMove(6, 2, [2], 2);
    design.addMove(6, 2, [0], 2);

    design.addPiece("Checker7", 7);
    design.addMove(7, 2, [4], 2);
    design.addMove(7, 2, [3], 2);
    design.addMove(7, 2, [2], 2);
    design.addMove(7, 2, [0], 2);

    design.addPiece("Checker8", 8);
    design.addMove(8, 2, [4], 2);
    design.addMove(8, 2, [3], 2);
    design.addMove(8, 2, [2], 2);
    design.addMove(8, 2, [0], 2);

    design.addPiece("Checker9", 9);
    design.addMove(9, 2, [4], 2);
    design.addMove(9, 2, [3], 2);
    design.addMove(9, 2, [2], 2);
    design.addMove(9, 2, [0], 2);

    design.addPiece("Checker10", 10);
    design.addMove(10, 2, [4], 2);
    design.addMove(10, 2, [3], 2);
    design.addMove(10, 2, [2], 2);
    design.addMove(10, 2, [0], 2);

    design.addPiece("Checker11", 11);
    design.addMove(11, 2, [4], 2);
    design.addMove(11, 2, [3], 2);
    design.addMove(11, 2, [2], 2);
    design.addMove(11, 2, [0], 2);

    design.addPiece("Checker12", 12);
    design.addMove(12, 2, [4], 2);
    design.addMove(12, 2, [3], 2);
    design.addMove(12, 2, [2], 2);
    design.addMove(12, 2, [0], 2);

    design.addPiece("Checker13", 13);
    design.addMove(13, 2, [4], 2);
    design.addMove(13, 2, [3], 2);
    design.addMove(13, 2, [2], 2);
    design.addMove(13, 2, [0], 2);

    design.addPiece("Checker14", 14);
    design.addMove(14, 2, [4], 2);
    design.addMove(14, 2, [3], 2);
    design.addMove(14, 2, [2], 2);
    design.addMove(14, 2, [0], 2);

    design.addPiece("Checker15", 15);
    design.addMove(15, 2, [4], 2);
    design.addMove(15, 2, [3], 2);
    design.addMove(15, 2, [2], 2);
    design.addMove(15, 2, [0], 2);

    design.addPiece("Checker16", 16);
    design.addMove(16, 2, [4], 2);
    design.addMove(16, 2, [3], 2);
    design.addMove(16, 2, [2], 2);
    design.addMove(16, 2, [0], 2);

    design.addPiece("Checker17", 17);
    design.addMove(17, 2, [4], 2);
    design.addMove(17, 2, [3], 2);
    design.addMove(17, 2, [2], 2);
    design.addMove(17, 2, [0], 2);

    design.addPiece("Checker18", 18);
    design.addMove(18, 2, [4], 2);
    design.addMove(18, 2, [3], 2);
    design.addMove(18, 2, [2], 2);
    design.addMove(18, 2, [0], 2);

    design.addPiece("Checker19", 19);
    design.addMove(19, 2, [4], 2);
    design.addMove(19, 2, [3], 2);
    design.addMove(19, 2, [2], 2);
    design.addMove(19, 2, [0], 2);

    design.addPiece("Checker20", 20);
    design.addMove(20, 2, [4], 2);
    design.addMove(20, 2, [3], 2);
    design.addMove(20, 2, [2], 2);
    design.addMove(20, 2, [0], 2);

    design.addPiece("Checker21", 21);
    design.addMove(21, 2, [4], 2);
    design.addMove(21, 2, [3], 2);
    design.addMove(21, 2, [2], 2);
    design.addMove(21, 2, [0], 2);

    design.addPiece("Checker22", 22);
    design.addMove(22, 2, [4], 2);
    design.addMove(22, 2, [3], 2);
    design.addMove(22, 2, [2], 2);
    design.addMove(22, 2, [0], 2);

    design.addPiece("Checker23", 23);
    design.addMove(23, 2, [4], 2);
    design.addMove(23, 2, [3], 2);
    design.addMove(23, 2, [2], 2);
    design.addMove(23, 2, [0], 2);

    design.addPiece("Checker24", 24);
    design.addMove(24, 2, [4], 2);
    design.addMove(24, 2, [3], 2);
    design.addMove(24, 2, [2], 2);
    design.addMove(24, 2, [0], 2);

    design.addPiece("Checker25", 25);
    design.addMove(25, 2, [4], 2);
    design.addMove(25, 2, [3], 2);
    design.addMove(25, 2, [2], 2);
    design.addMove(25, 2, [0], 2);

    design.addPiece("Checker26", 26);
    design.addMove(26, 2, [4], 2);
    design.addMove(26, 2, [3], 2);
    design.addMove(26, 2, [2], 2);
    design.addMove(26, 2, [0], 2);

    design.addPiece("Checker27", 27);
    design.addMove(27, 2, [4], 2);
    design.addMove(27, 2, [3], 2);
    design.addMove(27, 2, [2], 2);
    design.addMove(27, 2, [0], 2);

    design.addPiece("Checker28", 28);
    design.addMove(28, 2, [4], 2);
    design.addMove(28, 2, [3], 2);
    design.addMove(28, 2, [2], 2);
    design.addMove(28, 2, [0], 2);

    design.addPiece("Checker29", 29);
    design.addMove(29, 2, [4], 2);
    design.addMove(29, 2, [3], 2);
    design.addMove(29, 2, [2], 2);
    design.addMove(29, 2, [0], 2);

    design.addPiece("Checker30", 30);
    design.addMove(30, 2, [4], 2);
    design.addMove(30, 2, [3], 2);
    design.addMove(30, 2, [2], 2);
    design.addMove(30, 2, [0], 2);

    design.addPiece("Checker31", 31);
    design.addMove(31, 2, [4], 2);
    design.addMove(31, 2, [3], 2);
    design.addMove(31, 2, [2], 2);
    design.addMove(31, 2, [0], 2);

    design.addPiece("Checker32", 32);
    design.addMove(32, 2, [4], 2);
    design.addMove(32, 2, [3], 2);
    design.addMove(32, 2, [2], 2);
    design.addMove(32, 2, [0], 2);

    design.addPiece("Checker33", 33);
    design.addMove(33, 2, [4], 2);
    design.addMove(33, 2, [3], 2);
    design.addMove(33, 2, [2], 2);
    design.addMove(33, 2, [0], 2);

    design.addPiece("Checker34", 34);
    design.addMove(34, 2, [4], 2);
    design.addMove(34, 2, [3], 2);
    design.addMove(34, 2, [2], 2);
    design.addMove(34, 2, [0], 2);

    design.addPiece("Checker35", 35);
    design.addMove(35, 2, [4], 2);
    design.addMove(35, 2, [3], 2);
    design.addMove(35, 2, [2], 2);
    design.addMove(35, 2, [0], 2);

    design.addPiece("Checker36", 36);
    design.addMove(36, 2, [4], 2);
    design.addMove(36, 2, [3], 2);
    design.addMove(36, 2, [2], 2);
    design.addMove(36, 2, [0], 2);

    design.addPiece("Checker37", 37);
    design.addMove(37, 2, [4], 2);
    design.addMove(37, 2, [3], 2);
    design.addMove(37, 2, [2], 2);
    design.addMove(37, 2, [0], 2);

    design.addPiece("Checker38", 38);
    design.addMove(38, 2, [4], 2);
    design.addMove(38, 2, [3], 2);
    design.addMove(38, 2, [2], 2);
    design.addMove(38, 2, [0], 2);

    design.addPiece("Checker39", 39);
    design.addMove(39, 2, [4], 2);
    design.addMove(39, 2, [3], 2);
    design.addMove(39, 2, [2], 2);
    design.addMove(39, 2, [0], 2);

    design.addPiece("Checker40", 40);
    design.addMove(40, 2, [4], 2);
    design.addMove(40, 2, [3], 2);
    design.addMove(40, 2, [2], 2);
    design.addMove(40, 2, [0], 2);

    design.setup("Black", "Rook", 43);
    design.setup("Black", "Rook", 46);
    design.setup("Black", "Checker2", 0);
    design.setup("Black", "Checker2", 1);
    design.setup("Black", "Checker2", 2);
    design.setup("Black", "Checker2", 3);
    design.setup("Black", "Checker2", 4);
    design.setup("Black", "Checker2", 5);
    design.setup("Black", "Checker2", 6);
    design.setup("Black", "Checker2", 11);
    design.setup("Black", "Checker2", 12);
    design.setup("Black", "Checker2", 17);
    design.setup("White", "Checker2", 18);
    design.setup("White", "Checker2", 23);
    design.setup("White", "Checker2", 24);
    design.setup("White", "Checker2", 29);
    design.setup("White", "Checker2", 30);
    design.setup("White", "Checker2", 31);
    design.setup("White", "Checker2", 32);
    design.setup("White", "Checker2", 33);
    design.setup("White", "Checker2", 34);
    design.setup("White", "Checker2", 35);
    design.setup("White", "Rook", 61);
    design.setup("White", "Rook", 64);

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
    view.defPiece("WhiteChecker37", "White Checker37");
    view.defPiece("BlackChecker37", "Black Checker37");
    view.defPiece("WhiteChecker38", "White Checker38");
    view.defPiece("BlackChecker38", "Black Checker38");
    view.defPiece("WhiteChecker39", "White Checker39");
    view.defPiece("BlackChecker39", "Black Checker39");
    view.defPiece("WhiteChecker40", "White Checker40");
    view.defPiece("BlackChecker40", "Black Checker40");
 
    view.defPosition("a6c", 79, 56, 23, 49);
    view.defPosition("b6c", 133, 56, 23, 49);
    view.defPosition("c6c", 187, 56, 23, 49);
    view.defPosition("d6c", 241, 56, 23, 49);
    view.defPosition("e6c", 295, 56, 23, 49);
    view.defPosition("f6c", 349, 56, 23, 49);
    view.defPosition("a5c", 79, 110, 23, 49);
    view.defPosition("b5c", 133, 110, 23, 49);
    view.defPosition("c5c", 187, 110, 23, 49);
    view.defPosition("d5c", 241, 110, 23, 49);
    view.defPosition("e5c", 295, 110, 23, 49);
    view.defPosition("f5c", 349, 110, 23, 49);
    view.defPosition("a4c", 79, 164, 23, 49);
    view.defPosition("b4c", 133, 164, 23, 49);
    view.defPosition("c4c", 187, 164, 23, 49);
    view.defPosition("d4c", 241, 164, 23, 49);
    view.defPosition("e4c", 295, 164, 23, 49);
    view.defPosition("f4c", 349, 164, 23, 49);
    view.defPosition("a3c", 79, 218, 23, 49);
    view.defPosition("b3c", 133, 218, 23, 49);
    view.defPosition("c3c", 187, 218, 23, 49);
    view.defPosition("d3c", 241, 218, 23, 49);
    view.defPosition("e3c", 295, 218, 23, 49);
    view.defPosition("f3c", 349, 218, 23, 49);
    view.defPosition("a2c", 79, 272, 23, 49);
    view.defPosition("b2c", 133, 272, 23, 49);
    view.defPosition("c2c", 187, 272, 23, 49);
    view.defPosition("d2c", 241, 272, 23, 49);
    view.defPosition("e2c", 295, 272, 23, 49);
    view.defPosition("f2c", 349, 272, 23, 49);
    view.defPosition("a1c", 79, 326, 23, 49);
    view.defPosition("b1c", 133, 326, 23, 49);
    view.defPosition("c1c", 187, 326, 23, 49);
    view.defPosition("d1c", 241, 326, 23, 49);
    view.defPosition("e1c", 295, 326, 23, 49);
    view.defPosition("f1c", 349, 326, 23, 49);
    view.defPosition("a6r", 56, 56, 23, 49);
    view.defPosition("b6r", 110, 56, 23, 49);
    view.defPosition("c6r", 164, 56, 23, 49);
    view.defPosition("d6r", 218, 56, 23, 49);
    view.defPosition("e6r", 272, 56, 23, 49);
    view.defPosition("f6r", 326, 56, 23, 49);
    view.defPosition("a5r", 56, 110, 23, 49);
    view.defPosition("b5r", 110, 110, 23, 49);
    view.defPosition("c5r", 164, 110, 23, 49);
    view.defPosition("d5r", 218, 110, 23, 49);
    view.defPosition("e5r", 272, 110, 23, 49);
    view.defPosition("f5r", 326, 110, 23, 49);
    view.defPosition("a4r", 56, 164, 23, 49);
    view.defPosition("b4r", 110, 164, 23, 49);
    view.defPosition("c4r", 164, 164, 23, 49);
    view.defPosition("d4r", 218, 164, 23, 49);
    view.defPosition("e4r", 272, 164, 23, 49);
    view.defPosition("f4r", 326, 164, 23, 49);
    view.defPosition("a3r", 56, 218, 23, 49);
    view.defPosition("b3r", 110, 218, 23, 49);
    view.defPosition("c3r", 164, 218, 23, 49);
    view.defPosition("d3r", 218, 218, 23, 49);
    view.defPosition("e3r", 272, 218, 23, 49);
    view.defPosition("f3r", 326, 218, 23, 49);
    view.defPosition("a2r", 56, 272, 23, 49);
    view.defPosition("b2r", 110, 272, 23, 49);
    view.defPosition("c2r", 164, 272, 23, 49);
    view.defPosition("d2r", 218, 272, 23, 49);
    view.defPosition("e2r", 272, 272, 23, 49);
    view.defPosition("f2r", 326, 272, 23, 49);
    view.defPosition("a1r", 56, 326, 23, 49);
    view.defPosition("b1r", 110, 326, 23, 49);
    view.defPosition("c1r", 164, 326, 23, 49);
    view.defPosition("d1r", 218, 326, 23, 49);
    view.defPosition("e1r", 272, 326, 23, 49);
    view.defPosition("f1r", 326, 326, 23, 49);
    view.defPosition("wcpt", 445, 200, 30, 30);
    view.defPosition("bcpt", 495, 200, 30, 30);

	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	var playLayerLen = ((view.pos.length - 2) / 2) | 0;		//	two scoring cups are excluded from play
	viewExt.setViewLayerCount( 3, [ playLayerLen, playLayerLen]);	//	and form the third layer
}
