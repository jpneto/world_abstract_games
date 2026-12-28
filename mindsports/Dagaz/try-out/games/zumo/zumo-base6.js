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
    design.checkVersion("drag-n-drop", "false");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("shared-pieces", "true");
	design.checkVersion("ko", "3");							//	3-fold is disallowed
    design.checkVersion("zumo-extension", "true");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Black", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);		//	0	place
    design.addTurn(2, [1]);		//	1	swap
    design.repeatMark();
    design.addTurn(1, [0]);		//	2	place Black
    design.addTurn(1, [2]);		//	3	push opponent
    design.addTurn(2, [0]);		//	4	place White
    design.addTurn(2, [2]);		//	5	push opponent


    design.addPosition("l12", [14, 0, 0, 1, 0, 13]);
    design.addPosition("k12", [14, 0, 0, 1, -1, 13]);
    design.addPosition("j12", [14, 0, 0, 1, -1, 13]);
    design.addPosition("i12", [14, 0, 0, 1, -1, 13]);
    design.addPosition("h12", [14, 0, 0, 1, -1, 13]);
    design.addPosition("g12", [14, 0, 0, 1, -1, 13]);
    design.addPosition("f12", [14, 0, 0, 0, -1, 13]);
    design.addPosition("e12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z12", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l11", [14, -13, 0, 1, 0, 13]);
    design.addPosition("k11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f11", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e11", [14, 0, -14, 0, -1, 13]);
    design.addPosition("d11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z11", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l10", [14, -13, 0, 1, 0, 13]);
    design.addPosition("k10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e10", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d10", [14, 0, -14, 0, -1, 13]);
    design.addPosition("c10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("b10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z10", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l9", [14, -13, 0, 1, 0, 13]);
    design.addPosition("k9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d9", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c9", [14, 0, -14, 0, -1, 13]);
    design.addPosition("b9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z9", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l8", [14, -13, 0, 1, 0, 13]);
    design.addPosition("k8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c8", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b8", [14, 0, -14, 0, -1, 13]);
    design.addPosition("a8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("z8", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l7", [14, -13, 0, 1, 0, 13]);
    design.addPosition("k7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b7", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a7", [14, 0, -14, 0, -1, 13]);
    design.addPosition("z7", [0, 0, 0, 0, 0, 0]);
    design.addPosition("l6", [14, -13, 0, 1, 0, 0]);
    design.addPosition("k6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("j6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a6", [14, -13, -14, 1, -1, 13]);
    design.addPosition("z6", [0, 0, -14, 0, -1, 13]);
    design.addPosition("l5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k5", [14, -13, -14, 1, 0, 0]);
    design.addPosition("j5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("i5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a5", [14, -13, -14, 1, -1, 13]);
    design.addPosition("z5", [0, -13, -14, 0, -1, 13]);
    design.addPosition("l4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j4", [14, -13, -14, 1, 0, 0]);
    design.addPosition("i4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("h4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a4", [14, -13, -14, 1, -1, 13]);
    design.addPosition("z4", [0, -13, -14, 0, -1, 13]);
    design.addPosition("l3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j3", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i3", [14, -13, -14, 1, 0, 0]);
    design.addPosition("h3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("g3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a3", [14, -13, -14, 1, -1, 13]);
    design.addPosition("z3", [0, -13, -14, 0, -1, 13]);
    design.addPosition("l2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h2", [14, -13, -14, 1, 0, 0]);
    design.addPosition("g2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("f2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a2", [14, -13, -14, 1, -1, 13]);
    design.addPosition("z2", [0, -13, -14, 0, -1, 13]);
    design.addPosition("l1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g1", [14, -13, -14, 1, 0, 0]);
    design.addPosition("f1", [14, -13, -14, 1, -1, 13]);
    design.addPosition("e1", [14, -13, -14, 1, -1, 13]);
    design.addPosition("d1", [14, -13, -14, 1, -1, 13]);
    design.addPosition("c1", [14, -13, -14, 1, -1, 13]);
    design.addPosition("b1", [14, -13, -14, 1, -1, 13]);
    design.addPosition("a1", [14, -13, -14, 1, -1, 13]);
    design.addPosition("z1", [0, -13, -14, 0, -1, 13]);
    design.addPosition("l0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("k0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("j0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("i0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("h0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("g0", [0, 0, 0, 0, 0, 0]);
    design.addPosition("f0", [0, -13, -14, 1, 0, 0]);
    design.addPosition("e0", [0, -13, -14, 1, -1, 0]);
    design.addPosition("d0", [0, -13, -14, 1, -1, 0]);
    design.addPosition("c0", [0, -13, -14, 1, -1, 0]);
    design.addPosition("b0", [0, -13, -14, 1, -1, 0]);
    design.addPosition("a0", [0, -13, -14, 1, -1, 0]);
    design.addPosition("z0", [0, -13, -14, 0, -1, 0]);

    design.addZone("play-zone", 2, [14, 27, 15, 40, 28, 16, 53, 41, 29, 17, 66, 54, 42, 30, 18, 79, 67, 55, 43, 31, 19, 80, 68, 56, 44, 32, 93, 81, 69, 57, 45, 33, 94, 82, 70, 58, 46, 107, 95, 83, 71, 59, 47, 108, 96, 84, 72, 60, 121, 109, 97, 85, 73, 61, 122, 110, 98, 86, 74, 135, 123, 111, 99, 87, 75, 136, 124, 112, 100, 88, 149, 137, 125, 113, 101, 89, 150, 138, 126, 114, 102, 151, 139, 127, 115, 152, 140, 128, 153, 141, 154]);
    design.addZone("play-zone", 1, [14, 27, 15, 40, 28, 16, 53, 41, 29, 17, 66, 54, 42, 30, 18, 79, 67, 55, 43, 31, 19, 80, 68, 56, 44, 32, 93, 81, 69, 57, 45, 33, 94, 82, 70, 58, 46, 107, 95, 83, 71, 59, 47, 108, 96, 84, 72, 60, 121, 109, 97, 85, 73, 61, 122, 110, 98, 86, 74, 135, 123, 111, 99, 87, 75, 136, 124, 112, 100, 88, 149, 137, 125, 113, 101, 89, 150, 138, 126, 114, 102, 151, 139, 127, 115, 152, 140, 128, 153, 141, 154]);
    design.addZone("outer-zone", 2, [0, 13, 1, 26, 2, 39, 3, 52, 4, 65, 5, 78, 6, 92, 20, 106, 34, 120, 48, 134, 62, 148, 76, 162, 90, 163, 103, 164, 116, 165, 129, 166, 142, 167, 155, 168]);
    design.addZone("outer-zone", 1, [0, 13, 1, 26, 2, 39, 3, 52, 4, 65, 5, 78, 6, 92, 20, 106, 34, 120, 48, 134, 62, 148, 76, 162, 90, 163, 103, 164, 116, 165, 129, 166, 142, 167, 155, 168]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.PARAM,	1);	// true
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	7);
    design.addCommand(2, ZRF.FORK,	3);
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.PARAM,	2);	// $3
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.JUMP,	-8);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [1, 1, 1], 2);
    design.addMove(0, 2, [5, 1, 5], 2);
    design.addMove(0, 2, [4, 1, 4], 2);
    design.addMove(0, 2, [3, 1, 3], 2);
    design.addMove(0, 2, [2, 1, 2], 2);
    design.addMove(0, 2, [0, 1, 0], 2);
    design.addMove(0, 3, [], 2);

//    design.reserve("Black", "Stone", 200);
//    design.reserve("White", "Stone", 200);

}

Dagaz.View.loadImg( "KoMarker", "images/base6/ko.png");
Dagaz.View.loadImg( "PusherMarker", "images/base6/lastmovedmarker.png");
//Dagaz.View.loadImg( "PushableMarker", "images/base6/pushablemarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("KoMarker", "Ko");
    view.defPiece("PusherMarker", "PusherMarker");
//    view.defPiece("PushableMarker", "PushableMarker");
 
    view.defPosition("l12", 200, -5, 30, 34);
    view.defPosition("k12", 230, 12, 30, 34);
    view.defPosition("j12", 260, 29, 30, 34);
    view.defPosition("i12", 290, 46, 30, 34);
    view.defPosition("h12", 320, 63, 30, 34);
    view.defPosition("g12", 350, 80, 30, 34);
    view.defPosition("f12", 380, 97, 30, 34);
    view.defPosition("e12", 410, 114, 30, 34);
    view.defPosition("d12", 440, 131, 30, 34);
    view.defPosition("c12", 470, 148, 30, 34);
    view.defPosition("b12", 500, 165, 30, 34);
    view.defPosition("a12", 530, 182, 30, 34);
    view.defPosition("z12", 560, 199, 30, 34);
    view.defPosition("l11", 170, 12, 30, 34);
    view.defPosition("k11", 200, 29, 30, 34);
    view.defPosition("j11", 230, 46, 30, 34);
    view.defPosition("i11", 260, 63, 30, 34);
    view.defPosition("h11", 290, 80, 30, 34);
    view.defPosition("g11", 320, 97, 30, 34);
    view.defPosition("f11", 350, 114, 30, 34);
    view.defPosition("e11", 380, 131, 30, 34);
    view.defPosition("d11", 410, 148, 30, 34);
    view.defPosition("c11", 440, 165, 30, 34);
    view.defPosition("b11", 470, 182, 30, 34);
    view.defPosition("a11", 500, 199, 30, 34);
    view.defPosition("z11", 530, 216, 30, 34);
    view.defPosition("l10", 140, 29, 30, 34);
    view.defPosition("k10", 170, 46, 30, 34);
    view.defPosition("j10", 200, 63, 30, 34);
    view.defPosition("i10", 230, 80, 30, 34);
    view.defPosition("h10", 260, 97, 30, 34);
    view.defPosition("g10", 290, 114, 30, 34);
    view.defPosition("f10", 320, 131, 30, 34);
    view.defPosition("e10", 350, 148, 30, 34);
    view.defPosition("d10", 380, 165, 30, 34);
    view.defPosition("c10", 410, 182, 30, 34);
    view.defPosition("b10", 440, 199, 30, 34);
    view.defPosition("a10", 470, 216, 30, 34);
    view.defPosition("z10", 500, 233, 30, 34);
    view.defPosition("l9", 110, 46, 30, 34);
    view.defPosition("k9", 140, 63, 30, 34);
    view.defPosition("j9", 170, 80, 30, 34);
    view.defPosition("i9", 200, 97, 30, 34);
    view.defPosition("h9", 230, 114, 30, 34);
    view.defPosition("g9", 260, 131, 30, 34);
    view.defPosition("f9", 290, 148, 30, 34);
    view.defPosition("e9", 320, 165, 30, 34);
    view.defPosition("d9", 350, 182, 30, 34);
    view.defPosition("c9", 380, 199, 30, 34);
    view.defPosition("b9", 410, 216, 30, 34);
    view.defPosition("a9", 440, 233, 30, 34);
    view.defPosition("z9", 470, 250, 30, 34);
    view.defPosition("l8", 80, 63, 30, 34);
    view.defPosition("k8", 110, 80, 30, 34);
    view.defPosition("j8", 140, 97, 30, 34);
    view.defPosition("i8", 170, 114, 30, 34);
    view.defPosition("h8", 200, 131, 30, 34);
    view.defPosition("g8", 230, 148, 30, 34);
    view.defPosition("f8", 260, 165, 30, 34);
    view.defPosition("e8", 290, 182, 30, 34);
    view.defPosition("d8", 320, 199, 30, 34);
    view.defPosition("c8", 350, 216, 30, 34);
    view.defPosition("b8", 380, 233, 30, 34);
    view.defPosition("a8", 410, 250, 30, 34);
    view.defPosition("z8", 440, 267, 30, 34);
    view.defPosition("l7", 50, 80, 30, 34);
    view.defPosition("k7", 80, 97, 30, 34);
    view.defPosition("j7", 110, 114, 30, 34);
    view.defPosition("i7", 140, 131, 30, 34);
    view.defPosition("h7", 170, 148, 30, 34);
    view.defPosition("g7", 200, 165, 30, 34);
    view.defPosition("f7", 230, 182, 30, 34);
    view.defPosition("e7", 260, 199, 30, 34);
    view.defPosition("d7", 290, 216, 30, 34);
    view.defPosition("c7", 320, 233, 30, 34);
    view.defPosition("b7", 350, 250, 30, 34);
    view.defPosition("a7", 380, 267, 30, 34);
    view.defPosition("z7", 410, 284, 30, 34);
    view.defPosition("l6", 20, 97, 30, 34);
    view.defPosition("k6", 50, 114, 30, 34);
    view.defPosition("j6", 80, 131, 30, 34);
    view.defPosition("i6", 110, 148, 30, 34);
    view.defPosition("h6", 140, 165, 30, 34);
    view.defPosition("g6", 170, 182, 30, 34);
    view.defPosition("f6", 200, 199, 30, 34);
    view.defPosition("e6", 230, 216, 30, 34);
    view.defPosition("d6", 260, 233, 30, 34);
    view.defPosition("c6", 290, 250, 30, 34);
    view.defPosition("b6", 320, 267, 30, 34);
    view.defPosition("a6", 350, 284, 30, 34);
    view.defPosition("z6", 380, 301, 30, 34);
    view.defPosition("l5", -10, 114, 30, 34);
    view.defPosition("k5", 20, 131, 30, 34);
    view.defPosition("j5", 50, 148, 30, 34);
    view.defPosition("i5", 80, 165, 30, 34);
    view.defPosition("h5", 110, 182, 30, 34);
    view.defPosition("g5", 140, 199, 30, 34);
    view.defPosition("f5", 170, 216, 30, 34);
    view.defPosition("e5", 200, 233, 30, 34);
    view.defPosition("d5", 230, 250, 30, 34);
    view.defPosition("c5", 260, 267, 30, 34);
    view.defPosition("b5", 290, 284, 30, 34);
    view.defPosition("a5", 320, 301, 30, 34);
    view.defPosition("z5", 350, 318, 30, 34);
    view.defPosition("l4", -40, 131, 30, 34);
    view.defPosition("k4", -10, 148, 30, 34);
    view.defPosition("j4", 20, 165, 30, 34);
    view.defPosition("i4", 50, 182, 30, 34);
    view.defPosition("h4", 80, 199, 30, 34);
    view.defPosition("g4", 110, 216, 30, 34);
    view.defPosition("f4", 140, 233, 30, 34);
    view.defPosition("e4", 170, 250, 30, 34);
    view.defPosition("d4", 200, 267, 30, 34);
    view.defPosition("c4", 230, 284, 30, 34);
    view.defPosition("b4", 260, 301, 30, 34);
    view.defPosition("a4", 290, 318, 30, 34);
    view.defPosition("z4", 320, 335, 30, 34);
    view.defPosition("l3", -70, 148, 30, 34);
    view.defPosition("k3", -40, 165, 30, 34);
    view.defPosition("j3", -10, 182, 30, 34);
    view.defPosition("i3", 20, 199, 30, 34);
    view.defPosition("h3", 50, 216, 30, 34);
    view.defPosition("g3", 80, 233, 30, 34);
    view.defPosition("f3", 110, 250, 30, 34);
    view.defPosition("e3", 140, 267, 30, 34);
    view.defPosition("d3", 170, 284, 30, 34);
    view.defPosition("c3", 200, 301, 30, 34);
    view.defPosition("b3", 230, 318, 30, 34);
    view.defPosition("a3", 260, 335, 30, 34);
    view.defPosition("z3", 290, 352, 30, 34);
    view.defPosition("l2", -100, 165, 30, 34);
    view.defPosition("k2", -70, 182, 30, 34);
    view.defPosition("j2", -40, 199, 30, 34);
    view.defPosition("i2", -10, 216, 30, 34);
    view.defPosition("h2", 20, 233, 30, 34);
    view.defPosition("g2", 50, 250, 30, 34);
    view.defPosition("f2", 80, 267, 30, 34);
    view.defPosition("e2", 110, 284, 30, 34);
    view.defPosition("d2", 140, 301, 30, 34);
    view.defPosition("c2", 170, 318, 30, 34);
    view.defPosition("b2", 200, 335, 30, 34);
    view.defPosition("a2", 230, 352, 30, 34);
    view.defPosition("z2", 260, 369, 30, 34);
    view.defPosition("l1", -130, 182, 30, 34);
    view.defPosition("k1", -100, 199, 30, 34);
    view.defPosition("j1", -70, 216, 30, 34);
    view.defPosition("i1", -40, 233, 30, 34);
    view.defPosition("h1", -10, 250, 30, 34);
    view.defPosition("g1", 20, 267, 30, 34);
    view.defPosition("f1", 50, 284, 30, 34);
    view.defPosition("e1", 80, 301, 30, 34);
    view.defPosition("d1", 110, 318, 30, 34);
    view.defPosition("c1", 140, 335, 30, 34);
    view.defPosition("b1", 170, 352, 30, 34);
    view.defPosition("a1", 200, 369, 30, 34);
    view.defPosition("z1", 230, 386, 30, 34);
    view.defPosition("l0", -160, 199, 30, 34);
    view.defPosition("k0", -130, 216, 30, 34);
    view.defPosition("j0", -100, 233, 30, 34);
    view.defPosition("i0", -70, 250, 30, 34);
    view.defPosition("h0", -40, 267, 30, 34);
    view.defPosition("g0", -10, 284, 30, 34);
    view.defPosition("f0", 20, 301, 30, 34);
    view.defPosition("e0", 50, 318, 30, 34);
    view.defPosition("d0", 80, 335, 30, 34);
    view.defPosition("c0", 110, 352, 30, 34);
    view.defPosition("b0", 140, 369, 30, 34);
    view.defPosition("a0", 170, 386, 30, 34);
    view.defPosition("z0", 200, 403, 30, 34);
}
