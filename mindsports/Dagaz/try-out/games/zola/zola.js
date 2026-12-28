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
    design.checkVersion("smart-moves", "true");
    design.checkVersion("show-blink", "true");
    design.checkVersion("pass-turn", "forced");
    design.checkVersion("zola-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("Red", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Blue", [0, 1, 2, 3, 4, 5, 6, 7]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("a6", [0, 1, 6, 0, 0, 7, 0, 0]);
    design.addPosition("b6", [-1, 1, 6, 0, 0, 7, 5, 0]);
    design.addPosition("c6", [-1, 1, 6, 0, 0, 7, 5, 0]);
    design.addPosition("d6", [-1, 1, 6, 0, 0, 7, 5, 0]);
    design.addPosition("e6", [-1, 1, 6, 0, 0, 7, 5, 0]);
    design.addPosition("f6", [-1, 0, 6, 0, 0, 0, 5, 0]);
    design.addPosition("a5", [0, 1, 6, -5, -6, 7, 0, 0]);
    design.addPosition("b5", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("c5", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("d5", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("e5", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("f5", [-1, 0, 6, 0, -6, 0, 5, -7]);
    design.addPosition("a4", [0, 1, 6, -5, -6, 7, 0, 0]);
    design.addPosition("b4", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("c4", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("d4", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("e4", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("f4", [-1, 0, 6, 0, -6, 0, 5, -7]);
    design.addPosition("a3", [0, 1, 6, -5, -6, 7, 0, 0]);
    design.addPosition("b3", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("c3", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("d3", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("e3", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("f3", [-1, 0, 6, 0, -6, 0, 5, -7]);
    design.addPosition("a2", [0, 1, 6, -5, -6, 7, 0, 0]);
    design.addPosition("b2", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("c2", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("d2", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("e2", [-1, 1, 6, -5, -6, 7, 5, -7]);
    design.addPosition("f2", [-1, 0, 6, 0, -6, 0, 5, -7]);
    design.addPosition("a1", [0, 1, 0, -5, -6, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -5, -6, 0, 0, -7]);
    design.addPosition("c1", [-1, 1, 0, -5, -6, 0, 0, -7]);
    design.addPosition("d1", [-1, 1, 0, -5, -6, 0, 0, -7]);
    design.addPosition("e1", [-1, 1, 0, -5, -6, 0, 0, -7]);
    design.addPosition("f1", [-1, 0, 0, 0, -6, 0, 0, -7]);


    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-5);
    design.addCommand(1, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0, 10);
    design.addMove(0, 0, [4], 0);
    design.addMove(0, 0, [2], 0);
    design.addMove(0, 0, [0], 0);
    design.addMove(0, 0, [1], 0);
    design.addMove(0, 0, [7], 0);
    design.addMove(0, 0, [6], 0);
    design.addMove(0, 0, [3], 0);
    design.addMove(0, 0, [5], 0);
    design.addMove(0, 1, [4, 4], 1);
    design.addMove(0, 1, [2, 2], 1);
    design.addMove(0, 1, [0, 0], 1);
    design.addMove(0, 1, [1, 1], 1);
    design.addMove(0, 1, [7, 7], 1);
    design.addMove(0, 1, [6, 6], 1);
    design.addMove(0, 1, [3, 3], 1);
    design.addMove(0, 1, [5, 5], 1);

    design.setup("Red", "Man", 1);
    design.setup("Red", "Man", 3);
    design.setup("Red", "Man", 5);
    design.setup("Red", "Man", 6);
    design.setup("Red", "Man", 8);
    design.setup("Red", "Man", 10);
    design.setup("Red", "Man", 13);
    design.setup("Red", "Man", 15);
    design.setup("Red", "Man", 17);
    design.setup("Red", "Man", 18);
    design.setup("Red", "Man", 20);
    design.setup("Red", "Man", 22);
    design.setup("Red", "Man", 25);
    design.setup("Red", "Man", 27);
    design.setup("Red", "Man", 29);
    design.setup("Red", "Man", 30);
    design.setup("Red", "Man", 32);
    design.setup("Red", "Man", 34);
    design.setup("Blue", "Man", 0);
    design.setup("Blue", "Man", 2);
    design.setup("Blue", "Man", 4);
    design.setup("Blue", "Man", 7);
    design.setup("Blue", "Man", 9);
    design.setup("Blue", "Man", 11);
    design.setup("Blue", "Man", 12);
    design.setup("Blue", "Man", 14);
    design.setup("Blue", "Man", 16);
    design.setup("Blue", "Man", 19);
    design.setup("Blue", "Man", 21);
    design.setup("Blue", "Man", 23);
    design.setup("Blue", "Man", 24);
    design.setup("Blue", "Man", 26);
    design.setup("Blue", "Man", 28);
    design.setup("Blue", "Man", 31);
    design.setup("Blue", "Man", 33);
    design.setup("Blue", "Man", 35);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("RedMan", "Red Man");
    view.defPiece("BlueMan", "Blue Man");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a6", 26, 22, 64, 64);
    view.defPosition("b6", 90, 22, 64, 64);
    view.defPosition("c6", 154, 22, 64, 64);
    view.defPosition("d6", 218, 22, 64, 64);
    view.defPosition("e6", 282, 22, 64, 64);
    view.defPosition("f6", 346, 22, 64, 64);
    view.defPosition("a5", 26, 86, 64, 64);
    view.defPosition("b5", 90, 86, 64, 64);
    view.defPosition("c5", 154, 86, 64, 64);
    view.defPosition("d5", 218, 86, 64, 64);
    view.defPosition("e5", 282, 86, 64, 64);
    view.defPosition("f5", 346, 86, 64, 64);
    view.defPosition("a4", 26, 150, 64, 64);
    view.defPosition("b4", 90, 150, 64, 64);
    view.defPosition("c4", 154, 150, 64, 64);
    view.defPosition("d4", 218, 150, 64, 64);
    view.defPosition("e4", 282, 150, 64, 64);
    view.defPosition("f4", 346, 150, 64, 64);
    view.defPosition("a3", 26, 214, 64, 64);
    view.defPosition("b3", 90, 214, 64, 64);
    view.defPosition("c3", 154, 214, 64, 64);
    view.defPosition("d3", 218, 214, 64, 64);
    view.defPosition("e3", 282, 214, 64, 64);
    view.defPosition("f3", 346, 214, 64, 64);
    view.defPosition("a2", 26, 278, 64, 64);
    view.defPosition("b2", 90, 278, 64, 64);
    view.defPosition("c2", 154, 278, 64, 64);
    view.defPosition("d2", 218, 278, 64, 64);
    view.defPosition("e2", 282, 278, 64, 64);
    view.defPosition("f2", 346, 278, 64, 64);
    view.defPosition("a1", 26, 342, 64, 64);
    view.defPosition("b1", 90, 342, 64, 64);
    view.defPosition("c1", 154, 342, 64, 64);
    view.defPosition("d1", 218, 342, 64, 64);
    view.defPosition("e1", 282, 342, 64, 64);
    view.defPosition("f1", 346, 342, 64, 64);
}
