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
    design.checkVersion("zrf", "2.0");
    design.checkVersion("progressive-levels", "true");
    design.checkVersion("animate-captures", "true");
    design.checkVersion("smart-moves", "true");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("pass-partial", "forced");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("You", [1, 0, 3, 2]);
    design.addTurn(1, [2]);			//	0
    design.addRandom(1, [0,1]);		//	1
//    design.addRandom(1, [1]);		//	2


    design.addPosition("a8", [0, 1, 10, 0]);
    design.addPosition("b8", [-1, 1, 10, 0]);
    design.addPosition("c8", [-1, 1, 10, 0]);
    design.addPosition("d8", [-1, 1, 10, 0]);
    design.addPosition("e8", [-1, 1, 10, 0]);
    design.addPosition("f8", [-1, 1, 10, 0]);
    design.addPosition("g8", [-1, 1, 10, 0]);
    design.addPosition("h8", [-1, 1, 10, 0]);
    design.addPosition("i8", [-1, 1, 10, 0]);
    design.addPosition("j8", [-1, 0, 10, 0]);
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
    design.addPosition("dg3-mov", [0, 0, 0, 0]);
    design.addPosition("dg2-mov", [0, 0, 0, 0]);
    design.addPosition("dg1-mov", [0, 0, 0, 0]);
    design.addPosition("dg3-par", [0, 0, 0, 0]);
    design.addPosition("dg2-par", [0, 0, 0, 0]);
    design.addPosition("dg1-par", [0, 0, 0, 0]);


    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.FUNCTION,	26);	// capture
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// Falling
    design.addPriority(1);			// Dissolving
    design.addPriority(2);			// Moving

    design.addPiece("No0b-par", 0);

    design.addPiece("No0-par", 1);

    design.addPiece("No1-par", 2);

    design.addPiece("No2-par", 3);

    design.addPiece("No3-par", 4);

    design.addPiece("No4-par", 5);

    design.addPiece("No5-par", 6);

    design.addPiece("No6-par", 7);

    design.addPiece("No7-par", 8);

    design.addPiece("No8-par", 9);

    design.addPiece("No9-par", 10);

    design.addPiece("No0b-under", 11);

    design.addPiece("No0-under", 12);

    design.addPiece("No1-under", 13);

    design.addPiece("No2-under", 14);

    design.addPiece("No3-under", 15);

    design.addPiece("No4-under", 16);

    design.addPiece("No5-under", 17);

    design.addPiece("No6-under", 18);

    design.addPiece("No7-under", 19);

    design.addPiece("No8-under", 20);

    design.addPiece("No9-under", 21);

    design.addPiece("No0b-over", 22);

    design.addPiece("No0-over", 23);

    design.addPiece("No1-over", 24);

    design.addPiece("No2-over", 25);

    design.addPiece("No3-over", 26);

    design.addPiece("No4-over", 27);

    design.addPiece("No5-over", 28);

    design.addPiece("No6-over", 29);

    design.addPiece("No7-over", 30);

    design.addPiece("No8-over", 31);

    design.addPiece("No9-over", 32);

    design.addPiece("P8", 33);
    design.addMove(33, 0, [0], 2);
    design.addMove(33, 0, [1], 2);
    design.addMove(33, 0, [2], 0);
    design.addMove(33, 1, [], 1);

    design.addPiece("P7", 34);
    design.addMove(34, 0, [0], 2);
    design.addMove(34, 0, [1], 2);
    design.addMove(34, 0, [2], 0);
    design.addMove(34, 1, [], 1);

    design.addPiece("P6", 35);
    design.addMove(35, 0, [0], 2);
    design.addMove(35, 0, [1], 2);
    design.addMove(35, 0, [2], 0);
    design.addMove(35, 1, [], 1);

    design.addPiece("P5", 36);
    design.addMove(36, 0, [0], 2);
    design.addMove(36, 0, [1], 2);
    design.addMove(36, 0, [2], 0);
    design.addMove(36, 1, [], 1);

    design.addPiece("P4", 37);
    design.addMove(37, 0, [0], 2);
    design.addMove(37, 0, [1], 2);
    design.addMove(37, 0, [2], 0);
    design.addMove(37, 1, [], 1);

    design.addPiece("P3", 38);
    design.addMove(38, 0, [0], 2);
    design.addMove(38, 0, [1], 2);
    design.addMove(38, 0, [2], 0);
    design.addMove(38, 1, [], 1);

    design.addPiece("P2", 39);
    design.addMove(39, 0, [0], 2);
    design.addMove(39, 0, [1], 2);
    design.addMove(39, 0, [2], 0);
    design.addMove(39, 1, [], 1);

    design.addPiece("P1", 40);
    design.addMove(40, 0, [0], 2);
    design.addMove(40, 0, [1], 2);
    design.addMove(40, 0, [2], 0);
    design.addMove(40, 1, [], 1);

    design.addPiece("Wall", 41);

    design.addPiece("ToMove", 42);

}

