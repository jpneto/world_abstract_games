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


    design.addPosition("a13", [0, 1, 13, 0]);
    design.addPosition("b13", [-1, 1, 13, 0]);
    design.addPosition("c13", [-1, 1, 13, 0]);
    design.addPosition("d13", [-1, 1, 13, 0]);
    design.addPosition("e13", [-1, 1, 13, 0]);
    design.addPosition("f13", [-1, 1, 13, 0]);
    design.addPosition("g13", [-1, 1, 13, 0]);
    design.addPosition("h13", [-1, 1, 13, 0]);
    design.addPosition("i13", [-1, 1, 13, 0]);
    design.addPosition("j13", [-1, 1, 13, 0]);
    design.addPosition("k13", [-1, 1, 13, 0]);
    design.addPosition("l13", [-1, 1, 13, 0]);
    design.addPosition("m13", [-1, 0, 13, 0]);
    design.addPosition("a12", [0, 1, 13, -13]);
    design.addPosition("b12", [-1, 1, 13, -13]);
    design.addPosition("c12", [-1, 1, 13, -13]);
    design.addPosition("d12", [-1, 1, 13, -13]);
    design.addPosition("e12", [-1, 1, 13, -13]);
    design.addPosition("f12", [-1, 1, 13, -13]);
    design.addPosition("g12", [-1, 1, 13, -13]);
    design.addPosition("h12", [-1, 1, 13, -13]);
    design.addPosition("i12", [-1, 1, 13, -13]);
    design.addPosition("j12", [-1, 1, 13, -13]);
    design.addPosition("k12", [-1, 1, 13, -13]);
    design.addPosition("l12", [-1, 1, 13, -13]);
    design.addPosition("m12", [-1, 0, 13, -13]);
    design.addPosition("a11", [0, 1, 13, -13]);
    design.addPosition("b11", [-1, 1, 13, -13]);
    design.addPosition("c11", [-1, 1, 13, -13]);
    design.addPosition("d11", [-1, 1, 13, -13]);
    design.addPosition("e11", [-1, 1, 13, -13]);
    design.addPosition("f11", [-1, 1, 13, -13]);
    design.addPosition("g11", [-1, 1, 13, -13]);
    design.addPosition("h11", [-1, 1, 13, -13]);
    design.addPosition("i11", [-1, 1, 13, -13]);
    design.addPosition("j11", [-1, 1, 13, -13]);
    design.addPosition("k11", [-1, 1, 13, -13]);
    design.addPosition("l11", [-1, 1, 13, -13]);
    design.addPosition("m11", [-1, 0, 13, -13]);
    design.addPosition("a10", [0, 1, 13, -13]);
    design.addPosition("b10", [-1, 1, 13, -13]);
    design.addPosition("c10", [-1, 1, 13, -13]);
    design.addPosition("d10", [-1, 1, 13, -13]);
    design.addPosition("e10", [-1, 1, 13, -13]);
    design.addPosition("f10", [-1, 1, 13, -13]);
    design.addPosition("g10", [-1, 1, 13, -13]);
    design.addPosition("h10", [-1, 1, 13, -13]);
    design.addPosition("i10", [-1, 1, 13, -13]);
    design.addPosition("j10", [-1, 1, 13, -13]);
    design.addPosition("k10", [-1, 1, 13, -13]);
    design.addPosition("l10", [-1, 1, 13, -13]);
    design.addPosition("m10", [-1, 0, 13, -13]);
    design.addPosition("a9", [0, 1, 13, -13]);
    design.addPosition("b9", [-1, 1, 13, -13]);
    design.addPosition("c9", [-1, 1, 13, -13]);
    design.addPosition("d9", [-1, 1, 13, -13]);
    design.addPosition("e9", [-1, 1, 13, -13]);
    design.addPosition("f9", [-1, 1, 13, -13]);
    design.addPosition("g9", [-1, 1, 13, -13]);
    design.addPosition("h9", [-1, 1, 13, -13]);
    design.addPosition("i9", [-1, 1, 13, -13]);
    design.addPosition("j9", [-1, 1, 13, -13]);
    design.addPosition("k9", [-1, 1, 13, -13]);
    design.addPosition("l9", [-1, 1, 13, -13]);
    design.addPosition("m9", [-1, 0, 13, -13]);
    design.addPosition("a8", [0, 1, 13, -13]);
    design.addPosition("b8", [-1, 1, 13, -13]);
    design.addPosition("c8", [-1, 1, 13, -13]);
    design.addPosition("d8", [-1, 1, 13, -13]);
    design.addPosition("e8", [-1, 1, 13, -13]);
    design.addPosition("f8", [-1, 1, 13, -13]);
    design.addPosition("g8", [-1, 1, 13, -13]);
    design.addPosition("h8", [-1, 1, 13, -13]);
    design.addPosition("i8", [-1, 1, 13, -13]);
    design.addPosition("j8", [-1, 1, 13, -13]);
    design.addPosition("k8", [-1, 1, 13, -13]);
    design.addPosition("l8", [-1, 1, 13, -13]);
    design.addPosition("m8", [-1, 0, 13, -13]);
    design.addPosition("a7", [0, 1, 13, -13]);
    design.addPosition("b7", [-1, 1, 13, -13]);
    design.addPosition("c7", [-1, 1, 13, -13]);
    design.addPosition("d7", [-1, 1, 13, -13]);
    design.addPosition("e7", [-1, 1, 13, -13]);
    design.addPosition("f7", [-1, 1, 13, -13]);
    design.addPosition("g7", [-1, 1, 13, -13]);
    design.addPosition("h7", [-1, 1, 13, -13]);
    design.addPosition("i7", [-1, 1, 13, -13]);
    design.addPosition("j7", [-1, 1, 13, -13]);
    design.addPosition("k7", [-1, 1, 13, -13]);
    design.addPosition("l7", [-1, 1, 13, -13]);
    design.addPosition("m7", [-1, 0, 13, -13]);
    design.addPosition("a6", [0, 1, 13, -13]);
    design.addPosition("b6", [-1, 1, 13, -13]);
    design.addPosition("c6", [-1, 1, 13, -13]);
    design.addPosition("d6", [-1, 1, 13, -13]);
    design.addPosition("e6", [-1, 1, 13, -13]);
    design.addPosition("f6", [-1, 1, 13, -13]);
    design.addPosition("g6", [-1, 1, 13, -13]);
    design.addPosition("h6", [-1, 1, 13, -13]);
    design.addPosition("i6", [-1, 1, 13, -13]);
    design.addPosition("j6", [-1, 1, 13, -13]);
    design.addPosition("k6", [-1, 1, 13, -13]);
    design.addPosition("l6", [-1, 1, 13, -13]);
    design.addPosition("m6", [-1, 0, 13, -13]);
    design.addPosition("a5", [0, 1, 13, -13]);
    design.addPosition("b5", [-1, 1, 13, -13]);
    design.addPosition("c5", [-1, 1, 13, -13]);
    design.addPosition("d5", [-1, 1, 13, -13]);
    design.addPosition("e5", [-1, 1, 13, -13]);
    design.addPosition("f5", [-1, 1, 13, -13]);
    design.addPosition("g5", [-1, 1, 13, -13]);
    design.addPosition("h5", [-1, 1, 13, -13]);
    design.addPosition("i5", [-1, 1, 13, -13]);
    design.addPosition("j5", [-1, 1, 13, -13]);
    design.addPosition("k5", [-1, 1, 13, -13]);
    design.addPosition("l5", [-1, 1, 13, -13]);
    design.addPosition("m5", [-1, 0, 13, -13]);
    design.addPosition("a4", [0, 1, 13, -13]);
    design.addPosition("b4", [-1, 1, 13, -13]);
    design.addPosition("c4", [-1, 1, 13, -13]);
    design.addPosition("d4", [-1, 1, 13, -13]);
    design.addPosition("e4", [-1, 1, 13, -13]);
    design.addPosition("f4", [-1, 1, 13, -13]);
    design.addPosition("g4", [-1, 1, 13, -13]);
    design.addPosition("h4", [-1, 1, 13, -13]);
    design.addPosition("i4", [-1, 1, 13, -13]);
    design.addPosition("j4", [-1, 1, 13, -13]);
    design.addPosition("k4", [-1, 1, 13, -13]);
    design.addPosition("l4", [-1, 1, 13, -13]);
    design.addPosition("m4", [-1, 0, 13, -13]);
    design.addPosition("a3", [0, 1, 13, -13]);
    design.addPosition("b3", [-1, 1, 13, -13]);
    design.addPosition("c3", [-1, 1, 13, -13]);
    design.addPosition("d3", [-1, 1, 13, -13]);
    design.addPosition("e3", [-1, 1, 13, -13]);
    design.addPosition("f3", [-1, 1, 13, -13]);
    design.addPosition("g3", [-1, 1, 13, -13]);
    design.addPosition("h3", [-1, 1, 13, -13]);
    design.addPosition("i3", [-1, 1, 13, -13]);
    design.addPosition("j3", [-1, 1, 13, -13]);
    design.addPosition("k3", [-1, 1, 13, -13]);
    design.addPosition("l3", [-1, 1, 13, -13]);
    design.addPosition("m3", [-1, 0, 13, -13]);
    design.addPosition("a2", [0, 1, 13, -13]);
    design.addPosition("b2", [-1, 1, 13, -13]);
    design.addPosition("c2", [-1, 1, 13, -13]);
    design.addPosition("d2", [-1, 1, 13, -13]);
    design.addPosition("e2", [-1, 1, 13, -13]);
    design.addPosition("f2", [-1, 1, 13, -13]);
    design.addPosition("g2", [-1, 1, 13, -13]);
    design.addPosition("h2", [-1, 1, 13, -13]);
    design.addPosition("i2", [-1, 1, 13, -13]);
    design.addPosition("j2", [-1, 1, 13, -13]);
    design.addPosition("k2", [-1, 1, 13, -13]);
    design.addPosition("l2", [-1, 1, 13, -13]);
    design.addPosition("m2", [-1, 0, 13, -13]);
    design.addPosition("a1", [0, 1, 0, -13]);
    design.addPosition("b1", [-1, 1, 0, -13]);
    design.addPosition("c1", [-1, 1, 0, -13]);
    design.addPosition("d1", [-1, 1, 0, -13]);
    design.addPosition("e1", [-1, 1, 0, -13]);
    design.addPosition("f1", [-1, 1, 0, -13]);
    design.addPosition("g1", [-1, 1, 0, -13]);
    design.addPosition("h1", [-1, 1, 0, -13]);
    design.addPosition("i1", [-1, 1, 0, -13]);
    design.addPosition("j1", [-1, 1, 0, -13]);
    design.addPosition("k1", [-1, 1, 0, -13]);
    design.addPosition("l1", [-1, 1, 0, -13]);
    design.addPosition("m1", [-1, 0, 0, -13]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [169]);
    design.addZone("button-zone", 1, [169]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/13x13/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/13x13/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/13x13/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a13", 34, 8, 30, 30);
    view.defPosition("b13", 64, 8, 30, 30);
    view.defPosition("c13", 94, 8, 30, 30);
    view.defPosition("d13", 124, 8, 30, 30);
    view.defPosition("e13", 154, 8, 30, 30);
    view.defPosition("f13", 184, 8, 30, 30);
    view.defPosition("g13", 214, 8, 30, 30);
    view.defPosition("h13", 244, 8, 30, 30);
    view.defPosition("i13", 274, 8, 30, 30);
    view.defPosition("j13", 304, 8, 30, 30);
    view.defPosition("k13", 334, 8, 30, 30);
    view.defPosition("l13", 364, 8, 30, 30);
    view.defPosition("m13", 394, 8, 30, 30);
    view.defPosition("a12", 34, 38, 30, 30);
    view.defPosition("b12", 64, 38, 30, 30);
    view.defPosition("c12", 94, 38, 30, 30);
    view.defPosition("d12", 124, 38, 30, 30);
    view.defPosition("e12", 154, 38, 30, 30);
    view.defPosition("f12", 184, 38, 30, 30);
    view.defPosition("g12", 214, 38, 30, 30);
    view.defPosition("h12", 244, 38, 30, 30);
    view.defPosition("i12", 274, 38, 30, 30);
    view.defPosition("j12", 304, 38, 30, 30);
    view.defPosition("k12", 334, 38, 30, 30);
    view.defPosition("l12", 364, 38, 30, 30);
    view.defPosition("m12", 394, 38, 30, 30);
    view.defPosition("a11", 34, 68, 30, 30);
    view.defPosition("b11", 64, 68, 30, 30);
    view.defPosition("c11", 94, 68, 30, 30);
    view.defPosition("d11", 124, 68, 30, 30);
    view.defPosition("e11", 154, 68, 30, 30);
    view.defPosition("f11", 184, 68, 30, 30);
    view.defPosition("g11", 214, 68, 30, 30);
    view.defPosition("h11", 244, 68, 30, 30);
    view.defPosition("i11", 274, 68, 30, 30);
    view.defPosition("j11", 304, 68, 30, 30);
    view.defPosition("k11", 334, 68, 30, 30);
    view.defPosition("l11", 364, 68, 30, 30);
    view.defPosition("m11", 394, 68, 30, 30);
    view.defPosition("a10", 34, 98, 30, 30);
    view.defPosition("b10", 64, 98, 30, 30);
    view.defPosition("c10", 94, 98, 30, 30);
    view.defPosition("d10", 124, 98, 30, 30);
    view.defPosition("e10", 154, 98, 30, 30);
    view.defPosition("f10", 184, 98, 30, 30);
    view.defPosition("g10", 214, 98, 30, 30);
    view.defPosition("h10", 244, 98, 30, 30);
    view.defPosition("i10", 274, 98, 30, 30);
    view.defPosition("j10", 304, 98, 30, 30);
    view.defPosition("k10", 334, 98, 30, 30);
    view.defPosition("l10", 364, 98, 30, 30);
    view.defPosition("m10", 394, 98, 30, 30);
    view.defPosition("a9", 34, 128, 30, 30);
    view.defPosition("b9", 64, 128, 30, 30);
    view.defPosition("c9", 94, 128, 30, 30);
    view.defPosition("d9", 124, 128, 30, 30);
    view.defPosition("e9", 154, 128, 30, 30);
    view.defPosition("f9", 184, 128, 30, 30);
    view.defPosition("g9", 214, 128, 30, 30);
    view.defPosition("h9", 244, 128, 30, 30);
    view.defPosition("i9", 274, 128, 30, 30);
    view.defPosition("j9", 304, 128, 30, 30);
    view.defPosition("k9", 334, 128, 30, 30);
    view.defPosition("l9", 364, 128, 30, 30);
    view.defPosition("m9", 394, 128, 30, 30);
    view.defPosition("a8", 34, 158, 30, 30);
    view.defPosition("b8", 64, 158, 30, 30);
    view.defPosition("c8", 94, 158, 30, 30);
    view.defPosition("d8", 124, 158, 30, 30);
    view.defPosition("e8", 154, 158, 30, 30);
    view.defPosition("f8", 184, 158, 30, 30);
    view.defPosition("g8", 214, 158, 30, 30);
    view.defPosition("h8", 244, 158, 30, 30);
    view.defPosition("i8", 274, 158, 30, 30);
    view.defPosition("j8", 304, 158, 30, 30);
    view.defPosition("k8", 334, 158, 30, 30);
    view.defPosition("l8", 364, 158, 30, 30);
    view.defPosition("m8", 394, 158, 30, 30);
    view.defPosition("a7", 34, 188, 30, 30);
    view.defPosition("b7", 64, 188, 30, 30);
    view.defPosition("c7", 94, 188, 30, 30);
    view.defPosition("d7", 124, 188, 30, 30);
    view.defPosition("e7", 154, 188, 30, 30);
    view.defPosition("f7", 184, 188, 30, 30);
    view.defPosition("g7", 214, 188, 30, 30);
    view.defPosition("h7", 244, 188, 30, 30);
    view.defPosition("i7", 274, 188, 30, 30);
    view.defPosition("j7", 304, 188, 30, 30);
    view.defPosition("k7", 334, 188, 30, 30);
    view.defPosition("l7", 364, 188, 30, 30);
    view.defPosition("m7", 394, 188, 30, 30);
    view.defPosition("a6", 34, 218, 30, 30);
    view.defPosition("b6", 64, 218, 30, 30);
    view.defPosition("c6", 94, 218, 30, 30);
    view.defPosition("d6", 124, 218, 30, 30);
    view.defPosition("e6", 154, 218, 30, 30);
    view.defPosition("f6", 184, 218, 30, 30);
    view.defPosition("g6", 214, 218, 30, 30);
    view.defPosition("h6", 244, 218, 30, 30);
    view.defPosition("i6", 274, 218, 30, 30);
    view.defPosition("j6", 304, 218, 30, 30);
    view.defPosition("k6", 334, 218, 30, 30);
    view.defPosition("l6", 364, 218, 30, 30);
    view.defPosition("m6", 394, 218, 30, 30);
    view.defPosition("a5", 34, 248, 30, 30);
    view.defPosition("b5", 64, 248, 30, 30);
    view.defPosition("c5", 94, 248, 30, 30);
    view.defPosition("d5", 124, 248, 30, 30);
    view.defPosition("e5", 154, 248, 30, 30);
    view.defPosition("f5", 184, 248, 30, 30);
    view.defPosition("g5", 214, 248, 30, 30);
    view.defPosition("h5", 244, 248, 30, 30);
    view.defPosition("i5", 274, 248, 30, 30);
    view.defPosition("j5", 304, 248, 30, 30);
    view.defPosition("k5", 334, 248, 30, 30);
    view.defPosition("l5", 364, 248, 30, 30);
    view.defPosition("m5", 394, 248, 30, 30);
    view.defPosition("a4", 34, 278, 30, 30);
    view.defPosition("b4", 64, 278, 30, 30);
    view.defPosition("c4", 94, 278, 30, 30);
    view.defPosition("d4", 124, 278, 30, 30);
    view.defPosition("e4", 154, 278, 30, 30);
    view.defPosition("f4", 184, 278, 30, 30);
    view.defPosition("g4", 214, 278, 30, 30);
    view.defPosition("h4", 244, 278, 30, 30);
    view.defPosition("i4", 274, 278, 30, 30);
    view.defPosition("j4", 304, 278, 30, 30);
    view.defPosition("k4", 334, 278, 30, 30);
    view.defPosition("l4", 364, 278, 30, 30);
    view.defPosition("m4", 394, 278, 30, 30);
    view.defPosition("a3", 34, 308, 30, 30);
    view.defPosition("b3", 64, 308, 30, 30);
    view.defPosition("c3", 94, 308, 30, 30);
    view.defPosition("d3", 124, 308, 30, 30);
    view.defPosition("e3", 154, 308, 30, 30);
    view.defPosition("f3", 184, 308, 30, 30);
    view.defPosition("g3", 214, 308, 30, 30);
    view.defPosition("h3", 244, 308, 30, 30);
    view.defPosition("i3", 274, 308, 30, 30);
    view.defPosition("j3", 304, 308, 30, 30);
    view.defPosition("k3", 334, 308, 30, 30);
    view.defPosition("l3", 364, 308, 30, 30);
    view.defPosition("m3", 394, 308, 30, 30);
    view.defPosition("a2", 34, 338, 30, 30);
    view.defPosition("b2", 64, 338, 30, 30);
    view.defPosition("c2", 94, 338, 30, 30);
    view.defPosition("d2", 124, 338, 30, 30);
    view.defPosition("e2", 154, 338, 30, 30);
    view.defPosition("f2", 184, 338, 30, 30);
    view.defPosition("g2", 214, 338, 30, 30);
    view.defPosition("h2", 244, 338, 30, 30);
    view.defPosition("i2", 274, 338, 30, 30);
    view.defPosition("j2", 304, 338, 30, 30);
    view.defPosition("k2", 334, 338, 30, 30);
    view.defPosition("l2", 364, 338, 30, 30);
    view.defPosition("m2", 394, 338, 30, 30);
    view.defPosition("a1", 34, 368, 30, 30);
    view.defPosition("b1", 64, 368, 30, 30);
    view.defPosition("c1", 94, 368, 30, 30);
    view.defPosition("d1", 124, 368, 30, 30);
    view.defPosition("e1", 154, 368, 30, 30);
    view.defPosition("f1", 184, 368, 30, 30);
    view.defPosition("g1", 214, 368, 30, 30);
    view.defPosition("h1", 244, 368, 30, 30);
    view.defPosition("i1", 274, 368, 30, 30);
    view.defPosition("j1", 304, 368, 30, 30);
    view.defPosition("k1", 334, 368, 30, 30);
    view.defPosition("l1", 364, 368, 30, 30);
    view.defPosition("m1", 394, 368, 30, 30);
    view.defPosition("btn", 6, 396, 29, 29);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
