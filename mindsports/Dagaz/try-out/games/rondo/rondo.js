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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("pass-partial", "false");
    design.checkVersion("rondo-goal", "true");
    design.checkVersion("rondo-extension", "true");

    design.addDirection("cw");
    design.addDirection("acw");
    design.addDirection("ow");
    design.addDirection("iw");
    design.addDirection("cwow");
    design.addDirection("acwiw");

    design.addPlayer("White", [1, 0, 3, 2, 5, 4]);
    design.addPlayer("Black", [1, 0, 3, 2, 5, 4]);
//    design.addTurn(1);	//	0
//    design.addTurn(2);	//	1


    design.addPosition("a5", [2, 1, 0, 3, 0, 4]);
    design.addPosition("l5", [-1, 8, 0, 3, 0, 11]);
    design.addPosition("b5", [9, -2, 0, 3, 0, 1]);
    design.addPosition("a4", [2, 1, -3, 3, -1, 4]);
    design.addPosition("l4", [-1, 8, -3, 3, -4, 12]);
    design.addPosition("b4", [10, -2, -3, 3, 6, 1]);
    design.addPosition("a3", [2, 1, -3, 4, -1, 7]);
    design.addPosition("l3", [-1, 9, -3, 6, -4, 12]);
    design.addPosition("b3", [10, -2, -3, 6, 7, 2]);
    design.addPosition("k5", [-8, 16, 0, 3, 0, 17]);
    design.addPosition("a2", [4, 3, -4, 7, -2, 10]);
    design.addPosition("c5", [23, -9, 0, 4, 0, -6]);
    design.addPosition("k4", [-8, 14, -3, 4, -11, 15]);
    design.addPosition("l2", [-3, 6, -6, 7, -7, 10]);
    design.addPosition("b2", [8, -4, -6, 7, 4, 3]);
    design.addPosition("c4", [18, -10, -4, 3, 19, -7]);
    design.addPosition("k3", [-9, 11, -4, 3, -12, 12]);
    design.addPosition("a1", [4, 3, -7, 0, -3, 0]);
    design.addPosition("c3", [14, -10, -3, 4, 15, -4]);
    design.addPosition("k2", [-6, 9, -3, 4, -12, 10]);
    design.addPosition("l1", [-3, 3, -7, 0, -10, 0]);
    design.addPosition("b1", [3, -4, -7, 0, 1, 0]);
    design.addPosition("c2", [9, -8, -4, 2, 10, -1]);
    design.addPosition("k1", [-3, 6, -4, 0, -10, 0]);
    design.addPosition("c1", [6, -3, -2, 0, 7, 0]);
    design.addPosition("j5", [-16, 23, 0, 1, 0, 19]);
    design.addPosition("j4", [-14, 18, -1, 1, -17, 15]);
    design.addPosition("j3", [-11, 14, -1, 1, -15, 10]);
    design.addPosition("j2", [-9, 9, -1, 1, -12, 7]);
    design.addPosition("j1", [-6, 6, -1, 0, -10, 0]);
    design.addPosition("d1", [6, -6, 1, 0, 10, 0]);
    design.addPosition("d2", [9, -9, 1, -1, 12, -7]);
    design.addPosition("d3", [11, -14, 1, -1, 15, -10]);
    design.addPosition("d4", [14, -18, 1, -1, 17, -15]);
    design.addPosition("d5", [16, -23, 0, -1, 0, -19]);
    design.addPosition("i1", [-6, 3, 2, 0, -7, 0]);
    design.addPosition("e1", [3, -6, 4, 0, 10, 0]);
    design.addPosition("i2", [-9, 8, 4, -2, -10, 1]);
    design.addPosition("h1", [-3, 4, 7, 0, -1, 0]);
    design.addPosition("f1", [3, -3, 7, 0, 10, 0]);
    design.addPosition("e2", [6, -9, 3, -4, 12, -10]);
    design.addPosition("i3", [-14, 10, 3, -4, -15, 4]);
    design.addPosition("g1", [-4, -3, 7, 0, 3, 0]);
    design.addPosition("e3", [9, -11, 4, -3, 12, -12]);
    design.addPosition("i4", [-18, 10, 4, -3, -19, 7]);
    design.addPosition("h2", [-8, 4, 6, -7, -4, -3]);
    design.addPosition("f2", [3, -6, 6, -7, 7, -10]);
    design.addPosition("e4", [8, -14, 3, -4, 11, -15]);
    design.addPosition("i5", [-23, 9, 0, -4, 0, 6]);
    design.addPosition("g2", [-4, -3, 4, -7, 2, -10]);
    design.addPosition("e5", [8, -16, 0, -3, 0, -17]);
    design.addPosition("h3", [-10, 2, 3, -6, -7, -2]);
    design.addPosition("f3", [1, -9, 3, -6, 4, -12]);
    design.addPosition("g3", [-2, -1, 3, -4, 1, -7]);
    design.addPosition("h4", [-10, 2, 3, -3, -6, -1]);
    design.addPosition("f4", [1, -8, 3, -3, 4, -12]);
    design.addPosition("g4", [-2, -1, 3, -3, 1, -4]);
    design.addPosition("h5", [-9, 2, 0, -3, 0, -1]);
    design.addPosition("f5", [1, -8, 0, -3, 0, -11]);
    design.addPosition("g5", [-2, -1, 0, -3, 0, -4]);

    design.addZone("start-zone", 1, [17, 21, 24, 30, 36, 39, 42, 38, 35, 29, 23, 20]);
    design.addZone("start-zone", 2, [0, 2, 11, 34, 50, 58, 59, 57, 48, 25, 9, 1]);
    design.addZone("end-zone", 1, [0, 2, 11, 34, 50, 58, 59, 57, 48, 25, 9, 1]);
    design.addZone("end-zone", 2, [17, 21, 24, 30, 36, 39, 42, 38, 35, 29, 23, 20]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// jump-type
    design.addPriority(1);			// shift-type

    design.addPiece("Man", 0);
    design.addMove(0, 0, [0], 1);
    design.addMove(0, 0, [2], 1);
    design.addMove(0, 0, [4], 1);
    design.addMove(0, 1, [0, 0], 0);

    design.setup("White", "Man", 17);
    design.setup("White", "Man", 21);
    design.setup("White", "Man", 24);
    design.setup("White", "Man", 30);
    design.setup("White", "Man", 36);
    design.setup("White", "Man", 39);
    design.setup("White", "Man", 42);
    design.setup("White", "Man", 38);
    design.setup("White", "Man", 35);
    design.setup("White", "Man", 29);
    design.setup("White", "Man", 23);
    design.setup("White", "Man", 20);
    design.setup("Black", "Man", 0);
    design.setup("Black", "Man", 2);
    design.setup("Black", "Man", 11);
    design.setup("Black", "Man", 34);
    design.setup("Black", "Man", 50);
    design.setup("Black", "Man", 58);
    design.setup("Black", "Man", 59);
    design.setup("Black", "Man", 57);
    design.setup("Black", "Man", 48);
    design.setup("Black", "Man", 25);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 1);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
 
    view.defPosition("a5", 207, 3, 17, 17);
    view.defPosition("l5", 105, 31, 17, 17);
    view.defPosition("b5", 309, 31, 17, 17);
    view.defPosition("a4", 207, 37, 17, 17);
    view.defPosition("l4", 122, 60, 17, 17);
    view.defPosition("b4", 292, 60, 17, 17);
    view.defPosition("a3", 207, 71, 17, 17);
    view.defPosition("l3", 139, 89, 17, 17);
    view.defPosition("b3", 275, 89, 17, 17);
    view.defPosition("k5", 31, 105, 17, 17);
    view.defPosition("a2", 207, 105, 17, 17);
    view.defPosition("c5", 383, 105, 17, 17);
    view.defPosition("k4", 60, 122, 17, 17);
    view.defPosition("l2", 156, 118, 17, 17);
    view.defPosition("b2", 258, 118, 17, 17);
    view.defPosition("c4", 354, 122, 17, 17);
    view.defPosition("k3", 89, 139, 17, 17);
    view.defPosition("a1", 207, 139, 17, 17);
    view.defPosition("c3", 325, 139, 17, 17);
    view.defPosition("k2", 118, 156, 17, 17);
    view.defPosition("l1", 173, 147, 17, 17);
    view.defPosition("b1", 241, 147, 17, 17);
    view.defPosition("c2", 296, 156, 17, 17);
    view.defPosition("k1", 147, 173, 17, 17);
    view.defPosition("c1", 267, 173, 17, 17);
    view.defPosition("j5", 3, 207, 17, 17);
    view.defPosition("j4", 37, 207, 17, 17);
    view.defPosition("j3", 71, 207, 17, 17);
    view.defPosition("j2", 105, 207, 17, 17);
    view.defPosition("j1", 139, 207, 17, 17);
    view.defPosition("d1", 275, 207, 17, 17);
    view.defPosition("d2", 309, 207, 17, 17);
    view.defPosition("d3", 343, 207, 17, 17);
    view.defPosition("d4", 377, 207, 17, 17);
    view.defPosition("d5", 411, 207, 17, 17);
    view.defPosition("i1", 147, 241, 17, 17);
    view.defPosition("e1", 267, 241, 17, 17);
    view.defPosition("i2", 118, 258, 17, 17);
    view.defPosition("h1", 173, 267, 17, 17);
    view.defPosition("f1", 241, 267, 17, 17);
    view.defPosition("e2", 296, 258, 17, 17);
    view.defPosition("i3", 89, 275, 17, 17);
    view.defPosition("g1", 207, 275, 17, 17);
    view.defPosition("e3", 325, 275, 17, 17);
    view.defPosition("i4", 60, 292, 17, 17);
    view.defPosition("h2", 156, 296, 17, 17);
    view.defPosition("f2", 258, 296, 17, 17);
    view.defPosition("e4", 354, 292, 17, 17);
    view.defPosition("i5", 31, 309, 17, 17);
    view.defPosition("g2", 207, 309, 17, 17);
    view.defPosition("e5", 383, 309, 17, 17);
    view.defPosition("h3", 139, 325, 17, 17);
    view.defPosition("f3", 275, 325, 17, 17);
    view.defPosition("g3", 207, 343, 17, 17);
    view.defPosition("h4", 122, 354, 17, 17);
    view.defPosition("f4", 292, 354, 17, 17);
    view.defPosition("g4", 207, 377, 17, 17);
    view.defPosition("h5", 105, 383, 17, 17);
    view.defPosition("f5", 309, 383, 17, 17);
    view.defPosition("g5", 207, 411, 17, 17);
}
