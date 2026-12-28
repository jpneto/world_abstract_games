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
    design.checkVersion("pass-partial", "false");
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");
//    design.checkVersion("advisor-wait", "5");
    design.checkVersion("congo-invariant", "true");
    design.checkVersion("congo-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a7", [0, 1, 7, 0, 0, 8, 0, 0]);
    design.addPosition("b7", [-1, 1, 7, 0, 0, 8, 6, 0]);
    design.addPosition("c7", [-1, 1, 7, 0, 0, 8, 6, 0]);
    design.addPosition("d7", [-1, 1, 7, 0, 0, 8, 6, 0]);
    design.addPosition("e7", [-1, 1, 7, 0, 0, 8, 6, 0]);
    design.addPosition("f7", [-1, 1, 7, 0, 0, 8, 6, 0]);
    design.addPosition("g7", [-1, 0, 7, 0, 0, 0, 6, 0]);
    design.addPosition("a6", [0, 1, 7, -6, -7, 8, 0, 0]);
    design.addPosition("b6", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("c6", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("d6", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("e6", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("f6", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("g6", [-1, 0, 7, 0, -7, 0, 6, -8]);
    design.addPosition("a5", [0, 1, 7, -6, -7, 8, 0, 0]);
    design.addPosition("b5", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("c5", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("d5", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("e5", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("f5", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("g5", [-1, 0, 7, 0, -7, 0, 6, -8]);
    design.addPosition("a4", [0, 1, 7, -6, -7, 8, 0, 0]);
    design.addPosition("b4", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("c4", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("d4", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("e4", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("f4", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("g4", [-1, 0, 7, 0, -7, 0, 6, -8]);
    design.addPosition("a3", [0, 1, 7, -6, -7, 8, 0, 0]);
    design.addPosition("b3", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("c3", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("d3", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("e3", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("f3", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("g3", [-1, 0, 7, 0, -7, 0, 6, -8]);
    design.addPosition("a2", [0, 1, 7, -6, -7, 8, 0, 0]);
    design.addPosition("b2", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("c2", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("d2", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("e2", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("f2", [-1, 1, 7, -6, -7, 8, 6, -8]);
    design.addPosition("g2", [-1, 0, 7, 0, -7, 0, 6, -8]);
    design.addPosition("a1", [0, 1, 0, -6, -7, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -6, -7, 0, 0, -8]);
    design.addPosition("c1", [-1, 1, 0, -6, -7, 0, 0, -8]);
    design.addPosition("d1", [-1, 1, 0, -6, -7, 0, 0, -8]);
    design.addPosition("e1", [-1, 1, 0, -6, -7, 0, 0, -8]);
    design.addPosition("f1", [-1, 1, 0, -6, -7, 0, 0, -8]);
    design.addPosition("g1", [-1, 0, 0, 0, -7, 0, 0, -8]);

    design.addZone("across-river-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    design.addZone("across-river-zone", 2, [28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48]);
    design.addZone("river-zone", 1, [21, 22, 23, 24, 25, 26, 27]);
    design.addZone("river-zone", 2, [21, 22, 23, 24, 25, 26, 27]);
    design.addZone("promotion-zone", 1, [0, 1, 2, 3, 4, 5, 6]);
    design.addZone("promotion-zone", 2, [42, 43, 44, 45, 46, 47, 48]);
    design.addZone("castle-zone", 1, [44, 45, 46, 37, 38, 39, 30, 31, 32]);
    design.addZone("castle-zone", 2, [2, 3, 4, 9, 10, 11, 16, 17, 18]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	2);	// promotion-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	1);	// SuperPawn
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.IN_ZONE,	0);	// across-river-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.IN_ZONE,	1);	// river-zone
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.IN_ZONE,	0);	// across-river-zone
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	24);
    design.addCommand(7, ZRF.PARAM,	0);	// $1
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	5);
    design.addCommand(7, ZRF.IN_ZONE,	1);	// river-zone
    design.addCommand(7, ZRF.IF,	3);
    design.addCommand(7, ZRF.LITERAL,	1);	// true
    design.addCommand(7, ZRF.JUMP,	2);
    design.addCommand(7, ZRF.LITERAL,	0);	// false
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	7);
    design.addCommand(7, ZRF.FORK,	3);
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end
    design.addCommand(7, ZRF.PARAM,	1);	// $2
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.JUMP,	-15);
    design.addCommand(7, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.JUMP,	23);
    design.addCommand(7, ZRF.PARAM,	2);	// $3
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	5);
    design.addCommand(7, ZRF.IN_ZONE,	1);	// river-zone
    design.addCommand(7, ZRF.IF,	3);
    design.addCommand(7, ZRF.LITERAL,	1);	// true
    design.addCommand(7, ZRF.JUMP,	2);
    design.addCommand(7, ZRF.LITERAL,	0);	// false
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.IF,	7);
    design.addCommand(7, ZRF.FORK,	3);
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end
    design.addCommand(7, ZRF.PARAM,	3);	// $4
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.JUMP,	-15);
    design.addCommand(7, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.IN_ZONE,	1);	// river-zone
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	0);	// $1
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	7);
    design.addCommand(8, ZRF.FORK,	3);
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end
    design.addCommand(8, ZRF.PARAM,	1);	// $2
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.JUMP,	-8);
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end

    design.addCommand(9, ZRF.FUNCTION,	24);	// from
    design.addCommand(9, ZRF.PARAM,	0);	// $1
    design.addCommand(9, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(9, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(9, ZRF.FUNCTION,	20);	// verify
    design.addCommand(9, ZRF.FUNCTION,	25);	// to
    design.addCommand(9, ZRF.FUNCTION,	28);	// end

    design.addCommand(10, ZRF.FUNCTION,	24);	// from
    design.addCommand(10, ZRF.PARAM,	0);	// $1
    design.addCommand(10, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(10, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(10, ZRF.FUNCTION,	20);	// verify
    design.addCommand(10, ZRF.FUNCTION,	26);	// capture
    design.addCommand(10, ZRF.PARAM,	1);	// $2
    design.addCommand(10, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(10, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(10, ZRF.FUNCTION,	20);	// verify
    design.addCommand(10, ZRF.MODE,	0);	// monkey-jump-type
    design.addCommand(10, ZRF.FUNCTION,	25);	// to
    design.addCommand(10, ZRF.FUNCTION,	28);	// end

    design.addCommand(11, ZRF.FUNCTION,	24);	// from
    design.addCommand(11, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(11, ZRF.FUNCTION,	20);	// verify
    design.addCommand(11, ZRF.PARAM,	0);	// false
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	25);	// to
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	1);	// $2
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	2);	// $3
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	3);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	4);	// $5
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	5);	// $6
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	6);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	7);	// $8
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	8);	// $9
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	9);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	10);	// $11
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	11);	// $12
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	12);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	13);	// $14
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	14);	// $15
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	15);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	7);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	16);	// $17
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	17);	// $18
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	18);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	19);	// $20
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	20);	// $21
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	21);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	20);
    design.addCommand(11, ZRF.PARAM,	22);	// $23
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	10);
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(11, ZRF.PARAM,	23);	// $24
    design.addCommand(11, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in congo-extension
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	1);	// true
    design.addCommand(11, ZRF.JUMP,	2);
    design.addCommand(11, ZRF.LITERAL,	0);	// false
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.PARAM,	24);	// true
    design.addCommand(11, ZRF.SET_FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	7);	// back
    design.addCommand(11, ZRF.FLAG,	0);	// next-jump-found
    design.addCommand(11, ZRF.FUNCTION,	20);	// verify
    design.addCommand(11, ZRF.FUNCTION,	28);	// end

    design.addCommand(12, ZRF.FUNCTION,	24);	// from
    design.addCommand(12, ZRF.PARAM,	0);	// $1
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(12, ZRF.IF,	6);
    design.addCommand(12, ZRF.IN_ZONE,	3);	// castle-zone
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	20);	// verify
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end

    design.addCommand(13, ZRF.FUNCTION,	24);	// from
    design.addCommand(13, ZRF.PARAM,	0);	// $1
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	1);	// $2
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.JUMP,	-5);
    design.addCommand(13, ZRF.LITERAL,	7);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	20);	// verify
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end


    design.addPiece("Pawn", 0, 10);
    design.addMove(0, 0, [7], 1);
    design.addMove(0, 0, [4], 1);
    design.addMove(0, 0, [3], 1);
    design.addMove(0, 1, [2, 2], 1);

    design.addPiece("SuperPawn", 1, 30);
    design.addMove(1, 2, [0], 1);
    design.addMove(1, 2, [1], 1);
    design.addMove(1, 2, [7], 1);
    design.addMove(1, 2, [4], 1);
    design.addMove(1, 2, [3], 1);
    design.addMove(1, 3, [5, 5], 1);
    design.addMove(1, 3, [2, 2], 1);
    design.addMove(1, 3, [6, 6], 1);

    design.addPiece("Zebra", 2, 100);
    design.addMove(2, 4, [4, 3], 1);
    design.addMove(2, 4, [4, 7], 1);
    design.addMove(2, 4, [2, 5], 1);
    design.addMove(2, 4, [2, 6], 1);
    design.addMove(2, 4, [1, 3], 1);
    design.addMove(2, 4, [1, 5], 1);
    design.addMove(2, 4, [0, 7], 1);
    design.addMove(2, 4, [0, 6], 1);

    design.addPiece("Giraffe", 3, 300);
    design.addMove(3, 5, [1, 1], 1);
    design.addMove(3, 5, [0, 0], 1);
    design.addMove(3, 5, [4, 4], 1);
    design.addMove(3, 5, [2, 2], 1);
    design.addMove(3, 5, [3, 3], 1);
    design.addMove(3, 5, [7, 7], 1);
    design.addMove(3, 5, [5, 5], 1);
    design.addMove(3, 5, [6, 6], 1);

    design.addPiece("Elephant", 4, 150);
    design.addMove(4, 6, [1, 1], 1);
    design.addMove(4, 6, [0, 0], 1);
    design.addMove(4, 6, [4, 4], 1);
    design.addMove(4, 6, [2, 2], 1);

    design.addPiece("Crocodile", 5, 250);
    design.addMove(5, 2, [4], 1);
    design.addMove(5, 2, [1], 1);
    design.addMove(5, 2, [2], 1);
    design.addMove(5, 2, [0], 1);
    design.addMove(5, 2, [7], 1);
    design.addMove(5, 2, [3], 1);
    design.addMove(5, 2, [6], 1);
    design.addMove(5, 2, [5], 1);
    design.addMove(5, 7, [2, 2, 4, 4], 1);
    design.addMove(5, 8, [0, 0], 1);
    design.addMove(5, 8, [1, 1], 1);

    design.addPiece("Monkey", 6, 500);
    design.addMove(6, 9, [1], 1);
    design.addMove(6, 9, [0], 1);
    design.addMove(6, 9, [4], 1);
    design.addMove(6, 9, [2], 1);
    design.addMove(6, 9, [7], 1);
    design.addMove(6, 9, [3], 1);
    design.addMove(6, 9, [6], 1);
    design.addMove(6, 9, [5], 1);
    design.addMove(6, 10, [4, 4], 0);
    design.addMove(6, 10, [1, 1], 0);
    design.addMove(6, 10, [2, 2], 0);
    design.addMove(6, 10, [0, 0], 0);
    design.addMove(6, 10, [7, 7], 0);
    design.addMove(6, 10, [3, 3], 0);
    design.addMove(6, 10, [6, 6], 0);
    design.addMove(6, 10, [5, 5], 0);
    design.addMove(6, 11, [0, 4, 4, 1, 2, 2, 1, 1, 1, 1, 0, 0, 1, 3, 3, 1, 7, 7, 1, 5, 5, 1, 6, 6, 1], 0);

    design.addPiece("Lion", 7, 10000);
    design.addMove(7, 12, [4], 1);
    design.addMove(7, 12, [1], 1);
    design.addMove(7, 12, [2], 1);
    design.addMove(7, 12, [0], 1);
    design.addMove(7, 12, [3], 1);
    design.addMove(7, 12, [7], 1);
    design.addMove(7, 12, [5], 1);
    design.addMove(7, 12, [6], 1);
    design.addMove(7, 13, [4, 4], 1);
    design.addMove(7, 13, [7, 7], 1);
    design.addMove(7, 13, [3, 3], 1);

    design.setup("White", "Pawn", 35);
    design.setup("White", "Pawn", 36);
    design.setup("White", "Pawn", 37);
    design.setup("White", "Pawn", 38);
    design.setup("White", "Pawn", 39);
    design.setup("White", "Pawn", 40);
    design.setup("White", "Pawn", 41);
    design.setup("White", "Giraffe", 42);
    design.setup("White", "Monkey", 43);
    design.setup("White", "Elephant", 44);
    design.setup("White", "Elephant", 46);
    design.setup("White", "Crocodile", 47);
    design.setup("White", "Zebra", 48);
    design.setup("White", "Lion", 45);
    design.setup("Black", "Pawn", 7);
    design.setup("Black", "Pawn", 8);
    design.setup("Black", "Pawn", 9);
    design.setup("Black", "Pawn", 10);
    design.setup("Black", "Pawn", 11);
    design.setup("Black", "Pawn", 12);
    design.setup("Black", "Pawn", 13);
    design.setup("Black", "Giraffe", 0);
    design.setup("Black", "Monkey", 1);
    design.setup("Black", "Elephant", 2);
    design.setup("Black", "Elephant", 4);
    design.setup("Black", "Crocodile", 5);
    design.setup("Black", "Zebra", 6);
    design.setup("Black", "Lion", 3);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackPawn", "Black Pawn");
    view.defPiece("WhiteSuperPawn", "White SuperPawn");
    view.defPiece("BlackSuperPawn", "Black SuperPawn");
    view.defPiece("WhiteZebra", "White Zebra");
    view.defPiece("BlackZebra", "Black Zebra");
    view.defPiece("WhiteGiraffe", "White Giraffe");
    view.defPiece("BlackGiraffe", "Black Giraffe");
    view.defPiece("WhiteElephant", "White Elephant");
    view.defPiece("BlackElephant", "Black Elephant");
    view.defPiece("WhiteCrocodile", "White Crocodile");
    view.defPiece("BlackCrocodile", "Black Crocodile");
    view.defPiece("WhiteMonkey", "White Monkey");
    view.defPiece("BlackMonkey", "Black Monkey");
    view.defPiece("WhiteLion", "White Lion");
    view.defPiece("BlackLion", "Black Lion");
 
    view.defPosition("a7", 34, 20, 54, 54);
    view.defPosition("b7", 88, 20, 54, 54);
    view.defPosition("c7", 142, 20, 54, 54);
    view.defPosition("d7", 196, 20, 54, 54);
    view.defPosition("e7", 250, 20, 54, 54);
    view.defPosition("f7", 304, 20, 54, 54);
    view.defPosition("g7", 358, 20, 54, 54);
    view.defPosition("a6", 34, 74, 54, 54);
    view.defPosition("b6", 88, 74, 54, 54);
    view.defPosition("c6", 142, 74, 54, 54);
    view.defPosition("d6", 196, 74, 54, 54);
    view.defPosition("e6", 250, 74, 54, 54);
    view.defPosition("f6", 304, 74, 54, 54);
    view.defPosition("g6", 358, 74, 54, 54);
    view.defPosition("a5", 34, 128, 54, 54);
    view.defPosition("b5", 88, 128, 54, 54);
    view.defPosition("c5", 142, 128, 54, 54);
    view.defPosition("d5", 196, 128, 54, 54);
    view.defPosition("e5", 250, 128, 54, 54);
    view.defPosition("f5", 304, 128, 54, 54);
    view.defPosition("g5", 358, 128, 54, 54);
    view.defPosition("a4", 34, 182, 54, 54);
    view.defPosition("b4", 88, 182, 54, 54);
    view.defPosition("c4", 142, 182, 54, 54);
    view.defPosition("d4", 196, 182, 54, 54);
    view.defPosition("e4", 250, 182, 54, 54);
    view.defPosition("f4", 304, 182, 54, 54);
    view.defPosition("g4", 358, 182, 54, 54);
    view.defPosition("a3", 34, 236, 54, 54);
    view.defPosition("b3", 88, 236, 54, 54);
    view.defPosition("c3", 142, 236, 54, 54);
    view.defPosition("d3", 196, 236, 54, 54);
    view.defPosition("e3", 250, 236, 54, 54);
    view.defPosition("f3", 304, 236, 54, 54);
    view.defPosition("g3", 358, 236, 54, 54);
    view.defPosition("a2", 34, 290, 54, 54);
    view.defPosition("b2", 88, 290, 54, 54);
    view.defPosition("c2", 142, 290, 54, 54);
    view.defPosition("d2", 196, 290, 54, 54);
    view.defPosition("e2", 250, 290, 54, 54);
    view.defPosition("f2", 304, 290, 54, 54);
    view.defPosition("g2", 358, 290, 54, 54);
    view.defPosition("a1", 34, 344, 54, 54);
    view.defPosition("b1", 88, 344, 54, 54);
    view.defPosition("c1", 142, 344, 54, 54);
    view.defPosition("d1", 196, 344, 54, 54);
    view.defPosition("e1", 250, 344, 54, 54);
    view.defPosition("f1", 304, 344, 54, 54);
    view.defPosition("g1", 358, 344, 54, 54);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "Lion");
}
