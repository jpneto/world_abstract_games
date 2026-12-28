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
    design.checkVersion("show-captures", "false");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("smart-moves", "true");
    design.checkVersion("discard-cascades", "true");
    design.checkVersion("show-blink", "false");
    design.checkVersion("complete-partial", "true");		//	auto-complete
    design.checkVersion("backslide-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("side");

    design.addPlayer("You", [1, 0, 3, 2, 4]);
//    design.addTurn(1);


    design.addPosition("a4", [0, 1, 4, 0, 19]);
    design.addPosition("b4", [-1, 1, 4, 0, 17]);
    design.addPosition("c4", [-1, 1, 4, 0, 15]);
    design.addPosition("d4", [-1, 0, 4, 0, 13]);
    design.addPosition("a3", [0, 1, 4, -4, 19]);
    design.addPosition("b3", [-1, 1, 4, -4, 17]);
    design.addPosition("c3", [-1, 1, 4, -4, 15]);
    design.addPosition("d3", [-1, 0, 4, -4, 13]);
    design.addPosition("a2", [0, 1, 4, -4, 19]);
    design.addPosition("b2", [-1, 1, 4, -4, 17]);
    design.addPosition("c2", [-1, 1, 4, -4, 15]);
    design.addPosition("d2", [-1, 0, 4, -4, 13]);
    design.addPosition("a1", [0, 1, 0, -4, 19]);
    design.addPosition("b1", [-1, 1, 0, -4, 17]);
    design.addPosition("c1", [-1, 1, 0, -4, 15]);
    design.addPosition("d1", [-1, 0, 0, -4, 13]);
    design.addPosition("f4", [0, 1, 4, 0, -13]);
    design.addPosition("g4", [-1, 1, 4, 0, -15]);
    design.addPosition("h4", [-1, 1, 4, 0, -17]);
    design.addPosition("i4", [-1, 0, 4, 0, -19]);
    design.addPosition("f3", [0, 1, 4, -4, -13]);
    design.addPosition("g3", [-1, 1, 4, -4, -15]);
    design.addPosition("h3", [-1, 1, 4, -4, -17]);
    design.addPosition("i3", [-1, 0, 4, -4, -19]);
    design.addPosition("f2", [0, 1, 4, -4, -13]);
    design.addPosition("g2", [-1, 1, 4, -4, -15]);
    design.addPosition("h2", [-1, 1, 4, -4, -17]);
    design.addPosition("i2", [-1, 0, 4, -4, -19]);
    design.addPosition("f1", [0, 1, 0, -4, -13]);
    design.addPosition("g1", [-1, 1, 0, -4, -15]);
    design.addPosition("h1", [-1, 1, 0, -4, -17]);
    design.addPosition("i1", [-1, 0, 0, -4, -19]);

    design.addZone("front-zone", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
    design.addZone("back-zone", 1, [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// front-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.LITERAL,	0);	// B0
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.LITERAL,	0);	// B0
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-5);
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	1);	// back-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.LITERAL,	16);	// P0
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.LITERAL,	16);	// P0
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-5);
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("B0", 0);
    design.addDrop(0, 0, [3, 3], 0);		//	n-type
    design.addDrop(0, 0, [2, 2], 1);		//	s-type
    design.addDrop(0, 0, [1, 1], 2);		//	e-type
    design.addDrop(0, 0, [0, 0], 3);		//	w-type

    design.addPiece("B1", 1);

    design.addPiece("B2", 2);

    design.addPiece("B3", 3);

    design.addPiece("B4", 4);

    design.addPiece("B5", 5);

    design.addPiece("B6", 6);

    design.addPiece("B7", 7);

    design.addPiece("B8", 8);

    design.addPiece("B9", 9);

    design.addPiece("B10", 10);

    design.addPiece("B11", 11);

    design.addPiece("B12", 12);

    design.addPiece("B13", 13);

    design.addPiece("B14", 14);

    design.addPiece("B15", 15);

    design.addPiece("P0", 16);
    design.addDrop(16, 1, [3, 3], 0);		//	n-type
    design.addDrop(16, 1, [2, 2], 1);		//	s-type
    design.addDrop(16, 1, [1, 1], 2);		//	e-type
    design.addDrop(16, 1, [0, 0], 3);		//	w-type

    design.addPiece("P1", 17);

    design.addPiece("P2", 18);

    design.addPiece("P3", 19);

    design.addPiece("P4", 20);

    design.addPiece("P5", 21);

    design.addPiece("P6", 22);

    design.addPiece("P7", 23);

    design.addPiece("P8", 24);

    design.addPiece("P9", 25);

    design.addPiece("P10", 26);

    design.addPiece("P11", 27);

    design.addPiece("P12", 28);

    design.addPiece("P13", 29);

    design.addPiece("P14", 30);

    design.addPiece("P15", 31);

    design.setup("You", "B6", 0);
    design.setup("You", "B7", 1);
    design.setup("You", "B3", 2);
    design.setup("You", "B2", 3);
    design.setup("You", "B14", 4);
    design.setup("You", "B15", 5);
    design.setup("You", "B11", 6);
    design.setup("You", "B10", 7);
    design.setup("You", "B12", 8);
    design.setup("You", "B13", 9);
    design.setup("You", "B9", 10);
    design.setup("You", "B8", 11);
    design.setup("You", "B4", 12);
    design.setup("You", "B5", 13);
    design.setup("You", "B1", 14);
    design.setup("You", "B0", 15);
