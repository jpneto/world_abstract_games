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
    design.checkVersion("show-captures", "false");
    design.checkVersion("smart-moves", "false");
//    design.checkVersion("complete-partial", "true");		//	auto-complete for transmitter - doesn't work!
	if (!_.isUndefined( Dagaz.Model.allow3foldKo)) design.checkVersion("ko", "3draw");
    design.checkVersion("chakra-promotion", "true");
    design.checkVersion("chakra-invariant", "true");
    design.checkVersion("chakra-flip", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("down");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");
    design.addDirection("up");

    design.addPlayer("White", [1, 0, 4, 7, 2, 9, 8, 3, 6, 5]);
    design.addPlayer("Black", [1, 0, 4, 7, 2, 5, 8, 3, 6, 9]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("a8b", [0, 1, 8, 0, 0, 0, 9, 0, 0, 64]);
    design.addPosition("b8b", [-1, 1, 8, 0, 0, 0, 9, 7, 0, 64]);
    design.addPosition("c8b", [-1, 1, 8, 0, 0, 0, 9, 7, 0, 64]);
    design.addPosition("d8b", [-1, 1, 8, 0, 0, 0, 9, 7, 0, 64]);
    design.addPosition("e8b", [-1, 1, 8, 0, 0, 0, 9, 7, 0, 64]);
    design.addPosition("f8b", [-1, 1, 8, 0, 0, 0, 9, 7, 0, 64]);
    design.addPosition("g8b", [-1, 1, 8, 0, 0, 0, 9, 7, 0, 64]);
    design.addPosition("h8b", [-1, 0, 8, 0, 0, 0, 0, 7, 0, 64]);
    design.addPosition("a7b", [0, 1, 8, -7, -8, 0, 9, 0, 0, 64]);
    design.addPosition("b7b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("c7b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("d7b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("e7b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("f7b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("g7b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("h7b", [-1, 0, 8, 0, -8, 0, 0, 7, -9, 64]);
    design.addPosition("a6b", [0, 1, 8, -7, -8, 0, 9, 0, 0, 64]);
    design.addPosition("b6b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("c6b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("d6b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("e6b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("f6b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("g6b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("h6b", [-1, 0, 8, 0, -8, 0, 0, 7, -9, 64]);
    design.addPosition("a5b", [0, 1, 8, -7, -8, 0, 9, 0, 0, 64]);
    design.addPosition("b5b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("c5b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("d5b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("e5b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("f5b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("g5b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("h5b", [-1, 0, 8, 0, -8, 0, 0, 7, -9, 64]);
    design.addPosition("a4b", [0, 1, 8, -7, -8, 0, 9, 0, 0, 64]);
    design.addPosition("b4b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("c4b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("d4b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("e4b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("f4b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("g4b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("h4b", [-1, 0, 8, 0, -8, 0, 0, 7, -9, 64]);
    design.addPosition("a3b", [0, 1, 8, -7, -8, 0, 9, 0, 0, 64]);
    design.addPosition("b3b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("c3b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("d3b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("e3b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("f3b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("g3b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("h3b", [-1, 0, 8, 0, -8, 0, 0, 7, -9, 64]);
    design.addPosition("a2b", [0, 1, 8, -7, -8, 0, 9, 0, 0, 64]);
    design.addPosition("b2b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("c2b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("d2b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("e2b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("f2b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("g2b", [-1, 1, 8, -7, -8, 0, 9, 7, -9, 64]);
    design.addPosition("h2b", [-1, 0, 8, 0, -8, 0, 0, 7, -9, 64]);
    design.addPosition("a1b", [0, 1, 0, -7, -8, 0, 0, 0, 0, 64]);
    design.addPosition("b1b", [-1, 1, 0, -7, -8, 0, 0, 0, -9, 64]);
    design.addPosition("c1b", [-1, 1, 0, -7, -8, 0, 0, 0, -9, 64]);
    design.addPosition("d1b", [-1, 1, 0, -7, -8, 0, 0, 0, -9, 64]);
    design.addPosition("e1b", [-1, 1, 0, -7, -8, 0, 0, 0, -9, 64]);
    design.addPosition("f1b", [-1, 1, 0, -7, -8, 0, 0, 0, -9, 64]);
    design.addPosition("g1b", [-1, 1, 0, -7, -8, 0, 0, 0, -9, 64]);
    design.addPosition("h1b", [-1, 0, 0, 0, -8, 0, 0, 0, -9, 64]);
    design.addPosition("a8t", [0, 1, 8, 0, 0, -64, 9, 0, 0, 0]);
    design.addPosition("b8t", [-1, 1, 8, 0, 0, -64, 9, 7, 0, 0]);
    design.addPosition("c8t", [-1, 1, 8, 0, 0, -64, 9, 7, 0, 0]);
    design.addPosition("d8t", [-1, 1, 8, 0, 0, -64, 9, 7, 0, 0]);
    design.addPosition("e8t", [-1, 1, 8, 0, 0, -64, 9, 7, 0, 0]);
    design.addPosition("f8t", [-1, 1, 8, 0, 0, -64, 9, 7, 0, 0]);
    design.addPosition("g8t", [-1, 1, 8, 0, 0, -64, 9, 7, 0, 0]);
    design.addPosition("h8t", [-1, 0, 8, 0, 0, -64, 0, 7, 0, 0]);
    design.addPosition("a7t", [0, 1, 8, -7, -8, -64, 9, 0, 0, 0]);
    design.addPosition("b7t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("c7t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("d7t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("e7t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("f7t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("g7t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("h7t", [-1, 0, 8, 0, -8, -64, 0, 7, -9, 0]);
    design.addPosition("a6t", [0, 1, 8, -7, -8, -64, 9, 0, 0, 0]);
    design.addPosition("b6t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("c6t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("d6t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("e6t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("f6t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("g6t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("h6t", [-1, 0, 8, 0, -8, -64, 0, 7, -9, 0]);
    design.addPosition("a5t", [0, 1, 8, -7, -8, -64, 9, 0, 0, 0]);
    design.addPosition("b5t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("c5t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("d5t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("e5t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("f5t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("g5t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("h5t", [-1, 0, 8, 0, -8, -64, 0, 7, -9, 0]);
    design.addPosition("a4t", [0, 1, 8, -7, -8, -64, 9, 0, 0, 0]);
    design.addPosition("b4t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("c4t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("d4t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("e4t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("f4t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("g4t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("h4t", [-1, 0, 8, 0, -8, -64, 0, 7, -9, 0]);
    design.addPosition("a3t", [0, 1, 8, -7, -8, -64, 9, 0, 0, 0]);
    design.addPosition("b3t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("c3t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("d3t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("e3t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("f3t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("g3t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("h3t", [-1, 0, 8, 0, -8, -64, 0, 7, -9, 0]);
    design.addPosition("a2t", [0, 1, 8, -7, -8, -64, 9, 0, 0, 0]);
    design.addPosition("b2t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("c2t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("d2t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("e2t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("f2t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("g2t", [-1, 1, 8, -7, -8, -64, 9, 7, -9, 0]);
    design.addPosition("h2t", [-1, 0, 8, 0, -8, -64, 0, 7, -9, 0]);
    design.addPosition("a1t", [0, 1, 0, -7, -8, -64, 0, 0, 0, 0]);
    design.addPosition("b1t", [-1, 1, 0, -7, -8, -64, 0, 0, -9, 0]);
    design.addPosition("c1t", [-1, 1, 0, -7, -8, -64, 0, 0, -9, 0]);
    design.addPosition("d1t", [-1, 1, 0, -7, -8, -64, 0, 0, -9, 0]);
    design.addPosition("e1t", [-1, 1, 0, -7, -8, -64, 0, 0, -9, 0]);
    design.addPosition("f1t", [-1, 1, 0, -7, -8, -64, 0, 0, -9, 0]);
    design.addPosition("g1t", [-1, 1, 0, -7, -8, -64, 0, 0, -9, 0]);
    design.addPosition("h1t", [-1, 0, 0, 0, -8, -64, 0, 0, -9, 0]);

	Dagaz.Model.addPopupPositions( design, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("last-rank", 1, [64, 65, 66, 67, 68, 69, 70, 71]);
    design.addZone("last-rank", 2, [120, 121, 122, 123, 124, 125, 126, 127]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	5);	// Queen
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// last-rank
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.PROMOTE,	5);	// Queen
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.JUMP,	2);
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
    design.addCommand(3, ZRF.FUNCTION,	6);	// mark
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	16);
    design.addCommand(3, ZRF.PARAM,	3);	// $4
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	4);	// $5
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.PARAM,	5);	// $6
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-25);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.LITERAL,	6);	// King
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	6);	// $7
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	7);	// $8
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.PARAM,	8);	// $9
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	9);	// $10
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	10);	// $11
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.PARAM,	11);	// $12
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-28);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	2);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	12);	// $13
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	13);	// $14
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.PARAM,	14);	// $15
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	6);
    design.addCommand(3, ZRF.FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	15);	// $16
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.PARAM,	16);	// $17
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(3, ZRF.PARAM,	17);	// $18
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-28);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	2);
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
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(5, ZRF.PARAM,	2);	// $3
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	6);
    design.addCommand(5, ZRF.FLAG,	0);	// not-enemy-chakra
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	3);	// $4
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.PARAM,	4);	// $5
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.SET_FLAG,	0);	// not-enemy-chakra
    design.addCommand(5, ZRF.PARAM,	5);	// $6
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-28);
    design.addCommand(5, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(5, ZRF.IF,	2);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	2);
    design.addCommand(6, ZRF.FUNCTION,	26);	// capture
    design.addCommand(6, ZRF.PARAM,	2);	// $3
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.PARAM,	0);	// $1
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.PARAM,	1);	// $2
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.PARAM,	2);	// $3
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.PARAM,	3);	// $4
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.PARAM,	4);	// $5
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.PARAM,	0);	// $1
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	1);	// $2
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.PARAM,	2);	// $3
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.PARAM,	3);	// $4
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	4);	// $5
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	5);	// $6
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end


    design.addPiece("Pawn", 0, 80);
    design.addMove(0, 0, [4], 0);
    design.addMove(0, 1, [8], 0);
    design.addMove(0, 1, [3], 0);

    design.addPiece("Courtesan", 1, 250);
    design.addMove(1, 2, [4], 0);
    design.addMove(1, 2, [2], 0);
    design.addMove(1, 2, [0], 0);
    design.addMove(1, 2, [1], 0);
    design.addMove(1, 2, [8], 0);
    design.addMove(1, 2, [7], 0);
    design.addMove(1, 2, [3], 0);
    design.addMove(1, 2, [6], 0);
    design.addMove(1, 3, [4, 5, 9, 4, 5, 9, 4, 5, 9, 4, 5, 9, 4, 5, 9, 4, 5, 9], 0);
    design.addMove(1, 3, [4, 5, 9, 4, 5, 9, 4, 5, 9, 4, 5, 9, 2, 5, 9, 2, 5, 9], 0);
    design.addMove(1, 3, [2, 5, 9, 2, 5, 9, 2, 5, 9, 2, 5, 9, 2, 5, 9, 2, 5, 9], 0);
    design.addMove(1, 3, [2, 5, 9, 2, 5, 9, 2, 5, 9, 2, 5, 9, 4, 5, 9, 4, 5, 9], 0);
    design.addMove(1, 3, [0, 5, 9, 0, 5, 9, 0, 5, 9, 0, 5, 9, 0, 5, 9, 0, 5, 9], 0);
    design.addMove(1, 3, [0, 5, 9, 0, 5, 9, 0, 5, 9, 0, 5, 9, 1, 5, 9, 1, 5, 9], 0);
    design.addMove(1, 3, [1, 5, 9, 1, 5, 9, 1, 5, 9, 1, 5, 9, 1, 5, 9, 1, 5, 9], 0);
    design.addMove(1, 3, [1, 5, 9, 1, 5, 9, 1, 5, 9, 1, 5, 9, 0, 5, 9, 0, 5, 9], 0);
    design.addMove(1, 3, [8, 5, 9, 8, 5, 9, 8, 5, 9, 8, 5, 9, 8, 5, 9, 8, 5, 9], 0);
    design.addMove(1, 3, [8, 5, 9, 8, 5, 9, 8, 5, 9, 8, 5, 9, 6, 5, 9, 6, 5, 9], 0);
    design.addMove(1, 3, [6, 5, 9, 6, 5, 9, 6, 5, 9, 6, 5, 9, 6, 5, 9, 6, 5, 9], 0);
    design.addMove(1, 3, [6, 5, 9, 6, 5, 9, 6, 5, 9, 6, 5, 9, 8, 5, 9, 8, 5, 9], 0);
    design.addMove(1, 3, [3, 5, 9, 3, 5, 9, 3, 5, 9, 3, 5, 9, 3, 5, 9, 3, 5, 9], 0);
    design.addMove(1, 3, [3, 5, 9, 3, 5, 9, 3, 5, 9, 3, 5, 9, 7, 5, 9, 7, 5, 9], 0);
    design.addMove(1, 3, [7, 5, 9, 7, 5, 9, 7, 5, 9, 7, 5, 9, 7, 5, 9, 7, 5, 9], 0);
    design.addMove(1, 3, [7, 5, 9, 7, 5, 9, 7, 5, 9, 7, 5, 9, 3, 5, 9, 3, 5, 9], 0);

    design.addPiece("Monkey", 2, 500);
    design.addMove(2, 4, [4, 8], 0);
    design.addMove(2, 4, [4, 3], 0);
    design.addMove(2, 4, [2, 7], 0);
    design.addMove(2, 4, [2, 6], 0);
    design.addMove(2, 4, [0, 8], 0);
    design.addMove(2, 4, [0, 7], 0);
    design.addMove(2, 4, [1, 3], 0);
    design.addMove(2, 4, [1, 6], 0);

    design.addPiece("Monk", 3, 700);
    design.addMove(3, 5, [8, 5, 9, 8, 5, 9], 0);
    design.addMove(3, 5, [7, 5, 9, 7, 5, 9], 0);
    design.addMove(3, 5, [3, 5, 9, 3, 5, 9], 0);
    design.addMove(3, 5, [6, 5, 9, 6, 5, 9], 0);
    design.addMove(3, 2, [4], 0);
    design.addMove(3, 2, [2], 0);
    design.addMove(3, 2, [0], 0);
    design.addMove(3, 2, [1], 0);

    design.addPiece("Samurai", 4, 1000);
    design.addMove(4, 5, [4, 5, 9, 4, 5, 9], 0);
    design.addMove(4, 5, [2, 5, 9, 2, 5, 9], 0);
    design.addMove(4, 5, [0, 5, 9, 0, 5, 9], 0);
    design.addMove(4, 5, [1, 5, 9, 1, 5, 9], 0);
    design.addMove(4, 2, [8], 0);
    design.addMove(4, 2, [7], 0);
    design.addMove(4, 2, [3], 0);
    design.addMove(4, 2, [6], 0);

    design.addPiece("Queen", 5, 3000);
    design.addMove(5, 5, [4, 5, 9, 4, 5, 9], 0);
    design.addMove(5, 5, [2, 5, 9, 2, 5, 9], 0);
    design.addMove(5, 5, [0, 5, 9, 0, 5, 9], 0);
    design.addMove(5, 5, [1, 5, 9, 1, 5, 9], 0);
    design.addMove(5, 5, [8, 5, 9, 8, 5, 9], 0);
    design.addMove(5, 5, [7, 5, 9, 7, 5, 9], 0);
    design.addMove(5, 5, [3, 5, 9, 3, 5, 9], 0);
    design.addMove(5, 5, [6, 5, 9, 6, 5, 9], 0);

    design.addPiece("King", 6, 30000);
    design.addMove(6, 6, [4, 5, 9], 0);
    design.addMove(6, 6, [2, 5, 9], 0);
    design.addMove(6, 6, [0, 5, 9], 0);
    design.addMove(6, 6, [1, 5, 9], 0);
    design.addMove(6, 6, [8, 5, 9], 0);
    design.addMove(6, 6, [7, 5, 9], 0);
    design.addMove(6, 6, [3, 5, 9], 0);
    design.addMove(6, 6, [6, 5, 9], 0);

    design.addPiece("Chakra-Sqr", 7, 100);
    design.addMove(7, 7, [9, 5, 4, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 2, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 0, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 1, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 8, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 7, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 3, 9, 5], 0);
    design.addMove(7, 7, [9, 5, 6, 9, 5], 0);

    design.addPiece("Chakra-Rnd", 8, 100);
    design.addMove(8, 8, [9, 5, 4, 8, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 4, 3, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 2, 7, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 2, 6, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 0, 8, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 0, 7, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 1, 3, 9, 5], 0);
    design.addMove(8, 8, [9, 5, 1, 6, 9, 5], 0);

    design.setup("White", "Pawn", 104);
    design.setup("White", "Pawn", 105);
    design.setup("White", "Pawn", 106);
    design.setup("White", "Pawn", 107);
    design.setup("White", "Pawn", 108);
    design.setup("White", "Pawn", 109);
    design.setup("White", "Pawn", 110);
    design.setup("White", "Pawn", 111);
    design.setup("White", "Courtesan", 120);
    design.setup("White", "Courtesan", 127);
    design.setup("White", "Monkey", 121);
    design.setup("White", "Monkey", 126);
    design.setup("White", "Monk", 122);
    design.setup("White", "Samurai", 125);
    design.setup("White", "Queen", 123);
    design.setup("White", "King", 124);
    design.setup("White", "Chakra-Sqr", 49);
    design.setup("White", "Chakra-Sqr", 54);
    design.setup("Black", "Pawn", 80);
    design.setup("Black", "Pawn", 81);
    design.setup("Black", "Pawn", 82);
    design.setup("Black", "Pawn", 83);
    design.setup("Black", "Pawn", 84);
    design.setup("Black", "Pawn", 85);
    design.setup("Black", "Pawn", 86);
    design.setup("Black", "Pawn", 87);
    design.setup("Black", "Courtesan", 64);
    design.setup("Black", "Courtesan", 71);
    design.setup("Black", "Monkey", 65);
    design.setup("Black", "Monkey", 70);
    design.setup("Black", "Monk", 66);
    design.setup("Black", "Samurai", 69);
    design.setup("Black", "Queen", 67);
    design.setup("Black", "King", 68);
    design.setup("Black", "Chakra-Sqr", 9);
    design.setup("Black", "Chakra-Sqr", 14);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhitePawn", "White Pawn");
    view.defPiece("BlackPawn", "Black Pawn");
    view.defPiece("WhiteCourtesan", "White Courtesan");
    view.defPiece("BlackCourtesan", "Black Courtesan");
    view.defPiece("WhiteMonkey", "White Monkey");
    view.defPiece("BlackMonkey", "Black Monkey");
    view.defPiece("WhiteMonk", "White Monk");
    view.defPiece("BlackMonk", "Black Monk");
    view.defPiece("WhiteSamurai", "White Samurai");
    view.defPiece("BlackSamurai", "Black Samurai");
    view.defPiece("WhiteQueen", "White Queen");
    view.defPiece("BlackQueen", "Black Queen");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
    view.defPiece("WhiteChakra-Sqr", "White Chakra-Sqr");
    view.defPiece("BlackChakra-Sqr", "Black Chakra-Sqr");
    view.defPiece("WhiteChakra-Rnd", "White Chakra-Rnd");
    view.defPiece("BlackChakra-Rnd", "Black Chakra-Rnd");
 
    view.defPosition("a8b", 20, 12, 50, 50);
    view.defPosition("b8b", 70, 12, 50, 50);
    view.defPosition("c8b", 120, 12, 50, 50);
    view.defPosition("d8b", 170, 12, 50, 50);
    view.defPosition("e8b", 220, 12, 50, 50);
    view.defPosition("f8b", 270, 12, 50, 50);
    view.defPosition("g8b", 320, 12, 50, 50);
    view.defPosition("h8b", 370, 12, 50, 50);
    view.defPosition("a7b", 20, 62, 50, 50);
    view.defPosition("b7b", 70, 62, 50, 50);
    view.defPosition("c7b", 120, 62, 50, 50);
    view.defPosition("d7b", 170, 62, 50, 50);
    view.defPosition("e7b", 220, 62, 50, 50);
    view.defPosition("f7b", 270, 62, 50, 50);
    view.defPosition("g7b", 320, 62, 50, 50);
    view.defPosition("h7b", 370, 62, 50, 50);
    view.defPosition("a6b", 20, 112, 50, 50);
    view.defPosition("b6b", 70, 112, 50, 50);
    view.defPosition("c6b", 120, 112, 50, 50);
    view.defPosition("d6b", 170, 112, 50, 50);
    view.defPosition("e6b", 220, 112, 50, 50);
    view.defPosition("f6b", 270, 112, 50, 50);
    view.defPosition("g6b", 320, 112, 50, 50);
    view.defPosition("h6b", 370, 112, 50, 50);
    view.defPosition("a5b", 20, 162, 50, 50);
    view.defPosition("b5b", 70, 162, 50, 50);
    view.defPosition("c5b", 120, 162, 50, 50);
    view.defPosition("d5b", 170, 162, 50, 50);
    view.defPosition("e5b", 220, 162, 50, 50);
    view.defPosition("f5b", 270, 162, 50, 50);
    view.defPosition("g5b", 320, 162, 50, 50);
    view.defPosition("h5b", 370, 162, 50, 50);
    view.defPosition("a4b", 20, 212, 50, 50);
    view.defPosition("b4b", 70, 212, 50, 50);
    view.defPosition("c4b", 120, 212, 50, 50);
    view.defPosition("d4b", 170, 212, 50, 50);
    view.defPosition("e4b", 220, 212, 50, 50);
    view.defPosition("f4b", 270, 212, 50, 50);
    view.defPosition("g4b", 320, 212, 50, 50);
    view.defPosition("h4b", 370, 212, 50, 50);
    view.defPosition("a3b", 20, 262, 50, 50);
    view.defPosition("b3b", 70, 262, 50, 50);
    view.defPosition("c3b", 120, 262, 50, 50);
    view.defPosition("d3b", 170, 262, 50, 50);
    view.defPosition("e3b", 220, 262, 50, 50);
    view.defPosition("f3b", 270, 262, 50, 50);
    view.defPosition("g3b", 320, 262, 50, 50);
    view.defPosition("h3b", 370, 262, 50, 50);
    view.defPosition("a2b", 20, 312, 50, 50);
    view.defPosition("b2b", 70, 312, 50, 50);
    view.defPosition("c2b", 120, 312, 50, 50);
    view.defPosition("d2b", 170, 312, 50, 50);
    view.defPosition("e2b", 220, 312, 50, 50);
    view.defPosition("f2b", 270, 312, 50, 50);
    view.defPosition("g2b", 320, 312, 50, 50);
    view.defPosition("h2b", 370, 312, 50, 50);
    view.defPosition("a1b", 20, 362, 50, 50);
    view.defPosition("b1b", 70, 362, 50, 50);
    view.defPosition("c1b", 120, 362, 50, 50);
    view.defPosition("d1b", 170, 362, 50, 50);
    view.defPosition("e1b", 220, 362, 50, 50);
    view.defPosition("f1b", 270, 362, 50, 50);
    view.defPosition("g1b", 320, 362, 50, 50);
    view.defPosition("h1b", 370, 362, 50, 50);
    view.defPosition("a8t", 20, 12, 50, 50);
    view.defPosition("b8t", 70, 12, 50, 50);
    view.defPosition("c8t", 120, 12, 50, 50);
    view.defPosition("d8t", 170, 12, 50, 50);
    view.defPosition("e8t", 220, 12, 50, 50);
    view.defPosition("f8t", 270, 12, 50, 50);
    view.defPosition("g8t", 320, 12, 50, 50);
    view.defPosition("h8t", 370, 12, 50, 50);
    view.defPosition("a7t", 20, 62, 50, 50);
    view.defPosition("b7t", 70, 62, 50, 50);
    view.defPosition("c7t", 120, 62, 50, 50);
    view.defPosition("d7t", 170, 62, 50, 50);
    view.defPosition("e7t", 220, 62, 50, 50);
    view.defPosition("f7t", 270, 62, 50, 50);
    view.defPosition("g7t", 320, 62, 50, 50);
    view.defPosition("h7t", 370, 62, 50, 50);
    view.defPosition("a6t", 20, 112, 50, 50);
    view.defPosition("b6t", 70, 112, 50, 50);
    view.defPosition("c6t", 120, 112, 50, 50);
    view.defPosition("d6t", 170, 112, 50, 50);
    view.defPosition("e6t", 220, 112, 50, 50);
    view.defPosition("f6t", 270, 112, 50, 50);
    view.defPosition("g6t", 320, 112, 50, 50);
    view.defPosition("h6t", 370, 112, 50, 50);
    view.defPosition("a5t", 20, 162, 50, 50);
    view.defPosition("b5t", 70, 162, 50, 50);
    view.defPosition("c5t", 120, 162, 50, 50);
    view.defPosition("d5t", 170, 162, 50, 50);
    view.defPosition("e5t", 220, 162, 50, 50);
    view.defPosition("f5t", 270, 162, 50, 50);
    view.defPosition("g5t", 320, 162, 50, 50);
    view.defPosition("h5t", 370, 162, 50, 50);
    view.defPosition("a4t", 20, 212, 50, 50);
    view.defPosition("b4t", 70, 212, 50, 50);
    view.defPosition("c4t", 120, 212, 50, 50);
    view.defPosition("d4t", 170, 212, 50, 50);
    view.defPosition("e4t", 220, 212, 50, 50);
    view.defPosition("f4t", 270, 212, 50, 50);
    view.defPosition("g4t", 320, 212, 50, 50);
    view.defPosition("h4t", 370, 212, 50, 50);
    view.defPosition("a3t", 20, 262, 50, 50);
    view.defPosition("b3t", 70, 262, 50, 50);
    view.defPosition("c3t", 120, 262, 50, 50);
    view.defPosition("d3t", 170, 262, 50, 50);
    view.defPosition("e3t", 220, 262, 50, 50);
    view.defPosition("f3t", 270, 262, 50, 50);
    view.defPosition("g3t", 320, 262, 50, 50);
    view.defPosition("h3t", 370, 262, 50, 50);
    view.defPosition("a2t", 20, 312, 50, 50);
    view.defPosition("b2t", 70, 312, 50, 50);
    view.defPosition("c2t", 120, 312, 50, 50);
    view.defPosition("d2t", 170, 312, 50, 50);
    view.defPosition("e2t", 220, 312, 50, 50);
    view.defPosition("f2t", 270, 312, 50, 50);
    view.defPosition("g2t", 320, 312, 50, 50);
    view.defPosition("h2t", 370, 312, 50, 50);
    view.defPosition("a1t", 20, 362, 50, 50);
    view.defPosition("b1t", 70, 362, 50, 50);
    view.defPosition("c1t", 120, 362, 50, 50);
    view.defPosition("d1t", 170, 362, 50, 50);
    view.defPosition("e1t", 220, 362, 50, 50);
    view.defPosition("f1t", 270, 362, 50, 50);
    view.defPosition("g1t", 320, 362, 50, 50);
    view.defPosition("h1t", 370, 362, 50, 50);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setViewLayerCount( 2);
	viewExt.setPiece4ToMove( "King");

	Dagaz.Model.defPopups( view);
}
