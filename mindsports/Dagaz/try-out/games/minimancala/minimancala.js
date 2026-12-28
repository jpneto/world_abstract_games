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
    design.checkVersion("show-blink", "false");
    design.checkVersion("pass-turn", "false");
    design.checkVersion("complete-partial", "true");		//	auto-complete
    design.checkVersion("shared-pieces", "true");
	design.checkVersion("ko", "3draw");							//	3-fold is a draw
//    design.checkVersion("advisor-wait", "5");				//	no advisor when not set (!)
    design.checkVersion("minimancala-extension", "true");
    design.checkVersion("minimancala-invariant", "true");

    design.addDirection("bowl-nxt");
    design.addDirection("next-pit");
    design.addDirection("prev-pit");
    design.addDirection("down");

    design.addPlayer("South", [0, 2, 1, 3]);
    design.addPlayer("North", [0, 1, 2, 3]);
//    design.addTurn(1);
//    design.addTurn(2);


    design.addPosition("a7b", [0, 0, 0, 0]);
    design.addPosition("b7b", [0, 0, 0, 0]);
    design.addPosition("c7b", [0, 0, 0, 0]);
    design.addPosition("d7b", [0, 0, 0, 0]);
    design.addPosition("e7b", [0, 0, 0, 0]);
    design.addPosition("f7b", [0, 0, 0, 0]);
    design.addPosition("g7b", [0, 0, 0, 0]);
    design.addPosition("a6b", [0, 0, 0, 0]);
    design.addPosition("b6b", [41, 28, 4, 0]);
    design.addPosition("c6b", [0, 0, 0, 0]);
    design.addPosition("d6b", [0, 0, 0, 0]);
    design.addPosition("e6b", [0, 0, 0, 0]);
    design.addPosition("f6b", [41, -4, 28, 0]);
    design.addPosition("g6b", [0, 0, 0, 0]);
    design.addPosition("a5b", [0, 0, 0, 0]);
    design.addPosition("b5b", [0, 0, 0, 0]);
    design.addPosition("c5b", [0, 0, 0, 0]);
    design.addPosition("d5b", [0, 0, 0, 0]);
    design.addPosition("e5b", [0, 0, 0, 0]);
    design.addPosition("f5b", [0, 0, 0, 0]);
    design.addPosition("g5b", [0, 0, 0, 0]);
    design.addPosition("a4b", [0, 0, 0, 0]);
    design.addPosition("b4b", [0, 0, 0, 0]);
    design.addPosition("c4b", [0, 0, 0, 0]);
    design.addPosition("d4b", [0, 0, 0, 0]);
    design.addPosition("e4b", [0, 0, 0, 0]);
    design.addPosition("f4b", [0, 0, 0, 0]);
    design.addPosition("g4b", [0, 0, 0, 0]);
    design.addPosition("a3b", [0, 0, 0, 0]);
    design.addPosition("b3b", [0, 0, 0, 0]);
    design.addPosition("c3b", [0, 0, 0, 0]);
    design.addPosition("d3b", [0, 0, 0, 0]);
    design.addPosition("e3b", [0, 0, 0, 0]);
    design.addPosition("f3b", [0, 0, 0, 0]);
    design.addPosition("g3b", [0, 0, 0, 0]);
    design.addPosition("a2b", [0, 0, 0, 0]);
    design.addPosition("b2b", [57, 4, -28, 0]);
    design.addPosition("c2b", [0, 0, 0, 0]);
    design.addPosition("d2b", [0, 0, 0, 0]);
    design.addPosition("e2b", [0, 0, 0, 0]);
    design.addPosition("f2b", [57, -28, -4, 0]);
    design.addPosition("g2b", [0, 0, 0, 0]);
    design.addPosition("a1b", [0, 0, 0, 0]);
    design.addPosition("b1b", [0, 0, 0, 0]);
    design.addPosition("c1b", [0, 0, 0, 0]);
    design.addPosition("d1b", [0, 0, 0, 0]);
    design.addPosition("e1b", [0, 0, 0, 0]);
    design.addPosition("f1b", [0, 0, 0, 0]);
    design.addPosition("g1b", [0, 0, 0, 0]);
    design.addPosition("a7t", [1, 0, 0, -41]);
    design.addPosition("b7t", [1, 0, 0, -42]);
    design.addPosition("c7t", [5, 0, 0, -43]);
    design.addPosition("d7t", [0, 0, 0, 0]);
    design.addPosition("e7t", [1, 0, 0, -41]);
    design.addPosition("f7t", [1, 0, 0, -42]);
    design.addPosition("g7t", [5, 0, 0, -43]);
    design.addPosition("a6t", [1, 0, 0, -48]);
    design.addPosition("b6t", [1, 0, 0, -49]);
    design.addPosition("c6t", [5, 0, 0, -50]);
    design.addPosition("d6t", [0, 0, 0, 0]);
    design.addPosition("e6t", [1, 0, 0, -48]);
    design.addPosition("f6t", [1, 0, 0, -49]);
    design.addPosition("g6t", [5, 0, 0, -50]);
    design.addPosition("a5t", [1, 0, 0, -55]);
    design.addPosition("b5t", [1, 0, 0, -56]);
    design.addPosition("c5t", [0, 0, 0, -57]);
    design.addPosition("d5t", [0, 0, 0, 0]);
    design.addPosition("e5t", [1, 0, 0, -55]);
    design.addPosition("f5t", [1, 0, 0, -56]);
    design.addPosition("g5t", [0, 0, 0, -57]);
    design.addPosition("a4t", [0, 0, 0, 0]);
    design.addPosition("b4t", [0, 0, 0, 0]);
    design.addPosition("c4t", [0, 0, 0, 0]);
    design.addPosition("d4t", [0, 0, 0, 0]);
    design.addPosition("e4t", [0, 0, 0, 0]);
    design.addPosition("f4t", [0, 0, 0, 0]);
    design.addPosition("g4t", [0, 0, 0, 0]);
    design.addPosition("a3t", [0, 0, 0, -41]);
    design.addPosition("b3t", [-1, 0, 0, -42]);
    design.addPosition("c3t", [-1, 0, 0, -43]);
    design.addPosition("d3t", [0, 0, 0, 0]);
    design.addPosition("e3t", [0, 0, 0, -41]);
    design.addPosition("f3t", [-1, 0, 0, -42]);
    design.addPosition("g3t", [-1, 0, 0, -43]);
    design.addPosition("a2t", [-5, 0, 0, -48]);
    design.addPosition("b2t", [-1, 0, 0, -49]);
    design.addPosition("c2t", [-1, 0, 0, -50]);
    design.addPosition("d2t", [0, 0, 0, 0]);
    design.addPosition("e2t", [-5, 0, 0, -48]);
    design.addPosition("f2t", [-1, 0, 0, -49]);
    design.addPosition("g2t", [-1, 0, 0, -50]);
    design.addPosition("a1t", [-5, 0, 0, -55]);
    design.addPosition("b1t", [-1, 0, 0, -56]);
    design.addPosition("c1t", [-1, 0, 0, -57]);
    design.addPosition("d1t", [0, 0, 0, 0]);
    design.addPosition("e1t", [-5, 0, 0, -55]);
    design.addPosition("f1t", [-1, 0, 0, -56]);
    design.addPosition("g1t", [-1, 0, 0, -57]);

    design.addZone("pit-a-zone", 2, [53, 54, 55, 60, 61, 62, 67, 68, 69]);
    design.addZone("pit-a-zone", 1, [77, 78, 79, 84, 85, 86, 91, 92, 93]);
    design.addZone("pit-b-zone", 2, [49, 50, 51, 56, 57, 58, 63, 64, 65]);
    design.addZone("pit-b-zone", 1, [81, 82, 83, 88, 89, 90, 95, 96, 97]);
    design.addZone("bowls", 1, [36, 40]);
    design.addZone("bowls", 2, [8, 12]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	0);	// pit-a-zone
    design.addCommand(0, ZRF.IF,	5);
    design.addCommand(0, ZRF.IN_ZONE,	1);	// pit-b-zone
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-4);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addMove(0, 0, [3, 1, 0, 0], 0);

    design.addPiece("Pit", 1);

    design.addPiece("Indicator", 2);

    design.setup("South", "Stone", 93);
    design.setup("South", "Stone", 92);
    design.setup("South", "Stone", 97);
    design.setup("South", "Stone", 96);
    design.setup("South", "Pit", 36);
    design.setup("South", "Pit", 40);
    design.setup("North", "Stone", 53);
    design.setup("North", "Stone", 54);
    design.setup("North", "Stone", 49);
    design.setup("North", "Stone", 50);
    design.setup("North", "Pit", 8);
    design.setup("North", "Pit", 12);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("SouthStone", "South Stone");
    view.defPiece("NorthStone", "North Stone");
    view.defPiece("SouthPit", "South Pit");
    view.defPiece("NorthPit", "North Pit");
    view.defPiece("SouthIndicator", "South Indicator");
    view.defPiece("NorthIndicator", "North Indicator");
 
    view.defPosition("a7b", 26, 26, 26, 26);
    view.defPosition("b7b", 52, 26, 26, 26);
    view.defPosition("c7b", 78, 26, 26, 26);
    view.defPosition("d7b", 104, 26, 26, 26);
    view.defPosition("e7b", 130, 26, 26, 26);
    view.defPosition("f7b", 156, 26, 26, 26);
    view.defPosition("g7b", 182, 26, 26, 26);
    view.defPosition("a6b", 26, 52, 26, 26);
    view.defPosition("b6b", 52, 52, 26, 26);
    view.defPosition("c6b", 78, 52, 26, 26);
    view.defPosition("d6b", 104, 52, 26, 26);
    view.defPosition("e6b", 130, 52, 26, 26);
    view.defPosition("f6b", 156, 52, 26, 26);
    view.defPosition("g6b", 182, 52, 26, 26);
    view.defPosition("a5b", 26, 78, 26, 26);
    view.defPosition("b5b", 52, 78, 26, 26);
    view.defPosition("c5b", 78, 78, 26, 26);
    view.defPosition("d5b", 104, 78, 26, 26);
    view.defPosition("e5b", 130, 78, 26, 26);
    view.defPosition("f5b", 156, 78, 26, 26);
    view.defPosition("g5b", 182, 78, 26, 26);
    view.defPosition("a4b", 26, 104, 26, 26);
    view.defPosition("b4b", 52, 104, 26, 26);
    view.defPosition("c4b", 78, 104, 26, 26);
    view.defPosition("d4b", 104, 104, 26, 26);
    view.defPosition("e4b", 130, 104, 26, 26);
    view.defPosition("f4b", 156, 104, 26, 26);
    view.defPosition("g4b", 182, 104, 26, 26);
    view.defPosition("a3b", 26, 130, 26, 26);
    view.defPosition("b3b", 52, 130, 26, 26);
    view.defPosition("c3b", 78, 130, 26, 26);
    view.defPosition("d3b", 104, 130, 26, 26);
    view.defPosition("e3b", 130, 130, 26, 26);
    view.defPosition("f3b", 156, 130, 26, 26);
    view.defPosition("g3b", 182, 130, 26, 26);
    view.defPosition("a2b", 26, 156, 26, 26);
    view.defPosition("b2b", 52, 156, 26, 26);
    view.defPosition("c2b", 78, 156, 26, 26);
    view.defPosition("d2b", 104, 156, 26, 26);
    view.defPosition("e2b", 130, 156, 26, 26);
    view.defPosition("f2b", 156, 156, 26, 26);
    view.defPosition("g2b", 182, 156, 26, 26);
    view.defPosition("a1b", 26, 182, 26, 26);
    view.defPosition("b1b", 52, 182, 26, 26);
    view.defPosition("c1b", 78, 182, 26, 26);
    view.defPosition("d1b", 104, 182, 26, 26);
    view.defPosition("e1b", 130, 182, 26, 26);
    view.defPosition("f1b", 156, 182, 26, 26);
    view.defPosition("g1b", 182, 182, 26, 26);
    view.defPosition("a7t", 26, 26, 26, 26);
    view.defPosition("b7t", 52, 26, 26, 26);
    view.defPosition("c7t", 78, 26, 26, 26);
    view.defPosition("d7t", 104, 26, 26, 26);
    view.defPosition("e7t", 130, 26, 26, 26);
    view.defPosition("f7t", 156, 26, 26, 26);
    view.defPosition("g7t", 182, 26, 26, 26);
    view.defPosition("a6t", 26, 52, 26, 26);
    view.defPosition("b6t", 52, 52, 26, 26);
    view.defPosition("c6t", 78, 52, 26, 26);
    view.defPosition("d6t", 104, 52, 26, 26);
    view.defPosition("e6t", 130, 52, 26, 26);
    view.defPosition("f6t", 156, 52, 26, 26);
    view.defPosition("g6t", 182, 52, 26, 26);
    view.defPosition("a5t", 26, 78, 26, 26);
    view.defPosition("b5t", 52, 78, 26, 26);
    view.defPosition("c5t", 78, 78, 26, 26);
    view.defPosition("d5t", 104, 78, 26, 26);
    view.defPosition("e5t", 130, 78, 26, 26);
    view.defPosition("f5t", 156, 78, 26, 26);
    view.defPosition("g5t", 182, 78, 26, 26);
    view.defPosition("a4t", 26, 104, 26, 26);
    view.defPosition("b4t", 52, 104, 26, 26);
    view.defPosition("c4t", 78, 104, 26, 26);
    view.defPosition("d4t", 104, 104, 26, 26);
    view.defPosition("e4t", 130, 104, 26, 26);
    view.defPosition("f4t", 156, 104, 26, 26);
    view.defPosition("g4t", 182, 104, 26, 26);
    view.defPosition("a3t", 26, 130, 26, 26);
    view.defPosition("b3t", 52, 130, 26, 26);
    view.defPosition("c3t", 78, 130, 26, 26);
    view.defPosition("d3t", 104, 130, 26, 26);
    view.defPosition("e3t", 130, 130, 26, 26);
    view.defPosition("f3t", 156, 130, 26, 26);
    view.defPosition("g3t", 182, 130, 26, 26);
    view.defPosition("a2t", 26, 156, 26, 26);
    view.defPosition("b2t", 52, 156, 26, 26);
    view.defPosition("c2t", 78, 156, 26, 26);
    view.defPosition("d2t", 104, 156, 26, 26);
    view.defPosition("e2t", 130, 156, 26, 26);
    view.defPosition("f2t", 156, 156, 26, 26);
    view.defPosition("g2t", 182, 156, 26, 26);
    view.defPosition("a1t", 26, 182, 26, 26);
    view.defPosition("b1t", 52, 182, 26, 26);
    view.defPosition("c1t", 78, 182, 26, 26);
    view.defPosition("d1t", 104, 182, 26, 26);
    view.defPosition("e1t", 130, 182, 26, 26);
    view.defPosition("f1t", 156, 182, 26, 26);
    view.defPosition("g1t", 182, 182, 26, 26);

	var viewExt = Dagaz.View.getViewExt();
//	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "Indicator");
}
