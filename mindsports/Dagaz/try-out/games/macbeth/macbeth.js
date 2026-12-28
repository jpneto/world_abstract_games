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
    design.checkVersion("animate-drops", "false");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-drops", "true");		//	'all' as an option requested by C.
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("macbeth-extension", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Black", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("k11", [0, 0, 0, 1, 0, 11]);
    design.addPosition("j11", [12, 0, 0, 1, -1, 0]);
    design.addPosition("i11", [0, 0, 0, 1, -1, 11]);
    design.addPosition("h11", [12, 0, 0, 1, -1, 0]);
    design.addPosition("g11", [0, 0, 0, 1, -1, 11]);
    design.addPosition("f11", [12, 0, 0, 0, -1, 0]);
    design.addPosition("e11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k10", [12, -11, 0, 0, 0, 11]);
    design.addPosition("j10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i10", [12, -11, -12, 0, 0, 11]);
    design.addPosition("h10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g10", [12, -11, -12, 0, 0, 11]);
    design.addPosition("f10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e10", [12, 0, -12, 0, 0, 11]);
    design.addPosition("d10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k9", [0, -11, 0, 1, 0, 11]);
    design.addPosition("j9", [12, 0, -12, 1, -1, 0]);
    design.addPosition("i9", [0, -11, 0, 1, -1, 11]);
    design.addPosition("h9", [12, 0, -12, 1, -1, 0]);
    design.addPosition("g9", [0, -11, 0, 1, -1, 11]);
    design.addPosition("f9", [12, 0, -12, 1, -1, 0]);
    design.addPosition("e9", [0, -11, 0, 1, -1, 11]);
    design.addPosition("d9", [12, 0, -12, 0, -1, 0]);
    design.addPosition("c9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k8", [12, -11, 0, 0, 0, 11]);
    design.addPosition("j8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i8", [12, -11, -12, 0, 0, 11]);
    design.addPosition("h8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g8", [12, -11, -12, 0, 0, 11]);
    design.addPosition("f8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e8", [12, -11, -12, 0, 0, 11]);
    design.addPosition("d8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c8", [12, 0, -12, 0, 0, 11]);
    design.addPosition("b8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k7", [0, -11, 0, 1, 0, 11]);
    design.addPosition("j7", [12, 0, -12, 1, -1, 0]);
    design.addPosition("i7", [0, -11, 0, 1, -1, 11]);
    design.addPosition("h7", [12, 0, -12, 1, -1, 0]);
    design.addPosition("g7", [0, -11, 0, 1, -1, 11]);
    design.addPosition("f7", [12, 0, -12, 1, -1, 0]);
    design.addPosition("e7", [0, -11, 0, 1, -1, 11]);
    design.addPosition("d7", [12, 0, -12, 1, -1, 0]);
    design.addPosition("c7", [0, -11, 0, 1, -1, 11]);
    design.addPosition("b7", [12, 0, -12, 0, -1, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k6", [12, -11, 0, 0, 0, 0]);
    design.addPosition("j6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i6", [12, -11, -12, 0, 0, 11]);
    design.addPosition("h6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g6", [12, -11, -12, 0, 0, 11]);
    design.addPosition("f6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e6", [12, -11, -12, 0, 0, 11]);
    design.addPosition("d6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c6", [12, -11, -12, 0, 0, 11]);
    design.addPosition("b6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a6", [0, 0, -12, 0, 0, 11]);
    design.addPosition("k5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j5", [12, 0, -12, 1, 0, 0]);
    design.addPosition("i5", [0, -11, 0, 1, -1, 11]);
    design.addPosition("h5", [12, 0, -12, 1, -1, 0]);
    design.addPosition("g5", [0, -11, 0, 1, -1, 11]);
    design.addPosition("f5", [12, 0, -12, 1, -1, 0]);
    design.addPosition("e5", [0, -11, 0, 1, -1, 11]);
    design.addPosition("d5", [12, 0, -12, 1, -1, 0]);
    design.addPosition("c5", [0, -11, 0, 1, -1, 11]);
    design.addPosition("b5", [12, 0, -12, 1, -1, 0]);
    design.addPosition("a5", [0, -11, 0, 0, -1, 11]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i4", [12, -11, -12, 0, 0, 0]);
    design.addPosition("h4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g4", [12, -11, -12, 0, 0, 11]);
    design.addPosition("f4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e4", [12, -11, -12, 0, 0, 11]);
    design.addPosition("d4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c4", [12, -11, -12, 0, 0, 11]);
    design.addPosition("b4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a4", [0, -11, -12, 0, 0, 11]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h3", [12, 0, -12, 1, 0, 0]);
    design.addPosition("g3", [0, -11, 0, 1, -1, 11]);
    design.addPosition("f3", [12, 0, -12, 1, -1, 0]);
    design.addPosition("e3", [0, -11, 0, 1, -1, 11]);
    design.addPosition("d3", [12, 0, -12, 1, -1, 0]);
    design.addPosition("c3", [0, -11, 0, 1, -1, 11]);
    design.addPosition("b3", [12, 0, -12, 1, -1, 0]);
    design.addPosition("a3", [0, -11, 0, 0, -1, 11]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g2", [12, -11, -12, 0, 0, 0]);
    design.addPosition("f2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e2", [12, -11, -12, 0, 0, 11]);
    design.addPosition("d2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c2", [12, -11, -12, 0, 0, 11]);
    design.addPosition("b2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a2", [0, -11, -12, 0, 0, 11]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f1", [0, 0, -12, 1, 0, 0]);
    design.addPosition("e1", [0, -11, 0, 1, -1, 0]);
    design.addPosition("d1", [0, 0, -12, 1, -1, 0]);
    design.addPosition("c1", [0, -11, 0, 1, -1, 0]);
    design.addPosition("b1", [0, 0, -12, 1, -1, 0]);
    design.addPosition("a1", [0, -11, 0, 0, -1, 0]);

    design.addZone("board-zone", 2, [0, 11, 1, 22, 2, 33, 23, 13, 3, 44, 24, 4, 55, 45, 35, 25, 15, 5, 46, 26, 67, 57, 47, 37, 27, 17, 68, 48, 28, 79, 69, 59, 49, 39, 29, 70, 50, 91, 81, 71, 61, 51, 41, 92, 72, 52, 103, 93, 83, 73, 63, 53, 94, 74, 115, 105, 95, 85, 75, 65, 116, 96, 76, 117, 107, 97, 87, 118, 98, 119, 109, 120]);
    design.addZone("board-zone", 1, [0, 11, 1, 22, 2, 33, 23, 13, 3, 44, 24, 4, 55, 45, 35, 25, 15, 5, 46, 26, 67, 57, 47, 37, 27, 17, 68, 48, 28, 79, 69, 59, 49, 39, 29, 70, 50, 91, 81, 71, 61, 51, 41, 92, 72, 52, 103, 93, 83, 73, 63, 53, 94, 74, 115, 105, 95, 85, 75, 65, 116, 96, 76, 117, 107, 97, 87, 118, 98, 119, 109, 120]);
    design.addZone("strong", 2, [120, 65, 5, 0, 55, 115]);
    design.addZone("strong", 1, [120, 65, 5, 0, 55, 115]);
    design.addZone("weak", 2, [109, 76, 53, 17, 4, 1, 11, 44, 67, 103, 116, 119]);
    design.addZone("weak", 1, [109, 76, 53, 17, 4, 1, 11, 44, 67, 103, 116, 119]);
    design.addZone("center-zone", 2, [72, 61, 49, 48, 59, 71]);
    design.addZone("center-zone", 1, [72, 61, 49, 48, 59, 71]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	3);	// center-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// center-type
    design.addPriority(1);			// normal-type

    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 1);
    design.addDrop(0, 1, [], 0);

//    design.reserve("White", "Stone", 81);
//    design.reserve("Black", "Stone", 81);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
 
    view.defPosition("k11", 200, 6, 31, 38);
    view.defPosition("j11", 231, 25, 31, 38);
    view.defPosition("i11", 262, 44, 31, 38);
    view.defPosition("h11", 293, 63, 31, 38);
    view.defPosition("g11", 324, 82, 31, 38);
    view.defPosition("f11", 355, 101, 31, 38);
    view.defPosition("e11", 386, 120, 31, 38);
    view.defPosition("d11", 417, 139, 31, 38);
    view.defPosition("c11", 448, 158, 31, 38);
    view.defPosition("b11", 479, 177, 31, 38);
    view.defPosition("a11", 510, 196, 31, 38);
    view.defPosition("k10", 169, 25, 31, 38);
    view.defPosition("j10", 200, 44, 31, 38);
    view.defPosition("i10", 231, 63, 31, 38);
    view.defPosition("h10", 262, 82, 31, 38);
    view.defPosition("g10", 293, 101, 31, 38);
    view.defPosition("f10", 324, 120, 31, 38);
    view.defPosition("e10", 355, 139, 31, 38);
    view.defPosition("d10", 386, 158, 31, 38);
    view.defPosition("c10", 417, 177, 31, 38);
    view.defPosition("b10", 448, 196, 31, 38);
    view.defPosition("a10", 479, 215, 31, 38);
    view.defPosition("k9", 138, 44, 31, 38);
    view.defPosition("j9", 169, 63, 31, 38);
    view.defPosition("i9", 200, 82, 31, 38);
    view.defPosition("h9", 231, 101, 31, 38);
    view.defPosition("g9", 262, 120, 31, 38);
    view.defPosition("f9", 293, 139, 31, 38);
    view.defPosition("e9", 324, 158, 31, 38);
    view.defPosition("d9", 355, 177, 31, 38);
    view.defPosition("c9", 386, 196, 31, 38);
    view.defPosition("b9", 417, 215, 31, 38);
    view.defPosition("a9", 448, 234, 31, 38);
    view.defPosition("k8", 107, 63, 31, 38);
    view.defPosition("j8", 138, 82, 31, 38);
    view.defPosition("i8", 169, 101, 31, 38);
    view.defPosition("h8", 200, 120, 31, 38);
    view.defPosition("g8", 231, 139, 31, 38);
    view.defPosition("f8", 262, 158, 31, 38);
    view.defPosition("e8", 293, 177, 31, 38);
    view.defPosition("d8", 324, 196, 31, 38);
    view.defPosition("c8", 355, 215, 31, 38);
    view.defPosition("b8", 386, 234, 31, 38);
    view.defPosition("a8", 417, 253, 31, 38);
    view.defPosition("k7", 76, 82, 31, 38);
    view.defPosition("j7", 107, 101, 31, 38);
    view.defPosition("i7", 138, 120, 31, 38);
    view.defPosition("h7", 169, 139, 31, 38);
    view.defPosition("g7", 200, 158, 31, 38);
    view.defPosition("f7", 231, 177, 31, 38);
    view.defPosition("e7", 262, 196, 31, 38);
    view.defPosition("d7", 293, 215, 31, 38);
    view.defPosition("c7", 324, 234, 31, 38);
    view.defPosition("b7", 355, 253, 31, 38);
    view.defPosition("a7", 386, 272, 31, 38);
    view.defPosition("k6", 45, 101, 31, 38);
    view.defPosition("j6", 76, 120, 31, 38);
    view.defPosition("i6", 107, 139, 31, 38);
    view.defPosition("h6", 138, 158, 31, 38);
    view.defPosition("g6", 169, 177, 31, 38);
    view.defPosition("f6", 200, 196, 31, 38);
    view.defPosition("e6", 231, 215, 31, 38);
    view.defPosition("d6", 262, 234, 31, 38);
    view.defPosition("c6", 293, 253, 31, 38);
    view.defPosition("b6", 324, 272, 31, 38);
    view.defPosition("a6", 355, 291, 31, 38);
    view.defPosition("k5", 14, 120, 31, 38);
    view.defPosition("j5", 45, 139, 31, 38);
    view.defPosition("i5", 76, 158, 31, 38);
    view.defPosition("h5", 107, 177, 31, 38);
    view.defPosition("g5", 138, 196, 31, 38);
    view.defPosition("f5", 169, 215, 31, 38);
    view.defPosition("e5", 200, 234, 31, 38);
    view.defPosition("d5", 231, 253, 31, 38);
    view.defPosition("c5", 262, 272, 31, 38);
    view.defPosition("b5", 293, 291, 31, 38);
    view.defPosition("a5", 324, 310, 31, 38);
    view.defPosition("k4", -17, 139, 31, 38);
    view.defPosition("j4", 14, 158, 31, 38);
    view.defPosition("i4", 45, 177, 31, 38);
    view.defPosition("h4", 76, 196, 31, 38);
    view.defPosition("g4", 107, 215, 31, 38);
    view.defPosition("f4", 138, 234, 31, 38);
    view.defPosition("e4", 169, 253, 31, 38);
    view.defPosition("d4", 200, 272, 31, 38);
    view.defPosition("c4", 231, 291, 31, 38);
    view.defPosition("b4", 262, 310, 31, 38);
    view.defPosition("a4", 293, 329, 31, 38);
    view.defPosition("k3", -48, 158, 31, 38);
    view.defPosition("j3", -17, 177, 31, 38);
    view.defPosition("i3", 14, 196, 31, 38);
    view.defPosition("h3", 45, 215, 31, 38);
    view.defPosition("g3", 76, 234, 31, 38);
    view.defPosition("f3", 107, 253, 31, 38);
    view.defPosition("e3", 138, 272, 31, 38);
    view.defPosition("d3", 169, 291, 31, 38);
    view.defPosition("c3", 200, 310, 31, 38);
    view.defPosition("b3", 231, 329, 31, 38);
    view.defPosition("a3", 262, 348, 31, 38);
    view.defPosition("k2", -79, 177, 31, 38);
    view.defPosition("j2", -48, 196, 31, 38);
    view.defPosition("i2", -17, 215, 31, 38);
    view.defPosition("h2", 14, 234, 31, 38);
    view.defPosition("g2", 45, 253, 31, 38);
    view.defPosition("f2", 76, 272, 31, 38);
    view.defPosition("e2", 107, 291, 31, 38);
    view.defPosition("d2", 138, 310, 31, 38);
    view.defPosition("c2", 169, 329, 31, 38);
    view.defPosition("b2", 200, 348, 31, 38);
    view.defPosition("a2", 231, 367, 31, 38);
    view.defPosition("k1", -110, 196, 31, 38);
    view.defPosition("j1", -79, 215, 31, 38);
    view.defPosition("i1", -48, 234, 31, 38);
    view.defPosition("h1", -17, 253, 31, 38);
    view.defPosition("g1", 14, 272, 31, 38);
    view.defPosition("f1", 45, 291, 31, 38);
    view.defPosition("e1", 76, 310, 31, 38);
    view.defPosition("d1", 107, 329, 31, 38);
    view.defPosition("c1", 138, 348, 31, 38);
    view.defPosition("b1", 169, 367, 31, 38);
    view.defPosition("a1", 200, 386, 31, 38);
}
