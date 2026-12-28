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
    design.checkVersion("show-drops", "4");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("polar-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("White", [1, 0, 3, 2]);
    design.addPlayer("Black", [0, 1, 2, 3]);
    design.addTurn(1, [0]);		//	normal
    design.addTurn(1, [2]);		//	setup
    design.addTurn(2, [1]);		//	swap
    design.repeatMark();
    design.addTurn(1, [0]);		//	normal
    design.addTurn(2, [0]);		//	normal


    design.addPosition("a13", [0, 1, 13, 0]);
    design.addPosition("b13", [-1, 1, 13, 0]);
    design.addPosition("c13", [-1, 1, 13, 0]);
    design.addPosition("d13", [-1, 1, 13, 0]);
    design.addPosition("e13", [-1, 1, 13, 0]);
    design.addPosition("f13", [-1, 1, 13, 0]);
    design.addPosition("g13", [-1, 1, 13, 0]);
    design.addPosition("h13", [-1, 1, 13, 0]);
    design.addPosition("i13", [-1, 1, 13, 0]);
    design.addPosition("j13", [-1, 1, 13, 0]);
    design.addPosition("k13", [-1, 1, 13, 0]);
    design.addPosition("l13", [-1, 1, 13, 0]);
    design.addPosition("m13", [-1, 0, 13, 0]);
    design.addPosition("a12", [0, 1, 13, -13]);
    design.addPosition("b12", [-1, 1, 13, -13]);
    design.addPosition("c12", [-1, 1, 13, -13]);
    design.addPosition("d12", [-1, 1, 13, -13]);
    design.addPosition("e12", [-1, 1, 13, -13]);
    design.addPosition("f12", [-1, 1, 13, -13]);
    design.addPosition("g12", [-1, 1, 13, -13]);
    design.addPosition("h12", [-1, 1, 13, -13]);
    design.addPosition("i12", [-1, 1, 13, -13]);
    design.addPosition("j12", [-1, 1, 13, -13]);
    design.addPosition("k12", [-1, 1, 13, -13]);
    design.addPosition("l12", [-1, 1, 13, -13]);
    design.addPosition("m12", [-1, 0, 13, -13]);
    design.addPosition("a11", [0, 1, 13, -13]);
    design.addPosition("b11", [-1, 1, 13, -13]);
    design.addPosition("c11", [-1, 1, 13, -13]);
    design.addPosition("d11", [-1, 1, 13, -13]);
    design.addPosition("e11", [-1, 1, 13, -13]);
    design.addPosition("f11", [-1, 1, 13, -13]);
    design.addPosition("g11", [-1, 1, 13, -13]);
    design.addPosition("h11", [-1, 1, 13, -13]);
    design.addPosition("i11", [-1, 1, 13, -13]);
    design.addPosition("j11", [-1, 1, 13, -13]);
    design.addPosition("k11", [-1, 1, 13, -13]);
    design.addPosition("l11", [-1, 1, 13, -13]);
    design.addPosition("m11", [-1, 0, 13, -13]);
    design.addPosition("a10", [0, 1, 13, -13]);
    design.addPosition("b10", [-1, 1, 13, -13]);
    design.addPosition("c10", [-1, 1, 13, -13]);
    design.addPosition("d10", [-1, 1, 13, -13]);
    design.addPosition("e10", [-1, 1, 13, -13]);
    design.addPosition("f10", [-1, 1, 13, -13]);
    design.addPosition("g10", [-1, 1, 13, -13]);
    design.addPosition("h10", [-1, 1, 13, -13]);
    design.addPosition("i10", [-1, 1, 13, -13]);
    design.addPosition("j10", [-1, 1, 13, -13]);
    design.addPosition("k10", [-1, 1, 13, -13]);
    design.addPosition("l10", [-1, 1, 13, -13]);
    design.addPosition("m10", [-1, 0, 13, -13]);
    design.addPosition("a9", [0, 1, 13, -13]);
    design.addPosition("b9", [-1, 1, 13, -13]);
    design.addPosition("c9", [-1, 1, 13, -13]);
    design.addPosition("d9", [-1, 1, 13, -13]);
    design.addPosition("e9", [-1, 1, 13, -13]);
    design.addPosition("f9", [-1, 1, 13, -13]);
    design.addPosition("g9", [-1, 1, 13, -13]);
    design.addPosition("h9", [-1, 1, 13, -13]);
    design.addPosition("i9", [-1, 1, 13, -13]);
    design.addPosition("j9", [-1, 1, 13, -13]);
    design.addPosition("k9", [-1, 1, 13, -13]);
    design.addPosition("l9", [-1, 1, 13, -13]);
    design.addPosition("m9", [-1, 0, 13, -13]);
    design.addPosition("a8", [0, 1, 13, -13]);
    design.addPosition("b8", [-1, 1, 13, -13]);
    design.addPosition("c8", [-1, 1, 13, -13]);
    design.addPosition("d8", [-1, 1, 13, -13]);
    design.addPosition("e8", [-1, 1, 13, -13]);
    design.addPosition("f8", [-1, 1, 13, -13]);
    design.addPosition("g8", [-1, 1, 13, -13]);
    design.addPosition("h8", [-1, 1, 13, -13]);
    design.addPosition("i8", [-1, 1, 13, -13]);
    design.addPosition("j8", [-1, 1, 13, -13]);
    design.addPosition("k8", [-1, 1, 13, -13]);
    design.addPosition("l8", [-1, 1, 13, -13]);
    design.addPosition("m8", [-1, 0, 13, -13]);
    design.addPosition("a7", [0, 1, 13, -13]);
    design.addPosition("b7", [-1, 1, 13, -13]);
    design.addPosition("c7", [-1, 1, 13, -13]);
    design.addPosition("d7", [-1, 1, 13, -13]);
    design.addPosition("e7", [-1, 1, 13, -13]);
    design.addPosition("f7", [-1, 1, 13, -13]);
    design.addPosition("g7", [-1, 1, 13, -13]);
    design.addPosition("h7", [-1, 1, 13, -13]);
    design.addPosition("i7", [-1, 1, 13, -13]);
    design.addPosition("j7", [-1, 1, 13, -13]);
    design.addPosition("k7", [-1, 1, 13, -13]);
    design.addPosition("l7", [-1, 1, 13, -13]);
    design.addPosition("m7", [-1, 0, 13, -13]);
    design.addPosition("a6", [0, 1, 13, -13]);
    design.addPosition("b6", [-1, 1, 13, -13]);
    design.addPosition("c6", [-1, 1, 13, -13]);
    design.addPosition("d6", [-1, 1, 13, -13]);
    design.addPosition("e6", [-1, 1, 13, -13]);
    design.addPosition("f6", [-1, 1, 13, -13]);
    design.addPosition("g6", [-1, 1, 13, -13]);
    design.addPosition("h6", [-1, 1, 13, -13]);
    design.addPosition("i6", [-1, 1, 13, -13]);
    design.addPosition("j6", [-1, 1, 13, -13]);
    design.addPosition("k6", [-1, 1, 13, -13]);
    design.addPosition("l6", [-1, 1, 13, -13]);
    design.addPosition("m6", [-1, 0, 13, -13]);
    design.addPosition("a5", [0, 1, 13, -13]);
    design.addPosition("b5", [-1, 1, 13, -13]);
    design.addPosition("c5", [-1, 1, 13, -13]);
    design.addPosition("d5", [-1, 1, 13, -13]);
    design.addPosition("e5", [-1, 1, 13, -13]);
    design.addPosition("f5", [-1, 1, 13, -13]);
    design.addPosition("g5", [-1, 1, 13, -13]);
    design.addPosition("h5", [-1, 1, 13, -13]);
    design.addPosition("i5", [-1, 1, 13, -13]);
    design.addPosition("j5", [-1, 1, 13, -13]);
    design.addPosition("k5", [-1, 1, 13, -13]);
    design.addPosition("l5", [-1, 1, 13, -13]);
    design.addPosition("m5", [-1, 0, 13, -13]);
    design.addPosition("a4", [0, 1, 13, -13]);
    design.addPosition("b4", [-1, 1, 13, -13]);
    design.addPosition("c4", [-1, 1, 13, -13]);
    design.addPosition("d4", [-1, 1, 13, -13]);
    design.addPosition("e4", [-1, 1, 13, -13]);
    design.addPosition("f4", [-1, 1, 13, -13]);
    design.addPosition("g4", [-1, 1, 13, -13]);
    design.addPosition("h4", [-1, 1, 13, -13]);
    design.addPosition("i4", [-1, 1, 13, -13]);
    design.addPosition("j4", [-1, 1, 13, -13]);
    design.addPosition("k4", [-1, 1, 13, -13]);
    design.addPosition("l4", [-1, 1, 13, -13]);
    design.addPosition("m4", [-1, 0, 13, -13]);
    design.addPosition("a3", [0, 1, 13, -13]);
    design.addPosition("b3", [-1, 1, 13, -13]);
    design.addPosition("c3", [-1, 1, 13, -13]);
    design.addPosition("d3", [-1, 1, 13, -13]);
    design.addPosition("e3", [-1, 1, 13, -13]);
    design.addPosition("f3", [-1, 1, 13, -13]);
    design.addPosition("g3", [-1, 1, 13, -13]);
    design.addPosition("h3", [-1, 1, 13, -13]);
    design.addPosition("i3", [-1, 1, 13, -13]);
    design.addPosition("j3", [-1, 1, 13, -13]);
    design.addPosition("k3", [-1, 1, 13, -13]);
    design.addPosition("l3", [-1, 1, 13, -13]);
    design.addPosition("m3", [-1, 0, 13, -13]);
    design.addPosition("a2", [0, 1, 13, -13]);
    design.addPosition("b2", [-1, 1, 13, -13]);
    design.addPosition("c2", [-1, 1, 13, -13]);
    design.addPosition("d2", [-1, 1, 13, -13]);
    design.addPosition("e2", [-1, 1, 13, -13]);
    design.addPosition("f2", [-1, 1, 13, -13]);
    design.addPosition("g2", [-1, 1, 13, -13]);
    design.addPosition("h2", [-1, 1, 13, -13]);
    design.addPosition("i2", [-1, 1, 13, -13]);
    design.addPosition("j2", [-1, 1, 13, -13]);
    design.addPosition("k2", [-1, 1, 13, -13]);
    design.addPosition("l2", [-1, 1, 13, -13]);
    design.addPosition("m2", [-1, 0, 13, -13]);
    design.addPosition("a1", [0, 1, 0, -13]);
    design.addPosition("b1", [-1, 1, 0, -13]);
    design.addPosition("c1", [-1, 1, 0, -13]);
    design.addPosition("d1", [-1, 1, 0, -13]);
    design.addPosition("e1", [-1, 1, 0, -13]);
    design.addPosition("f1", [-1, 1, 0, -13]);
    design.addPosition("g1", [-1, 1, 0, -13]);
    design.addPosition("h1", [-1, 1, 0, -13]);
    design.addPosition("i1", [-1, 1, 0, -13]);
    design.addPosition("j1", [-1, 1, 0, -13]);
    design.addPosition("k1", [-1, 1, 0, -13]);
    design.addPosition("l1", [-1, 1, 0, -13]);
    design.addPosition("m1", [-1, 0, 0, -13]);


    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.IF,	21);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.IF,	15);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	3);	// $4
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);

    design.addPiece("Stone2", 1);
    design.addDrop(1, 2, [3, 2, 1, 0], 2);

