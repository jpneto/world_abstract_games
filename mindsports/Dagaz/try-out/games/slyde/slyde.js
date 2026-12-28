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
    design.checkVersion("drag-n-drop", "false");
    design.checkVersion("shared-pieces", "true");
    design.checkVersion("slyde-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("mir-hor");
    design.addDirection("mir-ver");

    design.addPlayer("White", [1, 0, 3, 2, 4, 5]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a12", [0, 1, 12, 0, 11, 132]);
    design.addPosition("b12", [-1, 1, 12, 0, 9, 132]);
    design.addPosition("c12", [-1, 1, 12, 0, 7, 132]);
    design.addPosition("d12", [-1, 1, 12, 0, 5, 132]);
    design.addPosition("e12", [-1, 1, 12, 0, 3, 132]);
    design.addPosition("f12", [-1, 1, 12, 0, 1, 132]);
    design.addPosition("g12", [-1, 1, 12, 0, -1, 132]);
    design.addPosition("h12", [-1, 1, 12, 0, -3, 132]);
    design.addPosition("i12", [-1, 1, 12, 0, -5, 132]);
    design.addPosition("j12", [-1, 1, 12, 0, -7, 132]);
    design.addPosition("k12", [-1, 1, 12, 0, -9, 132]);
    design.addPosition("l12", [-1, 0, 12, 0, -11, 132]);
    design.addPosition("a11", [0, 1, 12, -12, 11, 108]);
    design.addPosition("b11", [-1, 1, 12, -12, 9, 108]);
    design.addPosition("c11", [-1, 1, 12, -12, 7, 108]);
    design.addPosition("d11", [-1, 1, 12, -12, 5, 108]);
    design.addPosition("e11", [-1, 1, 12, -12, 3, 108]);
    design.addPosition("f11", [-1, 1, 12, -12, 1, 108]);
    design.addPosition("g11", [-1, 1, 12, -12, -1, 108]);
    design.addPosition("h11", [-1, 1, 12, -12, -3, 108]);
    design.addPosition("i11", [-1, 1, 12, -12, -5, 108]);
    design.addPosition("j11", [-1, 1, 12, -12, -7, 108]);
    design.addPosition("k11", [-1, 1, 12, -12, -9, 108]);
    design.addPosition("l11", [-1, 0, 12, -12, -11, 108]);
    design.addPosition("a10", [0, 1, 12, -12, 11, 84]);
    design.addPosition("b10", [-1, 1, 12, -12, 9, 84]);
    design.addPosition("c10", [-1, 1, 12, -12, 7, 84]);
    design.addPosition("d10", [-1, 1, 12, -12, 5, 84]);
    design.addPosition("e10", [-1, 1, 12, -12, 3, 84]);
    design.addPosition("f10", [-1, 1, 12, -12, 1, 84]);
    design.addPosition("g10", [-1, 1, 12, -12, -1, 84]);
    design.addPosition("h10", [-1, 1, 12, -12, -3, 84]);
    design.addPosition("i10", [-1, 1, 12, -12, -5, 84]);
    design.addPosition("j10", [-1, 1, 12, -12, -7, 84]);
    design.addPosition("k10", [-1, 1, 12, -12, -9, 84]);
    design.addPosition("l10", [-1, 0, 12, -12, -11, 84]);
    design.addPosition("a9", [0, 1, 12, -12, 11, 60]);
    design.addPosition("b9", [-1, 1, 12, -12, 9, 60]);
    design.addPosition("c9", [-1, 1, 12, -12, 7, 60]);
    design.addPosition("d9", [-1, 1, 12, -12, 5, 60]);
    design.addPosition("e9", [-1, 1, 12, -12, 3, 60]);
    design.addPosition("f9", [-1, 1, 12, -12, 1, 60]);
    design.addPosition("g9", [-1, 1, 12, -12, -1, 60]);
    design.addPosition("h9", [-1, 1, 12, -12, -3, 60]);
    design.addPosition("i9", [-1, 1, 12, -12, -5, 60]);
    design.addPosition("j9", [-1, 1, 12, -12, -7, 60]);
    design.addPosition("k9", [-1, 1, 12, -12, -9, 60]);
    design.addPosition("l9", [-1, 0, 12, -12, -11, 60]);
    design.addPosition("a8", [0, 1, 12, -12, 11, 36]);
    design.addPosition("b8", [-1, 1, 12, -12, 9, 36]);
    design.addPosition("c8", [-1, 1, 12, -12, 7, 36]);
    design.addPosition("d8", [-1, 1, 12, -12, 5, 36]);
    design.addPosition("e8", [-1, 1, 12, -12, 3, 36]);
    design.addPosition("f8", [-1, 1, 12, -12, 1, 36]);
    design.addPosition("g8", [-1, 1, 12, -12, -1, 36]);
    design.addPosition("h8", [-1, 1, 12, -12, -3, 36]);
    design.addPosition("i8", [-1, 1, 12, -12, -5, 36]);
    design.addPosition("j8", [-1, 1, 12, -12, -7, 36]);
    design.addPosition("k8", [-1, 1, 12, -12, -9, 36]);
    design.addPosition("l8", [-1, 0, 12, -12, -11, 36]);
    design.addPosition("a7", [0, 1, 12, -12, 11, 12]);
    design.addPosition("b7", [-1, 1, 12, -12, 9, 12]);
    design.addPosition("c7", [-1, 1, 12, -12, 7, 12]);
    design.addPosition("d7", [-1, 1, 12, -12, 5, 12]);
    design.addPosition("e7", [-1, 1, 12, -12, 3, 12]);
    design.addPosition("f7", [-1, 1, 12, -12, 1, 12]);
    design.addPosition("g7", [-1, 1, 12, -12, -1, 12]);
    design.addPosition("h7", [-1, 1, 12, -12, -3, 12]);
    design.addPosition("i7", [-1, 1, 12, -12, -5, 12]);
    design.addPosition("j7", [-1, 1, 12, -12, -7, 12]);
    design.addPosition("k7", [-1, 1, 12, -12, -9, 12]);
    design.addPosition("l7", [-1, 0, 12, -12, -11, 12]);
    design.addPosition("a6", [0, 1, 12, -12, 11, -12]);
    design.addPosition("b6", [-1, 1, 12, -12, 9, -12]);
    design.addPosition("c6", [-1, 1, 12, -12, 7, -12]);
    design.addPosition("d6", [-1, 1, 12, -12, 5, -12]);
    design.addPosition("e6", [-1, 1, 12, -12, 3, -12]);
    design.addPosition("f6", [-1, 1, 12, -12, 1, -12]);
    design.addPosition("g6", [-1, 1, 12, -12, -1, -12]);
    design.addPosition("h6", [-1, 1, 12, -12, -3, -12]);
    design.addPosition("i6", [-1, 1, 12, -12, -5, -12]);
    design.addPosition("j6", [-1, 1, 12, -12, -7, -12]);
    design.addPosition("k6", [-1, 1, 12, -12, -9, -12]);
    design.addPosition("l6", [-1, 0, 12, -12, -11, -12]);
    design.addPosition("a5", [0, 1, 12, -12, 11, -36]);
    design.addPosition("b5", [-1, 1, 12, -12, 9, -36]);
    design.addPosition("c5", [-1, 1, 12, -12, 7, -36]);
    design.addPosition("d5", [-1, 1, 12, -12, 5, -36]);
    design.addPosition("e5", [-1, 1, 12, -12, 3, -36]);
    design.addPosition("f5", [-1, 1, 12, -12, 1, -36]);
    design.addPosition("g5", [-1, 1, 12, -12, -1, -36]);
    design.addPosition("h5", [-1, 1, 12, -12, -3, -36]);
    design.addPosition("i5", [-1, 1, 12, -12, -5, -36]);
    design.addPosition("j5", [-1, 1, 12, -12, -7, -36]);
    design.addPosition("k5", [-1, 1, 12, -12, -9, -36]);
    design.addPosition("l5", [-1, 0, 12, -12, -11, -36]);
    design.addPosition("a4", [0, 1, 12, -12, 11, -60]);
    design.addPosition("b4", [-1, 1, 12, -12, 9, -60]);
    design.addPosition("c4", [-1, 1, 12, -12, 7, -60]);
    design.addPosition("d4", [-1, 1, 12, -12, 5, -60]);
    design.addPosition("e4", [-1, 1, 12, -12, 3, -60]);
    design.addPosition("f4", [-1, 1, 12, -12, 1, -60]);
    design.addPosition("g4", [-1, 1, 12, -12, -1, -60]);
    design.addPosition("h4", [-1, 1, 12, -12, -3, -60]);
    design.addPosition("i4", [-1, 1, 12, -12, -5, -60]);
    design.addPosition("j4", [-1, 1, 12, -12, -7, -60]);
    design.addPosition("k4", [-1, 1, 12, -12, -9, -60]);
    design.addPosition("l4", [-1, 0, 12, -12, -11, -60]);
    design.addPosition("a3", [0, 1, 12, -12, 11, -84]);
    design.addPosition("b3", [-1, 1, 12, -12, 9, -84]);
    design.addPosition("c3", [-1, 1, 12, -12, 7, -84]);
    design.addPosition("d3", [-1, 1, 12, -12, 5, -84]);
    design.addPosition("e3", [-1, 1, 12, -12, 3, -84]);
    design.addPosition("f3", [-1, 1, 12, -12, 1, -84]);
    design.addPosition("g3", [-1, 1, 12, -12, -1, -84]);
    design.addPosition("h3", [-1, 1, 12, -12, -3, -84]);
    design.addPosition("i3", [-1, 1, 12, -12, -5, -84]);
    design.addPosition("j3", [-1, 1, 12, -12, -7, -84]);
    design.addPosition("k3", [-1, 1, 12, -12, -9, -84]);
    design.addPosition("l3", [-1, 0, 12, -12, -11, -84]);
    design.addPosition("a2", [0, 1, 12, -12, 11, -108]);
    design.addPosition("b2", [-1, 1, 12, -12, 9, -108]);
    design.addPosition("c2", [-1, 1, 12, -12, 7, -108]);
    design.addPosition("d2", [-1, 1, 12, -12, 5, -108]);
    design.addPosition("e2", [-1, 1, 12, -12, 3, -108]);
    design.addPosition("f2", [-1, 1, 12, -12, 1, -108]);
    design.addPosition("g2", [-1, 1, 12, -12, -1, -108]);
    design.addPosition("h2", [-1, 1, 12, -12, -3, -108]);
    design.addPosition("i2", [-1, 1, 12, -12, -5, -108]);
    design.addPosition("j2", [-1, 1, 12, -12, -7, -108]);
    design.addPosition("k2", [-1, 1, 12, -12, -9, -108]);
    design.addPosition("l2", [-1, 0, 12, -12, -11, -108]);
    design.addPosition("a1", [0, 1, 0, -12, 11, -132]);
    design.addPosition("b1", [-1, 1, 0, -12, 9, -132]);
    design.addPosition("c1", [-1, 1, 0, -12, 7, -132]);
    design.addPosition("d1", [-1, 1, 0, -12, 5, -132]);
    design.addPosition("e1", [-1, 1, 0, -12, 3, -132]);
    design.addPosition("f1", [-1, 1, 0, -12, 1, -132]);
    design.addPosition("g1", [-1, 1, 0, -12, -1, -132]);
    design.addPosition("h1", [-1, 1, 0, -12, -3, -132]);
    design.addPosition("i1", [-1, 1, 0, -12, -5, -132]);
    design.addPosition("j1", [-1, 1, 0, -12, -7, -132]);
    design.addPosition("k1", [-1, 1, 0, -12, -9, -132]);
    design.addPosition("l1", [-1, 0, 0, -12, -11, -132]);

    design.addZone("top-half-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]);
    design.addZone("top-half-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]);
    design.addZone("bot-half-zone", 1, [72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143]);
    design.addZone("bot-half-zone", 2, [72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143]);
    design.addZone("left-half-zone", 1, [0, 1, 2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 24, 25, 26, 27, 28, 29, 36, 37, 38, 39, 40, 41, 48, 49, 50, 51, 52, 53, 60, 61, 62, 63, 64, 65, 72, 73, 74, 75, 76, 77, 84, 85, 86, 87, 88, 89, 96, 97, 98, 99, 100, 101, 108, 109, 110, 111, 112, 113, 120, 121, 122, 123, 124, 125, 132, 133, 134, 135, 136, 137]);
    design.addZone("left-half-zone", 2, [0, 1, 2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 24, 25, 26, 27, 28, 29, 36, 37, 38, 39, 40, 41, 48, 49, 50, 51, 52, 53, 60, 61, 62, 63, 64, 65, 72, 73, 74, 75, 76, 77, 84, 85, 86, 87, 88, 89, 96, 97, 98, 99, 100, 101, 108, 109, 110, 111, 112, 113, 120, 121, 122, 123, 124, 125, 132, 133, 134, 135, 136, 137]);
    design.addZone("right-half-zone", 1, [6, 7, 8, 9, 10, 11, 18, 19, 20, 21, 22, 23, 30, 31, 32, 33, 34, 35, 42, 43, 44, 45, 46, 47, 54, 55, 56, 57, 58, 59, 66, 67, 68, 69, 70, 71, 78, 79, 80, 81, 82, 83, 90, 91, 92, 93, 94, 95, 102, 103, 104, 105, 106, 107, 114, 115, 116, 117, 118, 119, 126, 127, 128, 129, 130, 131, 138, 139, 140, 141, 142, 143]);
    design.addZone("right-half-zone", 2, [6, 7, 8, 9, 10, 11, 18, 19, 20, 21, 22, 23, 30, 31, 32, 33, 34, 35, 42, 43, 44, 45, 46, 47, 54, 55, 56, 57, 58, 59, 66, 67, 68, 69, 70, 71, 78, 79, 80, 81, 82, 83, 90, 91, 92, 93, 94, 95, 102, 103, 104, 105, 106, 107, 114, 115, 116, 117, 118, 119, 126, 127, 128, 129, 130, 131, 138, 139, 140, 141, 142, 143]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.LITERAL,	0);	// Man
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	6);
    design.addCommand(0, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	23);	// opposite
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PROMOTE,	1);	// Man2
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PROMOTE,	0);	// Man
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [3, 3], 0);
    design.addMove(0, 0, [2, 2], 0);
    design.addMove(0, 0, [1, 1], 0);
    design.addMove(0, 0, [0, 0], 0);
    design.addMove(0, 1, [], 1);

    design.addPiece("Man2", 1);
    design.addMove(1, 2, [], 1);

    design.setup("White", "Man", 0);
    design.setup("White", "Man", 2);
    design.setup("White", "Man", 4);
    design.setup("White", "Man", 6);
    design.setup("White", "Man", 8);
    design.setup("White", "Man", 10);
    design.setup("White", "Man", 13);
    design.setup("White", "Man", 15);
    design.setup("White", "Man", 17);
    design.setup("White", "Man", 19);
    design.setup("White", "Man", 21);
    design.setup("White", "Man", 23);
    design.setup("White", "Man", 24);
    design.setup("White", "Man", 26);
    design.setup("White", "Man", 28);
    design.setup("White", "Man", 30);
    design.setup("White", "Man", 32);
    design.setup("White", "Man", 34);
    design.setup("White", "Man", 37);
    design.setup("White", "Man", 39);
    design.setup("White", "Man", 41);
    design.setup("White", "Man", 43);
    design.setup("White", "Man", 45);
    design.setup("White", "Man", 47);
    design.setup("White", "Man", 48);
    design.setup("White", "Man", 50);
    design.setup("White", "Man", 52);
    design.setup("White", "Man", 54);
    design.setup("White", "Man", 56);
    design.setup("White", "Man", 58);
    design.setup("White", "Man", 61);
    design.setup("White", "Man", 63);
    design.setup("White", "Man", 65);
    design.setup("White", "Man", 67);
    design.setup("White", "Man", 69);
    design.setup("White", "Man", 71);
    design.setup("White", "Man", 72);
    design.setup("White", "Man", 74);
    design.setup("White", "Man", 76);
    design.setup("White", "Man", 78);
    design.setup("White", "Man", 80);
    design.setup("White", "Man", 82);
    design.setup("White", "Man", 85);
    design.setup("White", "Man", 87);
    design.setup("White", "Man", 89);
    design.setup("White", "Man", 91);
    design.setup("White", "Man", 93);
    design.setup("White", "Man", 95);
    design.setup("White", "Man", 96);
    design.setup("White", "Man", 98);
    design.setup("White", "Man", 100);
    design.setup("White", "Man", 102);
    design.setup("White", "Man", 104);
    design.setup("White", "Man", 106);
    design.setup("White", "Man", 109);
    design.setup("White", "Man", 111);
    design.setup("White", "Man", 113);
    design.setup("White", "Man", 115);
    design.setup("White", "Man", 117);
    design.setup("White", "Man", 119);
    design.setup("White", "Man", 120);
    design.setup("White", "Man", 122);
    design.setup("White", "Man", 124);
    design.setup("White", "Man", 126);
    design.setup("White", "Man", 128);
    design.setup("White", "Man", 130);
    design.setup("White", "Man", 133);
    design.setup("White", "Man", 135);
    design.setup("White", "Man", 137);
    design.setup("White", "Man", 139);
    design.setup("White", "Man", 141);
    design.setup("White", "Man", 143);
    design.setup("Black", "Man", 1);
    design.setup("Black", "Man", 3);
    design.setup("Black", "Man", 5);
    design.setup("Black", "Man", 7);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 11);
    design.setup("Black", "Man", 12);
    design.setup("Black", "Man", 14);
    design.setup("Black", "Man", 16);
    design.setup("Black", "Man", 18);
    design.setup("Black", "Man", 20);
    design.setup("Black", "Man", 22);
    design.setup("Black", "Man", 25);
    design.setup("Black", "Man", 27);
    design.setup("Black", "Man", 29);
    design.setup("Black", "Man", 31);
    design.setup("Black", "Man", 33);
    design.setup("Black", "Man", 35);
    design.setup("Black", "Man", 36);
    design.setup("Black", "Man", 38);
    design.setup("Black", "Man", 40);
    design.setup("Black", "Man", 42);
    design.setup("Black", "Man", 44);
    design.setup("Black", "Man", 46);
    design.setup("Black", "Man", 49);
    design.setup("Black", "Man", 51);
    design.setup("Black", "Man", 53);
    design.setup("Black", "Man", 55);
    design.setup("Black", "Man", 57);
    design.setup("Black", "Man", 59);
    design.setup("Black", "Man", 60);
    design.setup("Black", "Man", 62);
    design.setup("Black", "Man", 64);
    design.setup("Black", "Man", 66);
    design.setup("Black", "Man", 68);
    design.setup("Black", "Man", 70);
    design.setup("Black", "Man", 73);
    design.setup("Black", "Man", 75);
    design.setup("Black", "Man", 77);
    design.setup("Black", "Man", 79);
    design.setup("Black", "Man", 81);
    design.setup("Black", "Man", 83);
    design.setup("Black", "Man", 84);
    design.setup("Black", "Man", 86);
    design.setup("Black", "Man", 88);
    design.setup("Black", "Man", 90);
    design.setup("Black", "Man", 92);
    design.setup("Black", "Man", 94);
    design.setup("Black", "Man", 97);
    design.setup("Black", "Man", 99);
    design.setup("Black", "Man", 101);
    design.setup("Black", "Man", 103);
    design.setup("Black", "Man", 105);
    design.setup("Black", "Man", 107);
    design.setup("Black", "Man", 108);
    design.setup("Black", "Man", 110);
    design.setup("Black", "Man", 112);
    design.setup("Black", "Man", 114);
    design.setup("Black", "Man", 116);
    design.setup("Black", "Man", 118);
    design.setup("Black", "Man", 121);
    design.setup("Black", "Man", 123);
    design.setup("Black", "Man", 125);
    design.setup("Black", "Man", 127);
    design.setup("Black", "Man", 129);
    design.setup("Black", "Man", 131);
    design.setup("Black", "Man", 132);
    design.setup("Black", "Man", 134);
    design.setup("Black", "Man", 136);
    design.setup("Black", "Man", 138);
    design.setup("Black", "Man", 140);
    design.setup("Black", "Man", 142);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteMan2", "White Man2");
    view.defPiece("BlackMan2", "Black Man2");
 
    view.defPosition("a12", 20, 14, 33, 33);
    view.defPosition("b12", 53, 14, 33, 33);
    view.defPosition("c12", 86, 14, 33, 33);
    view.defPosition("d12", 119, 14, 33, 33);
    view.defPosition("e12", 152, 14, 33, 33);
    view.defPosition("f12", 185, 14, 33, 33);
    view.defPosition("g12", 218, 14, 33, 33);
    view.defPosition("h12", 251, 14, 33, 33);
    view.defPosition("i12", 284, 14, 33, 33);
    view.defPosition("j12", 317, 14, 33, 33);
    view.defPosition("k12", 350, 14, 33, 33);
    view.defPosition("l12", 383, 14, 33, 33);
    view.defPosition("a11", 20, 47, 33, 33);
    view.defPosition("b11", 53, 47, 33, 33);
    view.defPosition("c11", 86, 47, 33, 33);
    view.defPosition("d11", 119, 47, 33, 33);
    view.defPosition("e11", 152, 47, 33, 33);
    view.defPosition("f11", 185, 47, 33, 33);
    view.defPosition("g11", 218, 47, 33, 33);
    view.defPosition("h11", 251, 47, 33, 33);
    view.defPosition("i11", 284, 47, 33, 33);
    view.defPosition("j11", 317, 47, 33, 33);
    view.defPosition("k11", 350, 47, 33, 33);
    view.defPosition("l11", 383, 47, 33, 33);
    view.defPosition("a10", 20, 80, 33, 33);
    view.defPosition("b10", 53, 80, 33, 33);
    view.defPosition("c10", 86, 80, 33, 33);
    view.defPosition("d10", 119, 80, 33, 33);
    view.defPosition("e10", 152, 80, 33, 33);
    view.defPosition("f10", 185, 80, 33, 33);
    view.defPosition("g10", 218, 80, 33, 33);
    view.defPosition("h10", 251, 80, 33, 33);
    view.defPosition("i10", 284, 80, 33, 33);
    view.defPosition("j10", 317, 80, 33, 33);
    view.defPosition("k10", 350, 80, 33, 33);
    view.defPosition("l10", 383, 80, 33, 33);
    view.defPosition("a9", 20, 113, 33, 33);
    view.defPosition("b9", 53, 113, 33, 33);
    view.defPosition("c9", 86, 113, 33, 33);
    view.defPosition("d9", 119, 113, 33, 33);
    view.defPosition("e9", 152, 113, 33, 33);
    view.defPosition("f9", 185, 113, 33, 33);
    view.defPosition("g9", 218, 113, 33, 33);
    view.defPosition("h9", 251, 113, 33, 33);
    view.defPosition("i9", 284, 113, 33, 33);
    view.defPosition("j9", 317, 113, 33, 33);
    view.defPosition("k9", 350, 113, 33, 33);
    view.defPosition("l9", 383, 113, 33, 33);
    view.defPosition("a8", 20, 146, 33, 33);
    view.defPosition("b8", 53, 146, 33, 33);
    view.defPosition("c8", 86, 146, 33, 33);
    view.defPosition("d8", 119, 146, 33, 33);
    view.defPosition("e8", 152, 146, 33, 33);
    view.defPosition("f8", 185, 146, 33, 33);
    view.defPosition("g8", 218, 146, 33, 33);
    view.defPosition("h8", 251, 146, 33, 33);
    view.defPosition("i8", 284, 146, 33, 33);
    view.defPosition("j8", 317, 146, 33, 33);
    view.defPosition("k8", 350, 146, 33, 33);
    view.defPosition("l8", 383, 146, 33, 33);
    view.defPosition("a7", 20, 179, 33, 33);
    view.defPosition("b7", 53, 179, 33, 33);
    view.defPosition("c7", 86, 179, 33, 33);
    view.defPosition("d7", 119, 179, 33, 33);
    view.defPosition("e7", 152, 179, 33, 33);
    view.defPosition("f7", 185, 179, 33, 33);
    view.defPosition("g7", 218, 179, 33, 33);
    view.defPosition("h7", 251, 179, 33, 33);
    view.defPosition("i7", 284, 179, 33, 33);
    view.defPosition("j7", 317, 179, 33, 33);
    view.defPosition("k7", 350, 179, 33, 33);
    view.defPosition("l7", 383, 179, 33, 33);
    view.defPosition("a6", 20, 212, 33, 33);
    view.defPosition("b6", 53, 212, 33, 33);
    view.defPosition("c6", 86, 212, 33, 33);
    view.defPosition("d6", 119, 212, 33, 33);
    view.defPosition("e6", 152, 212, 33, 33);
    view.defPosition("f6", 185, 212, 33, 33);
    view.defPosition("g6", 218, 212, 33, 33);
    view.defPosition("h6", 251, 212, 33, 33);
    view.defPosition("i6", 284, 212, 33, 33);
    view.defPosition("j6", 317, 212, 33, 33);
    view.defPosition("k6", 350, 212, 33, 33);
    view.defPosition("l6", 383, 212, 33, 33);
    view.defPosition("a5", 20, 245, 33, 33);
    view.defPosition("b5", 53, 245, 33, 33);
    view.defPosition("c5", 86, 245, 33, 33);
    view.defPosition("d5", 119, 245, 33, 33);
    view.defPosition("e5", 152, 245, 33, 33);
    view.defPosition("f5", 185, 245, 33, 33);
    view.defPosition("g5", 218, 245, 33, 33);
    view.defPosition("h5", 251, 245, 33, 33);
    view.defPosition("i5", 284, 245, 33, 33);
    view.defPosition("j5", 317, 245, 33, 33);
    view.defPosition("k5", 350, 245, 33, 33);
    view.defPosition("l5", 383, 245, 33, 33);
    view.defPosition("a4", 20, 278, 33, 33);
    view.defPosition("b4", 53, 278, 33, 33);
    view.defPosition("c4", 86, 278, 33, 33);
    view.defPosition("d4", 119, 278, 33, 33);
    view.defPosition("e4", 152, 278, 33, 33);
    view.defPosition("f4", 185, 278, 33, 33);
    view.defPosition("g4", 218, 278, 33, 33);
    view.defPosition("h4", 251, 278, 33, 33);
    view.defPosition("i4", 284, 278, 33, 33);
    view.defPosition("j4", 317, 278, 33, 33);
    view.defPosition("k4", 350, 278, 33, 33);
    view.defPosition("l4", 383, 278, 33, 33);
    view.defPosition("a3", 20, 311, 33, 33);
    view.defPosition("b3", 53, 311, 33, 33);
    view.defPosition("c3", 86, 311, 33, 33);
    view.defPosition("d3", 119, 311, 33, 33);
    view.defPosition("e3", 152, 311, 33, 33);
    view.defPosition("f3", 185, 311, 33, 33);
    view.defPosition("g3", 218, 311, 33, 33);
    view.defPosition("h3", 251, 311, 33, 33);
    view.defPosition("i3", 284, 311, 33, 33);
    view.defPosition("j3", 317, 311, 33, 33);
    view.defPosition("k3", 350, 311, 33, 33);
    view.defPosition("l3", 383, 311, 33, 33);
    view.defPosition("a2", 20, 344, 33, 33);
    view.defPosition("b2", 53, 344, 33, 33);
    view.defPosition("c2", 86, 344, 33, 33);
    view.defPosition("d2", 119, 344, 33, 33);
    view.defPosition("e2", 152, 344, 33, 33);
    view.defPosition("f2", 185, 344, 33, 33);
    view.defPosition("g2", 218, 344, 33, 33);
    view.defPosition("h2", 251, 344, 33, 33);
    view.defPosition("i2", 284, 344, 33, 33);
    view.defPosition("j2", 317, 344, 33, 33);
    view.defPosition("k2", 350, 344, 33, 33);
    view.defPosition("l2", 383, 344, 33, 33);
    view.defPosition("a1", 20, 377, 33, 33);
    view.defPosition("b1", 53, 377, 33, 33);
    view.defPosition("c1", 86, 377, 33, 33);
    view.defPosition("d1", 119, 377, 33, 33);
    view.defPosition("e1", 152, 377, 33, 33);
    view.defPosition("f1", 185, 377, 33, 33);
    view.defPosition("g1", 218, 377, 33, 33);
    view.defPosition("h1", 251, 377, 33, 33);
    view.defPosition("i1", 284, 377, 33, 33);
    view.defPosition("j1", 317, 377, 33, 33);
    view.defPosition("k1", 350, 377, 33, 33);
    view.defPosition("l1", 383, 377, 33, 33);
}
