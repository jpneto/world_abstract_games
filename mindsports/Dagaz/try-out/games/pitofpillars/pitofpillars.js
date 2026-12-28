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
    design.checkVersion("pitofpillars-turncontinuation", "true");
    design.checkVersion("pitofpillars-extension", "true");
    design.checkVersion("pitofpillars-goal", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("next");

    design.addPlayer("White", [1, 0, 8, 6, 2, 7, 3, 5, 8]);
    design.addPlayer("Red", [0, 1, 2, 3, 4, 5, 6, 7, 8]);
    design.addTurn(1, [1]);		//	0	White free
    design.addTurn(2, [0]);		//	1	Red bound
    design.addTurn(2, [1]);		//	2	Red free
    design.addTurn(1, [0]);		//	3	White bound
    design.repeatMark();
    design.addTurn(2, [2,3]);	//	4	Red play | inhand		(mode 3 added manually!)
    design.addTurn(2, [4]);		//	5	Red pillar
    design.addTurn(1, [2,3]);	//	6	White play | inhand		(mode 3 added manually!)
    design.addTurn(1, [4]);		//	7	White pillar


    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 1, 8, 0, 0, 9, 7, 0, 57]);
    design.addPosition("c8", [-1, 1, 8, 0, 0, 9, 7, 0, 57]);
    design.addPosition("d8", [-1, 1, 8, 0, 0, 9, 7, 0, 57]);
    design.addPosition("e8", [-1, 1, 8, 0, 0, 9, 7, 0, 57]);
    design.addPosition("f8", [-1, 1, 8, 0, 0, 9, 7, 0, 57]);
    design.addPosition("g8", [-1, 0, 8, 0, 0, 9, 7, 0, 49]);
    design.addPosition("h8", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 1, 8, -7, 0, 9, 0, 0, 49]);
    design.addPosition("b7", [-1, 1, 8, -7, -8, 9, 7, 0, -8]);
    design.addPosition("c7", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("d7", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("e7", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("f7", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("g7", [-1, 1, 8, 0, -8, 9, 7, -9, -8]);
    design.addPosition("h7", [-1, 0, 8, 0, 0, 0, 7, -9, 0]);
    design.addPosition("a6", [0, 1, 8, -7, -8, 9, 0, 0, -8]);
    design.addPosition("b6", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("c6", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("d6", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("e6", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("f6", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("g6", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("h6", [-1, 0, 8, 0, -8, 0, 7, -9, -8]);
    design.addPosition("a5", [0, 1, 8, -7, -8, 9, 0, 0, -8]);
    design.addPosition("b5", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("c5", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("d5", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("e5", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("f5", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("g5", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("h5", [-1, 0, 8, 0, -8, 0, 7, -9, -8]);
    design.addPosition("a4", [0, 1, 8, -7, -8, 9, 0, 0, -8]);
    design.addPosition("b4", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("c4", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("d4", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("e4", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("f4", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("g4", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("h4", [-1, 0, 8, 0, -8, 0, 7, -9, -8]);
    design.addPosition("a3", [0, 1, 8, -7, -8, 9, 0, 0, -8]);
    design.addPosition("b3", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("c3", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("d3", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("e3", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("f3", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("g3", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("h3", [-1, 0, 8, 0, -8, 0, 7, -9, -8]);
    design.addPosition("a2", [0, 1, 0, -7, -8, 9, 0, 0, -8]);
    design.addPosition("b2", [-1, 1, 8, -7, -8, 9, 0, -9, -8]);
    design.addPosition("c2", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("d2", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("e2", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("f2", [-1, 1, 8, -7, -8, 9, 7, -9, -8]);
    design.addPosition("g2", [-1, 1, 8, -7, -8, 0, 7, -9, -8]);
    design.addPosition("h2", [-1, 0, 0, 0, -8, 0, 7, -9, -8]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b1", [0, 1, 0, -7, -8, 0, 0, -9, -8]);
    design.addPosition("c1", [-1, 1, 0, -7, -8, 0, 0, -9, -8]);
    design.addPosition("d1", [-1, 1, 0, -7, -8, 0, 0, -9, -8]);
    design.addPosition("e1", [-1, 1, 0, -7, -8, 0, 0, -9, -8]);
    design.addPosition("f1", [-1, 1, 0, -7, -8, 0, 0, -9, -8]);
    design.addPosition("g1", [-1, 0, 0, -7, -8, 0, 0, -9, -8]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("s1", [0, 0, 0, 0, 0, 0, 0, 0, -16]);
    design.addPosition("t1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("w1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("y1", [0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z1", [0, 0, 0, 0, 0, 0, 0, 0, -23]);

    design.addZone("board-zone", 1, [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 57, 58, 59, 60, 61, 62, 64, 71]);
    design.addZone("board-zone", 2, [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 57, 58, 59, 60, 61, 62, 64, 71]);
    design.addZone("inhand-zones", 1, [64, 71]);
    design.addZone("inhand-zones", 2, [64, 71]);
    design.addZone("inhand-zone", 1, [64]);
    design.addZone("inhand-zone", 2, [71]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in pitofpillars-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	21);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in pitofpillars-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in pitofpillars-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	9);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in pitofpillars-extension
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
    design.addCommand(1, ZRF.IN_ZONE,	1);	// inhand-zones
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in pitofpillars-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	24);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in pitofpillars-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	17);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in pitofpillars-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in pitofpillars-extension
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

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	1);	// Pillar
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-8);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.IN_ZONE,	2);	// inhand-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	10);
    design.addCommand(3, ZRF.LITERAL,	1);	// Pillar
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-11);
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	7);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-8);
    design.addCommand(5, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addDrop(0, 0, [4, 2, 1, 0], 0);
    design.addDrop(0, 1, [4, 2, 1, 0], 1);
    design.addMove(0, 2, [4, 4], 2);
    design.addMove(0, 2, [2, 2], 2);
    design.addMove(0, 2, [1, 1], 2);
    design.addMove(0, 2, [0, 0], 2);
    design.addMove(0, 3, [8, 1, 8], 3);
    design.addMove(0, 4, [], 4);

    design.addPiece("Pillar", 1);
    design.addMove(1, 5, [4, 4], 4);
    design.addMove(1, 5, [2, 2], 4);
    design.addMove(1, 5, [1, 1], 4);
    design.addMove(1, 5, [0, 0], 4);
    design.addMove(1, 5, [7, 7], 4);
    design.addMove(1, 5, [3, 3], 4);
    design.addMove(1, 5, [6, 6], 4);
    design.addMove(1, 5, [5, 5], 4);

//    design.reserve("White", "Man", 100);
//    design.reserve("Red", "Man", 100);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("RedMan", "Red Man");
    view.defPiece("WhitePillar", "White Pillar");
    view.defPiece("RedPillar", "Red Pillar");
 
    view.defPosition("a8", 20, 12, 50, 50);
    view.defPosition("b8", 70, 12, 50, 50);
    view.defPosition("c8", 120, 12, 50, 50);
    view.defPosition("d8", 170, 12, 50, 50);
    view.defPosition("e8", 220, 12, 50, 50);
    view.defPosition("f8", 270, 12, 50, 50);
    view.defPosition("g8", 320, 12, 50, 50);
    view.defPosition("h8", 370, 12, 50, 50);
    view.defPosition("a7", 20, 62, 50, 50);
    view.defPosition("b7", 70, 62, 50, 50);
    view.defPosition("c7", 120, 62, 50, 50);
    view.defPosition("d7", 170, 62, 50, 50);
    view.defPosition("e7", 220, 62, 50, 50);
    view.defPosition("f7", 270, 62, 50, 50);
    view.defPosition("g7", 320, 62, 50, 50);
    view.defPosition("h7", 370, 62, 50, 50);
    view.defPosition("a6", 20, 112, 50, 50);
    view.defPosition("b6", 70, 112, 50, 50);
    view.defPosition("c6", 120, 112, 50, 50);
    view.defPosition("d6", 170, 112, 50, 50);
    view.defPosition("e6", 220, 112, 50, 50);
    view.defPosition("f6", 270, 112, 50, 50);
    view.defPosition("g6", 320, 112, 50, 50);
    view.defPosition("h6", 370, 112, 50, 50);
    view.defPosition("a5", 20, 162, 50, 50);
    view.defPosition("b5", 70, 162, 50, 50);
    view.defPosition("c5", 120, 162, 50, 50);
    view.defPosition("d5", 170, 162, 50, 50);
    view.defPosition("e5", 220, 162, 50, 50);
    view.defPosition("f5", 270, 162, 50, 50);
    view.defPosition("g5", 320, 162, 50, 50);
    view.defPosition("h5", 370, 162, 50, 50);
    view.defPosition("a4", 20, 212, 50, 50);
    view.defPosition("b4", 70, 212, 50, 50);
    view.defPosition("c4", 120, 212, 50, 50);
    view.defPosition("d4", 170, 212, 50, 50);
    view.defPosition("e4", 220, 212, 50, 50);
    view.defPosition("f4", 270, 212, 50, 50);
    view.defPosition("g4", 320, 212, 50, 50);
    view.defPosition("h4", 370, 212, 50, 50);
    view.defPosition("a3", 20, 262, 50, 50);
    view.defPosition("b3", 70, 262, 50, 50);
    view.defPosition("c3", 120, 262, 50, 50);
    view.defPosition("d3", 170, 262, 50, 50);
    view.defPosition("e3", 220, 262, 50, 50);
    view.defPosition("f3", 270, 262, 50, 50);
    view.defPosition("g3", 320, 262, 50, 50);
    view.defPosition("h3", 370, 262, 50, 50);
    view.defPosition("a2", 20, 312, 50, 50);
    view.defPosition("b2", 70, 312, 50, 50);
    view.defPosition("c2", 120, 312, 50, 50);
    view.defPosition("d2", 170, 312, 50, 50);
    view.defPosition("e2", 220, 312, 50, 50);
    view.defPosition("f2", 270, 312, 50, 50);
    view.defPosition("g2", 320, 312, 50, 50);
    view.defPosition("h2", 370, 312, 50, 50);
    view.defPosition("a1", 20, 362, 50, 50);
    view.defPosition("b1", 70, 362, 50, 50);
    view.defPosition("c1", 120, 362, 50, 50);
    view.defPosition("d1", 170, 362, 50, 50);
    view.defPosition("e1", 220, 362, 50, 50);
    view.defPosition("f1", 270, 362, 50, 50);
    view.defPosition("g1", 320, 362, 50, 50);
    view.defPosition("h1", 370, 362, 50, 50);
    view.defPosition("s1", 20, 370, 50, 50);
    view.defPosition("t1", 70, 370, 50, 50);
    view.defPosition("u1", 120, 370, 50, 50);
    view.defPosition("v1", 170, 370, 50, 50);
    view.defPosition("w1", 220, 370, 50, 50);
    view.defPosition("x1", 270, 370, 50, 50);
    view.defPosition("y1", 320, 370, 50, 50);
    view.defPosition("z1", 370, 370, 50, 50);
}
