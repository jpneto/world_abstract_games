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


    design.addPosition("i9", [10, 0, 0, 1, 0, 9]);
    design.addPosition("h9", [10, 0, 0, 1, -1, 9]);
    design.addPosition("g9", [10, 0, 0, 1, -1, 9]);
    design.addPosition("f9", [10, 0, 0, 1, -1, 9]);
    design.addPosition("e9", [10, 0, 0, 0, -1, 9]);
    design.addPosition("d9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i8", [10, -9, 0, 1, 0, 9]);
    design.addPosition("h8", [10, -9, -10, 1, -1, 9]);
    design.addPosition("g8", [10, -9, -10, 1, -1, 9]);
    design.addPosition("f8", [10, -9, -10, 1, -1, 9]);
    design.addPosition("e8", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d8", [10, 0, -10, 0, -1, 9]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i7", [10, -9, 0, 1, 0, 9]);
    design.addPosition("h7", [10, -9, -10, 1, -1, 9]);
    design.addPosition("g7", [10, -9, -10, 1, -1, 9]);
    design.addPosition("f7", [10, -9, -10, 1, -1, 9]);
    design.addPosition("e7", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d7", [10, -9, -10, 1, -1, 9]);
    design.addPosition("c7", [10, 0, -10, 0, -1, 9]);
    design.addPosition("b7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i6", [10, -9, 0, 1, 0, 9]);
    design.addPosition("h6", [10, -9, -10, 1, -1, 9]);
    design.addPosition("g6", [10, -9, -10, 1, -1, 9]);
    design.addPosition("f6", [10, -9, -10, 1, -1, 9]);
    design.addPosition("e6", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d6", [10, -9, -10, 1, -1, 9]);
    design.addPosition("c6", [10, -9, -10, 1, -1, 9]);
    design.addPosition("b6", [10, 0, -10, 0, -1, 9]);
    design.addPosition("a6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i5", [10, -9, 0, 1, 0, 0]);
    design.addPosition("h5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("g5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("f5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("e5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("c5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("b5", [10, -9, -10, 1, -1, 9]);
    design.addPosition("a5", [0, 0, -10, 0, -1, 9]);
    design.addPosition("i4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h4", [10, -9, -10, 1, 0, 0]);
    design.addPosition("g4", [10, -9, -10, 1, -1, 9]);
    design.addPosition("f4", [10, -9, -10, 1, -1, 9]);
    design.addPosition("e4", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d4", [10, -9, -10, 1, -1, 9]);
    design.addPosition("c4", [10, -9, -10, 1, -1, 9]);
    design.addPosition("b4", [10, -9, -10, 1, -1, 9]);
    design.addPosition("a4", [0, -9, -10, 0, -1, 9]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g3", [10, -9, -10, 1, 0, 0]);
    design.addPosition("f3", [10, -9, -10, 1, -1, 9]);
    design.addPosition("e3", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d3", [10, -9, -10, 1, -1, 9]);
    design.addPosition("c3", [10, -9, -10, 1, -1, 9]);
    design.addPosition("b3", [10, -9, -10, 1, -1, 9]);
    design.addPosition("a3", [0, -9, -10, 0, -1, 9]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [10, -9, -10, 1, 0, 0]);
    design.addPosition("e2", [10, -9, -10, 1, -1, 9]);
    design.addPosition("d2", [10, -9, -10, 1, -1, 9]);
    design.addPosition("c2", [10, -9, -10, 1, -1, 9]);
    design.addPosition("b2", [10, -9, -10, 1, -1, 9]);
    design.addPosition("a2", [0, -9, -10, 0, -1, 9]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, -9, -10, 1, 0, 0]);
    design.addPosition("d1", [0, -9, -10, 1, -1, 0]);
    design.addPosition("c1", [0, -9, -10, 1, -1, 0]);
    design.addPosition("b1", [0, -9, -10, 1, -1, 0]);
    design.addPosition("a1", [0, -9, -10, 0, -1, 0]);

    design.addZone("board-zone", 1, [0, 9, 1, 18, 10, 2, 27, 19, 11, 3, 36, 28, 20, 12, 4, 37, 29, 21, 13, 46, 38, 30, 22, 14, 47, 39, 31, 23, 56, 48, 40, 32, 24, 57, 49, 41, 33, 66, 58, 50, 42, 34, 67, 59, 51, 43, 76, 68, 60, 52, 44, 77, 69, 61, 53, 78, 70, 62, 79, 71, 80]);
    design.addZone("board-zone", 2, [0, 9, 1, 18, 10, 2, 27, 19, 11, 3, 36, 28, 20, 12, 4, 37, 29, 21, 13, 46, 38, 30, 22, 14, 47, 39, 31, 23, 56, 48, 40, 32, 24, 57, 49, 41, 33, 66, 58, 50, 42, 34, 67, 59, 51, 43, 76, 68, 60, 52, 44, 77, 69, 61, 53, 78, 70, 62, 79, 71, 80]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");
Dagaz.View.loadImg( "WhiteControlled", "images/wcontrolled.png");
Dagaz.View.loadImg( "BlackControlled", "images/bcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("WhiteControlled", "White Controlled");
    view.defPiece("BlackControlled", "Black Controlled");
 
    view.defPosition("i9", 196, 9, 40, 46);
    view.defPosition("h9", 236, 32, 40, 46);
    view.defPosition("g9", 276, 55, 40, 46);
    view.defPosition("f9", 316, 78, 40, 46);
    view.defPosition("e9", 356, 101, 40, 46);
    view.defPosition("d9", 396, 124, 40, 46);
    view.defPosition("c9", 436, 147, 40, 46);
    view.defPosition("b9", 476, 170, 40, 46);
    view.defPosition("a9", 516, 193, 40, 46);
    view.defPosition("i8", 156, 32, 40, 46);
    view.defPosition("h8", 196, 55, 40, 46);
    view.defPosition("g8", 236, 78, 40, 46);
    view.defPosition("f8", 276, 101, 40, 46);
    view.defPosition("e8", 316, 124, 40, 46);
    view.defPosition("d8", 356, 147, 40, 46);
    view.defPosition("c8", 396, 170, 40, 46);
    view.defPosition("b8", 436, 193, 40, 46);
    view.defPosition("a8", 476, 216, 40, 46);
    view.defPosition("i7", 116, 55, 40, 46);
    view.defPosition("h7", 156, 78, 40, 46);
    view.defPosition("g7", 196, 101, 40, 46);
    view.defPosition("f7", 236, 124, 40, 46);
    view.defPosition("e7", 276, 147, 40, 46);
    view.defPosition("d7", 316, 170, 40, 46);
    view.defPosition("c7", 356, 193, 40, 46);
    view.defPosition("b7", 396, 216, 40, 46);
    view.defPosition("a7", 436, 239, 40, 46);
    view.defPosition("i6", 76, 78, 40, 46);
    view.defPosition("h6", 116, 101, 40, 46);
    view.defPosition("g6", 156, 124, 40, 46);
    view.defPosition("f6", 196, 147, 40, 46);
    view.defPosition("e6", 236, 170, 40, 46);
    view.defPosition("d6", 276, 193, 40, 46);
    view.defPosition("c6", 316, 216, 40, 46);
    view.defPosition("b6", 356, 239, 40, 46);
    view.defPosition("a6", 396, 262, 40, 46);
    view.defPosition("i5", 36, 101, 40, 46);
    view.defPosition("h5", 76, 124, 40, 46);
    view.defPosition("g5", 116, 147, 40, 46);
    view.defPosition("f5", 156, 170, 40, 46);
    view.defPosition("e5", 196, 193, 40, 46);
    view.defPosition("d5", 236, 216, 40, 46);
    view.defPosition("c5", 276, 239, 40, 46);
    view.defPosition("b5", 316, 262, 40, 46);
    view.defPosition("a5", 356, 285, 40, 46);
    view.defPosition("i4", -4, 124, 40, 46);
    view.defPosition("h4", 36, 147, 40, 46);
    view.defPosition("g4", 76, 170, 40, 46);
    view.defPosition("f4", 116, 193, 40, 46);
    view.defPosition("e4", 156, 216, 40, 46);
    view.defPosition("d4", 196, 239, 40, 46);
    view.defPosition("c4", 236, 262, 40, 46);
    view.defPosition("b4", 276, 285, 40, 46);
    view.defPosition("a4", 316, 308, 40, 46);
    view.defPosition("i3", -44, 147, 40, 46);
    view.defPosition("h3", -4, 170, 40, 46);
    view.defPosition("g3", 36, 193, 40, 46);
    view.defPosition("f3", 76, 216, 40, 46);
    view.defPosition("e3", 116, 239, 40, 46);
    view.defPosition("d3", 156, 262, 40, 46);
    view.defPosition("c3", 196, 285, 40, 46);
    view.defPosition("b3", 236, 308, 40, 46);
    view.defPosition("a3", 276, 331, 40, 46);
    view.defPosition("i2", -84, 170, 40, 46);
    view.defPosition("h2", -44, 193, 40, 46);
    view.defPosition("g2", -4, 216, 40, 46);
    view.defPosition("f2", 36, 239, 40, 46);
    view.defPosition("e2", 76, 262, 40, 46);
    view.defPosition("d2", 116, 285, 40, 46);
    view.defPosition("c2", 156, 308, 40, 46);
    view.defPosition("b2", 196, 331, 40, 46);
    view.defPosition("a2", 236, 354, 40, 46);
    view.defPosition("i1", -124, 193, 40, 46);
    view.defPosition("h1", -84, 216, 40, 46);
    view.defPosition("g1", -44, 239, 40, 46);
    view.defPosition("f1", -4, 262, 40, 46);
    view.defPosition("e1", 36, 285, 40, 46);
    view.defPosition("d1", 76, 308, 40, 46);
    view.defPosition("c1", 116, 331, 40, 46);
    view.defPosition("b1", 156, 354, 40, 46);
    view.defPosition("a1", 196, 377, 40, 46);
}
