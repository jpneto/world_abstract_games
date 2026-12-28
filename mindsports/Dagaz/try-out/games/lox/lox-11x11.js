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
    design.checkVersion("show-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "from");
    design.checkVersion("show-drops", "true");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("shared-pieces", "true");
    design.checkVersion("lox-invariant", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Red", [2, 4, 0, 5, 1, 3]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);			//	0		White drop
    design.addTurn(2, [0,2]);		//	1		Black drop or swap
    design.repeatMark();
    design.addTurn(1, [0,1]);		//	2		White drop or flip
    design.addTurn(2, [0,1]);		//	3		Black drop or flip


    design.addPosition("k11", [12, 0, 0, 1, 11, 0]);
    design.addPosition("j11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("i11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("h11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("g11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("f11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("e11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("d11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("c11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("b11", [12, 0, 0, 1, 11, -1]);
    design.addPosition("a11", [0, 0, 0, 0, 11, -1]);
    design.addPosition("k10", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b10", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a10", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k9", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b9", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a9", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k8", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b8", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a8", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k7", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b7", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a7", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k6", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b6", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a6", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k5", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b5", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a5", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k4", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b4", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a4", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k3", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b3", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a3", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k2", [12, -11, 0, 1, 11, 0]);
    design.addPosition("j2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("i2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("h2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("g2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("f2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("e2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("d2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("c2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("b2", [12, -11, -12, 1, 11, -1]);
    design.addPosition("a2", [0, -11, -12, 0, 11, -1]);
    design.addPosition("k1", [0, -11, 0, 1, 0, 0]);
    design.addPosition("j1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("i1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("h1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("g1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("f1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("e1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("d1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("c1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("b1", [0, -11, -12, 1, 0, -1]);
    design.addPosition("a1", [0, -11, -12, 0, 0, -1]);

    design.addZone("start-zone", 2, [120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110]);
    design.addZone("start-zone", 1, [120, 109, 98, 87, 76, 65, 54, 43, 32, 21, 10]);
    design.addZone("stop-zone", 2, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    design.addZone("stop-zone", 1, [110, 99, 88, 77, 66, 55, 44, 33, 22, 11, 0]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [], 2);

//    design.reserve("Red", "Stone", 100);
//    design.reserve("White", "Stone", 100);

}

Dagaz.View.loadImg( "RedControlled", "images/11x11/rcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/11x11/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("RedStone", "Red Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("RedControlled", "Red Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("k11", 206, 105, 18, 20);
    view.defPosition("j11", 224, 115, 18, 20);
    view.defPosition("i11", 242, 125, 18, 20);
    view.defPosition("h11", 260, 135, 18, 20);
    view.defPosition("g11", 278, 145, 18, 20);
    view.defPosition("f11", 296, 155, 18, 20);
    view.defPosition("e11", 314, 165, 18, 20);
    view.defPosition("d11", 332, 175, 18, 20);
    view.defPosition("c11", 350, 185, 18, 20);
    view.defPosition("b11", 368, 195, 18, 20);
    view.defPosition("a11", 386, 205, 18, 20);
    view.defPosition("k10", 188, 115, 18, 20);
    view.defPosition("j10", 206, 125, 18, 20);
    view.defPosition("i10", 224, 135, 18, 20);
    view.defPosition("h10", 242, 145, 18, 20);
    view.defPosition("g10", 260, 155, 18, 20);
    view.defPosition("f10", 278, 165, 18, 20);
    view.defPosition("e10", 296, 175, 18, 20);
    view.defPosition("d10", 314, 185, 18, 20);
    view.defPosition("c10", 332, 195, 18, 20);
    view.defPosition("b10", 350, 205, 18, 20);
    view.defPosition("a10", 368, 215, 18, 20);
    view.defPosition("k9", 170, 125, 18, 20);
    view.defPosition("j9", 188, 135, 18, 20);
    view.defPosition("i9", 206, 145, 18, 20);
    view.defPosition("h9", 224, 155, 18, 20);
    view.defPosition("g9", 242, 165, 18, 20);
    view.defPosition("f9", 260, 175, 18, 20);
    view.defPosition("e9", 278, 185, 18, 20);
    view.defPosition("d9", 296, 195, 18, 20);
    view.defPosition("c9", 314, 205, 18, 20);
    view.defPosition("b9", 332, 215, 18, 20);
    view.defPosition("a9", 350, 225, 18, 20);
    view.defPosition("k8", 152, 135, 18, 20);
    view.defPosition("j8", 170, 145, 18, 20);
    view.defPosition("i8", 188, 155, 18, 20);
    view.defPosition("h8", 206, 165, 18, 20);
    view.defPosition("g8", 224, 175, 18, 20);
    view.defPosition("f8", 242, 185, 18, 20);
    view.defPosition("e8", 260, 195, 18, 20);
    view.defPosition("d8", 278, 205, 18, 20);
    view.defPosition("c8", 296, 215, 18, 20);
    view.defPosition("b8", 314, 225, 18, 20);
    view.defPosition("a8", 332, 235, 18, 20);
    view.defPosition("k7", 134, 145, 18, 20);
    view.defPosition("j7", 152, 155, 18, 20);
    view.defPosition("i7", 170, 165, 18, 20);
    view.defPosition("h7", 188, 175, 18, 20);
    view.defPosition("g7", 206, 185, 18, 20);
    view.defPosition("f7", 224, 195, 18, 20);
    view.defPosition("e7", 242, 205, 18, 20);
    view.defPosition("d7", 260, 215, 18, 20);
    view.defPosition("c7", 278, 225, 18, 20);
    view.defPosition("b7", 296, 235, 18, 20);
    view.defPosition("a7", 314, 245, 18, 20);
    view.defPosition("k6", 116, 155, 18, 20);
    view.defPosition("j6", 134, 165, 18, 20);
    view.defPosition("i6", 152, 175, 18, 20);
    view.defPosition("h6", 170, 185, 18, 20);
    view.defPosition("g6", 188, 195, 18, 20);
    view.defPosition("f6", 206, 205, 18, 20);
    view.defPosition("e6", 224, 215, 18, 20);
    view.defPosition("d6", 242, 225, 18, 20);
    view.defPosition("c6", 260, 235, 18, 20);
    view.defPosition("b6", 278, 245, 18, 20);
    view.defPosition("a6", 296, 255, 18, 20);
    view.defPosition("k5", 98, 165, 18, 20);
    view.defPosition("j5", 116, 175, 18, 20);
    view.defPosition("i5", 134, 185, 18, 20);
    view.defPosition("h5", 152, 195, 18, 20);
    view.defPosition("g5", 170, 205, 18, 20);
    view.defPosition("f5", 188, 215, 18, 20);
    view.defPosition("e5", 206, 225, 18, 20);
    view.defPosition("d5", 224, 235, 18, 20);
    view.defPosition("c5", 242, 245, 18, 20);
    view.defPosition("b5", 260, 255, 18, 20);
    view.defPosition("a5", 278, 265, 18, 20);
    view.defPosition("k4", 80, 175, 18, 20);
    view.defPosition("j4", 98, 185, 18, 20);
    view.defPosition("i4", 116, 195, 18, 20);
    view.defPosition("h4", 134, 205, 18, 20);
    view.defPosition("g4", 152, 215, 18, 20);
    view.defPosition("f4", 170, 225, 18, 20);
    view.defPosition("e4", 188, 235, 18, 20);
    view.defPosition("d4", 206, 245, 18, 20);
    view.defPosition("c4", 224, 255, 18, 20);
    view.defPosition("b4", 242, 265, 18, 20);
    view.defPosition("a4", 260, 275, 18, 20);
    view.defPosition("k3", 62, 185, 18, 20);
    view.defPosition("j3", 80, 195, 18, 20);
    view.defPosition("i3", 98, 205, 18, 20);
    view.defPosition("h3", 116, 215, 18, 20);
    view.defPosition("g3", 134, 225, 18, 20);
    view.defPosition("f3", 152, 235, 18, 20);
    view.defPosition("e3", 170, 245, 18, 20);
    view.defPosition("d3", 188, 255, 18, 20);
    view.defPosition("c3", 206, 265, 18, 20);
    view.defPosition("b3", 224, 275, 18, 20);
    view.defPosition("a3", 242, 285, 18, 20);
    view.defPosition("k2", 44, 195, 18, 20);
    view.defPosition("j2", 62, 205, 18, 20);
    view.defPosition("i2", 80, 215, 18, 20);
    view.defPosition("h2", 98, 225, 18, 20);
    view.defPosition("g2", 116, 235, 18, 20);
    view.defPosition("f2", 134, 245, 18, 20);
    view.defPosition("e2", 152, 255, 18, 20);
    view.defPosition("d2", 170, 265, 18, 20);
    view.defPosition("c2", 188, 275, 18, 20);
    view.defPosition("b2", 206, 285, 18, 20);
    view.defPosition("a2", 224, 295, 18, 20);
    view.defPosition("k1", 26, 205, 18, 20);
    view.defPosition("j1", 44, 215, 18, 20);
    view.defPosition("i1", 62, 225, 18, 20);
    view.defPosition("h1", 80, 235, 18, 20);
    view.defPosition("g1", 98, 245, 18, 20);
    view.defPosition("f1", 116, 255, 18, 20);
    view.defPosition("e1", 134, 265, 18, 20);
    view.defPosition("d1", 152, 275, 18, 20);
    view.defPosition("c1", 170, 285, 18, 20);
    view.defPosition("b1", 188, 295, 18, 20);
    view.defPosition("a1", 206, 305, 18, 20);
}
