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
    design.checkVersion("scware-restrictions", "true");
    design.checkVersion("scware-turncontinuation", "true");
    design.checkVersion("scware-extension", "true");
    design.checkVersion("scware-goal", "true");
    //	added after z2j conversion
    design.checkVersion("show-blink", "false");
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-drops", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7]);
 //   design.addTurn(1);
 //   design.addTurn(2);


    design.addPosition("a16", [0, 1, 16, 0, 0, 17, 0, 0]);
    design.addPosition("b16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("c16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("d16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("e16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("f16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("g16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("h16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("i16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("j16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("k16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("l16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("m16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("n16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("o16", [-1, 1, 16, 0, 0, 17, 15, 0]);
    design.addPosition("p16", [-1, 0, 16, 0, 0, 0, 15, 0]);
    design.addPosition("a15", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o15", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p15", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a14", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o14", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p14", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a13", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o13", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p13", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a12", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o12", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p12", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a11", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o11", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p11", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a10", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o10", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p10", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a9", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o9", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p9", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a8", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o8", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p8", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a7", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o7", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p7", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a6", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o6", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p6", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a5", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o5", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p5", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a4", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o4", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p4", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a3", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o3", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p3", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a2", [0, 1, 16, -15, -16, 17, 0, 0]);
    design.addPosition("b2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("c2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("d2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("e2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("f2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("g2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("h2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("i2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("j2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("k2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("l2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("m2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("n2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("o2", [-1, 1, 16, -15, -16, 17, 15, -17]);
    design.addPosition("p2", [-1, 0, 16, 0, -16, 0, 15, -17]);
    design.addPosition("a1", [0, 1, 0, -15, -16, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("c1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("d1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("e1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("f1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("g1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("h1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("i1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("j1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("k1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("l1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("m1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("n1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("o1", [-1, 1, 0, -15, -16, 0, 0, -17]);
    design.addPosition("p1", [-1, 0, 0, 0, -16, 0, 0, -17]);

    design.addZone("start-zone", 1, [240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
    design.addZone("start-zone", 2, [240, 224, 208, 192, 176, 160, 144, 128, 112, 96, 80, 64, 48, 32, 16, 0]);
    design.addZone("stop-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
    design.addZone("stop-zone", 2, [255, 239, 223, 207, 191, 175, 159, 143, 127, 111, 95, 79, 63, 47, 31, 15]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	27);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	19);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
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
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	21);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	15);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.IF,	9);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in scware-extension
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
    design.addDrop(0, 0, [4, 2, 1, 0], 0);
    design.addDrop(0, 1, [4, 2, 1, 0], 1);

//    design.reserve("White", "Stone", 200);
//    design.reserve("Black", "Stone", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackStone", "Black Stone");
 
    view.defPosition("a16", 48, 46, 21, 21);
    view.defPosition("b16", 69, 46, 21, 21);
    view.defPosition("c16", 90, 46, 21, 21);
    view.defPosition("d16", 111, 46, 21, 21);
    view.defPosition("e16", 132, 46, 21, 21);
    view.defPosition("f16", 153, 46, 21, 21);
    view.defPosition("g16", 174, 46, 21, 21);
    view.defPosition("h16", 195, 46, 21, 21);
    view.defPosition("i16", 216, 46, 21, 21);
    view.defPosition("j16", 237, 46, 21, 21);
    view.defPosition("k16", 258, 46, 21, 21);
    view.defPosition("l16", 279, 46, 21, 21);
    view.defPosition("m16", 300, 46, 21, 21);
    view.defPosition("n16", 321, 46, 21, 21);
    view.defPosition("o16", 342, 46, 21, 21);
    view.defPosition("p16", 363, 46, 21, 21);
    view.defPosition("a15", 48, 67, 21, 21);
    view.defPosition("b15", 69, 67, 21, 21);
    view.defPosition("c15", 90, 67, 21, 21);
    view.defPosition("d15", 111, 67, 21, 21);
    view.defPosition("e15", 132, 67, 21, 21);
    view.defPosition("f15", 153, 67, 21, 21);
    view.defPosition("g15", 174, 67, 21, 21);
    view.defPosition("h15", 195, 67, 21, 21);
    view.defPosition("i15", 216, 67, 21, 21);
    view.defPosition("j15", 237, 67, 21, 21);
    view.defPosition("k15", 258, 67, 21, 21);
    view.defPosition("l15", 279, 67, 21, 21);
    view.defPosition("m15", 300, 67, 21, 21);
    view.defPosition("n15", 321, 67, 21, 21);
    view.defPosition("o15", 342, 67, 21, 21);
    view.defPosition("p15", 363, 67, 21, 21);
    view.defPosition("a14", 48, 88, 21, 21);
    view.defPosition("b14", 69, 88, 21, 21);
    view.defPosition("c14", 90, 88, 21, 21);
    view.defPosition("d14", 111, 88, 21, 21);
    view.defPosition("e14", 132, 88, 21, 21);
    view.defPosition("f14", 153, 88, 21, 21);
    view.defPosition("g14", 174, 88, 21, 21);
    view.defPosition("h14", 195, 88, 21, 21);
    view.defPosition("i14", 216, 88, 21, 21);
    view.defPosition("j14", 237, 88, 21, 21);
    view.defPosition("k14", 258, 88, 21, 21);
    view.defPosition("l14", 279, 88, 21, 21);
    view.defPosition("m14", 300, 88, 21, 21);
    view.defPosition("n14", 321, 88, 21, 21);
    view.defPosition("o14", 342, 88, 21, 21);
    view.defPosition("p14", 363, 88, 21, 21);
    view.defPosition("a13", 48, 109, 21, 21);
    view.defPosition("b13", 69, 109, 21, 21);
    view.defPosition("c13", 90, 109, 21, 21);
    view.defPosition("d13", 111, 109, 21, 21);
    view.defPosition("e13", 132, 109, 21, 21);
    view.defPosition("f13", 153, 109, 21, 21);
    view.defPosition("g13", 174, 109, 21, 21);
    view.defPosition("h13", 195, 109, 21, 21);
    view.defPosition("i13", 216, 109, 21, 21);
    view.defPosition("j13", 237, 109, 21, 21);
    view.defPosition("k13", 258, 109, 21, 21);
    view.defPosition("l13", 279, 109, 21, 21);
    view.defPosition("m13", 300, 109, 21, 21);
    view.defPosition("n13", 321, 109, 21, 21);
    view.defPosition("o13", 342, 109, 21, 21);
    view.defPosition("p13", 363, 109, 21, 21);
    view.defPosition("a12", 48, 130, 21, 21);
    view.defPosition("b12", 69, 130, 21, 21);
    view.defPosition("c12", 90, 130, 21, 21);
    view.defPosition("d12", 111, 130, 21, 21);
    view.defPosition("e12", 132, 130, 21, 21);
    view.defPosition("f12", 153, 130, 21, 21);
    view.defPosition("g12", 174, 130, 21, 21);
    view.defPosition("h12", 195, 130, 21, 21);
    view.defPosition("i12", 216, 130, 21, 21);
    view.defPosition("j12", 237, 130, 21, 21);
    view.defPosition("k12", 258, 130, 21, 21);
    view.defPosition("l12", 279, 130, 21, 21);
    view.defPosition("m12", 300, 130, 21, 21);
    view.defPosition("n12", 321, 130, 21, 21);
    view.defPosition("o12", 342, 130, 21, 21);
    view.defPosition("p12", 363, 130, 21, 21);
    view.defPosition("a11", 48, 151, 21, 21);
    view.defPosition("b11", 69, 151, 21, 21);
    view.defPosition("c11", 90, 151, 21, 21);
    view.defPosition("d11", 111, 151, 21, 21);
    view.defPosition("e11", 132, 151, 21, 21);
    view.defPosition("f11", 153, 151, 21, 21);
    view.defPosition("g11", 174, 151, 21, 21);
    view.defPosition("h11", 195, 151, 21, 21);
    view.defPosition("i11", 216, 151, 21, 21);
    view.defPosition("j11", 237, 151, 21, 21);
    view.defPosition("k11", 258, 151, 21, 21);
    view.defPosition("l11", 279, 151, 21, 21);
    view.defPosition("m11", 300, 151, 21, 21);
    view.defPosition("n11", 321, 151, 21, 21);
    view.defPosition("o11", 342, 151, 21, 21);
    view.defPosition("p11", 363, 151, 21, 21);
    view.defPosition("a10", 48, 172, 21, 21);
    view.defPosition("b10", 69, 172, 21, 21);
    view.defPosition("c10", 90, 172, 21, 21);
    view.defPosition("d10", 111, 172, 21, 21);
    view.defPosition("e10", 132, 172, 21, 21);
    view.defPosition("f10", 153, 172, 21, 21);
    view.defPosition("g10", 174, 172, 21, 21);
    view.defPosition("h10", 195, 172, 21, 21);
    view.defPosition("i10", 216, 172, 21, 21);
    view.defPosition("j10", 237, 172, 21, 21);
    view.defPosition("k10", 258, 172, 21, 21);
    view.defPosition("l10", 279, 172, 21, 21);
    view.defPosition("m10", 300, 172, 21, 21);
    view.defPosition("n10", 321, 172, 21, 21);
    view.defPosition("o10", 342, 172, 21, 21);
    view.defPosition("p10", 363, 172, 21, 21);
    view.defPosition("a9", 48, 193, 21, 21);
    view.defPosition("b9", 69, 193, 21, 21);
    view.defPosition("c9", 90, 193, 21, 21);
    view.defPosition("d9", 111, 193, 21, 21);
    view.defPosition("e9", 132, 193, 21, 21);
    view.defPosition("f9", 153, 193, 21, 21);
    view.defPosition("g9", 174, 193, 21, 21);
    view.defPosition("h9", 195, 193, 21, 21);
    view.defPosition("i9", 216, 193, 21, 21);
    view.defPosition("j9", 237, 193, 21, 21);
    view.defPosition("k9", 258, 193, 21, 21);
    view.defPosition("l9", 279, 193, 21, 21);
    view.defPosition("m9", 300, 193, 21, 21);
    view.defPosition("n9", 321, 193, 21, 21);
    view.defPosition("o9", 342, 193, 21, 21);
    view.defPosition("p9", 363, 193, 21, 21);
    view.defPosition("a8", 48, 214, 21, 21);
    view.defPosition("b8", 69, 214, 21, 21);
    view.defPosition("c8", 90, 214, 21, 21);
    view.defPosition("d8", 111, 214, 21, 21);
    view.defPosition("e8", 132, 214, 21, 21);
    view.defPosition("f8", 153, 214, 21, 21);
    view.defPosition("g8", 174, 214, 21, 21);
    view.defPosition("h8", 195, 214, 21, 21);
    view.defPosition("i8", 216, 214, 21, 21);
    view.defPosition("j8", 237, 214, 21, 21);
    view.defPosition("k8", 258, 214, 21, 21);
    view.defPosition("l8", 279, 214, 21, 21);
    view.defPosition("m8", 300, 214, 21, 21);
    view.defPosition("n8", 321, 214, 21, 21);
    view.defPosition("o8", 342, 214, 21, 21);
    view.defPosition("p8", 363, 214, 21, 21);
    view.defPosition("a7", 48, 235, 21, 21);
    view.defPosition("b7", 69, 235, 21, 21);
    view.defPosition("c7", 90, 235, 21, 21);
    view.defPosition("d7", 111, 235, 21, 21);
    view.defPosition("e7", 132, 235, 21, 21);
    view.defPosition("f7", 153, 235, 21, 21);
    view.defPosition("g7", 174, 235, 21, 21);
    view.defPosition("h7", 195, 235, 21, 21);
    view.defPosition("i7", 216, 235, 21, 21);
    view.defPosition("j7", 237, 235, 21, 21);
    view.defPosition("k7", 258, 235, 21, 21);
    view.defPosition("l7", 279, 235, 21, 21);
    view.defPosition("m7", 300, 235, 21, 21);
    view.defPosition("n7", 321, 235, 21, 21);
    view.defPosition("o7", 342, 235, 21, 21);
    view.defPosition("p7", 363, 235, 21, 21);
    view.defPosition("a6", 48, 256, 21, 21);
    view.defPosition("b6", 69, 256, 21, 21);
    view.defPosition("c6", 90, 256, 21, 21);
    view.defPosition("d6", 111, 256, 21, 21);
    view.defPosition("e6", 132, 256, 21, 21);
    view.defPosition("f6", 153, 256, 21, 21);
    view.defPosition("g6", 174, 256, 21, 21);
    view.defPosition("h6", 195, 256, 21, 21);
    view.defPosition("i6", 216, 256, 21, 21);
    view.defPosition("j6", 237, 256, 21, 21);
    view.defPosition("k6", 258, 256, 21, 21);
    view.defPosition("l6", 279, 256, 21, 21);
    view.defPosition("m6", 300, 256, 21, 21);
    view.defPosition("n6", 321, 256, 21, 21);
    view.defPosition("o6", 342, 256, 21, 21);
    view.defPosition("p6", 363, 256, 21, 21);
    view.defPosition("a5", 48, 277, 21, 21);
    view.defPosition("b5", 69, 277, 21, 21);
    view.defPosition("c5", 90, 277, 21, 21);
    view.defPosition("d5", 111, 277, 21, 21);
    view.defPosition("e5", 132, 277, 21, 21);
    view.defPosition("f5", 153, 277, 21, 21);
    view.defPosition("g5", 174, 277, 21, 21);
    view.defPosition("h5", 195, 277, 21, 21);
    view.defPosition("i5", 216, 277, 21, 21);
    view.defPosition("j5", 237, 277, 21, 21);
    view.defPosition("k5", 258, 277, 21, 21);
    view.defPosition("l5", 279, 277, 21, 21);
    view.defPosition("m5", 300, 277, 21, 21);
    view.defPosition("n5", 321, 277, 21, 21);
    view.defPosition("o5", 342, 277, 21, 21);
    view.defPosition("p5", 363, 277, 21, 21);
    view.defPosition("a4", 48, 298, 21, 21);
    view.defPosition("b4", 69, 298, 21, 21);
    view.defPosition("c4", 90, 298, 21, 21);
    view.defPosition("d4", 111, 298, 21, 21);
    view.defPosition("e4", 132, 298, 21, 21);
    view.defPosition("f4", 153, 298, 21, 21);
    view.defPosition("g4", 174, 298, 21, 21);
    view.defPosition("h4", 195, 298, 21, 21);
    view.defPosition("i4", 216, 298, 21, 21);
    view.defPosition("j4", 237, 298, 21, 21);
    view.defPosition("k4", 258, 298, 21, 21);
    view.defPosition("l4", 279, 298, 21, 21);
    view.defPosition("m4", 300, 298, 21, 21);
    view.defPosition("n4", 321, 298, 21, 21);
    view.defPosition("o4", 342, 298, 21, 21);
    view.defPosition("p4", 363, 298, 21, 21);
    view.defPosition("a3", 48, 319, 21, 21);
    view.defPosition("b3", 69, 319, 21, 21);
    view.defPosition("c3", 90, 319, 21, 21);
    view.defPosition("d3", 111, 319, 21, 21);
    view.defPosition("e3", 132, 319, 21, 21);
    view.defPosition("f3", 153, 319, 21, 21);
    view.defPosition("g3", 174, 319, 21, 21);
    view.defPosition("h3", 195, 319, 21, 21);
    view.defPosition("i3", 216, 319, 21, 21);
    view.defPosition("j3", 237, 319, 21, 21);
    view.defPosition("k3", 258, 319, 21, 21);
    view.defPosition("l3", 279, 319, 21, 21);
    view.defPosition("m3", 300, 319, 21, 21);
    view.defPosition("n3", 321, 319, 21, 21);
    view.defPosition("o3", 342, 319, 21, 21);
    view.defPosition("p3", 363, 319, 21, 21);
    view.defPosition("a2", 48, 340, 21, 21);
    view.defPosition("b2", 69, 340, 21, 21);
    view.defPosition("c2", 90, 340, 21, 21);
    view.defPosition("d2", 111, 340, 21, 21);
    view.defPosition("e2", 132, 340, 21, 21);
    view.defPosition("f2", 153, 340, 21, 21);
    view.defPosition("g2", 174, 340, 21, 21);
    view.defPosition("h2", 195, 340, 21, 21);
    view.defPosition("i2", 216, 340, 21, 21);
    view.defPosition("j2", 237, 340, 21, 21);
    view.defPosition("k2", 258, 340, 21, 21);
    view.defPosition("l2", 279, 340, 21, 21);
    view.defPosition("m2", 300, 340, 21, 21);
    view.defPosition("n2", 321, 340, 21, 21);
    view.defPosition("o2", 342, 340, 21, 21);
    view.defPosition("p2", 363, 340, 21, 21);
    view.defPosition("a1", 48, 361, 21, 21);
    view.defPosition("b1", 69, 361, 21, 21);
    view.defPosition("c1", 90, 361, 21, 21);
    view.defPosition("d1", 111, 361, 21, 21);
    view.defPosition("e1", 132, 361, 21, 21);
    view.defPosition("f1", 153, 361, 21, 21);
    view.defPosition("g1", 174, 361, 21, 21);
    view.defPosition("h1", 195, 361, 21, 21);
    view.defPosition("i1", 216, 361, 21, 21);
    view.defPosition("j1", 237, 361, 21, 21);
    view.defPosition("k1", 258, 361, 21, 21);
    view.defPosition("l1", 279, 361, 21, 21);
    view.defPosition("m1", 300, 361, 21, 21);
    view.defPosition("n1", 321, 361, 21, 21);
    view.defPosition("o1", 342, 361, 21, 21);
    view.defPosition("p1", 363, 361, 21, 21);
}
