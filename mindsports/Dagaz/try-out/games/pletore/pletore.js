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
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [121]);
    design.addZone("button-zone", 1, [121]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a11", 46, 12, 34, 34);
    view.defPosition("b11", 80, 12, 34, 34);
    view.defPosition("c11", 114, 12, 34, 34);
    view.defPosition("d11", 148, 12, 34, 34);
    view.defPosition("e11", 182, 12, 34, 34);
    view.defPosition("f11", 216, 12, 34, 34);
    view.defPosition("g11", 250, 12, 34, 34);
    view.defPosition("h11", 284, 12, 34, 34);
    view.defPosition("i11", 318, 12, 34, 34);
    view.defPosition("j11", 352, 12, 34, 34);
    view.defPosition("k11", 386, 12, 34, 34);
    view.defPosition("a10", 46, 46, 34, 34);
    view.defPosition("b10", 80, 46, 34, 34);
    view.defPosition("c10", 114, 46, 34, 34);
    view.defPosition("d10", 148, 46, 34, 34);
    view.defPosition("e10", 182, 46, 34, 34);
    view.defPosition("f10", 216, 46, 34, 34);
    view.defPosition("g10", 250, 46, 34, 34);
    view.defPosition("h10", 284, 46, 34, 34);
    view.defPosition("i10", 318, 46, 34, 34);
    view.defPosition("j10", 352, 46, 34, 34);
    view.defPosition("k10", 386, 46, 34, 34);
    view.defPosition("a9", 46, 80, 34, 34);
    view.defPosition("b9", 80, 80, 34, 34);
    view.defPosition("c9", 114, 80, 34, 34);
    view.defPosition("d9", 148, 80, 34, 34);
    view.defPosition("e9", 182, 80, 34, 34);
    view.defPosition("f9", 216, 80, 34, 34);
    view.defPosition("g9", 250, 80, 34, 34);
    view.defPosition("h9", 284, 80, 34, 34);
    view.defPosition("i9", 318, 80, 34, 34);
    view.defPosition("j9", 352, 80, 34, 34);
    view.defPosition("k9", 386, 80, 34, 34);
    view.defPosition("a8", 46, 114, 34, 34);
    view.defPosition("b8", 80, 114, 34, 34);
    view.defPosition("c8", 114, 114, 34, 34);
    view.defPosition("d8", 148, 114, 34, 34);
    view.defPosition("e8", 182, 114, 34, 34);
    view.defPosition("f8", 216, 114, 34, 34);
    view.defPosition("g8", 250, 114, 34, 34);
    view.defPosition("h8", 284, 114, 34, 34);
    view.defPosition("i8", 318, 114, 34, 34);
    view.defPosition("j8", 352, 114, 34, 34);
    view.defPosition("k8", 386, 114, 34, 34);
    view.defPosition("a7", 46, 148, 34, 34);
    view.defPosition("b7", 80, 148, 34, 34);
    view.defPosition("c7", 114, 148, 34, 34);
    view.defPosition("d7", 148, 148, 34, 34);
    view.defPosition("e7", 182, 148, 34, 34);
    view.defPosition("f7", 216, 148, 34, 34);
    view.defPosition("g7", 250, 148, 34, 34);
    view.defPosition("h7", 284, 148, 34, 34);
    view.defPosition("i7", 318, 148, 34, 34);
    view.defPosition("j7", 352, 148, 34, 34);
    view.defPosition("k7", 386, 148, 34, 34);
    view.defPosition("a6", 46, 182, 34, 34);
    view.defPosition("b6", 80, 182, 34, 34);
    view.defPosition("c6", 114, 182, 34, 34);
    view.defPosition("d6", 148, 182, 34, 34);
    view.defPosition("e6", 182, 182, 34, 34);
    view.defPosition("f6", 216, 182, 34, 34);
    view.defPosition("g6", 250, 182, 34, 34);
    view.defPosition("h6", 284, 182, 34, 34);
    view.defPosition("i6", 318, 182, 34, 34);
    view.defPosition("j6", 352, 182, 34, 34);
    view.defPosition("k6", 386, 182, 34, 34);
    view.defPosition("a5", 46, 216, 34, 34);
    view.defPosition("b5", 80, 216, 34, 34);
    view.defPosition("c5", 114, 216, 34, 34);
    view.defPosition("d5", 148, 216, 34, 34);
    view.defPosition("e5", 182, 216, 34, 34);
    view.defPosition("f5", 216, 216, 34, 34);
    view.defPosition("g5", 250, 216, 34, 34);
    view.defPosition("h5", 284, 216, 34, 34);
    view.defPosition("i5", 318, 216, 34, 34);
    view.defPosition("j5", 352, 216, 34, 34);
    view.defPosition("k5", 386, 216, 34, 34);
    view.defPosition("a4", 46, 250, 34, 34);
    view.defPosition("b4", 80, 250, 34, 34);
    view.defPosition("c4", 114, 250, 34, 34);
    view.defPosition("d4", 148, 250, 34, 34);
    view.defPosition("e4", 182, 250, 34, 34);
    view.defPosition("f4", 216, 250, 34, 34);
    view.defPosition("g4", 250, 250, 34, 34);
    view.defPosition("h4", 284, 250, 34, 34);
    view.defPosition("i4", 318, 250, 34, 34);
    view.defPosition("j4", 352, 250, 34, 34);
    view.defPosition("k4", 386, 250, 34, 34);
    view.defPosition("a3", 46, 284, 34, 34);
    view.defPosition("b3", 80, 284, 34, 34);
    view.defPosition("c3", 114, 284, 34, 34);
    view.defPosition("d3", 148, 284, 34, 34);
    view.defPosition("e3", 182, 284, 34, 34);
    view.defPosition("f3", 216, 284, 34, 34);
    view.defPosition("g3", 250, 284, 34, 34);
    view.defPosition("h3", 284, 284, 34, 34);
    view.defPosition("i3", 318, 284, 34, 34);
    view.defPosition("j3", 352, 284, 34, 34);
    view.defPosition("k3", 386, 284, 34, 34);
    view.defPosition("a2", 46, 318, 34, 34);
    view.defPosition("b2", 80, 318, 34, 34);
    view.defPosition("c2", 114, 318, 34, 34);
    view.defPosition("d2", 148, 318, 34, 34);
    view.defPosition("e2", 182, 318, 34, 34);
    view.defPosition("f2", 216, 318, 34, 34);
    view.defPosition("g2", 250, 318, 34, 34);
    view.defPosition("h2", 284, 318, 34, 34);
    view.defPosition("i2", 318, 318, 34, 34);
    view.defPosition("j2", 352, 318, 34, 34);
    view.defPosition("k2", 386, 318, 34, 34);
    view.defPosition("a1", 46, 352, 34, 34);
    view.defPosition("b1", 80, 352, 34, 34);
    view.defPosition("c1", 114, 352, 34, 34);
    view.defPosition("d1", 148, 352, 34, 34);
    view.defPosition("e1", 182, 352, 34, 34);
    view.defPosition("f1", 216, 352, 34, 34);
    view.defPosition("g1", 250, 352, 34, 34);
    view.defPosition("h1", 284, 352, 34, 34);
    view.defPosition("i1", 318, 352, 34, 34);
    view.defPosition("j1", 352, 352, 34, 34);
    view.defPosition("k1", 386, 352, 34, 34);
    view.defPosition("btn", 6, 392, 33, 33);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