//    design.reserve("White", "Stone", 200);
    design.reserve("White", "Stone2", 1);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone2", "Black Stone2");
    view.defPiece("WhiteStone2", "White Stone2");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a13", 30, 12, 30, 30);
    view.defPosition("b13", 60, 12, 30, 30);
    view.defPosition("c13", 90, 12, 30, 30);
    view.defPosition("d13", 120, 12, 30, 30);
    view.defPosition("e13", 150, 12, 30, 30);
    view.defPosition("f13", 180, 12, 30, 30);
    view.defPosition("g13", 210, 12, 30, 30);
    view.defPosition("h13", 240, 12, 30, 30);
    view.defPosition("i13", 270, 12, 30, 30);
    view.defPosition("j13", 300, 12, 30, 30);
    view.defPosition("k13", 330, 12, 30, 30);
    view.defPosition("l13", 360, 12, 30, 30);
    view.defPosition("m13", 390, 12, 30, 30);
    view.defPosition("a12", 30, 42, 30, 30);
    view.defPosition("b12", 60, 42, 30, 30);
    view.defPosition("c12", 90, 42, 30, 30);
    view.defPosition("d12", 120, 42, 30, 30);
    view.defPosition("e12", 150, 42, 30, 30);
    view.defPosition("f12", 180, 42, 30, 30);
    view.defPosition("g12", 210, 42, 30, 30);
    view.defPosition("h12", 240, 42, 30, 30);
    view.defPosition("i12", 270, 42, 30, 30);
    view.defPosition("j12", 300, 42, 30, 30);
    view.defPosition("k12", 330, 42, 30, 30);
    view.defPosition("l12", 360, 42, 30, 30);
    view.defPosition("m12", 390, 42, 30, 30);
    view.defPosition("a11", 30, 72, 30, 30);
    view.defPosition("b11", 60, 72, 30, 30);
    view.defPosition("c11", 90, 72, 30, 30);
    view.defPosition("d11", 120, 72, 30, 30);
    view.defPosition("e11", 150, 72, 30, 30);
    view.defPosition("f11", 180, 72, 30, 30);
    view.defPosition("g11", 210, 72, 30, 30);
    view.defPosition("h11", 240, 72, 30, 30);
    view.defPosition("i11", 270, 72, 30, 30);
    view.defPosition("j11", 300, 72, 30, 30);
    view.defPosition("k11", 330, 72, 30, 30);
    view.defPosition("l11", 360, 72, 30, 30);
    view.defPosition("m11", 390, 72, 30, 30);
    view.defPosition("a10", 30, 102, 30, 30);
    view.defPosition("b10", 60, 102, 30, 30);
    view.defPosition("c10", 90, 102, 30, 30);
    view.defPosition("d10", 120, 102, 30, 30);
    view.defPosition("e10", 150, 102, 30, 30);
    view.defPosition("f10", 180, 102, 30, 30);
    view.defPosition("g10", 210, 102, 30, 30);
    view.defPosition("h10", 240, 102, 30, 30);
    view.defPosition("i10", 270, 102, 30, 30);
    view.defPosition("j10", 300, 102, 30, 30);
    view.defPosition("k10", 330, 102, 30, 30);
    view.defPosition("l10", 360, 102, 30, 30);
    view.defPosition("m10", 390, 102, 30, 30);
    view.defPosition("a9", 30, 132, 30, 30);
    view.defPosition("b9", 60, 132, 30, 30);
    view.defPosition("c9", 90, 132, 30, 30);
    view.defPosition("d9", 120, 132, 30, 30);
    view.defPosition("e9", 150, 132, 30, 30);
    view.defPosition("f9", 180, 132, 30, 30);
    view.defPosition("g9", 210, 132, 30, 30);
    view.defPosition("h9", 240, 132, 30, 30);
    view.defPosition("i9", 270, 132, 30, 30);
    view.defPosition("j9", 300, 132, 30, 30);
    view.defPosition("k9", 330, 132, 30, 30);
    view.defPosition("l9", 360, 132, 30, 30);
    view.defPosition("m9", 390, 132, 30, 30);
    view.defPosition("a8", 30, 162, 30, 30);
    view.defPosition("b8", 60, 162, 30, 30);
    view.defPosition("c8", 90, 162, 30, 30);
    view.defPosition("d8", 120, 162, 30, 30);
    view.defPosition("e8", 150, 162, 30, 30);
    view.defPosition("f8", 180, 162, 30, 30);
    view.defPosition("g8", 210, 162, 30, 30);
    view.defPosition("h8", 240, 162, 30, 30);
    view.defPosition("i8", 270, 162, 30, 30);
    view.defPosition("j8", 300, 162, 30, 30);
    view.defPosition("k8", 330, 162, 30, 30);
    view.defPosition("l8", 360, 162, 30, 30);
    view.defPosition("m8", 390, 162, 30, 30);
    view.defPosition("a7", 30, 192, 30, 30);
    view.defPosition("b7", 60, 192, 30, 30);
    view.defPosition("c7", 90, 192, 30, 30);
    view.defPosition("d7", 120, 192, 30, 30);
    view.defPosition("e7", 150, 192, 30, 30);
    view.defPosition("f7", 180, 192, 30, 30);
    view.defPosition("g7", 210, 192, 30, 30);
    view.defPosition("h7", 240, 192, 30, 30);
    view.defPosition("i7", 270, 192, 30, 30);
    view.defPosition("j7", 300, 192, 30, 30);
    view.defPosition("k7", 330, 192, 30, 30);
    view.defPosition("l7", 360, 192, 30, 30);
    view.defPosition("m7", 390, 192, 30, 30);
    view.defPosition("a6", 30, 222, 30, 30);
    view.defPosition("b6", 60, 222, 30, 30);
    view.defPosition("c6", 90, 222, 30, 30);
    view.defPosition("d6", 120, 222, 30, 30);
    view.defPosition("e6", 150, 222, 30, 30);
    view.defPosition("f6", 180, 222, 30, 30);
    view.defPosition("g6", 210, 222, 30, 30);
    view.defPosition("h6", 240, 222, 30, 30);
    view.defPosition("i6", 270, 222, 30, 30);
    view.defPosition("j6", 300, 222, 30, 30);
    view.defPosition("k6", 330, 222, 30, 30);
    view.defPosition("l6", 360, 222, 30, 30);
    view.defPosition("m6", 390, 222, 30, 30);
    view.defPosition("a5", 30, 252, 30, 30);
    view.defPosition("b5", 60, 252, 30, 30);
    view.defPosition("c5", 90, 252, 30, 30);
    view.defPosition("d5", 120, 252, 30, 30);
    view.defPosition("e5", 150, 252, 30, 30);
    view.defPosition("f5", 180, 252, 30, 30);
    view.defPosition("g5", 210, 252, 30, 30);
    view.defPosition("h5", 240, 252, 30, 30);
    view.defPosition("i5", 270, 252, 30, 30);
    view.defPosition("j5", 300, 252, 30, 30);
    view.defPosition("k5", 330, 252, 30, 30);
    view.defPosition("l5", 360, 252, 30, 30);
    view.defPosition("m5", 390, 252, 30, 30);
    view.defPosition("a4", 30, 282, 30, 30);
    view.defPosition("b4", 60, 282, 30, 30);
    view.defPosition("c4", 90, 282, 30, 30);
    view.defPosition("d4", 120, 282, 30, 30);
    view.defPosition("e4", 150, 282, 30, 30);
    view.defPosition("f4", 180, 282, 30, 30);
    view.defPosition("g4", 210, 282, 30, 30);
    view.defPosition("h4", 240, 282, 30, 30);
    view.defPosition("i4", 270, 282, 30, 30);
    view.defPosition("j4", 300, 282, 30, 30);
    view.defPosition("k4", 330, 282, 30, 30);
    view.defPosition("l4", 360, 282, 30, 30);
    view.defPosition("m4", 390, 282, 30, 30);
    view.defPosition("a3", 30, 312, 30, 30);
    view.defPosition("b3", 60, 312, 30, 30);
    view.defPosition("c3", 90, 312, 30, 30);
    view.defPosition("d3", 120, 312, 30, 30);
    view.defPosition("e3", 150, 312, 30, 30);
    view.defPosition("f3", 180, 312, 30, 30);
    view.defPosition("g3", 210, 312, 30, 30);
    view.defPosition("h3", 240, 312, 30, 30);
    view.defPosition("i3", 270, 312, 30, 30);
    view.defPosition("j3", 300, 312, 30, 30);
    view.defPosition("k3", 330, 312, 30, 30);
    view.defPosition("l3", 360, 312, 30, 30);
    view.defPosition("m3", 390, 312, 30, 30);
    view.defPosition("a2", 30, 342, 30, 30);
    view.defPosition("b2", 60, 342, 30, 30);
    view.defPosition("c2", 90, 342, 30, 30);
    view.defPosition("d2", 120, 342, 30, 30);
    view.defPosition("e2", 150, 342, 30, 30);
    view.defPosition("f2", 180, 342, 30, 30);
    view.defPosition("g2", 210, 342, 30, 30);
    view.defPosition("h2", 240, 342, 30, 30);
    view.defPosition("i2", 270, 342, 30, 30);
    view.defPosition("j2", 300, 342, 30, 30);
    view.defPosition("k2", 330, 342, 30, 30);
    view.defPosition("l2", 360, 342, 30, 30);
    view.defPosition("m2", 390, 342, 30, 30);
    view.defPosition("a1", 30, 372, 30, 30);
    view.defPosition("b1", 60, 372, 30, 30);
    view.defPosition("c1", 90, 372, 30, 30);
    view.defPosition("d1", 120, 372, 30, 30);
    view.defPosition("e1", 150, 372, 30, 30);
    view.defPosition("f1", 180, 372, 30, 30);
    view.defPosition("g1", 210, 372, 30, 30);
    view.defPosition("h1", 240, 372, 30, 30);
    view.defPosition("i1", 270, 372, 30, 30);
    view.defPosition("j1", 300, 372, 30, 30);
    view.defPosition("k1", 330, 372, 30, 30);
    view.defPosition("l1", 360, 372, 30, 30);
    view.defPosition("m1", 390, 372, 30, 30);
}
