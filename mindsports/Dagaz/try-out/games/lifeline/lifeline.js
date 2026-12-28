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
    design.checkVersion("show-captures", "false");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("lifeline-invariant", "true");
    design.checkVersion("ko", "immediate");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Black", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [1]);			//	0	Black setup
    design.addTurn(1, [1]);			//	1	Black setup
    design.addTurn(2, [1,2]);		//	2	White setup/swap
    design.addTurn(2, [1]);			//	3	White setup
    design.repeatMark();
    design.addTurn(1, [0]);			//	4	Black normal
    design.addTurn(2, [0]);			//	5	White normal


    design.addPosition("m13", [14, 0, 0, 1, 0, 13]);
    design.addPosition("l13", [14, 0, 0, 1, -1, 13]);
    design.addPosition("k13", [14, 0, 0, 1, -1, 13]);
    design.addPosition("j13", [14, 0, 0, 1, -1, 13]);
    design.addPosition("i13", [14, 0, 0, 1, -1, 13]);
    design.addPosition("h13", [14, 0, 0, 1, -1, 13]);
    design.addPosition("g13", [14, 0, 0, 0, -1, 13]);
    design.addPosition("f13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m12", [14, -13, 0, 1, 0, 13]);
    design.addPosition("l12", [14, -13, -14, 1, -1, 13]);
    design.addPosition("k12", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j12", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i12", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h12", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g12", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f12", [14, 0, -14, 0, -1, 13]);
    design.addPosition("e12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m11", [14, -13, 0, 1, 0, 13]);
    design.addPosition("l11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("k11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e11", [14, 0, -14, 0, -1, 13]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m10", [14, -13, 0, 1, 0, 13]);
    design.addPosition("l10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("k10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d10", [14, 0, -14, 0, -1, 13]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m9", [14, -13, 0, 1, 0, 13]);
    design.addPosition("l9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("k9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c9", [14, 0, -14, 0, -1, 13]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m8", [14, -13, 0, 1, 0, 13]);
    design.addPosition("l8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("k8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b8", [14, 0, -14, 0, -1, 13]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m7", [14, -13, 0, 1, 0, 0]);
    design.addPosition("l7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("k7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a7", [0, 0, -14, 0, -1, 13]);
    design.addPosition("m6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l6", [14, -13, -14, 1, 0, 0]);
    design.addPosition("k6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a6", [0, -13, -14, 0, -1, 13]);
    design.addPosition("m5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k5", [14, -13, -14, 1, 0, 0]);
    design.addPosition("j5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a5", [0, -13, -14, 0, -1, 13]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [14, -13, -14, 1, 0, 0]);
    design.addPosition("i4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a4", [0, -13, -14, 0, -1, 13]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [14, -13, -14, 1, 0, 0]);
    design.addPosition("h3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a3", [0, -13, -14, 0, -1, 13]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [14, -13, -14, 1, 0, 0]);
    design.addPosition("g2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a2", [0, -13, -14, 0, -1, 13]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, -13, -14, 1, 0, 0]);
    design.addPosition("f1", [0, -13, -14, 1, -1, 0]);
    design.addPosition("e1", [0, -13, -14, 1, -1, 0]);
    design.addPosition("d1", [0, -13, -14, 1, -1, 0]);
    design.addPosition("c1", [0, -13, -14, 1, -1, 0]);
    design.addPosition("b1", [0, -13, -14, 1, -1, 0]);
    design.addPosition("a1", [0, -13, -14, 0, -1, 0]);

    design.addZone("board-zone", 2, [0, 13, 1, 26, 14, 2, 39, 27, 15, 3, 52, 40, 28, 16, 4, 65, 53, 41, 29, 17, 5, 78, 66, 54, 42, 30, 18, 6, 79, 67, 55, 43, 31, 19, 92, 80, 68, 56, 44, 32, 20, 93, 81, 69, 57, 45, 33, 106, 94, 82, 70, 58, 46, 34, 107, 95, 83, 71, 59, 47, 120, 108, 96, 84, 72, 60, 48, 121, 109, 97, 85, 73, 61, 134, 122, 110, 98, 86, 74, 62, 135, 123, 111, 99, 87, 75, 148, 136, 124, 112, 100, 88, 76, 149, 137, 125, 113, 101, 89, 162, 150, 138, 126, 114, 102, 90, 163, 151, 139, 127, 115, 103, 164, 152, 140, 128, 116, 165, 153, 141, 129, 166, 154, 142, 167, 155, 168]);
    design.addZone("board-zone", 1, [0, 13, 1, 26, 14, 2, 39, 27, 15, 3, 52, 40, 28, 16, 4, 65, 53, 41, 29, 17, 5, 78, 66, 54, 42, 30, 18, 6, 79, 67, 55, 43, 31, 19, 92, 80, 68, 56, 44, 32, 20, 93, 81, 69, 57, 45, 33, 106, 94, 82, 70, 58, 46, 34, 107, 95, 83, 71, 59, 47, 120, 108, 96, 84, 72, 60, 48, 121, 109, 97, 85, 73, 61, 134, 122, 110, 98, 86, 74, 62, 135, 123, 111, 99, 87, 75, 148, 136, 124, 112, 100, 88, 76, 149, 137, 125, 113, 101, 89, 162, 150, 138, 126, 114, 102, 90, 163, 151, 139, 127, 115, 103, 164, 152, 140, 128, 116, 165, 153, 141, 129, 166, 154, 142, 167, 155, 168]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	43);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	35);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	27);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	19);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	11);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [2, 0, 4, 1, 5, 3], 1);
    design.addDrop(0, 2, [], 2);

