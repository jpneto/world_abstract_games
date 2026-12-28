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
    design.checkVersion("show-blink", "true");
    design.checkVersion("show-hints", "false");
    design.checkVersion("drag-n-drop", "false");
//    design.checkVersion("advisor-wait", "5");
	if (!_.isUndefined( Dagaz.Model.allow3foldKo)) design.checkVersion("ko", "3draw");
    design.checkVersion("rotary-extension", "true");
    design.checkVersion("rotary-invariant", "true");
    design.checkVersion("rotary-rotation", "true");
    design.checkVersion("rotary-promotion", "true");

    design.addDirection("e");
    design.addDirection("Pawn-n");
    design.addDirection("Pawn-s");
    design.addDirection("Pawn-sw");
    design.addDirection("Pawn-ne");
    design.addDirection("n");
    design.addDirection("Pawn-nw");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("w");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("Pawn-se");
    design.addDirection("sw");

    design.addPlayer("White", [9, 2, 1, 4, 3, 2, 7, 6, 7, 0, 1, 3, 6, 4]);
    design.addPlayer("Black", [0, 2, 1, 4, 3, 5, 12, 7, 8, 9, 10, 11, 6, 13]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a9", [1, 0, 9, 0, 0, 0, 0, 10, 0, 0, 9, 0, 10, 0]);
    design.addPosition("b9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("c9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("d9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("e9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("f9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("g9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("h9", [1, 0, 9, 8, 0, 0, 0, 10, 0, -1, 9, 0, 10, 8]);
    design.addPosition("i9", [0, 0, 9, 8, 0, 0, 0, 0, 0, -1, 9, 0, 0, 8]);
    design.addPosition("a8", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h8", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i8", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a7", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h7", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i7", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a6", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h6", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i6", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a5", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h5", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i5", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a4", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h4", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i4", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a3", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h3", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i3", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a2", [1, -9, 9, 0, -8, -9, 0, 10, 0, 0, 9, -8, 10, 0]);
    design.addPosition("b2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("c2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("d2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("e2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("f2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("g2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("h2", [1, -9, 9, 8, -8, -9, -10, 10, -10, -1, 9, -8, 10, 8]);
    design.addPosition("i2", [0, -9, 9, 8, 0, -9, -10, 0, -10, -1, 9, 0, 0, 8]);
    design.addPosition("a1", [1, -9, 0, 0, -8, -9, 0, 0, 0, 0, 0, -8, 0, 0]);
    design.addPosition("b1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("c1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("d1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("e1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("f1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("g1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("h1", [1, -9, 0, 0, -8, -9, -10, 0, -10, -1, 0, -8, 0, 0]);
    design.addPosition("i1", [0, -9, 0, 0, 0, -9, -10, 0, -10, -1, 0, 0, 0, 0]);

	Dagaz.Model.addPopupPositions( design, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("rank-7-8", 1, [18, 19, 20, 21, 22, 23, 24, 25, 26, 9, 10, 11, 12, 13, 14, 15, 16, 17]);
    design.addZone("rank-7-8", 2, [54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]);
    design.addZone("rank-9", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8]);
    design.addZone("rank-9", 2, [72, 73, 74, 75, 76, 77, 78, 79, 80]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PROMOTE,	1);	// King-plus
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.PROMOTE,	1);	// King-plus
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PROMOTE,	0);	// King-X
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PROMOTE,	0);	// King-X
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PROMOTE,	3);	// Queen-plus
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.PROMOTE,	3);	// Queen-plus
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	7);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	2);	// $3
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-8);
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.PROMOTE,	2);	// Queen-X
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.PARAM,	0);	// $1
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PROMOTE,	2);	// Queen-X
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end

    design.addCommand(9, ZRF.FUNCTION,	24);	// from
    design.addCommand(9, ZRF.PROMOTE,	5);	// Rook-nw-ne-se
    design.addCommand(9, ZRF.FUNCTION,	25);	// to
    design.addCommand(9, ZRF.FUNCTION,	28);	// end

    design.addCommand(10, ZRF.FUNCTION,	24);	// from
    design.addCommand(10, ZRF.PARAM,	0);	// $1
    design.addCommand(10, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(10, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.FUNCTION,	20);	// verify
    design.addCommand(10, ZRF.PROMOTE,	5);	// Rook-nw-ne-se
    design.addCommand(10, ZRF.FUNCTION,	25);	// to
    design.addCommand(10, ZRF.FUNCTION,	28);	// end

    design.addCommand(11, ZRF.FUNCTION,	24);	// from
    design.addCommand(11, ZRF.PROMOTE,	4);	// Rook-w-n-e
    design.addCommand(11, ZRF.FUNCTION,	25);	// to
    design.addCommand(11, ZRF.FUNCTION,	28);	// end

    design.addCommand(12, ZRF.FUNCTION,	24);	// from
    design.addCommand(12, ZRF.PARAM,	0);	// $1
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.FUNCTION,	20);	// verify
    design.addCommand(12, ZRF.PROMOTE,	4);	// Rook-w-n-e
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end

    design.addCommand(13, ZRF.FUNCTION,	24);	// from
    design.addCommand(13, ZRF.PROMOTE,	13);	// Scythe-ne-sw
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end

    design.addCommand(14, ZRF.FUNCTION,	24);	// from
    design.addCommand(14, ZRF.PARAM,	0);	// $1
    design.addCommand(14, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(14, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(14, ZRF.FUNCTION,	0);	// not
    design.addCommand(14, ZRF.IF,	8);
    design.addCommand(14, ZRF.FORK,	4);
    design.addCommand(14, ZRF.PROMOTE,	13);	// Scythe-ne-sw
    design.addCommand(14, ZRF.FUNCTION,	25);	// to
    design.addCommand(14, ZRF.FUNCTION,	28);	// end
    design.addCommand(14, ZRF.PARAM,	1);	// $2
    design.addCommand(14, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(14, ZRF.JUMP,	-9);
    design.addCommand(14, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(14, ZRF.FUNCTION,	0);	// not
    design.addCommand(14, ZRF.FUNCTION,	20);	// verify
    design.addCommand(14, ZRF.PROMOTE,	13);	// Scythe-ne-sw
    design.addCommand(14, ZRF.FUNCTION,	25);	// to
    design.addCommand(14, ZRF.FUNCTION,	28);	// end

    design.addCommand(15, ZRF.FUNCTION,	24);	// from
    design.addCommand(15, ZRF.PROMOTE,	12);	// Scythe-n-s
    design.addCommand(15, ZRF.FUNCTION,	25);	// to
    design.addCommand(15, ZRF.FUNCTION,	28);	// end

    design.addCommand(16, ZRF.FUNCTION,	24);	// from
    design.addCommand(16, ZRF.PARAM,	0);	// $1
    design.addCommand(16, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(16, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(16, ZRF.FUNCTION,	0);	// not
    design.addCommand(16, ZRF.IF,	8);
    design.addCommand(16, ZRF.FORK,	4);
    design.addCommand(16, ZRF.PROMOTE,	12);	// Scythe-n-s
    design.addCommand(16, ZRF.FUNCTION,	25);	// to
    design.addCommand(16, ZRF.FUNCTION,	28);	// end
    design.addCommand(16, ZRF.PARAM,	1);	// $2
    design.addCommand(16, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(16, ZRF.JUMP,	-9);
    design.addCommand(16, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(16, ZRF.FUNCTION,	0);	// not
    design.addCommand(16, ZRF.FUNCTION,	20);	// verify
    design.addCommand(16, ZRF.PROMOTE,	12);	// Scythe-n-s
    design.addCommand(16, ZRF.FUNCTION,	25);	// to
    design.addCommand(16, ZRF.FUNCTION,	28);	// end

    design.addCommand(17, ZRF.FUNCTION,	24);	// from
    design.addCommand(17, ZRF.PROMOTE,	17);	// Axe-n-ne-e
    design.addCommand(17, ZRF.FUNCTION,	25);	// to
    design.addCommand(17, ZRF.FUNCTION,	28);	// end

    design.addCommand(18, ZRF.FUNCTION,	24);	// from
    design.addCommand(18, ZRF.PARAM,	0);	// $1
    design.addCommand(18, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(18, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.FUNCTION,	20);	// verify
    design.addCommand(18, ZRF.PROMOTE,	17);	// Axe-n-ne-e
    design.addCommand(18, ZRF.FUNCTION,	25);	// to
    design.addCommand(18, ZRF.FUNCTION,	28);	// end

    design.addCommand(19, ZRF.FUNCTION,	24);	// from
    design.addCommand(19, ZRF.PROMOTE,	16);	// Axe-nw-n-ne
    design.addCommand(19, ZRF.FUNCTION,	25);	// to
    design.addCommand(19, ZRF.FUNCTION,	28);	// end

    design.addCommand(20, ZRF.FUNCTION,	24);	// from
    design.addCommand(20, ZRF.PARAM,	0);	// $1
    design.addCommand(20, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(20, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(20, ZRF.FUNCTION,	0);	// not
    design.addCommand(20, ZRF.FUNCTION,	20);	// verify
    design.addCommand(20, ZRF.PROMOTE,	16);	// Axe-nw-n-ne
    design.addCommand(20, ZRF.FUNCTION,	25);	// to
    design.addCommand(20, ZRF.FUNCTION,	28);	// end

    design.addCommand(21, ZRF.FUNCTION,	24);	// from
    design.addCommand(21, ZRF.PROMOTE,	25);	// Trident-n-e-sw
    design.addCommand(21, ZRF.FUNCTION,	25);	// to
    design.addCommand(21, ZRF.FUNCTION,	28);	// end

    design.addCommand(22, ZRF.FUNCTION,	24);	// from
    design.addCommand(22, ZRF.PARAM,	0);	// $1
    design.addCommand(22, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(22, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(22, ZRF.FUNCTION,	0);	// not
    design.addCommand(22, ZRF.FUNCTION,	20);	// verify
    design.addCommand(22, ZRF.PROMOTE,	25);	// Trident-n-e-sw
    design.addCommand(22, ZRF.FUNCTION,	25);	// to
    design.addCommand(22, ZRF.FUNCTION,	28);	// end

    design.addCommand(23, ZRF.FUNCTION,	24);	// from
    design.addCommand(23, ZRF.PROMOTE,	24);	// Trident-nw-ne-s
    design.addCommand(23, ZRF.FUNCTION,	25);	// to
    design.addCommand(23, ZRF.FUNCTION,	28);	// end

    design.addCommand(24, ZRF.FUNCTION,	24);	// from
    design.addCommand(24, ZRF.PARAM,	0);	// $1
    design.addCommand(24, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(24, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(24, ZRF.FUNCTION,	0);	// not
    design.addCommand(24, ZRF.FUNCTION,	20);	// verify
    design.addCommand(24, ZRF.PROMOTE,	24);	// Trident-nw-ne-s
    design.addCommand(24, ZRF.FUNCTION,	25);	// to
    design.addCommand(24, ZRF.FUNCTION,	28);	// end

    design.addCommand(25, ZRF.FUNCTION,	24);	// from
    design.addCommand(25, ZRF.PARAM,	0);	// $1
    design.addCommand(25, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(25, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(25, ZRF.FUNCTION,	20);	// verify
    design.addCommand(25, ZRF.IN_ZONE,	0);	// rank-7-8
    design.addCommand(25, ZRF.FUNCTION,	0);	// not
    design.addCommand(25, ZRF.IF,	4);
    design.addCommand(25, ZRF.PROMOTE,	2);	// Queen-X
    design.addCommand(25, ZRF.FUNCTION,	25);	// to
    design.addCommand(25, ZRF.JUMP,	8);
    design.addCommand(25, ZRF.IN_ZONE,	1);	// rank-9
    design.addCommand(25, ZRF.FUNCTION,	0);	// not
    design.addCommand(25, ZRF.IF,	4);
    design.addCommand(25, ZRF.PROMOTE,	2);	// Queen-X
    design.addCommand(25, ZRF.FUNCTION,	25);	// to
    design.addCommand(25, ZRF.JUMP,	2);
    design.addCommand(25, ZRF.FUNCTION,	25);	// to
    design.addCommand(25, ZRF.FUNCTION,	28);	// end

    design.addCommand(26, ZRF.FUNCTION,	24);	// from
    design.addCommand(26, ZRF.PARAM,	0);	// $1
    design.addCommand(26, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(26, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(26, ZRF.FUNCTION,	20);	// verify
    design.addCommand(26, ZRF.IN_ZONE,	0);	// rank-7-8
    design.addCommand(26, ZRF.FUNCTION,	0);	// not
    design.addCommand(26, ZRF.IF,	4);
    design.addCommand(26, ZRF.PROMOTE,	2);	// Queen-X
    design.addCommand(26, ZRF.FUNCTION,	25);	// to
    design.addCommand(26, ZRF.JUMP,	8);
    design.addCommand(26, ZRF.IN_ZONE,	1);	// rank-9
    design.addCommand(26, ZRF.FUNCTION,	0);	// not
    design.addCommand(26, ZRF.IF,	4);
    design.addCommand(26, ZRF.PROMOTE,	2);	// Queen-X
    design.addCommand(26, ZRF.FUNCTION,	25);	// to
    design.addCommand(26, ZRF.JUMP,	2);
    design.addCommand(26, ZRF.FUNCTION,	25);	// to
    design.addCommand(26, ZRF.FUNCTION,	28);	// end


    design.addPiece("King-X", 0);
    design.addMove(0, 0, [], 0);
    design.addMove(0, 1, [8], 0);
    design.addMove(0, 1, [11], 0);
    design.addMove(0, 1, [7], 0);
    design.addMove(0, 1, [13], 0);

    design.addPiece("King-plus", 1);
    design.addMove(1, 2, [], 0);
    design.addMove(1, 3, [5], 0);
    design.addMove(1, 3, [0], 0);
    design.addMove(1, 3, [10], 0);
    design.addMove(1, 3, [9], 0);

    design.addPiece("Queen-X", 2);
    design.addMove(2, 4, [], 0);
    design.addMove(2, 5, [8], 0);
    design.addMove(2, 5, [11], 0);
    design.addMove(2, 5, [7], 0);
    design.addMove(2, 5, [13], 0);
    design.addMove(2, 6, [8, 8, 8], 0);
    design.addMove(2, 6, [11, 11, 11], 0);
    design.addMove(2, 6, [7, 7, 7], 0);
    design.addMove(2, 6, [13, 13, 13], 0);

    design.addPiece("Queen-plus", 3);
    design.addMove(3, 7, [], 0);
    design.addMove(3, 8, [5], 0);
    design.addMove(3, 8, [0], 0);
    design.addMove(3, 8, [10], 0);
    design.addMove(3, 8, [9], 0);
    design.addMove(3, 6, [5, 5, 5], 0);
    design.addMove(3, 6, [0, 0, 0], 0);
    design.addMove(3, 6, [10, 10, 10], 0);
    design.addMove(3, 6, [9, 9, 9], 0);

    design.addPiece("Rook-w-n-e", 4);
    design.addMove(4, 9, [], 0);
    design.addMove(4, 10, [9], 0);
    design.addMove(4, 10, [5], 0);
    design.addMove(4, 10, [0], 0);
    design.addMove(4, 6, [9, 9, 9], 0);
    design.addMove(4, 6, [5, 5, 5], 0);
    design.addMove(4, 6, [0, 0, 0], 0);

    design.addPiece("Rook-nw-ne-se", 5);
    design.addMove(5, 11, [], 0);
    design.addMove(5, 12, [8], 0);
    design.addMove(5, 12, [11], 0);
    design.addMove(5, 12, [7], 0);
    design.addMove(5, 6, [8, 8, 8], 0);
    design.addMove(5, 6, [11, 11, 11], 0);
    design.addMove(5, 6, [7, 7, 7], 0);

    design.addPiece("Rook-n-e-s", 6);
    design.addMove(6, 11, [], 0);
    design.addMove(6, 12, [5], 0);
    design.addMove(6, 12, [0], 0);
    design.addMove(6, 12, [10], 0);
    design.addMove(6, 6, [5, 5, 5], 0);
    design.addMove(6, 6, [0, 0, 0], 0);
    design.addMove(6, 6, [10, 10, 10], 0);

    design.addPiece("Rook-ne-se-sw", 7);
    design.addMove(7, 11, [], 0);
    design.addMove(7, 12, [11], 0);
    design.addMove(7, 12, [7], 0);
    design.addMove(7, 12, [13], 0);
    design.addMove(7, 6, [11, 11, 11], 0);
    design.addMove(7, 6, [7, 7, 7], 0);
    design.addMove(7, 6, [13, 13, 13], 0);

    design.addPiece("Rook-e-s-w", 8);
    design.addMove(8, 11, [], 0);
    design.addMove(8, 12, [0], 0);
    design.addMove(8, 12, [10], 0);
    design.addMove(8, 12, [9], 0);
    design.addMove(8, 6, [0, 0, 0], 0);
    design.addMove(8, 6, [10, 10, 10], 0);
    design.addMove(8, 6, [9, 9, 9], 0);

    design.addPiece("Rook-se-sw-nw", 9);
    design.addMove(9, 11, [], 0);
    design.addMove(9, 12, [7], 0);
    design.addMove(9, 12, [13], 0);
    design.addMove(9, 12, [8], 0);
    design.addMove(9, 6, [7, 7, 7], 0);
    design.addMove(9, 6, [13, 13, 13], 0);
    design.addMove(9, 6, [8, 8, 8], 0);

    design.addPiece("Rook-s-w-n", 10);
    design.addMove(10, 11, [], 0);
    design.addMove(10, 12, [10], 0);
    design.addMove(10, 12, [9], 0);
    design.addMove(10, 12, [5], 0);
    design.addMove(10, 6, [10, 10, 10], 0);
    design.addMove(10, 6, [9, 9, 9], 0);
    design.addMove(10, 6, [5, 5, 5], 0);

    design.addPiece("Rook-sw-nw-ne", 11);
    design.addMove(11, 11, [], 0);
    design.addMove(11, 12, [13], 0);
    design.addMove(11, 12, [8], 0);
    design.addMove(11, 12, [11], 0);
    design.addMove(11, 6, [13, 13, 13], 0);
    design.addMove(11, 6, [8, 8, 8], 0);
    design.addMove(11, 6, [11, 11, 11], 0);

    design.addPiece("Scythe-n-s", 12);
    design.addMove(12, 13, [], 0);
    design.addMove(12, 14, [5, 5], 0);
    design.addMove(12, 14, [10, 10], 0);

    design.addPiece("Scythe-ne-sw", 13);
    design.addMove(13, 15, [], 0);
    design.addMove(13, 16, [11, 11], 0);
    design.addMove(13, 16, [13, 13], 0);

    design.addPiece("Scythe-e-w", 14);
    design.addMove(14, 15, [], 0);
    design.addMove(14, 16, [0, 0], 0);
    design.addMove(14, 16, [9, 9], 0);

    design.addPiece("Scythe-se-nw", 15);
    design.addMove(15, 15, [], 0);
    design.addMove(15, 16, [7, 7], 0);
    design.addMove(15, 16, [8, 8], 0);

    design.addPiece("Axe-nw-n-ne", 16);
    design.addMove(16, 17, [], 0);
    design.addMove(16, 18, [8], 0);
    design.addMove(16, 18, [5], 0);
    design.addMove(16, 18, [11], 0);
    design.addMove(16, 6, [8, 8, 8], 0);
    design.addMove(16, 6, [5, 5, 5], 0);
    design.addMove(16, 6, [11, 11, 11], 0);

    design.addPiece("Axe-n-ne-e", 17);
    design.addMove(17, 19, [], 0);
    design.addMove(17, 20, [5], 0);
    design.addMove(17, 20, [11], 0);
    design.addMove(17, 20, [0], 0);
    design.addMove(17, 6, [5, 5, 5], 0);
    design.addMove(17, 6, [11, 11, 11], 0);
    design.addMove(17, 6, [0, 0, 0], 0);

    design.addPiece("Axe-ne-e-se", 18);
    design.addMove(18, 19, [], 0);
    design.addMove(18, 20, [11], 0);
    design.addMove(18, 20, [0], 0);
    design.addMove(18, 20, [7], 0);
    design.addMove(18, 6, [11, 11, 11], 0);
    design.addMove(18, 6, [0, 0, 0], 0);
    design.addMove(18, 6, [7, 7, 7], 0);

    design.addPiece("Axe-e-se-s", 19);
    design.addMove(19, 19, [], 0);
    design.addMove(19, 20, [0], 0);
    design.addMove(19, 20, [7], 0);
    design.addMove(19, 20, [10], 0);
    design.addMove(19, 6, [0, 0, 0], 0);
    design.addMove(19, 6, [7, 7, 7], 0);
    design.addMove(19, 6, [10, 10, 10], 0);

    design.addPiece("Axe-se-s-sw", 20);
    design.addMove(20, 19, [], 0);
    design.addMove(20, 20, [7], 0);
    design.addMove(20, 20, [10], 0);
    design.addMove(20, 20, [13], 0);
    design.addMove(20, 6, [7, 7, 7], 0);
    design.addMove(20, 6, [10, 10, 10], 0);
    design.addMove(20, 6, [13, 13, 13], 0);

    design.addPiece("Axe-s-sw-w", 21);
    design.addMove(21, 19, [], 0);
    design.addMove(21, 20, [10], 0);
    design.addMove(21, 20, [13], 0);
    design.addMove(21, 20, [9], 0);
    design.addMove(21, 6, [10, 10, 10], 0);
    design.addMove(21, 6, [13, 13, 13], 0);
    design.addMove(21, 6, [9, 9, 9], 0);

    design.addPiece("Axe-sw-w-nw", 22);
    design.addMove(22, 19, [], 0);
    design.addMove(22, 20, [13], 0);
    design.addMove(22, 20, [9], 0);
    design.addMove(22, 20, [8], 0);
    design.addMove(22, 6, [13, 13, 13], 0);
    design.addMove(22, 6, [9, 9, 9], 0);
    design.addMove(22, 6, [8, 8, 8], 0);

    design.addPiece("Axe-w-nw-n", 23);
    design.addMove(23, 19, [], 0);
    design.addMove(23, 20, [9], 0);
    design.addMove(23, 20, [8], 0);
    design.addMove(23, 20, [5], 0);
    design.addMove(23, 6, [9, 9, 9], 0);
    design.addMove(23, 6, [8, 8, 8], 0);
    design.addMove(23, 6, [5, 5, 5], 0);

    design.addPiece("Trident-nw-ne-s", 24);
    design.addMove(24, 21, [], 0);
    design.addMove(24, 22, [10], 0);
    design.addMove(24, 22, [8], 0);
    design.addMove(24, 22, [11], 0);
    design.addMove(24, 6, [10, 10, 10], 0);
    design.addMove(24, 6, [8, 8, 8], 0);
    design.addMove(24, 6, [11, 11, 11], 0);

    design.addPiece("Trident-n-e-sw", 25);
    design.addMove(25, 23, [], 0);
    design.addMove(25, 24, [13], 0);
    design.addMove(25, 24, [5], 0);
    design.addMove(25, 24, [0], 0);
    design.addMove(25, 6, [13, 13, 13], 0);
    design.addMove(25, 6, [5, 5, 5], 0);
    design.addMove(25, 6, [0, 0, 0], 0);

    design.addPiece("Trident-ne-se-w", 26);
    design.addMove(26, 23, [], 0);
    design.addMove(26, 24, [9], 0);
    design.addMove(26, 24, [11], 0);
    design.addMove(26, 24, [7], 0);
    design.addMove(26, 6, [9, 9, 9], 0);
    design.addMove(26, 6, [11, 11, 11], 0);
    design.addMove(26, 6, [7, 7, 7], 0);

    design.addPiece("Trident-e-s-nw", 27);
    design.addMove(27, 23, [], 0);
    design.addMove(27, 24, [8], 0);
    design.addMove(27, 24, [0], 0);
    design.addMove(27, 24, [10], 0);
    design.addMove(27, 6, [8, 8, 8], 0);
    design.addMove(27, 6, [0, 0, 0], 0);
    design.addMove(27, 6, [10, 10, 10], 0);

    design.addPiece("Trident-se-sw-n", 28);
    design.addMove(28, 23, [], 0);
    design.addMove(28, 24, [5], 0);
    design.addMove(28, 24, [7], 0);
    design.addMove(28, 24, [13], 0);
    design.addMove(28, 6, [5, 5, 5], 0);
    design.addMove(28, 6, [7, 7, 7], 0);
    design.addMove(28, 6, [13, 13, 13], 0);

    design.addPiece("Trident-s-w-ne", 29);
    design.addMove(29, 23, [], 0);
    design.addMove(29, 24, [11], 0);
    design.addMove(29, 24, [10], 0);
    design.addMove(29, 24, [9], 0);
    design.addMove(29, 6, [11, 11, 11], 0);
    design.addMove(29, 6, [10, 10, 10], 0);
    design.addMove(29, 6, [9, 9, 9], 0);

    design.addPiece("Trident-sw-nw-e", 30);
    design.addMove(30, 23, [], 0);
    design.addMove(30, 24, [0], 0);
    design.addMove(30, 24, [13], 0);
    design.addMove(30, 24, [8], 0);
    design.addMove(30, 6, [0, 0, 0], 0);
    design.addMove(30, 6, [13, 13, 13], 0);
    design.addMove(30, 6, [8, 8, 8], 0);

    design.addPiece("Trident-w-n-se", 31);
    design.addMove(31, 23, [], 0);
    design.addMove(31, 24, [7], 0);
    design.addMove(31, 24, [9], 0);
    design.addMove(31, 24, [5], 0);
    design.addMove(31, 6, [7, 7, 7], 0);
    design.addMove(31, 6, [9, 9, 9], 0);
    design.addMove(31, 6, [5, 5, 5], 0);

    design.addPiece("Pawn", 32);
    design.addMove(32, 25, [6], 0);
    design.addMove(32, 25, [4], 0);
    design.addMove(32, 26, [1], 0);

    design.setup("White", "Rook-w-n-e", 72);
    design.setup("White", "Rook-w-n-e", 80);
    design.setup("White", "Scythe-n-s", 64);
    design.setup("White", "Scythe-n-s", 70);
    design.setup("White", "Axe-nw-n-ne", 65);
    design.setup("White", "Axe-nw-n-ne", 69);
    design.setup("White", "Trident-nw-ne-s", 66);
    design.setup("White", "Trident-nw-ne-s", 68);
    design.setup("White", "King-X", 67);
    design.setup("White", "Pawn", 54);
    design.setup("White", "Pawn", 55);
    design.setup("White", "Pawn", 56);
    design.setup("White", "Pawn", 57);
    design.setup("White", "Pawn", 58);
    design.setup("White", "Pawn", 59);
    design.setup("White", "Pawn", 60);
    design.setup("White", "Pawn", 61);
    design.setup("White", "Pawn", 62);
    design.setup("Black", "Rook-e-s-w", 0);
    design.setup("Black", "Rook-e-s-w", 8);
    design.setup("Black", "Scythe-n-s", 10);
    design.setup("Black", "Scythe-n-s", 16);
    design.setup("Black", "Axe-se-s-sw", 11);
    design.setup("Black", "Axe-se-s-sw", 15);
    design.setup("Black", "Trident-se-sw-n", 12);
    design.setup("Black", "Trident-se-sw-n", 14);
    design.setup("Black", "King-X", 13);
    design.setup("Black", "Pawn", 18);
    design.setup("Black", "Pawn", 19);
    design.setup("Black", "Pawn", 20);
    design.setup("Black", "Pawn", 21);
    design.setup("Black", "Pawn", 22);
    design.setup("Black", "Pawn", 23);
    design.setup("Black", "Pawn", 24);
    design.setup("Black", "Pawn", 25);
    design.setup("Black", "Pawn", 26);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteKing-X", "White King-X");
    view.defPiece("BlackKing-X", "Black King-X");
    view.defPiece("WhiteKing-plus", "White King-plus");
    view.defPiece("BlackKing-plus", "Black King-plus");
    view.defPiece("WhiteQueen-X", "White Queen-X");
    view.defPiece("BlackQueen-X", "Black Queen-X");
    view.defPiece("WhiteQueen-plus", "White Queen-plus");
    view.defPiece("BlackQueen-plus", "Black Queen-plus");
    view.defPiece("WhiteRook-w-n-e", "White Rook-w-n-e");
    view.defPiece("BlackRook-w-n-e", "Black Rook-w-n-e");
    view.defPiece("WhiteRook-nw-ne-se", "White Rook-nw-ne-se");
    view.defPiece("BlackRook-nw-ne-se", "Black Rook-nw-ne-se");
    view.defPiece("WhiteRook-n-e-s", "White Rook-n-e-s");
    view.defPiece("BlackRook-n-e-s", "Black Rook-n-e-s");
    view.defPiece("WhiteRook-ne-se-sw", "White Rook-ne-se-sw");
    view.defPiece("BlackRook-ne-se-sw", "Black Rook-ne-se-sw");
    view.defPiece("WhiteRook-e-s-w", "White Rook-e-s-w");
    view.defPiece("BlackRook-e-s-w", "Black Rook-e-s-w");
    view.defPiece("WhiteRook-se-sw-nw", "White Rook-se-sw-nw");
    view.defPiece("BlackRook-se-sw-nw", "Black Rook-se-sw-nw");
    view.defPiece("WhiteRook-s-w-n", "White Rook-s-w-n");
    view.defPiece("BlackRook-s-w-n", "Black Rook-s-w-n");
    view.defPiece("WhiteRook-sw-nw-ne", "White Rook-sw-nw-ne");
    view.defPiece("BlackRook-sw-nw-ne", "Black Rook-sw-nw-ne");
    view.defPiece("WhiteScythe-n-s", "White Scythe-n-s");
    view.defPiece("BlackScythe-n-s", "Black Scythe-n-s");
    view.defPiece("WhiteScythe-ne-sw", "White Scythe-ne-sw");
    view.defPiece("BlackScythe-ne-sw", "Black Scythe-ne-sw");
    view.defPiece("WhiteScythe-e-w", "White Scythe-e-w");
    view.defPiece("BlackScythe-e-w", "Black Scythe-e-w");
    view.defPiece("WhiteScythe-se-nw", "White Scythe-se-nw");
    view.defPiece("BlackScythe-se-nw", "Black Scythe-se-nw");
    view.defPiece("WhiteAxe-nw-n-ne", "White Axe-nw-n-ne");
    view.defPiece("BlackAxe-nw-n-ne", "Black Axe-nw-n-ne");
    view.defPiece("WhiteAxe-n-ne-e", "White Axe-n-ne-e");
    view.defPiece("BlackAxe-n-ne-e", "Black Axe-n-ne-e");
    view.defPiece("WhiteAxe-ne-e-se", "White Axe-ne-e-se");
    view.defPiece("BlackAxe-ne-e-se", "Black Axe-ne-e-se");
    view.defPiece("WhiteAxe-e-se-s", "White Axe-e-se-s");
    view.defPiece("BlackAxe-e-se-s", "Black Axe-e-se-s");
    view.defPiece("WhiteAxe-se-s-sw", "White Axe-se-s-sw");
    view.defPiece("BlackAxe-se-s-sw", "Black Axe-se-s-sw");
    view.defPiece("WhiteAxe-s-sw-w", "White Axe-s-sw-w");
    view.defPiece("BlackAxe-s-sw-w", "Black Axe-s-sw-w");
    view.defPiece("WhiteAxe-sw-w-nw", "White Axe-sw-w-nw");
    view.defPiece("BlackAxe-sw-w-nw", "Black Axe-sw-w-nw");
    view.defPiece("WhiteAxe-w-nw-n", "White Axe-w-nw-n");
    view.defPiece("BlackAxe-w-nw-n", "Black Axe-w-nw-n");
    view.defPiece("WhiteTrident-nw-ne-s", "White Trident-nw-ne-s");
    view.defPiece("BlackTrident-nw-ne-s", "Black Trident-nw-ne-s");
    view.defPiece("WhiteTrident-n-e-sw", "White Trident-n-e-sw");
    view.defPiece("BlackTrident-n-e-sw", "Black Trident-n-e-sw");
    view.defPiece("WhiteTrident-ne-se-w", "White Trident-ne-se-w");
    view.defPiece("BlackTrident-ne-se-w", "Black Trident-ne-se-w");
    view.defPiece("WhiteTrident-e-s-nw", "White Trident-e-s-nw");
    view.defPiece("BlackTrident-e-s-nw", "Black Trident-e-s-nw");
    view.defPiece("WhiteTrident-se-sw-n", "White Trident-se-sw-n");
    view.defPiece("BlackTrident-se-sw-n", "Black Trident-se-sw-n");
    view.defPiece("WhiteTrident-s-w-ne", "White Trident-s-w-ne");
    view.defPiece("BlackTrident-s-w-ne", "Black Trident-s-w-ne");
    view.defPiece("WhiteTrident-sw-nw-e", "White Trident-sw-nw-e");
    view.defPiece("BlackTrident-sw-nw-e", "Black Trident-sw-nw-e");
    view.defPiece("WhiteTrident-w-n-se", "White Trident-w-n-se");
    view.defPiece("BlackTrident-w-n-se", "Black Trident-w-n-se");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackPawn", "Black Pawn");
 
    view.defPosition("a9", 24, 12, 44, 44);
    view.defPosition("b9", 68, 12, 44, 44);
    view.defPosition("c9", 112, 12, 44, 44);
    view.defPosition("d9", 156, 12, 44, 44);
    view.defPosition("e9", 200, 12, 44, 44);
    view.defPosition("f9", 244, 12, 44, 44);
    view.defPosition("g9", 288, 12, 44, 44);
    view.defPosition("h9", 332, 12, 44, 44);
    view.defPosition("i9", 376, 12, 44, 44);
    view.defPosition("a8", 24, 56, 44, 44);
    view.defPosition("b8", 68, 56, 44, 44);
    view.defPosition("c8", 112, 56, 44, 44);
    view.defPosition("d8", 156, 56, 44, 44);
    view.defPosition("e8", 200, 56, 44, 44);
    view.defPosition("f8", 244, 56, 44, 44);
    view.defPosition("g8", 288, 56, 44, 44);
    view.defPosition("h8", 332, 56, 44, 44);
    view.defPosition("i8", 376, 56, 44, 44);
    view.defPosition("a7", 24, 100, 44, 44);
    view.defPosition("b7", 68, 100, 44, 44);
    view.defPosition("c7", 112, 100, 44, 44);
    view.defPosition("d7", 156, 100, 44, 44);
    view.defPosition("e7", 200, 100, 44, 44);
    view.defPosition("f7", 244, 100, 44, 44);
    view.defPosition("g7", 288, 100, 44, 44);
    view.defPosition("h7", 332, 100, 44, 44);
    view.defPosition("i7", 376, 100, 44, 44);
    view.defPosition("a6", 24, 144, 44, 44);
    view.defPosition("b6", 68, 144, 44, 44);
    view.defPosition("c6", 112, 144, 44, 44);
    view.defPosition("d6", 156, 144, 44, 44);
    view.defPosition("e6", 200, 144, 44, 44);
    view.defPosition("f6", 244, 144, 44, 44);
    view.defPosition("g6", 288, 144, 44, 44);
    view.defPosition("h6", 332, 144, 44, 44);
    view.defPosition("i6", 376, 144, 44, 44);
    view.defPosition("a5", 24, 188, 44, 44);
    view.defPosition("b5", 68, 188, 44, 44);
    view.defPosition("c5", 112, 188, 44, 44);
    view.defPosition("d5", 156, 188, 44, 44);
    view.defPosition("e5", 200, 188, 44, 44);
    view.defPosition("f5", 244, 188, 44, 44);
    view.defPosition("g5", 288, 188, 44, 44);
    view.defPosition("h5", 332, 188, 44, 44);
    view.defPosition("i5", 376, 188, 44, 44);
    view.defPosition("a4", 24, 232, 44, 44);
    view.defPosition("b4", 68, 232, 44, 44);
    view.defPosition("c4", 112, 232, 44, 44);
    view.defPosition("d4", 156, 232, 44, 44);
    view.defPosition("e4", 200, 232, 44, 44);
    view.defPosition("f4", 244, 232, 44, 44);
    view.defPosition("g4", 288, 232, 44, 44);
    view.defPosition("h4", 332, 232, 44, 44);
    view.defPosition("i4", 376, 232, 44, 44);
    view.defPosition("a3", 24, 276, 44, 44);
    view.defPosition("b3", 68, 276, 44, 44);
    view.defPosition("c3", 112, 276, 44, 44);
    view.defPosition("d3", 156, 276, 44, 44);
    view.defPosition("e3", 200, 276, 44, 44);
    view.defPosition("f3", 244, 276, 44, 44);
    view.defPosition("g3", 288, 276, 44, 44);
    view.defPosition("h3", 332, 276, 44, 44);
    view.defPosition("i3", 376, 276, 44, 44);
    view.defPosition("a2", 24, 320, 44, 44);
    view.defPosition("b2", 68, 320, 44, 44);
    view.defPosition("c2", 112, 320, 44, 44);
    view.defPosition("d2", 156, 320, 44, 44);
    view.defPosition("e2", 200, 320, 44, 44);
    view.defPosition("f2", 244, 320, 44, 44);
    view.defPosition("g2", 288, 320, 44, 44);
    view.defPosition("h2", 332, 320, 44, 44);
    view.defPosition("i2", 376, 320, 44, 44);
    view.defPosition("a1", 24, 364, 44, 44);
    view.defPosition("b1", 68, 364, 44, 44);
    view.defPosition("c1", 112, 364, 44, 44);
    view.defPosition("d1", 156, 364, 44, 44);
    view.defPosition("e1", 200, 364, 44, 44);
    view.defPosition("f1", 244, 364, 44, 44);
    view.defPosition("g1", 288, 364, 44, 44);
    view.defPosition("h1", 332, 364, 44, 44);
    view.defPosition("i1", 376, 364, 44, 44);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "King-X");

	Dagaz.Model.defPopups( view);
}
