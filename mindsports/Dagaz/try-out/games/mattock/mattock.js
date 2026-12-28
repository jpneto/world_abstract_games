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
    design.checkVersion("recycle-captures", "true");	//	doesn't work on a move.capturePiece() addition
    design.checkVersion("show-drops", "true");
    design.checkVersion("mattock-extension", "true");
    design.checkVersion("mattock-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");
    design.addDirection("next");

    design.addPlayer("Red", [2, 5, 0, 4, 3, 1, 6]);
    design.addPlayer("Blue", [0, 1, 2, 3, 4, 5, 6]);
    design.addTurn(1, [0,1]);		//	place...-types
    design.addTurn(1, [2]);			//	movement-type
    design.addTurn(2, [0,1]);
    design.addTurn(2, [2]);


    design.addPosition("m13", [14, 0, 0, 1, 0, 13, 0]);
    design.addPosition("l13", [14, 0, 0, 1, -1, 13, -1]);
    design.addPosition("k13", [14, 0, 0, 1, -1, 13, 11]);
    design.addPosition("j13", [14, 0, 0, 1, -1, 13, 23]);
    design.addPosition("i13", [14, 0, 0, 1, -1, 13, 35]);
    design.addPosition("h13", [14, 0, 0, 1, -1, 13, 47]);
    design.addPosition("g13", [14, 0, 0, 0, -1, 13, 59]);
    design.addPosition("f13", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("e13", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d13", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m12", [14, -13, 0, 1, 0, 13, -12]);
    design.addPosition("l12", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("k12", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j12", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i12", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h12", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g12", [14, -13, -14, 1, -1, 13, 59]);
    design.addPosition("f12", [14, 0, -14, 0, -1, 13, 59]);
    design.addPosition("e12", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m11", [14, -13, 0, 1, 0, 13, -12]);
    design.addPosition("l11", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("k11", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j11", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i11", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h11", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g11", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f11", [14, -13, -14, 1, -1, 13, 59]);
    design.addPosition("e11", [14, 0, -14, 0, -1, 13, 59]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m10", [14, -13, 0, 1, 0, 13, -12]);
    design.addPosition("l10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("k10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f10", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e10", [14, -13, -14, 1, -1, 13, 59]);
    design.addPosition("d10", [14, 0, -14, 0, -1, 13, 59]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m9", [14, -13, 0, 1, 0, 13, -12]);
    design.addPosition("l9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("k9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e9", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d9", [14, -13, -14, 1, -1, 13, 59]);
    design.addPosition("c9", [14, 0, -14, 0, -1, 13, 59]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m8", [14, -13, 0, 1, 0, 13, -12]);
    design.addPosition("l8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("k8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d8", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c8", [14, -13, -14, 1, -1, 13, 59]);
    design.addPosition("b8", [14, 0, -14, 0, -1, 13, 59]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("m7", [14, -13, 0, 1, 0, 0, -12]);
    design.addPosition("l7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("k7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c7", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("b7", [14, -13, -14, 1, -1, 13, 59]);
    design.addPosition("a7", [0, 0, -14, 0, -1, 13, 59]);
    design.addPosition("m6", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l6", [14, -13, -14, 1, 0, 0, -12]);
    design.addPosition("k6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("j6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("b6", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("a6", [0, -13, -14, 0, -1, 13, 59]);
    design.addPosition("m5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l5", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k5", [14, -13, -14, 1, 0, 0, -12]);
    design.addPosition("j5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("i5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("b5", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("a5", [0, -13, -14, 0, -1, 13, 47]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [14, -13, -14, 1, 0, 0, -12]);
    design.addPosition("i4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("h4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("b4", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("a4", [0, -13, -14, 0, -1, 13, 35]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [14, -13, -14, 1, 0, 0, -12]);
    design.addPosition("h3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("g3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("b3", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("a3", [0, -13, -14, 0, -1, 13, 23]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [14, -13, -14, 1, 0, 0, -12]);
    design.addPosition("g2", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("f2", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("e2", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("d2", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("c2", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("b2", [14, -13, -14, 1, -1, 13, -12]);
    design.addPosition("a2", [0, -13, -14, 0, -1, 13, 11]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, -13, -14, 1, 0, 0, -12]);
    design.addPosition("f1", [0, -13, -14, 1, -1, 0, -12]);
    design.addPosition("e1", [0, -13, -14, 1, -1, 0, -12]);
    design.addPosition("d1", [0, -13, -14, 1, -1, 0, -12]);
    design.addPosition("c1", [0, -13, -14, 1, -1, 0, -12]);
    design.addPosition("b1", [0, -13, -14, 1, -1, 0, -12]);
    design.addPosition("a1", [0, -13, -14, 0, -1, 0, -1]);

    design.addZone("board-zone", 2, [0, 13, 1, 26, 14, 2, 39, 27, 15, 3, 52, 40, 28, 16, 4, 65, 53, 41, 29, 17, 5, 78, 66, 54, 42, 30, 18, 6, 79, 67, 55, 43, 31, 19, 92, 80, 68, 56, 44, 32, 20, 93, 81, 69, 57, 45, 33, 106, 94, 82, 70, 58, 46, 34, 107, 95, 83, 71, 59, 47, 120, 108, 96, 84, 72, 60, 48, 121, 109, 97, 85, 73, 61, 134, 122, 110, 98, 86, 74, 62, 135, 123, 111, 99, 87, 75, 148, 136, 124, 112, 100, 88, 76, 149, 137, 125, 113, 101, 89, 162, 150, 138, 126, 114, 102, 90, 163, 151, 139, 127, 115, 103, 164, 152, 140, 128, 116, 165, 153, 141, 129, 166, 154, 142, 167, 155, 168]);
    design.addZone("board-zone", 1, [0, 13, 1, 26, 14, 2, 39, 27, 15, 3, 52, 40, 28, 16, 4, 65, 53, 41, 29, 17, 5, 78, 66, 54, 42, 30, 18, 6, 79, 67, 55, 43, 31, 19, 92, 80, 68, 56, 44, 32, 20, 93, 81, 69, 57, 45, 33, 106, 94, 82, 70, 58, 46, 34, 107, 95, 83, 71, 59, 47, 120, 108, 96, 84, 72, 60, 48, 121, 109, 97, 85, 73, 61, 134, 122, 110, 98, 86, 74, 62, 135, 123, 111, 99, 87, 75, 148, 136, 124, 112, 100, 88, 76, 149, 137, 125, 113, 101, 89, 162, 150, 138, 126, 114, 102, 90, 163, 151, 139, 127, 115, 103, 164, 152, 140, 128, 116, 165, 153, 141, 129, 166, 154, 142, 167, 155, 168]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager.js
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	38);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager.js
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	31);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager.js
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	24);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager.js
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	17);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager.js
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	10);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_true);	// navigate - mod in mindsports-manager.js
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	21);	// position
    design.addCommand(1, ZRF.PARAM,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	11);
    design.addCommand(1, ZRF.LITERAL,	1);	// Tile
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-12);
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// placestone-type
    design.addPriority(1);			// placetile-type
    design.addPriority(2);			// movement-type

    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [2, 0, 4, 1, 5, 3], 0);
    design.addMove(0, 1, [168, 1, 6], 2);

    design.addPiece("Tile", 1);
    design.addDrop(1, 0, [2, 0, 4, 1, 5, 3], 1);

    design.setup("Red", "Stone", 66);
    design.setup("Red", "Stone", 95);
    design.setup("Red", "Stone", 44);
    design.setup("Red", "Stone", 33);
    design.setup("Red", "Stone", 113);
    design.setup("Red", "Stone", 153);
    design.reserve("Red", "Stone", 0);
    design.reserve("Red", "Tile", 200);
    design.setup("Blue", "Stone", 15);
    design.setup("Blue", "Stone", 55);
    design.setup("Blue", "Stone", 135);
    design.setup("Blue", "Stone", 124);
    design.setup("Blue", "Stone", 73);
    design.setup("Blue", "Stone", 102);
    design.reserve("Blue", "Stone", 0);
    design.reserve("Blue", "Tile", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("RedStone", "Red Stone");
    view.defPiece("BlueStone", "Blue Stone");
    view.defPiece("RedTile", "Red Tile");
    view.defPiece("BlueTile", "Blue Tile");
 
    view.defPosition("m13", 201, 6, 29, 32);
    view.defPosition("l13", 230, 22, 29, 32);
    view.defPosition("k13", 259, 38, 29, 32);
    view.defPosition("j13", 288, 54, 29, 32);
    view.defPosition("i13", 317, 70, 29, 32);
    view.defPosition("h13", 346, 86, 29, 32);
    view.defPosition("g13", 375, 102, 29, 32);
    view.defPosition("f13", 404, 118, 29, 32);
    view.defPosition("e13", 433, 134, 29, 32);
    view.defPosition("d13", 462, 150, 29, 32);
    view.defPosition("c13", 491, 166, 29, 32);
    view.defPosition("b13", 520, 182, 29, 32);
    view.defPosition("a13", 549, 198, 29, 32);
    view.defPosition("m12", 172, 22, 29, 32);
    view.defPosition("l12", 201, 38, 29, 32);
    view.defPosition("k12", 230, 54, 29, 32);
    view.defPosition("j12", 259, 70, 29, 32);
    view.defPosition("i12", 288, 86, 29, 32);
    view.defPosition("h12", 317, 102, 29, 32);
    view.defPosition("g12", 346, 118, 29, 32);
    view.defPosition("f12", 375, 134, 29, 32);
    view.defPosition("e12", 404, 150, 29, 32);
    view.defPosition("d12", 433, 166, 29, 32);
    view.defPosition("c12", 462, 182, 29, 32);
    view.defPosition("b12", 491, 198, 29, 32);
    view.defPosition("a12", 520, 214, 29, 32);
    view.defPosition("m11", 143, 38, 29, 32);
    view.defPosition("l11", 172, 54, 29, 32);
    view.defPosition("k11", 201, 70, 29, 32);
    view.defPosition("j11", 230, 86, 29, 32);
    view.defPosition("i11", 259, 102, 29, 32);
    view.defPosition("h11", 288, 118, 29, 32);
    view.defPosition("g11", 317, 134, 29, 32);
    view.defPosition("f11", 346, 150, 29, 32);
    view.defPosition("e11", 375, 166, 29, 32);
    view.defPosition("d11", 404, 182, 29, 32);
    view.defPosition("c11", 433, 198, 29, 32);
    view.defPosition("b11", 462, 214, 29, 32);
    view.defPosition("a11", 491, 230, 29, 32);
    view.defPosition("m10", 114, 54, 29, 32);
    view.defPosition("l10", 143, 70, 29, 32);
    view.defPosition("k10", 172, 86, 29, 32);
    view.defPosition("j10", 201, 102, 29, 32);
    view.defPosition("i10", 230, 118, 29, 32);
    view.defPosition("h10", 259, 134, 29, 32);
    view.defPosition("g10", 288, 150, 29, 32);
    view.defPosition("f10", 317, 166, 29, 32);
    view.defPosition("e10", 346, 182, 29, 32);
    view.defPosition("d10", 375, 198, 29, 32);
    view.defPosition("c10", 404, 214, 29, 32);
    view.defPosition("b10", 433, 230, 29, 32);
    view.defPosition("a10", 462, 246, 29, 32);
    view.defPosition("m9", 85, 70, 29, 32);
    view.defPosition("l9", 114, 86, 29, 32);
    view.defPosition("k9", 143, 102, 29, 32);
    view.defPosition("j9", 172, 118, 29, 32);
    view.defPosition("i9", 201, 134, 29, 32);
    view.defPosition("h9", 230, 150, 29, 32);
    view.defPosition("g9", 259, 166, 29, 32);
    view.defPosition("f9", 288, 182, 29, 32);
    view.defPosition("e9", 317, 198, 29, 32);
    view.defPosition("d9", 346, 214, 29, 32);
    view.defPosition("c9", 375, 230, 29, 32);
    view.defPosition("b9", 404, 246, 29, 32);
    view.defPosition("a9", 433, 262, 29, 32);
    view.defPosition("m8", 56, 86, 29, 32);
    view.defPosition("l8", 85, 102, 29, 32);
    view.defPosition("k8", 114, 118, 29, 32);
    view.defPosition("j8", 143, 134, 29, 32);
    view.defPosition("i8", 172, 150, 29, 32);
    view.defPosition("h8", 201, 166, 29, 32);
    view.defPosition("g8", 230, 182, 29, 32);
    view.defPosition("f8", 259, 198, 29, 32);
    view.defPosition("e8", 288, 214, 29, 32);
    view.defPosition("d8", 317, 230, 29, 32);
    view.defPosition("c8", 346, 246, 29, 32);
    view.defPosition("b8", 375, 262, 29, 32);
    view.defPosition("a8", 404, 278, 29, 32);
    view.defPosition("m7", 27, 102, 29, 32);
    view.defPosition("l7", 56, 118, 29, 32);
    view.defPosition("k7", 85, 134, 29, 32);
    view.defPosition("j7", 114, 150, 29, 32);
    view.defPosition("i7", 143, 166, 29, 32);
    view.defPosition("h7", 172, 182, 29, 32);
    view.defPosition("g7", 201, 198, 29, 32);
    view.defPosition("f7", 230, 214, 29, 32);
    view.defPosition("e7", 259, 230, 29, 32);
    view.defPosition("d7", 288, 246, 29, 32);
    view.defPosition("c7", 317, 262, 29, 32);
    view.defPosition("b7", 346, 278, 29, 32);
    view.defPosition("a7", 375, 294, 29, 32);
    view.defPosition("m6", -2, 118, 29, 32);
    view.defPosition("l6", 27, 134, 29, 32);
    view.defPosition("k6", 56, 150, 29, 32);
    view.defPosition("j6", 85, 166, 29, 32);
    view.defPosition("i6", 114, 182, 29, 32);
    view.defPosition("h6", 143, 198, 29, 32);
    view.defPosition("g6", 172, 214, 29, 32);
    view.defPosition("f6", 201, 230, 29, 32);
    view.defPosition("e6", 230, 246, 29, 32);
    view.defPosition("d6", 259, 262, 29, 32);
    view.defPosition("c6", 288, 278, 29, 32);
    view.defPosition("b6", 317, 294, 29, 32);
    view.defPosition("a6", 346, 310, 29, 32);
    view.defPosition("m5", -31, 134, 29, 32);
    view.defPosition("l5", -2, 150, 29, 32);
    view.defPosition("k5", 27, 166, 29, 32);
    view.defPosition("j5", 56, 182, 29, 32);
    view.defPosition("i5", 85, 198, 29, 32);
    view.defPosition("h5", 114, 214, 29, 32);
    view.defPosition("g5", 143, 230, 29, 32);
    view.defPosition("f5", 172, 246, 29, 32);
    view.defPosition("e5", 201, 262, 29, 32);
    view.defPosition("d5", 230, 278, 29, 32);
    view.defPosition("c5", 259, 294, 29, 32);
    view.defPosition("b5", 288, 310, 29, 32);
    view.defPosition("a5", 317, 326, 29, 32);
    view.defPosition("m4", -60, 150, 29, 32);
    view.defPosition("l4", -31, 166, 29, 32);
    view.defPosition("k4", -2, 182, 29, 32);
    view.defPosition("j4", 27, 198, 29, 32);
    view.defPosition("i4", 56, 214, 29, 32);
    view.defPosition("h4", 85, 230, 29, 32);
    view.defPosition("g4", 114, 246, 29, 32);
    view.defPosition("f4", 143, 262, 29, 32);
    view.defPosition("e4", 172, 278, 29, 32);
    view.defPosition("d4", 201, 294, 29, 32);
    view.defPosition("c4", 230, 310, 29, 32);
    view.defPosition("b4", 259, 326, 29, 32);
    view.defPosition("a4", 288, 342, 29, 32);
    view.defPosition("m3", -89, 166, 29, 32);
    view.defPosition("l3", -60, 182, 29, 32);
    view.defPosition("k3", -31, 198, 29, 32);
    view.defPosition("j3", -2, 214, 29, 32);
    view.defPosition("i3", 27, 230, 29, 32);
    view.defPosition("h3", 56, 246, 29, 32);
    view.defPosition("g3", 85, 262, 29, 32);
    view.defPosition("f3", 114, 278, 29, 32);
    view.defPosition("e3", 143, 294, 29, 32);
    view.defPosition("d3", 172, 310, 29, 32);
    view.defPosition("c3", 201, 326, 29, 32);
    view.defPosition("b3", 230, 342, 29, 32);
    view.defPosition("a3", 259, 358, 29, 32);
    view.defPosition("m2", -118, 182, 29, 32);
    view.defPosition("l2", -89, 198, 29, 32);
    view.defPosition("k2", -60, 214, 29, 32);
    view.defPosition("j2", -31, 230, 29, 32);
    view.defPosition("i2", -2, 246, 29, 32);
    view.defPosition("h2", 27, 262, 29, 32);
    view.defPosition("g2", 56, 278, 29, 32);
    view.defPosition("f2", 85, 294, 29, 32);
    view.defPosition("e2", 114, 310, 29, 32);
    view.defPosition("d2", 143, 326, 29, 32);
    view.defPosition("c2", 172, 342, 29, 32);
    view.defPosition("b2", 201, 358, 29, 32);
    view.defPosition("a2", 230, 374, 29, 32);
    view.defPosition("m1", -147, 198, 29, 32);
    view.defPosition("l1", -118, 214, 29, 32);
    view.defPosition("k1", -89, 230, 29, 32);
    view.defPosition("j1", -60, 246, 29, 32);
    view.defPosition("i1", -31, 262, 29, 32);
    view.defPosition("h1", -2, 278, 29, 32);
    view.defPosition("g1", 27, 294, 29, 32);
    view.defPosition("f1", 56, 310, 29, 32);
    view.defPosition("e1", 85, 326, 29, 32);
    view.defPosition("d1", 114, 342, 29, 32);
    view.defPosition("c1", 143, 358, 29, 32);
    view.defPosition("b1", 172, 374, 29, 32);
    view.defPosition("a1", 201, 390, 29, 32);
}
