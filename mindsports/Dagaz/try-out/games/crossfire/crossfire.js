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
    design.checkVersion("ko", "situation");
    design.checkVersion("crossfire-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("next");

    design.addPlayer("White", [1, 0, 4, 5, 2, 3, 6]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g9", [0, 0, 0, 12, 14, 0, 0]);
    design.addPosition("h9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d8", [2, 0, 0, 12, 14, 0, 2]);
    design.addPosition("e8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f8", [2, -2, 0, 12, 14, -12, 2]);
    design.addPosition("g8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h8", [2, -2, -14, 12, 14, 0, 2]);
    design.addPosition("i8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j8", [0, -2, 0, 12, 14, 0, -16]);
    design.addPosition("k8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [2, 0, 0, 0, 14, 0, 2]);
    design.addPosition("b7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c7", [2, -2, 0, 12, 14, -12, 2]);
    design.addPosition("d7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e7", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("f7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g7", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("h7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i7", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("j7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k7", [2, -2, -14, 12, 14, 0, 2]);
    design.addPosition("l7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m7", [0, -2, 0, 12, 0, 0, -22]);
    design.addPosition("a6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b6", [2, 0, -14, 12, 14, -12, 2]);
    design.addPosition("c6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d6", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("e6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f6", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("g6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h6", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("i6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j6", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("k6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l6", [0, -2, -14, 12, 14, -12, -24]);
    design.addPosition("m6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a5", [2, 0, 0, 0, 14, -12, 2]);
    design.addPosition("b5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c5", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("d5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e5", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("f5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g5", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("h5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i5", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("j5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k5", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("l5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m5", [0, -2, -14, 12, 0, 0, -24]);
    design.addPosition("a4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b4", [2, 0, -14, 12, 14, -12, 2]);
    design.addPosition("c4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d4", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("e4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f4", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("g4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h4", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("i4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l4", [0, -2, -14, 12, 14, -12, -24]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a3", [2, 0, 0, 0, 0, -12, 2]);
    design.addPosition("b3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c3", [2, -2, -14, 0, 14, -12, 2]);
    design.addPosition("d3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e3", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("f3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g3", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("h3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [2, -2, -14, 12, 14, -12, 2]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [2, -2, -14, 12, 0, -12, 2]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m3", [0, -2, -14, 0, 0, 0, -24]);
    design.addPosition("a2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d2", [2, 0, -14, 0, 0, -12, 2]);
    design.addPosition("e2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [2, -2, -14, 0, 14, -12, 2]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [2, -2, -14, 12, 0, -12, 2]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, -2, -14, 0, 0, -12, -22]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b1", [0, 0, 0, 0, 0, 0, 5]);
    design.addPosition("c1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, -14, 0, 0, -12, -16]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0, -5]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0, 0]);

    design.addZone("board-zone", 1, [6, 16, 18, 20, 22, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 94, 96, 98, 100, 105, 110, 115]);
    design.addZone("board-zone", 2, [6, 16, 18, 20, 22, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 94, 96, 98, 100, 105, 110, 115]);
    design.addZone("inhand-zone", 1, [105]);
    design.addZone("inhand-zone", 2, [115]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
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
    design.addCommand(4, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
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
    design.addCommand(5, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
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
    design.addCommand(6, ZRF.IN_ZONE,	1);	// inhand-zone
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	7);
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.JUMP,	-8);
    design.addCommand(6, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [1], 0);
    design.addMove(0, 1, [0], 0);
    design.addMove(0, 2, [2], 0);
    design.addMove(0, 3, [5], 0);
    design.addMove(0, 4, [3], 0);
    design.addMove(0, 5, [4], 0);
    design.addMove(0, 6, [6], 1);

    design.setup("White", "Man", 18);
    design.setup("White", "Man", 20);
    design.setup("White", "Man", 22);
    design.setup("White", "Man", 32);
    design.setup("White", "Man", 34);
    design.setup("White", "Man", 46);
    design.setup("White", "Man", 72);
    design.setup("White", "Man", 74);
    design.setup("White", "Man", 76);
    design.setup("White", "Man", 86);
    design.setup("White", "Man", 88);
    design.setup("White", "Man", 100);
    design.setup("White", "Man", 52);
    design.setup("White", "Man", 54);
    design.setup("White", "Man", 56);
    design.setup("White", "Man", 66);
    design.setup("White", "Man", 68);
    design.setup("White", "Man", 80);
    design.setup("Black", "Man", 40);
    design.setup("Black", "Man", 42);
    design.setup("Black", "Man", 44);
    design.setup("Black", "Man", 28);
    design.setup("Black", "Man", 30);
    design.setup("Black", "Man", 16);
    design.setup("Black", "Man", 60);
    design.setup("Black", "Man", 62);
    design.setup("Black", "Man", 64);
    design.setup("Black", "Man", 48);
    design.setup("Black", "Man", 50);
    design.setup("Black", "Man", 36);
    design.setup("Black", "Man", 94);
    design.setup("Black", "Man", 96);
    design.setup("Black", "Man", 98);
    design.setup("Black", "Man", 82);
    design.setup("Black", "Man", 84);
    design.setup("Black", "Man", 70);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
//    view.defPiece("Ko", "Ko"); 		-	no (need to) show the Ko
 
    view.defPosition("a9", 31, 67, 29, 33);
    view.defPosition("b9", 60, 67, 29, 33);
    view.defPosition("c9", 89, 67, 29, 33);
    view.defPosition("d9", 118, 67, 29, 33);
    view.defPosition("e9", 147, 67, 29, 33);
    view.defPosition("f9", 176, 67, 29, 33);
    view.defPosition("g9", 205, 67, 29, 33);
    view.defPosition("h9", 234, 67, 29, 33);
    view.defPosition("i9", 263, 67, 29, 33);
    view.defPosition("j9", 292, 67, 29, 33);
    view.defPosition("k9", 321, 67, 29, 33);
    view.defPosition("l9", 350, 67, 29, 33);
    view.defPosition("m9", 379, 67, 29, 33);
    view.defPosition("a8", 31, 100, 29, 33);
    view.defPosition("b8", 60, 100, 29, 33);
    view.defPosition("c8", 89, 100, 29, 33);
    view.defPosition("d8", 118, 100, 29, 33);
    view.defPosition("e8", 147, 100, 29, 33);
    view.defPosition("f8", 176, 100, 29, 33);
    view.defPosition("g8", 205, 100, 29, 33);
    view.defPosition("h8", 234, 100, 29, 33);
    view.defPosition("i8", 263, 100, 29, 33);
    view.defPosition("j8", 292, 100, 29, 33);
    view.defPosition("k8", 321, 100, 29, 33);
    view.defPosition("l8", 350, 100, 29, 33);
    view.defPosition("m8", 379, 100, 29, 33);
    view.defPosition("a7", 31, 133, 29, 33);
    view.defPosition("b7", 60, 133, 29, 33);
    view.defPosition("c7", 89, 133, 29, 33);
    view.defPosition("d7", 118, 133, 29, 33);
    view.defPosition("e7", 147, 133, 29, 33);
    view.defPosition("f7", 176, 133, 29, 33);
    view.defPosition("g7", 205, 133, 29, 33);
    view.defPosition("h7", 234, 133, 29, 33);
    view.defPosition("i7", 263, 133, 29, 33);
    view.defPosition("j7", 292, 133, 29, 33);
    view.defPosition("k7", 321, 133, 29, 33);
    view.defPosition("l7", 350, 133, 29, 33);
    view.defPosition("m7", 379, 133, 29, 33);
    view.defPosition("a6", 31, 166, 29, 33);
    view.defPosition("b6", 60, 166, 29, 33);
    view.defPosition("c6", 89, 166, 29, 33);
    view.defPosition("d6", 118, 166, 29, 33);
    view.defPosition("e6", 147, 166, 29, 33);
    view.defPosition("f6", 176, 166, 29, 33);
    view.defPosition("g6", 205, 166, 29, 33);
    view.defPosition("h6", 234, 166, 29, 33);
    view.defPosition("i6", 263, 166, 29, 33);
    view.defPosition("j6", 292, 166, 29, 33);
    view.defPosition("k6", 321, 166, 29, 33);
    view.defPosition("l6", 350, 166, 29, 33);
    view.defPosition("m6", 379, 166, 29, 33);
    view.defPosition("a5", 31, 199, 29, 33);
    view.defPosition("b5", 60, 199, 29, 33);
    view.defPosition("c5", 89, 199, 29, 33);
    view.defPosition("d5", 118, 199, 29, 33);
    view.defPosition("e5", 147, 199, 29, 33);
    view.defPosition("f5", 176, 199, 29, 33);
    view.defPosition("g5", 205, 199, 29, 33);
    view.defPosition("h5", 234, 199, 29, 33);
    view.defPosition("i5", 263, 199, 29, 33);
    view.defPosition("j5", 292, 199, 29, 33);
    view.defPosition("k5", 321, 199, 29, 33);
    view.defPosition("l5", 350, 199, 29, 33);
    view.defPosition("m5", 379, 199, 29, 33);
    view.defPosition("a4", 31, 232, 29, 33);
    view.defPosition("b4", 60, 232, 29, 33);
    view.defPosition("c4", 89, 232, 29, 33);
    view.defPosition("d4", 118, 232, 29, 33);
    view.defPosition("e4", 147, 232, 29, 33);
    view.defPosition("f4", 176, 232, 29, 33);
    view.defPosition("g4", 205, 232, 29, 33);
    view.defPosition("h4", 234, 232, 29, 33);
    view.defPosition("i4", 263, 232, 29, 33);
    view.defPosition("j4", 292, 232, 29, 33);
    view.defPosition("k4", 321, 232, 29, 33);
    view.defPosition("l4", 350, 232, 29, 33);
    view.defPosition("m4", 379, 232, 29, 33);
    view.defPosition("a3", 31, 265, 29, 33);
    view.defPosition("b3", 60, 265, 29, 33);
    view.defPosition("c3", 89, 265, 29, 33);
    view.defPosition("d3", 118, 265, 29, 33);
    view.defPosition("e3", 147, 265, 29, 33);
    view.defPosition("f3", 176, 265, 29, 33);
    view.defPosition("g3", 205, 265, 29, 33);
    view.defPosition("h3", 234, 265, 29, 33);
    view.defPosition("i3", 263, 265, 29, 33);
    view.defPosition("j3", 292, 265, 29, 33);
    view.defPosition("k3", 321, 265, 29, 33);
    view.defPosition("l3", 350, 265, 29, 33);
    view.defPosition("m3", 379, 265, 29, 33);
    view.defPosition("a2", 31, 298, 29, 33);
    view.defPosition("b2", 60, 298, 29, 33);
    view.defPosition("c2", 89, 298, 29, 33);
    view.defPosition("d2", 118, 298, 29, 33);
    view.defPosition("e2", 147, 298, 29, 33);
    view.defPosition("f2", 176, 298, 29, 33);
    view.defPosition("g2", 205, 298, 29, 33);
    view.defPosition("h2", 234, 298, 29, 33);
    view.defPosition("i2", 263, 298, 29, 33);
    view.defPosition("j2", 292, 298, 29, 33);
    view.defPosition("k2", 321, 298, 29, 33);
    view.defPosition("l2", 350, 298, 29, 33);
    view.defPosition("m2", 379, 298, 29, 33);
    view.defPosition("a1", 31, 331, 29, 33);
    view.defPosition("b1", 60, 331, 29, 33);
    view.defPosition("c1", 89, 331, 29, 33);
    view.defPosition("d1", 118, 331, 29, 33);
    view.defPosition("e1", 147, 331, 29, 33);
    view.defPosition("f1", 176, 331, 29, 33);
    view.defPosition("g1", 205, 331, 29, 33);
    view.defPosition("h1", 234, 331, 29, 33);
    view.defPosition("i1", 263, 331, 29, 33);
    view.defPosition("j1", 292, 331, 29, 33);
    view.defPosition("k1", 321, 331, 29, 33);
    view.defPosition("l1", 350, 331, 29, 33);
    view.defPosition("m1", 379, 331, 29, 33);
}
