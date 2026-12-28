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
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "true");
    design.checkVersion("symple-turncontinuation", "true");
    design.checkVersion("symple-extension", "true");
    design.checkVersion("symple-goal", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("White", [1, 0, 3, 2]);
    design.addPlayer("Black", [0, 1, 2, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a11", [0, 1, 11, 0]);
    design.addPosition("b11", [-1, 1, 11, 0]);
    design.addPosition("c11", [-1, 1, 11, 0]);
    design.addPosition("d11", [-1, 1, 11, 0]);
    design.addPosition("e11", [-1, 1, 11, 0]);
    design.addPosition("f11", [-1, 1, 11, 0]);
    design.addPosition("g11", [-1, 1, 11, 0]);
    design.addPosition("h11", [-1, 1, 11, 0]);
    design.addPosition("i11", [-1, 1, 11, 0]);
    design.addPosition("j11", [-1, 1, 11, 0]);
    design.addPosition("k11", [-1, 0, 11, 0]);
    design.addPosition("a10", [0, 1, 11, -11]);
    design.addPosition("b10", [-1, 1, 11, -11]);
    design.addPosition("c10", [-1, 1, 11, -11]);
    design.addPosition("d10", [-1, 1, 11, -11]);
    design.addPosition("e10", [-1, 1, 11, -11]);
    design.addPosition("f10", [-1, 1, 11, -11]);
    design.addPosition("g10", [-1, 1, 11, -11]);
    design.addPosition("h10", [-1, 1, 11, -11]);
    design.addPosition("i10", [-1, 1, 11, -11]);
    design.addPosition("j10", [-1, 1, 11, -11]);
    design.addPosition("k10", [-1, 0, 11, -11]);
    design.addPosition("a9", [0, 1, 11, -11]);
    design.addPosition("b9", [-1, 1, 11, -11]);
    design.addPosition("c9", [-1, 1, 11, -11]);
    design.addPosition("d9", [-1, 1, 11, -11]);
    design.addPosition("e9", [-1, 1, 11, -11]);
    design.addPosition("f9", [-1, 1, 11, -11]);
    design.addPosition("g9", [-1, 1, 11, -11]);
    design.addPosition("h9", [-1, 1, 11, -11]);
    design.addPosition("i9", [-1, 1, 11, -11]);
    design.addPosition("j9", [-1, 1, 11, -11]);
    design.addPosition("k9", [-1, 0, 11, -11]);
    design.addPosition("a8", [0, 1, 11, -11]);
    design.addPosition("b8", [-1, 1, 11, -11]);
    design.addPosition("c8", [-1, 1, 11, -11]);
    design.addPosition("d8", [-1, 1, 11, -11]);
    design.addPosition("e8", [-1, 1, 11, -11]);
    design.addPosition("f8", [-1, 1, 11, -11]);
    design.addPosition("g8", [-1, 1, 11, -11]);
    design.addPosition("h8", [-1, 1, 11, -11]);
    design.addPosition("i8", [-1, 1, 11, -11]);
    design.addPosition("j8", [-1, 1, 11, -11]);
    design.addPosition("k8", [-1, 0, 11, -11]);
    design.addPosition("a7", [0, 1, 11, -11]);
    design.addPosition("b7", [-1, 1, 11, -11]);
    design.addPosition("c7", [-1, 1, 11, -11]);
    design.addPosition("d7", [-1, 1, 11, -11]);
    design.addPosition("e7", [-1, 1, 11, -11]);
    design.addPosition("f7", [-1, 1, 11, -11]);
    design.addPosition("g7", [-1, 1, 11, -11]);
    design.addPosition("h7", [-1, 1, 11, -11]);
    design.addPosition("i7", [-1, 1, 11, -11]);
    design.addPosition("j7", [-1, 1, 11, -11]);
    design.addPosition("k7", [-1, 0, 11, -11]);
    design.addPosition("a6", [0, 1, 11, -11]);
    design.addPosition("b6", [-1, 1, 11, -11]);
    design.addPosition("c6", [-1, 1, 11, -11]);
    design.addPosition("d6", [-1, 1, 11, -11]);
    design.addPosition("e6", [-1, 1, 11, -11]);
    design.addPosition("f6", [-1, 1, 11, -11]);
    design.addPosition("g6", [-1, 1, 11, -11]);
    design.addPosition("h6", [-1, 1, 11, -11]);
    design.addPosition("i6", [-1, 1, 11, -11]);
    design.addPosition("j6", [-1, 1, 11, -11]);
    design.addPosition("k6", [-1, 0, 11, -11]);
    design.addPosition("a5", [0, 1, 11, -11]);
    design.addPosition("b5", [-1, 1, 11, -11]);
    design.addPosition("c5", [-1, 1, 11, -11]);
    design.addPosition("d5", [-1, 1, 11, -11]);
    design.addPosition("e5", [-1, 1, 11, -11]);
    design.addPosition("f5", [-1, 1, 11, -11]);
    design.addPosition("g5", [-1, 1, 11, -11]);
    design.addPosition("h5", [-1, 1, 11, -11]);
    design.addPosition("i5", [-1, 1, 11, -11]);
    design.addPosition("j5", [-1, 1, 11, -11]);
    design.addPosition("k5", [-1, 0, 11, -11]);
    design.addPosition("a4", [0, 1, 11, -11]);
    design.addPosition("b4", [-1, 1, 11, -11]);
    design.addPosition("c4", [-1, 1, 11, -11]);
    design.addPosition("d4", [-1, 1, 11, -11]);
    design.addPosition("e4", [-1, 1, 11, -11]);
    design.addPosition("f4", [-1, 1, 11, -11]);
    design.addPosition("g4", [-1, 1, 11, -11]);
    design.addPosition("h4", [-1, 1, 11, -11]);
    design.addPosition("i4", [-1, 1, 11, -11]);
    design.addPosition("j4", [-1, 1, 11, -11]);
    design.addPosition("k4", [-1, 0, 11, -11]);
    design.addPosition("a3", [0, 1, 11, -11]);
    design.addPosition("b3", [-1, 1, 11, -11]);
    design.addPosition("c3", [-1, 1, 11, -11]);
    design.addPosition("d3", [-1, 1, 11, -11]);
    design.addPosition("e3", [-1, 1, 11, -11]);
    design.addPosition("f3", [-1, 1, 11, -11]);
    design.addPosition("g3", [-1, 1, 11, -11]);
    design.addPosition("h3", [-1, 1, 11, -11]);
    design.addPosition("i3", [-1, 1, 11, -11]);
    design.addPosition("j3", [-1, 1, 11, -11]);
    design.addPosition("k3", [-1, 0, 11, -11]);
    design.addPosition("a2", [0, 1, 11, -11]);
    design.addPosition("b2", [-1, 1, 11, -11]);
    design.addPosition("c2", [-1, 1, 11, -11]);
    design.addPosition("d2", [-1, 1, 11, -11]);
    design.addPosition("e2", [-1, 1, 11, -11]);
    design.addPosition("f2", [-1, 1, 11, -11]);
    design.addPosition("g2", [-1, 1, 11, -11]);
    design.addPosition("h2", [-1, 1, 11, -11]);
    design.addPosition("i2", [-1, 1, 11, -11]);
    design.addPosition("j2", [-1, 1, 11, -11]);
    design.addPosition("k2", [-1, 0, 11, -11]);
    design.addPosition("a1", [0, 1, 0, -11]);
    design.addPosition("b1", [-1, 1, 0, -11]);
    design.addPosition("c1", [-1, 1, 0, -11]);
    design.addPosition("d1", [-1, 1, 0, -11]);
    design.addPosition("e1", [-1, 1, 0, -11]);
    design.addPosition("f1", [-1, 1, 0, -11]);
    design.addPosition("g1", [-1, 1, 0, -11]);
    design.addPosition("h1", [-1, 1, 0, -11]);
    design.addPosition("i1", [-1, 1, 0, -11]);
    design.addPosition("j1", [-1, 1, 0, -11]);
    design.addPosition("k1", [-1, 0, 0, -11]);


    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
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

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	15);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symple-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [3, 2, 1, 0], 0);
    design.addDrop(0, 1, [3, 2, 1, 0], 1);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/11x11/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a11", 27, 9, 36, 36);
    view.defPosition("b11", 63, 9, 36, 36);
    view.defPosition("c11", 99, 9, 36, 36);
    view.defPosition("d11", 135, 9, 36, 36);
    view.defPosition("e11", 171, 9, 36, 36);
    view.defPosition("f11", 207, 9, 36, 36);
    view.defPosition("g11", 243, 9, 36, 36);
    view.defPosition("h11", 279, 9, 36, 36);
    view.defPosition("i11", 315, 9, 36, 36);
    view.defPosition("j11", 351, 9, 36, 36);
    view.defPosition("k11", 387, 9, 36, 36);
    view.defPosition("a10", 27, 45, 36, 36);
    view.defPosition("b10", 63, 45, 36, 36);
    view.defPosition("c10", 99, 45, 36, 36);
    view.defPosition("d10", 135, 45, 36, 36);
    view.defPosition("e10", 171, 45, 36, 36);
    view.defPosition("f10", 207, 45, 36, 36);
    view.defPosition("g10", 243, 45, 36, 36);
    view.defPosition("h10", 279, 45, 36, 36);
    view.defPosition("i10", 315, 45, 36, 36);
    view.defPosition("j10", 351, 45, 36, 36);
    view.defPosition("k10", 387, 45, 36, 36);
    view.defPosition("a9", 27, 81, 36, 36);
    view.defPosition("b9", 63, 81, 36, 36);
    view.defPosition("c9", 99, 81, 36, 36);
    view.defPosition("d9", 135, 81, 36, 36);
    view.defPosition("e9", 171, 81, 36, 36);
    view.defPosition("f9", 207, 81, 36, 36);
    view.defPosition("g9", 243, 81, 36, 36);
    view.defPosition("h9", 279, 81, 36, 36);
    view.defPosition("i9", 315, 81, 36, 36);
    view.defPosition("j9", 351, 81, 36, 36);
    view.defPosition("k9", 387, 81, 36, 36);
    view.defPosition("a8", 27, 117, 36, 36);
    view.defPosition("b8", 63, 117, 36, 36);
    view.defPosition("c8", 99, 117, 36, 36);
    view.defPosition("d8", 135, 117, 36, 36);
    view.defPosition("e8", 171, 117, 36, 36);
    view.defPosition("f8", 207, 117, 36, 36);
    view.defPosition("g8", 243, 117, 36, 36);
    view.defPosition("h8", 279, 117, 36, 36);
    view.defPosition("i8", 315, 117, 36, 36);
    view.defPosition("j8", 351, 117, 36, 36);
    view.defPosition("k8", 387, 117, 36, 36);
    view.defPosition("a7", 27, 153, 36, 36);
    view.defPosition("b7", 63, 153, 36, 36);
    view.defPosition("c7", 99, 153, 36, 36);
    view.defPosition("d7", 135, 153, 36, 36);
    view.defPosition("e7", 171, 153, 36, 36);
    view.defPosition("f7", 207, 153, 36, 36);
    view.defPosition("g7", 243, 153, 36, 36);
    view.defPosition("h7", 279, 153, 36, 36);
    view.defPosition("i7", 315, 153, 36, 36);
    view.defPosition("j7", 351, 153, 36, 36);
    view.defPosition("k7", 387, 153, 36, 36);
    view.defPosition("a6", 27, 189, 36, 36);
    view.defPosition("b6", 63, 189, 36, 36);
    view.defPosition("c6", 99, 189, 36, 36);
    view.defPosition("d6", 135, 189, 36, 36);
    view.defPosition("e6", 171, 189, 36, 36);
    view.defPosition("f6", 207, 189, 36, 36);
    view.defPosition("g6", 243, 189, 36, 36);
    view.defPosition("h6", 279, 189, 36, 36);
    view.defPosition("i6", 315, 189, 36, 36);
    view.defPosition("j6", 351, 189, 36, 36);
    view.defPosition("k6", 387, 189, 36, 36);
    view.defPosition("a5", 27, 225, 36, 36);
    view.defPosition("b5", 63, 225, 36, 36);
    view.defPosition("c5", 99, 225, 36, 36);
    view.defPosition("d5", 135, 225, 36, 36);
    view.defPosition("e5", 171, 225, 36, 36);
    view.defPosition("f5", 207, 225, 36, 36);
    view.defPosition("g5", 243, 225, 36, 36);
    view.defPosition("h5", 279, 225, 36, 36);
    view.defPosition("i5", 315, 225, 36, 36);
    view.defPosition("j5", 351, 225, 36, 36);
    view.defPosition("k5", 387, 225, 36, 36);
    view.defPosition("a4", 27, 261, 36, 36);
    view.defPosition("b4", 63, 261, 36, 36);
    view.defPosition("c4", 99, 261, 36, 36);
    view.defPosition("d4", 135, 261, 36, 36);
    view.defPosition("e4", 171, 261, 36, 36);
    view.defPosition("f4", 207, 261, 36, 36);
    view.defPosition("g4", 243, 261, 36, 36);
    view.defPosition("h4", 279, 261, 36, 36);
    view.defPosition("i4", 315, 261, 36, 36);
    view.defPosition("j4", 351, 261, 36, 36);
    view.defPosition("k4", 387, 261, 36, 36);
    view.defPosition("a3", 27, 297, 36, 36);
    view.defPosition("b3", 63, 297, 36, 36);
    view.defPosition("c3", 99, 297, 36, 36);
    view.defPosition("d3", 135, 297, 36, 36);
    view.defPosition("e3", 171, 297, 36, 36);
    view.defPosition("f3", 207, 297, 36, 36);
    view.defPosition("g3", 243, 297, 36, 36);
    view.defPosition("h3", 279, 297, 36, 36);
    view.defPosition("i3", 315, 297, 36, 36);
    view.defPosition("j3", 351, 297, 36, 36);
    view.defPosition("k3", 387, 297, 36, 36);
    view.defPosition("a2", 27, 333, 36, 36);
    view.defPosition("b2", 63, 333, 36, 36);
    view.defPosition("c2", 99, 333, 36, 36);
    view.defPosition("d2", 135, 333, 36, 36);
    view.defPosition("e2", 171, 333, 36, 36);
    view.defPosition("f2", 207, 333, 36, 36);
    view.defPosition("g2", 243, 333, 36, 36);
    view.defPosition("h2", 279, 333, 36, 36);
    view.defPosition("i2", 315, 333, 36, 36);
    view.defPosition("j2", 351, 333, 36, 36);
    view.defPosition("k2", 387, 333, 36, 36);
    view.defPosition("a1", 27, 369, 36, 36);
    view.defPosition("b1", 63, 369, 36, 36);
    view.defPosition("c1", 99, 369, 36, 36);
    view.defPosition("d1", 135, 369, 36, 36);
    view.defPosition("e1", 171, 369, 36, 36);
    view.defPosition("f1", 207, 369, 36, 36);
    view.defPosition("g1", 243, 369, 36, 36);
    view.defPosition("h1", 279, 369, 36, 36);
    view.defPosition("i1", 315, 369, 36, 36);
    view.defPosition("j1", 351, 369, 36, 36);
    view.defPosition("k1", 387, 369, 36, 36);
}
