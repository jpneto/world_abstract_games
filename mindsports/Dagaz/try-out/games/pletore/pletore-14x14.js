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
    design.checkVersion("pletore-invariant", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");

    design.addPlayer("Black", [1, 0, 3, 2]);
    design.addPlayer("White", [0, 1, 2, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a14", [0, 1, 14, 0]);
    design.addPosition("b14", [-1, 1, 14, 0]);
    design.addPosition("c14", [-1, 1, 14, 0]);
    design.addPosition("d14", [-1, 1, 14, 0]);
    design.addPosition("e14", [-1, 1, 14, 0]);
    design.addPosition("f14", [-1, 1, 14, 0]);
    design.addPosition("g14", [-1, 1, 14, 0]);
    design.addPosition("h14", [-1, 1, 14, 0]);
    design.addPosition("i14", [-1, 1, 14, 0]);
    design.addPosition("j14", [-1, 1, 14, 0]);
    design.addPosition("k14", [-1, 1, 14, 0]);
    design.addPosition("l14", [-1, 1, 14, 0]);
    design.addPosition("m14", [-1, 1, 14, 0]);
    design.addPosition("n14", [-1, 0, 14, 0]);
    design.addPosition("a13", [0, 1, 14, -14]);
    design.addPosition("b13", [-1, 1, 14, -14]);
    design.addPosition("c13", [-1, 1, 14, -14]);
    design.addPosition("d13", [-1, 1, 14, -14]);
    design.addPosition("e13", [-1, 1, 14, -14]);
    design.addPosition("f13", [-1, 1, 14, -14]);
    design.addPosition("g13", [-1, 1, 14, -14]);
    design.addPosition("h13", [-1, 1, 14, -14]);
    design.addPosition("i13", [-1, 1, 14, -14]);
    design.addPosition("j13", [-1, 1, 14, -14]);
    design.addPosition("k13", [-1, 1, 14, -14]);
    design.addPosition("l13", [-1, 1, 14, -14]);
    design.addPosition("m13", [-1, 1, 14, -14]);
    design.addPosition("n13", [-1, 0, 14, -14]);
    design.addPosition("a12", [0, 1, 14, -14]);
    design.addPosition("b12", [-1, 1, 14, -14]);
    design.addPosition("c12", [-1, 1, 14, -14]);
    design.addPosition("d12", [-1, 1, 14, -14]);
    design.addPosition("e12", [-1, 1, 14, -14]);
    design.addPosition("f12", [-1, 1, 14, -14]);
    design.addPosition("g12", [-1, 1, 14, -14]);
    design.addPosition("h12", [-1, 1, 14, -14]);
    design.addPosition("i12", [-1, 1, 14, -14]);
    design.addPosition("j12", [-1, 1, 14, -14]);
    design.addPosition("k12", [-1, 1, 14, -14]);
    design.addPosition("l12", [-1, 1, 14, -14]);
    design.addPosition("m12", [-1, 1, 14, -14]);
    design.addPosition("n12", [-1, 0, 14, -14]);
    design.addPosition("a11", [0, 1, 14, -14]);
    design.addPosition("b11", [-1, 1, 14, -14]);
    design.addPosition("c11", [-1, 1, 14, -14]);
    design.addPosition("d11", [-1, 1, 14, -14]);
    design.addPosition("e11", [-1, 1, 14, -14]);
    design.addPosition("f11", [-1, 1, 14, -14]);
    design.addPosition("g11", [-1, 1, 14, -14]);
    design.addPosition("h11", [-1, 1, 14, -14]);
    design.addPosition("i11", [-1, 1, 14, -14]);
    design.addPosition("j11", [-1, 1, 14, -14]);
    design.addPosition("k11", [-1, 1, 14, -14]);
    design.addPosition("l11", [-1, 1, 14, -14]);
    design.addPosition("m11", [-1, 1, 14, -14]);
    design.addPosition("n11", [-1, 0, 14, -14]);
    design.addPosition("a10", [0, 1, 14, -14]);
    design.addPosition("b10", [-1, 1, 14, -14]);
    design.addPosition("c10", [-1, 1, 14, -14]);
    design.addPosition("d10", [-1, 1, 14, -14]);
    design.addPosition("e10", [-1, 1, 14, -14]);
    design.addPosition("f10", [-1, 1, 14, -14]);
    design.addPosition("g10", [-1, 1, 14, -14]);
    design.addPosition("h10", [-1, 1, 14, -14]);
    design.addPosition("i10", [-1, 1, 14, -14]);
    design.addPosition("j10", [-1, 1, 14, -14]);
    design.addPosition("k10", [-1, 1, 14, -14]);
    design.addPosition("l10", [-1, 1, 14, -14]);
    design.addPosition("m10", [-1, 1, 14, -14]);
    design.addPosition("n10", [-1, 0, 14, -14]);
    design.addPosition("a9", [0, 1, 14, -14]);
    design.addPosition("b9", [-1, 1, 14, -14]);
    design.addPosition("c9", [-1, 1, 14, -14]);
    design.addPosition("d9", [-1, 1, 14, -14]);
    design.addPosition("e9", [-1, 1, 14, -14]);
    design.addPosition("f9", [-1, 1, 14, -14]);
    design.addPosition("g9", [-1, 1, 14, -14]);
    design.addPosition("h9", [-1, 1, 14, -14]);
    design.addPosition("i9", [-1, 1, 14, -14]);
    design.addPosition("j9", [-1, 1, 14, -14]);
    design.addPosition("k9", [-1, 1, 14, -14]);
    design.addPosition("l9", [-1, 1, 14, -14]);
    design.addPosition("m9", [-1, 1, 14, -14]);
    design.addPosition("n9", [-1, 0, 14, -14]);
    design.addPosition("a8", [0, 1, 14, -14]);
    design.addPosition("b8", [-1, 1, 14, -14]);
    design.addPosition("c8", [-1, 1, 14, -14]);
    design.addPosition("d8", [-1, 1, 14, -14]);
    design.addPosition("e8", [-1, 1, 14, -14]);
    design.addPosition("f8", [-1, 1, 14, -14]);
    design.addPosition("g8", [-1, 1, 14, -14]);
    design.addPosition("h8", [-1, 1, 14, -14]);
    design.addPosition("i8", [-1, 1, 14, -14]);
    design.addPosition("j8", [-1, 1, 14, -14]);
    design.addPosition("k8", [-1, 1, 14, -14]);
    design.addPosition("l8", [-1, 1, 14, -14]);
    design.addPosition("m8", [-1, 1, 14, -14]);
    design.addPosition("n8", [-1, 0, 14, -14]);
    design.addPosition("a7", [0, 1, 14, -14]);
    design.addPosition("b7", [-1, 1, 14, -14]);
    design.addPosition("c7", [-1, 1, 14, -14]);
    design.addPosition("d7", [-1, 1, 14, -14]);
    design.addPosition("e7", [-1, 1, 14, -14]);
    design.addPosition("f7", [-1, 1, 14, -14]);
    design.addPosition("g7", [-1, 1, 14, -14]);
    design.addPosition("h7", [-1, 1, 14, -14]);
    design.addPosition("i7", [-1, 1, 14, -14]);
    design.addPosition("j7", [-1, 1, 14, -14]);
    design.addPosition("k7", [-1, 1, 14, -14]);
    design.addPosition("l7", [-1, 1, 14, -14]);
    design.addPosition("m7", [-1, 1, 14, -14]);
    design.addPosition("n7", [-1, 0, 14, -14]);
    design.addPosition("a6", [0, 1, 14, -14]);
    design.addPosition("b6", [-1, 1, 14, -14]);
    design.addPosition("c6", [-1, 1, 14, -14]);
    design.addPosition("d6", [-1, 1, 14, -14]);
    design.addPosition("e6", [-1, 1, 14, -14]);
    design.addPosition("f6", [-1, 1, 14, -14]);
    design.addPosition("g6", [-1, 1, 14, -14]);
    design.addPosition("h6", [-1, 1, 14, -14]);
    design.addPosition("i6", [-1, 1, 14, -14]);
    design.addPosition("j6", [-1, 1, 14, -14]);
    design.addPosition("k6", [-1, 1, 14, -14]);
    design.addPosition("l6", [-1, 1, 14, -14]);
    design.addPosition("m6", [-1, 1, 14, -14]);
    design.addPosition("n6", [-1, 0, 14, -14]);
    design.addPosition("a5", [0, 1, 14, -14]);
    design.addPosition("b5", [-1, 1, 14, -14]);
    design.addPosition("c5", [-1, 1, 14, -14]);
    design.addPosition("d5", [-1, 1, 14, -14]);
    design.addPosition("e5", [-1, 1, 14, -14]);
    design.addPosition("f5", [-1, 1, 14, -14]);
    design.addPosition("g5", [-1, 1, 14, -14]);
    design.addPosition("h5", [-1, 1, 14, -14]);
    design.addPosition("i5", [-1, 1, 14, -14]);
    design.addPosition("j5", [-1, 1, 14, -14]);
    design.addPosition("k5", [-1, 1, 14, -14]);
    design.addPosition("l5", [-1, 1, 14, -14]);
    design.addPosition("m5", [-1, 1, 14, -14]);
    design.addPosition("n5", [-1, 0, 14, -14]);
    design.addPosition("a4", [0, 1, 14, -14]);
    design.addPosition("b4", [-1, 1, 14, -14]);
    design.addPosition("c4", [-1, 1, 14, -14]);
    design.addPosition("d4", [-1, 1, 14, -14]);
    design.addPosition("e4", [-1, 1, 14, -14]);
    design.addPosition("f4", [-1, 1, 14, -14]);
    design.addPosition("g4", [-1, 1, 14, -14]);
    design.addPosition("h4", [-1, 1, 14, -14]);
    design.addPosition("i4", [-1, 1, 14, -14]);
    design.addPosition("j4", [-1, 1, 14, -14]);
    design.addPosition("k4", [-1, 1, 14, -14]);
    design.addPosition("l4", [-1, 1, 14, -14]);
    design.addPosition("m4", [-1, 1, 14, -14]);
    design.addPosition("n4", [-1, 0, 14, -14]);
    design.addPosition("a3", [0, 1, 14, -14]);
    design.addPosition("b3", [-1, 1, 14, -14]);
    design.addPosition("c3", [-1, 1, 14, -14]);
    design.addPosition("d3", [-1, 1, 14, -14]);
    design.addPosition("e3", [-1, 1, 14, -14]);
    design.addPosition("f3", [-1, 1, 14, -14]);
    design.addPosition("g3", [-1, 1, 14, -14]);
    design.addPosition("h3", [-1, 1, 14, -14]);
    design.addPosition("i3", [-1, 1, 14, -14]);
    design.addPosition("j3", [-1, 1, 14, -14]);
    design.addPosition("k3", [-1, 1, 14, -14]);
    design.addPosition("l3", [-1, 1, 14, -14]);
    design.addPosition("m3", [-1, 1, 14, -14]);
    design.addPosition("n3", [-1, 0, 14, -14]);
    design.addPosition("a2", [0, 1, 14, -14]);
    design.addPosition("b2", [-1, 1, 14, -14]);
    design.addPosition("c2", [-1, 1, 14, -14]);
    design.addPosition("d2", [-1, 1, 14, -14]);
    design.addPosition("e2", [-1, 1, 14, -14]);
    design.addPosition("f2", [-1, 1, 14, -14]);
    design.addPosition("g2", [-1, 1, 14, -14]);
    design.addPosition("h2", [-1, 1, 14, -14]);
    design.addPosition("i2", [-1, 1, 14, -14]);
    design.addPosition("j2", [-1, 1, 14, -14]);
    design.addPosition("k2", [-1, 1, 14, -14]);
    design.addPosition("l2", [-1, 1, 14, -14]);
    design.addPosition("m2", [-1, 1, 14, -14]);
    design.addPosition("n2", [-1, 0, 14, -14]);
    design.addPosition("a1", [0, 1, 0, -14]);
    design.addPosition("b1", [-1, 1, 0, -14]);
    design.addPosition("c1", [-1, 1, 0, -14]);
    design.addPosition("d1", [-1, 1, 0, -14]);
    design.addPosition("e1", [-1, 1, 0, -14]);
    design.addPosition("f1", [-1, 1, 0, -14]);
    design.addPosition("g1", [-1, 1, 0, -14]);
    design.addPosition("h1", [-1, 1, 0, -14]);
    design.addPosition("i1", [-1, 1, 0, -14]);
    design.addPosition("j1", [-1, 1, 0, -14]);
    design.addPosition("k1", [-1, 1, 0, -14]);
    design.addPosition("l1", [-1, 1, 0, -14]);
    design.addPosition("m1", [-1, 1, 0, -14]);
    design.addPosition("n1", [-1, 0, 0, -14]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [196]);
    design.addZone("button-zone", 1, [196]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// button-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// button-zone
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.IN_ZONE,	0);	// button-zone
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [], 2);

    design.addPiece("Button", 1);
    design.addDrop(1, 3, [], 3);

//    design.reserve("Black", "Stone", 100);
    design.reserve("Black", "Button", 1);
//    design.reserve("White", "Stone", 100);
    design.reserve("White", "Button", 1);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/14x14/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/14x14/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/14x14/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a14", 34, 6, 28, 28);
    view.defPosition("b14", 62, 6, 28, 28);
    view.defPosition("c14", 90, 6, 28, 28);
    view.defPosition("d14", 118, 6, 28, 28);
    view.defPosition("e14", 146, 6, 28, 28);
    view.defPosition("f14", 174, 6, 28, 28);
    view.defPosition("g14", 202, 6, 28, 28);
    view.defPosition("h14", 230, 6, 28, 28);
    view.defPosition("i14", 258, 6, 28, 28);
    view.defPosition("j14", 286, 6, 28, 28);
    view.defPosition("k14", 314, 6, 28, 28);
    view.defPosition("l14", 342, 6, 28, 28);
    view.defPosition("m14", 370, 6, 28, 28);
    view.defPosition("n14", 398, 6, 28, 28);
    view.defPosition("a13", 34, 34, 28, 28);
    view.defPosition("b13", 62, 34, 28, 28);
    view.defPosition("c13", 90, 34, 28, 28);
    view.defPosition("d13", 118, 34, 28, 28);
    view.defPosition("e13", 146, 34, 28, 28);
    view.defPosition("f13", 174, 34, 28, 28);
    view.defPosition("g13", 202, 34, 28, 28);
    view.defPosition("h13", 230, 34, 28, 28);
    view.defPosition("i13", 258, 34, 28, 28);
    view.defPosition("j13", 286, 34, 28, 28);
    view.defPosition("k13", 314, 34, 28, 28);
    view.defPosition("l13", 342, 34, 28, 28);
    view.defPosition("m13", 370, 34, 28, 28);
    view.defPosition("n13", 398, 34, 28, 28);
    view.defPosition("a12", 34, 62, 28, 28);
    view.defPosition("b12", 62, 62, 28, 28);
    view.defPosition("c12", 90, 62, 28, 28);
    view.defPosition("d12", 118, 62, 28, 28);
    view.defPosition("e12", 146, 62, 28, 28);
    view.defPosition("f12", 174, 62, 28, 28);
    view.defPosition("g12", 202, 62, 28, 28);
    view.defPosition("h12", 230, 62, 28, 28);
    view.defPosition("i12", 258, 62, 28, 28);
    view.defPosition("j12", 286, 62, 28, 28);
    view.defPosition("k12", 314, 62, 28, 28);
    view.defPosition("l12", 342, 62, 28, 28);
    view.defPosition("m12", 370, 62, 28, 28);
    view.defPosition("n12", 398, 62, 28, 28);
    view.defPosition("a11", 34, 90, 28, 28);
    view.defPosition("b11", 62, 90, 28, 28);
    view.defPosition("c11", 90, 90, 28, 28);
    view.defPosition("d11", 118, 90, 28, 28);
    view.defPosition("e11", 146, 90, 28, 28);
    view.defPosition("f11", 174, 90, 28, 28);
    view.defPosition("g11", 202, 90, 28, 28);
    view.defPosition("h11", 230, 90, 28, 28);
    view.defPosition("i11", 258, 90, 28, 28);
    view.defPosition("j11", 286, 90, 28, 28);
    view.defPosition("k11", 314, 90, 28, 28);
    view.defPosition("l11", 342, 90, 28, 28);
    view.defPosition("m11", 370, 90, 28, 28);
    view.defPosition("n11", 398, 90, 28, 28);
    view.defPosition("a10", 34, 118, 28, 28);
    view.defPosition("b10", 62, 118, 28, 28);
    view.defPosition("c10", 90, 118, 28, 28);
    view.defPosition("d10", 118, 118, 28, 28);
    view.defPosition("e10", 146, 118, 28, 28);
    view.defPosition("f10", 174, 118, 28, 28);
    view.defPosition("g10", 202, 118, 28, 28);
    view.defPosition("h10", 230, 118, 28, 28);
    view.defPosition("i10", 258, 118, 28, 28);
    view.defPosition("j10", 286, 118, 28, 28);
    view.defPosition("k10", 314, 118, 28, 28);
    view.defPosition("l10", 342, 118, 28, 28);
    view.defPosition("m10", 370, 118, 28, 28);
    view.defPosition("n10", 398, 118, 28, 28);
    view.defPosition("a9", 34, 146, 28, 28);
    view.defPosition("b9", 62, 146, 28, 28);
    view.defPosition("c9", 90, 146, 28, 28);
    view.defPosition("d9", 118, 146, 28, 28);
    view.defPosition("e9", 146, 146, 28, 28);
    view.defPosition("f9", 174, 146, 28, 28);
    view.defPosition("g9", 202, 146, 28, 28);
    view.defPosition("h9", 230, 146, 28, 28);
    view.defPosition("i9", 258, 146, 28, 28);
    view.defPosition("j9", 286, 146, 28, 28);
    view.defPosition("k9", 314, 146, 28, 28);
    view.defPosition("l9", 342, 146, 28, 28);
    view.defPosition("m9", 370, 146, 28, 28);
    view.defPosition("n9", 398, 146, 28, 28);
    view.defPosition("a8", 34, 174, 28, 28);
    view.defPosition("b8", 62, 174, 28, 28);
    view.defPosition("c8", 90, 174, 28, 28);
    view.defPosition("d8", 118, 174, 28, 28);
    view.defPosition("e8", 146, 174, 28, 28);
    view.defPosition("f8", 174, 174, 28, 28);
    view.defPosition("g8", 202, 174, 28, 28);
    view.defPosition("h8", 230, 174, 28, 28);
    view.defPosition("i8", 258, 174, 28, 28);
    view.defPosition("j8", 286, 174, 28, 28);
    view.defPosition("k8", 314, 174, 28, 28);
    view.defPosition("l8", 342, 174, 28, 28);
    view.defPosition("m8", 370, 174, 28, 28);
    view.defPosition("n8", 398, 174, 28, 28);
    view.defPosition("a7", 34, 202, 28, 28);
    view.defPosition("b7", 62, 202, 28, 28);
    view.defPosition("c7", 90, 202, 28, 28);
    view.defPosition("d7", 118, 202, 28, 28);
    view.defPosition("e7", 146, 202, 28, 28);
    view.defPosition("f7", 174, 202, 28, 28);
    view.defPosition("g7", 202, 202, 28, 28);
    view.defPosition("h7", 230, 202, 28, 28);
    view.defPosition("i7", 258, 202, 28, 28);
    view.defPosition("j7", 286, 202, 28, 28);
    view.defPosition("k7", 314, 202, 28, 28);
    view.defPosition("l7", 342, 202, 28, 28);
    view.defPosition("m7", 370, 202, 28, 28);
    view.defPosition("n7", 398, 202, 28, 28);
    view.defPosition("a6", 34, 230, 28, 28);
    view.defPosition("b6", 62, 230, 28, 28);
    view.defPosition("c6", 90, 230, 28, 28);
    view.defPosition("d6", 118, 230, 28, 28);
    view.defPosition("e6", 146, 230, 28, 28);
    view.defPosition("f6", 174, 230, 28, 28);
    view.defPosition("g6", 202, 230, 28, 28);
    view.defPosition("h6", 230, 230, 28, 28);
    view.defPosition("i6", 258, 230, 28, 28);
    view.defPosition("j6", 286, 230, 28, 28);
    view.defPosition("k6", 314, 230, 28, 28);
    view.defPosition("l6", 342, 230, 28, 28);
    view.defPosition("m6", 370, 230, 28, 28);
    view.defPosition("n6", 398, 230, 28, 28);
    view.defPosition("a5", 34, 258, 28, 28);
    view.defPosition("b5", 62, 258, 28, 28);
    view.defPosition("c5", 90, 258, 28, 28);
    view.defPosition("d5", 118, 258, 28, 28);
    view.defPosition("e5", 146, 258, 28, 28);
    view.defPosition("f5", 174, 258, 28, 28);
    view.defPosition("g5", 202, 258, 28, 28);
    view.defPosition("h5", 230, 258, 28, 28);
    view.defPosition("i5", 258, 258, 28, 28);
    view.defPosition("j5", 286, 258, 28, 28);
    view.defPosition("k5", 314, 258, 28, 28);
    view.defPosition("l5", 342, 258, 28, 28);
    view.defPosition("m5", 370, 258, 28, 28);
    view.defPosition("n5", 398, 258, 28, 28);
    view.defPosition("a4", 34, 286, 28, 28);
    view.defPosition("b4", 62, 286, 28, 28);
    view.defPosition("c4", 90, 286, 28, 28);
    view.defPosition("d4", 118, 286, 28, 28);
    view.defPosition("e4", 146, 286, 28, 28);
    view.defPosition("f4", 174, 286, 28, 28);
    view.defPosition("g4", 202, 286, 28, 28);
    view.defPosition("h4", 230, 286, 28, 28);
    view.defPosition("i4", 258, 286, 28, 28);
    view.defPosition("j4", 286, 286, 28, 28);
    view.defPosition("k4", 314, 286, 28, 28);
    view.defPosition("l4", 342, 286, 28, 28);
    view.defPosition("m4", 370, 286, 28, 28);
    view.defPosition("n4", 398, 286, 28, 28);
    view.defPosition("a3", 34, 314, 28, 28);
    view.defPosition("b3", 62, 314, 28, 28);
    view.defPosition("c3", 90, 314, 28, 28);
    view.defPosition("d3", 118, 314, 28, 28);
    view.defPosition("e3", 146, 314, 28, 28);
    view.defPosition("f3", 174, 314, 28, 28);
    view.defPosition("g3", 202, 314, 28, 28);
    view.defPosition("h3", 230, 314, 28, 28);
    view.defPosition("i3", 258, 314, 28, 28);
    view.defPosition("j3", 286, 314, 28, 28);
    view.defPosition("k3", 314, 314, 28, 28);
    view.defPosition("l3", 342, 314, 28, 28);
    view.defPosition("m3", 370, 314, 28, 28);
    view.defPosition("n3", 398, 314, 28, 28);
    view.defPosition("a2", 34, 342, 28, 28);
    view.defPosition("b2", 62, 342, 28, 28);
    view.defPosition("c2", 90, 342, 28, 28);
    view.defPosition("d2", 118, 342, 28, 28);
    view.defPosition("e2", 146, 342, 28, 28);
    view.defPosition("f2", 174, 342, 28, 28);
    view.defPosition("g2", 202, 342, 28, 28);
    view.defPosition("h2", 230, 342, 28, 28);
    view.defPosition("i2", 258, 342, 28, 28);
    view.defPosition("j2", 286, 342, 28, 28);
    view.defPosition("k2", 314, 342, 28, 28);
    view.defPosition("l2", 342, 342, 28, 28);
    view.defPosition("m2", 370, 342, 28, 28);
    view.defPosition("n2", 398, 342, 28, 28);
    view.defPosition("a1", 34, 370, 28, 28);
    view.defPosition("b1", 62, 370, 28, 28);
    view.defPosition("c1", 90, 370, 28, 28);
    view.defPosition("d1", 118, 370, 28, 28);
    view.defPosition("e1", 146, 370, 28, 28);
    view.defPosition("f1", 174, 370, 28, 28);
    view.defPosition("g1", 202, 370, 28, 28);
    view.defPosition("h1", 230, 370, 28, 28);
    view.defPosition("i1", 258, 370, 28, 28);
    view.defPosition("j1", 286, 370, 28, 28);
    view.defPosition("k1", 314, 370, 28, 28);
    view.defPosition("l1", 342, 370, 28, 28);
    view.defPosition("m1", 370, 370, 28, 28);
    view.defPosition("n1", 398, 370, 28, 28);
    view.defPosition("btn", 6, 398, 27, 27);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
