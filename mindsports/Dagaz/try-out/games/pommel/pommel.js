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
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-blink", "true");
    design.checkVersion("pommel-extension", "true");
    design.checkVersion("international-extension", "true");
    design.checkVersion("pommel-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [2, 4, 0, 5, 1, 3]);
    design.addPlayer("Black", [2, 4, 0, 5, 1, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f9", [7, 0, 0, 1, 6, 0]);
    design.addPosition("g9", [7, 0, 0, 0, 6, -1]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d8", [7, 0, 0, 1, 6, 0]);
    design.addPosition("e8", [7, -6, 0, 1, 6, -1]);
    design.addPosition("f8", [7, -6, -7, 1, 6, -1]);
    design.addPosition("g8", [7, 0, -7, 0, 6, -1]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b7", [7, 0, 0, 1, 6, 0]);
    design.addPosition("c7", [7, -6, 0, 1, 6, -1]);
    design.addPosition("d7", [7, -6, -7, 1, 6, -1]);
    design.addPosition("e7", [7, -6, -7, 1, 6, -1]);
    design.addPosition("f7", [7, -6, -7, 1, 6, -1]);
    design.addPosition("g7", [7, 0, -7, 0, 6, -1]);
    design.addPosition("a6", [7, -6, 0, 1, 0, 0]);
    design.addPosition("b6", [7, -6, -7, 1, 6, -1]);
    design.addPosition("c6", [7, -6, -7, 1, 6, -1]);
    design.addPosition("d6", [7, -6, -7, 1, 6, -1]);
    design.addPosition("e6", [7, -6, -7, 1, 6, -1]);
    design.addPosition("f6", [7, -6, -7, 1, 6, -1]);
    design.addPosition("g6", [7, 0, -7, 0, 6, -1]);
    design.addPosition("a5", [7, -6, -7, 1, 0, 0]);
    design.addPosition("b5", [7, -6, -7, 1, 6, -1]);
    design.addPosition("c5", [7, -6, -7, 1, 6, -1]);
    design.addPosition("d5", [7, -6, -7, 1, 6, -1]);
    design.addPosition("e5", [7, -6, -7, 1, 6, -1]);
    design.addPosition("f5", [7, -6, -7, 1, 6, -1]);
    design.addPosition("g5", [7, 0, -7, 0, 6, -1]);
    design.addPosition("a4", [7, -6, -7, 1, 0, 0]);
    design.addPosition("b4", [7, -6, -7, 1, 6, -1]);
    design.addPosition("c4", [7, -6, -7, 1, 6, -1]);
    design.addPosition("d4", [7, -6, -7, 1, 6, -1]);
    design.addPosition("e4", [7, -6, -7, 1, 6, -1]);
    design.addPosition("f4", [7, -6, -7, 1, 6, -1]);
    design.addPosition("g4", [0, 0, -7, 0, 6, -1]);
    design.addPosition("a3", [7, -6, -7, 1, 0, 0]);
    design.addPosition("b3", [7, -6, -7, 1, 6, -1]);
    design.addPosition("c3", [7, -6, -7, 1, 6, -1]);
    design.addPosition("d3", [7, -6, -7, 1, 6, -1]);
    design.addPosition("e3", [0, -6, -7, 1, 6, -1]);
    design.addPosition("f3", [0, -6, -7, 0, 0, -1]);
    design.addPosition("g3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a2", [7, -6, -7, 1, 0, 0]);
    design.addPosition("b2", [7, -6, -7, 1, 6, -1]);
    design.addPosition("c2", [0, -6, -7, 1, 6, -1]);
    design.addPosition("d2", [0, -6, -7, 0, 0, -1]);
    design.addPosition("e2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a1", [0, -6, -7, 1, 0, 0]);
    design.addPosition("b1", [0, -6, -7, 0, 0, -1]);
    design.addPosition("c1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);

    design.addZone("promotion-zone", 1, [15, 10, 5, 21, 16, 11, 6]);
    design.addZone("promotion-zone", 2, [56, 51, 46, 41, 57, 52, 47]);
    design.addZone("board-zone", 1, [15, 10, 5, 21, 16, 11, 6, 22, 17, 12, 28, 23, 18, 13, 29, 24, 19, 35, 30, 25, 20, 36, 31, 26, 42, 37, 32, 27, 43, 38, 33, 49, 44, 39, 34, 50, 45, 40, 56, 51, 46, 41, 57, 52, 47]);
    design.addZone("board-zone", 2, [15, 10, 5, 21, 16, 11, 6, 22, 17, 12, 28, 23, 18, 13, 29, 24, 19, 35, 30, 25, 20, 36, 31, 26, 42, 37, 32, 27, 43, 38, 33, 49, 44, 39, 34, 50, 45, 40, 56, 51, 46, 41, 57, 52, 47]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.MODE,	0);	// capture-type
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	26);	// capture
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	26);	// capture
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.FUNCTION,	26);	// capture
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-6);
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-5);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-5);
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	26);	// capture
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.MODE,	0);	// capture-type
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-5);
    design.addCommand(4, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	26);	// capture
    design.addCommand(4, ZRF.PARAM,	2);	// $3
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	26);	// capture
    design.addCommand(4, ZRF.PARAM,	3);	// $4
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.FUNCTION,	26);	// capture
    design.addCommand(4, ZRF.PARAM,	4);	// $5
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-6);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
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

    design.addPriority(0);			// capture-type
    design.addPriority(1);			// normal-type

    design.addPiece("Soldier", 0, 20);
    design.addMove(0, 0, [5, 5], 0);
    design.addMove(0, 0, [2, 2], 0);
    design.addMove(0, 0, [1, 1], 0);
    design.addMove(0, 0, [4, 4], 0);
    design.addMove(0, 0, [0, 0], 0);
    design.addMove(0, 0, [3, 3], 0);
    design.addMove(0, 1, [5, 5, 5, 5], 0);
    design.addMove(0, 1, [2, 2, 2, 2], 0);
    design.addMove(0, 1, [1, 1, 1, 1], 0);
    design.addMove(0, 1, [4, 4, 4, 4], 0);
    design.addMove(0, 1, [0, 0, 0, 0], 0);
    design.addMove(0, 1, [3, 3, 3, 3], 0);
    design.addMove(0, 2, [5, 5], 1);
    design.addMove(0, 2, [2, 2], 1);
    design.addMove(0, 2, [1, 1], 1);

    design.addPiece("Captain", 1, 100);
    design.addMove(1, 3, [5, 5, 5], 0);
    design.addMove(1, 3, [2, 2, 2], 0);
    design.addMove(1, 3, [1, 1, 1], 0);
    design.addMove(1, 3, [4, 4, 4], 0);
    design.addMove(1, 3, [0, 0, 0], 0);
    design.addMove(1, 3, [3, 3, 3], 0);
    design.addMove(1, 4, [5, 5, 5, 5, 5], 0);
    design.addMove(1, 4, [2, 2, 2, 2, 2], 0);
    design.addMove(1, 4, [1, 1, 1, 1, 1], 0);
    design.addMove(1, 4, [4, 4, 4, 4, 4], 0);
    design.addMove(1, 4, [0, 0, 0, 0, 0], 0);
    design.addMove(1, 4, [3, 3, 3, 3, 3], 0);
    design.addMove(1, 5, [5, 5], 1);
    design.addMove(1, 5, [2, 2], 1);
    design.addMove(1, 5, [1, 1], 1);
    design.addMove(1, 5, [4, 4], 1);
    design.addMove(1, 5, [0, 0], 1);
    design.addMove(1, 5, [3, 3], 1);

    design.setup("White", "Soldier", 49);
    design.setup("White", "Soldier", 44);
    design.setup("White", "Soldier", 39);
    design.setup("White", "Soldier", 34);
    design.setup("White", "Soldier", 50);
    design.setup("White", "Soldier", 45);
    design.setup("White", "Soldier", 40);
    design.setup("White", "Soldier", 56);
    design.setup("White", "Soldier", 51);
    design.setup("White", "Soldier", 46);
    design.setup("White", "Soldier", 41);
    design.setup("White", "Soldier", 57);
    design.setup("White", "Soldier", 52);
    design.setup("White", "Soldier", 47);
    design.setup("Black", "Soldier", 15);
    design.setup("Black", "Soldier", 10);
    design.setup("Black", "Soldier", 5);
    design.setup("Black", "Soldier", 21);
    design.setup("Black", "Soldier", 16);
    design.setup("Black", "Soldier", 11);
    design.setup("Black", "Soldier", 6);
    design.setup("Black", "Soldier", 22);
    design.setup("Black", "Soldier", 17);
    design.setup("Black", "Soldier", 12);
    design.setup("Black", "Soldier", 28);
    design.setup("Black", "Soldier", 23);
    design.setup("Black", "Soldier", 18);
    design.setup("Black", "Soldier", 13);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteSoldier", "White Soldier");
    view.defPiece("BlackSoldier", "Black Soldier");
    view.defPiece("WhiteCaptain", "White Captain");
    view.defPiece("BlackCaptain", "Black Captain");
 
    view.defPosition("a9", 76, -60, 40, 46);
    view.defPosition("b9", 116, -37, 40, 46);
    view.defPosition("c9", 156, -14, 40, 46);
    view.defPosition("d9", 196, 9, 40, 46);
    view.defPosition("e9", 236, 32, 40, 46);
    view.defPosition("f9", 276, 55, 40, 46);
    view.defPosition("g9", 316, 78, 40, 46);
    view.defPosition("a8", 76, -14, 40, 46);
    view.defPosition("b8", 116, 9, 40, 46);
    view.defPosition("c8", 156, 32, 40, 46);
    view.defPosition("d8", 196, 55, 40, 46);
    view.defPosition("e8", 236, 78, 40, 46);
    view.defPosition("f8", 276, 101, 40, 46);
    view.defPosition("g8", 316, 124, 40, 46);
    view.defPosition("a7", 76, 32, 40, 46);
    view.defPosition("b7", 116, 55, 40, 46);
    view.defPosition("c7", 156, 78, 40, 46);
    view.defPosition("d7", 196, 101, 40, 46);
    view.defPosition("e7", 236, 124, 40, 46);
    view.defPosition("f7", 276, 147, 40, 46);
    view.defPosition("g7", 316, 170, 40, 46);
    view.defPosition("a6", 76, 78, 40, 46);
    view.defPosition("b6", 116, 101, 40, 46);
    view.defPosition("c6", 156, 124, 40, 46);
    view.defPosition("d6", 196, 147, 40, 46);
    view.defPosition("e6", 236, 170, 40, 46);
    view.defPosition("f6", 276, 193, 40, 46);
    view.defPosition("g6", 316, 216, 40, 46);
    view.defPosition("a5", 76, 124, 40, 46);
    view.defPosition("b5", 116, 147, 40, 46);
    view.defPosition("c5", 156, 170, 40, 46);
    view.defPosition("d5", 196, 193, 40, 46);
    view.defPosition("e5", 236, 216, 40, 46);
    view.defPosition("f5", 276, 239, 40, 46);
    view.defPosition("g5", 316, 262, 40, 46);
    view.defPosition("a4", 76, 170, 40, 46);
    view.defPosition("b4", 116, 193, 40, 46);
    view.defPosition("c4", 156, 216, 40, 46);
    view.defPosition("d4", 196, 239, 40, 46);
    view.defPosition("e4", 236, 262, 40, 46);
    view.defPosition("f4", 276, 285, 40, 46);
    view.defPosition("g4", 316, 308, 40, 46);
    view.defPosition("a3", 76, 216, 40, 46);
    view.defPosition("b3", 116, 239, 40, 46);
    view.defPosition("c3", 156, 262, 40, 46);
    view.defPosition("d3", 196, 285, 40, 46);
    view.defPosition("e3", 236, 308, 40, 46);
    view.defPosition("f3", 276, 331, 40, 46);
    view.defPosition("g3", 316, 354, 40, 46);
    view.defPosition("a2", 76, 262, 40, 46);
    view.defPosition("b2", 116, 285, 40, 46);
    view.defPosition("c2", 156, 308, 40, 46);
    view.defPosition("d2", 196, 331, 40, 46);
    view.defPosition("e2", 236, 354, 40, 46);
    view.defPosition("f2", 276, 377, 40, 46);
    view.defPosition("g2", 316, 400, 40, 46);
    view.defPosition("a1", 76, 308, 40, 46);
    view.defPosition("b1", 116, 331, 40, 46);
    view.defPosition("c1", 156, 354, 40, 46);
    view.defPosition("d1", 196, 377, 40, 46);
    view.defPosition("e1", 236, 400, 40, 46);
    view.defPosition("f1", 276, 423, 40, 46);
    view.defPosition("g1", 316, 446, 40, 46);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
}