//    design.reserve("You", "B0", 200);
    design.setup("You", "P6", 16);
    design.setup("You", "P7", 17);
    design.setup("You", "P3", 18);
    design.setup("You", "P2", 19);
    design.setup("You", "P14", 20);
    design.setup("You", "P15", 21);
    design.setup("You", "P11", 22);
    design.setup("You", "P10", 23);
    design.setup("You", "P12", 24);
    design.setup("You", "P13", 25);
    design.setup("You", "P9", 26);
    design.setup("You", "P8", 27);
    design.setup("You", "P0", 28);
    design.setup("You", "P4", 29);
    design.setup("You", "P5", 30);
    design.setup("You", "P1", 31);
//    design.reserve("You", "P0", 200);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("YouB0", "You B0");
    view.defPiece("YouB1", "You B1");
    view.defPiece("YouB2", "You B2");
    view.defPiece("YouB3", "You B3");
    view.defPiece("YouB4", "You B4");
    view.defPiece("YouB5", "You B5");
    view.defPiece("YouB6", "You B6");
    view.defPiece("YouB7", "You B7");
    view.defPiece("YouB8", "You B8");
    view.defPiece("YouB9", "You B9");
    view.defPiece("YouB10", "You B10");
    view.defPiece("YouB11", "You B11");
    view.defPiece("YouB12", "You B12");
    view.defPiece("YouB13", "You B13");
    view.defPiece("YouB14", "You B14");
    view.defPiece("YouB15", "You B15");
    view.defPiece("YouP0", "You P0");
    view.defPiece("YouP1", "You P1");
    view.defPiece("YouP2", "You P2");
    view.defPiece("YouP3", "You P3");
    view.defPiece("YouP4", "You P4");
    view.defPiece("YouP5", "You P5");
    view.defPiece("YouP6", "You P6");
    view.defPiece("YouP7", "You P7");
    view.defPiece("YouP8", "You P8");
    view.defPiece("YouP9", "You P9");
    view.defPiece("YouP10", "You P10");
    view.defPiece("YouP11", "You P11");
    view.defPiece("YouP12", "You P12");
    view.defPiece("YouP13", "You P13");
    view.defPiece("YouP14", "You P14");
    view.defPiece("YouP15", "You P15");
 
    view.defPosition("a4", 13, 13, 32, 32);
    view.defPosition("b4", 45, 13, 32, 32);
    view.defPosition("c4", 77, 13, 32, 32);
    view.defPosition("d4", 109, 13, 32, 32);
    view.defPosition("a3", 13, 45, 32, 32);
    view.defPosition("b3", 45, 45, 32, 32);
    view.defPosition("c3", 77, 45, 32, 32);
    view.defPosition("d3", 109, 45, 32, 32);
    view.defPosition("a2", 13, 77, 32, 32);
    view.defPosition("b2", 45, 77, 32, 32);
    view.defPosition("c2", 77, 77, 32, 32);
    view.defPosition("d2", 109, 77, 32, 32);
    view.defPosition("a1", 13, 109, 32, 32);
    view.defPosition("b1", 45, 109, 32, 32);
    view.defPosition("c1", 77, 109, 32, 32);
    view.defPosition("d1", 109, 109, 32, 32);
    view.defPosition("f4", 162, 13, 32, 32);
    view.defPosition("g4", 194, 13, 32, 32);
    view.defPosition("h4", 226, 13, 32, 32);
    view.defPosition("i4", 258, 13, 32, 32);
    view.defPosition("f3", 162, 45, 32, 32);
    view.defPosition("g3", 194, 45, 32, 32);
    view.defPosition("h3", 226, 45, 32, 32);
    view.defPosition("i3", 258, 45, 32, 32);
    view.defPosition("f2", 162, 77, 32, 32);
    view.defPosition("g2", 194, 77, 32, 32);
    view.defPosition("h2", 226, 77, 32, 32);
    view.defPosition("i2", 258, 77, 32, 32);
    view.defPosition("f1", 162, 109, 32, 32);
    view.defPosition("g1", 194, 109, 32, 32);
    view.defPosition("h1", 226, 109, 32, 32);
    view.defPosition("i1", 258, 109, 32, 32);
}