//    design.reserve("Black", "Stone", 100);
//    design.reserve("White", "Stone", 100);

}

Dagaz.View.loadImg( "Ko", "images/ko.png");
Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
// don't show    view.defPiece("Ko", "Ko"); 
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("m13", 201, 8, 28, 32);
    view.defPosition("l13", 229, 24, 28, 32);
    view.defPosition("k13", 257, 40, 28, 32);
    view.defPosition("j13", 285, 56, 28, 32);
    view.defPosition("i13", 313, 72, 28, 32);
    view.defPosition("h13", 341, 88, 28, 32);
    view.defPosition("g13", 369, 104, 28, 32);
    view.defPosition("f13", 397, 120, 28, 32);
    view.defPosition("e13", 425, 136, 28, 32);
    view.defPosition("d13", 453, 152, 28, 32);
    view.defPosition("c13", 481, 168, 28, 32);
    view.defPosition("b13", 509, 184, 28, 32);
    view.defPosition("a13", 537, 200, 28, 32);
    view.defPosition("m12", 173, 24, 28, 32);
    view.defPosition("l12", 201, 40, 28, 32);
    view.defPosition("k12", 229, 56, 28, 32);
    view.defPosition("j12", 257, 72, 28, 32);
    view.defPosition("i12", 285, 88, 28, 32);
    view.defPosition("h12", 313, 104, 28, 32);
    view.defPosition("g12", 341, 120, 28, 32);
    view.defPosition("f12", 369, 136, 28, 32);
    view.defPosition("e12", 397, 152, 28, 32);
    view.defPosition("d12", 425, 168, 28, 32);
    view.defPosition("c12", 453, 184, 28, 32);
    view.defPosition("b12", 481, 200, 28, 32);
    view.defPosition("a12", 509, 216, 28, 32);
    view.defPosition("m11", 145, 40, 28, 32);
    view.defPosition("l11", 173, 56, 28, 32);
    view.defPosition("k11", 201, 72, 28, 32);
    view.defPosition("j11", 229, 88, 28, 32);
    view.defPosition("i11", 257, 104, 28, 32);
    view.defPosition("h11", 285, 120, 28, 32);
    view.defPosition("g11", 313, 136, 28, 32);
    view.defPosition("f11", 341, 152, 28, 32);
    view.defPosition("e11", 369, 168, 28, 32);
    view.defPosition("d11", 397, 184, 28, 32);
    view.defPosition("c11", 425, 200, 28, 32);
    view.defPosition("b11", 453, 216, 28, 32);
    view.defPosition("a11", 481, 232, 28, 32);
    view.defPosition("m10", 117, 56, 28, 32);
    view.defPosition("l10", 145, 72, 28, 32);
    view.defPosition("k10", 173, 88, 28, 32);
    view.defPosition("j10", 201, 104, 28, 32);
    view.defPosition("i10", 229, 120, 28, 32);
    view.defPosition("h10", 257, 136, 28, 32);
    view.defPosition("g10", 285, 152, 28, 32);
    view.defPosition("f10", 313, 168, 28, 32);
    view.defPosition("e10", 341, 184, 28, 32);
    view.defPosition("d10", 369, 200, 28, 32);
    view.defPosition("c10", 397, 216, 28, 32);
    view.defPosition("b10", 425, 232, 28, 32);
    view.defPosition("a10", 453, 248, 28, 32);
    view.defPosition("m9", 89, 72, 28, 32);
    view.defPosition("l9", 117, 88, 28, 32);
    view.defPosition("k9", 145, 104, 28, 32);
    view.defPosition("j9", 173, 120, 28, 32);
    view.defPosition("i9", 201, 136, 28, 32);
    view.defPosition("h9", 229, 152, 28, 32);
    view.defPosition("g9", 257, 168, 28, 32);
    view.defPosition("f9", 285, 184, 28, 32);
    view.defPosition("e9", 313, 200, 28, 32);
    view.defPosition("d9", 341, 216, 28, 32);
    view.defPosition("c9", 369, 232, 28, 32);
    view.defPosition("b9", 397, 248, 28, 32);
    view.defPosition("a9", 425, 264, 28, 32);
    view.defPosition("m8", 61, 88, 28, 32);
    view.defPosition("l8", 89, 104, 28, 32);
    view.defPosition("k8", 117, 120, 28, 32);
    view.defPosition("j8", 145, 136, 28, 32);
    view.defPosition("i8", 173, 152, 28, 32);
    view.defPosition("h8", 201, 168, 28, 32);
    view.defPosition("g8", 229, 184, 28, 32);
    view.defPosition("f8", 257, 200, 28, 32);
    view.defPosition("e8", 285, 216, 28, 32);
    view.defPosition("d8", 313, 232, 28, 32);
    view.defPosition("c8", 341, 248, 28, 32);
    view.defPosition("b8", 369, 264, 28, 32);
    view.defPosition("a8", 397, 280, 28, 32);
    view.defPosition("m7", 33, 104, 28, 32);
    view.defPosition("l7", 61, 120, 28, 32);
    view.defPosition("k7", 89, 136, 28, 32);
    view.defPosition("j7", 117, 152, 28, 32);
    view.defPosition("i7", 145, 168, 28, 32);
    view.defPosition("h7", 173, 184, 28, 32);
    view.defPosition("g7", 201, 200, 28, 32);
    view.defPosition("f7", 229, 216, 28, 32);
    view.defPosition("e7", 257, 232, 28, 32);
    view.defPosition("d7", 285, 248, 28, 32);
    view.defPosition("c7", 313, 264, 28, 32);
    view.defPosition("b7", 341, 280, 28, 32);
    view.defPosition("a7", 369, 296, 28, 32);
    view.defPosition("m6", 5, 120, 28, 32);
    view.defPosition("l6", 33, 136, 28, 32);
    view.defPosition("k6", 61, 152, 28, 32);
    view.defPosition("j6", 89, 168, 28, 32);
    view.defPosition("i6", 117, 184, 28, 32);
    view.defPosition("h6", 145, 200, 28, 32);
    view.defPosition("g6", 173, 216, 28, 32);
    view.defPosition("f6", 201, 232, 28, 32);
    view.defPosition("e6", 229, 248, 28, 32);
    view.defPosition("d6", 257, 264, 28, 32);
    view.defPosition("c6", 285, 280, 28, 32);
    view.defPosition("b6", 313, 296, 28, 32);
    view.defPosition("a6", 341, 312, 28, 32);
    view.defPosition("m5", -23, 136, 28, 32);
    view.defPosition("l5", 5, 152, 28, 32);
    view.defPosition("k5", 33, 168, 28, 32);
    view.defPosition("j5", 61, 184, 28, 32);
    view.defPosition("i5", 89, 200, 28, 32);
    view.defPosition("h5", 117, 216, 28, 32);
    view.defPosition("g5", 145, 232, 28, 32);
    view.defPosition("f5", 173, 248, 28, 32);
    view.defPosition("e5", 201, 264, 28, 32);
    view.defPosition("d5", 229, 280, 28, 32);
    view.defPosition("c5", 257, 296, 28, 32);
    view.defPosition("b5", 285, 312, 28, 32);
    view.defPosition("a5", 313, 328, 28, 32);
    view.defPosition("m4", -51, 152, 28, 32);
    view.defPosition("l4", -23, 168, 28, 32);
    view.defPosition("k4", 5, 184, 28, 32);
    view.defPosition("j4", 33, 200, 28, 32);
    view.defPosition("i4", 61, 216, 28, 32);
    view.defPosition("h4", 89, 232, 28, 32);
    view.defPosition("g4", 117, 248, 28, 32);
    view.defPosition("f4", 145, 264, 28, 32);
    view.defPosition("e4", 173, 280, 28, 32);
    view.defPosition("d4", 201, 296, 28, 32);
    view.defPosition("c4", 229, 312, 28, 32);
    view.defPosition("b4", 257, 328, 28, 32);
    view.defPosition("a4", 285, 344, 28, 32);
    view.defPosition("m3", -79, 168, 28, 32);
    view.defPosition("l3", -51, 184, 28, 32);
    view.defPosition("k3", -23, 200, 28, 32);
    view.defPosition("j3", 5, 216, 28, 32);
    view.defPosition("i3", 33, 232, 28, 32);
    view.defPosition("h3", 61, 248, 28, 32);
    view.defPosition("g3", 89, 264, 28, 32);
    view.defPosition("f3", 117, 280, 28, 32);
    view.defPosition("e3", 145, 296, 28, 32);
    view.defPosition("d3", 173, 312, 28, 32);
    view.defPosition("c3", 201, 328, 28, 32);
    view.defPosition("b3", 229, 344, 28, 32);
    view.defPosition("a3", 257, 360, 28, 32);
    view.defPosition("m2", -107, 184, 28, 32);
    view.defPosition("l2", -79, 200, 28, 32);
    view.defPosition("k2", -51, 216, 28, 32);
    view.defPosition("j2", -23, 232, 28, 32);
    view.defPosition("i2", 5, 248, 28, 32);
    view.defPosition("h2", 33, 264, 28, 32);
    view.defPosition("g2", 61, 280, 28, 32);
    view.defPosition("f2", 89, 296, 28, 32);
    view.defPosition("e2", 117, 312, 28, 32);
    view.defPosition("d2", 145, 328, 28, 32);
    view.defPosition("c2", 173, 344, 28, 32);
    view.defPosition("b2", 201, 360, 28, 32);
    view.defPosition("a2", 229, 376, 28, 32);
    view.defPosition("m1", -135, 200, 28, 32);
    view.defPosition("l1", -107, 216, 28, 32);
    view.defPosition("k1", -79, 232, 28, 32);
    view.defPosition("j1", -51, 248, 28, 32);
    view.defPosition("i1", -23, 264, 28, 32);
    view.defPosition("h1", 5, 280, 28, 32);
    view.defPosition("g1", 33, 296, 28, 32);
    view.defPosition("f1", 61, 312, 28, 32);
    view.defPosition("e1", 89, 328, 28, 32);
    view.defPosition("d1", 117, 344, 28, 32);
    view.defPosition("c1", 145, 360, 28, 32);
    view.defPosition("b1", 173, 376, 28, 32);
    view.defPosition("a1", 201, 392, 28, 32);
}
