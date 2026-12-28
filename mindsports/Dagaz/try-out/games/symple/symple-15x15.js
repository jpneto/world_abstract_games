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


    design.addPosition("a15", [0, 1, 15, 0]);
    design.addPosition("b15", [-1, 1, 15, 0]);
    design.addPosition("c15", [-1, 1, 15, 0]);
    design.addPosition("d15", [-1, 1, 15, 0]);
    design.addPosition("e15", [-1, 1, 15, 0]);
    design.addPosition("f15", [-1, 1, 15, 0]);
    design.addPosition("g15", [-1, 1, 15, 0]);
    design.addPosition("h15", [-1, 1, 15, 0]);
    design.addPosition("i15", [-1, 1, 15, 0]);
    design.addPosition("j15", [-1, 1, 15, 0]);
    design.addPosition("k15", [-1, 1, 15, 0]);
    design.addPosition("l15", [-1, 1, 15, 0]);
    design.addPosition("m15", [-1, 1, 15, 0]);
    design.addPosition("n15", [-1, 1, 15, 0]);
    design.addPosition("o15", [-1, 0, 15, 0]);
    design.addPosition("a14", [0, 1, 15, -15]);
    design.addPosition("b14", [-1, 1, 15, -15]);
    design.addPosition("c14", [-1, 1, 15, -15]);
    design.addPosition("d14", [-1, 1, 15, -15]);
    design.addPosition("e14", [-1, 1, 15, -15]);
    design.addPosition("f14", [-1, 1, 15, -15]);
    design.addPosition("g14", [-1, 1, 15, -15]);
    design.addPosition("h14", [-1, 1, 15, -15]);
    design.addPosition("i14", [-1, 1, 15, -15]);
    design.addPosition("j14", [-1, 1, 15, -15]);
    design.addPosition("k14", [-1, 1, 15, -15]);
    design.addPosition("l14", [-1, 1, 15, -15]);
    design.addPosition("m14", [-1, 1, 15, -15]);
    design.addPosition("n14", [-1, 1, 15, -15]);
    design.addPosition("o14", [-1, 0, 15, -15]);
    design.addPosition("a13", [0, 1, 15, -15]);
    design.addPosition("b13", [-1, 1, 15, -15]);
    design.addPosition("c13", [-1, 1, 15, -15]);
    design.addPosition("d13", [-1, 1, 15, -15]);
    design.addPosition("e13", [-1, 1, 15, -15]);
    design.addPosition("f13", [-1, 1, 15, -15]);
    design.addPosition("g13", [-1, 1, 15, -15]);
    design.addPosition("h13", [-1, 1, 15, -15]);
    design.addPosition("i13", [-1, 1, 15, -15]);
    design.addPosition("j13", [-1, 1, 15, -15]);
    design.addPosition("k13", [-1, 1, 15, -15]);
    design.addPosition("l13", [-1, 1, 15, -15]);
    design.addPosition("m13", [-1, 1, 15, -15]);
    design.addPosition("n13", [-1, 1, 15, -15]);
    design.addPosition("o13", [-1, 0, 15, -15]);
    design.addPosition("a12", [0, 1, 15, -15]);
    design.addPosition("b12", [-1, 1, 15, -15]);
    design.addPosition("c12", [-1, 1, 15, -15]);
    design.addPosition("d12", [-1, 1, 15, -15]);
    design.addPosition("e12", [-1, 1, 15, -15]);
    design.addPosition("f12", [-1, 1, 15, -15]);
    design.addPosition("g12", [-1, 1, 15, -15]);
    design.addPosition("h12", [-1, 1, 15, -15]);
    design.addPosition("i12", [-1, 1, 15, -15]);
    design.addPosition("j12", [-1, 1, 15, -15]);
    design.addPosition("k12", [-1, 1, 15, -15]);
    design.addPosition("l12", [-1, 1, 15, -15]);
    design.addPosition("m12", [-1, 1, 15, -15]);
    design.addPosition("n12", [-1, 1, 15, -15]);
    design.addPosition("o12", [-1, 0, 15, -15]);
    design.addPosition("a11", [0, 1, 15, -15]);
    design.addPosition("b11", [-1, 1, 15, -15]);
    design.addPosition("c11", [-1, 1, 15, -15]);
    design.addPosition("d11", [-1, 1, 15, -15]);
    design.addPosition("e11", [-1, 1, 15, -15]);
    design.addPosition("f11", [-1, 1, 15, -15]);
    design.addPosition("g11", [-1, 1, 15, -15]);
    design.addPosition("h11", [-1, 1, 15, -15]);
    design.addPosition("i11", [-1, 1, 15, -15]);
    design.addPosition("j11", [-1, 1, 15, -15]);
    design.addPosition("k11", [-1, 1, 15, -15]);
    design.addPosition("l11", [-1, 1, 15, -15]);
    design.addPosition("m11", [-1, 1, 15, -15]);
    design.addPosition("n11", [-1, 1, 15, -15]);
    design.addPosition("o11", [-1, 0, 15, -15]);
    design.addPosition("a10", [0, 1, 15, -15]);
    design.addPosition("b10", [-1, 1, 15, -15]);
    design.addPosition("c10", [-1, 1, 15, -15]);
    design.addPosition("d10", [-1, 1, 15, -15]);
    design.addPosition("e10", [-1, 1, 15, -15]);
    design.addPosition("f10", [-1, 1, 15, -15]);
    design.addPosition("g10", [-1, 1, 15, -15]);
    design.addPosition("h10", [-1, 1, 15, -15]);
    design.addPosition("i10", [-1, 1, 15, -15]);
    design.addPosition("j10", [-1, 1, 15, -15]);
    design.addPosition("k10", [-1, 1, 15, -15]);
    design.addPosition("l10", [-1, 1, 15, -15]);
    design.addPosition("m10", [-1, 1, 15, -15]);
    design.addPosition("n10", [-1, 1, 15, -15]);
    design.addPosition("o10", [-1, 0, 15, -15]);
    design.addPosition("a9", [0, 1, 15, -15]);
    design.addPosition("b9", [-1, 1, 15, -15]);
    design.addPosition("c9", [-1, 1, 15, -15]);
    design.addPosition("d9", [-1, 1, 15, -15]);
    design.addPosition("e9", [-1, 1, 15, -15]);
    design.addPosition("f9", [-1, 1, 15, -15]);
    design.addPosition("g9", [-1, 1, 15, -15]);
    design.addPosition("h9", [-1, 1, 15, -15]);
    design.addPosition("i9", [-1, 1, 15, -15]);
    design.addPosition("j9", [-1, 1, 15, -15]);
    design.addPosition("k9", [-1, 1, 15, -15]);
    design.addPosition("l9", [-1, 1, 15, -15]);
    design.addPosition("m9", [-1, 1, 15, -15]);
    design.addPosition("n9", [-1, 1, 15, -15]);
    design.addPosition("o9", [-1, 0, 15, -15]);
    design.addPosition("a8", [0, 1, 15, -15]);
    design.addPosition("b8", [-1, 1, 15, -15]);
    design.addPosition("c8", [-1, 1, 15, -15]);
    design.addPosition("d8", [-1, 1, 15, -15]);
    design.addPosition("e8", [-1, 1, 15, -15]);
    design.addPosition("f8", [-1, 1, 15, -15]);
    design.addPosition("g8", [-1, 1, 15, -15]);
    design.addPosition("h8", [-1, 1, 15, -15]);
    design.addPosition("i8", [-1, 1, 15, -15]);
    design.addPosition("j8", [-1, 1, 15, -15]);
    design.addPosition("k8", [-1, 1, 15, -15]);
    design.addPosition("l8", [-1, 1, 15, -15]);
    design.addPosition("m8", [-1, 1, 15, -15]);
    design.addPosition("n8", [-1, 1, 15, -15]);
    design.addPosition("o8", [-1, 0, 15, -15]);
    design.addPosition("a7", [0, 1, 15, -15]);
    design.addPosition("b7", [-1, 1, 15, -15]);
    design.addPosition("c7", [-1, 1, 15, -15]);
    design.addPosition("d7", [-1, 1, 15, -15]);
    design.addPosition("e7", [-1, 1, 15, -15]);
    design.addPosition("f7", [-1, 1, 15, -15]);
    design.addPosition("g7", [-1, 1, 15, -15]);
    design.addPosition("h7", [-1, 1, 15, -15]);
    design.addPosition("i7", [-1, 1, 15, -15]);
    design.addPosition("j7", [-1, 1, 15, -15]);
    design.addPosition("k7", [-1, 1, 15, -15]);
    design.addPosition("l7", [-1, 1, 15, -15]);
    design.addPosition("m7", [-1, 1, 15, -15]);
    design.addPosition("n7", [-1, 1, 15, -15]);
    design.addPosition("o7", [-1, 0, 15, -15]);
    design.addPosition("a6", [0, 1, 15, -15]);
    design.addPosition("b6", [-1, 1, 15, -15]);
    design.addPosition("c6", [-1, 1, 15, -15]);
    design.addPosition("d6", [-1, 1, 15, -15]);
    design.addPosition("e6", [-1, 1, 15, -15]);
    design.addPosition("f6", [-1, 1, 15, -15]);
    design.addPosition("g6", [-1, 1, 15, -15]);
    design.addPosition("h6", [-1, 1, 15, -15]);
    design.addPosition("i6", [-1, 1, 15, -15]);
    design.addPosition("j6", [-1, 1, 15, -15]);
    design.addPosition("k6", [-1, 1, 15, -15]);
    design.addPosition("l6", [-1, 1, 15, -15]);
    design.addPosition("m6", [-1, 1, 15, -15]);
    design.addPosition("n6", [-1, 1, 15, -15]);
    design.addPosition("o6", [-1, 0, 15, -15]);
    design.addPosition("a5", [0, 1, 15, -15]);
    design.addPosition("b5", [-1, 1, 15, -15]);
    design.addPosition("c5", [-1, 1, 15, -15]);
    design.addPosition("d5", [-1, 1, 15, -15]);
    design.addPosition("e5", [-1, 1, 15, -15]);
    design.addPosition("f5", [-1, 1, 15, -15]);
    design.addPosition("g5", [-1, 1, 15, -15]);
    design.addPosition("h5", [-1, 1, 15, -15]);
    design.addPosition("i5", [-1, 1, 15, -15]);
    design.addPosition("j5", [-1, 1, 15, -15]);
    design.addPosition("k5", [-1, 1, 15, -15]);
    design.addPosition("l5", [-1, 1, 15, -15]);
    design.addPosition("m5", [-1, 1, 15, -15]);
    design.addPosition("n5", [-1, 1, 15, -15]);
    design.addPosition("o5", [-1, 0, 15, -15]);
    design.addPosition("a4", [0, 1, 15, -15]);
    design.addPosition("b4", [-1, 1, 15, -15]);
    design.addPosition("c4", [-1, 1, 15, -15]);
    design.addPosition("d4", [-1, 1, 15, -15]);
    design.addPosition("e4", [-1, 1, 15, -15]);
    design.addPosition("f4", [-1, 1, 15, -15]);
    design.addPosition("g4", [-1, 1, 15, -15]);
    design.addPosition("h4", [-1, 1, 15, -15]);
    design.addPosition("i4", [-1, 1, 15, -15]);
    design.addPosition("j4", [-1, 1, 15, -15]);
    design.addPosition("k4", [-1, 1, 15, -15]);
    design.addPosition("l4", [-1, 1, 15, -15]);
    design.addPosition("m4", [-1, 1, 15, -15]);
    design.addPosition("n4", [-1, 1, 15, -15]);
    design.addPosition("o4", [-1, 0, 15, -15]);
    design.addPosition("a3", [0, 1, 15, -15]);
    design.addPosition("b3", [-1, 1, 15, -15]);
    design.addPosition("c3", [-1, 1, 15, -15]);
    design.addPosition("d3", [-1, 1, 15, -15]);
    design.addPosition("e3", [-1, 1, 15, -15]);
    design.addPosition("f3", [-1, 1, 15, -15]);
    design.addPosition("g3", [-1, 1, 15, -15]);
    design.addPosition("h3", [-1, 1, 15, -15]);
    design.addPosition("i3", [-1, 1, 15, -15]);
    design.addPosition("j3", [-1, 1, 15, -15]);
    design.addPosition("k3", [-1, 1, 15, -15]);
    design.addPosition("l3", [-1, 1, 15, -15]);
    design.addPosition("m3", [-1, 1, 15, -15]);
    design.addPosition("n3", [-1, 1, 15, -15]);
    design.addPosition("o3", [-1, 0, 15, -15]);
    design.addPosition("a2", [0, 1, 15, -15]);
    design.addPosition("b2", [-1, 1, 15, -15]);
    design.addPosition("c2", [-1, 1, 15, -15]);
    design.addPosition("d2", [-1, 1, 15, -15]);
    design.addPosition("e2", [-1, 1, 15, -15]);
    design.addPosition("f2", [-1, 1, 15, -15]);
    design.addPosition("g2", [-1, 1, 15, -15]);
    design.addPosition("h2", [-1, 1, 15, -15]);
    design.addPosition("i2", [-1, 1, 15, -15]);
    design.addPosition("j2", [-1, 1, 15, -15]);
    design.addPosition("k2", [-1, 1, 15, -15]);
    design.addPosition("l2", [-1, 1, 15, -15]);
    design.addPosition("m2", [-1, 1, 15, -15]);
    design.addPosition("n2", [-1, 1, 15, -15]);
    design.addPosition("o2", [-1, 0, 15, -15]);
    design.addPosition("a1", [0, 1, 0, -15]);
    design.addPosition("b1", [-1, 1, 0, -15]);
    design.addPosition("c1", [-1, 1, 0, -15]);
    design.addPosition("d1", [-1, 1, 0, -15]);
    design.addPosition("e1", [-1, 1, 0, -15]);
    design.addPosition("f1", [-1, 1, 0, -15]);
    design.addPosition("g1", [-1, 1, 0, -15]);
    design.addPosition("h1", [-1, 1, 0, -15]);
    design.addPosition("i1", [-1, 1, 0, -15]);
    design.addPosition("j1", [-1, 1, 0, -15]);
    design.addPosition("k1", [-1, 1, 0, -15]);
    design.addPosition("l1", [-1, 1, 0, -15]);
    design.addPosition("m1", [-1, 1, 0, -15]);
    design.addPosition("n1", [-1, 1, 0, -15]);
    design.addPosition("o1", [-1, 0, 0, -15]);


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

