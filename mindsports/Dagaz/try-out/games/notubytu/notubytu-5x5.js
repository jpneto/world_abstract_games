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
    design.checkVersion("pass-turn", "forced");		//	to kick in when all legal moves are passes anyway
    design.checkVersion("notubytu-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Black", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5, 6, 7]);
    design.addTurn(1, [0]);		//	0	Black 'swap'
    design.addTurn(2, [0]);		//	1	White swap
    design.addTurn(1, [3]);		//	2	Black capt
    design.addTurn(2, [3]);		//	3	White capt
    design.repeatMark();
    design.addTurn(1, [1,2]);	//	4	Black place,pass
    design.addTurn(2, [1,2]);	//	5	White place,pass


    design.addPosition("a5", [0, 1, 5, 0, 0, 6, 0, 0]);
    design.addPosition("b5", [-1, 1, 5, 0, 0, 6, 4, 0]);
    design.addPosition("c5", [-1, 1, 5, 0, 0, 6, 4, 0]);
    design.addPosition("d5", [-1, 1, 5, 0, 0, 6, 4, 0]);
    design.addPosition("e5", [-1, 0, 5, 0, 0, 0, 4, 0]);
    design.addPosition("a4", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b4", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c4", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d4", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e4", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a3", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b3", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c3", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d3", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e3", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a2", [0, 1, 5, -4, -5, 6, 0, 0]);
    design.addPosition("b2", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("c2", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("d2", [-1, 1, 5, -4, -5, 6, 4, -6]);
    design.addPosition("e2", [-1, 0, 5, 0, -5, 0, 4, -6]);
    design.addPosition("a1", [0, 1, 0, -4, -5, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -4, -5, 0, 0, -6]);
    design.addPosition("c1", [-1, 1, 0, -4, -5, 0, 0, -6]);
    design.addPosition("d1", [-1, 1, 0, -4, -5, 0, 0, -6]);
    design.addPosition("e1", [-1, 0, 0, 0, -5, 0, 0, -6]);


    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addDrop(0, 2, [], 2);
    design.addDrop(0, 3, [], 3);

//    design.reserve("Black", "Stone", 200);
//    design.reserve("White", "Stone", 200);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/5x5/lastmovedmarker.png");
Dagaz.View.loadImg( "CaptureMarker", "images/5x5/capturemarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
    view.defPiece("CaptureMarker", "Ko");		//	use ko facility to mark possible captures
 
    view.defPosition("a5", 88, 74, 54, 54);
    view.defPosition("b5", 142, 74, 54, 54);
    view.defPosition("c5", 196, 74, 54, 54);
    view.defPosition("d5", 250, 74, 54, 54);
    view.defPosition("e5", 304, 74, 54, 54);
    view.defPosition("a4", 88, 128, 54, 54);
    view.defPosition("b4", 142, 128, 54, 54);
    view.defPosition("c4", 196, 128, 54, 54);
    view.defPosition("d4", 250, 128, 54, 54);
    view.defPosition("e4", 304, 128, 54, 54);
    view.defPosition("a3", 88, 182, 54, 54);
    view.defPosition("b3", 142, 182, 54, 54);
    view.defPosition("c3", 196, 182, 54, 54);
    view.defPosition("d3", 250, 182, 54, 54);
    view.defPosition("e3", 304, 182, 54, 54);
    view.defPosition("a2", 88, 236, 54, 54);
    view.defPosition("b2", 142, 236, 54, 54);
    view.defPosition("c2", 196, 236, 54, 54);
    view.defPosition("d2", 250, 236, 54, 54);
    view.defPosition("e2", 304, 236, 54, 54);
    view.defPosition("a1", 88, 290, 54, 54);
    view.defPosition("b1", 142, 290, 54, 54);
    view.defPosition("c1", 196, 290, 54, 54);
    view.defPosition("d1", 250, 290, 54, 54);
    view.defPosition("e1", 304, 290, 54, 54);
}
