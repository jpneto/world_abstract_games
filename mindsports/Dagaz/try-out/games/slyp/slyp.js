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


    design.addPosition("a6", [0, 1, 6, 0]);
    design.addPosition("b6", [-1, 1, 6, 0]);
    design.addPosition("c6", [-1, 1, 6, 0]);
    design.addPosition("d6", [-1, 1, 6, 0]);
    design.addPosition("e6", [-1, 1, 6, 0]);
    design.addPosition("f6", [-1, 0, 6, 0]);
    design.addPosition("a5", [0, 1, 6, -6]);
    design.addPosition("b5", [-1, 1, 6, -6]);
    design.addPosition("c5", [-1, 1, 6, -6]);
    design.addPosition("d5", [-1, 1, 6, -6]);
    design.addPosition("e5", [-1, 1, 6, -6]);
    design.addPosition("f5", [-1, 0, 6, -6]);
    design.addPosition("a4", [0, 1, 6, -6]);
    design.addPosition("b4", [-1, 1, 6, -6]);
    design.addPosition("c4", [-1, 1, 6, -6]);
    design.addPosition("d4", [-1, 1, 6, -6]);
    design.addPosition("e4", [-1, 1, 6, -6]);
    design.addPosition("f4", [-1, 0, 6, -6]);
    design.addPosition("a3", [0, 1, 6, -6]);
    design.addPosition("b3", [-1, 1, 6, -6]);
    design.addPosition("c3", [-1, 1, 6, -6]);
    design.addPosition("d3", [-1, 1, 6, -6]);
    design.addPosition("e3", [-1, 1, 6, -6]);
    design.addPosition("f3", [-1, 0, 6, -6]);
    design.addPosition("a2", [0, 1, 6, -6]);
    design.addPosition("b2", [-1, 1, 6, -6]);
    design.addPosition("c2", [-1, 1, 6, -6]);
    design.addPosition("d2", [-1, 1, 6, -6]);
    design.addPosition("e2", [-1, 1, 6, -6]);
    design.addPosition("f2", [-1, 0, 6, -6]);
    design.addPosition("a1", [0, 1, 0, -6]);
    design.addPosition("b1", [-1, 1, 0, -6]);
    design.addPosition("c1", [-1, 1, 0, -6]);
    design.addPosition("d1", [-1, 1, 0, -6]);
    design.addPosition("e1", [-1, 1, 0, -6]);
    design.addPosition("f1", [-1, 0, 0, -6]);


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
    design.setup("White", "Man", 6);
    design.setup("White", "Man", 8);
    design.setup("White", "Man", 10);
    design.setup("White", "Man", 13);
    design.setup("White", "Man", 15);
    design.setup("White", "Man", 17);
    design.setup("White", "Man", 18);
    design.setup("White", "Man", 20);
    design.setup("White", "Man", 22);
    design.setup("White", "Man", 25);
    design.setup("White", "Man", 27);
    design.setup("White", "Man", 29);
    design.setup("White", "Man", 30);
    design.setup("White", "Man", 32);
    design.setup("White", "Man", 34);
    design.setup("Red", "Man", 0);
    design.setup("Red", "Man", 2);
    design.setup("Red", "Man", 4);
    design.setup("Red", "Man", 7);
    design.setup("Red", "Man", 9);
    design.setup("Red", "Man", 11);
    design.setup("Red", "Man", 12);
    design.setup("Red", "Man", 14);
    design.setup("Red", "Man", 16);
    design.setup("Red", "Man", 19);
    design.setup("Red", "Man", 21);
    design.setup("Red", "Man", 23);
    design.setup("Red", "Man", 24);
    design.setup("Red", "Man", 26);
    design.setup("Red", "Man", 28);
    design.setup("Red", "Man", 31);
    design.setup("Red", "Man", 33);
    design.setup("Red", "Man", 35);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("RedMan", "Red Man");
 
    view.defPosition("a6", 25, 21, 64, 64);
    view.defPosition("b6", 89, 21, 64, 64);
    view.defPosition("c6", 153, 21, 64, 64);
    view.defPosition("d6", 217, 21, 64, 64);
    view.defPosition("e6", 281, 21, 64, 64);
    view.defPosition("f6", 345, 21, 64, 64);
    view.defPosition("a5", 25, 85, 64, 64);
    view.defPosition("b5", 89, 85, 64, 64);
    view.defPosition("c5", 153, 85, 64, 64);
    view.defPosition("d5", 217, 85, 64, 64);
    view.defPosition("e5", 281, 85, 64, 64);
    view.defPosition("f5", 345, 85, 64, 64);
    view.defPosition("a4", 25, 149, 64, 64);
    view.defPosition("b4", 89, 149, 64, 64);
    view.defPosition("c4", 153, 149, 64, 64);
    view.defPosition("d4", 217, 149, 64, 64);
    view.defPosition("e4", 281, 149, 64, 64);
    view.defPosition("f4", 345, 149, 64, 64);
    view.defPosition("a3", 25, 213, 64, 64);
    view.defPosition("b3", 89, 213, 64, 64);
    view.defPosition("c3", 153, 213, 64, 64);
    view.defPosition("d3", 217, 213, 64, 64);
    view.defPosition("e3", 281, 213, 64, 64);
    view.defPosition("f3", 345, 213, 64, 64);
    view.defPosition("a2", 25, 277, 64, 64);
    view.defPosition("b2", 89, 277, 64, 64);
    view.defPosition("c2", 153, 277, 64, 64);
    view.defPosition("d2", 217, 277, 64, 64);
    view.defPosition("e2", 281, 277, 64, 64);
    view.defPosition("f2", 345, 277, 64, 64);
    view.defPosition("a1", 25, 341, 64, 64);
    view.defPosition("b1", 89, 341, 64, 64);
    view.defPosition("c1", 153, 341, 64, 64);
    view.defPosition("d1", 217, 341, 64, 64);
    view.defPosition("e1", 281, 341, 64, 64);
    view.defPosition("f1", 345, 341, 64, 64);
}
