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
    design.checkVersion("show-hints", "false");
//    design.checkVersion("show-blink", "false");
//    design.checkVersion("advisor-wait", "5");
    design.checkVersion("hexplocus-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 5, 2, 3]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("i9", [0, 1, 0, 10, 9, 0]);
    design.addPosition("h9", [-1, 1, 0, 10, 9, 0]);
    design.addPosition("g9", [-1, 1, 0, 10, 9, 0]);
    design.addPosition("f9", [-1, 1, 0, 10, 9, 0]);
    design.addPosition("e9", [-1, 0, 0, 10, 9, 0]);
    design.addPosition("d9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i8", [0, 1, -9, 10, 9, 0]);
    design.addPosition("h8", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("g8", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("f8", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("e8", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d8", [-1, 0, 0, 10, 9, -10]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i7", [0, 1, -9, 10, 9, 0]);
    design.addPosition("h7", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("g7", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("f7", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("e7", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d7", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("c7", [-1, 0, 0, 10, 9, -10]);
    design.addPosition("b7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i6", [0, 1, -9, 10, 9, 0]);
    design.addPosition("h6", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("g6", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("f6", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("e6", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d6", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("c6", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("b6", [-1, 0, 0, 10, 9, -10]);
    design.addPosition("a6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i5", [0, 1, -9, 10, 0, 0]);
    design.addPosition("h5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("g5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("f5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("e5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("c5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("b5", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("a5", [-1, 0, 0, 0, 9, -10]);
    design.addPosition("i4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h4", [0, 1, -9, 10, 0, -10]);
    design.addPosition("g4", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("f4", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("e4", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d4", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("c4", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("b4", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("a4", [-1, 0, -9, 0, 9, -10]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g3", [0, 1, -9, 10, 0, -10]);
    design.addPosition("f3", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("e3", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d3", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("c3", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("b3", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("a3", [-1, 0, -9, 0, 9, -10]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [0, 1, -9, 10, 0, -10]);
    design.addPosition("e2", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("d2", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("c2", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("b2", [-1, 1, -9, 10, 9, -10]);
    design.addPosition("a2", [-1, 0, -9, 0, 9, -10]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, 1, -9, 0, 0, -10]);
    design.addPosition("d1", [-1, 1, -9, 0, 0, -10]);
    design.addPosition("c1", [-1, 1, -9, 0, 0, -10]);
    design.addPosition("b1", [-1, 1, -9, 0, 0, -10]);
    design.addPosition("a1", [-1, 0, -9, 0, 0, -10]);

    design.addZone("board-zone", 1, [0, 1, 2, 3, 4, 9, 10, 11, 12, 13, 14, 18, 19, 20, 21, 22, 23, 24, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 56, 57, 58, 59, 60, 61, 62, 66, 67, 68, 69, 70, 71, 76, 77, 78, 79, 80]);
    design.addZone("board-zone", 2, [0, 1, 2, 3, 4, 9, 10, 11, 12, 13, 14, 18, 19, 20, 21, 22, 23, 24, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 56, 57, 58, 59, 60, 61, 62, 66, 67, 68, 69, 70, 71, 76, 77, 78, 79, 80]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.JUMP,	-8);
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.JUMP,	-8);
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.JUMP,	-8);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.JUMP,	-8);
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	7);
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.JUMP,	-8);
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	7);
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.JUMP,	-8);
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [1], 0);
    design.addMove(0, 1, [0], 0);
    design.addMove(0, 2, [2], 0);
    design.addMove(0, 3, [5], 0);
    design.addMove(0, 4, [3], 0);
    design.addMove(0, 5, [4], 0);
    design.addMove(0, 6, [], 1);

    design.addPiece("Bang", 1);

    design.setup("White", "Man", 76);
    design.setup("White", "Man", 77);
    design.setup("White", "Man", 78);
    design.setup("White", "Man", 79);
    design.setup("White", "Man", 80);
    design.setup("White", "Man", 66);
    design.setup("White", "Man", 67);
    design.setup("White", "Man", 68);
    design.setup("White", "Man", 69);
    design.setup("White", "Man", 70);
    design.setup("White", "Man", 71);
    design.setup("White", "Man", 56);
    design.setup("White", "Man", 57);
    design.setup("White", "Man", 58);
    design.setup("White", "Man", 59);
    design.setup("White", "Man", 60);
    design.setup("White", "Man", 61);
    design.setup("White", "Man", 62);
    design.setup("Black", "Man", 0);
    design.setup("Black", "Man", 1);
    design.setup("Black", "Man", 2);
    design.setup("Black", "Man", 3);
    design.setup("Black", "Man", 4);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 10);
    design.setup("Black", "Man", 11);
    design.setup("Black", "Man", 12);
    design.setup("Black", "Man", 13);
    design.setup("Black", "Man", 14);
    design.setup("Black", "Man", 18);
    design.setup("Black", "Man", 19);
    design.setup("Black", "Man", 20);
    design.setup("Black", "Man", 21);
    design.setup("Black", "Man", 22);
    design.setup("Black", "Man", 23);
    design.setup("Black", "Man", 24);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteBang", "White Bang");
    view.defPiece("BlackBang", "Black Bang");
 
    view.defPosition("i9", 112, 59, 23, 32);
    view.defPosition("h9", 158, 59, 23, 32);
    view.defPosition("g9", 204, 59, 23, 32);
    view.defPosition("f9", 250, 59, 23, 32);
    view.defPosition("e9", 296, 59, 23, 32);
    view.defPosition("d9", 342, 59, 23, 32);
    view.defPosition("c9", 388, 59, 23, 32);
    view.defPosition("b9", 434, 59, 23, 32);
    view.defPosition("a9", 480, 59, 23, 32);
    view.defPosition("i8", 89, 91, 23, 32);
    view.defPosition("h8", 135, 91, 23, 32);
    view.defPosition("g8", 181, 91, 23, 32);
    view.defPosition("f8", 227, 91, 23, 32);
    view.defPosition("e8", 273, 91, 23, 32);
    view.defPosition("d8", 319, 91, 23, 32);
    view.defPosition("c8", 365, 91, 23, 32);
    view.defPosition("b8", 411, 91, 23, 32);
    view.defPosition("a8", 457, 91, 23, 32);
    view.defPosition("i7", 66, 123, 23, 32);
    view.defPosition("h7", 112, 123, 23, 32);
    view.defPosition("g7", 158, 123, 23, 32);
    view.defPosition("f7", 204, 123, 23, 32);
    view.defPosition("e7", 250, 123, 23, 32);
    view.defPosition("d7", 296, 123, 23, 32);
    view.defPosition("c7", 342, 123, 23, 32);
    view.defPosition("b7", 388, 123, 23, 32);
    view.defPosition("a7", 434, 123, 23, 32);
    view.defPosition("i6", 43, 155, 23, 32);
    view.defPosition("h6", 89, 155, 23, 32);
    view.defPosition("g6", 135, 155, 23, 32);
    view.defPosition("f6", 181, 155, 23, 32);
    view.defPosition("e6", 227, 155, 23, 32);
    view.defPosition("d6", 273, 155, 23, 32);
    view.defPosition("c6", 319, 155, 23, 32);
    view.defPosition("b6", 365, 155, 23, 32);
    view.defPosition("a6", 411, 155, 23, 32);
    view.defPosition("i5", 20, 187, 23, 32);
    view.defPosition("h5", 66, 187, 23, 32);
    view.defPosition("g5", 112, 187, 23, 32);
    view.defPosition("f5", 158, 187, 23, 32);
    view.defPosition("e5", 204, 187, 23, 32);
    view.defPosition("d5", 250, 187, 23, 32);
    view.defPosition("c5", 296, 187, 23, 32);
    view.defPosition("b5", 342, 187, 23, 32);
    view.defPosition("a5", 388, 187, 23, 32);
    view.defPosition("i4", -3, 219, 23, 32);
    view.defPosition("h4", 43, 219, 23, 32);
    view.defPosition("g4", 89, 219, 23, 32);
    view.defPosition("f4", 135, 219, 23, 32);
    view.defPosition("e4", 181, 219, 23, 32);
    view.defPosition("d4", 227, 219, 23, 32);
    view.defPosition("c4", 273, 219, 23, 32);
    view.defPosition("b4", 319, 219, 23, 32);
    view.defPosition("a4", 365, 219, 23, 32);
    view.defPosition("i3", -26, 251, 23, 32);
    view.defPosition("h3", 20, 251, 23, 32);
    view.defPosition("g3", 66, 251, 23, 32);
    view.defPosition("f3", 112, 251, 23, 32);
    view.defPosition("e3", 158, 251, 23, 32);
    view.defPosition("d3", 204, 251, 23, 32);
    view.defPosition("c3", 250, 251, 23, 32);
    view.defPosition("b3", 296, 251, 23, 32);
    view.defPosition("a3", 342, 251, 23, 32);
    view.defPosition("i2", -49, 283, 23, 32);
    view.defPosition("h2", -3, 283, 23, 32);
    view.defPosition("g2", 43, 283, 23, 32);
    view.defPosition("f2", 89, 283, 23, 32);
    view.defPosition("e2", 135, 283, 23, 32);
    view.defPosition("d2", 181, 283, 23, 32);
    view.defPosition("c2", 227, 283, 23, 32);
    view.defPosition("b2", 273, 283, 23, 32);
    view.defPosition("a2", 319, 283, 23, 32);
    view.defPosition("i1", -72, 315, 23, 32);
    view.defPosition("h1", -26, 315, 23, 32);
    view.defPosition("g1", 20, 315, 23, 32);
    view.defPosition("f1", 66, 315, 23, 32);
    view.defPosition("e1", 112, 315, 23, 32);
    view.defPosition("d1", 158, 315, 23, 32);
    view.defPosition("c1", 204, 315, 23, 32);
    view.defPosition("b1", 250, 315, 23, 32);
    view.defPosition("a1", 296, 315, 23, 32);
	
	Dagaz.View.getViewExt( view).defFlipBoard("FlipBoard");
}