Dagaz.View.loadImg( "Board", "images/vexedboard.png");
Dagaz.View.loadImg( "YouNo0b-par", "images/digits/blue/0b.png");
Dagaz.View.loadImg( "YouNo0-par", "images/digits/blue/0.png");
Dagaz.View.loadImg( "YouNo1-par", "images/digits/blue/1.png");
Dagaz.View.loadImg( "YouNo2-par", "images/digits/blue/2.png");
Dagaz.View.loadImg( "YouNo3-par", "images/digits/blue/3.png");
Dagaz.View.loadImg( "YouNo4-par", "images/digits/blue/4.png");
Dagaz.View.loadImg( "YouNo5-par", "images/digits/blue/5.png");
Dagaz.View.loadImg( "YouNo6-par", "images/digits/blue/6.png");
Dagaz.View.loadImg( "YouNo7-par", "images/digits/blue/7.png");
Dagaz.View.loadImg( "YouNo8-par", "images/digits/blue/8.png");
Dagaz.View.loadImg( "YouNo9-par", "images/digits/blue/9.png");
Dagaz.View.loadImg( "YouNo0b-under", "images/digits/green/0b.png");
Dagaz.View.loadImg( "YouNo0-under", "images/digits/green/0.png");
Dagaz.View.loadImg( "YouNo1-under", "images/digits/green/1.png");
Dagaz.View.loadImg( "YouNo2-under", "images/digits/green/2.png");
Dagaz.View.loadImg( "YouNo3-under", "images/digits/green/3.png");
Dagaz.View.loadImg( "YouNo4-under", "images/digits/green/4.png");
Dagaz.View.loadImg( "YouNo5-under", "images/digits/green/5.png");
Dagaz.View.loadImg( "YouNo6-under", "images/digits/green/6.png");
Dagaz.View.loadImg( "YouNo7-under", "images/digits/green/7.png");
Dagaz.View.loadImg( "YouNo8-under", "images/digits/green/8.png");
Dagaz.View.loadImg( "YouNo9-under", "images/digits/green/9.png");
Dagaz.View.loadImg( "YouNo0b-over", "images/digits/red/0b.png");
Dagaz.View.loadImg( "YouNo0-over", "images/digits/red/0.png");
Dagaz.View.loadImg( "YouNo1-over", "images/digits/red/1.png");
Dagaz.View.loadImg( "YouNo2-over", "images/digits/red/2.png");
Dagaz.View.loadImg( "YouNo3-over", "images/digits/red/3.png");
Dagaz.View.loadImg( "YouNo4-over", "images/digits/red/4.png");
Dagaz.View.loadImg( "YouNo5-over", "images/digits/red/5.png");
Dagaz.View.loadImg( "YouNo6-over", "images/digits/red/6.png");
Dagaz.View.loadImg( "YouNo7-over", "images/digits/red/7.png");
Dagaz.View.loadImg( "YouNo8-over", "images/digits/red/8.png");
Dagaz.View.loadImg( "YouNo9-over", "images/digits/red/9.png");
Dagaz.View.loadImg( "YouP8", "images/original/p8.png");
Dagaz.View.loadImg( "YouP7", "images/original/p7.png");
Dagaz.View.loadImg( "YouP6", "images/original/p6.png");
Dagaz.View.loadImg( "YouP5", "images/original/p5.png");
Dagaz.View.loadImg( "YouP4", "images/original/p4.png");
Dagaz.View.loadImg( "YouP3", "images/original/p3.png");
Dagaz.View.loadImg( "YouP2", "images/original/p2.png");
Dagaz.View.loadImg( "YouP1", "images/original/p1.png");
Dagaz.View.loadImg( "YouWall", "images/wall.png");
Dagaz.View.loadImg( "YouToMove", "images/original/tomove.png");

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("YouNo0b-par", "You No0b-par");
    view.defPiece("YouNo0-par", "You No0-par");
    view.defPiece("YouNo1-par", "You No1-par");
    view.defPiece("YouNo2-par", "You No2-par");
    view.defPiece("YouNo3-par", "You No3-par");
    view.defPiece("YouNo4-par", "You No4-par");
    view.defPiece("YouNo5-par", "You No5-par");
    view.defPiece("YouNo6-par", "You No6-par");
    view.defPiece("YouNo7-par", "You No7-par");
    view.defPiece("YouNo8-par", "You No8-par");
    view.defPiece("YouNo9-par", "You No9-par");
    view.defPiece("YouNo0b-under", "You No0b-under");
    view.defPiece("YouNo0-under", "You No0-under");
    view.defPiece("YouNo1-under", "You No1-under");
    view.defPiece("YouNo2-under", "You No2-under");
    view.defPiece("YouNo3-under", "You No3-under");
    view.defPiece("YouNo4-under", "You No4-under");
    view.defPiece("YouNo5-under", "You No5-under");
    view.defPiece("YouNo6-under", "You No6-under");
    view.defPiece("YouNo7-under", "You No7-under");
    view.defPiece("YouNo8-under", "You No8-under");
    view.defPiece("YouNo9-under", "You No9-under");
    view.defPiece("YouNo0b-over", "You No0b-over");
    view.defPiece("YouNo0-over", "You No0-over");
    view.defPiece("YouNo1-over", "You No1-over");
    view.defPiece("YouNo2-over", "You No2-over");
    view.defPiece("YouNo3-over", "You No3-over");
    view.defPiece("YouNo4-over", "You No4-over");
    view.defPiece("YouNo5-over", "You No5-over");
    view.defPiece("YouNo6-over", "You No6-over");
    view.defPiece("YouNo7-over", "You No7-over");
    view.defPiece("YouNo8-over", "You No8-over");
    view.defPiece("YouNo9-over", "You No9-over");
    view.defPiece("YouP8", "You P8");
    view.defPiece("YouP7", "You P7");
    view.defPiece("YouP6", "You P6");
    view.defPiece("YouP5", "You P5");
    view.defPiece("YouP4", "You P4");
    view.defPiece("YouP3", "You P3");
    view.defPiece("YouP2", "You P2");
    view.defPiece("YouP1", "You P1");
    view.defPiece("YouWall", "You Wall");
    view.defPiece("YouToMove", "You ToMove");
     view.defPiece("LastMovedMarker", "LastMovedMarker");

    view.defPosition("a8", 0, 0, 31, 31);
    view.defPosition("b8", 32, 0, 31, 31);
    view.defPosition("c8", 64, 0, 31, 31);
    view.defPosition("d8", 96, 0, 31, 31);
    view.defPosition("e8", 128, 0, 31, 31);
    view.defPosition("f8", 160, 0, 31, 31);
    view.defPosition("g8", 192, 0, 31, 31);
    view.defPosition("h8", 224, 0, 31, 31);
    view.defPosition("i8", 256, 0, 31, 31);
    view.defPosition("j8", 288, 0, 31, 31);
    view.defPosition("a7", 0, 32, 31, 31);
    view.defPosition("b7", 32, 32, 31, 31);
    view.defPosition("c7", 64, 32, 31, 31);
    view.defPosition("d7", 96, 32, 31, 31);
    view.defPosition("e7", 128, 32, 31, 31);
    view.defPosition("f7", 160, 32, 31, 31);
    view.defPosition("g7", 192, 32, 31, 31);
    view.defPosition("h7", 224, 32, 31, 31);
    view.defPosition("i7", 256, 32, 31, 31);
    view.defPosition("j7", 288, 32, 31, 31);
    view.defPosition("a6", 0, 64, 31, 31);
    view.defPosition("b6", 32, 64, 31, 31);
    view.defPosition("c6", 64, 64, 31, 31);
    view.defPosition("d6", 96, 64, 31, 31);
    view.defPosition("e6", 128, 64, 31, 31);
    view.defPosition("f6", 160, 64, 31, 31);
    view.defPosition("g6", 192, 64, 31, 31);
    view.defPosition("h6", 224, 64, 31, 31);
    view.defPosition("i6", 256, 64, 31, 31);
    view.defPosition("j6", 288, 64, 31, 31);
    view.defPosition("a5", 0, 96, 31, 31);
    view.defPosition("b5", 32, 96, 31, 31);
    view.defPosition("c5", 64, 96, 31, 31);
    view.defPosition("d5", 96, 96, 31, 31);
    view.defPosition("e5", 128, 96, 31, 31);
    view.defPosition("f5", 160, 96, 31, 31);
    view.defPosition("g5", 192, 96, 31, 31);
    view.defPosition("h5", 224, 96, 31, 31);
    view.defPosition("i5", 256, 96, 31, 31);
    view.defPosition("j5", 288, 96, 31, 31);
    view.defPosition("a4", 0, 128, 31, 31);
    view.defPosition("b4", 32, 128, 31, 31);
    view.defPosition("c4", 64, 128, 31, 31);
    view.defPosition("d4", 96, 128, 31, 31);
    view.defPosition("e4", 128, 128, 31, 31);
    view.defPosition("f4", 160, 128, 31, 31);
    view.defPosition("g4", 192, 128, 31, 31);
    view.defPosition("h4", 224, 128, 31, 31);
    view.defPosition("i4", 256, 128, 31, 31);
    view.defPosition("j4", 288, 128, 31, 31);
    view.defPosition("a3", 0, 160, 31, 31);
    view.defPosition("b3", 32, 160, 31, 31);
    view.defPosition("c3", 64, 160, 31, 31);
    view.defPosition("d3", 96, 160, 31, 31);
    view.defPosition("e3", 128, 160, 31, 31);
    view.defPosition("f3", 160, 160, 31, 31);
    view.defPosition("g3", 192, 160, 31, 31);
    view.defPosition("h3", 224, 160, 31, 31);
    view.defPosition("i3", 256, 160, 31, 31);
    view.defPosition("j3", 288, 160, 31, 31);
    view.defPosition("a2", 0, 192, 31, 31);
    view.defPosition("b2", 32, 192, 31, 31);
    view.defPosition("c2", 64, 192, 31, 31);
    view.defPosition("d2", 96, 192, 31, 31);
    view.defPosition("e2", 128, 192, 31, 31);
    view.defPosition("f2", 160, 192, 31, 31);
    view.defPosition("g2", 192, 192, 31, 31);
    view.defPosition("h2", 224, 192, 31, 31);
    view.defPosition("i2", 256, 192, 31, 31);
    view.defPosition("j2", 288, 192, 31, 31);
    view.defPosition("a1", 0, 224, 31, 31);
    view.defPosition("b1", 32, 224, 31, 31);
    view.defPosition("c1", 64, 224, 31, 31);
    view.defPosition("d1", 96, 224, 31, 31);
    view.defPosition("e1", 128, 224, 31, 31);
    view.defPosition("f1", 160, 224, 31, 31);
    view.defPosition("g1", 192, 224, 31, 31);
    view.defPosition("h1", 224, 224, 31, 31);
    view.defPosition("i1", 256, 224, 31, 31);
    view.defPosition("j1", 288, 224, 31, 31);
    view.defPosition("dg3-mov", 322, 160, 17, 31);
    view.defPosition("dg2-mov", 340, 160, 17, 31);
    view.defPosition("dg1-mov", 358, 160, 17, 31);
    view.defPosition("dg3-par", 322, 224, 17, 31);
    view.defPosition("dg2-par", 340, 224, 17, 31);
    view.defPosition("dg1-par", 358, 224, 17, 31);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.setPiece4ToMove( "ToMove");
}
