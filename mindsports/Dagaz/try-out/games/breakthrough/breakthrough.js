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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("highlight-goals", "false");
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-blink", "true");
    design.checkVersion("breakthrough-invariant", "true");    design.checkVersion("breakthrough-extension", "true");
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


    design.addPosition("a9", [0, 1, 5, 0, 0, 6, 0, 0]);
    design.addPosition("b9", [-1, 1, 5, 0, 0, 6, 4, 0]);
    design.addPosition("c9", [-1, 1, 5, 0, 0, 6, 4, 0]);
    design.addPosition("d9", [-1, 1, 5, 0, 0, 6, 4, 0]);
    design.addPosition("e9", [-1, 0, 5, 0, 0, 0, 4, 0]);
    design.addPosition("a8", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b8", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c8", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d8", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e8", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a7", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b7", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c7", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d7", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e7", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a6", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b6", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c6", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d6", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e6", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a5", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b5", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c5", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d5", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e5", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a4", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b4", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c4", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d4", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e4", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a3", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b3", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c3", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d3", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e3", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a2", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b2", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c2", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d2", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e2", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a1", [0, 1, 0, -4, -5, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -4, -5, 0, 0, -6]);
    design.addPosition("c1", [-1, 1, 0, -4, -5, 0, 0, -6]);
    design.addPosition("d1", [-1, 1, 0, -4, -5, 0, 0, -6]);
    design.addPosition("e1", [-1, 0, 0, 0, -5, 0, 0, -6]);

    design.addZone("far-wall-zone", 1, [10, 11, 12, 13, 14]);
    design.addZone("far-wall-zone", 2, [30, 31, 32, 33, 34]);
    design.addZone("far-rank-zone", 1, [0, 1, 2, 3, 4]);
    design.addZone("far-rank-zone", 2, [40, 41, 42, 43, 44]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	0);	// far-wall-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	5);
    design.addCommand(0, ZRF.IN_ZONE,	0);	// far-wall-zone
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-15);
    design.addCommand(0, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(0, ZRF.IF,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	7);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-8);
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	2);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	0);	// far-wall-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-8);
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	2);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [3, 3], 0);
    design.addMove(0, 0, [7, 7], 0);
    design.addMove(0, 1, [5, 5], 0);
    design.addMove(0, 1, [6, 6], 0);
    design.addMove(0, 2, [5, 5], 0);
    design.addMove(0, 2, [6, 6], 0);
    design.addMove(0, 3, [], 1);

    design.addPiece("Bang", 1);

    design.setup("White", "Man", 35);
    design.setup("White", "Man", 36);
    design.setup("White", "Man", 37);
    design.setup("White", "Man", 38);
    design.setup("White", "Man", 39);
    design.setup("White", "Man", 40);
    design.setup("White", "Man", 41);
    design.setup("White", "Man", 42);
    design.setup("White", "Man", 43);
    design.setup("White", "Man", 44);
    design.setup("Black", "Man", 0);
    design.setup("Black", "Man", 1);
    design.setup("Black", "Man", 2);
    design.setup("Black", "Man", 3);
    design.setup("Black", "Man", 4);
    design.setup("Black", "Man", 5);
    design.setup("Black", "Man", 6);
    design.setup("Black", "Man", 7);
    design.setup("Black", "Man", 8);
    design.setup("Black", "Man", 9);

    design.goal(0, "White", "Man", [0, 1, 2, 3, 4]);
    design.goal(1, "Black", "Man", [40, 41, 42, 43, 44]);
}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteBang", "White Bang");
    view.defPiece("BlackBang", "Black Bang");
 
    view.defPosition("a9", 23, 13, 78, 44);
    view.defPosition("b9", 101, 13, 78, 44);
    view.defPosition("c9", 179, 13, 78, 44);
    view.defPosition("d9", 257, 13, 78, 44);
    view.defPosition("e9", 335, 13, 78, 44);
    view.defPosition("a8", 23, 57, 78, 44);
    view.defPosition("b8", 101, 57, 78, 44);
    view.defPosition("c8", 179, 57, 78, 44);
    view.defPosition("d8", 257, 57, 78, 44);
    view.defPosition("e8", 335, 57, 78, 44);
    view.defPosition("a7", 23, 101, 78, 44);
    view.defPosition("b7", 101, 101, 78, 44);
    view.defPosition("c7", 179, 101, 78, 44);
    view.defPosition("d7", 257, 101, 78, 44);
    view.defPosition("e7", 335, 101, 78, 44);
    view.defPosition("a6", 23, 145, 78, 44);
    view.defPosition("b6", 101, 145, 78, 44);
    view.defPosition("c6", 179, 145, 78, 44);
    view.defPosition("d6", 257, 145, 78, 44);
    view.defPosition("e6", 335, 145, 78, 44);
    view.defPosition("a5", 23, 189, 78, 44);
    view.defPosition("b5", 101, 189, 78, 44);
    view.defPosition("c5", 179, 189, 78, 44);
    view.defPosition("d5", 257, 189, 78, 44);
    view.defPosition("e5", 335, 189, 78, 44);
    view.defPosition("a4", 23, 233, 78, 44);
    view.defPosition("b4", 101, 233, 78, 44);
    view.defPosition("c4", 179, 233, 78, 44);
    view.defPosition("d4", 257, 233, 78, 44);
    view.defPosition("e4", 335, 233, 78, 44);
    view.defPosition("a3", 23, 277, 78, 44);
    view.defPosition("b3", 101, 277, 78, 44);
    view.defPosition("c3", 179, 277, 78, 44);
    view.defPosition("d3", 257, 277, 78, 44);
    view.defPosition("e3", 335, 277, 78, 44);
    view.defPosition("a2", 23, 321, 78, 44);
    view.defPosition("b2", 101, 321, 78, 44);
    view.defPosition("c2", 179, 321, 78, 44);
    view.defPosition("d2", 257, 321, 78, 44);
    view.defPosition("e2", 335, 321, 78, 44);
    view.defPosition("a1", 23, 365, 78, 44);
    view.defPosition("b1", 101, 365, 78, 44);
    view.defPosition("c1", 179, 365, 78, 44);
    view.defPosition("d1", 257, 365, 78, 44);
    view.defPosition("e1", 335, 365, 78, 44);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
}
