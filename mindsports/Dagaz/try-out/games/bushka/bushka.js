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
    design.checkVersion("bushka-extension", "true");

    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [2, 3, 0, 1]);
    design.addPlayer("Black", [2, 3, 0, 1]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a0", [0, 0, 0, 0]);
    design.addPosition("b0", [0, 0, 0, 0]);
    design.addPosition("c0", [0, 0, 0, 0]);
    design.addPosition("d0", [0, 0, 0, 0]);
    design.addPosition("e0", [0, 0, 9, 0]);
    design.addPosition("f0", [0, 0, 0, 0]);
    design.addPosition("g0", [0, 0, 0, 0]);
    design.addPosition("h0", [0, 0, 0, 0]);
    design.addPosition("i0", [0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0]);
    design.addPosition("d9", [0, 1, 9, 0]);
    design.addPosition("e9", [-9, 1, 9, -1]);
    design.addPosition("f9", [0, 0, 9, -1]);
    design.addPosition("g9", [0, 0, 0, 0]);
    design.addPosition("h9", [0, 0, 0, 0]);
    design.addPosition("i9", [0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0]);
    design.addPosition("c8", [0, 1, 9, 0]);
    design.addPosition("d8", [-9, 1, 9, -1]);
    design.addPosition("e8", [-9, 1, 9, -1]);
    design.addPosition("f8", [-9, 1, 9, -1]);
    design.addPosition("g8", [0, 0, 9, -1]);
    design.addPosition("h8", [0, 0, 0, 0]);
    design.addPosition("i8", [0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0]);
    design.addPosition("b7", [0, 1, 9, 0]);
    design.addPosition("c7", [-9, 1, 9, -1]);
    design.addPosition("d7", [-9, 1, 9, -1]);
    design.addPosition("e7", [-9, 1, 9, -1]);
    design.addPosition("f7", [-9, 1, 9, -1]);
    design.addPosition("g7", [-9, 1, 9, -1]);
    design.addPosition("h7", [0, 0, 9, -1]);
    design.addPosition("i7", [0, 0, 0, 0]);
    design.addPosition("a6", [0, 1, 9, 0]);
    design.addPosition("b6", [-9, 1, 9, -1]);
    design.addPosition("c6", [-9, 1, 9, -1]);
    design.addPosition("d6", [-9, 1, 9, -1]);
    design.addPosition("e6", [-9, 1, 9, -1]);
    design.addPosition("f6", [-9, 1, 9, -1]);
    design.addPosition("g6", [-9, 1, 9, -1]);
    design.addPosition("h6", [-9, 1, 9, -1]);
    design.addPosition("i6", [0, 0, 9, -1]);
    design.addPosition("a5", [-9, 1, 0, 0]);
    design.addPosition("b5", [-9, 1, 9, -1]);
    design.addPosition("c5", [-9, 1, 9, -1]);
    design.addPosition("d5", [-9, 1, 9, -1]);
    design.addPosition("e5", [-9, 1, 9, -1]);
    design.addPosition("f5", [-9, 1, 9, -1]);
    design.addPosition("g5", [-9, 1, 9, -1]);
    design.addPosition("h5", [-9, 1, 9, -1]);
    design.addPosition("i5", [-9, 0, 0, -1]);
    design.addPosition("a4", [0, 0, 0, 0]);
    design.addPosition("b4", [-9, 1, 0, 0]);
    design.addPosition("c4", [-9, 1, 9, -1]);
    design.addPosition("d4", [-9, 1, 9, -1]);
    design.addPosition("e4", [-9, 1, 9, -1]);
    design.addPosition("f4", [-9, 1, 9, -1]);
    design.addPosition("g4", [-9, 1, 9, -1]);
    design.addPosition("h4", [-9, 0, 0, -1]);
    design.addPosition("i4", [0, 0, 0, 0]);
    design.addPosition("a3", [0, 0, 0, 0]);
    design.addPosition("b3", [0, 0, 0, 0]);
    design.addPosition("c3", [-9, 1, 0, 0]);
    design.addPosition("d3", [-9, 1, 9, -1]);
    design.addPosition("e3", [-9, 1, 9, -1]);
    design.addPosition("f3", [-9, 1, 9, -1]);
    design.addPosition("g3", [-9, 0, 0, -1]);
    design.addPosition("h3", [0, 0, 0, 0]);
    design.addPosition("i3", [0, 0, 0, 0]);
    design.addPosition("a2", [0, 0, 0, 0]);
    design.addPosition("b2", [0, 0, 0, 0]);
    design.addPosition("c2", [0, 0, 0, 0]);
    design.addPosition("d2", [-9, 1, 0, 0]);
    design.addPosition("e2", [-9, 1, 9, -1]);
    design.addPosition("f2", [-9, 0, 0, -1]);
    design.addPosition("g2", [0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0]);
    design.addPosition("a1", [0, 0, 0, 0]);
    design.addPosition("b1", [0, 0, 0, 0]);
    design.addPosition("c1", [0, 0, 0, 0]);
    design.addPosition("d1", [0, 0, 0, 0]);
    design.addPosition("e1", [-9, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0]);

    design.addZone("promotion-zone", 1, [36, 28, 20, 12, 4]);
    design.addZone("promotion-zone", 2, [85, 77, 69, 61, 53]);
    design.addZone("board-zone", 1, [36, 28, 20, 12, 4, 45, 37, 29, 21, 13, 46, 38, 30, 22, 14, 55, 47, 39, 31, 23, 56, 48, 40, 32, 24, 65, 57, 49, 41, 33, 66, 58, 50, 42, 34, 75, 67, 59, 51, 43, 76, 68, 60, 52, 44, 85, 77, 69, 61, 53]);
    design.addZone("board-zone", 2, [36, 28, 20, 12, 4, 45, 37, 29, 21, 13, 46, 38, 30, 22, 14, 55, 47, 39, 31, 23, 56, 48, 40, 32, 24, 65, 57, 49, 41, 33, 66, 58, 50, 42, 34, 75, 67, 59, 51, 43, 76, 68, 60, 52, 44, 85, 77, 69, 61, 53]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.LITERAL,	0);	// Man
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-14);
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// promotion-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	1);	// King
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	26);	// capture
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.MODE,	1);	// bump-type
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.LITERAL,	0);	// Man
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.LITERAL,	0);	// Man
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-14);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	3);	// $4
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	26);	// capture
    design.addCommand(2, ZRF.PARAM,	4);	// $5
    design.addCommand(2, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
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

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.PARAM,	2);	// $3
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-5);
    design.addCommand(4, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	26);	// capture
    design.addCommand(4, ZRF.PARAM,	3);	// $4
    design.addCommand(4, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.MODE,	1);	// bump-type
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// phalanx-bump-type
    design.addPriority(1);			// bump-type
    design.addPriority(2);			// shift-type

    design.addPiece("Man", 0, 20);
    design.addMove(0, 0, [3, 3], 2);
    design.addMove(0, 0, [0, 0], 2);
    design.addMove(0, 1, [3, 3, 3], 1);
    design.addMove(0, 1, [0, 0, 0], 1);
    design.addMove(0, 1, [2, 2, 2], 1);
    design.addMove(0, 1, [1, 1, 1], 1);
    design.addMove(0, 2, [3, 3, 3, 3, 3], 0);
    design.addMove(0, 2, [0, 0, 0, 0, 0], 0);
    design.addMove(0, 2, [2, 2, 2, 2, 2], 0);
    design.addMove(0, 2, [1, 1, 1, 1, 1], 0);

    design.addPiece("King", 1, 100);
    design.addMove(1, 3, [3, 3], 2);
    design.addMove(1, 3, [0, 0], 2);
    design.addMove(1, 3, [2, 2], 2);
    design.addMove(1, 3, [1, 1], 2);
    design.addMove(1, 4, [3, 3, 3, 3], 1);
    design.addMove(1, 4, [0, 0, 0, 0], 1);
    design.addMove(1, 4, [2, 2, 2, 2], 1);
    design.addMove(1, 4, [1, 1, 1, 1], 1);

    design.setup("White", "Man", 85);
    design.setup("White", "Man", 77);
    design.setup("White", "Man", 69);
    design.setup("White", "Man", 61);
    design.setup("White", "Man", 53);
    design.setup("White", "Man", 76);
    design.setup("White", "Man", 68);
    design.setup("White", "Man", 60);
    design.setup("White", "Man", 52);
    design.setup("White", "Man", 44);
    design.setup("White", "Man", 75);
    design.setup("White", "Man", 67);
    design.setup("White", "Man", 59);
    design.setup("White", "Man", 51);
    design.setup("White", "Man", 43);
    design.setup("Black", "Man", 36);
    design.setup("Black", "Man", 28);
    design.setup("Black", "Man", 20);
    design.setup("Black", "Man", 12);
    design.setup("Black", "Man", 4);
    design.setup("Black", "Man", 45);
    design.setup("Black", "Man", 37);
    design.setup("Black", "Man", 29);
    design.setup("Black", "Man", 21);
    design.setup("Black", "Man", 13);
    design.setup("Black", "Man", 46);
    design.setup("Black", "Man", 38);
    design.setup("Black", "Man", 30);
    design.setup("Black", "Man", 22);
    design.setup("Black", "Man", 14);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("a0", 216, -148, 40, 40);
    view.defPosition("b0", 256, -108, 40, 40);
    view.defPosition("c0", 296, -68, 40, 40);
    view.defPosition("d0", 336, -28, 40, 40);
    view.defPosition("e0", 376, 12, 40, 40);
    view.defPosition("f0", 416, 52, 40, 40);
    view.defPosition("g0", 456, 92, 40, 40);
    view.defPosition("h0", 496, 132, 40, 40);
    view.defPosition("i0", 536, 172, 40, 40);
    view.defPosition("a9", 176, -108, 40, 40);
    view.defPosition("b9", 216, -68, 40, 40);
    view.defPosition("c9", 256, -28, 40, 40);
    view.defPosition("d9", 296, 12, 40, 40);
    view.defPosition("e9", 336, 52, 40, 40);
    view.defPosition("f9", 376, 92, 40, 40);
    view.defPosition("g9", 416, 132, 40, 40);
    view.defPosition("h9", 456, 172, 40, 40);
    view.defPosition("i9", 496, 212, 40, 40);
    view.defPosition("a8", 136, -68, 40, 40);
    view.defPosition("b8", 176, -28, 40, 40);
    view.defPosition("c8", 216, 12, 40, 40);
    view.defPosition("d8", 256, 52, 40, 40);
    view.defPosition("e8", 296, 92, 40, 40);
    view.defPosition("f8", 336, 132, 40, 40);
    view.defPosition("g8", 376, 172, 40, 40);
    view.defPosition("h8", 416, 212, 40, 40);
    view.defPosition("i8", 456, 252, 40, 40);
    view.defPosition("a7", 96, -28, 40, 40);
    view.defPosition("b7", 136, 12, 40, 40);
    view.defPosition("c7", 176, 52, 40, 40);
    view.defPosition("d7", 216, 92, 40, 40);
    view.defPosition("e7", 256, 132, 40, 40);
    view.defPosition("f7", 296, 172, 40, 40);
    view.defPosition("g7", 336, 212, 40, 40);
    view.defPosition("h7", 376, 252, 40, 40);
    view.defPosition("i7", 416, 292, 40, 40);
    view.defPosition("a6", 56, 12, 40, 40);
    view.defPosition("b6", 96, 52, 40, 40);
    view.defPosition("c6", 136, 92, 40, 40);
    view.defPosition("d6", 176, 132, 40, 40);
    view.defPosition("e6", 216, 172, 40, 40);
    view.defPosition("f6", 256, 212, 40, 40);
    view.defPosition("g6", 296, 252, 40, 40);
    view.defPosition("h6", 336, 292, 40, 40);
    view.defPosition("i6", 376, 332, 40, 40);
    view.defPosition("a5", 16, 52, 40, 40);
    view.defPosition("b5", 56, 92, 40, 40);
    view.defPosition("c5", 96, 132, 40, 40);
    view.defPosition("d5", 136, 172, 40, 40);
    view.defPosition("e5", 176, 212, 40, 40);
    view.defPosition("f5", 216, 252, 40, 40);
    view.defPosition("g5", 256, 292, 40, 40);
    view.defPosition("h5", 296, 332, 40, 40);
    view.defPosition("i5", 336, 372, 40, 40);
    view.defPosition("a4", -24, 92, 40, 40);
    view.defPosition("b4", 16, 132, 40, 40);
    view.defPosition("c4", 56, 172, 40, 40);
    view.defPosition("d4", 96, 212, 40, 40);
    view.defPosition("e4", 136, 252, 40, 40);
    view.defPosition("f4", 176, 292, 40, 40);
    view.defPosition("g4", 216, 332, 40, 40);
    view.defPosition("h4", 256, 372, 40, 40);
    view.defPosition("i4", 296, 412, 40, 40);
    view.defPosition("a3", -64, 132, 40, 40);
    view.defPosition("b3", -24, 172, 40, 40);
    view.defPosition("c3", 16, 212, 40, 40);
    view.defPosition("d3", 56, 252, 40, 40);
    view.defPosition("e3", 96, 292, 40, 40);
    view.defPosition("f3", 136, 332, 40, 40);
    view.defPosition("g3", 176, 372, 40, 40);
    view.defPosition("h3", 216, 412, 40, 40);
    view.defPosition("i3", 256, 452, 40, 40);
    view.defPosition("a2", -104, 172, 40, 40);
    view.defPosition("b2", -64, 212, 40, 40);
    view.defPosition("c2", -24, 252, 40, 40);
    view.defPosition("d2", 16, 292, 40, 40);
    view.defPosition("e2", 56, 332, 40, 40);
    view.defPosition("f2", 96, 372, 40, 40);
    view.defPosition("g2", 136, 412, 40, 40);
    view.defPosition("h2", 176, 452, 40, 40);
    view.defPosition("i2", 216, 492, 40, 40);
    view.defPosition("a1", -144, 212, 40, 40);
    view.defPosition("b1", -104, 252, 40, 40);
    view.defPosition("c1", -64, 292, 40, 40);
    view.defPosition("d1", -24, 332, 40, 40);
    view.defPosition("e1", 16, 372, 40, 40);
    view.defPosition("f1", 56, 412, 40, 40);
    view.defPosition("g1", 96, 452, 40, 40);
    view.defPosition("h1", 136, 492, 40, 40);
    view.defPosition("i1", 176, 532, 40, 40);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
}
