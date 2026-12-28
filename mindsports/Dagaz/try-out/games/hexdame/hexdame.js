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
    design.checkVersion("maximal-captures", "true");
    design.checkVersion("deferred-captures", "true");
    design.checkVersion("international-extension", "true");
    //	EvZ: added after conversion; copied from international-checkers.js
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-blink", "true");
//    design.checkVersion("advisor-wait", "5");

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


    design.addPosition("i9", [10, 0, 0, 1, 9, 0]);
    design.addPosition("h9", [10, 0, 0, 1, 9, -1]);
    design.addPosition("g9", [10, 0, 0, 1, 9, -1]);
    design.addPosition("f9", [10, 0, 0, 1, 9, -1]);
    design.addPosition("e9", [10, 0, 0, 0, 9, -1]);
    design.addPosition("d9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i8", [10, -9, 0, 1, 9, 0]);
    design.addPosition("h8", [10, -9, -10, 1, 9, -1]);
    design.addPosition("g8", [10, -9, -10, 1, 9, -1]);
    design.addPosition("f8", [10, -9, -10, 1, 9, -1]);
    design.addPosition("e8", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d8", [10, 0, -10, 0, 9, -1]);
    design.addPosition("c8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i7", [10, -9, 0, 1, 9, 0]);
    design.addPosition("h7", [10, -9, -10, 1, 9, -1]);
    design.addPosition("g7", [10, -9, -10, 1, 9, -1]);
    design.addPosition("f7", [10, -9, -10, 1, 9, -1]);
    design.addPosition("e7", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d7", [10, -9, -10, 1, 9, -1]);
    design.addPosition("c7", [10, 0, -10, 0, 9, -1]);
    design.addPosition("b7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i6", [10, -9, 0, 1, 9, 0]);
    design.addPosition("h6", [10, -9, -10, 1, 9, -1]);
    design.addPosition("g6", [10, -9, -10, 1, 9, -1]);
    design.addPosition("f6", [10, -9, -10, 1, 9, -1]);
    design.addPosition("e6", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d6", [10, -9, -10, 1, 9, -1]);
    design.addPosition("c6", [10, -9, -10, 1, 9, -1]);
    design.addPosition("b6", [10, 0, -10, 0, 9, -1]);
    design.addPosition("a6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i5", [10, -9, 0, 1, 0, 0]);
    design.addPosition("h5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("g5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("f5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("e5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("c5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("b5", [10, -9, -10, 1, 9, -1]);
    design.addPosition("a5", [0, 0, -10, 0, 9, -1]);
    design.addPosition("i4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h4", [10, -9, -10, 1, 0, 0]);
    design.addPosition("g4", [10, -9, -10, 1, 9, -1]);
    design.addPosition("f4", [10, -9, -10, 1, 9, -1]);
    design.addPosition("e4", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d4", [10, -9, -10, 1, 9, -1]);
    design.addPosition("c4", [10, -9, -10, 1, 9, -1]);
    design.addPosition("b4", [10, -9, -10, 1, 9, -1]);
    design.addPosition("a4", [0, -9, -10, 0, 9, -1]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g3", [10, -9, -10, 1, 0, 0]);
    design.addPosition("f3", [10, -9, -10, 1, 9, -1]);
    design.addPosition("e3", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d3", [10, -9, -10, 1, 9, -1]);
    design.addPosition("c3", [10, -9, -10, 1, 9, -1]);
    design.addPosition("b3", [10, -9, -10, 1, 9, -1]);
    design.addPosition("a3", [0, -9, -10, 0, 9, -1]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [10, -9, -10, 1, 0, 0]);
    design.addPosition("e2", [10, -9, -10, 1, 9, -1]);
    design.addPosition("d2", [10, -9, -10, 1, 9, -1]);
    design.addPosition("c2", [10, -9, -10, 1, 9, -1]);
    design.addPosition("b2", [10, -9, -10, 1, 9, -1]);
    design.addPosition("a2", [0, -9, -10, 0, 9, -1]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, -9, -10, 1, 0, 0]);
    design.addPosition("d1", [0, -9, -10, 1, 0, -1]);
    design.addPosition("c1", [0, -9, -10, 1, 0, -1]);
    design.addPosition("b1", [0, -9, -10, 1, 0, -1]);
    design.addPosition("a1", [0, -9, -10, 0, 0, -1]);

    design.addZone("promotion-zone", 1, [36, 27, 18, 9, 0, 1, 2, 3, 4]);
    design.addZone("promotion-zone", 2, [76, 77, 78, 79, 80, 71, 62, 53, 44]);
    design.addZone("board-zone", 1, [0, 9, 1, 18, 10, 2, 27, 19, 11, 3, 36, 28, 20, 12, 4, 37, 29, 21, 13, 46, 38, 30, 22, 14, 47, 39, 31, 23, 56, 48, 40, 32, 24, 57, 49, 41, 33, 66, 58, 50, 42, 34, 67, 59, 51, 43, 76, 68, 60, 52, 44, 77, 69, 61, 53, 78, 70, 62, 79, 71, 80]);
    design.addZone("board-zone", 2, [0, 9, 1, 18, 10, 2, 27, 19, 11, 3, 36, 28, 20, 12, 4, 37, 29, 21, 13, 46, 38, 30, 22, 14, 47, 39, 31, 23, 56, 48, 40, 32, 24, 57, 49, 41, 33, 66, 58, 50, 42, 34, 67, 59, 51, 43, 76, 68, 60, 52, 44, 77, 69, 61, 53, 78, 70, 62, 79, 71, 80]);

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
    design.addCommand(0, ZRF.MODE,	0);	// jump-type
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	13);
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FUNCTION,	4);	// last-from?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-8);
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	3);	// $4
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-5);
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	4);	// $5
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	18);
    design.addCommand(2, ZRF.FUNCTION,	6);	// mark
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.PARAM,	5);	// $6
    design.addCommand(2, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-6);
    design.addCommand(2, ZRF.FUNCTION,	26);	// capture
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.MODE,	0);	// jump-type
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	6);	// $7
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-19);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-8);
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// jump-type
    design.addPriority(1);			// normal-type

    design.addPiece("Man", 0, 20);
    design.addMove(0, 0, [5, 5], 0);
    design.addMove(0, 0, [2, 2], 0);
    design.addMove(0, 0, [1, 1], 0);
    design.addMove(0, 0, [4, 4], 0);
    design.addMove(0, 0, [0, 0], 0);
    design.addMove(0, 0, [3, 3], 0);
    design.addMove(0, 1, [5], 1);
    design.addMove(0, 1, [2], 1);
    design.addMove(0, 1, [1], 1);

    design.addPiece("King", 1, 100);
    design.addMove(1, 2, [5, 5, 5, 5, 5, 5, 5], 0);
    design.addMove(1, 2, [2, 2, 2, 2, 2, 2, 2], 0);
    design.addMove(1, 2, [1, 1, 1, 1, 1, 1, 1], 0);
    design.addMove(1, 2, [4, 4, 4, 4, 4, 4, 4], 0);
    design.addMove(1, 2, [0, 0, 0, 0, 0, 0, 0], 0);
    design.addMove(1, 2, [3, 3, 3, 3, 3, 3, 3], 0);
    design.addMove(1, 3, [5, 5], 1);
    design.addMove(1, 3, [2, 2], 1);
    design.addMove(1, 3, [1, 1], 1);
    design.addMove(1, 3, [4, 4], 1);
    design.addMove(1, 3, [0, 0], 1);
    design.addMove(1, 3, [3, 3], 1);

    design.setup("White", "Man", 50);
    design.setup("White", "Man", 51);
    design.setup("White", "Man", 52);
    design.setup("White", "Man", 53);
    design.setup("White", "Man", 59);
    design.setup("White", "Man", 60);
    design.setup("White", "Man", 61);
    design.setup("White", "Man", 62);
    design.setup("White", "Man", 68);
    design.setup("White", "Man", 69);
    design.setup("White", "Man", 70);
    design.setup("White", "Man", 71);
    design.setup("White", "Man", 77);
    design.setup("White", "Man", 78);
    design.setup("White", "Man", 79);
    design.setup("White", "Man", 80);
    design.setup("Black", "Man", 27);
    design.setup("Black", "Man", 28);
    design.setup("Black", "Man", 29);
    design.setup("Black", "Man", 30);
    design.setup("Black", "Man", 18);
    design.setup("Black", "Man", 19);
    design.setup("Black", "Man", 20);
    design.setup("Black", "Man", 21);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 10);
    design.setup("Black", "Man", 11);
    design.setup("Black", "Man", 12);
    design.setup("Black", "Man", 0);
    design.setup("Black", "Man", 1);
    design.setup("Black", "Man", 2);
    design.setup("Black", "Man", 3);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("i9", 195, 8, 40, 46);
    view.defPosition("h9", 235, 31, 40, 46);
    view.defPosition("g9", 275, 54, 40, 46);
    view.defPosition("f9", 315, 77, 40, 46);
    view.defPosition("e9", 355, 100, 40, 46);
    view.defPosition("d9", 395, 123, 40, 46);
    view.defPosition("c9", 435, 146, 40, 46);
    view.defPosition("b9", 475, 169, 40, 46);
    view.defPosition("a9", 515, 192, 40, 46);
    view.defPosition("i8", 155, 31, 40, 46);
    view.defPosition("h8", 195, 54, 40, 46);
    view.defPosition("g8", 235, 77, 40, 46);
    view.defPosition("f8", 275, 100, 40, 46);
    view.defPosition("e8", 315, 123, 40, 46);
    view.defPosition("d8", 355, 146, 40, 46);
    view.defPosition("c8", 395, 169, 40, 46);
    view.defPosition("b8", 435, 192, 40, 46);
    view.defPosition("a8", 475, 215, 40, 46);
    view.defPosition("i7", 115, 54, 40, 46);
    view.defPosition("h7", 155, 77, 40, 46);
    view.defPosition("g7", 195, 100, 40, 46);
    view.defPosition("f7", 235, 123, 40, 46);
    view.defPosition("e7", 275, 146, 40, 46);
    view.defPosition("d7", 315, 169, 40, 46);
    view.defPosition("c7", 355, 192, 40, 46);
    view.defPosition("b7", 395, 215, 40, 46);
    view.defPosition("a7", 435, 238, 40, 46);
    view.defPosition("i6", 75, 77, 40, 46);
    view.defPosition("h6", 115, 100, 40, 46);
    view.defPosition("g6", 155, 123, 40, 46);
    view.defPosition("f6", 195, 146, 40, 46);
    view.defPosition("e6", 235, 169, 40, 46);
    view.defPosition("d6", 275, 192, 40, 46);
    view.defPosition("c6", 315, 215, 40, 46);
    view.defPosition("b6", 355, 238, 40, 46);
    view.defPosition("a6", 395, 261, 40, 46);
    view.defPosition("i5", 35, 100, 40, 46);
    view.defPosition("h5", 75, 123, 40, 46);
    view.defPosition("g5", 115, 146, 40, 46);
    view.defPosition("f5", 155, 169, 40, 46);
    view.defPosition("e5", 195, 192, 40, 46);
    view.defPosition("d5", 235, 215, 40, 46);
    view.defPosition("c5", 275, 238, 40, 46);
    view.defPosition("b5", 315, 261, 40, 46);
    view.defPosition("a5", 355, 284, 40, 46);
    view.defPosition("i4", -5, 123, 40, 46);
    view.defPosition("h4", 35, 146, 40, 46);
    view.defPosition("g4", 75, 169, 40, 46);
    view.defPosition("f4", 115, 192, 40, 46);
    view.defPosition("e4", 155, 215, 40, 46);
    view.defPosition("d4", 195, 238, 40, 46);
    view.defPosition("c4", 235, 261, 40, 46);
    view.defPosition("b4", 275, 284, 40, 46);
    view.defPosition("a4", 315, 307, 40, 46);
    view.defPosition("i3", -45, 146, 40, 46);
    view.defPosition("h3", -5, 169, 40, 46);
    view.defPosition("g3", 35, 192, 40, 46);
    view.defPosition("f3", 75, 215, 40, 46);
    view.defPosition("e3", 115, 238, 40, 46);
    view.defPosition("d3", 155, 261, 40, 46);
    view.defPosition("c3", 195, 284, 40, 46);
    view.defPosition("b3", 235, 307, 40, 46);
    view.defPosition("a3", 275, 330, 40, 46);
    view.defPosition("i2", -85, 169, 40, 46);
    view.defPosition("h2", -45, 192, 40, 46);
    view.defPosition("g2", -5, 215, 40, 46);
    view.defPosition("f2", 35, 238, 40, 46);
    view.defPosition("e2", 75, 261, 40, 46);
    view.defPosition("d2", 115, 284, 40, 46);
    view.defPosition("c2", 155, 307, 40, 46);
    view.defPosition("b2", 195, 330, 40, 46);
    view.defPosition("a2", 235, 353, 40, 46);
    view.defPosition("i1", -125, 192, 40, 46);
    view.defPosition("h1", -85, 215, 40, 46);
    view.defPosition("g1", -45, 238, 40, 46);
    view.defPosition("f1", -5, 261, 40, 46);
    view.defPosition("e1", 35, 284, 40, 46);
    view.defPosition("d1", 75, 307, 40, 46);
    view.defPosition("c1", 115, 330, 40, 46);
    view.defPosition("b1", 155, 353, 40, 46);
    view.defPosition("a1", 195, 376, 40, 46);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
}
