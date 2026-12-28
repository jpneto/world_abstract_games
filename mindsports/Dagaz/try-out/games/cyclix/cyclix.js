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
//    design.checkVersion("pass-turn", "forced");		//	unless King in check
    design.checkVersion("recycle-captures", "true");
	design.checkVersion("ko", "3draw");
    design.checkVersion("cyclix-extension", "true");
    design.checkVersion("cyclix-invariant", "true");
//    design.checkVersion("advisor-wait", "5");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7]);
 //   design.addTurn(1);
 //   design.addTurn(2);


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


    design.addCommand(0, ZRF.FUNCTION,	4);	// last-from?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.LITERAL,	0);	// Hole
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	0);	// Hole
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.LITERAL,	0);	// Hole
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-6);
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.LITERAL,	0);	// Hole
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	7);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-15);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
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


    design.addPiece("Hole", 0, -1);
    design.addDrop(0, 0, [], 0);

    design.addPiece("King", 1, 1000);
    design.addMove(1, 1, [4], 1);
    design.addMove(1, 1, [2], 1);
    design.addMove(1, 1, [0], 1);
    design.addMove(1, 1, [1], 1);
    design.addMove(1, 1, [7], 1);
    design.addMove(1, 1, [6], 1);
    design.addMove(1, 1, [3], 1);
    design.addMove(1, 1, [5], 1);
    design.addMove(1, 2, [4, 4], 2);
    design.addMove(1, 2, [2, 2], 2);
    design.addMove(1, 2, [0, 0], 2);
    design.addMove(1, 2, [1, 1], 2);
    design.addMove(1, 2, [7, 7], 2);
    design.addMove(1, 2, [6, 6], 2);
    design.addMove(1, 2, [3, 3], 2);
    design.addMove(1, 2, [5, 5], 2);

    design.addPiece("Bishop", 2, 5);
    design.addDrop(2, 0, [], 0);
    design.addMove(2, 3, [7, 7], 1);
    design.addMove(2, 3, [6, 6], 1);
    design.addMove(2, 3, [3, 3], 1);
    design.addMove(2, 3, [5, 5], 1);

    design.addPiece("Knight", 3, 4);
    design.addDrop(3, 0, [], 0);
    design.addMove(3, 4, [4, 7], 1);
    design.addMove(3, 4, [4, 3], 1);
    design.addMove(3, 4, [2, 6], 1);
    design.addMove(3, 4, [2, 5], 1);
    design.addMove(3, 4, [0, 7], 1);
    design.addMove(3, 4, [0, 6], 1);
    design.addMove(3, 4, [1, 3], 1);
    design.addMove(3, 4, [1, 5], 1);

    design.addPiece("Rook", 4, 10);
    design.addDrop(4, 0, [], 0);
    design.addMove(4, 3, [4, 4], 1);
    design.addMove(4, 3, [2, 2], 1);
    design.addMove(4, 3, [0, 0], 1);
    design.addMove(4, 3, [1, 1], 1);

    design.setup("White", "Knight", 46);
    design.setup("White", "Rook", 44);
    design.setup("White", "Bishop", 38);
    design.setup("White", "King", 45);
    design.reserve("White", "Knight", 0);
    design.reserve("White", "Rook", 0);
    design.reserve("White", "Bishop", 0);
    design.setup("Black", "Knight", 2);
    design.setup("Black", "Rook", 4);
    design.setup("Black", "Bishop", 10);
    design.setup("Black", "King", 3);
    design.reserve("Black", "Knight", 0);
    design.reserve("Black", "Rook", 0);
    design.reserve("Black", "Bishop", 0);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteHole", "White Hole");
    view.defPiece("BlackHole", "Black Hole");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
    view.defPiece("WhiteBishop", "White Bishop");
    view.defPiece("BlackBishop", "Black Bishop");
    view.defPiece("WhiteKnight", "White Knight");
    view.defPiece("BlackKnight", "Black Knight");
    view.defPiece("WhiteRook", "White Rook");
    view.defPiece("BlackRook", "Black Rook");
 
    view.defPosition("a7", 25, 15, 56, 56);
    view.defPosition("b7", 81, 15, 56, 56);
    view.defPosition("c7", 137, 15, 56, 56);
    view.defPosition("d7", 193, 15, 56, 56);
    view.defPosition("e7", 249, 15, 56, 56);
    view.defPosition("f7", 305, 15, 56, 56);
    view.defPosition("g7", 361, 15, 56, 56);
    view.defPosition("a6", 25, 71, 56, 56);
    view.defPosition("b6", 81, 71, 56, 56);
    view.defPosition("c6", 137, 71, 56, 56);
    view.defPosition("d6", 193, 71, 56, 56);
    view.defPosition("e6", 249, 71, 56, 56);
    view.defPosition("f6", 305, 71, 56, 56);
    view.defPosition("g6", 361, 71, 56, 56);
    view.defPosition("a5", 25, 127, 56, 56);
    view.defPosition("b5", 81, 127, 56, 56);
    view.defPosition("c5", 137, 127, 56, 56);
    view.defPosition("d5", 193, 127, 56, 56);
    view.defPosition("e5", 249, 127, 56, 56);
    view.defPosition("f5", 305, 127, 56, 56);
    view.defPosition("g5", 361, 127, 56, 56);
    view.defPosition("a4", 25, 183, 56, 56);
    view.defPosition("b4", 81, 183, 56, 56);
    view.defPosition("c4", 137, 183, 56, 56);
    view.defPosition("d4", 193, 183, 56, 56);
    view.defPosition("e4", 249, 183, 56, 56);
    view.defPosition("f4", 305, 183, 56, 56);
    view.defPosition("g4", 361, 183, 56, 56);
    view.defPosition("a3", 25, 239, 56, 56);
    view.defPosition("b3", 81, 239, 56, 56);
    view.defPosition("c3", 137, 239, 56, 56);
    view.defPosition("d3", 193, 239, 56, 56);
    view.defPosition("e3", 249, 239, 56, 56);
    view.defPosition("f3", 305, 239, 56, 56);
    view.defPosition("g3", 361, 239, 56, 56);
    view.defPosition("a2", 25, 295, 56, 56);
    view.defPosition("b2", 81, 295, 56, 56);
    view.defPosition("c2", 137, 295, 56, 56);
    view.defPosition("d2", 193, 295, 56, 56);
    view.defPosition("e2", 249, 295, 56, 56);
    view.defPosition("f2", 305, 295, 56, 56);
    view.defPosition("g2", 361, 295, 56, 56);
    view.defPosition("a1", 25, 351, 56, 56);
    view.defPosition("b1", 81, 351, 56, 56);
    view.defPosition("c1", 137, 351, 56, 56);
    view.defPosition("d1", 193, 351, 56, 56);
    view.defPosition("e1", 249, 351, 56, 56);
    view.defPosition("f1", 305, 351, 56, 56);
    view.defPosition("g1", 361, 351, 56, 56);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "King");
}
