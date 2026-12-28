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

// Dagaz.Model.outerZoneName = "red-zone";

Dagaz.Model.BuildDesign = function(design) {
    design.checkVersion("z2j", "2");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");
 //   design.checkVersion("morelli-setup", "true");
    design.checkVersion("morelli-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5, 6, 7]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a13", [0, 1, 13, 0, 0, 14, 0, 0]);
    design.addPosition("b13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("c13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("d13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("e13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("f13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("g13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("h13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("i13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("j13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("k13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("l13", [-1, 1, 13, 0, 0, 14, 12, 0]);
    design.addPosition("m13", [-1, 0, 13, 0, 0, 0, 12, 0]);
    design.addPosition("a12", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l12", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m12", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a11", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l11", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m11", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a10", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l10", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m10", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a9", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l9", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m9", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a8", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l8", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m8", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a7", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l7", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m7", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a6", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l6", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m6", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a5", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l5", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m5", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a4", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l4", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m4", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a3", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l3", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m3", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a2", [0, 1, 13, -12, -13, 14, 0, 0]);
    design.addPosition("b2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("c2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("d2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("e2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("f2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("g2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("h2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("i2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("j2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("k2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("l2", [-1, 1, 13, -12, -13, 14, 12, -14]);
    design.addPosition("m2", [-1, 0, 13, 0, -13, 0, 12, -14]);
    design.addPosition("a1", [0, 1, 0, -12, -13, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("c1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("d1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("e1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("f1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("g1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("h1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("i1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("j1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("k1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("l1", [-1, 1, 0, -12, -13, 0, 0, -14]);
    design.addPosition("m1", [-1, 0, 0, 0, -13, 0, 0, -14]);

    design.addZone("purple-zone", 2, [84]);
    design.addZone("purple-zone", 1, [84]);
    design.addZone("dblue-zone", 2, [70, 71, 72, 83, 85, 96, 97, 98]);
    design.addZone("dblue-zone", 1, [70, 71, 72, 83, 85, 96, 97, 98]);
    design.addZone("lblue-zone", 2, [56, 57, 58, 59, 60, 69, 73, 82, 86, 95, 99, 108, 109, 110, 111, 112]);
    design.addZone("lblue-zone", 1, [56, 57, 58, 59, 60, 69, 73, 82, 86, 95, 99, 108, 109, 110, 111, 112]);
    design.addZone("green-zone", 2, [42, 43, 44, 45, 46, 47, 48, 55, 61, 68, 74, 81, 87, 94, 100, 107, 113, 120, 121, 122, 123, 124, 125, 126]);
    design.addZone("green-zone", 1, [42, 43, 44, 45, 46, 47, 48, 55, 61, 68, 74, 81, 87, 94, 100, 107, 113, 120, 121, 122, 123, 124, 125, 126]);
    design.addZone("yellow-zone", 2, [28, 29, 30, 31, 32, 33, 34, 35, 36, 41, 49, 54, 62, 67, 75, 80, 88, 93, 101, 106, 114, 119, 127, 132, 133, 134, 135, 136, 137, 138, 139, 140]);
    design.addZone("yellow-zone", 1, [28, 29, 30, 31, 32, 33, 34, 35, 36, 41, 49, 54, 62, 67, 75, 80, 88, 93, 101, 106, 114, 119, 127, 132, 133, 134, 135, 136, 137, 138, 139, 140]);
    design.addZone("orange-zone", 2, [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 27, 37, 40, 50, 53, 63, 66, 76, 79, 89, 92, 102, 105, 115, 118, 128, 131, 141, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154]);
    design.addZone("orange-zone", 1, [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 27, 37, 40, 50, 53, 63, 66, 76, 79, 89, 92, 102, 105, 115, 118, 128, 131, 141, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154]);
    design.addZone("red-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 25, 26, 38, 39, 51, 52, 64, 65, 77, 78, 90, 91, 103, 104, 116, 117, 129, 130, 142, 143, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168]);
    design.addZone("red-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 25, 26, 38, 39, 51, 52, 64, 65, 77, 78, 90, 91, 103, 104, 116, 117, 129, 130, 142, 143, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168]);

    design.addCommand(0, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	6);	// mark
    design.addCommand(1, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	6);	// $7
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	7);	// $8
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	7);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	8);	// $9
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	9);	// $10
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	10);	// $11
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	11);	// $12
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	12);	// $13
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	13);	// $14
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	7);	// back
    design.addCommand(1, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.PARAM,	14);	// $15
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	15);	// $16
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	6);	// mark
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	1);	// $2
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	3);	// $4
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	4);	// $5
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	5);	// $6
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	6);	// $7
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	7);	// $8
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	8);	// $9
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	9);	// $10
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	10);	// $11
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	11);	// $12
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	12);	// $13
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	13);	// $14
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	14);	// $15
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	6);	// red-zone
    design.addCommand(2, ZRF.IF,	19);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	9);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	15);	// $16
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-17);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	6);	// mark
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	3);	// $4
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	4);	// $5
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	5);	// $6
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	6);	// $7
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	7);	// $8
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	8);	// $9
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	9);	// $10
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	10);	// $11
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	11);	// $12
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	12);	// $13
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	13);	// $14
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	14);	// $15
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.IN_ZONE,	5);	// orange-zone
    design.addCommand(3, ZRF.IF,	19);
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(3, ZRF.IF,	4);
    design.addCommand(3, ZRF.FORK,	3);
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end
    design.addCommand(3, ZRF.PARAM,	15);	// $16
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.JUMP,	-17);
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	6);	// mark
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	2);	// $3
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	3);	// $4
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	4);	// $5
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	5);	// $6
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	6);	// $7
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	7);	// $8
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	8);	// $9
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	9);	// $10
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	10);	// $11
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	11);	// $12
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	12);	// $13
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	13);	// $14
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	7);	// back
    design.addCommand(4, ZRF.PARAM,	14);	// $15
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.IN_ZONE,	4);	// yellow-zone
    design.addCommand(4, ZRF.IF,	19);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	5);
    design.addCommand(4, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	9);
    design.addCommand(4, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.FORK,	3);
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end
    design.addCommand(4, ZRF.PARAM,	15);	// $16
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.JUMP,	-17);
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.FUNCTION,	6);	// mark
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	2);	// $3
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	3);	// $4
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	4);	// $5
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	5);	// $6
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	6);	// $7
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	7);	// $8
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	8);	// $9
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	9);	// $10
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	10);	// $11
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	11);	// $12
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	12);	// $13
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	13);	// $14
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	7);	// back
    design.addCommand(5, ZRF.PARAM,	14);	// $15
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.IN_ZONE,	3);	// green-zone
    design.addCommand(5, ZRF.IF,	19);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	5);
    design.addCommand(5, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	1);	// true
    design.addCommand(5, ZRF.JUMP,	2);
    design.addCommand(5, ZRF.LITERAL,	0);	// false
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	9);
    design.addCommand(5, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.FORK,	3);
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end
    design.addCommand(5, ZRF.PARAM,	15);	// $16
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.JUMP,	-17);
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	6);	// mark
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	2);	// $3
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	3);	// $4
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	4);	// $5
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	5);	// $6
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	6);	// $7
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	7);	// $8
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	8);	// $9
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	9);	// $10
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	10);	// $11
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	11);	// $12
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	12);	// $13
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	13);	// $14
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	14);	// $15
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// lblue-zone
    design.addCommand(6, ZRF.IF,	19);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.IN_ZONE,	1);	// dblue-zone
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	9);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// purple-zone
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.FORK,	3);
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.PARAM,	15);	// $16
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.JUMP,	-17);
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addPriority(0);			// setup-type
    design.addPriority(1);			// normal-type

    design.addPiece("Man", 0);
    design.addDrop(0, 0, [], 0);
    design.addMove(0, 1, [4, 4, 2, 2, 1, 1, 0, 0, 7, 7, 3, 3, 6, 6, 5, 5], 1);
    design.addMove(0, 2, [4, 4, 2, 2, 1, 1, 0, 0, 7, 7, 3, 3, 6, 6, 5, 5], 1);
    design.addMove(0, 3, [4, 4, 2, 2, 1, 1, 0, 0, 7, 7, 3, 3, 6, 6, 5, 5], 1);
    design.addMove(0, 4, [4, 4, 2, 2, 1, 1, 0, 0, 7, 7, 3, 3, 6, 6, 5, 5], 1);
    design.addMove(0, 5, [4, 4, 2, 2, 1, 1, 0, 0, 7, 7, 3, 3, 6, 6, 5, 5], 1);
    design.addMove(0, 6, [4, 4, 2, 2, 1, 1, 0, 0, 7, 7, 3, 3, 6, 6, 5, 5], 1);

    design.addPiece("King", 1);

    design.reserve("White", "Man", 24);
    design.reserve("Black", "Man", 24);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteKing", "White King");
    view.defPiece("BlackKing", "Black King");
 
    view.defPosition("a13", 30, 13, 30, 30);
    view.defPosition("b13", 60, 13, 30, 30);
    view.defPosition("c13", 90, 13, 30, 30);
    view.defPosition("d13", 120, 13, 30, 30);
    view.defPosition("e13", 150, 13, 30, 30);
    view.defPosition("f13", 180, 13, 30, 30);
    view.defPosition("g13", 210, 13, 30, 30);
    view.defPosition("h13", 240, 13, 30, 30);
    view.defPosition("i13", 270, 13, 30, 30);
    view.defPosition("j13", 300, 13, 30, 30);
    view.defPosition("k13", 330, 13, 30, 30);
    view.defPosition("l13", 360, 13, 30, 30);
    view.defPosition("m13", 390, 13, 30, 30);
    view.defPosition("a12", 30, 43, 30, 30);
    view.defPosition("b12", 60, 43, 30, 30);
    view.defPosition("c12", 90, 43, 30, 30);
    view.defPosition("d12", 120, 43, 30, 30);
    view.defPosition("e12", 150, 43, 30, 30);
    view.defPosition("f12", 180, 43, 30, 30);
    view.defPosition("g12", 210, 43, 30, 30);
    view.defPosition("h12", 240, 43, 30, 30);
    view.defPosition("i12", 270, 43, 30, 30);
    view.defPosition("j12", 300, 43, 30, 30);
    view.defPosition("k12", 330, 43, 30, 30);
    view.defPosition("l12", 360, 43, 30, 30);
    view.defPosition("m12", 390, 43, 30, 30);
    view.defPosition("a11", 30, 73, 30, 30);
    view.defPosition("b11", 60, 73, 30, 30);
    view.defPosition("c11", 90, 73, 30, 30);
    view.defPosition("d11", 120, 73, 30, 30);
    view.defPosition("e11", 150, 73, 30, 30);
    view.defPosition("f11", 180, 73, 30, 30);
    view.defPosition("g11", 210, 73, 30, 30);
    view.defPosition("h11", 240, 73, 30, 30);
    view.defPosition("i11", 270, 73, 30, 30);
    view.defPosition("j11", 300, 73, 30, 30);
    view.defPosition("k11", 330, 73, 30, 30);
    view.defPosition("l11", 360, 73, 30, 30);
    view.defPosition("m11", 390, 73, 30, 30);
    view.defPosition("a10", 30, 103, 30, 30);
    view.defPosition("b10", 60, 103, 30, 30);
    view.defPosition("c10", 90, 103, 30, 30);
    view.defPosition("d10", 120, 103, 30, 30);
    view.defPosition("e10", 150, 103, 30, 30);
    view.defPosition("f10", 180, 103, 30, 30);
    view.defPosition("g10", 210, 103, 30, 30);
    view.defPosition("h10", 240, 103, 30, 30);
    view.defPosition("i10", 270, 103, 30, 30);
    view.defPosition("j10", 300, 103, 30, 30);
    view.defPosition("k10", 330, 103, 30, 30);
    view.defPosition("l10", 360, 103, 30, 30);
    view.defPosition("m10", 390, 103, 30, 30);
    view.defPosition("a9", 30, 133, 30, 30);
    view.defPosition("b9", 60, 133, 30, 30);
    view.defPosition("c9", 90, 133, 30, 30);
    view.defPosition("d9", 120, 133, 30, 30);
    view.defPosition("e9", 150, 133, 30, 30);
    view.defPosition("f9", 180, 133, 30, 30);
    view.defPosition("g9", 210, 133, 30, 30);
    view.defPosition("h9", 240, 133, 30, 30);
    view.defPosition("i9", 270, 133, 30, 30);
    view.defPosition("j9", 300, 133, 30, 30);
    view.defPosition("k9", 330, 133, 30, 30);
    view.defPosition("l9", 360, 133, 30, 30);
    view.defPosition("m9", 390, 133, 30, 30);
    view.defPosition("a8", 30, 163, 30, 30);
    view.defPosition("b8", 60, 163, 30, 30);
    view.defPosition("c8", 90, 163, 30, 30);
    view.defPosition("d8", 120, 163, 30, 30);
    view.defPosition("e8", 150, 163, 30, 30);
    view.defPosition("f8", 180, 163, 30, 30);
    view.defPosition("g8", 210, 163, 30, 30);
    view.defPosition("h8", 240, 163, 30, 30);
    view.defPosition("i8", 270, 163, 30, 30);
    view.defPosition("j8", 300, 163, 30, 30);
    view.defPosition("k8", 330, 163, 30, 30);
    view.defPosition("l8", 360, 163, 30, 30);
    view.defPosition("m8", 390, 163, 30, 30);
    view.defPosition("a7", 30, 193, 30, 30);
    view.defPosition("b7", 60, 193, 30, 30);
    view.defPosition("c7", 90, 193, 30, 30);
    view.defPosition("d7", 120, 193, 30, 30);
    view.defPosition("e7", 150, 193, 30, 30);
    view.defPosition("f7", 180, 193, 30, 30);
    view.defPosition("g7", 210, 193, 30, 30);
    view.defPosition("h7", 240, 193, 30, 30);
    view.defPosition("i7", 270, 193, 30, 30);
    view.defPosition("j7", 300, 193, 30, 30);
    view.defPosition("k7", 330, 193, 30, 30);
    view.defPosition("l7", 360, 193, 30, 30);
    view.defPosition("m7", 390, 193, 30, 30);
    view.defPosition("a6", 30, 223, 30, 30);
    view.defPosition("b6", 60, 223, 30, 30);
    view.defPosition("c6", 90, 223, 30, 30);
    view.defPosition("d6", 120, 223, 30, 30);
    view.defPosition("e6", 150, 223, 30, 30);
    view.defPosition("f6", 180, 223, 30, 30);
    view.defPosition("g6", 210, 223, 30, 30);
    view.defPosition("h6", 240, 223, 30, 30);
    view.defPosition("i6", 270, 223, 30, 30);
    view.defPosition("j6", 300, 223, 30, 30);
    view.defPosition("k6", 330, 223, 30, 30);
    view.defPosition("l6", 360, 223, 30, 30);
    view.defPosition("m6", 390, 223, 30, 30);
    view.defPosition("a5", 30, 253, 30, 30);
    view.defPosition("b5", 60, 253, 30, 30);
    view.defPosition("c5", 90, 253, 30, 30);
    view.defPosition("d5", 120, 253, 30, 30);
    view.defPosition("e5", 150, 253, 30, 30);
    view.defPosition("f5", 180, 253, 30, 30);
    view.defPosition("g5", 210, 253, 30, 30);
    view.defPosition("h5", 240, 253, 30, 30);
    view.defPosition("i5", 270, 253, 30, 30);
    view.defPosition("j5", 300, 253, 30, 30);
    view.defPosition("k5", 330, 253, 30, 30);
    view.defPosition("l5", 360, 253, 30, 30);
    view.defPosition("m5", 390, 253, 30, 30);
    view.defPosition("a4", 30, 283, 30, 30);
    view.defPosition("b4", 60, 283, 30, 30);
    view.defPosition("c4", 90, 283, 30, 30);
    view.defPosition("d4", 120, 283, 30, 30);
    view.defPosition("e4", 150, 283, 30, 30);
    view.defPosition("f4", 180, 283, 30, 30);
    view.defPosition("g4", 210, 283, 30, 30);
    view.defPosition("h4", 240, 283, 30, 30);
    view.defPosition("i4", 270, 283, 30, 30);
    view.defPosition("j4", 300, 283, 30, 30);
    view.defPosition("k4", 330, 283, 30, 30);
    view.defPosition("l4", 360, 283, 30, 30);
    view.defPosition("m4", 390, 283, 30, 30);
    view.defPosition("a3", 30, 313, 30, 30);
    view.defPosition("b3", 60, 313, 30, 30);
    view.defPosition("c3", 90, 313, 30, 30);
    view.defPosition("d3", 120, 313, 30, 30);
    view.defPosition("e3", 150, 313, 30, 30);
    view.defPosition("f3", 180, 313, 30, 30);
    view.defPosition("g3", 210, 313, 30, 30);
    view.defPosition("h3", 240, 313, 30, 30);
    view.defPosition("i3", 270, 313, 30, 30);
    view.defPosition("j3", 300, 313, 30, 30);
    view.defPosition("k3", 330, 313, 30, 30);
    view.defPosition("l3", 360, 313, 30, 30);
    view.defPosition("m3", 390, 313, 30, 30);
    view.defPosition("a2", 30, 343, 30, 30);
    view.defPosition("b2", 60, 343, 30, 30);
    view.defPosition("c2", 90, 343, 30, 30);
    view.defPosition("d2", 120, 343, 30, 30);
    view.defPosition("e2", 150, 343, 30, 30);
    view.defPosition("f2", 180, 343, 30, 30);
    view.defPosition("g2", 210, 343, 30, 30);
    view.defPosition("h2", 240, 343, 30, 30);
    view.defPosition("i2", 270, 343, 30, 30);
    view.defPosition("j2", 300, 343, 30, 30);
    view.defPosition("k2", 330, 343, 30, 30);
    view.defPosition("l2", 360, 343, 30, 30);
    view.defPosition("m2", 390, 343, 30, 30);
    view.defPosition("a1", 30, 373, 30, 30);
    view.defPosition("b1", 60, 373, 30, 30);
    view.defPosition("c1", 90, 373, 30, 30);
    view.defPosition("d1", 120, 373, 30, 30);
    view.defPosition("e1", 150, 373, 30, 30);
    view.defPosition("f1", 180, 373, 30, 30);
    view.defPosition("g1", 210, 373, 30, 30);
    view.defPosition("h1", 240, 373, 30, 30);
    view.defPosition("i1", 270, 373, 30, 30);
    view.defPosition("j1", 300, 373, 30, 30);
    view.defPosition("k1", 330, 373, 30, 30);
    view.defPosition("l1", 360, 373, 30, 30);
    view.defPosition("m1", 390, 373, 30, 30);
}
