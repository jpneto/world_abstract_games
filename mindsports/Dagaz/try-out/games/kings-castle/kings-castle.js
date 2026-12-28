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
    design.checkVersion("kings-castle-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("White", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);
    design.addTurn(2, [0,1]);
    design.repeatMark();
    design.addTurn(1, [0,2,3]);
    design.addTurn(2, [0,2,3]);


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
    design.addPosition("h8", [0, -11, -12, 0, -1, 0]);
    design.addPosition("g8", [12, -11, -12, 1, 0, 11]);
    design.addPosition("f8", [0, -11, -12, 1, -1, 0]);
    design.addPosition("e8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("d8", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c8", [12, 0, -12, 0, -1, 11]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k7", [12, -11, 0, 1, 0, 11]);
    design.addPosition("j7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h7", [12, 0, -12, 1, -1, 0]);
    design.addPosition("g7", [0, -11, 0, 1, -1, 11]);
    design.addPosition("f7", [12, 0, -12, 1, -1, 0]);
    design.addPosition("e7", [0, -11, 0, 1, -1, 11]);
    design.addPosition("d7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("c7", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b7", [12, 0, -12, 0, -1, 11]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k6", [12, -11, 0, 1, 0, 0]);
    design.addPosition("j6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("i6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h6", [0, 0, -12, 0, -1, 11]);
    design.addPosition("g6", [12, -11, -12, 0, 0, 11]);
    design.addPosition("f6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e6", [12, -11, -12, 0, 0, 11]);
    design.addPosition("d6", [12, -11, 0, 1, 0, 0]);
    design.addPosition("c6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b6", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a6", [0, 0, -12, 0, -1, 11]);
    design.addPosition("k5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j5", [12, -11, -12, 1, 0, 0]);
    design.addPosition("i5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("h5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g5", [0, -11, 0, 1, -1, 11]);
    design.addPosition("f5", [12, 0, -12, 1, -1, 0]);
    design.addPosition("e5", [0, -11, 0, 1, -1, 11]);
    design.addPosition("d5", [12, 0, -12, 1, -1, 0]);
    design.addPosition("c5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("b5", [12, -11, -12, 1, -1, 11]);
    design.addPosition("a5", [0, -11, -12, 0, -1, 11]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i4", [12, -11, -12, 1, 0, 0]);
    design.addPosition("h4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("g4", [12, -11, -12, 1, -1, 11]);
    design.addPosition("f4", [12, 0, 0, 0, -1, 11]);
    design.addPosition("e4", [12, -11, -12, 0, 0, 11]);
    design.addPosition("d4", [12, 0, 0, 1, 0, 11]);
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
    design.addZone("castle-zone", 1, [47, 37, 48, 59, 49, 70, 60, 50, 71, 61, 72, 83, 73]);
    design.addZone("castle-zone", 2, [47, 37, 48, 59, 49, 70, 60, 50, 71, 61, 72, 83, 73]);
    design.addZone("throne-flank-zone", 1, [48, 59, 49, 71, 61, 72]);
    design.addZone("throne-flank-zone", 2, [48, 59, 49, 71, 61, 72]);
    design.addZone("throne-zone", 1, [60]);
    design.addZone("throne-zone", 2, [60]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	1);	// castle-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	43);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	35);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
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

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	43);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	27);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	3);	// $4
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	4);	// $5
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	11);
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(2, ZRF.PARAM,	5);	// $6
    design.addCommand(2, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.IN_ZONE,	1);	// castle-zone
    design.addCommand(2, ZRF.SET_FLAG,	0);	// in-castle?
    design.addCommand(2, ZRF.PARAM,	6);	// $7
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	13);
    design.addCommand(2, ZRF.FLAG,	0);	// in-castle?
    design.addCommand(2, ZRF.IF,	6);
    design.addCommand(2, ZRF.IN_ZONE,	1);	// castle-zone
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	7);	// $8
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-23);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-8);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addDrop(0, 0, [2, 0, 1, 4, 3, 5], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [2, 0, 1, 4, 3, 5, 2, 2], 2);
    design.addMove(0, 2, [2, 0, 1, 4, 3, 5, 0, 0], 2);
    design.addMove(0, 2, [2, 0, 1, 4, 3, 5, 1, 1], 2);
    design.addMove(0, 2, [2, 0, 1, 4, 3, 5, 4, 4], 2);
    design.addMove(0, 2, [2, 0, 1, 4, 3, 5, 3, 3], 2);
    design.addMove(0, 2, [2, 0, 1, 4, 3, 5, 5, 5], 2);
    design.addMove(0, 3, [2, 2, 2], 3);
    design.addMove(0, 3, [0, 0, 0], 3);
    design.addMove(0, 3, [1, 1, 1], 3);
    design.addMove(0, 3, [4, 4, 4], 3);
    design.addMove(0, 3, [3, 3, 3], 3);
    design.addMove(0, 3, [5, 5, 5], 3);

