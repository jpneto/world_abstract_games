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
    design.checkVersion("smart-moves", "from");			//	in synch with Diamond board's swap
    design.checkVersion("adere-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("ne");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Yellow", [1, 0, 5, 4, 3, 2]);
    design.addPlayer("Blue", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [0]);			//	0	Yellow place
    design.addTurn(2, [0,1]);		//	1	Blue place, swap
    design.repeatMark();
    design.addTurn(1, [0,2]);		//	2	Yellow place, step
    design.addTurn(2, [0,2]);		//	3	Blue place, step


    design.addPosition("a8", [0, 0, 0, 9, 0, 8]);
    design.addPosition("b8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("c8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("d8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("e8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("f8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("g8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("h8", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a7", [0, 1, -8, 9, 0, 8]);
    design.addPosition("b7", [-1, 0, 0, 9, -9, 8]);
    design.addPosition("c7", [0, 1, 2, 3, 4, 5]);
    design.addPosition("d7", [0, 1, 2, 3, 4, 5]);
    design.addPosition("e7", [0, 1, 2, 3, 4, 5]);
    design.addPosition("f7", [0, 1, 2, 3, 4, 5]);
    design.addPosition("g7", [0, 1, 2, 3, 4, 5]);
    design.addPosition("h7", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a6", [0, 1, -8, 9, 0, 8]);
    design.addPosition("b6", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("c6", [-1, 0, 0, 9, -9, 8]);
    design.addPosition("d6", [0, 1, 2, 3, 4, 5]);
    design.addPosition("e6", [0, 1, 2, 3, 4, 5]);
    design.addPosition("f6", [0, 1, 2, 3, 4, 5]);
    design.addPosition("g6", [0, 1, 2, 3, 4, 5]);
    design.addPosition("h6", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a5", [0, 1, -8, 9, 0, 8]);
    design.addPosition("b5", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("c5", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("d5", [-1, 0, 0, 9, -9, 8]);
    design.addPosition("e5", [0, 1, 2, 3, 4, 5]);
    design.addPosition("f5", [0, 1, 2, 3, 4, 5]);
    design.addPosition("g5", [0, 1, 2, 3, 4, 5]);
    design.addPosition("h5", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a4", [0, 1, -8, 9, 0, 8]);
    design.addPosition("b4", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("c4", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("d4", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("e4", [-1, 0, 0, 9, -9, 8]);
    design.addPosition("f4", [0, 1, 2, 3, 4, 5]);
    design.addPosition("g4", [0, 1, 2, 3, 4, 5]);
    design.addPosition("h4", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a3", [0, 1, -8, 9, 0, 8]);
    design.addPosition("b3", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("c3", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("d3", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("e3", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("f3", [-1, 0, 0, 9, -9, 8]);
    design.addPosition("g3", [0, 1, 2, 3, 4, 5]);
    design.addPosition("h3", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a2", [0, 1, -8, 9, 0, 8]);
    design.addPosition("b2", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("c2", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("d2", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("e2", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("f2", [-1, 1, -8, 9, -9, 8]);
    design.addPosition("g2", [-1, 0, 0, 9, -9, 8]);
    design.addPosition("h2", [0, 1, 2, 3, 4, 5]);
    design.addPosition("a1", [0, 1, -8, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, -8, 0, -9, 0]);
    design.addPosition("c1", [-1, 1, -8, 0, -9, 0]);
    design.addPosition("d1", [-1, 1, -8, 0, -9, 0]);
    design.addPosition("e1", [-1, 1, -8, 0, -9, 0]);
    design.addPosition("f1", [-1, 1, -8, 0, -9, 0]);
    design.addPosition("g1", [-1, 1, -8, 0, -9, 0]);
    design.addPosition("h1", [-1, 0, 0, 0, -9, 0]);

    design.addZone("board-zone", 2, [0, 8, 9, 16, 17, 18, 24, 25, 26, 27, 32, 33, 34, 35, 36, 40, 41, 42, 43, 44, 45, 48, 49, 50, 51, 52, 53, 54, 56, 57, 58, 59, 60, 61, 62, 63]);
    design.addZone("board-zone", 1, [0, 8, 9, 16, 17, 18, 24, 25, 26, 27, 32, 33, 34, 35, 36, 40, 41, 42, 43, 44, 45, 48, 49, 50, 51, 52, 53, 54, 56, 57, 58, 59, 60, 61, 62, 63]);
    design.addZone("side-1-zone", 2, [0, 8, 16, 24, 32, 40, 48, 56]);
    design.addZone("side-1-zone", 1, [0, 8, 16, 24, 32, 40, 48, 56]);
    design.addZone("side-2-zone", 2, [0, 9, 18, 27, 36, 45, 54, 63]);
    design.addZone("side-2-zone", 1, [0, 9, 18, 27, 36, 45, 54, 63]);
    design.addZone("side-3-zone", 2, [56, 57, 58, 59, 60, 61, 62, 63]);
    design.addZone("side-3-zone", 1, [56, 57, 58, 59, 60, 61, 62, 63]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Disc", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [], 1);
    design.addMove(0, 2, [1], 2);
    design.addMove(0, 2, [0], 2);
    design.addMove(0, 2, [2], 2);
    design.addMove(0, 2, [4], 2);
    design.addMove(0, 2, [3], 2);
    design.addMove(0, 2, [5], 2);

//    design.reserve("Yellow", "Disc", 70);
//    design.reserve("Blue", "Disc", 70);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("YellowDisc", "Yellow Disc");
    view.defPiece("BlueDisc", "Blue Disc");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a8", 192, 56, 48, 40);
    view.defPosition("b8", 240, 56, 48, 40);
    view.defPosition("c8", 288, 56, 48, 40);
    view.defPosition("d8", 336, 56, 48, 40);
    view.defPosition("e8", 384, 56, 48, 40);
    view.defPosition("f8", 432, 56, 48, 40);
    view.defPosition("g8", 480, 56, 48, 40);
    view.defPosition("h8", 528, 56, 48, 40);
    view.defPosition("a7", 168, 96, 48, 40);
    view.defPosition("b7", 216, 96, 48, 40);
    view.defPosition("c7", 264, 96, 48, 40);
    view.defPosition("d7", 312, 96, 48, 40);
    view.defPosition("e7", 360, 96, 48, 40);
    view.defPosition("f7", 408, 96, 48, 40);
    view.defPosition("g7", 456, 96, 48, 40);
    view.defPosition("h7", 504, 96, 48, 40);
    view.defPosition("a6", 144, 136, 48, 40);
    view.defPosition("b6", 192, 136, 48, 40);
    view.defPosition("c6", 240, 136, 48, 40);
    view.defPosition("d6", 288, 136, 48, 40);
    view.defPosition("e6", 336, 136, 48, 40);
    view.defPosition("f6", 384, 136, 48, 40);
    view.defPosition("g6", 432, 136, 48, 40);
    view.defPosition("h6", 480, 136, 48, 40);
    view.defPosition("a5", 120, 176, 48, 40);
    view.defPosition("b5", 168, 176, 48, 40);
    view.defPosition("c5", 216, 176, 48, 40);
    view.defPosition("d5", 264, 176, 48, 40);
    view.defPosition("e5", 312, 176, 48, 40);
    view.defPosition("f5", 360, 176, 48, 40);
    view.defPosition("g5", 408, 176, 48, 40);
    view.defPosition("h5", 456, 176, 48, 40);
    view.defPosition("a4", 96, 216, 48, 40);
    view.defPosition("b4", 144, 216, 48, 40);
    view.defPosition("c4", 192, 216, 48, 40);
    view.defPosition("d4", 240, 216, 48, 40);
    view.defPosition("e4", 288, 216, 48, 40);
    view.defPosition("f4", 336, 216, 48, 40);
    view.defPosition("g4", 384, 216, 48, 40);
    view.defPosition("h4", 432, 216, 48, 40);
    view.defPosition("a3", 72, 256, 48, 40);
    view.defPosition("b3", 120, 256, 48, 40);
    view.defPosition("c3", 168, 256, 48, 40);
    view.defPosition("d3", 216, 256, 48, 40);
    view.defPosition("e3", 264, 256, 48, 40);
    view.defPosition("f3", 312, 256, 48, 40);
    view.defPosition("g3", 360, 256, 48, 40);
    view.defPosition("h3", 408, 256, 48, 40);
    view.defPosition("a2", 48, 296, 48, 40);
    view.defPosition("b2", 96, 296, 48, 40);
    view.defPosition("c2", 144, 296, 48, 40);
    view.defPosition("d2", 192, 296, 48, 40);
    view.defPosition("e2", 240, 296, 48, 40);
    view.defPosition("f2", 288, 296, 48, 40);
    view.defPosition("g2", 336, 296, 48, 40);
    view.defPosition("h2", 384, 296, 48, 40);
    view.defPosition("a1", 24, 336, 48, 40);
    view.defPosition("b1", 72, 336, 48, 40);
    view.defPosition("c1", 120, 336, 48, 40);
    view.defPosition("d1", 168, 336, 48, 40);
    view.defPosition("e1", 216, 336, 48, 40);
    view.defPosition("f1", 264, 336, 48, 40);
    view.defPosition("g1", 312, 336, 48, 40);
    view.defPosition("h1", 360, 336, 48, 40);
}
