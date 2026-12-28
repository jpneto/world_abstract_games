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
    design.checkVersion("drag-n-drop", "false");
    design.checkVersion("triccs-turncontinuation", "true");
    design.checkVersion("triccs-invariant", "true");
    design.checkVersion("triccs-extension", "true");
    design.checkVersion("triccs-goal", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("next");

    design.addPlayer("White", [2, 4, 0, 5, 6, 3, 6]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6]);
    design.addTurn(1, [1]);	//	0	White free
    design.addTurn(2, [0]);	//	1	Black bound
    design.addTurn(2, [1]);	//	2	Black free
    design.addTurn(1, [0]);	//	3	White bound
    design.repeatMark();
    design.addTurn(2, [2]);	//	4	Black place
    design.addTurn(2, [3]);	//	5	Black opt-move
    design.addTurn(1, [2]);	//	6	White place
    design.addTurn(1, [3]);	//	7	White opt-move


    design.addPosition("k11", [12, 0, 0, 1, 11, 0, 0]);
    design.addPosition("j11", [12, 0, 0, 1, 11, -1, 54]);
    design.addPosition("i11", [12, 0, 0, 1, 11, -1, 65]);
    design.addPosition("h11", [12, 0, 0, 1, 11, -1, 76]);
    design.addPosition("g11", [12, 0, 0, 1, 11, -1, 87]);
    design.addPosition("f11", [12, 0, 0, 0, 11, -1, 98]);
    design.addPosition("e11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k10", [12, -11, 0, 1, 11, 0, -11]);
    design.addPosition("j10", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("i10", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("h10", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g10", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f10", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e10", [12, 0, -12, 0, 11, -1, 98]);
    design.addPosition("d10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k9", [12, -11, 0, 1, 11, 0, -11]);
    design.addPosition("j9", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("i9", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("h9", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g9", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f9", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e9", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d9", [12, 0, -12, 0, 11, -1, 87]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k8", [12, -11, 0, 1, 11, 0, -11]);
    design.addPosition("j8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("i8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("h8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d8", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c8", [12, 0, -12, 0, 11, -1, 76]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k7", [12, -11, 0, 1, 11, 0, -11]);
    design.addPosition("j7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("i7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("h7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c7", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("b7", [12, 0, -12, 0, 11, -1, 65]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k6", [12, -11, 0, 1, 0, 0, -11]);
    design.addPosition("j6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("i6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("h6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("b6", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("a6", [0, 0, -12, 0, 11, -1, 54]);
    design.addPosition("k5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j5", [12, -11, -12, 1, 0, 0, -11]);
    design.addPosition("i5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("h5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("b5", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("a5", [0, -11, -12, 0, 11, -1, -11]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i4", [12, -11, -12, 1, 0, 0, -11]);
    design.addPosition("h4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("g4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("b4", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("a4", [0, -11, -12, 0, 11, -1, -11]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [12, -11, -12, 1, 0, 0, -11]);
    design.addPosition("g3", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("f3", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e3", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d3", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c3", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("b3", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("a3", [0, -11, -12, 0, 11, -1, -11]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [12, -11, -12, 1, 0, 0, -11]);
    design.addPosition("f2", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("e2", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("d2", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("c2", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("b2", [12, -11, -12, 1, 11, -1, -11]);
    design.addPosition("a2", [0, -11, -12, 0, 11, -1, -11]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, -11, -12, 1, 0, 0, -11]);
    design.addPosition("e1", [0, -11, -12, 1, 0, -1, -11]);
    design.addPosition("d1", [0, -11, -12, 1, 0, -1, -11]);
    design.addPosition("c1", [0, -11, -12, 1, 0, -1, -11]);
    design.addPosition("b1", [0, -11, -12, 1, 0, -1, -11]);
    design.addPosition("a1", [0, -11, -12, 0, 0, -1, -11]);

    design.addZone("board-zone", 1, [0, 11, 1, 22, 12, 2, 33, 23, 13, 3, 44, 34, 24, 14, 4, 55, 45, 35, 25, 15, 5, 56, 46, 36, 26, 16, 67, 57, 47, 37, 27, 17, 68, 58, 48, 38, 28, 79, 69, 59, 49, 39, 29, 80, 70, 60, 50, 40, 91, 81, 71, 61, 51, 41, 92, 82, 72, 62, 52, 103, 93, 83, 73, 63, 53, 104, 94, 84, 74, 64, 115, 105, 95, 85, 75, 65, 116, 106, 96, 86, 76, 117, 107, 97, 87, 118, 108, 98, 119, 109, 120]);
    design.addZone("board-zone", 2, [0, 11, 1, 22, 12, 2, 33, 23, 13, 3, 44, 34, 24, 14, 4, 55, 45, 35, 25, 15, 5, 56, 46, 36, 26, 16, 67, 57, 47, 37, 27, 17, 68, 58, 48, 38, 28, 79, 69, 59, 49, 39, 29, 80, 70, 60, 50, 40, 91, 81, 71, 61, 51, 41, 92, 82, 72, 62, 52, 103, 93, 83, 73, 63, 53, 104, 94, 84, 74, 64, 115, 105, 95, 85, 75, 65, 116, 106, 96, 86, 76, 117, 107, 97, 87, 118, 108, 98, 119, 109, 120]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in triccs-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	33);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in triccs-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in triccs-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	21);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in triccs-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	15);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in triccs-extension
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	9);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in triccs-extension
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
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in triccs-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	38);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in triccs-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	31);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in triccs-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	24);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in triccs-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	17);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in triccs-extension
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in triccs-extension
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

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	21);	// position
    design.addCommand(3, ZRF.PARAM,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	10);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-11);
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addDrop(0, 0, [2, 0, 5, 1, 4, 3], 0);
    design.addDrop(0, 1, [2, 0, 5, 1, 4, 3], 1);
    design.addDrop(0, 2, [], 2);
    design.addMove(0, 3, [120, 1, 6], 3);

//    design.reserve("White", "Man", 200);
//    design.reserve("Black", "Man", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
 
    view.defPosition("k11", 201, 29, 30, 34);
    view.defPosition("j11", 231, 46, 30, 34);
    view.defPosition("i11", 261, 63, 30, 34);
    view.defPosition("h11", 291, 80, 30, 34);
    view.defPosition("g11", 321, 97, 30, 34);
    view.defPosition("f11", 351, 114, 30, 34);
    view.defPosition("e11", 381, 131, 30, 34);
    view.defPosition("d11", 411, 148, 30, 34);
    view.defPosition("c11", 441, 165, 30, 34);
    view.defPosition("b11", 471, 182, 30, 34);
    view.defPosition("a11", 501, 199, 30, 34);
    view.defPosition("k10", 171, 46, 30, 34);
    view.defPosition("j10", 201, 63, 30, 34);
    view.defPosition("i10", 231, 80, 30, 34);
    view.defPosition("h10", 261, 97, 30, 34);
    view.defPosition("g10", 291, 114, 30, 34);
    view.defPosition("f10", 321, 131, 30, 34);
    view.defPosition("e10", 351, 148, 30, 34);
    view.defPosition("d10", 381, 165, 30, 34);
    view.defPosition("c10", 411, 182, 30, 34);
    view.defPosition("b10", 441, 199, 30, 34);
    view.defPosition("a10", 471, 216, 30, 34);
    view.defPosition("k9", 141, 63, 30, 34);
    view.defPosition("j9", 171, 80, 30, 34);
    view.defPosition("i9", 201, 97, 30, 34);
    view.defPosition("h9", 231, 114, 30, 34);
    view.defPosition("g9", 261, 131, 30, 34);
    view.defPosition("f9", 291, 148, 30, 34);
    view.defPosition("e9", 321, 165, 30, 34);
    view.defPosition("d9", 351, 182, 30, 34);
    view.defPosition("c9", 381, 199, 30, 34);
    view.defPosition("b9", 411, 216, 30, 34);
    view.defPosition("a9", 441, 233, 30, 34);
    view.defPosition("k8", 111, 80, 30, 34);
    view.defPosition("j8", 141, 97, 30, 34);
    view.defPosition("i8", 171, 114, 30, 34);
    view.defPosition("h8", 201, 131, 30, 34);
    view.defPosition("g8", 231, 148, 30, 34);
    view.defPosition("f8", 261, 165, 30, 34);
    view.defPosition("e8", 291, 182, 30, 34);
    view.defPosition("d8", 321, 199, 30, 34);
    view.defPosition("c8", 351, 216, 30, 34);
    view.defPosition("b8", 381, 233, 30, 34);
    view.defPosition("a8", 411, 250, 30, 34);
    view.defPosition("k7", 81, 97, 30, 34);
    view.defPosition("j7", 111, 114, 30, 34);
    view.defPosition("i7", 141, 131, 30, 34);
    view.defPosition("h7", 171, 148, 30, 34);
    view.defPosition("g7", 201, 165, 30, 34);
    view.defPosition("f7", 231, 182, 30, 34);
    view.defPosition("e7", 261, 199, 30, 34);
    view.defPosition("d7", 291, 216, 30, 34);
    view.defPosition("c7", 321, 233, 30, 34);
    view.defPosition("b7", 351, 250, 30, 34);
    view.defPosition("a7", 381, 267, 30, 34);
    view.defPosition("k6", 51, 114, 30, 34);
    view.defPosition("j6", 81, 131, 30, 34);
    view.defPosition("i6", 111, 148, 30, 34);
    view.defPosition("h6", 141, 165, 30, 34);
    view.defPosition("g6", 171, 182, 30, 34);
    view.defPosition("f6", 201, 199, 30, 34);
    view.defPosition("e6", 231, 216, 30, 34);
    view.defPosition("d6", 261, 233, 30, 34);
    view.defPosition("c6", 291, 250, 30, 34);
    view.defPosition("b6", 321, 267, 30, 34);
    view.defPosition("a6", 351, 284, 30, 34);
    view.defPosition("k5", 21, 131, 30, 34);
    view.defPosition("j5", 51, 148, 30, 34);
    view.defPosition("i5", 81, 165, 30, 34);
    view.defPosition("h5", 111, 182, 30, 34);
    view.defPosition("g5", 141, 199, 30, 34);
    view.defPosition("f5", 171, 216, 30, 34);
    view.defPosition("e5", 201, 233, 30, 34);
    view.defPosition("d5", 231, 250, 30, 34);
    view.defPosition("c5", 261, 267, 30, 34);
    view.defPosition("b5", 291, 284, 30, 34);
    view.defPosition("a5", 321, 301, 30, 34);
    view.defPosition("k4", -9, 148, 30, 34);
    view.defPosition("j4", 21, 165, 30, 34);
    view.defPosition("i4", 51, 182, 30, 34);
    view.defPosition("h4", 81, 199, 30, 34);
    view.defPosition("g4", 111, 216, 30, 34);
    view.defPosition("f4", 141, 233, 30, 34);
    view.defPosition("e4", 171, 250, 30, 34);
    view.defPosition("d4", 201, 267, 30, 34);
    view.defPosition("c4", 231, 284, 30, 34);
    view.defPosition("b4", 261, 301, 30, 34);
    view.defPosition("a4", 291, 318, 30, 34);
    view.defPosition("k3", -39, 165, 30, 34);
    view.defPosition("j3", -9, 182, 30, 34);
    view.defPosition("i3", 21, 199, 30, 34);
    view.defPosition("h3", 51, 216, 30, 34);
    view.defPosition("g3", 81, 233, 30, 34);
    view.defPosition("f3", 111, 250, 30, 34);
    view.defPosition("e3", 141, 267, 30, 34);
    view.defPosition("d3", 171, 284, 30, 34);
    view.defPosition("c3", 201, 301, 30, 34);
    view.defPosition("b3", 231, 318, 30, 34);
    view.defPosition("a3", 261, 335, 30, 34);
    view.defPosition("k2", -69, 182, 30, 34);
    view.defPosition("j2", -39, 199, 30, 34);
    view.defPosition("i2", -9, 216, 30, 34);
    view.defPosition("h2", 21, 233, 30, 34);
    view.defPosition("g2", 51, 250, 30, 34);
    view.defPosition("f2", 81, 267, 30, 34);
    view.defPosition("e2", 111, 284, 30, 34);
    view.defPosition("d2", 141, 301, 30, 34);
    view.defPosition("c2", 171, 318, 30, 34);
    view.defPosition("b2", 201, 335, 30, 34);
    view.defPosition("a2", 231, 352, 30, 34);
    view.defPosition("k1", -99, 199, 30, 34);
    view.defPosition("j1", -69, 216, 30, 34);
    view.defPosition("i1", -39, 233, 30, 34);
    view.defPosition("h1", -9, 250, 30, 34);
    view.defPosition("g1", 21, 267, 30, 34);
    view.defPosition("f1", 51, 284, 30, 34);
    view.defPosition("e1", 81, 301, 30, 34);
    view.defPosition("d1", 111, 318, 30, 34);
    view.defPosition("c1", 141, 335, 30, 34);
    view.defPosition("b1", 171, 352, 30, 34);
    view.defPosition("a1", 201, 369, 30, 34);
}