Dagaz.View.loadImg( "LastMovedMarker", "images/15x15/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a15", 32, 10, 26, 26);
    view.defPosition("b15", 58, 10, 26, 26);
    view.defPosition("c15", 84, 10, 26, 26);
    view.defPosition("d15", 110, 10, 26, 26);
    view.defPosition("e15", 136, 10, 26, 26);
    view.defPosition("f15", 162, 10, 26, 26);
    view.defPosition("g15", 188, 10, 26, 26);
    view.defPosition("h15", 214, 10, 26, 26);
    view.defPosition("i15", 240, 10, 26, 26);
    view.defPosition("j15", 266, 10, 26, 26);
    view.defPosition("k15", 292, 10, 26, 26);
    view.defPosition("l15", 318, 10, 26, 26);
    view.defPosition("m15", 344, 10, 26, 26);
    view.defPosition("n15", 370, 10, 26, 26);
    view.defPosition("o15", 396, 10, 26, 26);
    view.defPosition("a14", 32, 36, 26, 26);
    view.defPosition("b14", 58, 36, 26, 26);
    view.defPosition("c14", 84, 36, 26, 26);
    view.defPosition("d14", 110, 36, 26, 26);
    view.defPosition("e14", 136, 36, 26, 26);
    view.defPosition("f14", 162, 36, 26, 26);
    view.defPosition("g14", 188, 36, 26, 26);
    view.defPosition("h14", 214, 36, 26, 26);
    view.defPosition("i14", 240, 36, 26, 26);
    view.defPosition("j14", 266, 36, 26, 26);
    view.defPosition("k14", 292, 36, 26, 26);
    view.defPosition("l14", 318, 36, 26, 26);
    view.defPosition("m14", 344, 36, 26, 26);
    view.defPosition("n14", 370, 36, 26, 26);
    view.defPosition("o14", 396, 36, 26, 26);
    view.defPosition("a13", 32, 62, 26, 26);
    view.defPosition("b13", 58, 62, 26, 26);
    view.defPosition("c13", 84, 62, 26, 26);
    view.defPosition("d13", 110, 62, 26, 26);
    view.defPosition("e13", 136, 62, 26, 26);
    view.defPosition("f13", 162, 62, 26, 26);
    view.defPosition("g13", 188, 62, 26, 26);
    view.defPosition("h13", 214, 62, 26, 26);
    view.defPosition("i13", 240, 62, 26, 26);
    view.defPosition("j13", 266, 62, 26, 26);
    view.defPosition("k13", 292, 62, 26, 26);
    view.defPosition("l13", 318, 62, 26, 26);
    view.defPosition("m13", 344, 62, 26, 26);
    view.defPosition("n13", 370, 62, 26, 26);
    view.defPosition("o13", 396, 62, 26, 26);
    view.defPosition("a12", 32, 88, 26, 26);
    view.defPosition("b12", 58, 88, 26, 26);
    view.defPosition("c12", 84, 88, 26, 26);
    view.defPosition("d12", 110, 88, 26, 26);
    view.defPosition("e12", 136, 88, 26, 26);
    view.defPosition("f12", 162, 88, 26, 26);
    view.defPosition("g12", 188, 88, 26, 26);
    view.defPosition("h12", 214, 88, 26, 26);
    view.defPosition("i12", 240, 88, 26, 26);
    view.defPosition("j12", 266, 88, 26, 26);
    view.defPosition("k12", 292, 88, 26, 26);
    view.defPosition("l12", 318, 88, 26, 26);
    view.defPosition("m12", 344, 88, 26, 26);
    view.defPosition("n12", 370, 88, 26, 26);
    view.defPosition("o12", 396, 88, 26, 26);
    view.defPosition("a11", 32, 114, 26, 26);
    view.defPosition("b11", 58, 114, 26, 26);
    view.defPosition("c11", 84, 114, 26, 26);
    view.defPosition("d11", 110, 114, 26, 26);
    view.defPosition("e11", 136, 114, 26, 26);
    view.defPosition("f11", 162, 114, 26, 26);
    view.defPosition("g11", 188, 114, 26, 26);
    view.defPosition("h11", 214, 114, 26, 26);
    view.defPosition("i11", 240, 114, 26, 26);
    view.defPosition("j11", 266, 114, 26, 26);
    view.defPosition("k11", 292, 114, 26, 26);
    view.defPosition("l11", 318, 114, 26, 26);
    view.defPosition("m11", 344, 114, 26, 26);
    view.defPosition("n11", 370, 114, 26, 26);
    view.defPosition("o11", 396, 114, 26, 26);
    view.defPosition("a10", 32, 140, 26, 26);
    view.defPosition("b10", 58, 140, 26, 26);
    view.defPosition("c10", 84, 140, 26, 26);
    view.defPosition("d10", 110, 140, 26, 26);
    view.defPosition("e10", 136, 140, 26, 26);
    view.defPosition("f10", 162, 140, 26, 26);
    view.defPosition("g10", 188, 140, 26, 26);
    view.defPosition("h10", 214, 140, 26, 26);
    view.defPosition("i10", 240, 140, 26, 26);
    view.defPosition("j10", 266, 140, 26, 26);
    view.defPosition("k10", 292, 140, 26, 26);
    view.defPosition("l10", 318, 140, 26, 26);
    view.defPosition("m10", 344, 140, 26, 26);
    view.defPosition("n10", 370, 140, 26, 26);
    view.defPosition("o10", 396, 140, 26, 26);
    view.defPosition("a9", 32, 166, 26, 26);
    view.defPosition("b9", 58, 166, 26, 26);
    view.defPosition("c9", 84, 166, 26, 26);
    view.defPosition("d9", 110, 166, 26, 26);
    view.defPosition("e9", 136, 166, 26, 26);
    view.defPosition("f9", 162, 166, 26, 26);
    view.defPosition("g9", 188, 166, 26, 26);
    view.defPosition("h9", 214, 166, 26, 26);
    view.defPosition("i9", 240, 166, 26, 26);
    view.defPosition("j9", 266, 166, 26, 26);
    view.defPosition("k9", 292, 166, 26, 26);
    view.defPosition("l9", 318, 166, 26, 26);
    view.defPosition("m9", 344, 166, 26, 26);
    view.defPosition("n9", 370, 166, 26, 26);
    view.defPosition("o9", 396, 166, 26, 26);
    view.defPosition("a8", 32, 192, 26, 26);
    view.defPosition("b8", 58, 192, 26, 26);
    view.defPosition("c8", 84, 192, 26, 26);
    view.defPosition("d8", 110, 192, 26, 26);
    view.defPosition("e8", 136, 192, 26, 26);
    view.defPosition("f8", 162, 192, 26, 26);
    view.defPosition("g8", 188, 192, 26, 26);
    view.defPosition("h8", 214, 192, 26, 26);
    view.defPosition("i8", 240, 192, 26, 26);
    view.defPosition("j8", 266, 192, 26, 26);
    view.defPosition("k8", 292, 192, 26, 26);
    view.defPosition("l8", 318, 192, 26, 26);
    view.defPosition("m8", 344, 192, 26, 26);
    view.defPosition("n8", 370, 192, 26, 26);
    view.defPosition("o8", 396, 192, 26, 26);
    view.defPosition("a7", 32, 218, 26, 26);
    view.defPosition("b7", 58, 218, 26, 26);
    view.defPosition("c7", 84, 218, 26, 26);
    view.defPosition("d7", 110, 218, 26, 26);
    view.defPosition("e7", 136, 218, 26, 26);
    view.defPosition("f7", 162, 218, 26, 26);
    view.defPosition("g7", 188, 218, 26, 26);
    view.defPosition("h7", 214, 218, 26, 26);
    view.defPosition("i7", 240, 218, 26, 26);
    view.defPosition("j7", 266, 218, 26, 26);
    view.defPosition("k7", 292, 218, 26, 26);
    view.defPosition("l7", 318, 218, 26, 26);
    view.defPosition("m7", 344, 218, 26, 26);
    view.defPosition("n7", 370, 218, 26, 26);
    view.defPosition("o7", 396, 218, 26, 26);
    view.defPosition("a6", 32, 244, 26, 26);
    view.defPosition("b6", 58, 244, 26, 26);
    view.defPosition("c6", 84, 244, 26, 26);
    view.defPosition("d6", 110, 244, 26, 26);
    view.defPosition("e6", 136, 244, 26, 26);
    view.defPosition("f6", 162, 244, 26, 26);
    view.defPosition("g6", 188, 244, 26, 26);
    view.defPosition("h6", 214, 244, 26, 26);
    view.defPosition("i6", 240, 244, 26, 26);
    view.defPosition("j6", 266, 244, 26, 26);
    view.defPosition("k6", 292, 244, 26, 26);
    view.defPosition("l6", 318, 244, 26, 26);
    view.defPosition("m6", 344, 244, 26, 26);
    view.defPosition("n6", 370, 244, 26, 26);
    view.defPosition("o6", 396, 244, 26, 26);
    view.defPosition("a5", 32, 270, 26, 26);
    view.defPosition("b5", 58, 270, 26, 26);
    view.defPosition("c5", 84, 270, 26, 26);
    view.defPosition("d5", 110, 270, 26, 26);
    view.defPosition("e5", 136, 270, 26, 26);
    view.defPosition("f5", 162, 270, 26, 26);
    view.defPosition("g5", 188, 270, 26, 26);
    view.defPosition("h5", 214, 270, 26, 26);
    view.defPosition("i5", 240, 270, 26, 26);
    view.defPosition("j5", 266, 270, 26, 26);
    view.defPosition("k5", 292, 270, 26, 26);
    view.defPosition("l5", 318, 270, 26, 26);
    view.defPosition("m5", 344, 270, 26, 26);
    view.defPosition("n5", 370, 270, 26, 26);
    view.defPosition("o5", 396, 270, 26, 26);
    view.defPosition("a4", 32, 296, 26, 26);
    view.defPosition("b4", 58, 296, 26, 26);
    view.defPosition("c4", 84, 296, 26, 26);
    view.defPosition("d4", 110, 296, 26, 26);
    view.defPosition("e4", 136, 296, 26, 26);
    view.defPosition("f4", 162, 296, 26, 26);
    view.defPosition("g4", 188, 296, 26, 26);
    view.defPosition("h4", 214, 296, 26, 26);
    view.defPosition("i4", 240, 296, 26, 26);
    view.defPosition("j4", 266, 296, 26, 26);
    view.defPosition("k4", 292, 296, 26, 26);
    view.defPosition("l4", 318, 296, 26, 26);
    view.defPosition("m4", 344, 296, 26, 26);
    view.defPosition("n4", 370, 296, 26, 26);
    view.defPosition("o4", 396, 296, 26, 26);
    view.defPosition("a3", 32, 322, 26, 26);
    view.defPosition("b3", 58, 322, 26, 26);
    view.defPosition("c3", 84, 322, 26, 26);
    view.defPosition("d3", 110, 322, 26, 26);
    view.defPosition("e3", 136, 322, 26, 26);
    view.defPosition("f3", 162, 322, 26, 26);
    view.defPosition("g3", 188, 322, 26, 26);
    view.defPosition("h3", 214, 322, 26, 26);
    view.defPosition("i3", 240, 322, 26, 26);
    view.defPosition("j3", 266, 322, 26, 26);
    view.defPosition("k3", 292, 322, 26, 26);
    view.defPosition("l3", 318, 322, 26, 26);
    view.defPosition("m3", 344, 322, 26, 26);
    view.defPosition("n3", 370, 322, 26, 26);
    view.defPosition("o3", 396, 322, 26, 26);
    view.defPosition("a2", 32, 348, 26, 26);
    view.defPosition("b2", 58, 348, 26, 26);
    view.defPosition("c2", 84, 348, 26, 26);
    view.defPosition("d2", 110, 348, 26, 26);
    view.defPosition("e2", 136, 348, 26, 26);
    view.defPosition("f2", 162, 348, 26, 26);
    view.defPosition("g2", 188, 348, 26, 26);
    view.defPosition("h2", 214, 348, 26, 26);
    view.defPosition("i2", 240, 348, 26, 26);
    view.defPosition("j2", 266, 348, 26, 26);
    view.defPosition("k2", 292, 348, 26, 26);
    view.defPosition("l2", 318, 348, 26, 26);
    view.defPosition("m2", 344, 348, 26, 26);
    view.defPosition("n2", 370, 348, 26, 26);
    view.defPosition("o2", 396, 348, 26, 26);
    view.defPosition("a1", 32, 374, 26, 26);
    view.defPosition("b1", 58, 374, 26, 26);
    view.defPosition("c1", 84, 374, 26, 26);
    view.defPosition("d1", 110, 374, 26, 26);
    view.defPosition("e1", 136, 374, 26, 26);
    view.defPosition("f1", 162, 374, 26, 26);
    view.defPosition("g1", 188, 374, 26, 26);
    view.defPosition("h1", 214, 374, 26, 26);
    view.defPosition("i1", 240, 374, 26, 26);
    view.defPosition("j1", 266, 374, 26, 26);
    view.defPosition("k1", 292, 374, 26, 26);
    view.defPosition("l1", 318, 374, 26, 26);
    view.defPosition("m1", 344, 374, 26, 26);
    view.defPosition("n1", 370, 374, 26, 26);
    view.defPosition("o1", 396, 374, 26, 26);
}
