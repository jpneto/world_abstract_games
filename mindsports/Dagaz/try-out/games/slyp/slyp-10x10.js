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


    design.addPosition("a10", [0, 1, 10, 0]);
    design.addPosition("b10", [-1, 1, 10, 0]);
    design.addPosition("c10", [-1, 1, 10, 0]);
    design.addPosition("d10", [-1, 1, 10, 0]);
    design.addPosition("e10", [-1, 1, 10, 0]);
    design.addPosition("f10", [-1, 1, 10, 0]);
    design.addPosition("g10", [-1, 1, 10, 0]);
    design.addPosition("h10", [-1, 1, 10, 0]);
    design.addPosition("i10", [-1, 1, 10, 0]);
    design.addPosition("j10", [-1, 0, 10, 0]);
    design.addPosition("a9", [0, 1, 10, -10]);
    design.addPosition("b9", [-1, 1, 10, -10]);
    design.addPosition("c9", [-1, 1, 10, -10]);
    design.addPosition("d9", [-1, 1, 10, -10]);
    design.addPosition("e9", [-1, 1, 10, -10]);
    design.addPosition("f9", [-1, 1, 10, -10]);
    design.addPosition("g9", [-1, 1, 10, -10]);
    design.addPosition("h9", [-1, 1, 10, -10]);
    design.addPosition("i9", [-1, 1, 10, -10]);
    design.addPosition("j9", [-1, 0, 10, -10]);
    design.addPosition("a8", [0, 1, 10, -10]);
    design.addPosition("b8", [-1, 1, 10, -10]);
    design.addPosition("c8", [-1, 1, 10, -10]);
    design.addPosition("d8", [-1, 1, 10, -10]);
    design.addPosition("e8", [-1, 1, 10, -10]);
    design.addPosition("f8", [-1, 1, 10, -10]);
    design.addPosition("g8", [-1, 1, 10, -10]);
    design.addPosition("h8", [-1, 1, 10, -10]);
    design.addPosition("i8", [-1, 1, 10, -10]);
    design.addPosition("j8", [-1, 0, 10, -10]);
    design.addPosition("a7", [0, 1, 10, -10]);
    design.addPosition("b7", [-1, 1, 10, -10]);
    design.addPosition("c7", [-1, 1, 10, -10]);
    design.addPosition("d7", [-1, 1, 10, -10]);
    design.addPosition("e7", [-1, 1, 10, -10]);
    design.addPosition("f7", [-1, 1, 10, -10]);
    design.addPosition("g7", [-1, 1, 10, -10]);
    design.addPosition("h7", [-1, 1, 10, -10]);
    design.addPosition("i7", [-1, 1, 10, -10]);
    design.addPosition("j7", [-1, 0, 10, -10]);
    design.addPosition("a6", [0, 1, 10, -10]);
    design.addPosition("b6", [-1, 1, 10, -10]);
    design.addPosition("c6", [-1, 1, 10, -10]);
    design.addPosition("d6", [-1, 1, 10, -10]);
    design.addPosition("e6", [-1, 1, 10, -10]);
    design.addPosition("f6", [-1, 1, 10, -10]);
    design.addPosition("g6", [-1, 1, 10, -10]);
    design.addPosition("h6", [-1, 1, 10, -10]);
    design.addPosition("i6", [-1, 1, 10, -10]);
    design.addPosition("j6", [-1, 0, 10, -10]);
    design.addPosition("a5", [0, 1, 10, -10]);
    design.addPosition("b5", [-1, 1, 10, -10]);
    design.addPosition("c5", [-1, 1, 10, -10]);
    design.addPosition("d5", [-1, 1, 10, -10]);
    design.addPosition("e5", [-1, 1, 10, -10]);
    design.addPosition("f5", [-1, 1, 10, -10]);
    design.addPosition("g5", [-1, 1, 10, -10]);
    design.addPosition("h5", [-1, 1, 10, -10]);
    design.addPosition("i5", [-1, 1, 10, -10]);
    design.addPosition("j5", [-1, 0, 10, -10]);
    design.addPosition("a4", [0, 1, 10, -10]);
    design.addPosition("b4", [-1, 1, 10, -10]);
    design.addPosition("c4", [-1, 1, 10, -10]);
    design.addPosition("d4", [-1, 1, 10, -10]);
    design.addPosition("e4", [-1, 1, 10, -10]);
    design.addPosition("f4", [-1, 1, 10, -10]);
    design.addPosition("g4", [-1, 1, 10, -10]);
    design.addPosition("h4", [-1, 1, 10, -10]);
    design.addPosition("i4", [-1, 1, 10, -10]);
    design.addPosition("j4", [-1, 0, 10, -10]);
    design.addPosition("a3", [0, 1, 10, -10]);
    design.addPosition("b3", [-1, 1, 10, -10]);
    design.addPosition("c3", [-1, 1, 10, -10]);
    design.addPosition("d3", [-1, 1, 10, -10]);
    design.addPosition("e3", [-1, 1, 10, -10]);
    design.addPosition("f3", [-1, 1, 10, -10]);
    design.addPosition("g3", [-1, 1, 10, -10]);
    design.addPosition("h3", [-1, 1, 10, -10]);
    design.addPosition("i3", [-1, 1, 10, -10]);
    design.addPosition("j3", [-1, 0, 10, -10]);
    design.addPosition("a2", [0, 1, 10, -10]);
    design.addPosition("b2", [-1, 1, 10, -10]);
    design.addPosition("c2", [-1, 1, 10, -10]);
    design.addPosition("d2", [-1, 1, 10, -10]);
    design.addPosition("e2", [-1, 1, 10, -10]);
    design.addPosition("f2", [-1, 1, 10, -10]);
    design.addPosition("g2", [-1, 1, 10, -10]);
    design.addPosition("h2", [-1, 1, 10, -10]);
    design.addPosition("i2", [-1, 1, 10, -10]);
    design.addPosition("j2", [-1, 0, 10, -10]);
    design.addPosition("a1", [0, 1, 0, -10]);
    design.addPosition("b1", [-1, 1, 0, -10]);
    design.addPosition("c1", [-1, 1, 0, -10]);
    design.addPosition("d1", [-1, 1, 0, -10]);
    design.addPosition("e1", [-1, 1, 0, -10]);
    design.addPosition("f1", [-1, 1, 0, -10]);
    design.addPosition("g1", [-1, 1, 0, -10]);
    design.addPosition("h1", [-1, 1, 0, -10]);
    design.addPosition("i1", [-1, 1, 0, -10]);
    design.addPosition("j1", [-1, 0, 0, -10]);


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
    design.setup("White", "Man", 9);
    design.setup("White", "Man", 10);
    design.setup("White", "Man", 12);
    design.setup("White", "Man", 14);
    design.setup("White", "Man", 16);
    design.setup("White", "Man", 18);
    design.setup("White", "Man", 21);
    design.setup("White", "Man", 23);
    design.setup("White", "Man", 25);
    design.setup("White", "Man", 27);
    design.setup("White", "Man", 29);
    design.setup("White", "Man", 30);
    design.setup("White", "Man", 32);
    design.setup("White", "Man", 34);
    design.setup("White", "Man", 36);
    design.setup("White", "Man", 38);
    design.setup("White", "Man", 41);
    design.setup("White", "Man", 43);
    design.setup("White", "Man", 45);
    design.setup("White", "Man", 47);
    design.setup("White", "Man", 49);
    design.setup("White", "Man", 50);
    design.setup("White", "Man", 52);
    design.setup("White", "Man", 54);
    design.setup("White", "Man", 56);
    design.setup("White", "Man", 58);
    design.setup("White", "Man", 61);
    design.setup("White", "Man", 63);
    design.setup("White", "Man", 65);
    design.setup("White", "Man", 67);
    design.setup("White", "Man", 69);
    design.setup("White", "Man", 70);
    design.setup("White", "Man", 72);
    design.setup("White", "Man", 74);
    design.setup("White", "Man", 76);
    design.setup("White", "Man", 78);
    design.setup("White", "Man", 81);
    design.setup("White", "Man", 83);
    design.setup("White", "Man", 85);
    design.setup("White", "Man", 87);
    design.setup("White", "Man", 89);
    design.setup("White", "Man", 90);
    design.setup("White", "Man", 92);
    design.setup("White", "Man", 94);
    design.setup("White", "Man", 96);
    design.setup("White", "Man", 98);
    design.setup("Red", "Man", 0);
    design.setup("Red", "Man", 2);
    design.setup("Red", "Man", 4);
    design.setup("Red", "Man", 6);
    design.setup("Red", "Man", 8);
    design.setup("Red", "Man", 11);
    design.setup("Red", "Man", 13);
    design.setup("Red", "Man", 15);
    design.setup("Red", "Man", 17);
    design.setup("Red", "Man", 19);
    design.setup("Red", "Man", 20);
    design.setup("Red", "Man", 22);
    design.setup("Red", "Man", 24);
    design.setup("Red", "Man", 26);
    design.setup("Red", "Man", 28);
    design.setup("Red", "Man", 31);
    design.setup("Red", "Man", 33);
    design.setup("Red", "Man", 35);
    design.setup("Red", "Man", 37);
    design.setup("Red", "Man", 39);
    design.setup("Red", "Man", 40);
    design.setup("Red", "Man", 42);
    design.setup("Red", "Man", 44);
    design.setup("Red", "Man", 46);
    design.setup("Red", "Man", 48);
    design.setup("Red", "Man", 51);
    design.setup("Red", "Man", 53);
    design.setup("Red", "Man", 55);
    design.setup("Red", "Man", 57);
    design.setup("Red", "Man", 59);
    design.setup("Red", "Man", 60);
    design.setup("Red", "Man", 62);
    design.setup("Red", "Man", 64);
    design.setup("Red", "Man", 66);
    design.setup("Red", "Man", 68);
    design.setup("Red", "Man", 71);
    design.setup("Red", "Man", 73);
    design.setup("Red", "Man", 75);
    design.setup("Red", "Man", 77);
    design.setup("Red", "Man", 79);
    design.setup("Red", "Man", 80);
    design.setup("Red", "Man", 82);
    design.setup("Red", "Man", 84);
    design.setup("Red", "Man", 86);
    design.setup("Red", "Man", 88);
    design.setup("Red", "Man", 91);
    design.setup("Red", "Man", 93);
    design.setup("Red", "Man", 95);
    design.setup("Red", "Man", 97);
    design.setup("Red", "Man", 99);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("RedMan", "Red Man");
 
    view.defPosition("a10", 19, 11, 40, 40);
    view.defPosition("b10", 59, 11, 40, 40);
    view.defPosition("c10", 99, 11, 40, 40);
    view.defPosition("d10", 139, 11, 40, 40);
    view.defPosition("e10", 179, 11, 40, 40);
    view.defPosition("f10", 219, 11, 40, 40);
    view.defPosition("g10", 259, 11, 40, 40);
    view.defPosition("h10", 299, 11, 40, 40);
    view.defPosition("i10", 339, 11, 40, 40);
    view.defPosition("j10", 379, 11, 40, 40);
    view.defPosition("a9", 19, 51, 40, 40);
    view.defPosition("b9", 59, 51, 40, 40);
    view.defPosition("c9", 99, 51, 40, 40);
    view.defPosition("d9", 139, 51, 40, 40);
    view.defPosition("e9", 179, 51, 40, 40);
    view.defPosition("f9", 219, 51, 40, 40);
    view.defPosition("g9", 259, 51, 40, 40);
    view.defPosition("h9", 299, 51, 40, 40);
    view.defPosition("i9", 339, 51, 40, 40);
    view.defPosition("j9", 379, 51, 40, 40);
    view.defPosition("a8", 19, 91, 40, 40);
    view.defPosition("b8", 59, 91, 40, 40);
    view.defPosition("c8", 99, 91, 40, 40);
    view.defPosition("d8", 139, 91, 40, 40);
    view.defPosition("e8", 179, 91, 40, 40);
    view.defPosition("f8", 219, 91, 40, 40);
    view.defPosition("g8", 259, 91, 40, 40);
    view.defPosition("h8", 299, 91, 40, 40);
    view.defPosition("i8", 339, 91, 40, 40);
    view.defPosition("j8", 379, 91, 40, 40);
    view.defPosition("a7", 19, 131, 40, 40);
    view.defPosition("b7", 59, 131, 40, 40);
    view.defPosition("c7", 99, 131, 40, 40);
    view.defPosition("d7", 139, 131, 40, 40);
    view.defPosition("e7", 179, 131, 40, 40);
    view.defPosition("f7", 219, 131, 40, 40);
    view.defPosition("g7", 259, 131, 40, 40);
    view.defPosition("h7", 299, 131, 40, 40);
    view.defPosition("i7", 339, 131, 40, 40);
    view.defPosition("j7", 379, 131, 40, 40);
    view.defPosition("a6", 19, 171, 40, 40);
    view.defPosition("b6", 59, 171, 40, 40);
    view.defPosition("c6", 99, 171, 40, 40);
    view.defPosition("d6", 139, 171, 40, 40);
    view.defPosition("e6", 179, 171, 40, 40);
    view.defPosition("f6", 219, 171, 40, 40);
    view.defPosition("g6", 259, 171, 40, 40);
    view.defPosition("h6", 299, 171, 40, 40);
    view.defPosition("i6", 339, 171, 40, 40);
    view.defPosition("j6", 379, 171, 40, 40);
    view.defPosition("a5", 19, 211, 40, 40);
    view.defPosition("b5", 59, 211, 40, 40);
    view.defPosition("c5", 99, 211, 40, 40);
    view.defPosition("d5", 139, 211, 40, 40);
    view.defPosition("e5", 179, 211, 40, 40);
    view.defPosition("f5", 219, 211, 40, 40);
    view.defPosition("g5", 259, 211, 40, 40);
    view.defPosition("h5", 299, 211, 40, 40);
    view.defPosition("i5", 339, 211, 40, 40);
    view.defPosition("j5", 379, 211, 40, 40);
    view.defPosition("a4", 19, 251, 40, 40);
    view.defPosition("b4", 59, 251, 40, 40);
    view.defPosition("c4", 99, 251, 40, 40);
    view.defPosition("d4", 139, 251, 40, 40);
    view.defPosition("e4", 179, 251, 40, 40);
    view.defPosition("f4", 219, 251, 40, 40);
    view.defPosition("g4", 259, 251, 40, 40);
    view.defPosition("h4", 299, 251, 40, 40);
    view.defPosition("i4", 339, 251, 40, 40);
    view.defPosition("j4", 379, 251, 40, 40);
    view.defPosition("a3", 19, 291, 40, 40);
    view.defPosition("b3", 59, 291, 40, 40);
    view.defPosition("c3", 99, 291, 40, 40);
    view.defPosition("d3", 139, 291, 40, 40);
    view.defPosition("e3", 179, 291, 40, 40);
    view.defPosition("f3", 219, 291, 40, 40);
    view.defPosition("g3", 259, 291, 40, 40);
    view.defPosition("h3", 299, 291, 40, 40);
    view.defPosition("i3", 339, 291, 40, 40);
    view.defPosition("j3", 379, 291, 40, 40);
    view.defPosition("a2", 19, 331, 40, 40);
    view.defPosition("b2", 59, 331, 40, 40);
    view.defPosition("c2", 99, 331, 40, 40);
    view.defPosition("d2", 139, 331, 40, 40);
    view.defPosition("e2", 179, 331, 40, 40);
    view.defPosition("f2", 219, 331, 40, 40);
    view.defPosition("g2", 259, 331, 40, 40);
    view.defPosition("h2", 299, 331, 40, 40);
    view.defPosition("i2", 339, 331, 40, 40);
    view.defPosition("j2", 379, 331, 40, 40);
    view.defPosition("a1", 19, 371, 40, 40);
    view.defPosition("b1", 59, 371, 40, 40);
    view.defPosition("c1", 99, 371, 40, 40);
    view.defPosition("d1", 139, 371, 40, 40);
    view.defPosition("e1", 179, 371, 40, 40);
    view.defPosition("f1", 219, 371, 40, 40);
    view.defPosition("g1", 259, 371, 40, 40);
    view.defPosition("h1", 299, 371, 40, 40);
    view.defPosition("i1", 339, 371, 40, 40);
    view.defPosition("j1", 379, 371, 40, 40);
}
