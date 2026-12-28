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
    design.checkVersion("smart-moves", "from");
    design.checkVersion("shared-pieces", "true");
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


    design.addPosition("f6", [0, 0, 0, 1, 0, 6]);
    design.addPosition("e6", [5, 0, 0, 1, -1, 6]);
    design.addPosition("d6", [5, 0, 0, 1, -1, 6]);
    design.addPosition("c6", [5, 0, 0, 1, -1, 6]);
    design.addPosition("b6", [5, 0, 0, 1, -1, 6]);
    design.addPosition("a6", [5, 0, 0, 0, -1, 6]);
    design.addPosition("f5", [0, -5, -6, 1, 0, 6]);
    design.addPosition("e5", [5, -5, -6, 1, -1, 6]);
    design.addPosition("d5", [5, -5, -6, 1, -1, 6]);
    design.addPosition("c5", [5, -5, -6, 1, -1, 6]);
    design.addPosition("b5", [5, -5, -6, 1, -1, 6]);
    design.addPosition("a5", [5, 0, -6, 0, -1, 6]);
    design.addPosition("f4", [0, -5, -6, 1, 0, 6]);
    design.addPosition("e4", [5, -5, -6, 1, -1, 6]);
    design.addPosition("d4", [5, -5, -6, 1, -1, 6]);
    design.addPosition("c4", [5, -5, -6, 1, -1, 6]);
    design.addPosition("b4", [5, -5, -6, 1, -1, 6]);
    design.addPosition("a4", [5, 0, -6, 0, -1, 6]);
    design.addPosition("f3", [0, -5, -6, 1, 0, 6]);
    design.addPosition("e3", [5, -5, -6, 1, -1, 6]);
    design.addPosition("d3", [5, -5, -6, 1, -1, 6]);
    design.addPosition("c3", [5, -5, -6, 1, -1, 6]);
    design.addPosition("b3", [5, -5, -6, 1, -1, 6]);
    design.addPosition("a3", [5, 0, -6, 0, -1, 6]);
    design.addPosition("f2", [0, -5, -6, 1, 0, 6]);
    design.addPosition("e2", [5, -5, -6, 1, -1, 6]);
    design.addPosition("d2", [5, -5, -6, 1, -1, 6]);
    design.addPosition("c2", [5, -5, -6, 1, -1, 6]);
    design.addPosition("b2", [5, -5, -6, 1, -1, 6]);
    design.addPosition("a2", [5, 0, -6, 0, -1, 6]);
    design.addPosition("f1", [0, -5, -6, 1, 0, 0]);
    design.addPosition("e1", [0, -5, -6, 1, -1, 0]);
    design.addPosition("d1", [0, -5, -6, 1, -1, 0]);
    design.addPosition("c1", [0, -5, -6, 1, -1, 0]);
    design.addPosition("b1", [0, -5, -6, 1, -1, 0]);
    design.addPosition("a1", [0, 0, -6, 0, -1, 0]);

    design.addZone("side-1-zone", 2, [0, 6, 12, 18, 24, 30]);
    design.addZone("side-1-zone", 1, [0, 1, 2, 3, 4, 5]);
    design.addZone("side-2-zone", 2, [5, 11, 17, 23, 29, 35]);
    design.addZone("side-2-zone", 1, [30, 31, 32, 33, 34, 35]);

    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Disc", 0);
    design.addDrop(0, 0, [], 0);
    design.addMove(0, 1, [], 1);
    design.addMove(0, 2, [1], 2);
    design.addMove(0, 2, [0], 2);
    design.addMove(0, 2, [2], 2);
    design.addMove(0, 2, [4], 2);
    design.addMove(0, 2, [3], 2);
    design.addMove(0, 2, [5], 2);

//    design.reserve("Yellow", "Disc", 70);
//    design.reserve("Blue", "Disc", 70);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/dia/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("YellowDisc", "Yellow Disc");
    view.defPiece("BlueDisc", "Blue Disc");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("f6", 192, 12, 48, 37);
    view.defPosition("e6", 216, 49, 48, 37);
    view.defPosition("d6", 240, 86, 48, 37);
    view.defPosition("c6", 264, 123, 48, 37);
    view.defPosition("b6", 288, 160, 48, 37);
    view.defPosition("a6", 312, 197, 48, 37);
    view.defPosition("f5", 168, 49, 48, 37);
    view.defPosition("e5", 192, 86, 48, 37);
    view.defPosition("d5", 216, 123, 48, 37);
    view.defPosition("c5", 240, 160, 48, 37);
    view.defPosition("b5", 264, 197, 48, 37);
    view.defPosition("a5", 288, 234, 48, 37);
    view.defPosition("f4", 144, 86, 48, 37);
    view.defPosition("e4", 168, 123, 48, 37);
    view.defPosition("d4", 192, 160, 48, 37);
    view.defPosition("c4", 216, 197, 48, 37);
    view.defPosition("b4", 240, 234, 48, 37);
    view.defPosition("a4", 264, 271, 48, 37);
    view.defPosition("f3", 120, 123, 48, 37);
    view.defPosition("e3", 144, 160, 48, 37);
    view.defPosition("d3", 168, 197, 48, 37);
    view.defPosition("c3", 192, 234, 48, 37);
    view.defPosition("b3", 216, 271, 48, 37);
    view.defPosition("a3", 240, 308, 48, 37);
    view.defPosition("f2", 96, 160, 48, 37);
    view.defPosition("e2", 120, 197, 48, 37);
    view.defPosition("d2", 144, 234, 48, 37);
    view.defPosition("c2", 168, 271, 48, 37);
    view.defPosition("b2", 192, 308, 48, 37);
    view.defPosition("a2", 216, 345, 48, 37);
    view.defPosition("f1", 72, 197, 48, 37);
    view.defPosition("e1", 96, 234, 48, 37);
    view.defPosition("d1", 120, 271, 48, 37);
    view.defPosition("c1", 144, 308, 48, 37);
    view.defPosition("b1", 168, 345, 48, 37);
    view.defPosition("a1", 192, 382, 48, 37);
}
