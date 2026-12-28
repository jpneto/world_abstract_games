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


    design.addPosition("a8", [0, 1, 8, 0]);
    design.addPosition("b8", [-1, 1, 8, 0]);
    design.addPosition("c8", [-1, 1, 8, 0]);
    design.addPosition("d8", [-1, 1, 8, 0]);
    design.addPosition("e8", [-1, 1, 8, 0]);
    design.addPosition("f8", [-1, 1, 8, 0]);
    design.addPosition("g8", [-1, 1, 8, 0]);
    design.addPosition("h8", [-1, 0, 8, 0]);
    design.addPosition("a7", [0, 1, 8, -8]);
    design.addPosition("b7", [-1, 1, 8, -8]);
    design.addPosition("c7", [-1, 1, 8, -8]);
    design.addPosition("d7", [-1, 1, 8, -8]);
    design.addPosition("e7", [-1, 1, 8, -8]);
    design.addPosition("f7", [-1, 1, 8, -8]);
    design.addPosition("g7", [-1, 1, 8, -8]);
    design.addPosition("h7", [-1, 0, 8, -8]);
    design.addPosition("a6", [0, 1, 8, -8]);
    design.addPosition("b6", [-1, 1, 8, -8]);
    design.addPosition("c6", [-1, 1, 8, -8]);
    design.addPosition("d6", [-1, 1, 8, -8]);
    design.addPosition("e6", [-1, 1, 8, -8]);
    design.addPosition("f6", [-1, 1, 8, -8]);
    design.addPosition("g6", [-1, 1, 8, -8]);
    design.addPosition("h6", [-1, 0, 8, -8]);
    design.addPosition("a5", [0, 1, 8, -8]);
    design.addPosition("b5", [-1, 1, 8, -8]);
    design.addPosition("c5", [-1, 1, 8, -8]);
    design.addPosition("d5", [-1, 1, 8, -8]);
    design.addPosition("e5", [-1, 1, 8, -8]);
    design.addPosition("f5", [-1, 1, 8, -8]);
    design.addPosition("g5", [-1, 1, 8, -8]);
    design.addPosition("h5", [-1, 0, 8, -8]);
    design.addPosition("a4", [0, 1, 8, -8]);
    design.addPosition("b4", [-1, 1, 8, -8]);
    design.addPosition("c4", [-1, 1, 8, -8]);
    design.addPosition("d4", [-1, 1, 8, -8]);
    design.addPosition("e4", [-1, 1, 8, -8]);
    design.addPosition("f4", [-1, 1, 8, -8]);
    design.addPosition("g4", [-1, 1, 8, -8]);
    design.addPosition("h4", [-1, 0, 8, -8]);
    design.addPosition("a3", [0, 1, 8, -8]);
    design.addPosition("b3", [-1, 1, 8, -8]);
    design.addPosition("c3", [-1, 1, 8, -8]);
    design.addPosition("d3", [-1, 1, 8, -8]);
    design.addPosition("e3", [-1, 1, 8, -8]);
    design.addPosition("f3", [-1, 1, 8, -8]);
    design.addPosition("g3", [-1, 1, 8, -8]);
    design.addPosition("h3", [-1, 0, 8, -8]);
    design.addPosition("a2", [0, 1, 8, -8]);
    design.addPosition("b2", [-1, 1, 8, -8]);
    design.addPosition("c2", [-1, 1, 8, -8]);
    design.addPosition("d2", [-1, 1, 8, -8]);
    design.addPosition("e2", [-1, 1, 8, -8]);
    design.addPosition("f2", [-1, 1, 8, -8]);
    design.addPosition("g2", [-1, 1, 8, -8]);
    design.addPosition("h2", [-1, 0, 8, -8]);
    design.addPosition("a1", [0, 1, 0, -8]);
    design.addPosition("b1", [-1, 1, 0, -8]);
    design.addPosition("c1", [-1, 1, 0, -8]);
    design.addPosition("d1", [-1, 1, 0, -8]);
    design.addPosition("e1", [-1, 1, 0, -8]);
    design.addPosition("f1", [-1, 1, 0, -8]);
    design.addPosition("g1", [-1, 1, 0, -8]);
    design.addPosition("h1", [-1, 0, 0, -8]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [64]);
    design.addZone("button-zone", 1, [64]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/8x8/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/8x8/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/8x8/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a8", 52, 12, 46, 46);
    view.defPosition("b8", 98, 12, 46, 46);
    view.defPosition("c8", 144, 12, 46, 46);
    view.defPosition("d8", 190, 12, 46, 46);
    view.defPosition("e8", 236, 12, 46, 46);
    view.defPosition("f8", 282, 12, 46, 46);
    view.defPosition("g8", 328, 12, 46, 46);
    view.defPosition("h8", 374, 12, 46, 46);
    view.defPosition("a7", 52, 58, 46, 46);
    view.defPosition("b7", 98, 58, 46, 46);
    view.defPosition("c7", 144, 58, 46, 46);
    view.defPosition("d7", 190, 58, 46, 46);
    view.defPosition("e7", 236, 58, 46, 46);
    view.defPosition("f7", 282, 58, 46, 46);
    view.defPosition("g7", 328, 58, 46, 46);
    view.defPosition("h7", 374, 58, 46, 46);
    view.defPosition("a6", 52, 104, 46, 46);
    view.defPosition("b6", 98, 104, 46, 46);
    view.defPosition("c6", 144, 104, 46, 46);
    view.defPosition("d6", 190, 104, 46, 46);
    view.defPosition("e6", 236, 104, 46, 46);
    view.defPosition("f6", 282, 104, 46, 46);
    view.defPosition("g6", 328, 104, 46, 46);
    view.defPosition("h6", 374, 104, 46, 46);
    view.defPosition("a5", 52, 150, 46, 46);
    view.defPosition("b5", 98, 150, 46, 46);
    view.defPosition("c5", 144, 150, 46, 46);
    view.defPosition("d5", 190, 150, 46, 46);
    view.defPosition("e5", 236, 150, 46, 46);
    view.defPosition("f5", 282, 150, 46, 46);
    view.defPosition("g5", 328, 150, 46, 46);
    view.defPosition("h5", 374, 150, 46, 46);
    view.defPosition("a4", 52, 196, 46, 46);
    view.defPosition("b4", 98, 196, 46, 46);
    view.defPosition("c4", 144, 196, 46, 46);
    view.defPosition("d4", 190, 196, 46, 46);
    view.defPosition("e4", 236, 196, 46, 46);
    view.defPosition("f4", 282, 196, 46, 46);
    view.defPosition("g4", 328, 196, 46, 46);
    view.defPosition("h4", 374, 196, 46, 46);
    view.defPosition("a3", 52, 242, 46, 46);
    view.defPosition("b3", 98, 242, 46, 46);
    view.defPosition("c3", 144, 242, 46, 46);
    view.defPosition("d3", 190, 242, 46, 46);
    view.defPosition("e3", 236, 242, 46, 46);
    view.defPosition("f3", 282, 242, 46, 46);
    view.defPosition("g3", 328, 242, 46, 46);
    view.defPosition("h3", 374, 242, 46, 46);
    view.defPosition("a2", 52, 288, 46, 46);
    view.defPosition("b2", 98, 288, 46, 46);
    view.defPosition("c2", 144, 288, 46, 46);
    view.defPosition("d2", 190, 288, 46, 46);
    view.defPosition("e2", 236, 288, 46, 46);
    view.defPosition("f2", 282, 288, 46, 46);
    view.defPosition("g2", 328, 288, 46, 46);
    view.defPosition("h2", 374, 288, 46, 46);
    view.defPosition("a1", 52, 334, 46, 46);
    view.defPosition("b1", 98, 334, 46, 46);
    view.defPosition("c1", 144, 334, 46, 46);
    view.defPosition("d1", 190, 334, 46, 46);
    view.defPosition("e1", 236, 334, 46, 46);
    view.defPosition("f1", 282, 334, 46, 46);
    view.defPosition("g1", 328, 334, 46, 46);
    view.defPosition("h1", 374, 334, 46, 46);
    view.defPosition("btn", 6, 384, 41, 41);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
