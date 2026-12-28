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
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "from");
    design.checkVersion("shared-pieces", "true");
    design.checkVersion("hex-invariant", "true");
    design.checkVersion("hex-goal", "true");
    //	added after z2j conversion
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-drops", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Black", [2, 4, 0, 5, 1, 3]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);
    design.addTurn(2);
    design.repeatMark();
    design.addTurn(1, [0]);
    design.addTurn(2, [0]);


    design.addPosition("k11", [12, 0, 0, 1, 11, 0]);
    design.addPosition("j11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("i11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("h11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("g11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("f11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("e11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("d11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("c11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("b11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("a11", [0, 0, 0, 0, 11, -1]);
    design.addPosition("k10", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a10", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k9", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a9", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k8", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a8", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k7", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a7", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k6", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a6", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k5", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a5", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k4", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a4", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k3", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a3", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k2", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a2", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k1", [0, -11, 0, 1, 0, 0]);
    design.addPosition("j1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("i1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("h1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("g1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("f1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("e1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("d1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("c1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("b1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("a1", [0, -11, -12, 0, 0, -1]);

    design.addZone("start-zone", 2, [120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110]);
    design.addZone("start-zone", 1, [120, 109, 98, 87, 76, 65, 54, 43, 32, 21, 10]);
    design.addZone("stop-zone", 2, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    design.addZone("stop-zone", 1, [110, 99, 88, 77, 66, 55, 44, 33, 22, 11, 0]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addMove(0, 1, [], 1);

//    design.reserve("Black", "Stone", 200);
//    design.reserve("White", "Stone", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
 
    view.defPosition("k11", 207, 106, 18, 20);
    view.defPosition("j11", 225, 116, 18, 20);
    view.defPosition("i11", 243, 126, 18, 20);
    view.defPosition("h11", 261, 136, 18, 20);
    view.defPosition("g11", 279, 146, 18, 20);
    view.defPosition("f11", 297, 156, 18, 20);
    view.defPosition("e11", 315, 166, 18, 20);
    view.defPosition("d11", 333, 176, 18, 20);
    view.defPosition("c11", 351, 186, 18, 20);
    view.defPosition("b11", 369, 196, 18, 20);
    view.defPosition("a11", 387, 206, 18, 20);
    view.defPosition("k10", 189, 116, 18, 20);
    view.defPosition("j10", 207, 126, 18, 20);
    view.defPosition("i10", 225, 136, 18, 20);
    view.defPosition("h10", 243, 146, 18, 20);
    view.defPosition("g10", 261, 156, 18, 20);
    view.defPosition("f10", 279, 166, 18, 20);
    view.defPosition("e10", 297, 176, 18, 20);
    view.defPosition("d10", 315, 186, 18, 20);
    view.defPosition("c10", 333, 196, 18, 20);
    view.defPosition("b10", 351, 206, 18, 20);
    view.defPosition("a10", 369, 216, 18, 20);
    view.defPosition("k9", 171, 126, 18, 20);
    view.defPosition("j9", 189, 136, 18, 20);
    view.defPosition("i9", 207, 146, 18, 20);
    view.defPosition("h9", 225, 156, 18, 20);
    view.defPosition("g9", 243, 166, 18, 20);
    view.defPosition("f9", 261, 176, 18, 20);
    view.defPosition("e9", 279, 186, 18, 20);
    view.defPosition("d9", 297, 196, 18, 20);
    view.defPosition("c9", 315, 206, 18, 20);
    view.defPosition("b9", 333, 216, 18, 20);
    view.defPosition("a9", 351, 226, 18, 20);
    view.defPosition("k8", 153, 136, 18, 20);
    view.defPosition("j8", 171, 146, 18, 20);
    view.defPosition("i8", 189, 156, 18, 20);
    view.defPosition("h8", 207, 166, 18, 20);
    view.defPosition("g8", 225, 176, 18, 20);
    view.defPosition("f8", 243, 186, 18, 20);
    view.defPosition("e8", 261, 196, 18, 20);
    view.defPosition("d8", 279, 206, 18, 20);
    view.defPosition("c8", 297, 216, 18, 20);
    view.defPosition("b8", 315, 226, 18, 20);
    view.defPosition("a8", 333, 236, 18, 20);
    view.defPosition("k7", 135, 146, 18, 20);
    view.defPosition("j7", 153, 156, 18, 20);
    view.defPosition("i7", 171, 166, 18, 20);
    view.defPosition("h7", 189, 176, 18, 20);
    view.defPosition("g7", 207, 186, 18, 20);
    view.defPosition("f7", 225, 196, 18, 20);
    view.defPosition("e7", 243, 206, 18, 20);
    view.defPosition("d7", 261, 216, 18, 20);
    view.defPosition("c7", 279, 226, 18, 20);
    view.defPosition("b7", 297, 236, 18, 20);
    view.defPosition("a7", 315, 246, 18, 20);
    view.defPosition("k6", 117, 156, 18, 20);
    view.defPosition("j6", 135, 166, 18, 20);
    view.defPosition("i6", 153, 176, 18, 20);
    view.defPosition("h6", 171, 186, 18, 20);
    view.defPosition("g6", 189, 196, 18, 20);
    view.defPosition("f6", 207, 206, 18, 20);
    view.defPosition("e6", 225, 216, 18, 20);
    view.defPosition("d6", 243, 226, 18, 20);
    view.defPosition("c6", 261, 236, 18, 20);
    view.defPosition("b6", 279, 246, 18, 20);
    view.defPosition("a6", 297, 256, 18, 20);
    view.defPosition("k5", 99, 166, 18, 20);
    view.defPosition("j5", 117, 176, 18, 20);
    view.defPosition("i5", 135, 186, 18, 20);
    view.defPosition("h5", 153, 196, 18, 20);
    view.defPosition("g5", 171, 206, 18, 20);
    view.defPosition("f5", 189, 216, 18, 20);
    view.defPosition("e5", 207, 226, 18, 20);
    view.defPosition("d5", 225, 236, 18, 20);
    view.defPosition("c5", 243, 246, 18, 20);
    view.defPosition("b5", 261, 256, 18, 20);
    view.defPosition("a5", 279, 266, 18, 20);
    view.defPosition("k4", 81, 176, 18, 20);
    view.defPosition("j4", 99, 186, 18, 20);
    view.defPosition("i4", 117, 196, 18, 20);
    view.defPosition("h4", 135, 206, 18, 20);
    view.defPosition("g4", 153, 216, 18, 20);
    view.defPosition("f4", 171, 226, 18, 20);
    view.defPosition("e4", 189, 236, 18, 20);
    view.defPosition("d4", 207, 246, 18, 20);
    view.defPosition("c4", 225, 256, 18, 20);
    view.defPosition("b4", 243, 266, 18, 20);
    view.defPosition("a4", 261, 276, 18, 20);
    view.defPosition("k3", 63, 186, 18, 20);
    view.defPosition("j3", 81, 196, 18, 20);
    view.defPosition("i3", 99, 206, 18, 20);
    view.defPosition("h3", 117, 216, 18, 20);
    view.defPosition("g3", 135, 226, 18, 20);
    view.defPosition("f3", 153, 236, 18, 20);
    view.defPosition("e3", 171, 246, 18, 20);
    view.defPosition("d3", 189, 256, 18, 20);
    view.defPosition("c3", 207, 266, 18, 20);
    view.defPosition("b3", 225, 276, 18, 20);
    view.defPosition("a3", 243, 286, 18, 20);
    view.defPosition("k2", 45, 196, 18, 20);
    view.defPosition("j2", 63, 206, 18, 20);
    view.defPosition("i2", 81, 216, 18, 20);
    view.defPosition("h2", 99, 226, 18, 20);
    view.defPosition("g2", 117, 236, 18, 20);
    view.defPosition("f2", 135, 246, 18, 20);
    view.defPosition("e2", 153, 256, 18, 20);
    view.defPosition("d2", 171, 266, 18, 20);
    view.defPosition("c2", 189, 276, 18, 20);
    view.defPosition("b2", 207, 286, 18, 20);
    view.defPosition("a2", 225, 296, 18, 20);
    view.defPosition("k1", 27, 206, 18, 20);
    view.defPosition("j1", 45, 216, 18, 20);
    view.defPosition("i1", 63, 226, 18, 20);
    view.defPosition("h1", 81, 236, 18, 20);
    view.defPosition("g1", 99, 246, 18, 20);
    view.defPosition("f1", 117, 256, 18, 20);
    view.defPosition("e1", 135, 266, 18, 20);
    view.defPosition("d1", 153, 276, 18, 20);
    view.defPosition("c1", 171, 286, 18, 20);
    view.defPosition("b1", 189, 296, 18, 20);
    view.defPosition("a1", 207, 306, 18, 20);
}
