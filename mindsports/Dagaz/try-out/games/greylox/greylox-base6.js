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
    design.checkVersion("smart-moves", "false");
    design.checkVersion("greylox-turncontinuation", "true");
    design.checkVersion("greylox-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("White", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [1]);		//	0	White free
    design.addTurn(2, [0]);		//	1	Black bound
    design.addTurn(2, [1]);		//	2	Black free
    design.addTurn(1, [0]);		//	3	White bound
    design.repeatMark();
    design.addTurn(2, [2,3]);	//	4	Black place/flip
    design.addTurn(1, [2,3]);	//	5	White place/flip


    design.addPosition("k11", [12, 0, 0, 1, 0, 11]);
    design.addPosition("j11", [12, 0, 0, 1, -1, 11]);
    design.addPosition("i11", [12, 0, 0, 1, -1, 11]);
    design.addPosition("h11", [12, 0, 0, 1, -1, 11]);
    design.addPosition("g11", [12, 0, 0, 1, -1, 11]);
    design.addPosition("f11", [12, 0, 0, 0, -1, 11]);
    design.addPosition("e11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k10", [12, -11, 0, 1, 0, 11]);
    design.addPosition("j10", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i10", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h10", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g10", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f10", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e10", [12, 0, -12, 0, -1, 11]);
    design.addPosition("d10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k9", [12, -11, 0, 1, 0, 11]);
    design.addPosition("j9", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i9", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h9", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g9", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f9", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e9", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d9", [12, 0, -12, 0, -1, 11]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k8", [12, -11, 0, 1, 0, 11]);
    design.addPosition("j8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c8", [12, 0, -12, 0, -1, 11]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k7", [12, -11, 0, 1, 0, 11]);
    design.addPosition("j7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b7", [12, 0, -12, 0, -1, 11]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k6", [12, -11, 0, 1, 0, 0]);
    design.addPosition("j6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a6", [0, 0, -12, 0, -1, 11]);
    design.addPosition("k5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j5", [12, -11, -12, 1, 0, 0]);
    design.addPosition("i5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a5", [0, -11, -12, 0, -1, 11]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i4", [12, -11, -12, 1, 0, 0]);
    design.addPosition("h4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a4", [0, -11, -12, 0, -1, 11]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [12, -11, -12, 1, 0, 0]);
    design.addPosition("g3", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f3", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e3", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d3", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c3", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b3", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a3", [0, -11, -12, 0, -1, 11]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [12, -11, -12, 1, 0, 0]);
    design.addPosition("f2", [12, -11, -12, 1, -1, 11]);
    design.addPosition("e2", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d2", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c2", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b2", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a2", [0, -11, -12, 0, -1, 11]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, -11, -12, 1, 0, 0]);
    design.addPosition("e1", [0, -11, -12, 1, -1, 0]);
    design.addPosition("d1", [0, -11, -12, 1, -1, 0]);
    design.addPosition("c1", [0, -11, -12, 1, -1, 0]);
    design.addPosition("b1", [0, -11, -12, 1, -1, 0]);
    design.addPosition("a1", [0, -11, -12, 0, -1, 0]);

    design.addZone("board-zone", 1, [0, 11, 1, 22, 12, 2, 33, 23, 13, 3, 44, 34, 24, 14, 4, 55, 45, 35, 25, 15, 5, 56, 46, 36, 26, 16, 67, 57, 47, 37, 27, 17, 68, 58, 48, 38, 28, 79, 69, 59, 49, 39, 29, 80, 70, 60, 50, 40, 91, 81, 71, 61, 51, 41, 92, 82, 72, 62, 52, 103, 93, 83, 73, 63, 53, 104, 94, 84, 74, 64, 115, 105, 95, 85, 75, 65, 116, 106, 96, 86, 76, 117, 107, 97, 87, 118, 108, 98, 119, 109, 120]);
    design.addZone("board-zone", 2, [0, 11, 1, 22, 12, 2, 33, 23, 13, 3, 44, 34, 24, 14, 4, 55, 45, 35, 25, 15, 5, 56, 46, 36, 26, 16, 67, 57, 47, 37, 27, 17, 68, 58, 48, 38, 28, 79, 69, 59, 49, 39, 29, 80, 70, 60, 50, 40, 91, 81, 71, 61, 51, 41, 92, 82, 72, 62, 52, 103, 93, 83, 73, 63, 53, 104, 94, 84, 74, 64, 115, 105, 95, 85, 75, 65, 116, 106, 96, 86, 76, 117, 107, 97, 87, 118, 108, 98, 119, 109, 120]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	33);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	21);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	9);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	38);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	31);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	24);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	17);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [2, 0, 4, 1, 5, 3], 0);
    design.addDrop(0, 1, [2, 0, 4, 1, 5, 3], 1);
    design.addDrop(0, 2, [], 2);
    design.addDrop(0, 3, [], 3);

