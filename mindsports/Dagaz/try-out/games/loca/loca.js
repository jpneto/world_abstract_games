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
    design.checkVersion("maximal-captures", "true");
    design.checkVersion("deferred-captures", "true");
//    design.checkVersion("advisor-wait", "5");
    design.checkVersion("international-extension", "true");
    design.checkVersion("loca-extension", "true");

    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [2, 3, 0, 1]);
    design.addPlayer("Black", [2, 3, 0, 1]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a8", [0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0]);
    design.addPosition("c8", [0, 0, 0, 0]);
    design.addPosition("d8", [0, 0, 7, 0]);
    design.addPosition("e8", [0, 0, 0, 0]);
    design.addPosition("f8", [0, 0, 0, 0]);
    design.addPosition("g8", [0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0]);
    design.addPosition("b7", [0, 0, 0, 0]);
    design.addPosition("c7", [0, 1, 7, 0]);
    design.addPosition("d7", [-7, 1, 7, -1]);
    design.addPosition("e7", [0, 0, 7, -1]);
    design.addPosition("f7", [0, 0, 0, 0]);
    design.addPosition("g7", [0, 0, 0, 0]);
    design.addPosition("a6", [0, 0, 0, 0]);
    design.addPosition("b6", [0, 1, 7, 0]);
    design.addPosition("c6", [-7, 1, 7, -1]);
    design.addPosition("d6", [-7, 1, 7, -1]);
    design.addPosition("e6", [-7, 1, 7, -1]);
    design.addPosition("f6", [0, 0, 7, -1]);
    design.addPosition("g6", [0, 0, 0, 0]);
    design.addPosition("a5", [0, 1, 7, 0]);
    design.addPosition("b5", [-7, 1, 7, -1]);
    design.addPosition("c5", [-7, 1, 7, -1]);
    design.addPosition("d5", [-7, 1, 7, -1]);
    design.addPosition("e5", [-7, 1, 7, -1]);
    design.addPosition("f5", [-7, 1, 7, -1]);
    design.addPosition("g5", [0, 0, 7, -1]);
    design.addPosition("a4", [-7, 1, 0, 0]);
    design.addPosition("b4", [-7, 1, 7, -1]);
    design.addPosition("c4", [-7, 1, 7, -1]);
    design.addPosition("d4", [-7, 1, 7, -1]);
    design.addPosition("e4", [-7, 1, 7, -1]);
    design.addPosition("f4", [-7, 1, 7, -1]);
    design.addPosition("g4", [-7, 0, 0, -1]);
    design.addPosition("a3", [0, 0, 0, 0]);
    design.addPosition("b3", [-7, 1, 0, 0]);
    design.addPosition("c3", [-7, 1, 7, -1]);
    design.addPosition("d3", [-7, 1, 7, -1]);
    design.addPosition("e3", [-7, 1, 7, -1]);
    design.addPosition("f3", [-7, 0, 0, -1]);
    design.addPosition("g3", [0, 0, 0, 0]);
    design.addPosition("a2", [0, 0, 0, 0]);
    design.addPosition("b2", [0, 0, 0, 0]);
    design.addPosition("c2", [-7, 1, 0, 0]);
    design.addPosition("d2", [-7, 1, 7, -1]);
    design.addPosition("e2", [-7, 0, 0, -1]);
    design.addPosition("f2", [0, 0, 0, 0]);
    design.addPosition("g2", [0, 0, 0, 0]);
    design.addPosition("a1", [0, 0, 0, 0]);
    design.addPosition("b1", [0, 0, 0, 0]);
    design.addPosition("c1", [0, 0, 0, 0]);
    design.addPosition("d1", [-7, 0, 0, 0]);
    design.addPosition("e1", [0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0]);

    design.addZone("promotion", 1, [21, 15, 9, 3]);
    design.addZone("promotion", 2, [52, 46, 40, 34]);
    design.addZone("board-zone", 1, [21, 15, 9, 3, 28, 22, 16, 10, 29, 23, 17, 11, 36, 30, 24, 18, 37, 31, 25, 19, 44, 38, 32, 26, 45, 39, 33, 27, 52, 46, 40, 34]);
    design.addZone("board-zone", 2, [21, 15, 9, 3, 28, 22, 16, 10, 29, 23, 17, 11, 36, 30, 24, 18, 37, 31, 25, 19, 44, 38, 32, 26, 45, 39, 33, 27, 52, 46, 40, 34]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	13);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.FUNCTION,	4);	// last-from?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-8);
    design.addCommand(0, ZRF.JUMP,	9);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-5);
    design.addCommand(0, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	18);
    design.addCommand(0, ZRF.FUNCTION,	6);	// mark
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	5);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-6);
    design.addCommand(0, ZRF.FUNCTION,	26);	// capture
    design.addCommand(0, ZRF.FUNCTION,	7);	// back
    design.addCommand(0, ZRF.FORK,	4);
    design.addCommand(0, ZRF.MODE,	0);	// jump-type
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	6);	// $7
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-19);
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// jump-type
    design.addPriority(1);			// normal-type

    design.addPiece("Man", 0, 20);
    design.addMove(0, 0, [3, 3, 3, 3, 3, 3, 3], 0);
    design.addMove(0, 0, [0, 0, 0, 0, 0, 0, 0], 0);
    design.addMove(0, 1, [3], 1);
    design.addMove(0, 1, [0], 1);

    design.addPiece("King", 1, 50);
    design.addMove(1, 0, [3, 3, 3, 3, 3, 3, 3], 0);
    design.addMove(1, 0, [0, 0, 0, 0, 0, 0, 0], 0);
    design.addMove(1, 0, [2, 2, 2, 2, 2, 2, 2], 0);
    design.addMove(1, 0, [1, 1, 1, 1, 1, 1, 1], 0);
    design.addMove(1, 1, [3], 1);
    design.addMove(1, 1, [0], 1);
    design.addMove(1, 1, [2], 1);
    design.addMove(1, 1, [1], 1);

    design.setup("Black", "Man", 21);
    design.setup("Black", "Man", 15);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 3);
    design.setup("Black", "Man", 28);
    design.setup("Black", "Man", 22);
    design.setup("Black", "Man", 16);
    design.setup("Black", "Man", 10);
    design.setup("Black", "Man", 29);
    design.setup("Black", "Man", 23);
    design.setup("Black", "Man", 17);
    design.setup("Black", "Man", 11);
    design.setup("White", "Man", 44);
    design.setup("White", "Man", 38);
    design.setup("White", "Man", 32);
    design.setup("White", "Man", 26);
    design.setup("White", "Man", 45);
    design.setup("White", "Man", 39);
    design.setup("White", "Man", 33);
    design.setup("White", "Man", 27);
    design.setup("White", "Man", 52);
    design.setup("White", "Man", 46);
    design.setup("White", "Man", 40);
    design.setup("White", "Man", 34);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("a8", 216, -138, 50, 50);
    view.defPosition("b8", 266, -88, 50, 50);
    view.defPosition("c8", 316, -38, 50, 50);
    view.defPosition("d8", 366, 12, 50, 50);
    view.defPosition("e8", 416, 62, 50, 50);
    view.defPosition("f8", 466, 112, 50, 50);
    view.defPosition("g8", 516, 162, 50, 50);
    view.defPosition("a7", 166, -88, 50, 50);
    view.defPosition("b7", 216, -38, 50, 50);
    view.defPosition("c7", 266, 12, 50, 50);
    view.defPosition("d7", 316, 62, 50, 50);
    view.defPosition("e7", 366, 112, 50, 50);
    view.defPosition("f7", 416, 162, 50, 50);
    view.defPosition("g7", 466, 212, 50, 50);
    view.defPosition("a6", 116, -38, 50, 50);
    view.defPosition("b6", 166, 12, 50, 50);
    view.defPosition("c6", 216, 62, 50, 50);
    view.defPosition("d6", 266, 112, 50, 50);
    view.defPosition("e6", 316, 162, 50, 50);
    view.defPosition("f6", 366, 212, 50, 50);
    view.defPosition("g6", 416, 262, 50, 50);
    view.defPosition("a5", 66, 12, 50, 50);
    view.defPosition("b5", 116, 62, 50, 50);
    view.defPosition("c5", 166, 112, 50, 50);
    view.defPosition("d5", 216, 162, 50, 50);
    view.defPosition("e5", 266, 212, 50, 50);
    view.defPosition("f5", 316, 262, 50, 50);
    view.defPosition("g5", 366, 312, 50, 50);
    view.defPosition("a4", 16, 62, 50, 50);
    view.defPosition("b4", 66, 112, 50, 50);
    view.defPosition("c4", 116, 162, 50, 50);
    view.defPosition("d4", 166, 212, 50, 50);
    view.defPosition("e4", 216, 262, 50, 50);
    view.defPosition("f4", 266, 312, 50, 50);
    view.defPosition("g4", 316, 362, 50, 50);
    view.defPosition("a3", -34, 112, 50, 50);
    view.defPosition("b3", 16, 162, 50, 50);
    view.defPosition("c3", 66, 212, 50, 50);
    view.defPosition("d3", 116, 262, 50, 50);
    view.defPosition("e3", 166, 312, 50, 50);
    view.defPosition("f3", 216, 362, 50, 50);
    view.defPosition("g3", 266, 412, 50, 50);
    view.defPosition("a2", -84, 162, 50, 50);
    view.defPosition("b2", -34, 212, 50, 50);
    view.defPosition("c2", 16, 262, 50, 50);
    view.defPosition("d2", 66, 312, 50, 50);
    view.defPosition("e2", 116, 362, 50, 50);
    view.defPosition("f2", 166, 412, 50, 50);
    view.defPosition("g2", 216, 462, 50, 50);
    view.defPosition("a1", -134, 212, 50, 50);
    view.defPosition("b1", -84, 262, 50, 50);
    view.defPosition("c1", -34, 312, 50, 50);
    view.defPosition("d1", 16, 362, 50, 50);
    view.defPosition("e1", 66, 412, 50, 50);
    view.defPosition("f1", 116, 462, 50, 50);
    view.defPosition("g1", 166, 512, 50, 50);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
}
