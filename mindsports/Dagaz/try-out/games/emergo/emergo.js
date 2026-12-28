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
    if (!_.isUndefined( Dagaz.Model.allow3foldKo))	design.checkVersion("ko", "3draw");		//	check for ko-mod first
    design.checkVersion("maximal-capture-turns", "true");
    design.checkVersion("emergo-restrictions", "true");
    design.checkVersion("emergo-extension", "true");

    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [2, 3, 0, 1]);
    design.addPlayer("Black", [2, 3, 0, 1]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a9", [0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0]);
    design.addPosition("c9", [0, 0, 0, 0]);
    design.addPosition("d9", [0, 0, 0, 0]);
    design.addPosition("e9", [0, 0, 9, 0]);
    design.addPosition("f9", [0, 0, 0, 0]);
    design.addPosition("g9", [0, 0, 0, 0]);
    design.addPosition("h9", [0, 0, 0, 0]);
    design.addPosition("i9", [0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0]);
    design.addPosition("b8", [0, 0, 0, 0]);
    design.addPosition("c8", [0, 0, 0, 0]);
    design.addPosition("d8", [0, 1, 9, 0]);
    design.addPosition("e8", [-9, 1, 9, -1]);
    design.addPosition("f8", [0, 0, 9, -1]);
    design.addPosition("g8", [0, 0, 0, 0]);
    design.addPosition("h8", [0, 0, 0, 0]);
    design.addPosition("i8", [0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0]);
    design.addPosition("b7", [0, 0, 0, 0]);
    design.addPosition("c7", [0, 1, 9, 0]);
    design.addPosition("d7", [-9, 1, 9, -1]);
    design.addPosition("e7", [-9, 1, 9, -1]);
    design.addPosition("f7", [-9, 1, 9, -1]);
    design.addPosition("g7", [0, 0, 9, -1]);
    design.addPosition("h7", [0, 0, 0, 0]);
    design.addPosition("i7", [0, 0, 0, 0]);
    design.addPosition("a6", [0, 0, 0, 0]);
    design.addPosition("b6", [0, 1, 9, 0]);
    design.addPosition("c6", [-9, 1, 9, -1]);
    design.addPosition("d6", [-9, 1, 9, -1]);
    design.addPosition("e6", [-9, 1, 9, -1]);
    design.addPosition("f6", [-9, 1, 9, -1]);
    design.addPosition("g6", [-9, 1, 9, -1]);
    design.addPosition("h6", [0, 0, 9, -1]);
    design.addPosition("i6", [0, 0, 0, 0]);
    design.addPosition("a5", [0, 1, 0, 0]);
    design.addPosition("b5", [-9, 1, 9, -1]);
    design.addPosition("c5", [-9, 1, 9, -1]);
    design.addPosition("d5", [-9, 1, 9, -1]);
    design.addPosition("e5", [-9, 1, 9, -1]);
    design.addPosition("f5", [-9, 1, 9, -1]);
    design.addPosition("g5", [-9, 1, 9, -1]);
    design.addPosition("h5", [-9, 1, 9, -1]);
    design.addPosition("i5", [0, 0, 0, -1]);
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

    design.addZone("board-zone", 1, [36, 28, 20, 12, 4, 37, 29, 21, 13, 46, 38, 30, 22, 14, 47, 39, 31, 23, 56, 48, 40, 32, 24, 57, 49, 41, 33, 66, 58, 50, 42, 34, 67, 59, 51, 43, 76, 68, 60, 52, 44]);
    design.addZone("board-zone", 2, [36, 28, 20, 12, 4, 37, 29, 21, 13, 46, 38, 30, 22, 14, 47, 39, 31, 23, 56, 48, 40, 32, 24, 57, 49, 41, 33, 66, 58, 50, 42, 34, 67, 59, 51, 43, 76, 68, 60, 52, 44]);
    design.addZone("center-zone", 1, [40]);
    design.addZone("center-zone", 2, [40]);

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
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// jump-type
    design.addPriority(1);			// drop-type
    design.addPriority(2);			// normal-type

    design.addPiece("Man", 0);
    design.addDrop(0, 2, [], 1);
    design.addMove(0, 0, [3, 3], 0);
    design.addMove(0, 0, [0, 0], 0);
    design.addMove(0, 0, [2, 2], 0);
    design.addMove(0, 0, [1, 1], 0);
    design.addMove(0, 1, [3], 2);
    design.addMove(0, 1, [0], 2);
    design.addMove(0, 1, [2], 2);
    design.addMove(0, 1, [1], 2);

    design.addPiece("Stacks", 1);

    design.reserve("White", "Man", 12);
    design.reserve("Black", "Man", 12);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteStacks", "White Stacks");
    view.defPiece("BlackStacks", "Black Stacks");
 
    view.defPosition("a9", 194, -158, 44, 44);
    view.defPosition("b9", 238, -114, 44, 44);
    view.defPosition("c9", 282, -70, 44, 44);
    view.defPosition("d9", 326, -26, 44, 44);
    view.defPosition("e9", 370, 18, 44, 44);
    view.defPosition("f9", 414, 62, 44, 44);
    view.defPosition("g9", 458, 106, 44, 44);
    view.defPosition("h9", 502, 150, 44, 44);
    view.defPosition("i9", 546, 194, 44, 44);
    view.defPosition("a8", 150, -114, 44, 44);
    view.defPosition("b8", 194, -70, 44, 44);
    view.defPosition("c8", 238, -26, 44, 44);
    view.defPosition("d8", 282, 18, 44, 44);
    view.defPosition("e8", 326, 62, 44, 44);
    view.defPosition("f8", 370, 106, 44, 44);
    view.defPosition("g8", 414, 150, 44, 44);
    view.defPosition("h8", 458, 194, 44, 44);
    view.defPosition("i8", 502, 238, 44, 44);
    view.defPosition("a7", 106, -70, 44, 44);
    view.defPosition("b7", 150, -26, 44, 44);
    view.defPosition("c7", 194, 18, 44, 44);
    view.defPosition("d7", 238, 62, 44, 44);
    view.defPosition("e7", 282, 106, 44, 44);
    view.defPosition("f7", 326, 150, 44, 44);
    view.defPosition("g7", 370, 194, 44, 44);
    view.defPosition("h7", 414, 238, 44, 44);
    view.defPosition("i7", 458, 282, 44, 44);
    view.defPosition("a6", 62, -26, 44, 44);
    view.defPosition("b6", 106, 18, 44, 44);
    view.defPosition("c6", 150, 62, 44, 44);
    view.defPosition("d6", 194, 106, 44, 44);
    view.defPosition("e6", 238, 150, 44, 44);
    view.defPosition("f6", 282, 194, 44, 44);
    view.defPosition("g6", 326, 238, 44, 44);
    view.defPosition("h6", 370, 282, 44, 44);
    view.defPosition("i6", 414, 326, 44, 44);
    view.defPosition("a5", 18, 18, 44, 44);
    view.defPosition("b5", 62, 62, 44, 44);
    view.defPosition("c5", 106, 106, 44, 44);
    view.defPosition("d5", 150, 150, 44, 44);
    view.defPosition("e5", 194, 194, 44, 44);
    view.defPosition("f5", 238, 238, 44, 44);
    view.defPosition("g5", 282, 282, 44, 44);
    view.defPosition("h5", 326, 326, 44, 44);
    view.defPosition("i5", 370, 370, 44, 44);
    view.defPosition("a4", -26, 62, 44, 44);
    view.defPosition("b4", 18, 106, 44, 44);
    view.defPosition("c4", 62, 150, 44, 44);
    view.defPosition("d4", 106, 194, 44, 44);
    view.defPosition("e4", 150, 238, 44, 44);
    view.defPosition("f4", 194, 282, 44, 44);
    view.defPosition("g4", 238, 326, 44, 44);
    view.defPosition("h4", 282, 370, 44, 44);
    view.defPosition("i4", 326, 414, 44, 44);
    view.defPosition("a3", -70, 106, 44, 44);
    view.defPosition("b3", -26, 150, 44, 44);
    view.defPosition("c3", 18, 194, 44, 44);
    view.defPosition("d3", 62, 238, 44, 44);
    view.defPosition("e3", 106, 282, 44, 44);
    view.defPosition("f3", 150, 326, 44, 44);
    view.defPosition("g3", 194, 370, 44, 44);
    view.defPosition("h3", 238, 414, 44, 44);
    view.defPosition("i3", 282, 458, 44, 44);
    view.defPosition("a2", -114, 150, 44, 44);
    view.defPosition("b2", -70, 194, 44, 44);
    view.defPosition("c2", -26, 238, 44, 44);
    view.defPosition("d2", 18, 282, 44, 44);
    view.defPosition("e2", 62, 326, 44, 44);
    view.defPosition("f2", 106, 370, 44, 44);
    view.defPosition("g2", 150, 414, 44, 44);
    view.defPosition("h2", 194, 458, 44, 44);
    view.defPosition("i2", 238, 502, 44, 44);
    view.defPosition("a1", -158, 194, 44, 44);
    view.defPosition("b1", -114, 238, 44, 44);
    view.defPosition("c1", -70, 282, 44, 44);
    view.defPosition("d1", -26, 326, 44, 44);
    view.defPosition("e1", 18, 370, 44, 44);
    view.defPosition("f1", 62, 414, 44, 44);
    view.defPosition("g1", 106, 458, 44, 44);
    view.defPosition("h1", 150, 502, 44, 44);
    view.defPosition("i1", 194, 546, 44, 44);
}
