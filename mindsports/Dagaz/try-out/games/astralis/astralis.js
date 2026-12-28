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
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("show-drops", "all");
    design.checkVersion("astralis-invariant", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Yellow", [1, 0, 5, 4, 3, 2]);
    design.addPlayer("Cyan", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);		//	0
    design.addTurn(2, [0]);		//	1
    design.repeatMark();
    design.addTurn(1, [1]);		//	2
    design.addTurn(1, [2]);		//	3
    design.addTurn(2, [1]);		//	4
    design.addTurn(2, [2]);		//	5


    design.addPosition("a1", [0, 1, 0, 16, 0, 15]);
    design.addPosition("b1", [-1, 1, 0, 16, 0, 15]);
    design.addPosition("c1", [-1, 1, 0, 16, 0, 15]);
    design.addPosition("d1", [-1, 1, 0, 16, 0, 15]);
    design.addPosition("e1", [-1, 1, 0, 16, 0, 15]);
    design.addPosition("f1", [-1, 1, 0, 16, 0, 15]);
    design.addPosition("g1", [-1, 1, 0, 16, 0, 15]);
    design.addPosition("h1", [-1, 0, 0, 16, 0, 15]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a2", [0, 1, -15, 16, 0, 15]);
    design.addPosition("b2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h2", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i2", [-1, 0, 0, 16, -16, 15]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a3", [0, 1, -15, 16, 0, 15]);
    design.addPosition("b3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i3", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j3", [-1, 0, 0, 16, -16, 15]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a4", [0, 1, -15, 16, 0, 15]);
    design.addPosition("b4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j4", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k4", [-1, 0, 0, 16, -16, 15]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("m4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a5", [0, 1, -15, 16, 0, 15]);
    design.addPosition("b5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k5", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l5", [-1, 0, 0, 16, -16, 15]);
    design.addPosition("m5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("n5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a6", [0, 1, -15, 16, 0, 15]);
    design.addPosition("b6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l6", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m6", [-1, 0, 0, 16, -16, 15]);
    design.addPosition("n6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("o6", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 1, -15, 16, 0, 15]);
    design.addPosition("b7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m7", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n7", [-1, 0, 0, 16, -16, 15]);
    design.addPosition("o7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 1, -15, 16, 0, 0]);
    design.addPosition("b8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("c8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n8", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o8", [-1, 0, 0, 0, -16, 15]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b9", [0, 1, -15, 16, -16, 0]);
    design.addPosition("c9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("d9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n9", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o9", [-1, 0, -15, 0, -16, 15]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c10", [0, 1, -15, 16, -16, 0]);
    design.addPosition("d10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("e10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n10", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o10", [-1, 0, -15, 0, -16, 15]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d11", [0, 1, -15, 16, -16, 0]);
    design.addPosition("e11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("f11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n11", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o11", [-1, 0, -15, 0, -16, 15]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e12", [0, 1, -15, 16, -16, 0]);
    design.addPosition("f12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("g12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n12", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o12", [-1, 0, -15, 0, -16, 15]);
    design.addPosition("a13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e13", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f13", [0, 1, -15, 16, -16, 0]);
    design.addPosition("g13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("h13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n13", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o13", [-1, 0, -15, 0, -16, 15]);
    design.addPosition("a14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f14", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g14", [0, 1, -15, 16, -16, 0]);
    design.addPosition("h14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("i14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("j14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("k14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("l14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("m14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("n14", [-1, 1, -15, 16, -16, 15]);
    design.addPosition("o14", [-1, 0, -15, 0, -16, 15]);
    design.addPosition("a15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g15", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h15", [0, 1, -15, 0, -16, 0]);
    design.addPosition("i15", [-1, 1, -15, 0, -16, 0]);
    design.addPosition("j15", [-1, 1, -15, 0, -16, 0]);
    design.addPosition("k15", [-1, 1, -15, 0, -16, 0]);
    design.addPosition("l15", [-1, 1, -15, 0, -16, 0]);
    design.addPosition("m15", [-1, 1, -15, 0, -16, 0]);
    design.addPosition("n15", [-1, 1, -15, 0, -16, 0]);
    design.addPosition("o15", [-1, 0, -15, 0, -16, 0]);

    design.addZone("board-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 15, 16, 17, 18, 19, 20, 21, 22, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 201, 202, 203, 204, 205, 206, 207, 208, 209, 217, 218, 219, 220, 221, 222, 223, 224]);
    design.addZone("board-zone", 2, [0, 1, 2, 3, 4, 5, 6, 7, 15, 16, 17, 18, 19, 20, 21, 22, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 201, 202, 203, 204, 205, 206, 207, 208, 209, 217, 218, 219, 220, 221, 222, 223, 224]);
    design.addZone("start-zone", 1, [218, 219, 220, 221, 222, 223]);
    design.addZone("start-zone", 2, [1, 2, 3, 4, 5, 6]);

    design.addCommand(0, ZRF.IN_ZONE,	1);	// start-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.IF,	5);
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-17);
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.IF,	33);
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.IF,	27);
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.IF,	21);
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	3);	// $4
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.IF,	15);
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	4);	// $5
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.IF,	9);
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(3, ZRF.PARAM,	5);	// $6
    design.addCommand(3, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(3, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(3, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Ship", 0);
    design.addDrop(0, 0, [], 0);
    design.addMove(0, 1, [0, 0], 1);
    design.addMove(0, 1, [4, 4], 1);
    design.addMove(0, 1, [2, 2], 1);
    design.addMove(0, 1, [1, 1], 1);
    design.addMove(0, 1, [3, 3], 1);
    design.addMove(0, 1, [5, 5], 1);
    design.addMove(0, 2, [], 2);

    design.addPiece("Planet", 1);
    design.addDrop(1, 3, [0, 1, 4, 2, 5, 3], 2);

    design.reserve("Yellow", "Ship", 1);
//    design.reserve("Yellow", "Planet", 100);
    design.reserve("Cyan", "Ship", 1);
//    design.reserve("Cyan", "Planet", 100);

}

Dagaz.View.loadImg( "YellowControlled", "images/ycontrolled.png");
Dagaz.View.loadImg( "CyanControlled", "images/ccontrolled.png");
Dagaz.View.loadImg( "Contested", "images/contested.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("YellowShip", "Yellow Ship");
    view.defPiece("CyanShip", "Cyan Ship");
    view.defPiece("YellowPlanet", "Yellow Planet");
    view.defPiece("CyanPlanet", "Cyan Planet");
    view.defPiece("YellowControlled", "Yellow Controlled");
    view.defPiece("CyanControlled", "Cyan Controlled");
    view.defPiece("Contested", "Contested");
 
    view.defPosition("a1", 140, 35, 14, 24);
    view.defPosition("b1", 168, 35, 14, 24);
    view.defPosition("c1", 196, 35, 14, 24);
    view.defPosition("d1", 224, 35, 14, 24);
    view.defPosition("e1", 252, 35, 14, 24);
    view.defPosition("f1", 280, 35, 14, 24);
    view.defPosition("g1", 308, 35, 14, 24);
    view.defPosition("h1", 336, 35, 14, 24);
    view.defPosition("i1", 364, 35, 14, 24);
    view.defPosition("j1", 392, 35, 14, 24);
    view.defPosition("k1", 420, 35, 14, 24);
    view.defPosition("l1", 448, 35, 14, 24);
    view.defPosition("m1", 476, 35, 14, 24);
    view.defPosition("n1", 504, 35, 14, 24);
    view.defPosition("o1", 532, 35, 14, 24);
    view.defPosition("a2", 126, 59, 14, 24);
    view.defPosition("b2", 154, 59, 14, 24);
    view.defPosition("c2", 182, 59, 14, 24);
    view.defPosition("d2", 210, 59, 14, 24);
    view.defPosition("e2", 238, 59, 14, 24);
    view.defPosition("f2", 266, 59, 14, 24);
    view.defPosition("g2", 294, 59, 14, 24);
    view.defPosition("h2", 322, 59, 14, 24);
    view.defPosition("i2", 350, 59, 14, 24);
    view.defPosition("j2", 378, 59, 14, 24);
    view.defPosition("k2", 406, 59, 14, 24);
    view.defPosition("l2", 434, 59, 14, 24);
    view.defPosition("m2", 462, 59, 14, 24);
    view.defPosition("n2", 490, 59, 14, 24);
    view.defPosition("o2", 518, 59, 14, 24);
    view.defPosition("a3", 112, 83, 14, 24);
    view.defPosition("b3", 140, 83, 14, 24);
    view.defPosition("c3", 168, 83, 14, 24);
    view.defPosition("d3", 196, 83, 14, 24);
    view.defPosition("e3", 224, 83, 14, 24);
    view.defPosition("f3", 252, 83, 14, 24);
    view.defPosition("g3", 280, 83, 14, 24);
    view.defPosition("h3", 308, 83, 14, 24);
    view.defPosition("i3", 336, 83, 14, 24);
    view.defPosition("j3", 364, 83, 14, 24);
    view.defPosition("k3", 392, 83, 14, 24);
    view.defPosition("l3", 420, 83, 14, 24);
    view.defPosition("m3", 448, 83, 14, 24);
    view.defPosition("n3", 476, 83, 14, 24);
    view.defPosition("o3", 504, 83, 14, 24);
    view.defPosition("a4", 98, 107, 14, 24);
    view.defPosition("b4", 126, 107, 14, 24);
    view.defPosition("c4", 154, 107, 14, 24);
    view.defPosition("d4", 182, 107, 14, 24);
    view.defPosition("e4", 210, 107, 14, 24);
    view.defPosition("f4", 238, 107, 14, 24);
    view.defPosition("g4", 266, 107, 14, 24);
    view.defPosition("h4", 294, 107, 14, 24);
    view.defPosition("i4", 322, 107, 14, 24);
    view.defPosition("j4", 350, 107, 14, 24);
    view.defPosition("k4", 378, 107, 14, 24);
    view.defPosition("l4", 406, 107, 14, 24);
    view.defPosition("m4", 434, 107, 14, 24);
    view.defPosition("n4", 462, 107, 14, 24);
    view.defPosition("o4", 490, 107, 14, 24);
    view.defPosition("a5", 84, 131, 14, 24);
    view.defPosition("b5", 112, 131, 14, 24);
    view.defPosition("c5", 140, 131, 14, 24);
    view.defPosition("d5", 168, 131, 14, 24);
    view.defPosition("e5", 196, 131, 14, 24);
    view.defPosition("f5", 224, 131, 14, 24);
    view.defPosition("g5", 252, 131, 14, 24);
    view.defPosition("h5", 280, 131, 14, 24);
    view.defPosition("i5", 308, 131, 14, 24);
    view.defPosition("j5", 336, 131, 14, 24);
    view.defPosition("k5", 364, 131, 14, 24);
    view.defPosition("l5", 392, 131, 14, 24);
    view.defPosition("m5", 420, 131, 14, 24);
    view.defPosition("n5", 448, 131, 14, 24);
    view.defPosition("o5", 476, 131, 14, 24);
    view.defPosition("a6", 70, 155, 14, 24);
    view.defPosition("b6", 98, 155, 14, 24);
    view.defPosition("c6", 126, 155, 14, 24);
    view.defPosition("d6", 154, 155, 14, 24);
    view.defPosition("e6", 182, 155, 14, 24);
    view.defPosition("f6", 210, 155, 14, 24);
    view.defPosition("g6", 238, 155, 14, 24);
    view.defPosition("h6", 266, 155, 14, 24);
    view.defPosition("i6", 294, 155, 14, 24);
    view.defPosition("j6", 322, 155, 14, 24);
    view.defPosition("k6", 350, 155, 14, 24);
    view.defPosition("l6", 378, 155, 14, 24);
    view.defPosition("m6", 406, 155, 14, 24);
    view.defPosition("n6", 434, 155, 14, 24);
    view.defPosition("o6", 462, 155, 14, 24);
    view.defPosition("a7", 56, 179, 14, 24);
    view.defPosition("b7", 84, 179, 14, 24);
    view.defPosition("c7", 112, 179, 14, 24);
    view.defPosition("d7", 140, 179, 14, 24);
    view.defPosition("e7", 168, 179, 14, 24);
    view.defPosition("f7", 196, 179, 14, 24);
    view.defPosition("g7", 224, 179, 14, 24);
    view.defPosition("h7", 252, 179, 14, 24);
    view.defPosition("i7", 280, 179, 14, 24);
    view.defPosition("j7", 308, 179, 14, 24);
    view.defPosition("k7", 336, 179, 14, 24);
    view.defPosition("l7", 364, 179, 14, 24);
    view.defPosition("m7", 392, 179, 14, 24);
    view.defPosition("n7", 420, 179, 14, 24);
    view.defPosition("o7", 448, 179, 14, 24);
    view.defPosition("a8", 42, 203, 14, 24);
    view.defPosition("b8", 70, 203, 14, 24);
    view.defPosition("c8", 98, 203, 14, 24);
    view.defPosition("d8", 126, 203, 14, 24);
    view.defPosition("e8", 154, 203, 14, 24);
    view.defPosition("f8", 182, 203, 14, 24);
    view.defPosition("g8", 210, 203, 14, 24);
    view.defPosition("h8", 238, 203, 14, 24);
    view.defPosition("i8", 266, 203, 14, 24);
    view.defPosition("j8", 294, 203, 14, 24);
    view.defPosition("k8", 322, 203, 14, 24);
    view.defPosition("l8", 350, 203, 14, 24);
    view.defPosition("m8", 378, 203, 14, 24);
    view.defPosition("n8", 406, 203, 14, 24);
    view.defPosition("o8", 434, 203, 14, 24);
    view.defPosition("a9", 28, 227, 14, 24);
    view.defPosition("b9", 56, 227, 14, 24);
    view.defPosition("c9", 84, 227, 14, 24);
    view.defPosition("d9", 112, 227, 14, 24);
    view.defPosition("e9", 140, 227, 14, 24);
    view.defPosition("f9", 168, 227, 14, 24);
    view.defPosition("g9", 196, 227, 14, 24);
    view.defPosition("h9", 224, 227, 14, 24);
    view.defPosition("i9", 252, 227, 14, 24);
    view.defPosition("j9", 280, 227, 14, 24);
    view.defPosition("k9", 308, 227, 14, 24);
    view.defPosition("l9", 336, 227, 14, 24);
    view.defPosition("m9", 364, 227, 14, 24);
    view.defPosition("n9", 392, 227, 14, 24);
    view.defPosition("o9", 420, 227, 14, 24);
    view.defPosition("a10", 14, 251, 14, 24);
    view.defPosition("b10", 42, 251, 14, 24);
    view.defPosition("c10", 70, 251, 14, 24);
    view.defPosition("d10", 98, 251, 14, 24);
    view.defPosition("e10", 126, 251, 14, 24);
    view.defPosition("f10", 154, 251, 14, 24);
    view.defPosition("g10", 182, 251, 14, 24);
    view.defPosition("h10", 210, 251, 14, 24);
    view.defPosition("i10", 238, 251, 14, 24);
    view.defPosition("j10", 266, 251, 14, 24);
    view.defPosition("k10", 294, 251, 14, 24);
    view.defPosition("l10", 322, 251, 14, 24);
    view.defPosition("m10", 350, 251, 14, 24);
    view.defPosition("n10", 378, 251, 14, 24);
    view.defPosition("o10", 406, 251, 14, 24);
    view.defPosition("a11", 0, 275, 14, 24);
    view.defPosition("b11", 28, 275, 14, 24);
    view.defPosition("c11", 56, 275, 14, 24);
    view.defPosition("d11", 84, 275, 14, 24);
    view.defPosition("e11", 112, 275, 14, 24);
    view.defPosition("f11", 140, 275, 14, 24);
    view.defPosition("g11", 168, 275, 14, 24);
    view.defPosition("h11", 196, 275, 14, 24);
    view.defPosition("i11", 224, 275, 14, 24);
    view.defPosition("j11", 252, 275, 14, 24);
    view.defPosition("k11", 280, 275, 14, 24);
    view.defPosition("l11", 308, 275, 14, 24);
    view.defPosition("m11", 336, 275, 14, 24);
    view.defPosition("n11", 364, 275, 14, 24);
    view.defPosition("o11", 392, 275, 14, 24);
    view.defPosition("a12", -14, 299, 14, 24);
    view.defPosition("b12", 14, 299, 14, 24);
    view.defPosition("c12", 42, 299, 14, 24);
    view.defPosition("d12", 70, 299, 14, 24);
    view.defPosition("e12", 98, 299, 14, 24);
    view.defPosition("f12", 126, 299, 14, 24);
    view.defPosition("g12", 154, 299, 14, 24);
    view.defPosition("h12", 182, 299, 14, 24);
    view.defPosition("i12", 210, 299, 14, 24);
    view.defPosition("j12", 238, 299, 14, 24);
    view.defPosition("k12", 266, 299, 14, 24);
    view.defPosition("l12", 294, 299, 14, 24);
    view.defPosition("m12", 322, 299, 14, 24);
    view.defPosition("n12", 350, 299, 14, 24);
    view.defPosition("o12", 378, 299, 14, 24);
    view.defPosition("a13", -28, 323, 14, 24);
    view.defPosition("b13", 0, 323, 14, 24);
    view.defPosition("c13", 28, 323, 14, 24);
    view.defPosition("d13", 56, 323, 14, 24);
    view.defPosition("e13", 84, 323, 14, 24);
    view.defPosition("f13", 112, 323, 14, 24);
    view.defPosition("g13", 140, 323, 14, 24);
    view.defPosition("h13", 168, 323, 14, 24);
    view.defPosition("i13", 196, 323, 14, 24);
    view.defPosition("j13", 224, 323, 14, 24);
    view.defPosition("k13", 252, 323, 14, 24);
    view.defPosition("l13", 280, 323, 14, 24);
    view.defPosition("m13", 308, 323, 14, 24);
    view.defPosition("n13", 336, 323, 14, 24);
    view.defPosition("o13", 364, 323, 14, 24);
    view.defPosition("a14", -42, 347, 14, 24);
    view.defPosition("b14", -14, 347, 14, 24);
    view.defPosition("c14", 14, 347, 14, 24);
    view.defPosition("d14", 42, 347, 14, 24);
    view.defPosition("e14", 70, 347, 14, 24);
    view.defPosition("f14", 98, 347, 14, 24);
    view.defPosition("g14", 126, 347, 14, 24);
    view.defPosition("h14", 154, 347, 14, 24);
    view.defPosition("i14", 182, 347, 14, 24);
    view.defPosition("j14", 210, 347, 14, 24);
    view.defPosition("k14", 238, 347, 14, 24);
    view.defPosition("l14", 266, 347, 14, 24);
    view.defPosition("m14", 294, 347, 14, 24);
    view.defPosition("n14", 322, 347, 14, 24);
    view.defPosition("o14", 350, 347, 14, 24);
    view.defPosition("a15", -56, 371, 14, 24);
    view.defPosition("b15", -28, 371, 14, 24);
    view.defPosition("c15", 0, 371, 14, 24);
    view.defPosition("d15", 28, 371, 14, 24);
    view.defPosition("e15", 56, 371, 14, 24);
    view.defPosition("f15", 84, 371, 14, 24);
    view.defPosition("g15", 112, 371, 14, 24);
    view.defPosition("h15", 140, 371, 14, 24);
    view.defPosition("i15", 168, 371, 14, 24);
    view.defPosition("j15", 196, 371, 14, 24);
    view.defPosition("k15", 224, 371, 14, 24);
    view.defPosition("l15", 252, 371, 14, 24);
    view.defPosition("m15", 280, 371, 14, 24);
    view.defPosition("n15", 308, 371, 14, 24);
    view.defPosition("o15", 336, 371, 14, 24);
}
