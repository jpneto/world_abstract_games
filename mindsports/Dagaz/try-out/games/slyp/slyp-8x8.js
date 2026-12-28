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
    design.checkVersion("slyp-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("White", [1, 0, 3, 2]);
    design.addPlayer("Red", [0, 1, 2, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a8", [0, 1, 8, 0]);
    design.addPosition("b8", [-1, 1, 8, 0]);
    design.addPosition("c8", [-1, 1, 8, 0]);
    design.addPosition("d8", [-1, 1, 8, 0]);
    design.addPosition("e8", [-1, 1, 8, 0]);
    design.addPosition("f8", [-1, 1, 8, 0]);
    design.addPosition("g8", [-1, 1, 8, 0]);
    design.addPosition("h8", [-1, 0, 8, 0]);
    design.addPosition("a7", [0, 1, 8, -8]);
    design.addPosition("b7", [-1, 1, 8, -8]);
    design.addPosition("c7", [-1, 1, 8, -8]);
    design.addPosition("d7", [-1, 1, 8, -8]);
    design.addPosition("e7", [-1, 1, 8, -8]);
    design.addPosition("f7", [-1, 1, 8, -8]);
    design.addPosition("g7", [-1, 1, 8, -8]);
    design.addPosition("h7", [-1, 0, 8, -8]);
    design.addPosition("a6", [0, 1, 8, -8]);
    design.addPosition("b6", [-1, 1, 8, -8]);
    design.addPosition("c6", [-1, 1, 8, -8]);
    design.addPosition("d6", [-1, 1, 8, -8]);
    design.addPosition("e6", [-1, 1, 8, -8]);
    design.addPosition("f6", [-1, 1, 8, -8]);
    design.addPosition("g6", [-1, 1, 8, -8]);
    design.addPosition("h6", [-1, 0, 8, -8]);
    design.addPosition("a5", [0, 1, 8, -8]);
    design.addPosition("b5", [-1, 1, 8, -8]);
    design.addPosition("c5", [-1, 1, 8, -8]);
    design.addPosition("d5", [-1, 1, 8, -8]);
    design.addPosition("e5", [-1, 1, 8, -8]);
    design.addPosition("f5", [-1, 1, 8, -8]);
    design.addPosition("g5", [-1, 1, 8, -8]);
    design.addPosition("h5", [-1, 0, 8, -8]);
    design.addPosition("a4", [0, 1, 8, -8]);
    design.addPosition("b4", [-1, 1, 8, -8]);
    design.addPosition("c4", [-1, 1, 8, -8]);
    design.addPosition("d4", [-1, 1, 8, -8]);
    design.addPosition("e4", [-1, 1, 8, -8]);
    design.addPosition("f4", [-1, 1, 8, -8]);
    design.addPosition("g4", [-1, 1, 8, -8]);
    design.addPosition("h4", [-1, 0, 8, -8]);
    design.addPosition("a3", [0, 1, 8, -8]);
    design.addPosition("b3", [-1, 1, 8, -8]);
    design.addPosition("c3", [-1, 1, 8, -8]);
    design.addPosition("d3", [-1, 1, 8, -8]);
    design.addPosition("e3", [-1, 1, 8, -8]);
    design.addPosition("f3", [-1, 1, 8, -8]);
    design.addPosition("g3", [-1, 1, 8, -8]);
    design.addPosition("h3", [-1, 0, 8, -8]);
    design.addPosition("a2", [0, 1, 8, -8]);
    design.addPosition("b2", [-1, 1, 8, -8]);
    design.addPosition("c2", [-1, 1, 8, -8]);
    design.addPosition("d2", [-1, 1, 8, -8]);
    design.addPosition("e2", [-1, 1, 8, -8]);
    design.addPosition("f2", [-1, 1, 8, -8]);
    design.addPosition("g2", [-1, 1, 8, -8]);
    design.addPosition("h2", [-1, 0, 8, -8]);
    design.addPosition("a1", [0, 1, 0, -8]);
    design.addPosition("b1", [-1, 1, 0, -8]);
    design.addPosition("c1", [-1, 1, 0, -8]);
    design.addPosition("d1", [-1, 1, 0, -8]);
    design.addPosition("e1", [-1, 1, 0, -8]);
    design.addPosition("f1", [-1, 1, 0, -8]);
    design.addPosition("g1", [-1, 1, 0, -8]);
    design.addPosition("h1", [-1, 0, 0, -8]);


    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	6);	// mark
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-5);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-9);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.FUNCTION,	7);	// back
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [3, 3, 3, 3], 0);
    design.addMove(0, 0, [2, 2, 2, 2], 0);
    design.addMove(0, 0, [1, 1, 1, 1], 0);
    design.addMove(0, 0, [0, 0, 0, 0], 0);

    design.setup("White", "Man", 1);
    design.setup("White", "Man", 3);
    design.setup("White", "Man", 5);
    design.setup("White", "Man", 7);
    design.setup("White", "Man", 8);
    design.setup("White", "Man", 10);
    design.setup("White", "Man", 12);
    design.setup("White", "Man", 14);
    design.setup("White", "Man", 17);
    design.setup("White", "Man", 19);
    design.setup("White", "Man", 21);
    design.setup("White", "Man", 23);
    design.setup("White", "Man", 24);
    design.setup("White", "Man", 26);
    design.setup("White", "Man", 28);
    design.setup("White", "Man", 30);
    design.setup("White", "Man", 33);
    design.setup("White", "Man", 35);
    design.setup("White", "Man", 37);
    design.setup("White", "Man", 39);
    design.setup("White", "Man", 40);
    design.setup("White", "Man", 42);
    design.setup("White", "Man", 44);
    design.setup("White", "Man", 46);
    design.setup("White", "Man", 49);
    design.setup("White", "Man", 51);
    design.setup("White", "Man", 53);
    design.setup("White", "Man", 55);
    design.setup("White", "Man", 56);
    design.setup("White", "Man", 58);
    design.setup("White", "Man", 60);
    design.setup("White", "Man", 62);
    design.setup("Red", "Man", 0);
    design.setup("Red", "Man", 2);
    design.setup("Red", "Man", 4);
    design.setup("Red", "Man", 6);
    design.setup("Red", "Man", 9);
    design.setup("Red", "Man", 11);
    design.setup("Red", "Man", 13);
    design.setup("Red", "Man", 15);
    design.setup("Red", "Man", 16);
    design.setup("Red", "Man", 18);
    design.setup("Red", "Man", 20);
    design.setup("Red", "Man", 22);
    design.setup("Red", "Man", 25);
    design.setup("Red", "Man", 27);
    design.setup("Red", "Man", 29);
    design.setup("Red", "Man", 31);
    design.setup("Red", "Man", 32);
    design.setup("Red", "Man", 34);
    design.setup("Red", "Man", 36);
    design.setup("Red", "Man", 38);
    design.setup("Red", "Man", 41);
    design.setup("Red", "Man", 43);
    design.setup("Red", "Man", 45);
    design.setup("Red", "Man", 47);
    design.setup("Red", "Man", 48);
    design.setup("Red", "Man", 50);
    design.setup("Red", "Man", 52);
    design.setup("Red", "Man", 54);
    design.setup("Red", "Man", 57);
    design.setup("Red", "Man", 59);
    design.setup("Red", "Man", 61);
    design.setup("Red", "Man", 63);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("RedMan", "Red Man");
 
    view.defPosition("a8", 19, 11, 50, 50);
    view.defPosition("b8", 69, 11, 50, 50);
    view.defPosition("c8", 119, 11, 50, 50);
    view.defPosition("d8", 169, 11, 50, 50);
    view.defPosition("e8", 219, 11, 50, 50);
    view.defPosition("f8", 269, 11, 50, 50);
    view.defPosition("g8", 319, 11, 50, 50);
    view.defPosition("h8", 369, 11, 50, 50);
    view.defPosition("a7", 19, 61, 50, 50);
    view.defPosition("b7", 69, 61, 50, 50);
    view.defPosition("c7", 119, 61, 50, 50);
    view.defPosition("d7", 169, 61, 50, 50);
    view.defPosition("e7", 219, 61, 50, 50);
    view.defPosition("f7", 269, 61, 50, 50);
    view.defPosition("g7", 319, 61, 50, 50);
    view.defPosition("h7", 369, 61, 50, 50);
    view.defPosition("a6", 19, 111, 50, 50);
    view.defPosition("b6", 69, 111, 50, 50);
    view.defPosition("c6", 119, 111, 50, 50);
    view.defPosition("d6", 169, 111, 50, 50);
    view.defPosition("e6", 219, 111, 50, 50);
    view.defPosition("f6", 269, 111, 50, 50);
    view.defPosition("g6", 319, 111, 50, 50);
    view.defPosition("h6", 369, 111, 50, 50);
    view.defPosition("a5", 19, 161, 50, 50);
    view.defPosition("b5", 69, 161, 50, 50);
    view.defPosition("c5", 119, 161, 50, 50);
    view.defPosition("d5", 169, 161, 50, 50);
    view.defPosition("e5", 219, 161, 50, 50);
    view.defPosition("f5", 269, 161, 50, 50);
    view.defPosition("g5", 319, 161, 50, 50);
    view.defPosition("h5", 369, 161, 50, 50);
    view.defPosition("a4", 19, 211, 50, 50);
    view.defPosition("b4", 69, 211, 50, 50);
    view.defPosition("c4", 119, 211, 50, 50);
    view.defPosition("d4", 169, 211, 50, 50);
    view.defPosition("e4", 219, 211, 50, 50);
    view.defPosition("f4", 269, 211, 50, 50);
    view.defPosition("g4", 319, 211, 50, 50);
    view.defPosition("h4", 369, 211, 50, 50);
    view.defPosition("a3", 19, 261, 50, 50);
    view.defPosition("b3", 69, 261, 50, 50);
    view.defPosition("c3", 119, 261, 50, 50);
    view.defPosition("d3", 169, 261, 50, 50);
    view.defPosition("e3", 219, 261, 50, 50);
    view.defPosition("f3", 269, 261, 50, 50);
    view.defPosition("g3", 319, 261, 50, 50);
    view.defPosition("h3", 369, 261, 50, 50);
    view.defPosition("a2", 19, 311, 50, 50);
    view.defPosition("b2", 69, 311, 50, 50);
    view.defPosition("c2", 119, 311, 50, 50);
    view.defPosition("d2", 169, 311, 50, 50);
    view.defPosition("e2", 219, 311, 50, 50);
    view.defPosition("f2", 269, 311, 50, 50);
    view.defPosition("g2", 319, 311, 50, 50);
    view.defPosition("h2", 369, 311, 50, 50);
    view.defPosition("a1", 19, 361, 50, 50);
    view.defPosition("b1", 69, 361, 50, 50);
    view.defPosition("c1", 119, 361, 50, 50);
    view.defPosition("d1", 169, 361, 50, 50);
    view.defPosition("e1", 219, 361, 50, 50);
    view.defPosition("f1", 269, 361, 50, 50);
    view.defPosition("g1", 319, 361, 50, 50);
    view.defPosition("h1", 369, 361, 50, 50);
}