//    design.reserve("White", "Man", 200);
//    design.reserve("Black", "Man", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
 
    view.defPosition("k11", 200, 29, 30, 34);
    view.defPosition("j11", 230, 46, 30, 34);
    view.defPosition("i11", 260, 63, 30, 34);
    view.defPosition("h11", 290, 80, 30, 34);
    view.defPosition("g11", 320, 97, 30, 34);
    view.defPosition("f11", 350, 114, 30, 34);
    view.defPosition("e11", 380, 131, 30, 34);
    view.defPosition("d11", 410, 148, 30, 34);
    view.defPosition("c11", 440, 165, 30, 34);
    view.defPosition("b11", 470, 182, 30, 34);
    view.defPosition("a11", 500, 199, 30, 34);
    view.defPosition("k10", 170, 46, 30, 34);
    view.defPosition("j10", 200, 63, 30, 34);
    view.defPosition("i10", 230, 80, 30, 34);
    view.defPosition("h10", 260, 97, 30, 34);
    view.defPosition("g10", 290, 114, 30, 34);
    view.defPosition("f10", 320, 131, 30, 34);
    view.defPosition("e10", 350, 148, 30, 34);
    view.defPosition("d10", 380, 165, 30, 34);
    view.defPosition("c10", 410, 182, 30, 34);
    view.defPosition("b10", 440, 199, 30, 34);
    view.defPosition("a10", 470, 216, 30, 34);
    view.defPosition("k9", 140, 63, 30, 34);
    view.defPosition("j9", 170, 80, 30, 34);
    view.defPosition("i9", 200, 97, 30, 34);
    view.defPosition("h9", 230, 114, 30, 34);
    view.defPosition("g9", 260, 131, 30, 34);
    view.defPosition("f9", 290, 148, 30, 34);
    view.defPosition("e9", 320, 165, 30, 34);
    view.defPosition("d9", 350, 182, 30, 34);
    view.defPosition("c9", 380, 199, 30, 34);
    view.defPosition("b9", 410, 216, 30, 34);
    view.defPosition("a9", 440, 233, 30, 34);
    view.defPosition("k8", 110, 80, 30, 34);
    view.defPosition("j8", 140, 97, 30, 34);
    view.defPosition("i8", 170, 114, 30, 34);
    view.defPosition("h8", 200, 131, 30, 34);
    view.defPosition("g8", 230, 148, 30, 34);
    view.defPosition("f8", 260, 165, 30, 34);
    view.defPosition("e8", 290, 182, 30, 34);
    view.defPosition("d8", 320, 199, 30, 34);
    view.defPosition("c8", 350, 216, 30, 34);
    view.defPosition("b8", 380, 233, 30, 34);
    view.defPosition("a8", 410, 250, 30, 34);
    view.defPosition("k7", 80, 97, 30, 34);
    view.defPosition("j7", 110, 114, 30, 34);
    view.defPosition("i7", 140, 131, 30, 34);
    view.defPosition("h7", 170, 148, 30, 34);
    view.defPosition("g7", 200, 165, 30, 34);
    view.defPosition("f7", 230, 182, 30, 34);
    view.defPosition("e7", 260, 199, 30, 34);
    view.defPosition("d7", 290, 216, 30, 34);
    view.defPosition("c7", 320, 233, 30, 34);
    view.defPosition("b7", 350, 250, 30, 34);
    view.defPosition("a7", 380, 267, 30, 34);
    view.defPosition("k6", 50, 114, 30, 34);
    view.defPosition("j6", 80, 131, 30, 34);
    view.defPosition("i6", 110, 148, 30, 34);
    view.defPosition("h6", 140, 165, 30, 34);
    view.defPosition("g6", 170, 182, 30, 34);
    view.defPosition("f6", 200, 199, 30, 34);
    view.defPosition("e6", 230, 216, 30, 34);
    view.defPosition("d6", 260, 233, 30, 34);
    view.defPosition("c6", 290, 250, 30, 34);
    view.defPosition("b6", 320, 267, 30, 34);
    view.defPosition("a6", 350, 284, 30, 34);
    view.defPosition("k5", 20, 131, 30, 34);
    view.defPosition("j5", 50, 148, 30, 34);
    view.defPosition("i5", 80, 165, 30, 34);
    view.defPosition("h5", 110, 182, 30, 34);
    view.defPosition("g5", 140, 199, 30, 34);
    view.defPosition("f5", 170, 216, 30, 34);
    view.defPosition("e5", 200, 233, 30, 34);
    view.defPosition("d5", 230, 250, 30, 34);
    view.defPosition("c5", 260, 267, 30, 34);
    view.defPosition("b5", 290, 284, 30, 34);
    view.defPosition("a5", 320, 301, 30, 34);
    view.defPosition("k4", -10, 148, 30, 34);
    view.defPosition("j4", 20, 165, 30, 34);
    view.defPosition("i4", 50, 182, 30, 34);
    view.defPosition("h4", 80, 199, 30, 34);
    view.defPosition("g4", 110, 216, 30, 34);
    view.defPosition("f4", 140, 233, 30, 34);
    view.defPosition("e4", 170, 250, 30, 34);
    view.defPosition("d4", 200, 267, 30, 34);
    view.defPosition("c4", 230, 284, 30, 34);
    view.defPosition("b4", 260, 301, 30, 34);
    view.defPosition("a4", 290, 318, 30, 34);
    view.defPosition("k3", -40, 165, 30, 34);
    view.defPosition("j3", -10, 182, 30, 34);
    view.defPosition("i3", 20, 199, 30, 34);
    view.defPosition("h3", 50, 216, 30, 34);
    view.defPosition("g3", 80, 233, 30, 34);
    view.defPosition("f3", 110, 250, 30, 34);
    view.defPosition("e3", 140, 267, 30, 34);
    view.defPosition("d3", 170, 284, 30, 34);
    view.defPosition("c3", 200, 301, 30, 34);
    view.defPosition("b3", 230, 318, 30, 34);
    view.defPosition("a3", 260, 335, 30, 34);
    view.defPosition("k2", -70, 182, 30, 34);
    view.defPosition("j2", -40, 199, 30, 34);
    view.defPosition("i2", -10, 216, 30, 34);
    view.defPosition("h2", 20, 233, 30, 34);
    view.defPosition("g2", 50, 250, 30, 34);
    view.defPosition("f2", 80, 267, 30, 34);
    view.defPosition("e2", 110, 284, 30, 34);
    view.defPosition("d2", 140, 301, 30, 34);
    view.defPosition("c2", 170, 318, 30, 34);
    view.defPosition("b2", 200, 335, 30, 34);
    view.defPosition("a2", 230, 352, 30, 34);
    view.defPosition("k1", -100, 199, 30, 34);
    view.defPosition("j1", -70, 216, 30, 34);
    view.defPosition("i1", -40, 233, 30, 34);
    view.defPosition("h1", -10, 250, 30, 34);
    view.defPosition("g1", 20, 267, 30, 34);
    view.defPosition("f1", 50, 284, 30, 34);
    view.defPosition("e1", 80, 301, 30, 34);
    view.defPosition("d1", 110, 318, 30, 34);
    view.defPosition("c1", 140, 335, 30, 34);
    view.defPosition("b1", 170, 352, 30, 34);
    view.defPosition("a1", 200, 369, 30, 34);
}
