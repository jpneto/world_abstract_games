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
    design.checkVersion("focus-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("next");

    design.addPlayer("White", [1, 0, 3, 2, 4]);
    design.addPlayer("Black", [0, 1, 2, 3, 4]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a8", [0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0]);
    design.addPosition("c8", [0, 1, 8, 0, 57]);
    design.addPosition("d8", [-1, 1, 8, 0, 57]);
    design.addPosition("e8", [-1, 1, 8, 0, 57]);
    design.addPosition("f8", [-1, 0, 8, 0, 49]);
    design.addPosition("g8", [0, 0, 0, 0, 0]);
    design.addPosition("h8", [0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0]);
    design.addPosition("b7", [0, 1, 8, 0, 49]);
    design.addPosition("c7", [-1, 1, 8, -8, -8]);
    design.addPosition("d7", [-1, 1, 8, -8, -8]);
    design.addPosition("e7", [-1, 1, 8, -8, -8]);
    design.addPosition("f7", [-1, 1, 8, -8, -8]);
    design.addPosition("g7", [-1, 0, 8, 0, 33]);
    design.addPosition("h7", [0, 0, 0, 0, 0]);
    design.addPosition("a6", [0, 1, 8, 0, 33]);
    design.addPosition("b6", [-1, 1, 8, -8, -8]);
    design.addPosition("c6", [-1, 1, 8, -8, -8]);
    design.addPosition("d6", [-1, 1, 8, -8, -8]);
    design.addPosition("e6", [-1, 1, 8, -8, -8]);
    design.addPosition("f6", [-1, 1, 8, -8, -8]);
    design.addPosition("g6", [-1, 1, 8, -8, -8]);
    design.addPosition("h6", [-1, 0, 8, 0, 0]);
    design.addPosition("a5", [0, 1, 8, -8, -8]);
    design.addPosition("b5", [-1, 1, 8, -8, -8]);
    design.addPosition("c5", [-1, 1, 8, -8, -8]);
    design.addPosition("d5", [-1, 1, 8, -8, -8]);
    design.addPosition("e5", [-1, 1, 8, -8, -8]);
    design.addPosition("f5", [-1, 1, 8, -8, -8]);
    design.addPosition("g5", [-1, 1, 8, -8, -8]);
    design.addPosition("h5", [-1, 0, 8, -8, -8]);
    design.addPosition("a4", [0, 1, 8, -8, -8]);
    design.addPosition("b4", [-1, 1, 8, -8, -8]);
    design.addPosition("c4", [-1, 1, 8, -8, -8]);
    design.addPosition("d4", [-1, 1, 8, -8, -8]);
    design.addPosition("e4", [-1, 1, 8, -8, -8]);
    design.addPosition("f4", [-1, 1, 8, -8, -8]);
    design.addPosition("g4", [-1, 1, 8, -8, -8]);
    design.addPosition("h4", [-1, 0, 8, -8, -8]);
    design.addPosition("a3", [0, 1, 0, -8, -8]);
    design.addPosition("b3", [-1, 1, 8, -8, -8]);
    design.addPosition("c3", [-1, 1, 8, -8, -8]);
    design.addPosition("d3", [-1, 1, 8, -8, -8]);
    design.addPosition("e3", [-1, 1, 8, -8, -8]);
    design.addPosition("f3", [-1, 1, 8, -8, -8]);
    design.addPosition("g3", [-1, 1, 8, -8, -8]);
    design.addPosition("h3", [-1, 0, 0, -8, -8]);
    design.addPosition("a2", [0, 0, 0, 0, 0]);
    design.addPosition("b2", [0, 1, 0, -8, -8]);
    design.addPosition("c2", [-1, 1, 8, -8, -8]);
    design.addPosition("d2", [-1, 1, 8, -8, -8]);
    design.addPosition("e2", [-1, 1, 8, -8, -8]);
    design.addPosition("f2", [-1, 1, 8, -8, -8]);
    design.addPosition("g2", [-1, 0, 0, -8, -8]);
    design.addPosition("h2", [0, 0, 0, 0, 0]);
    design.addPosition("a1", [0, 0, 0, 0, -16]);
    design.addPosition("b1", [0, 0, 0, 0, 0]);
    design.addPosition("c1", [0, 1, 0, -8, -8]);
    design.addPosition("d1", [-1, 1, 0, -8, -8]);
    design.addPosition("e1", [-1, 1, 0, -8, -8]);
    design.addPosition("f1", [-1, 0, 0, -8, -8]);
    design.addPosition("g1", [0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, -23]);

    design.addZone("board-zone", 1, [2, 3, 4, 5, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 56, 58, 59, 60, 61, 63]);
    design.addZone("board-zone", 2, [2, 3, 4, 5, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 56, 58, 59, 60, 61, 63]);
    design.addZone("inhand-zone", 1, [56]);
    design.addZone("inhand-zone", 2, [63]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.ON_BOARD_DIR,	3);	// name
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
    design.addCommand(1, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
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
    design.addCommand(2, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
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
    design.addCommand(3, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.ON_BOARD_DIR,	1);	// name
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
    design.addCommand(4, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	7);
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.JUMP,	-8);
    design.addCommand(4, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [3], 0);
    design.addMove(0, 1, [0], 0);
    design.addMove(0, 2, [2], 0);
    design.addMove(0, 3, [1], 0);
    design.addMove(0, 4, [4], 1);

    design.setup("White", "Man", 49);
    design.setup("White", "Man", 50);
    design.setup("White", "Man", 33);
    design.setup("White", "Man", 34);
    design.setup("White", "Man", 17);
    design.setup("White", "Man", 18);
    design.setup("White", "Man", 43);
    design.setup("White", "Man", 44);
    design.setup("White", "Man", 27);
    design.setup("White", "Man", 28);
    design.setup("White", "Man", 11);
    design.setup("White", "Man", 12);
    design.setup("White", "Man", 53);
    design.setup("White", "Man", 54);
    design.setup("White", "Man", 37);
    design.setup("White", "Man", 38);
    design.setup("White", "Man", 21);
    design.setup("White", "Man", 22);
    design.setup("Black", "Man", 41);
    design.setup("Black", "Man", 42);
    design.setup("Black", "Man", 25);
    design.setup("Black", "Man", 26);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 10);
    design.setup("Black", "Man", 51);
    design.setup("Black", "Man", 52);
    design.setup("Black", "Man", 35);
    design.setup("Black", "Man", 36);
    design.setup("Black", "Man", 19);
    design.setup("Black", "Man", 20);
    design.setup("Black", "Man", 45);
    design.setup("Black", "Man", 46);
    design.setup("Black", "Man", 29);
    design.setup("Black", "Man", 30);
    design.setup("Black", "Man", 13);
    design.setup("Black", "Man", 14);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
 
    view.defPosition("a8", 20, 16, 50, 50);
    view.defPosition("b8", 70, 16, 50, 50);
    view.defPosition("c8", 120, 16, 50, 50);
    view.defPosition("d8", 170, 16, 50, 50);
    view.defPosition("e8", 220, 16, 50, 50);
    view.defPosition("f8", 270, 16, 50, 50);
    view.defPosition("g8", 320, 16, 50, 50);
    view.defPosition("h8", 370, 16, 50, 50);
    view.defPosition("a7", 20, 66, 50, 50);
    view.defPosition("b7", 70, 66, 50, 50);
    view.defPosition("c7", 120, 66, 50, 50);
    view.defPosition("d7", 170, 66, 50, 50);
    view.defPosition("e7", 220, 66, 50, 50);
    view.defPosition("f7", 270, 66, 50, 50);
    view.defPosition("g7", 320, 66, 50, 50);
    view.defPosition("h7", 370, 66, 50, 50);
    view.defPosition("a6", 20, 116, 50, 50);
    view.defPosition("b6", 70, 116, 50, 50);
    view.defPosition("c6", 120, 116, 50, 50);
    view.defPosition("d6", 170, 116, 50, 50);
    view.defPosition("e6", 220, 116, 50, 50);
    view.defPosition("f6", 270, 116, 50, 50);
    view.defPosition("g6", 320, 116, 50, 50);
    view.defPosition("h6", 370, 116, 50, 50);
    view.defPosition("a5", 20, 166, 50, 50);
    view.defPosition("b5", 70, 166, 50, 50);
    view.defPosition("c5", 120, 166, 50, 50);
    view.defPosition("d5", 170, 166, 50, 50);
    view.defPosition("e5", 220, 166, 50, 50);
    view.defPosition("f5", 270, 166, 50, 50);
    view.defPosition("g5", 320, 166, 50, 50);
    view.defPosition("h5", 370, 166, 50, 50);
    view.defPosition("a4", 20, 216, 50, 50);
    view.defPosition("b4", 70, 216, 50, 50);
    view.defPosition("c4", 120, 216, 50, 50);
    view.defPosition("d4", 170, 216, 50, 50);
    view.defPosition("e4", 220, 216, 50, 50);
    view.defPosition("f4", 270, 216, 50, 50);
    view.defPosition("g4", 320, 216, 50, 50);
    view.defPosition("h4", 370, 216, 50, 50);
    view.defPosition("a3", 20, 266, 50, 50);
    view.defPosition("b3", 70, 266, 50, 50);
    view.defPosition("c3", 120, 266, 50, 50);
    view.defPosition("d3", 170, 266, 50, 50);
    view.defPosition("e3", 220, 266, 50, 50);
    view.defPosition("f3", 270, 266, 50, 50);
    view.defPosition("g3", 320, 266, 50, 50);
    view.defPosition("h3", 370, 266, 50, 50);
    view.defPosition("a2", 20, 316, 50, 50);
    view.defPosition("b2", 70, 316, 50, 50);
    view.defPosition("c2", 120, 316, 50, 50);
    view.defPosition("d2", 170, 316, 50, 50);
    view.defPosition("e2", 220, 316, 50, 50);
    view.defPosition("f2", 270, 316, 50, 50);
    view.defPosition("g2", 320, 316, 50, 50);
    view.defPosition("h2", 370, 316, 50, 50);
    view.defPosition("a1", 20, 366, 50, 50);
    view.defPosition("b1", 70, 366, 50, 50);
    view.defPosition("c1", 120, 366, 50, 50);
    view.defPosition("d1", 170, 366, 50, 50);
    view.defPosition("e1", 220, 366, 50, 50);
    view.defPosition("f1", 270, 366, 50, 50);
    view.defPosition("g1", 320, 366, 50, 50);
    view.defPosition("h1", 370, 366, 50, 50);
}
