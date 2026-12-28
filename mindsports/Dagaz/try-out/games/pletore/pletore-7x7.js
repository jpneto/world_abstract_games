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


    design.addPosition("a7", [0, 1, 7, 0]);
    design.addPosition("b7", [-1, 1, 7, 0]);
    design.addPosition("c7", [-1, 1, 7, 0]);
    design.addPosition("d7", [-1, 1, 7, 0]);
    design.addPosition("e7", [-1, 1, 7, 0]);
    design.addPosition("f7", [-1, 1, 7, 0]);
    design.addPosition("g7", [-1, 0, 7, 0]);
    design.addPosition("a6", [0, 1, 7, -7]);
    design.addPosition("b6", [-1, 1, 7, -7]);
    design.addPosition("c6", [-1, 1, 7, -7]);
    design.addPosition("d6", [-1, 1, 7, -7]);
    design.addPosition("e6", [-1, 1, 7, -7]);
    design.addPosition("f6", [-1, 1, 7, -7]);
    design.addPosition("g6", [-1, 0, 7, -7]);
    design.addPosition("a5", [0, 1, 7, -7]);
    design.addPosition("b5", [-1, 1, 7, -7]);
    design.addPosition("c5", [-1, 1, 7, -7]);
    design.addPosition("d5", [-1, 1, 7, -7]);
    design.addPosition("e5", [-1, 1, 7, -7]);
    design.addPosition("f5", [-1, 1, 7, -7]);
    design.addPosition("g5", [-1, 0, 7, -7]);
    design.addPosition("a4", [0, 1, 7, -7]);
    design.addPosition("b4", [-1, 1, 7, -7]);
    design.addPosition("c4", [-1, 1, 7, -7]);
    design.addPosition("d4", [-1, 1, 7, -7]);
    design.addPosition("e4", [-1, 1, 7, -7]);
    design.addPosition("f4", [-1, 1, 7, -7]);
    design.addPosition("g4", [-1, 0, 7, -7]);
    design.addPosition("a3", [0, 1, 7, -7]);
    design.addPosition("b3", [-1, 1, 7, -7]);
    design.addPosition("c3", [-1, 1, 7, -7]);
    design.addPosition("d3", [-1, 1, 7, -7]);
    design.addPosition("e3", [-1, 1, 7, -7]);
    design.addPosition("f3", [-1, 1, 7, -7]);
    design.addPosition("g3", [-1, 0, 7, -7]);
    design.addPosition("a2", [0, 1, 7, -7]);
    design.addPosition("b2", [-1, 1, 7, -7]);
    design.addPosition("c2", [-1, 1, 7, -7]);
    design.addPosition("d2", [-1, 1, 7, -7]);
    design.addPosition("e2", [-1, 1, 7, -7]);
    design.addPosition("f2", [-1, 1, 7, -7]);
    design.addPosition("g2", [-1, 0, 7, -7]);
    design.addPosition("a1", [0, 1, 0, -7]);
    design.addPosition("b1", [-1, 1, 0, -7]);
    design.addPosition("c1", [-1, 1, 0, -7]);
    design.addPosition("d1", [-1, 1, 0, -7]);
    design.addPosition("e1", [-1, 1, 0, -7]);
    design.addPosition("f1", [-1, 1, 0, -7]);
    design.addPosition("g1", [-1, 0, 0, -7]);
    design.addPosition("btn", [0, 1, 2, 3]);

    design.addZone("button-zone", 2, [49]);
    design.addZone("button-zone", 1, [49]);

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

Dagaz.View.loadImg( "LastMovedMarker", "images/7x7/lastmovedmarker.png");
Dagaz.View.loadImg( "BlackControlled", "images/7x7/bcontrolled.png");
Dagaz.View.loadImg( "WhiteControlled", "images/7x7/wcontrolled.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("BlackButton", "Black Button");
    view.defPiece("WhiteButton", "White Button");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("BlackControlled", "Black Controlled");
    view.defPiece("WhiteControlled", "White Controlled");
 
    view.defPosition("a7", 48, 6, 54, 54);
    view.defPosition("b7", 102, 6, 54, 54);
    view.defPosition("c7", 156, 6, 54, 54);
    view.defPosition("d7", 210, 6, 54, 54);
    view.defPosition("e7", 264, 6, 54, 54);
    view.defPosition("f7", 318, 6, 54, 54);
    view.defPosition("g7", 372, 6, 54, 54);
    view.defPosition("a6", 48, 60, 54, 54);
    view.defPosition("b6", 102, 60, 54, 54);
    view.defPosition("c6", 156, 60, 54, 54);
    view.defPosition("d6", 210, 60, 54, 54);
    view.defPosition("e6", 264, 60, 54, 54);
    view.defPosition("f6", 318, 60, 54, 54);
    view.defPosition("g6", 372, 60, 54, 54);
    view.defPosition("a5", 48, 114, 54, 54);
    view.defPosition("b5", 102, 114, 54, 54);
    view.defPosition("c5", 156, 114, 54, 54);
    view.defPosition("d5", 210, 114, 54, 54);
    view.defPosition("e5", 264, 114, 54, 54);
    view.defPosition("f5", 318, 114, 54, 54);
    view.defPosition("g5", 372, 114, 54, 54);
    view.defPosition("a4", 48, 168, 54, 54);
    view.defPosition("b4", 102, 168, 54, 54);
    view.defPosition("c4", 156, 168, 54, 54);
    view.defPosition("d4", 210, 168, 54, 54);
    view.defPosition("e4", 264, 168, 54, 54);
    view.defPosition("f4", 318, 168, 54, 54);
    view.defPosition("g4", 372, 168, 54, 54);
    view.defPosition("a3", 48, 222, 54, 54);
    view.defPosition("b3", 102, 222, 54, 54);
    view.defPosition("c3", 156, 222, 54, 54);
    view.defPosition("d3", 210, 222, 54, 54);
    view.defPosition("e3", 264, 222, 54, 54);
    view.defPosition("f3", 318, 222, 54, 54);
    view.defPosition("g3", 372, 222, 54, 54);
    view.defPosition("a2", 48, 276, 54, 54);
    view.defPosition("b2", 102, 276, 54, 54);
    view.defPosition("c2", 156, 276, 54, 54);
    view.defPosition("d2", 210, 276, 54, 54);
    view.defPosition("e2", 264, 276, 54, 54);
    view.defPosition("f2", 318, 276, 54, 54);
    view.defPosition("g2", 372, 276, 54, 54);
    view.defPosition("a1", 48, 330, 54, 54);
    view.defPosition("b1", 102, 330, 54, 54);
    view.defPosition("c1", 156, 330, 54, 54);
    view.defPosition("d1", 210, 330, 54, 54);
    view.defPosition("e1", 264, 330, 54, 54);
    view.defPosition("f1", 318, 330, 54, 54);
    view.defPosition("g1", 372, 330, 54, 54);
    view.defPosition("btn", 6, 384, 41, 41);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defAltBoard( "ButtonBoard");
}
