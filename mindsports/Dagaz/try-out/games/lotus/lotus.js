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
    design.checkVersion("animate-drops", "false");
    design.checkVersion("show-drops", "true");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("drag-n-drop", "false");
    design.checkVersion("lotus-invariant", "true");
    design.checkVersion("lotus-extension", "true");

    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("ee");
    design.addDirection("ss");
    design.addDirection("ese");
    design.addDirection("sws");
    design.addDirection("ene");
    design.addDirection("ses");
    design.addDirection("ww");
    design.addDirection("nn");
    design.addDirection("wnw");
    design.addDirection("nen");
    design.addDirection("wsw");
    design.addDirection("nwn");

    design.addPlayer("White", [1, 1, 8, 9, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("t15", [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t14", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t13", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t12", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t11", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t10", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t9", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t8", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t7", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t6", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t5", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t4", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t3", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t2", [1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("t1", [0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x8", [0, 0, 1, 4, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0]);
    design.addPosition("x9", [0, 0, 0, 4, 2, 0, 0, 0, -1, 0, 0, 0, 0, 0]);
    design.addPosition("x7", [0, 0, 0, 0, 2, 5, -2, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x0", [0, 0, 0, 0, 0, 0, 0, 5, 0, 0, -2, 0, 2, 0]);
    design.addPosition("a6", [0, 0, 1, 0, 0, 7, 0, 0, 0, -4, -2, 0, 0, 0]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, -2, 7, -1, -4, 0, 0, 0, 0]);
    design.addPosition("x5", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0]);
    design.addPosition("x6", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -5, 0, 0]);
    design.addPosition("y1", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -5]);
    design.addPosition("y2", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, 0, 0, 0]);
    design.addPosition("x4", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a5", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -7, 4, 0]);
    design.addPosition("a2", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -7]);
    design.addPosition("y3", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, 0, 4, 0]);
    design.addPosition("b6", [0, 0, 1, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("b1", [0, 0, 0, 0, 0, 0, -4, 8, -1, -8, 0, 0, 0, 0]);
    design.addPosition("c6", [0, 0, 1, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("c1", [0, 0, 0, 0, 0, 0, -4, 8, -1, -8, 0, 0, 0, 0]);
    design.addPosition("x3", [0, 0, 0, 8, 4, 0, 0, 0, 0, 0, 0, -8, 0, 0]);
    design.addPosition("a4", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("a3", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -8, 0, 0]);
    design.addPosition("y4", [0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("b5", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -8, 4, 0]);
    design.addPosition("b2", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("c5", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -8, 4, 0]);
    design.addPosition("c2", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("x2", [0, 0, 0, 0, 0, 0, -4, 8, 0, -8, 0, 0, 0, 0]);
    design.addPosition("d6", [0, 0, 1, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("d1", [0, 0, 0, 0, 0, 0, -4, 8, -1, -8, 0, 0, 0, 0]);
    design.addPosition("y5", [0, 0, 0, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("b4", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("b3", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -8, 0, 0]);
    design.addPosition("c4", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("c3", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -8, 0, 0]);
    design.addPosition("x1", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("d5", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -8, 4, 0]);
    design.addPosition("d2", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("y6", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -8, 4, 0]);
    design.addPosition("e6", [0, 0, 1, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("e1", [0, 0, 0, 0, 0, 0, -4, 8, -1, -8, 0, 0, 0, 0]);
    design.addPosition("f6", [0, 0, 1, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("f1", [0, 0, 0, 0, 0, 0, -4, 8, -1, -8, 0, 0, 0, 0]);
    design.addPosition("z0", [0, 0, 0, 8, 4, 0, 0, 0, 0, 0, 0, -8, 0, 0]);
    design.addPosition("d4", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("d3", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -8, 0, 0]);
    design.addPosition("y7", [0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("e5", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -8, 4, 0]);
    design.addPosition("e2", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("f5", [0, 0, 0, 0, 0, 0, 0, 8, 0, 0, -4, -8, 4, 0]);
    design.addPosition("f2", [0, 0, 0, 0, 4, 8, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("z9", [0, 0, 0, 0, 0, 0, -4, 8, 0, -8, 0, 0, 0, 0]);
    design.addPosition("g6", [0, 0, 1, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0, -4, 8, -1, -8, 0, 0, 0, 0]);
    design.addPosition("y8", [0, 0, 0, 0, 0, 8, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("e4", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("e3", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -8, 0, 0]);
    design.addPosition("f4", [0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 4, -8]);
    design.addPosition("f3", [0, 0, 0, 8, 4, 0, 0, 0, -1, 0, 0, -8, 0, 0]);
    design.addPosition("z8", [0, 0, 0, 0, 4, 0, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("g5", [0, 0, 0, 0, 0, 0, 0, 7, 0, 0, -4, -8, 4, 0]);
    design.addPosition("g2", [0, 0, 0, 0, 4, 7, -4, 0, 0, 0, 0, 0, 0, -8]);
    design.addPosition("y9", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -4, -8, 4, 0]);
    design.addPosition("z7", [0, 0, 1, 0, 0, 0, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("z6", [0, 0, 0, 0, 0, 0, -4, 5, -1, -8, 0, 0, 0, 0]);
    design.addPosition("z1", [0, 0, 1, 0, 0, 5, 0, 0, 0, -8, -4, 0, 0, 0]);
    design.addPosition("y0", [0, 0, 0, 0, 0, 0, -4, 0, -1, -8, 0, 0, 0, 0]);
    design.addPosition("g4", [0, 0, 1, 4, 0, 0, 0, 0, 0, 0, 0, 0, 2, -7]);
    design.addPosition("g3", [0, 0, 0, 4, 2, 0, 0, 0, -1, 0, 0, -7, 0, 0]);
    design.addPosition("z5", [0, 0, 0, 0, 2, 0, -2, 0, 0, 0, 0, 0, 0, -5]);
    design.addPosition("z2", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -2, -5, 2, 0]);
    design.addPosition("z4", [0, 0, 1, 0, 0, 0, 0, 0, 0, -4, -2, 0, 0, 0]);
    design.addPosition("z3", [0, 0, 0, 0, 0, 0, -2, 0, -1, -4, 0, 0, 0, 0]);

    design.addZone("board-zone", 1, [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86]);
    design.addZone("board-zone", 2, [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 0);

    design.addPiece("Marker", 1);

    design.reserve("White", "Stone", 100);
    design.setup("White", "Marker", Dagaz.Model.stringToPos( "t8", design));
    design.reserve("Black", "Stone", 100);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteMarker", "White Marker");
    view.defPiece("BlackMarker", "Black Marker");
 
    view.defPosition("t15", 407, 125, 12, 12);
    view.defPosition("t14", 407, 137, 12, 12);
    view.defPosition("t13", 407, 149, 12, 12);
    view.defPosition("t12", 407, 161, 12, 12);
    view.defPosition("t11", 407, 173, 12, 12);
    view.defPosition("t10", 407, 185, 12, 12);
    view.defPosition("t9", 407, 197, 12, 12);
    view.defPosition("t8", 407, 209, 12, 12);
    view.defPosition("t7", 407, 221, 12, 12);
    view.defPosition("t6", 407, 233, 12, 12);
    view.defPosition("t5", 407, 245, 12, 12);
    view.defPosition("t4", 407, 257, 12, 12);
    view.defPosition("t3", 407, 269, 12, 12);
    view.defPosition("t2", 407, 281, 12, 12);
    view.defPosition("t1", 407, 293, 12, 12);
    view.defPosition("x8", 187, 55, 17, 17);
    view.defPosition("x9", 221, 55, 17, 17);
    view.defPosition("x7", 158, 72, 17, 17);
    view.defPosition("x0", 250, 72, 17, 17);
    view.defPosition("a6", 187, 89, 17, 17);
    view.defPosition("a1", 221, 89, 17, 17);
    view.defPosition("x5", 108, 100, 17, 17);
    view.defPosition("x6", 142, 100, 17, 17);
    view.defPosition("y1", 265, 100, 17, 17);
    view.defPosition("y2", 299, 100, 17, 17);
    view.defPosition("x4", 79, 117, 17, 17);
    view.defPosition("a5", 171, 117, 17, 17);
    view.defPosition("a2", 236, 117, 17, 17);
    view.defPosition("y3", 328, 117, 17, 17);
    view.defPosition("b6", 108, 134, 17, 17);
    view.defPosition("b1", 142, 134, 17, 17);
    view.defPosition("c6", 265, 134, 17, 17);
    view.defPosition("c1", 299, 134, 17, 17);
    view.defPosition("x3", 64, 145, 17, 17);
    view.defPosition("a4", 187, 145, 17, 17);
    view.defPosition("a3", 221, 145, 17, 17);
    view.defPosition("y4", 343, 145, 17, 17);
    view.defPosition("b5", 93, 162, 17, 17);
    view.defPosition("b2", 158, 162, 17, 17);
    view.defPosition("c5", 250, 162, 17, 17);
    view.defPosition("c2", 314, 162, 17, 17);
    view.defPosition("x2", 64, 179, 17, 17);
    view.defPosition("d6", 187, 179, 17, 17);
    view.defPosition("d1", 221, 179, 17, 17);
    view.defPosition("y5", 343, 179, 17, 17);
    view.defPosition("b4", 108, 190, 17, 17);
    view.defPosition("b3", 142, 190, 17, 17);
    view.defPosition("c4", 265, 190, 17, 17);
    view.defPosition("c3", 299, 190, 17, 17);
    view.defPosition("x1", 79, 207, 17, 17);
    view.defPosition("d5", 171, 207, 17, 17);
    view.defPosition("d2", 236, 207, 17, 17);
    view.defPosition("y6", 328, 207, 17, 17);
    view.defPosition("e6", 108, 224, 17, 17);
    view.defPosition("e1", 142, 224, 17, 17);
    view.defPosition("f6", 265, 224, 17, 17);
    view.defPosition("f1", 299, 224, 17, 17);
    view.defPosition("z0", 64, 235, 17, 17);
    view.defPosition("d4", 187, 235, 17, 17);
    view.defPosition("d3", 221, 235, 17, 17);
    view.defPosition("y7", 343, 235, 17, 17);
    view.defPosition("e5", 93, 252, 17, 17);
    view.defPosition("e2", 158, 252, 17, 17);
    view.defPosition("f5", 250, 252, 17, 17);
    view.defPosition("f2", 314, 252, 17, 17);
    view.defPosition("z9", 64, 269, 17, 17);
    view.defPosition("g6", 187, 269, 17, 17);
    view.defPosition("g1", 221, 269, 17, 17);
    view.defPosition("y8", 343, 269, 17, 17);
    view.defPosition("e4", 108, 280, 17, 17);
    view.defPosition("e3", 142, 280, 17, 17);
    view.defPosition("f4", 265, 280, 17, 17);
    view.defPosition("f3", 299, 280, 17, 17);
    view.defPosition("z8", 79, 297, 17, 17);
    view.defPosition("g5", 171, 297, 17, 17);
    view.defPosition("g2", 236, 297, 17, 17);
    view.defPosition("y9", 328, 297, 17, 17);
    view.defPosition("z7", 108, 314, 17, 17);
    view.defPosition("z6", 142, 314, 17, 17);
    view.defPosition("z1", 265, 314, 17, 17);
    view.defPosition("y0", 299, 314, 17, 17);
    view.defPosition("g4", 187, 325, 17, 17);
    view.defPosition("g3", 221, 325, 17, 17);
    view.defPosition("z5", 158, 342, 17, 17);
    view.defPosition("z2", 250, 342, 17, 17);
    view.defPosition("z4", 187, 359, 17, 17);
    view.defPosition("z3", 221, 359, 17, 17);
}
