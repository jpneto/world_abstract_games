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
    design.checkVersion("hexemergo-restrictions", "true");
    design.checkVersion("hexemergo-extension", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [2, 4, 0, 5, 1, 3]);
    design.addPlayer("Black", [2, 3, 0, 1, 5, 4]);
 //   design.addTurn(1);
 //   design.addTurn(2);


    design.addPosition("g7", [8, 0, 0, 1, 7, 0]);
    design.addPosition("f7", [8, 0, 0, 1, 7, -1]);
    design.addPosition("e7", [8, 0, 0, 1, 7, -1]);
    design.addPosition("d7", [8, 0, 0, 0, 7, -1]);
    design.addPosition("c7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g6", [8, -7, 0, 1, 7, 0]);
    design.addPosition("f6", [8, -7, -8, 1, 7, -1]);
    design.addPosition("e6", [8, -7, -8, 1, 7, -1]);
    design.addPosition("d6", [8, -7, -8, 1, 7, -1]);
    design.addPosition("c6", [8, 0, -8, 0, 7, -1]);
    design.addPosition("b6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g5", [8, -7, 0, 1, 7, 0]);
    design.addPosition("f5", [8, -7, -8, 1, 7, -1]);
    design.addPosition("e5", [8, -7, -8, 1, 7, -1]);
    design.addPosition("d5", [8, -7, -8, 1, 7, -1]);
    design.addPosition("c5", [8, -7, -8, 1, 7, -1]);
    design.addPosition("b5", [8, 0, -8, 0, 7, -1]);
    design.addPosition("a5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g4", [8, -7, 0, 1, 0, 0]);
    design.addPosition("f4", [8, -7, -8, 1, 7, -1]);
    design.addPosition("e4", [8, -7, -8, 1, 7, -1]);
    design.addPosition("d4", [8, -7, -8, 1, 7, -1]);
    design.addPosition("c4", [8, -7, -8, 1, 7, -1]);
    design.addPosition("b4", [8, -7, -8, 1, 7, -1]);
    design.addPosition("a4", [0, 0, -8, 0, 7, -1]);
    design.addPosition("g3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f3", [8, -7, -8, 1, 0, 0]);
    design.addPosition("e3", [8, -7, -8, 1, 7, -1]);
    design.addPosition("d3", [8, -7, -8, 1, 7, -1]);
    design.addPosition("c3", [8, -7, -8, 1, 7, -1]);
    design.addPosition("b3", [8, -7, -8, 1, 7, -1]);
    design.addPosition("a3", [0, -7, -8, 0, 7, -1]);
    design.addPosition("g2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e2", [8, -7, -8, 1, 0, 0]);
    design.addPosition("d2", [8, -7, -8, 1, 7, -1]);
    design.addPosition("c2", [8, -7, -8, 1, 7, -1]);
    design.addPosition("b2", [8, -7, -8, 1, 7, -1]);
    design.addPosition("a2", [0, -7, -8, 0, 7, -1]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d1", [0, -7, -8, 1, 0, 0]);
    design.addPosition("c1", [0, -7, -8, 1, 0, -1]);
    design.addPosition("b1", [0, -7, -8, 1, 0, -1]);
    design.addPosition("a1", [0, -7, -8, 0, 0, -1]);

    design.addZone("board-zone", 1, [0, 7, 1, 14, 8, 2, 21, 15, 9, 3, 22, 16, 10, 29, 23, 17, 11, 30, 24, 18, 37, 31, 25, 19, 38, 32, 26, 45, 39, 33, 27, 46, 40, 34, 47, 41, 48]);
    design.addZone("board-zone", 2, [0, 7, 1, 14, 8, 2, 21, 15, 9, 3, 22, 16, 10, 29, 23, 17, 11, 30, 24, 18, 37, 31, 25, 19, 38, 32, 26, 45, 39, 33, 27, 46, 40, 34, 47, 41, 48]);
    design.addZone("center-zone", 1, [24]);
    design.addZone("center-zone", 2, [24]);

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
    design.addMove(0, 0, [2, 2], 0);
    design.addMove(0, 0, [0, 0], 0);
    design.addMove(0, 0, [5, 5], 0);
    design.addMove(0, 0, [1, 1], 0);
    design.addMove(0, 0, [4, 4], 0);
    design.addMove(0, 0, [3, 3], 0);
    design.addMove(0, 1, [2], 2);
    design.addMove(0, 1, [0], 2);
    design.addMove(0, 1, [5], 2);
    design.addMove(0, 1, [1], 2);
    design.addMove(0, 1, [4], 2);
    design.addMove(0, 1, [3], 2);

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
 
    view.defPosition("g7", 195, 55, 40, 46);
    view.defPosition("f7", 235, 78, 40, 46);
    view.defPosition("e7", 275, 101, 40, 46);
    view.defPosition("d7", 315, 124, 40, 46);
    view.defPosition("c7", 355, 147, 40, 46);
    view.defPosition("b7", 395, 170, 40, 46);
    view.defPosition("a7", 435, 193, 40, 46);
    view.defPosition("g6", 155, 78, 40, 46);
    view.defPosition("f6", 195, 101, 40, 46);
    view.defPosition("e6", 235, 124, 40, 46);
    view.defPosition("d6", 275, 147, 40, 46);
    view.defPosition("c6", 315, 170, 40, 46);
    view.defPosition("b6", 355, 193, 40, 46);
    view.defPosition("a6", 395, 216, 40, 46);
    view.defPosition("g5", 115, 101, 40, 46);
    view.defPosition("f5", 155, 124, 40, 46);
    view.defPosition("e5", 195, 147, 40, 46);
    view.defPosition("d5", 235, 170, 40, 46);
    view.defPosition("c5", 275, 193, 40, 46);
    view.defPosition("b5", 315, 216, 40, 46);
    view.defPosition("a5", 355, 239, 40, 46);
    view.defPosition("g4", 75, 124, 40, 46);
    view.defPosition("f4", 115, 147, 40, 46);
    view.defPosition("e4", 155, 170, 40, 46);
    view.defPosition("d4", 195, 193, 40, 46);
    view.defPosition("c4", 235, 216, 40, 46);
    view.defPosition("b4", 275, 239, 40, 46);
    view.defPosition("a4", 315, 262, 40, 46);
    view.defPosition("g3", 35, 147, 40, 46);
    view.defPosition("f3", 75, 170, 40, 46);
    view.defPosition("e3", 115, 193, 40, 46);
    view.defPosition("d3", 155, 216, 40, 46);
    view.defPosition("c3", 195, 239, 40, 46);
    view.defPosition("b3", 235, 262, 40, 46);
    view.defPosition("a3", 275, 285, 40, 46);
    view.defPosition("g2", -5, 170, 40, 46);
    view.defPosition("f2", 35, 193, 40, 46);
    view.defPosition("e2", 75, 216, 40, 46);
    view.defPosition("d2", 115, 239, 40, 46);
    view.defPosition("c2", 155, 262, 40, 46);
    view.defPosition("b2", 195, 285, 40, 46);
    view.defPosition("a2", 235, 308, 40, 46);
    view.defPosition("g1", -45, 193, 40, 46);
    view.defPosition("f1", -5, 216, 40, 46);
    view.defPosition("e1", 35, 239, 40, 46);
    view.defPosition("d1", 75, 262, 40, 46);
    view.defPosition("c1", 115, 285, 40, 46);
    view.defPosition("b1", 155, 308, 40, 46);
    view.defPosition("a1", 195, 331, 40, 46);
}
