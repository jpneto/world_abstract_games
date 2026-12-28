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
    design.checkVersion("pass-turn", "false");
    design.checkVersion("wedgelock-invariant", "true");
    design.checkVersion("wedgelock-extension", "true");
    //	added after z2j conversion
    design.checkVersion("show-blink", "true");
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-captures", "false");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("dw");
    design.addDirection("up");
    design.addDirection("nx");

    design.addPlayer("Blue", [1, 0, 3, 2, 5, 4, 6]);
    design.addPlayer("Yellow", [0, 1, 2, 3, 4, 5, 6]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("d1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c1", [0, 4, 1, 0, 0, 0, 4]);
    design.addPosition("b1", [0, 4, 0, -1, 0, 0, 4]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("d2", [0, 4, 1, 0, 0, 0, 4]);
    design.addPosition("c2", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b2", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a2", [0, 4, 0, -1, 0, 0, 4]);
    design.addPosition("d3", [-4, 4, 1, 0, 0, 0, 4]);
    design.addPosition("c3", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b3", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a3", [-4, 4, 0, -1, 0, 0, 4]);
    design.addPosition("d4", [-4, 4, 1, 0, 0, 0, 4]);
    design.addPosition("c4", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b4", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a4", [-4, 4, 0, -1, 0, 0, 4]);
    design.addPosition("d5", [-4, 4, 1, 0, 0, 0, 4]);
    design.addPosition("c5", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b5", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a5", [-4, 4, 0, -1, 0, 0, 4]);
    design.addPosition("d6", [-4, 4, 1, 0, 0, 0, 4]);
    design.addPosition("c6", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b6", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a6", [-4, 4, 0, -1, 0, 0, 4]);
    design.addPosition("d7", [-4, 4, 1, 0, 0, 0, 4]);
    design.addPosition("c7", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b7", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a7", [-4, 4, 0, -1, 0, 0, 4]);
    design.addPosition("d8", [-4, 0, 1, 0, 0, 0, 0]);
    design.addPosition("c8", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("b8", [-4, 4, 1, -1, 0, 0, 4]);
    design.addPosition("a8", [-4, 0, 0, -1, 0, 0, -29]);
    design.addPosition("d9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c9", [-4, 0, 1, 0, 0, 0, -29]);
    design.addPosition("b9", [-4, 0, 0, -1, 0, 0, -33]);
    design.addPosition("a9", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z1b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("y1b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x1b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("z2b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("y2b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("x2b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z3b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("y3b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x3b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z1t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("y1t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x1t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("z2t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("y2t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("x2t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z3t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("y3t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x3t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("w1b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("v1b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u1b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("w2b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v2b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("u2b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("w3b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v3b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u3b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("w1t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("v1t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u1t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("w2t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v2t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("u2t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("w3t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v3t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u3t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("z11b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("y11b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x11b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z12b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("y12b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("x12b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z13b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("y13b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x13b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("z11t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("y11t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x11t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z12t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("y12t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("x12t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("z13t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("y13t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("x13t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("w11b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v11b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u11b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("w12b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v12b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("u12b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("w13b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("v13b", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u13b", [0, 0, 0, 0, 0, 9, 0]);
    design.addPosition("w11t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v11t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u11t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("w12t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("v12t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("u12t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("w13t", [0, 0, 0, 0, -9, 0, 0]);
    design.addPosition("v13t", [0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("u13t", [0, 0, 0, 0, -9, 0, 0]);

    design.addZone("play-zone", 1, [8, 16, 24, 5, 13, 21, 29, 2, 10, 18, 26, 34, 7, 15, 23, 31]);
    design.addZone("play-zone", 2, [4, 12, 20, 28, 1, 9, 17, 25, 33, 6, 14, 22, 30, 11, 19, 27]);
    design.addZone("in-hand-zone", 1, [45, 51, 81, 87, 49, 85, 47, 89]);
    design.addZone("in-hand-zone", 2, [63, 105, 67, 103, 65, 71, 101, 107]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	1);	// in-hand-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	21);	// position
    design.addCommand(0, ZRF.PARAM,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	14);
    design.addCommand(0, ZRF.LITERAL,	8);	// Cell
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	7);
    design.addCommand(0, ZRF.IN_ZONE,	0);	// play-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-15);
    design.addCommand(0, ZRF.FUNCTION,	28);	// end


    design.addPiece("P0", 0);
    design.addMove(0, 0, [7, 1, 6], 0);

    design.addPiece("P1", 1);
    design.addMove(1, 0, [7, 1, 6], 0);

    design.addPiece("P2", 2);
    design.addMove(2, 0, [7, 1, 6], 0);

    design.addPiece("P3", 3);
    design.addMove(3, 0, [7, 1, 6], 0);

    design.addPiece("P4", 4);
    design.addMove(4, 0, [7, 1, 6], 0);

    design.addPiece("P5", 5);
    design.addMove(5, 0, [7, 1, 6], 0);

    design.addPiece("P6", 6);
    design.addMove(6, 0, [7, 1, 6], 0);

    design.addPiece("P7", 7);
    design.addMove(7, 0, [7, 1, 6], 0);

    design.addPiece("Cell", 8);

    design.setup("Blue", "P4", 45);
    design.setup("Blue", "P2", 51);
    design.setup("Blue", "P3", 81);
    design.setup("Blue", "P5", 87);
    design.setup("Blue", "P1", 49);
    design.setup("Blue", "P6", 85);
    design.setup("Blue", "P0", 47);
    design.setup("Blue", "P7", 89);
    design.setup("Blue", "P4", 36);
    design.setup("Blue", "P2", 42);
    design.setup("Blue", "P3", 72);
    design.setup("Blue", "P5", 78);
    design.setup("Blue", "P1", 40);
    design.setup("Blue", "P6", 76);
    design.setup("Blue", "P0", 38);
    design.setup("Blue", "P7", 80);
    design.setup("Blue", "Cell", 8);
    design.setup("Blue", "Cell", 16);
    design.setup("Blue", "Cell", 24);
    design.setup("Blue", "Cell", 5);
    design.setup("Blue", "Cell", 13);
    design.setup("Blue", "Cell", 21);
    design.setup("Blue", "Cell", 29);
    design.setup("Blue", "Cell", 2);
    design.setup("Blue", "Cell", 10);
    design.setup("Blue", "Cell", 18);
    design.setup("Blue", "Cell", 26);
    design.setup("Blue", "Cell", 34);
    design.setup("Blue", "Cell", 7);
    design.setup("Blue", "Cell", 15);
    design.setup("Blue", "Cell", 23);
    design.setup("Blue", "Cell", 31);
    design.setup("Yellow", "Cell", 4);
    design.setup("Yellow", "Cell", 12);
    design.setup("Yellow", "Cell", 20);
    design.setup("Yellow", "Cell", 28);
    design.setup("Yellow", "Cell", 1);
    design.setup("Yellow", "Cell", 9);
    design.setup("Yellow", "Cell", 17);
    design.setup("Yellow", "Cell", 25);
    design.setup("Yellow", "Cell", 33);
    design.setup("Yellow", "Cell", 6);
    design.setup("Yellow", "Cell", 14);
    design.setup("Yellow", "Cell", 22);
    design.setup("Yellow", "Cell", 30);
    design.setup("Yellow", "Cell", 11);
    design.setup("Yellow", "Cell", 19);
    design.setup("Yellow", "Cell", 27);
    design.setup("Yellow", "P0", 63);
    design.setup("Yellow", "P7", 105);
    design.setup("Yellow", "P1", 67);
    design.setup("Yellow", "P6", 103);
    design.setup("Yellow", "P2", 65);
    design.setup("Yellow", "P4", 71);
    design.setup("Yellow", "P5", 101);
    design.setup("Yellow", "P3", 107);
    design.setup("Yellow", "P0", 54);
    design.setup("Yellow", "P7", 96);
    design.setup("Yellow", "P1", 58);
    design.setup("Yellow", "P6", 94);
    design.setup("Yellow", "P2", 56);
    design.setup("Yellow", "P4", 62);
    design.setup("Yellow", "P5", 92);
    design.setup("Yellow", "P3", 98);

}

Dagaz.View.loadImg( "BlueMark2", "images/bmark2.png");
Dagaz.View.loadImg( "YellowMark2", "images/ymark2.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlueP0", "Blue P0");
    view.defPiece("YellowP0", "Yellow P0");
    view.defPiece("BlueP1", "Blue P1");
    view.defPiece("YellowP1", "Yellow P1");
    view.defPiece("BlueP2", "Blue P2");
    view.defPiece("YellowP2", "Yellow P2");
    view.defPiece("BlueP3", "Blue P3");
    view.defPiece("YellowP3", "Yellow P3");
    view.defPiece("BlueP4", "Blue P4");
    view.defPiece("YellowP4", "Yellow P4");
    view.defPiece("BlueP5", "Blue P5");
    view.defPiece("YellowP5", "Yellow P5");
    view.defPiece("BlueP6", "Blue P6");
    view.defPiece("YellowP6", "Yellow P6");
    view.defPiece("BlueP7", "Blue P7");
    view.defPiece("YellowP7", "Yellow P7");
    view.defPiece("BlueCell", "Blue Cell");
    view.defPiece("YellowCell", "Yellow Cell");
    view.defPiece("BlueMark2", "Blue Mark2");
    view.defPiece("YellowMark2", "Yellow Mark2");
 
    view.defPosition("d1", 102, 83, 38, 66);
    view.defPosition("c1", 102, 149, 38, 66);
    view.defPosition("b1", 102, 215, 38, 66);
    view.defPosition("a1", 102, 281, 38, 66);
    view.defPosition("d2", 140, 83, 38, 66);
    view.defPosition("c2", 140, 149, 38, 66);
    view.defPosition("b2", 140, 215, 38, 66);
    view.defPosition("a2", 140, 281, 38, 66);
    view.defPosition("d3", 178, 83, 38, 66);
    view.defPosition("c3", 178, 149, 38, 66);
    view.defPosition("b3", 178, 215, 38, 66);
    view.defPosition("a3", 178, 281, 38, 66);
    view.defPosition("d4", 216, 83, 38, 66);
    view.defPosition("c4", 216, 149, 38, 66);
    view.defPosition("b4", 216, 215, 38, 66);
    view.defPosition("a4", 216, 281, 38, 66);
    view.defPosition("d5", 254, 83, 38, 66);
    view.defPosition("c5", 254, 149, 38, 66);
    view.defPosition("b5", 254, 215, 38, 66);
    view.defPosition("a5", 254, 281, 38, 66);
    view.defPosition("d6", 292, 83, 38, 66);
    view.defPosition("c6", 292, 149, 38, 66);
    view.defPosition("b6", 292, 215, 38, 66);
    view.defPosition("a6", 292, 281, 38, 66);
    view.defPosition("d7", 330, 83, 38, 66);
    view.defPosition("c7", 330, 149, 38, 66);
    view.defPosition("b7", 330, 215, 38, 66);
    view.defPosition("a7", 330, 281, 38, 66);
    view.defPosition("d8", 368, 83, 38, 66);
    view.defPosition("c8", 368, 149, 38, 66);
    view.defPosition("b8", 368, 215, 38, 66);
    view.defPosition("a8", 368, 281, 38, 66);
    view.defPosition("d9", 406, 83, 38, 66);
    view.defPosition("c9", 406, 149, 38, 66);
    view.defPosition("b9", 406, 215, 38, 66);
    view.defPosition("a9", 406, 281, 38, 66);
    view.defPosition("z1b", 28, 8, 38, 66);
    view.defPosition("y1b", 28, 74, 38, 66);
    view.defPosition("x1b", 28, 140, 38, 66);
    view.defPosition("z2b", 66, 8, 38, 66);
    view.defPosition("y2b", 66, 74, 38, 66);
    view.defPosition("x2b", 66, 140, 38, 66);
    view.defPosition("z3b", 104, 8, 38, 66);
    view.defPosition("y3b", 104, 74, 38, 66);
    view.defPosition("x3b", 104, 140, 38, 66);
    view.defPosition("z1t", 28, 8, 38, 66);
    view.defPosition("y1t", 28, 74, 38, 66);
    view.defPosition("x1t", 28, 140, 38, 66);
    view.defPosition("z2t", 66, 8, 38, 66);
    view.defPosition("y2t", 66, 74, 38, 66);
    view.defPosition("x2t", 66, 140, 38, 66);
    view.defPosition("z3t", 104, 8, 38, 66);
    view.defPosition("y3t", 104, 74, 38, 66);
    view.defPosition("x3t", 104, 140, 38, 66);
    view.defPosition("w1b", 28, 224, 38, 66);
    view.defPosition("v1b", 28, 290, 38, 66);
    view.defPosition("u1b", 28, 356, 38, 66);
    view.defPosition("w2b", 66, 224, 38, 66);
    view.defPosition("v2b", 66, 290, 38, 66);
    view.defPosition("u2b", 66, 356, 38, 66);
    view.defPosition("w3b", 104, 224, 38, 66);
    view.defPosition("v3b", 104, 290, 38, 66);
    view.defPosition("u3b", 104, 356, 38, 66);
    view.defPosition("w1t", 28, 224, 38, 66);
    view.defPosition("v1t", 28, 290, 38, 66);
    view.defPosition("u1t", 28, 356, 38, 66);
    view.defPosition("w2t", 66, 224, 38, 66);
    view.defPosition("v2t", 66, 290, 38, 66);
    view.defPosition("u2t", 66, 356, 38, 66);
    view.defPosition("w3t", 104, 224, 38, 66);
    view.defPosition("v3t", 104, 290, 38, 66);
    view.defPosition("u3t", 104, 356, 38, 66);
    view.defPosition("z11b", 404, 8, 38, 66);
    view.defPosition("y11b", 404, 74, 38, 66);
    view.defPosition("x11b", 404, 140, 38, 66);
    view.defPosition("z12b", 442, 8, 38, 66);
    view.defPosition("y12b", 442, 74, 38, 66);
    view.defPosition("x12b", 442, 140, 38, 66);
    view.defPosition("z13b", 480, 8, 38, 66);
    view.defPosition("y13b", 480, 74, 38, 66);
    view.defPosition("x13b", 480, 140, 38, 66);
    view.defPosition("z11t", 404, 8, 38, 66);
    view.defPosition("y11t", 404, 74, 38, 66);
    view.defPosition("x11t", 404, 140, 38, 66);
    view.defPosition("z12t", 442, 8, 38, 66);
    view.defPosition("y12t", 442, 74, 38, 66);
    view.defPosition("x12t", 442, 140, 38, 66);
    view.defPosition("z13t", 480, 8, 38, 66);
    view.defPosition("y13t", 480, 74, 38, 66);
    view.defPosition("x13t", 480, 140, 38, 66);
    view.defPosition("w11b", 404, 224, 38, 66);
    view.defPosition("v11b", 404, 290, 38, 66);
    view.defPosition("u11b", 404, 356, 38, 66);
    view.defPosition("w12b", 442, 224, 38, 66);
    view.defPosition("v12b", 442, 290, 38, 66);
    view.defPosition("u12b", 442, 356, 38, 66);
    view.defPosition("w13b", 480, 224, 38, 66);
    view.defPosition("v13b", 480, 290, 38, 66);
    view.defPosition("u13b", 480, 356, 38, 66);
    view.defPosition("w11t", 404, 224, 38, 66);
    view.defPosition("v11t", 404, 290, 38, 66);
    view.defPosition("u11t", 404, 356, 38, 66);
    view.defPosition("w12t", 442, 224, 38, 66);
    view.defPosition("v12t", 442, 290, 38, 66);
    view.defPosition("u12t", 442, 356, 38, 66);
    view.defPosition("w13t", 480, 224, 38, 66);
    view.defPosition("v13t", 480, 290, 38, 66);
    view.defPosition("u13t", 480, 356, 38, 66);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.setViewLayerCount( 2, [ 4*9]);			//	in-hand on separate layer (whatever size), so flipPos works properly
}
