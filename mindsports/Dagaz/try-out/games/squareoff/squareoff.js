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
    design.checkVersion("show-drops", "true");
    design.checkVersion("squareoff-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("mir-hor");
    design.addDirection("mir-ver");
    design.addDirection("mir-dia");

    design.addPlayer("White", [1, 0, 3, 2, 4, 5, 6]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6]);
    design.addTurn(1, [1]);			//	0
    design.addTurn(2, [0]);			//	1
    design.repeatMark();
    design.addTurn(1, [1,2,3]);		//	2
    design.addTurn(2, [1,2,3]);			//	3


    design.addPosition("a8", [0, 1, 8, 0, 7, 56, 63]);
    design.addPosition("b8", [-1, 1, 8, 0, 5, 56, 61]);
    design.addPosition("c8", [-1, 1, 8, 0, 3, 56, 59]);
    design.addPosition("d8", [-1, 1, 8, 0, 1, 56, 57]);
    design.addPosition("e8", [-1, 1, 8, 0, -1, 56, 55]);
    design.addPosition("f8", [-1, 1, 8, 0, -3, 56, 53]);
    design.addPosition("g8", [-1, 1, 8, 0, -5, 56, 51]);
    design.addPosition("h8", [-1, 0, 8, 0, -7, 56, 49]);
    design.addPosition("a7", [0, 1, 8, -8, 7, 40, 47]);
    design.addPosition("b7", [-1, 1, 8, -8, 5, 40, 45]);
    design.addPosition("c7", [-1, 1, 8, -8, 3, 40, 43]);
    design.addPosition("d7", [-1, 1, 8, -8, 1, 40, 41]);
    design.addPosition("e7", [-1, 1, 8, -8, -1, 40, 39]);
    design.addPosition("f7", [-1, 1, 8, -8, -3, 40, 37]);
    design.addPosition("g7", [-1, 1, 8, -8, -5, 40, 35]);
    design.addPosition("h7", [-1, 0, 8, -8, -7, 40, 33]);
    design.addPosition("a6", [0, 1, 8, -8, 7, 24, 31]);
    design.addPosition("b6", [-1, 1, 8, -8, 5, 24, 29]);
    design.addPosition("c6", [-1, 1, 8, -8, 3, 24, 27]);
    design.addPosition("d6", [-1, 1, 8, -8, 1, 24, 25]);
    design.addPosition("e6", [-1, 1, 8, -8, -1, 24, 23]);
    design.addPosition("f6", [-1, 1, 8, -8, -3, 24, 21]);
    design.addPosition("g6", [-1, 1, 8, -8, -5, 24, 19]);
    design.addPosition("h6", [-1, 0, 8, -8, -7, 24, 17]);
    design.addPosition("a5", [0, 1, 8, -8, 7, 8, 15]);
    design.addPosition("b5", [-1, 1, 8, -8, 5, 8, 13]);
    design.addPosition("c5", [-1, 1, 8, -8, 3, 8, 11]);
    design.addPosition("d5", [-1, 1, 8, -8, 1, 8, 9]);
    design.addPosition("e5", [-1, 1, 8, -8, -1, 8, 7]);
    design.addPosition("f5", [-1, 1, 8, -8, -3, 8, 5]);
    design.addPosition("g5", [-1, 1, 8, -8, -5, 8, 3]);
    design.addPosition("h5", [-1, 0, 8, -8, -7, 8, 1]);
    design.addPosition("a4", [0, 1, 8, -8, 7, -8, -1]);
    design.addPosition("b4", [-1, 1, 8, -8, 5, -8, -3]);
    design.addPosition("c4", [-1, 1, 8, -8, 3, -8, -5]);
    design.addPosition("d4", [-1, 1, 8, -8, 1, -8, -7]);
    design.addPosition("e4", [-1, 1, 8, -8, -1, -8, -9]);
    design.addPosition("f4", [-1, 1, 8, -8, -3, -8, -11]);
    design.addPosition("g4", [-1, 1, 8, -8, -5, -8, -13]);
    design.addPosition("h4", [-1, 0, 8, -8, -7, -8, -15]);
    design.addPosition("a3", [0, 1, 8, -8, 7, -24, -17]);
    design.addPosition("b3", [-1, 1, 8, -8, 5, -24, -19]);
    design.addPosition("c3", [-1, 1, 8, -8, 3, -24, -21]);
    design.addPosition("d3", [-1, 1, 8, -8, 1, -24, -23]);
    design.addPosition("e3", [-1, 1, 8, -8, -1, -24, -25]);
    design.addPosition("f3", [-1, 1, 8, -8, -3, -24, -27]);
    design.addPosition("g3", [-1, 1, 8, -8, -5, -24, -29]);
    design.addPosition("h3", [-1, 0, 8, -8, -7, -24, -31]);
    design.addPosition("a2", [0, 1, 8, -8, 7, -40, -33]);
    design.addPosition("b2", [-1, 1, 8, -8, 5, -40, -35]);
    design.addPosition("c2", [-1, 1, 8, -8, 3, -40, -37]);
    design.addPosition("d2", [-1, 1, 8, -8, 1, -40, -39]);
    design.addPosition("e2", [-1, 1, 8, -8, -1, -40, -41]);
    design.addPosition("f2", [-1, 1, 8, -8, -3, -40, -43]);
    design.addPosition("g2", [-1, 1, 8, -8, -5, -40, -45]);
    design.addPosition("h2", [-1, 0, 8, -8, -7, -40, -47]);
    design.addPosition("a1", [0, 1, 0, -8, 7, -56, -49]);
    design.addPosition("b1", [-1, 1, 0, -8, 5, -56, -51]);
    design.addPosition("c1", [-1, 1, 0, -8, 3, -56, -53]);
    design.addPosition("d1", [-1, 1, 0, -8, 1, -56, -55]);
    design.addPosition("e1", [-1, 1, 0, -8, -1, -56, -57]);
    design.addPosition("f1", [-1, 1, 0, -8, -3, -56, -59]);
    design.addPosition("g1", [-1, 1, 0, -8, -5, -56, -61]);
    design.addPosition("h1", [-1, 0, 0, -8, -7, -56, -63]);

    design.addZone("tl-zone", 1, [0, 1, 2, 3, 8, 9, 10, 11, 16, 17, 18, 19, 24, 25, 26, 27]);
    design.addZone("tl-zone", 2, [0, 1, 2, 3, 8, 9, 10, 11, 16, 17, 18, 19, 24, 25, 26, 27]);
    design.addZone("tr-zone", 1, [4, 5, 6, 7, 12, 13, 14, 15, 20, 21, 22, 23, 28, 29, 30, 31]);
    design.addZone("tr-zone", 2, [4, 5, 6, 7, 12, 13, 14, 15, 20, 21, 22, 23, 28, 29, 30, 31]);
    design.addZone("bl-zone", 1, [32, 33, 34, 35, 40, 41, 42, 43, 48, 49, 50, 51, 56, 57, 58, 59]);
    design.addZone("bl-zone", 2, [32, 33, 34, 35, 40, 41, 42, 43, 48, 49, 50, 51, 56, 57, 58, 59]);
    design.addZone("br-zone", 1, [36, 37, 38, 39, 44, 45, 46, 47, 52, 53, 54, 55, 60, 61, 62, 63]);
    design.addZone("br-zone", 2, [36, 37, 38, 39, 44, 45, 46, 47, 52, 53, 54, 55, 60, 61, 62, 63]);

    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	5);	// last-to?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addDrop(0, 0, [], 0);		//	swap-type
    design.addDrop(0, 1, [], 1);		//	drop-type
    design.addDrop(0, 2, [], 2);		//	swap-sym-type

    design.addPiece("Man2", 1);
    design.addDrop(1, 1, [], 3);		//	drop-sym-type

    design.addPiece("ManMarked", 2);

