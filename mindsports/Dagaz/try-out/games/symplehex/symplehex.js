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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("symple-turncontinuation", "true");
    design.checkVersion("symplehex-extension", "true");
    design.checkVersion("symplehex-goal", "true");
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

    design.addPlayer("White", [2, 4, 0, 5, 1, 3]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("p16", [17, 0, 0, 1, 16, 0]);
    design.addPosition("o16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("n16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("m16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("l16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("k16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("j16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("i16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("h16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("g16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("f16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("e16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("d16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("c16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("b16", [17, 0, 0, 1, 16, -1]);
    design.addPosition("a16", [0, 0, 0, 0, 16, -1]);
    design.addPosition("p15", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b15", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a15", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p14", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b14", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a14", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p13", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b13", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a13", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p12", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b12", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a12", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p11", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b11", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a11", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p10", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b10", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a10", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p9", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b9", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a9", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p8", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b8", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a8", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p7", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b7", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a7", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p6", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b6", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a6", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p5", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b5", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a5", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p4", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b4", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a4", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p3", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b3", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a3", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p2", [17, -16, 0, 1, 16, 0]);
    design.addPosition("o2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("n2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("m2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("l2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("k2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("j2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("i2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("h2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("g2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("f2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("e2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("d2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("c2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("b2", [17, -16, -17, 1, 16, -1]);
    design.addPosition("a2", [0, -16, -17, 0, 16, -1]);
    design.addPosition("p1", [0, -16, 0, 1, 0, 0]);
    design.addPosition("o1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("n1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("m1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("l1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("k1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("j1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("i1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("h1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("g1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("f1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("e1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("d1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("c1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("b1", [0, -16, -17, 1, 0, -1]);
    design.addPosition("a1", [0, -16, -17, 0, 0, -1]);

    design.addZone("start-zone", 1, [255, 254, 253, 252, 251, 250, 249, 248, 247, 246, 245, 244, 243, 242, 241, 240]);
    design.addZone("start-zone", 2, [255, 239, 223, 207, 191, 175, 159, 143, 127, 111, 95, 79, 63, 47, 31, 15]);
    design.addZone("stop-zone", 1, [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    design.addZone("stop-zone", 2, [240, 224, 208, 192, 176, 160, 144, 128, 112, 96, 80, 64, 48, 32, 16, 0]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	43);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	35);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	33);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	27);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	15);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in symplehex-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [2, 0, 1, 5, 3, 4], 0);
    design.addDrop(0, 1, [2, 0, 1, 5, 3, 4], 1);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
 
    view.defPosition("p16", 208, 87, 13, 16);
    view.defPosition("o16", 221, 95, 13, 16);
    view.defPosition("n16", 234, 103, 13, 16);
    view.defPosition("m16", 247, 111, 13, 16);
    view.defPosition("l16", 260, 119, 13, 16);
    view.defPosition("k16", 273, 127, 13, 16);
    view.defPosition("j16", 286, 135, 13, 16);
    view.defPosition("i16", 299, 143, 13, 16);
    view.defPosition("h16", 312, 151, 13, 16);
    view.defPosition("g16", 325, 159, 13, 16);
    view.defPosition("f16", 338, 167, 13, 16);
    view.defPosition("e16", 351, 175, 13, 16);
    view.defPosition("d16", 364, 183, 13, 16);
    view.defPosition("c16", 377, 191, 13, 16);
    view.defPosition("b16", 390, 199, 13, 16);
    view.defPosition("a16", 403, 207, 13, 16);
    view.defPosition("p15", 195, 95, 13, 16);
    view.defPosition("o15", 208, 103, 13, 16);
    view.defPosition("n15", 221, 111, 13, 16);
    view.defPosition("m15", 234, 119, 13, 16);
    view.defPosition("l15", 247, 127, 13, 16);
    view.defPosition("k15", 260, 135, 13, 16);
    view.defPosition("j15", 273, 143, 13, 16);
    view.defPosition("i15", 286, 151, 13, 16);
    view.defPosition("h15", 299, 159, 13, 16);
    view.defPosition("g15", 312, 167, 13, 16);
    view.defPosition("f15", 325, 175, 13, 16);
    view.defPosition("e15", 338, 183, 13, 16);
    view.defPosition("d15", 351, 191, 13, 16);
    view.defPosition("c15", 364, 199, 13, 16);
    view.defPosition("b15", 377, 207, 13, 16);
    view.defPosition("a15", 390, 215, 13, 16);
    view.defPosition("p14", 182, 103, 13, 16);
    view.defPosition("o14", 195, 111, 13, 16);
    view.defPosition("n14", 208, 119, 13, 16);
    view.defPosition("m14", 221, 127, 13, 16);
    view.defPosition("l14", 234, 135, 13, 16);
    view.defPosition("k14", 247, 143, 13, 16);
    view.defPosition("j14", 260, 151, 13, 16);
    view.defPosition("i14", 273, 159, 13, 16);
    view.defPosition("h14", 286, 167, 13, 16);
    view.defPosition("g14", 299, 175, 13, 16);
    view.defPosition("f14", 312, 183, 13, 16);
    view.defPosition("e14", 325, 191, 13, 16);
    view.defPosition("d14", 338, 199, 13, 16);
    view.defPosition("c14", 351, 207, 13, 16);
    view.defPosition("b14", 364, 215, 13, 16);
    view.defPosition("a14", 377, 223, 13, 16);
    view.defPosition("p13", 169, 111, 13, 16);
    view.defPosition("o13", 182, 119, 13, 16);
    view.defPosition("n13", 195, 127, 13, 16);
    view.defPosition("m13", 208, 135, 13, 16);
    view.defPosition("l13", 221, 143, 13, 16);
    view.defPosition("k13", 234, 151, 13, 16);
    view.defPosition("j13", 247, 159, 13, 16);
    view.defPosition("i13", 260, 167, 13, 16);
    view.defPosition("h13", 273, 175, 13, 16);
    view.defPosition("g13", 286, 183, 13, 16);
    view.defPosition("f13", 299, 191, 13, 16);
    view.defPosition("e13", 312, 199, 13, 16);
    view.defPosition("d13", 325, 207, 13, 16);
    view.defPosition("c13", 338, 215, 13, 16);
    view.defPosition("b13", 351, 223, 13, 16);
    view.defPosition("a13", 364, 231, 13, 16);
    view.defPosition("p12", 156, 119, 13, 16);
    view.defPosition("o12", 169, 127, 13, 16);
    view.defPosition("n12", 182, 135, 13, 16);
    view.defPosition("m12", 195, 143, 13, 16);
    view.defPosition("l12", 208, 151, 13, 16);
    view.defPosition("k12", 221, 159, 13, 16);
    view.defPosition("j12", 234, 167, 13, 16);
    view.defPosition("i12", 247, 175, 13, 16);
    view.defPosition("h12", 260, 183, 13, 16);
    view.defPosition("g12", 273, 191, 13, 16);
    view.defPosition("f12", 286, 199, 13, 16);
    view.defPosition("e12", 299, 207, 13, 16);
    view.defPosition("d12", 312, 215, 13, 16);
    view.defPosition("c12", 325, 223, 13, 16);
    view.defPosition("b12", 338, 231, 13, 16);
    view.defPosition("a12", 351, 239, 13, 16);
    view.defPosition("p11", 143, 127, 13, 16);
    view.defPosition("o11", 156, 135, 13, 16);
    view.defPosition("n11", 169, 143, 13, 16);
    view.defPosition("m11", 182, 151, 13, 16);
    view.defPosition("l11", 195, 159, 13, 16);
    view.defPosition("k11", 208, 167, 13, 16);
    view.defPosition("j11", 221, 175, 13, 16);
    view.defPosition("i11", 234, 183, 13, 16);
    view.defPosition("h11", 247, 191, 13, 16);
    view.defPosition("g11", 260, 199, 13, 16);
    view.defPosition("f11", 273, 207, 13, 16);
    view.defPosition("e11", 286, 215, 13, 16);
    view.defPosition("d11", 299, 223, 13, 16);
    view.defPosition("c11", 312, 231, 13, 16);
    view.defPosition("b11", 325, 239, 13, 16);
    view.defPosition("a11", 338, 247, 13, 16);
    view.defPosition("p10", 130, 135, 13, 16);
    view.defPosition("o10", 143, 143, 13, 16);
    view.defPosition("n10", 156, 151, 13, 16);
    view.defPosition("m10", 169, 159, 13, 16);
    view.defPosition("l10", 182, 167, 13, 16);
    view.defPosition("k10", 195, 175, 13, 16);
    view.defPosition("j10", 208, 183, 13, 16);
    view.defPosition("i10", 221, 191, 13, 16);
    view.defPosition("h10", 234, 199, 13, 16);
    view.defPosition("g10", 247, 207, 13, 16);
    view.defPosition("f10", 260, 215, 13, 16);
    view.defPosition("e10", 273, 223, 13, 16);
    view.defPosition("d10", 286, 231, 13, 16);
    view.defPosition("c10", 299, 239, 13, 16);
    view.defPosition("b10", 312, 247, 13, 16);
    view.defPosition("a10", 325, 255, 13, 16);
    view.defPosition("p9", 117, 143, 13, 16);
    view.defPosition("o9", 130, 151, 13, 16);
    view.defPosition("n9", 143, 159, 13, 16);
    view.defPosition("m9", 156, 167, 13, 16);
    view.defPosition("l9", 169, 175, 13, 16);
    view.defPosition("k9", 182, 183, 13, 16);
    view.defPosition("j9", 195, 191, 13, 16);
    view.defPosition("i9", 208, 199, 13, 16);
    view.defPosition("h9", 221, 207, 13, 16);
    view.defPosition("g9", 234, 215, 13, 16);
    view.defPosition("f9", 247, 223, 13, 16);
    view.defPosition("e9", 260, 231, 13, 16);
    view.defPosition("d9", 273, 239, 13, 16);
    view.defPosition("c9", 286, 247, 13, 16);
    view.defPosition("b9", 299, 255, 13, 16);
    view.defPosition("a9", 312, 263, 13, 16);
    view.defPosition("p8", 104, 151, 13, 16);
    view.defPosition("o8", 117, 159, 13, 16);
    view.defPosition("n8", 130, 167, 13, 16);
    view.defPosition("m8", 143, 175, 13, 16);
    view.defPosition("l8", 156, 183, 13, 16);
    view.defPosition("k8", 169, 191, 13, 16);
    view.defPosition("j8", 182, 199, 13, 16);
    view.defPosition("i8", 195, 207, 13, 16);
    view.defPosition("h8", 208, 215, 13, 16);
    view.defPosition("g8", 221, 223, 13, 16);
    view.defPosition("f8", 234, 231, 13, 16);
    view.defPosition("e8", 247, 239, 13, 16);
    view.defPosition("d8", 260, 247, 13, 16);
    view.defPosition("c8", 273, 255, 13, 16);
    view.defPosition("b8", 286, 263, 13, 16);
    view.defPosition("a8", 299, 271, 13, 16);
    view.defPosition("p7", 91, 159, 13, 16);
    view.defPosition("o7", 104, 167, 13, 16);
    view.defPosition("n7", 117, 175, 13, 16);
    view.defPosition("m7", 130, 183, 13, 16);
    view.defPosition("l7", 143, 191, 13, 16);
    view.defPosition("k7", 156, 199, 13, 16);
    view.defPosition("j7", 169, 207, 13, 16);
    view.defPosition("i7", 182, 215, 13, 16);
    view.defPosition("h7", 195, 223, 13, 16);
    view.defPosition("g7", 208, 231, 13, 16);
    view.defPosition("f7", 221, 239, 13, 16);
    view.defPosition("e7", 234, 247, 13, 16);
    view.defPosition("d7", 247, 255, 13, 16);
    view.defPosition("c7", 260, 263, 13, 16);
    view.defPosition("b7", 273, 271, 13, 16);
    view.defPosition("a7", 286, 279, 13, 16);
    view.defPosition("p6", 78, 167, 13, 16);
    view.defPosition("o6", 91, 175, 13, 16);
    view.defPosition("n6", 104, 183, 13, 16);
    view.defPosition("m6", 117, 191, 13, 16);
    view.defPosition("l6", 130, 199, 13, 16);
    view.defPosition("k6", 143, 207, 13, 16);
    view.defPosition("j6", 156, 215, 13, 16);
    view.defPosition("i6", 169, 223, 13, 16);
    view.defPosition("h6", 182, 231, 13, 16);
    view.defPosition("g6", 195, 239, 13, 16);
    view.defPosition("f6", 208, 247, 13, 16);
    view.defPosition("e6", 221, 255, 13, 16);
    view.defPosition("d6", 234, 263, 13, 16);
    view.defPosition("c6", 247, 271, 13, 16);
    view.defPosition("b6", 260, 279, 13, 16);
    view.defPosition("a6", 273, 287, 13, 16);
    view.defPosition("p5", 65, 175, 13, 16);
    view.defPosition("o5", 78, 183, 13, 16);
    view.defPosition("n5", 91, 191, 13, 16);
    view.defPosition("m5", 104, 199, 13, 16);
    view.defPosition("l5", 117, 207, 13, 16);
    view.defPosition("k5", 130, 215, 13, 16);
    view.defPosition("j5", 143, 223, 13, 16);
    view.defPosition("i5", 156, 231, 13, 16);
    view.defPosition("h5", 169, 239, 13, 16);
    view.defPosition("g5", 182, 247, 13, 16);
    view.defPosition("f5", 195, 255, 13, 16);
    view.defPosition("e5", 208, 263, 13, 16);
    view.defPosition("d5", 221, 271, 13, 16);
    view.defPosition("c5", 234, 279, 13, 16);
    view.defPosition("b5", 247, 287, 13, 16);
    view.defPosition("a5", 260, 295, 13, 16);
    view.defPosition("p4", 52, 183, 13, 16);
    view.defPosition("o4", 65, 191, 13, 16);
    view.defPosition("n4", 78, 199, 13, 16);
    view.defPosition("m4", 91, 207, 13, 16);
    view.defPosition("l4", 104, 215, 13, 16);
    view.defPosition("k4", 117, 223, 13, 16);
    view.defPosition("j4", 130, 231, 13, 16);
    view.defPosition("i4", 143, 239, 13, 16);
    view.defPosition("h4", 156, 247, 13, 16);
    view.defPosition("g4", 169, 255, 13, 16);
    view.defPosition("f4", 182, 263, 13, 16);
    view.defPosition("e4", 195, 271, 13, 16);
    view.defPosition("d4", 208, 279, 13, 16);
    view.defPosition("c4", 221, 287, 13, 16);
    view.defPosition("b4", 234, 295, 13, 16);
    view.defPosition("a4", 247, 303, 13, 16);
    view.defPosition("p3", 39, 191, 13, 16);
    view.defPosition("o3", 52, 199, 13, 16);
    view.defPosition("n3", 65, 207, 13, 16);
    view.defPosition("m3", 78, 215, 13, 16);
    view.defPosition("l3", 91, 223, 13, 16);
    view.defPosition("k3", 104, 231, 13, 16);
    view.defPosition("j3", 117, 239, 13, 16);
    view.defPosition("i3", 130, 247, 13, 16);
    view.defPosition("h3", 143, 255, 13, 16);
    view.defPosition("g3", 156, 263, 13, 16);
    view.defPosition("f3", 169, 271, 13, 16);
    view.defPosition("e3", 182, 279, 13, 16);
    view.defPosition("d3", 195, 287, 13, 16);
    view.defPosition("c3", 208, 295, 13, 16);
    view.defPosition("b3", 221, 303, 13, 16);
    view.defPosition("a3", 234, 311, 13, 16);
    view.defPosition("p2", 26, 199, 13, 16);
    view.defPosition("o2", 39, 207, 13, 16);
    view.defPosition("n2", 52, 215, 13, 16);
    view.defPosition("m2", 65, 223, 13, 16);
    view.defPosition("l2", 78, 231, 13, 16);
    view.defPosition("k2", 91, 239, 13, 16);
    view.defPosition("j2", 104, 247, 13, 16);
    view.defPosition("i2", 117, 255, 13, 16);
    view.defPosition("h2", 130, 263, 13, 16);
    view.defPosition("g2", 143, 271, 13, 16);
    view.defPosition("f2", 156, 279, 13, 16);
    view.defPosition("e2", 169, 287, 13, 16);
    view.defPosition("d2", 182, 295, 13, 16);
    view.defPosition("c2", 195, 303, 13, 16);
    view.defPosition("b2", 208, 311, 13, 16);
    view.defPosition("a2", 221, 319, 13, 16);
    view.defPosition("p1", 13, 207, 13, 16);
    view.defPosition("o1", 26, 215, 13, 16);
    view.defPosition("n1", 39, 223, 13, 16);
    view.defPosition("m1", 52, 231, 13, 16);
    view.defPosition("l1", 65, 239, 13, 16);
    view.defPosition("k1", 78, 247, 13, 16);
    view.defPosition("j1", 91, 255, 13, 16);
    view.defPosition("i1", 104, 263, 13, 16);
    view.defPosition("h1", 117, 271, 13, 16);
    view.defPosition("g1", 130, 279, 13, 16);
    view.defPosition("f1", 143, 287, 13, 16);
    view.defPosition("e1", 156, 295, 13, 16);
    view.defPosition("d1", 169, 303, 13, 16);
    view.defPosition("c1", 182, 311, 13, 16);
    view.defPosition("b1", 195, 319, 13, 16);
    view.defPosition("a1", 208, 327, 13, 16);
}