//    design.reserve("White", "Stone", 100);
//    design.reserve("Black", "Stone", 100);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/base6/lastmovedmarker.png");
Dagaz.View.loadImg( "WhiteControlled", "images/base6/wcontrolled.png");
Dagaz.View.loadImg( "BlackControlled", "images/base6/bcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("WhiteControlled", "White Controlled");
    view.defPiece("BlackControlled", "Black Controlled");
 
    view.defPosition("k11", 199, 7, 33, 38);
    view.defPosition("j11", 232, 26, 33, 38);
    view.defPosition("i11", 265, 45, 33, 38);
    view.defPosition("h11", 298, 64, 33, 38);
    view.defPosition("g11", 331, 83, 33, 38);
    view.defPosition("f11", 364, 102, 33, 38);
    view.defPosition("e11", 397, 121, 33, 38);
    view.defPosition("d11", 430, 140, 33, 38);
    view.defPosition("c11", 463, 159, 33, 38);
    view.defPosition("b11", 496, 178, 33, 38);
    view.defPosition("a11", 529, 197, 33, 38);
    view.defPosition("k10", 166, 26, 33, 38);
    view.defPosition("j10", 199, 45, 33, 38);
    view.defPosition("i10", 232, 64, 33, 38);
    view.defPosition("h10", 265, 83, 33, 38);
    view.defPosition("g10", 298, 102, 33, 38);
    view.defPosition("f10", 331, 121, 33, 38);
    view.defPosition("e10", 364, 140, 33, 38);
    view.defPosition("d10", 397, 159, 33, 38);
    view.defPosition("c10", 430, 178, 33, 38);
    view.defPosition("b10", 463, 197, 33, 38);
    view.defPosition("a10", 496, 216, 33, 38);
    view.defPosition("k9", 133, 45, 33, 38);
    view.defPosition("j9", 166, 64, 33, 38);
    view.defPosition("i9", 199, 83, 33, 38);
    view.defPosition("h9", 232, 102, 33, 38);
    view.defPosition("g9", 265, 121, 33, 38);
    view.defPosition("f9", 298, 140, 33, 38);
    view.defPosition("e9", 331, 159, 33, 38);
    view.defPosition("d9", 364, 178, 33, 38);
    view.defPosition("c9", 397, 197, 33, 38);
    view.defPosition("b9", 430, 216, 33, 38);
    view.defPosition("a9", 463, 235, 33, 38);
    view.defPosition("k8", 100, 64, 33, 38);
    view.defPosition("j8", 133, 83, 33, 38);
    view.defPosition("i8", 166, 102, 33, 38);
    view.defPosition("h8", 199, 121, 33, 38);
    view.defPosition("g8", 232, 140, 33, 38);
    view.defPosition("f8", 265, 159, 33, 38);
    view.defPosition("e8", 298, 178, 33, 38);
    view.defPosition("d8", 331, 197, 33, 38);
    view.defPosition("c8", 364, 216, 33, 38);
    view.defPosition("b8", 397, 235, 33, 38);
    view.defPosition("a8", 430, 254, 33, 38);
    view.defPosition("k7", 67, 83, 33, 38);
    view.defPosition("j7", 100, 102, 33, 38);
    view.defPosition("i7", 133, 121, 33, 38);
    view.defPosition("h7", 166, 140, 33, 38);
    view.defPosition("g7", 199, 159, 33, 38);
    view.defPosition("f7", 232, 178, 33, 38);
    view.defPosition("e7", 265, 197, 33, 38);
    view.defPosition("d7", 298, 216, 33, 38);
    view.defPosition("c7", 331, 235, 33, 38);
    view.defPosition("b7", 364, 254, 33, 38);
    view.defPosition("a7", 397, 273, 33, 38);
    view.defPosition("k6", 34, 102, 33, 38);
    view.defPosition("j6", 67, 121, 33, 38);
    view.defPosition("i6", 100, 140, 33, 38);
    view.defPosition("h6", 133, 159, 33, 38);
    view.defPosition("g6", 166, 178, 33, 38);
    view.defPosition("f6", 199, 197, 33, 38);
    view.defPosition("e6", 232, 216, 33, 38);
    view.defPosition("d6", 265, 235, 33, 38);
    view.defPosition("c6", 298, 254, 33, 38);
    view.defPosition("b6", 331, 273, 33, 38);
    view.defPosition("a6", 364, 292, 33, 38);
    view.defPosition("k5", 1, 121, 33, 38);
    view.defPosition("j5", 34, 140, 33, 38);
    view.defPosition("i5", 67, 159, 33, 38);
    view.defPosition("h5", 100, 178, 33, 38);
    view.defPosition("g5", 133, 197, 33, 38);
    view.defPosition("f5", 166, 216, 33, 38);
    view.defPosition("e5", 199, 235, 33, 38);
    view.defPosition("d5", 232, 254, 33, 38);
    view.defPosition("c5", 265, 273, 33, 38);
    view.defPosition("b5", 298, 292, 33, 38);
    view.defPosition("a5", 331, 311, 33, 38);
    view.defPosition("k4", -32, 140, 33, 38);
    view.defPosition("j4", 1, 159, 33, 38);
    view.defPosition("i4", 34, 178, 33, 38);
    view.defPosition("h4", 67, 197, 33, 38);
    view.defPosition("g4", 100, 216, 33, 38);
    view.defPosition("f4", 133, 235, 33, 38);
    view.defPosition("e4", 166, 254, 33, 38);
    view.defPosition("d4", 199, 273, 33, 38);
    view.defPosition("c4", 232, 292, 33, 38);
    view.defPosition("b4", 265, 311, 33, 38);
    view.defPosition("a4", 298, 330, 33, 38);
    view.defPosition("k3", -65, 159, 33, 38);
    view.defPosition("j3", -32, 178, 33, 38);
    view.defPosition("i3", 1, 197, 33, 38);
    view.defPosition("h3", 34, 216, 33, 38);
    view.defPosition("g3", 67, 235, 33, 38);
    view.defPosition("f3", 100, 254, 33, 38);
    view.defPosition("e3", 133, 273, 33, 38);
    view.defPosition("d3", 166, 292, 33, 38);
    view.defPosition("c3", 199, 311, 33, 38);
    view.defPosition("b3", 232, 330, 33, 38);
    view.defPosition("a3", 265, 349, 33, 38);
    view.defPosition("k2", -98, 178, 33, 38);
    view.defPosition("j2", -65, 197, 33, 38);
    view.defPosition("i2", -32, 216, 33, 38);
    view.defPosition("h2", 1, 235, 33, 38);
    view.defPosition("g2", 34, 254, 33, 38);
    view.defPosition("f2", 67, 273, 33, 38);
    view.defPosition("e2", 100, 292, 33, 38);
    view.defPosition("d2", 133, 311, 33, 38);
    view.defPosition("c2", 166, 330, 33, 38);
    view.defPosition("b2", 199, 349, 33, 38);
    view.defPosition("a2", 232, 368, 33, 38);
    view.defPosition("k1", -131, 197, 33, 38);
    view.defPosition("j1", -98, 216, 33, 38);
    view.defPosition("i1", -65, 235, 33, 38);
    view.defPosition("h1", -32, 254, 33, 38);
    view.defPosition("g1", 1, 273, 33, 38);
    view.defPosition("f1", 34, 292, 33, 38);
    view.defPosition("e1", 67, 311, 33, 38);
    view.defPosition("d1", 100, 330, 33, 38);
    view.defPosition("c1", 133, 349, 33, 38);
    view.defPosition("b1", 166, 368, 33, 38);
    view.defPosition("a1", 199, 387, 33, 38);
}
