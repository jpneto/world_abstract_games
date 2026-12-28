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
    design.checkVersion("smart-moves", "false");
    design.checkVersion("pass-turn", "false");
    design.checkVersion("sytransquare-invariant", "true");
    design.checkVersion("sytransquare-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("White", [1, 0, 3, 2]);
    design.addPlayer("Black", [0, 1, 2, 3]);
    design.addTurn(1, [0]);
    design.addTurn(2, [0,1]);
    design.repeatMark();
    design.addTurn(1, [2]);
    design.addTurn(2, [2]);


    design.addPosition("a11", [0, 1, 11, 0]);
    design.addPosition("b11", [-1, 1, 11, 0]);
    design.addPosition("c11", [-1, 1, 11, 0]);
    design.addPosition("d11", [-1, 1, 11, 0]);
    design.addPosition("e11", [-1, 1, 11, 0]);
    design.addPosition("f11", [-1, 1, 11, 0]);
    design.addPosition("g11", [-1, 1, 11, 0]);
    design.addPosition("h11", [-1, 1, 11, 0]);
    design.addPosition("i11", [-1, 1, 11, 0]);
    design.addPosition("j11", [-1, 1, 11, 0]);
    design.addPosition("k11", [-1, 0, 11, 0]);
    design.addPosition("a10", [0, 1, 11, -11]);
    design.addPosition("b10", [-1, 1, 11, -11]);
    design.addPosition("c10", [-1, 1, 11, -11]);
    design.addPosition("d10", [-1, 1, 11, -11]);
    design.addPosition("e10", [-1, 1, 11, -11]);
    design.addPosition("f10", [-1, 1, 11, -11]);
    design.addPosition("g10", [-1, 1, 11, -11]);
    design.addPosition("h10", [-1, 1, 11, -11]);
    design.addPosition("i10", [-1, 1, 11, -11]);
    design.addPosition("j10", [-1, 1, 11, -11]);
    design.addPosition("k10", [-1, 0, 11, -11]);
    design.addPosition("a9", [0, 1, 11, -11]);
    design.addPosition("b9", [-1, 1, 11, -11]);
    design.addPosition("c9", [-1, 1, 11, -11]);
    design.addPosition("d9", [-1, 1, 11, -11]);
    design.addPosition("e9", [-1, 1, 11, -11]);
    design.addPosition("f9", [-1, 1, 11, -11]);
    design.addPosition("g9", [-1, 1, 11, -11]);
    design.addPosition("h9", [-1, 1, 11, -11]);
    design.addPosition("i9", [-1, 1, 11, -11]);
    design.addPosition("j9", [-1, 1, 11, -11]);
    design.addPosition("k9", [-1, 0, 11, -11]);
    design.addPosition("a8", [0, 1, 11, -11]);
    design.addPosition("b8", [-1, 1, 11, -11]);
    design.addPosition("c8", [-1, 1, 11, -11]);
    design.addPosition("d8", [-1, 1, 11, -11]);
    design.addPosition("e8", [-1, 1, 11, -11]);
    design.addPosition("f8", [-1, 1, 11, -11]);
    design.addPosition("g8", [-1, 1, 11, -11]);
    design.addPosition("h8", [-1, 1, 11, -11]);
    design.addPosition("i8", [-1, 1, 11, -11]);
    design.addPosition("j8", [-1, 1, 11, -11]);
    design.addPosition("k8", [-1, 0, 11, -11]);
    design.addPosition("a7", [0, 1, 11, -11]);
    design.addPosition("b7", [-1, 1, 11, -11]);
    design.addPosition("c7", [-1, 1, 11, -11]);
    design.addPosition("d7", [-1, 1, 11, -11]);
    design.addPosition("e7", [-1, 1, 11, -11]);
    design.addPosition("f7", [-1, 1, 11, -11]);
    design.addPosition("g7", [-1, 1, 11, -11]);
    design.addPosition("h7", [-1, 1, 11, -11]);
    design.addPosition("i7", [-1, 1, 11, -11]);
    design.addPosition("j7", [-1, 1, 11, -11]);
    design.addPosition("k7", [-1, 0, 11, -11]);
    design.addPosition("a6", [0, 1, 11, -11]);
    design.addPosition("b6", [-1, 1, 11, -11]);
    design.addPosition("c6", [-1, 1, 11, -11]);
    design.addPosition("d6", [-1, 1, 11, -11]);
    design.addPosition("e6", [-1, 1, 11, -11]);
    design.addPosition("f6", [-1, 1, 11, -11]);
    design.addPosition("g6", [-1, 1, 11, -11]);
    design.addPosition("h6", [-1, 1, 11, -11]);
    design.addPosition("i6", [-1, 1, 11, -11]);
    design.addPosition("j6", [-1, 1, 11, -11]);
    design.addPosition("k6", [-1, 0, 11, -11]);
    design.addPosition("a5", [0, 1, 11, -11]);
    design.addPosition("b5", [-1, 1, 11, -11]);
    design.addPosition("c5", [-1, 1, 11, -11]);
    design.addPosition("d5", [-1, 1, 11, -11]);
    design.addPosition("e5", [-1, 1, 11, -11]);
    design.addPosition("f5", [-1, 1, 11, -11]);
    design.addPosition("g5", [-1, 1, 11, -11]);
    design.addPosition("h5", [-1, 1, 11, -11]);
    design.addPosition("i5", [-1, 1, 11, -11]);
    design.addPosition("j5", [-1, 1, 11, -11]);
    design.addPosition("k5", [-1, 0, 11, -11]);
    design.addPosition("a4", [0, 1, 11, -11]);
    design.addPosition("b4", [-1, 1, 11, -11]);
    design.addPosition("c4", [-1, 1, 11, -11]);
    design.addPosition("d4", [-1, 1, 11, -11]);
    design.addPosition("e4", [-1, 1, 11, -11]);
    design.addPosition("f4", [-1, 1, 11, -11]);
    design.addPosition("g4", [-1, 1, 11, -11]);
    design.addPosition("h4", [-1, 1, 11, -11]);
    design.addPosition("i4", [-1, 1, 11, -11]);
    design.addPosition("j4", [-1, 1, 11, -11]);
    design.addPosition("k4", [-1, 0, 11, -11]);
    design.addPosition("a3", [0, 1, 11, -11]);
    design.addPosition("b3", [-1, 1, 11, -11]);
    design.addPosition("c3", [-1, 1, 11, -11]);
    design.addPosition("d3", [-1, 1, 11, -11]);
    design.addPosition("e3", [-1, 1, 11, -11]);
    design.addPosition("f3", [-1, 1, 11, -11]);
    design.addPosition("g3", [-1, 1, 11, -11]);
    design.addPosition("h3", [-1, 1, 11, -11]);
    design.addPosition("i3", [-1, 1, 11, -11]);
    design.addPosition("j3", [-1, 1, 11, -11]);
    design.addPosition("k3", [-1, 0, 11, -11]);
    design.addPosition("a2", [0, 1, 11, -11]);
    design.addPosition("b2", [-1, 1, 11, -11]);
    design.addPosition("c2", [-1, 1, 11, -11]);
    design.addPosition("d2", [-1, 1, 11, -11]);
    design.addPosition("e2", [-1, 1, 11, -11]);
    design.addPosition("f2", [-1, 1, 11, -11]);
    design.addPosition("g2", [-1, 1, 11, -11]);
    design.addPosition("h2", [-1, 1, 11, -11]);
    design.addPosition("i2", [-1, 1, 11, -11]);
    design.addPosition("j2", [-1, 1, 11, -11]);
    design.addPosition("k2", [-1, 0, 11, -11]);
    design.addPosition("a1", [0, 1, 0, -11]);
    design.addPosition("b1", [-1, 1, 0, -11]);
    design.addPosition("c1", [-1, 1, 0, -11]);
    design.addPosition("d1", [-1, 1, 0, -11]);
    design.addPosition("e1", [-1, 1, 0, -11]);
    design.addPosition("f1", [-1, 1, 0, -11]);
    design.addPosition("g1", [-1, 1, 0, -11]);
    design.addPosition("h1", [-1, 1, 0, -11]);
    design.addPosition("i1", [-1, 1, 0, -11]);
    design.addPosition("j1", [-1, 1, 0, -11]);
    design.addPosition("k1", [-1, 0, 0, -11]);

    design.addZone("board-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120]);
    design.addZone("board-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120]);
    design.addZone("num-1-zone", 1, [48, 49, 50, 59, 60, 61, 70, 71, 72]);
    design.addZone("num-1-zone", 2, [48, 49, 50, 59, 60, 61, 70, 71, 72]);
    design.addZone("num-2-zone", 1, [24, 25, 26, 27, 28, 29, 30, 35, 36, 37, 38, 39, 40, 41, 46, 47, 51, 52, 57, 58, 62, 63, 68, 69, 73, 74, 79, 80, 81, 82, 83, 84, 85, 90, 91, 92, 93, 94, 95, 96]);
    design.addZone("num-2-zone", 2, [24, 25, 26, 27, 28, 29, 30, 35, 36, 37, 38, 39, 40, 41, 46, 47, 51, 52, 57, 58, 62, 63, 68, 69, 73, 74, 79, 80, 81, 82, 83, 84, 85, 90, 91, 92, 93, 94, 95, 96]);
    design.addZone("num-3-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 31, 32, 33, 34, 42, 43, 44, 45, 53, 54, 55, 56, 64, 65, 66, 67, 75, 76, 77, 78, 86, 87, 88, 89, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120]);
    design.addZone("num-3-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 31, 32, 33, 34, 42, 43, 44, 45, 53, 54, 55, 56, 64, 65, 66, 67, 75, 76, 77, 78, 86, 87, 88, 89, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addDrop(0, 0, [], 2);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/11x11/lastmovedmarker.png");
Dagaz.View.loadImg( "Ko", "images/11x11/ko.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("Ko", "Ko"); 
 
    view.defPosition("a11", 23, 13, 36, 36);
    view.defPosition("b11", 59, 13, 36, 36);
    view.defPosition("c11", 95, 13, 36, 36);
    view.defPosition("d11", 131, 13, 36, 36);
    view.defPosition("e11", 167, 13, 36, 36);
    view.defPosition("f11", 203, 13, 36, 36);
    view.defPosition("g11", 239, 13, 36, 36);
    view.defPosition("h11", 275, 13, 36, 36);
    view.defPosition("i11", 311, 13, 36, 36);
    view.defPosition("j11", 347, 13, 36, 36);
    view.defPosition("k11", 383, 13, 36, 36);
    view.defPosition("a10", 23, 49, 36, 36);
    view.defPosition("b10", 59, 49, 36, 36);
    view.defPosition("c10", 95, 49, 36, 36);
    view.defPosition("d10", 131, 49, 36, 36);
    view.defPosition("e10", 167, 49, 36, 36);
    view.defPosition("f10", 203, 49, 36, 36);
    view.defPosition("g10", 239, 49, 36, 36);
    view.defPosition("h10", 275, 49, 36, 36);
    view.defPosition("i10", 311, 49, 36, 36);
    view.defPosition("j10", 347, 49, 36, 36);
    view.defPosition("k10", 383, 49, 36, 36);
    view.defPosition("a9", 23, 85, 36, 36);
    view.defPosition("b9", 59, 85, 36, 36);
    view.defPosition("c9", 95, 85, 36, 36);
    view.defPosition("d9", 131, 85, 36, 36);
    view.defPosition("e9", 167, 85, 36, 36);
    view.defPosition("f9", 203, 85, 36, 36);
    view.defPosition("g9", 239, 85, 36, 36);
    view.defPosition("h9", 275, 85, 36, 36);
    view.defPosition("i9", 311, 85, 36, 36);
    view.defPosition("j9", 347, 85, 36, 36);
    view.defPosition("k9", 383, 85, 36, 36);
    view.defPosition("a8", 23, 121, 36, 36);
    view.defPosition("b8", 59, 121, 36, 36);
    view.defPosition("c8", 95, 121, 36, 36);
    view.defPosition("d8", 131, 121, 36, 36);
    view.defPosition("e8", 167, 121, 36, 36);
    view.defPosition("f8", 203, 121, 36, 36);
    view.defPosition("g8", 239, 121, 36, 36);
    view.defPosition("h8", 275, 121, 36, 36);
    view.defPosition("i8", 311, 121, 36, 36);
    view.defPosition("j8", 347, 121, 36, 36);
    view.defPosition("k8", 383, 121, 36, 36);
    view.defPosition("a7", 23, 157, 36, 36);
    view.defPosition("b7", 59, 157, 36, 36);
    view.defPosition("c7", 95, 157, 36, 36);
    view.defPosition("d7", 131, 157, 36, 36);
    view.defPosition("e7", 167, 157, 36, 36);
    view.defPosition("f7", 203, 157, 36, 36);
    view.defPosition("g7", 239, 157, 36, 36);
    view.defPosition("h7", 275, 157, 36, 36);
    view.defPosition("i7", 311, 157, 36, 36);
    view.defPosition("j7", 347, 157, 36, 36);
    view.defPosition("k7", 383, 157, 36, 36);
    view.defPosition("a6", 23, 193, 36, 36);
    view.defPosition("b6", 59, 193, 36, 36);
    view.defPosition("c6", 95, 193, 36, 36);
    view.defPosition("d6", 131, 193, 36, 36);
    view.defPosition("e6", 167, 193, 36, 36);
    view.defPosition("f6", 203, 193, 36, 36);
    view.defPosition("g6", 239, 193, 36, 36);
    view.defPosition("h6", 275, 193, 36, 36);
    view.defPosition("i6", 311, 193, 36, 36);
    view.defPosition("j6", 347, 193, 36, 36);
    view.defPosition("k6", 383, 193, 36, 36);
    view.defPosition("a5", 23, 229, 36, 36);
    view.defPosition("b5", 59, 229, 36, 36);
    view.defPosition("c5", 95, 229, 36, 36);
    view.defPosition("d5", 131, 229, 36, 36);
    view.defPosition("e5", 167, 229, 36, 36);
    view.defPosition("f5", 203, 229, 36, 36);
    view.defPosition("g5", 239, 229, 36, 36);
    view.defPosition("h5", 275, 229, 36, 36);
    view.defPosition("i5", 311, 229, 36, 36);
    view.defPosition("j5", 347, 229, 36, 36);
    view.defPosition("k5", 383, 229, 36, 36);
    view.defPosition("a4", 23, 265, 36, 36);
    view.defPosition("b4", 59, 265, 36, 36);
    view.defPosition("c4", 95, 265, 36, 36);
    view.defPosition("d4", 131, 265, 36, 36);
    view.defPosition("e4", 167, 265, 36, 36);
    view.defPosition("f4", 203, 265, 36, 36);
    view.defPosition("g4", 239, 265, 36, 36);
    view.defPosition("h4", 275, 265, 36, 36);
    view.defPosition("i4", 311, 265, 36, 36);
    view.defPosition("j4", 347, 265, 36, 36);
    view.defPosition("k4", 383, 265, 36, 36);
    view.defPosition("a3", 23, 301, 36, 36);
    view.defPosition("b3", 59, 301, 36, 36);
    view.defPosition("c3", 95, 301, 36, 36);
    view.defPosition("d3", 131, 301, 36, 36);
    view.defPosition("e3", 167, 301, 36, 36);
    view.defPosition("f3", 203, 301, 36, 36);
    view.defPosition("g3", 239, 301, 36, 36);
    view.defPosition("h3", 275, 301, 36, 36);
    view.defPosition("i3", 311, 301, 36, 36);
    view.defPosition("j3", 347, 301, 36, 36);
    view.defPosition("k3", 383, 301, 36, 36);
    view.defPosition("a2", 23, 337, 36, 36);
    view.defPosition("b2", 59, 337, 36, 36);
    view.defPosition("c2", 95, 337, 36, 36);
    view.defPosition("d2", 131, 337, 36, 36);
    view.defPosition("e2", 167, 337, 36, 36);
    view.defPosition("f2", 203, 337, 36, 36);
    view.defPosition("g2", 239, 337, 36, 36);
    view.defPosition("h2", 275, 337, 36, 36);
    view.defPosition("i2", 311, 337, 36, 36);
    view.defPosition("j2", 347, 337, 36, 36);
    view.defPosition("k2", 383, 337, 36, 36);
    view.defPosition("a1", 23, 373, 36, 36);
    view.defPosition("b1", 59, 373, 36, 36);
    view.defPosition("c1", 95, 373, 36, 36);
    view.defPosition("d1", 131, 373, 36, 36);
    view.defPosition("e1", 167, 373, 36, 36);
    view.defPosition("f1", 203, 373, 36, 36);
    view.defPosition("g1", 239, 373, 36, 36);
    view.defPosition("h1", 275, 373, 36, 36);
    view.defPosition("i1", 311, 373, 36, 36);
    view.defPosition("j1", 347, 373, 36, 36);
    view.defPosition("k1", 383, 373, 36, 36);
}
