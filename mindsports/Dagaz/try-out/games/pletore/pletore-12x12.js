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


    design.addPosition("a12", [0, 1, 12, 0]);
    design.addPosition("b12", [-1, 1, 12, 0]);
    design.addPosition("c12", [-1, 1, 12, 0]);
    design.addPosition("d12", [-1, 1, 12, 0]);
    design.addPosition("e12", [-1, 1, 12, 0]);
    design.addPosition("f12", [-1, 1, 12, 0]);
    design.addPosition("g12", [-1, 1, 12, 0]);
    design.addPosition("h12", [-1, 1, 12, 0]);
    design.addPosition("i12", [-1, 1, 12, 0]);
    design.addPosition("j12", [-1, 1, 12, 0]);
    design.addPosition("k12", [-1, 1, 12, 0]);
    design.addPosition("l12", [-1, 0, 12, 0]);
    design.addPosition("a11", [0, 1, 12, -12]);
    design.addPosition("b11", [-1, 1, 12, -12]);
    design.addPosition("c11", [-1, 1, 12, -12]);
    design.addPosition("d11", [-1, 1, 12, -12]);
    design.addPosition("e11", [-1, 1, 12, -12]);
    design.addPosition("f11", [-1, 1, 12, -12]);
    design.addPosition("g11", [-1, 1, 12, -12]);
    design.addPosition("h11", [-1, 1, 12, -12]);
    design.addPosition("i11", [-1, 1, 12, -12]);
    design.addPosition("j11", [-1, 1, 12, -12]);
    design.addPosition("k11", [-1, 1, 12, -12]);
    design.addPosition("l11", [-1, 0, 12, -12]);
    design.addPosition("a10", [0, 1, 12, -12]);
    design.addPosition("b10", [-1, 1, 12, -12]);
    design.addPosition("c10", [-1, 1, 12, -12]);
    design.addPosition("d10", [-1, 1, 12, -12]);
    design.addPosition("e10", [-1, 1, 12, -12]);
    design.addPosition("f10", [-1, 1, 12, -12]);
    design.addPosition("g10", [-1, 1, 12, -12]);
    design.addPosition("h10", [-1, 1, 12, -12]);
    design.addPosition("i10", [-1, 1, 12, -12]);
    design.addPosition("j10", [-1, 1, 12, -12]);
    design.addPosition("k10", [-1, 1, 12, -12]);
    design.addPosition("l10", [-1, 0, 12, -12]);
    design.addPosition("a9", [0, 1, 12, -12]);
    design.addPosition("b9", [-1, 1, 12, -12]);
    design.addPosition("c9", [-1, 1, 12, -12]);
    design.addPosition("d9", [-1, 1, 12, -12]);
    design.addPosition("e9", [-1, 1, 12, -12]);
    design.addPosition("f9", [-1, 1, 12, -12]);
    design.addPosition("g9", [-1, 1, 12, -12]);
    design.addPosition("h9", [-1, 1, 12, -12]);
    design.addPosition("i9", [-1, 1, 12, -12]);
    design.addPosition("j9", [-1, 1, 12, -12]);
    design.addPosition("k9", [-1, 1, 12, -12]);
    design.addPosition("l9", [-1, 0, 12, -12]);
    design.addPosition("a8", [0, 1, 12, -12]);
    design.addPosition("b8", [-1, 1, 12, -12]);
    design.addPosition("c8", [-1, 1, 12, -12]);
    design.addPosition("d8", [-1, 1, 12, -12]);
    design.addPosition("e8", [-1, 1, 12, -12]);
    design.addPosition("f8", [-1, 1, 12, -12]);
    design.addPosition("g8", [-1, 1, 12, -12]);
    design.addPosition("h8", [-1, 1, 12, -12]);
    design.addPosition("i8", [-1, 1, 12, -12]);
    design.addPosition("j8", [-1, 1, 12, -12]);
    design.addPosition("k8", [-1, 1, 12, -12]);
    design.addPosition("l8", [-1, 0, 12, -12]);
    design.addPosition("a7", [0, 1, 12, -12]);
    design.addPosition("b7", [-1, 1, 12, -12]);
    design.addPosition("c7", [-1, 1, 12, -12]);
    design.addPosition("d7", [-1, 1, 12, -12]);
    design.addPosition("e7", [-1, 1, 12, -12]);
    design.addPosition("f7", [-1, 1, 12, -12]);
    design.addPosition("g7", [-1, 1, 12, -12]);
    design.addPosition("h7", [-1, 1, 12, -12]);
    design.addPosition("i7", [-1, 1, 12, -12]);
    design.addPosition("j7", [-1, 1, 12, -12]);
    design.addPosition("k7", [-1, 1, 12, -12]);
    design.addPosition("l7", [-1, 0, 12, -12]);
    design.addPosition("a6", [0, 1, 12, -12]);
    design.addPosition("b6", [-1, 1, 12, -12]);
    design.addPosition("c6", [-1, 1, 12, -12]);
    design.addPosition("d6", [-1, 1, 12, -12]);
    design.addPosition("e6", [-1, 1, 12, -12]);
    design.addPosition("f6", [-1, 1, 12, -12]);
    design.addPosition("g6", [-1, 1, 12, -12]);
    design.addPosition("h6", [-1, 1, 12, -12]);
    design.addPosition("i6", [-1, 1, 12, -12]);
    design.addPosition("j6", [-1, 1, 12, -12]);
    design.addPosition("k6", [-1, 1, 12, -12]);
    design.addPosition("l6", [-1, 0, 12, -12]);
    design.addPosition("a5", [0, 1, 12, -12]);
    design.addPosition("b5", [-1, 1, 12, -12]);
    design.addPosition("c5", [-1, 1, 12, -12]);
    design.addPosition("d5", [-1, 1, 12, -12]);
    design.addPosition("e5", [-1, 1, 12, -12]);
    design.addPosition("f5", [-1, 1, 12, -12]);
    design.addPosition("g5", [-1, 1, 12, -12]);
    design.addPosition("h5", [-1, 1, 12, -12]);
    design.addPosition("i5", [-1, 1, 12, -12]);
    design.addPosition("j5", [-1, 1, 12, -12]);
    design.addPosition("k5", [-1, 1, 12, -12]);
    design.addPosition("l5", [-1, 0, 12, -12]);
    design.addPosition("a4", [0, 1, 12, -12]);
    design.addPosition("b4", [-1, 1, 12, -12]);
    design.addPosition("c4", [-1, 1, 12, -12]);
    design.addPosition("d4", [-1, 1, 12, -12]);
    design.addPosition("e4", [-1, 1, 12, -12]);
    design.addPosition("f4", [-1, 1, 12, -12]);
    design.addPosition("g4", [-1, 1, 12, -12]);
    design.addPosition("h4", [-1, 1, 12, -12]);
    design.addPosition("i4", [-1, 1, 12, -12]);
    design.addPosition("j4", [-1, 1, 12, -12]);
    design.addPosition("k4", [-1, 1, 12, -12]);
    design.addPosition("l4", [-1, 0, 12, -12]);
    design.addPosition("a3", [0, 1, 12, -12]);
    design.addPosition("b3", [-1, 1, 12, -12]);
    design.addPosition("c3", [-1, 1, 12, -12]);
    design.addPosition("d3", [-1, 1, 12, -12]);
    design.addPosition("e3", [-1, 1, 12, -12]);
    design.addPosition("f3", [-1, 1, 12, -12]);
    design.addPosition("g3", [-1, 1, 12, -12]);
    design.addPosition("h3", [-1, 1, 12, -12]);
    design.addPosition("i3", [-1, 1, 12, -12]);
    design.addPosition("j3", [-1, 1, 12, -12]);
    design.addPosition("k3", [-1, 1, 12, -12]);
    design.addPosition("l3", [-1, 0, 12, -12]);
    design.addPosition("a2", [0, 1, 12, -12]);
    design.addPosition("b2", [-1, 1, 12, -12]);
    design.addPosition("c2", [-1, 1, 12, -12]);
    design.addPosition("d2", [-1, 1, 12, -12]);
    design.addPosition("e2", [-1, 1, 12, -12]);
    design.addPosition("f2", [-1, 1, 12, -12]);
    design.addPosition("g2", [-1, 1, 12, -12]);
    design.addPosition("h2", [-1, 1, 12, -12]);
    design.addPosition("i2", [-1, 1, 12, -12]);
    design.addPosition("j2", [-1, 1, 12, -12]);
    design.addPosition("k2", [-1, 1, 12, -12]);
    design.addPosition("l2", [-1, 0, 12, -12]);
    design.addPosition("a1", [0, 1, 0, -12]);
    design.addPosition("b1", [-1, 1, 0, -12]);
    design.addPosition("c1", [-1, 1, 0, -12]);
    design.addPosition("d1", [-1, 1, 0, -12]);
    design.addPosition("e1", [-1, 1, 0, -12]);
    design.addPosition("f1", [-1, 1, 0, -12]);
    design.addPosition("g1", [-1, 1, 0, -12]);
    design.addPosition("h1", [-1, 1, 0, -12]);
    design.addPosition("i1", [-1, 1, 0, -12]);
    design.addPosition("j1", [-1, 1, 0, -12]);
    design.addPosition("k1", [-1, 1, 0, -12]);
    design.addPosition("l1", [-1, 0, 0, -12]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [144]);
    design.addZone("button-zone", 1, [144]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/12x12/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/12x12/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/12x12/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a12", 40, 8, 32, 32);
    view.defPosition("b12", 72, 8, 32, 32);
    view.defPosition("c12", 104, 8, 32, 32);
    view.defPosition("d12", 136, 8, 32, 32);
    view.defPosition("e12", 168, 8, 32, 32);
    view.defPosition("f12", 200, 8, 32, 32);
    view.defPosition("g12", 232, 8, 32, 32);
    view.defPosition("h12", 264, 8, 32, 32);
    view.defPosition("i12", 296, 8, 32, 32);
    view.defPosition("j12", 328, 8, 32, 32);
    view.defPosition("k12", 360, 8, 32, 32);
    view.defPosition("l12", 392, 8, 32, 32);
    view.defPosition("a11", 40, 40, 32, 32);
    view.defPosition("b11", 72, 40, 32, 32);
    view.defPosition("c11", 104, 40, 32, 32);
    view.defPosition("d11", 136, 40, 32, 32);
    view.defPosition("e11", 168, 40, 32, 32);
    view.defPosition("f11", 200, 40, 32, 32);
    view.defPosition("g11", 232, 40, 32, 32);
    view.defPosition("h11", 264, 40, 32, 32);
    view.defPosition("i11", 296, 40, 32, 32);
    view.defPosition("j11", 328, 40, 32, 32);
    view.defPosition("k11", 360, 40, 32, 32);
    view.defPosition("l11", 392, 40, 32, 32);
    view.defPosition("a10", 40, 72, 32, 32);
    view.defPosition("b10", 72, 72, 32, 32);
    view.defPosition("c10", 104, 72, 32, 32);
    view.defPosition("d10", 136, 72, 32, 32);
    view.defPosition("e10", 168, 72, 32, 32);
    view.defPosition("f10", 200, 72, 32, 32);
    view.defPosition("g10", 232, 72, 32, 32);
    view.defPosition("h10", 264, 72, 32, 32);
    view.defPosition("i10", 296, 72, 32, 32);
    view.defPosition("j10", 328, 72, 32, 32);
    view.defPosition("k10", 360, 72, 32, 32);
    view.defPosition("l10", 392, 72, 32, 32);
    view.defPosition("a9", 40, 104, 32, 32);
    view.defPosition("b9", 72, 104, 32, 32);
    view.defPosition("c9", 104, 104, 32, 32);
    view.defPosition("d9", 136, 104, 32, 32);
    view.defPosition("e9", 168, 104, 32, 32);
    view.defPosition("f9", 200, 104, 32, 32);
    view.defPosition("g9", 232, 104, 32, 32);
    view.defPosition("h9", 264, 104, 32, 32);
    view.defPosition("i9", 296, 104, 32, 32);
    view.defPosition("j9", 328, 104, 32, 32);
    view.defPosition("k9", 360, 104, 32, 32);
    view.defPosition("l9", 392, 104, 32, 32);
    view.defPosition("a8", 40, 136, 32, 32);
    view.defPosition("b8", 72, 136, 32, 32);
    view.defPosition("c8", 104, 136, 32, 32);
    view.defPosition("d8", 136, 136, 32, 32);
    view.defPosition("e8", 168, 136, 32, 32);
    view.defPosition("f8", 200, 136, 32, 32);
    view.defPosition("g8", 232, 136, 32, 32);
    view.defPosition("h8", 264, 136, 32, 32);
    view.defPosition("i8", 296, 136, 32, 32);
    view.defPosition("j8", 328, 136, 32, 32);
    view.defPosition("k8", 360, 136, 32, 32);
    view.defPosition("l8", 392, 136, 32, 32);
    view.defPosition("a7", 40, 168, 32, 32);
    view.defPosition("b7", 72, 168, 32, 32);
    view.defPosition("c7", 104, 168, 32, 32);
    view.defPosition("d7", 136, 168, 32, 32);
    view.defPosition("e7", 168, 168, 32, 32);
    view.defPosition("f7", 200, 168, 32, 32);
    view.defPosition("g7", 232, 168, 32, 32);
    view.defPosition("h7", 264, 168, 32, 32);
    view.defPosition("i7", 296, 168, 32, 32);
    view.defPosition("j7", 328, 168, 32, 32);
    view.defPosition("k7", 360, 168, 32, 32);
    view.defPosition("l7", 392, 168, 32, 32);
    view.defPosition("a6", 40, 200, 32, 32);
    view.defPosition("b6", 72, 200, 32, 32);
    view.defPosition("c6", 104, 200, 32, 32);
    view.defPosition("d6", 136, 200, 32, 32);
    view.defPosition("e6", 168, 200, 32, 32);
    view.defPosition("f6", 200, 200, 32, 32);
    view.defPosition("g6", 232, 200, 32, 32);
    view.defPosition("h6", 264, 200, 32, 32);
    view.defPosition("i6", 296, 200, 32, 32);
    view.defPosition("j6", 328, 200, 32, 32);
    view.defPosition("k6", 360, 200, 32, 32);
    view.defPosition("l6", 392, 200, 32, 32);
    view.defPosition("a5", 40, 232, 32, 32);
    view.defPosition("b5", 72, 232, 32, 32);
    view.defPosition("c5", 104, 232, 32, 32);
    view.defPosition("d5", 136, 232, 32, 32);
    view.defPosition("e5", 168, 232, 32, 32);
    view.defPosition("f5", 200, 232, 32, 32);
    view.defPosition("g5", 232, 232, 32, 32);
    view.defPosition("h5", 264, 232, 32, 32);
    view.defPosition("i5", 296, 232, 32, 32);
    view.defPosition("j5", 328, 232, 32, 32);
    view.defPosition("k5", 360, 232, 32, 32);
    view.defPosition("l5", 392, 232, 32, 32);
    view.defPosition("a4", 40, 264, 32, 32);
    view.defPosition("b4", 72, 264, 32, 32);
    view.defPosition("c4", 104, 264, 32, 32);
    view.defPosition("d4", 136, 264, 32, 32);
    view.defPosition("e4", 168, 264, 32, 32);
    view.defPosition("f4", 200, 264, 32, 32);
    view.defPosition("g4", 232, 264, 32, 32);
    view.defPosition("h4", 264, 264, 32, 32);
    view.defPosition("i4", 296, 264, 32, 32);
    view.defPosition("j4", 328, 264, 32, 32);
    view.defPosition("k4", 360, 264, 32, 32);
    view.defPosition("l4", 392, 264, 32, 32);
    view.defPosition("a3", 40, 296, 32, 32);
    view.defPosition("b3", 72, 296, 32, 32);
    view.defPosition("c3", 104, 296, 32, 32);
    view.defPosition("d3", 136, 296, 32, 32);
    view.defPosition("e3", 168, 296, 32, 32);
    view.defPosition("f3", 200, 296, 32, 32);
    view.defPosition("g3", 232, 296, 32, 32);
    view.defPosition("h3", 264, 296, 32, 32);
    view.defPosition("i3", 296, 296, 32, 32);
    view.defPosition("j3", 328, 296, 32, 32);
    view.defPosition("k3", 360, 296, 32, 32);
    view.defPosition("l3", 392, 296, 32, 32);
    view.defPosition("a2", 40, 328, 32, 32);
    view.defPosition("b2", 72, 328, 32, 32);
    view.defPosition("c2", 104, 328, 32, 32);
    view.defPosition("d2", 136, 328, 32, 32);
    view.defPosition("e2", 168, 328, 32, 32);
    view.defPosition("f2", 200, 328, 32, 32);
    view.defPosition("g2", 232, 328, 32, 32);
    view.defPosition("h2", 264, 328, 32, 32);
    view.defPosition("i2", 296, 328, 32, 32);
    view.defPosition("j2", 328, 328, 32, 32);
    view.defPosition("k2", 360, 328, 32, 32);
    view.defPosition("l2", 392, 328, 32, 32);
    view.defPosition("a1", 40, 360, 32, 32);
    view.defPosition("b1", 72, 360, 32, 32);
    view.defPosition("c1", 104, 360, 32, 32);
    view.defPosition("d1", 136, 360, 32, 32);
    view.defPosition("e1", 168, 360, 32, 32);
    view.defPosition("f1", 200, 360, 32, 32);
    view.defPosition("g1", 232, 360, 32, 32);
    view.defPosition("h1", 264, 360, 32, 32);
    view.defPosition("i1", 296, 360, 32, 32);
    view.defPosition("j1", 328, 360, 32, 32);
    view.defPosition("k1", 360, 360, 32, 32);
    view.defPosition("l1", 392, 360, 32, 32);
    view.defPosition("btn", 8, 392, 31, 31);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