//    design.reserve("White", "Man", 40);
//    design.reserve("Black", "Man", 40);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteMan2", "White Man2");
    view.defPiece("BlackMan2", "Black Man2");
    view.defPiece("WhiteManMarked", "White ManMarked");
    view.defPiece("BlackManMarked", "Black ManMarked");
 
    view.defPosition("a8", 20, 12, 50, 50);
    view.defPosition("b8", 70, 12, 50, 50);
    view.defPosition("c8", 120, 12, 50, 50);
    view.defPosition("d8", 170, 12, 50, 50);
    view.defPosition("e8", 220, 12, 50, 50);
    view.defPosition("f8", 270, 12, 50, 50);
    view.defPosition("g8", 320, 12, 50, 50);
    view.defPosition("h8", 370, 12, 50, 50);
    view.defPosition("a7", 20, 62, 50, 50);
    view.defPosition("b7", 70, 62, 50, 50);
    view.defPosition("c7", 120, 62, 50, 50);
    view.defPosition("d7", 170, 62, 50, 50);
    view.defPosition("e7", 220, 62, 50, 50);
    view.defPosition("f7", 270, 62, 50, 50);
    view.defPosition("g7", 320, 62, 50, 50);
    view.defPosition("h7", 370, 62, 50, 50);
    view.defPosition("a6", 20, 112, 50, 50);
    view.defPosition("b6", 70, 112, 50, 50);
    view.defPosition("c6", 120, 112, 50, 50);
    view.defPosition("d6", 170, 112, 50, 50);
    view.defPosition("e6", 220, 112, 50, 50);
    view.defPosition("f6", 270, 112, 50, 50);
    view.defPosition("g6", 320, 112, 50, 50);
    view.defPosition("h6", 370, 112, 50, 50);
    view.defPosition("a5", 20, 162, 50, 50);
    view.defPosition("b5", 70, 162, 50, 50);
    view.defPosition("c5", 120, 162, 50, 50);
    view.defPosition("d5", 170, 162, 50, 50);
    view.defPosition("e5", 220, 162, 50, 50);
    view.defPosition("f5", 270, 162, 50, 50);
    view.defPosition("g5", 320, 162, 50, 50);
    view.defPosition("h5", 370, 162, 50, 50);
    view.defPosition("a4", 20, 212, 50, 50);
    view.defPosition("b4", 70, 212, 50, 50);
    view.defPosition("c4", 120, 212, 50, 50);
    view.defPosition("d4", 170, 212, 50, 50);
    view.defPosition("e4", 220, 212, 50, 50);
    view.defPosition("f4", 270, 212, 50, 50);
    view.defPosition("g4", 320, 212, 50, 50);
    view.defPosition("h4", 370, 212, 50, 50);
    view.defPosition("a3", 20, 262, 50, 50);
    view.defPosition("b3", 70, 262, 50, 50);
    view.defPosition("c3", 120, 262, 50, 50);
    view.defPosition("d3", 170, 262, 50, 50);
    view.defPosition("e3", 220, 262, 50, 50);
    view.defPosition("f3", 270, 262, 50, 50);
    view.defPosition("g3", 320, 262, 50, 50);
    view.defPosition("h3", 370, 262, 50, 50);
    view.defPosition("a2", 20, 312, 50, 50);
    view.defPosition("b2", 70, 312, 50, 50);
    view.defPosition("c2", 120, 312, 50, 50);
    view.defPosition("d2", 170, 312, 50, 50);
    view.defPosition("e2", 220, 312, 50, 50);
    view.defPosition("f2", 270, 312, 50, 50);
    view.defPosition("g2", 320, 312, 50, 50);
    view.defPosition("h2", 370, 312, 50, 50);
    view.defPosition("a1", 20, 362, 50, 50);
    view.defPosition("b1", 70, 362, 50, 50);
    view.defPosition("c1", 120, 362, 50, 50);
    view.defPosition("d1", 170, 362, 50, 50);
    view.defPosition("e1", 220, 362, 50, 50);
    view.defPosition("f1", 270, 362, 50, 50);
    view.defPosition("g1", 320, 362, 50, 50);
    view.defPosition("h1", 370, 362, 50, 50);
}
