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
    design.checkVersion("shared-pieces", "true");
//    design.checkVersion("dropzone-invariant", "true");
    design.checkVersion("dropzone-extension", "true");
    //	added after z2j conversion
    design.checkVersion("show-blink", "true");
    design.checkVersion("show-hints", "false");
    design.checkVersion("show-captures", "false");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("n");
    design.addDirection("nx");

    design.addPlayer("Blue", [1, 0, 3, 2, 4]);
    design.addPlayer("Yellow", [0, 1, 2, 3, 4]);
    design.addPlayer("Neutral", [0, 1, 2, 3, 4]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("C8", [0, 0, 0, 0, 0]);
    design.addPosition("B8", [0, 0, 0, 0, 0]);
    design.addPosition("A8", [0, 0, 0, 0, 0]);
    design.addPosition("a8", [0, 1, 0, 0, 0]);
    design.addPosition("b8", [-1, 0, 12, 0, 0]);
    design.addPosition("c8", [0, 0, 0, 0, 0]);
    design.addPosition("d8", [0, 0, 0, 0, 0]);
    design.addPosition("e8", [0, 1, 12, 0, 0]);
    design.addPosition("f8", [-1, 0, 0, 0, 0]);
    design.addPosition("g8", [0, 0, 0, 0, 0]);
    design.addPosition("h8", [0, 0, 0, 0, 0]);
    design.addPosition("i8", [0, 0, 0, 0, 0]);
    design.addPosition("C7", [0, 1, 12, 0, 0]);
    design.addPosition("B7", [-1, 0, 12, 0, 0]);
    design.addPosition("A7", [0, 0, 0, 0, 0]);
    design.addPosition("a7", [0, 0, 0, 0, 0]);
    design.addPosition("b7", [0, 1, 12, -12, 0]);
    design.addPosition("c7", [-1, 1, 12, 0, 0]);
    design.addPosition("d7", [-1, 1, 12, 0, 0]);
    design.addPosition("e7", [-1, 0, 12, -12, 0]);
    design.addPosition("f7", [0, 0, 0, 0, 0]);
    design.addPosition("g7", [0, 0, 0, 0, 0]);
    design.addPosition("h7", [0, 1, 12, 0, 0]);
    design.addPosition("i7", [-1, 0, 12, 0, 0]);
    design.addPosition("C6", [0, 1, 0, -12, 0]);
    design.addPosition("B6", [-1, 0, 0, -12, 0]);
    design.addPosition("A6", [0, 0, 0, 0, 0]);
    design.addPosition("a6", [0, 1, 12, 0, 0]);
    design.addPosition("b6", [-1, 1, 12, -12, 1]);
    design.addPosition("c6", [-1, 1, 12, -12, 1]);
    design.addPosition("d6", [-1, 1, 12, -12, 1]);
    design.addPosition("e6", [-1, 1, 12, -12, 0]);
    design.addPosition("f6", [-1, 0, 12, 0, 0]);
    design.addPosition("g6", [0, 0, 0, 0, 0]);
    design.addPosition("h6", [0, 1, 0, -12, 0]);
    design.addPosition("i6", [-1, 0, 0, -12, 0]);
    design.addPosition("C5", [0, 0, 0, 0, 0]);
    design.addPosition("B5", [0, 0, 0, 0, 0]);
    design.addPosition("A5", [0, 1, 12, 0, 0]);
    design.addPosition("a5", [-1, 1, 12, -12, 1]);
    design.addPosition("b5", [-1, 1, 12, -12, 1]);
    design.addPosition("c5", [-1, 1, 12, -12, 1]);
    design.addPosition("d5", [-1, 1, 12, -12, 1]);
    design.addPosition("e5", [-1, 1, 12, -12, 1]);
    design.addPosition("f5", [-1, 1, 12, -12, -16]);
    design.addPosition("g5", [-1, 0, 12, 0, 0]);
    design.addPosition("h5", [0, 0, 0, 0, 0]);
    design.addPosition("i5", [0, 0, 0, 0, 0]);
    design.addPosition("C4", [0, 1, 12, 0, 0]);
    design.addPosition("B4", [-1, 1, 12, 0, 0]);
    design.addPosition("A4", [-1, 1, 12, -12, 0]);
    design.addPosition("a4", [-1, 1, 12, -12, 1]);
    design.addPosition("b4", [-1, 1, 12, -12, 1]);
    design.addPosition("c4", [-1, 1, 12, -12, 1]);
    design.addPosition("d4", [-1, 1, 12, -12, 1]);
    design.addPosition("e4", [-1, 1, 12, -12, 1]);
    design.addPosition("f4", [-1, 1, 12, -12, -17]);
    design.addPosition("g4", [-1, 1, 12, -12, 0]);
    design.addPosition("h4", [-1, 1, 12, 0, 0]);
    design.addPosition("i4", [-1, 0, 12, 0, 0]);
    design.addPosition("C3", [0, 1, 0, -12, 0]);
    design.addPosition("B3", [-1, 1, 0, -12, 0]);
    design.addPosition("A3", [-1, 1, 12, -12, 0]);
    design.addPosition("a3", [-1, 1, 12, -12, 1]);
    design.addPosition("b3", [-1, 1, 12, -12, 1]);
    design.addPosition("c3", [-1, 1, 12, -12, 1]);
    design.addPosition("d3", [-1, 1, 12, -12, 1]);
    design.addPosition("e3", [-1, 1, 12, -12, 1]);
    design.addPosition("f3", [-1, 1, 12, -12, -17]);
    design.addPosition("g3", [-1, 1, 12, -12, 0]);
    design.addPosition("h3", [-1, 1, 0, -12, 0]);
    design.addPosition("i3", [-1, 0, 0, -12, 0]);
    design.addPosition("C2", [0, 0, 0, 0, 0]);
    design.addPosition("B2", [0, 0, 0, 0, 0]);
    design.addPosition("A2", [0, 1, 0, -12, 0]);
    design.addPosition("a2", [-1, 1, 12, -12, 1]);
    design.addPosition("b2", [-1, 1, 12, -12, 1]);
    design.addPosition("c2", [-1, 1, 12, -12, 1]);
    design.addPosition("d2", [-1, 1, 12, -12, 1]);
    design.addPosition("e2", [-1, 1, 12, -12, 1]);
    design.addPosition("f2", [-1, 1, 12, -12, -17]);
    design.addPosition("g2", [-1, 0, 0, -12, 0]);
    design.addPosition("h2", [0, 0, 0, 0, 0]);
    design.addPosition("i2", [0, 0, 0, 0, 0]);
    design.addPosition("C1", [0, 1, 12, 0, 0]);
    design.addPosition("B1", [-1, 0, 12, 0, 0]);
    design.addPosition("A1", [0, 0, 0, 0, 0]);
    design.addPosition("a1", [0, 1, 0, -12, 0]);
    design.addPosition("b1", [-1, 1, 12, -12, 1]);
    design.addPosition("c1", [-1, 1, 12, -12, 1]);
    design.addPosition("d1", [-1, 1, 12, -12, 1]);
    design.addPosition("e1", [-1, 1, 12, -12, -16]);
    design.addPosition("f1", [-1, 0, 0, -12, 0]);
    design.addPosition("g1", [0, 0, 0, 0, 0]);
    design.addPosition("h1", [0, 1, 12, 0, 0]);
    design.addPosition("i1", [-1, 0, 12, 0, 0]);
    design.addPosition("C91", [0, 1, 0, -12, 0]);
    design.addPosition("B91", [-1, 0, 0, -12, 0]);
    design.addPosition("A91", [0, 0, 0, 0, 0]);
    design.addPosition("a91", [0, 0, 0, 0, 0]);
    design.addPosition("b91", [0, 1, 12, -12, 0]);
    design.addPosition("c91", [-1, 1, 0, -12, 0]);
    design.addPosition("d91", [-1, 1, 0, -12, 0]);
    design.addPosition("e91", [-1, 0, 12, -12, 0]);
    design.addPosition("f91", [0, 0, 0, 0, 0]);
    design.addPosition("g91", [0, 0, 0, 0, 0]);
    design.addPosition("h91", [0, 1, 0, -12, 0]);
    design.addPosition("i91", [-1, 0, 0, -12, 0]);
    design.addPosition("C92", [0, 0, 0, 0, 0]);
    design.addPosition("B92", [0, 0, 0, 0, 0]);
    design.addPosition("A92", [0, 0, 0, 0, 0]);
    design.addPosition("a92", [0, 1, 0, 0, 0]);
    design.addPosition("b92", [-1, 0, 0, -12, 0]);
    design.addPosition("c92", [0, 0, 0, 0, 0]);
    design.addPosition("d92", [0, 0, 0, 0, 0]);
    design.addPosition("e92", [0, 1, 0, -12, 0]);
    design.addPosition("f92", [-1, 0, 0, 0, 0]);
    design.addPosition("g92", [0, 0, 0, 0, 0]);
    design.addPosition("h92", [0, 0, 0, 0, 0]);
    design.addPosition("i92", [0, 0, 0, 0, 0]);

    design.addZone("border-zone", 1, [16, 17, 18, 19, 27, 32, 38, 45, 50, 57, 62, 69, 74, 81, 87, 92, 100, 101, 102, 103]);
    design.addZone("border-zone", 2, [16, 17, 18, 19, 27, 32, 38, 45, 50, 57, 62, 69, 74, 81, 87, 92, 100, 101, 102, 103]);
    design.addZone("play-zone", 1, [28, 29, 30, 31, 39, 40, 41, 42, 43, 44, 51, 52, 53, 54, 55, 56, 63, 64, 65, 66, 67, 68, 75, 76, 77, 78, 79, 80, 88, 89, 90, 91]);
    design.addZone("play-zone", 2, [28, 29, 30, 31, 39, 40, 41, 42, 43, 44, 51, 52, 53, 54, 55, 56, 63, 64, 65, 66, 67, 68, 75, 76, 77, 78, 79, 80, 88, 89, 90, 91]);
    design.addZone("in-hand-zone", 1, [3, 4, 12, 13, 24, 25, 48, 49, 60, 61, 84, 85, 96, 97, 111, 112]);
    design.addZone("in-hand-zone", 2, [7, 8, 22, 23, 34, 35, 58, 59, 70, 71, 94, 95, 106, 107, 115, 116]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.IN_ZONE,	2);	// in-hand-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	21);	// position
    design.addCommand(0, ZRF.PARAM,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	11);
    design.addCommand(0, ZRF.LITERAL,	33);	// Cell
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.JUMP,	-12);
    design.addCommand(0, ZRF.FUNCTION,	28);	// end


    design.addPiece("P0", 0);
    design.addMove(0, 0, [88, 1, 4], 0);

    design.addPiece("P1", 1);
    design.addMove(1, 0, [88, 1, 4], 0);

    design.addPiece("P2", 2);
    design.addMove(2, 0, [88, 1, 4], 0);

    design.addPiece("P3", 3);
    design.addMove(3, 0, [88, 1, 4], 0);

    design.addPiece("P4", 4);
    design.addMove(4, 0, [88, 1, 4], 0);

    design.addPiece("P5", 5);
    design.addMove(5, 0, [88, 1, 4], 0);

    design.addPiece("P6", 6);
    design.addMove(6, 0, [88, 1, 4], 0);

    design.addPiece("P7", 7);
    design.addMove(7, 0, [88, 1, 4], 0);

    design.addPiece("P8", 8);
    design.addMove(8, 0, [88, 1, 4], 0);

    design.addPiece("P9", 9);
    design.addMove(9, 0, [88, 1, 4], 0);

    design.addPiece("P10", 10);
    design.addMove(10, 0, [88, 1, 4], 0);

    design.addPiece("P11", 11);
    design.addMove(11, 0, [88, 1, 4], 0);

    design.addPiece("P12", 12);
    design.addMove(12, 0, [88, 1, 4], 0);

    design.addPiece("P13", 13);
    design.addMove(13, 0, [88, 1, 4], 0);

    design.addPiece("P14", 14);
    design.addMove(14, 0, [88, 1, 4], 0);

    design.addPiece("P15", 15);
    design.addMove(15, 0, [88, 1, 4], 0);

    design.addPiece("Z0", 16);

    design.addPiece("Z1", 17);

    design.addPiece("Z2", 18);

    design.addPiece("Z3", 19);

    design.addPiece("Z4", 20);

    design.addPiece("Z5", 21);

    design.addPiece("Z6", 22);

    design.addPiece("Z7", 23);

    design.addPiece("Z8", 24);

    design.addPiece("Z9", 25);

    design.addPiece("Z10", 26);

    design.addPiece("Z11", 27);

    design.addPiece("Z12", 28);

    design.addPiece("Z13", 29);

    design.addPiece("Z14", 30);

    design.addPiece("Z15", 31);

    design.addPiece("Pieces", 32);

    design.addPiece("Cell", 33);

    design.setup("Blue", "P15", 3);
    design.setup("Blue", "P10", 4);
    design.setup("Blue", "P14", 12);
    design.setup("Blue", "P7", 13);
    design.setup("Blue", "P13", 24);
    design.setup("Blue", "P11", 25);
    design.setup("Blue", "P12", 48);
    design.setup("Blue", "P6", 49);
    design.setup("Blue", "P9", 60);
    design.setup("Blue", "P3", 61);
    design.setup("Blue", "P2", 84);
    design.setup("Blue", "P1", 85);
    design.setup("Blue", "P4", 96);
    design.setup("Blue", "P8", 97);
    design.setup("Blue", "P0", 111);
    design.setup("Blue", "P5", 112);
/*
    design.setup("Blue", "Z4", 16);
    design.setup("Blue", "Z4", 17);
    design.setup("Blue", "Z4", 18);
    design.setup("Blue", "Z4", 19);
    design.setup("Blue", "Z12", 27);
    design.setup("Blue", "Z6", 32);
    design.setup("Blue", "Z8", 38);
    design.setup("Blue", "Z2", 45);
    design.setup("Blue", "Z8", 50);
    design.setup("Blue", "Z2", 57);
    design.setup("Blue", "Z8", 62);
    design.setup("Blue", "Z2", 69);
    design.setup("Blue", "Z8", 74);
    design.setup("Blue", "Z2", 81);
    design.setup("Blue", "Z9", 87);
    design.setup("Blue", "Z3", 92);
    design.setup("Blue", "Z1", 100);
    design.setup("Blue", "Z1", 101);
    design.setup("Blue", "Z1", 102);
    design.setup("Blue", "Z1", 103);
*/
    design.setup("Yellow", "P10", 7);
    design.setup("Yellow", "P15", 8);
    design.setup("Yellow", "P13", 22);
    design.setup("Yellow", "P14", 23);
    design.setup("Yellow", "P11", 34);
    design.setup("Yellow", "P7", 35);
    design.setup("Yellow", "P12", 58);
    design.setup("Yellow", "P6", 59);
    design.setup("Yellow", "P9", 70);
    design.setup("Yellow", "P3", 71);
    design.setup("Yellow", "P1", 94);
    design.setup("Yellow", "P8", 95);
    design.setup("Yellow", "P2", 106);
    design.setup("Yellow", "P4", 107);
    design.setup("Yellow", "P5", 115);
    design.setup("Yellow", "P0", 116);
    design.setup("Neutral", "Cell", 28);
    design.setup("Neutral", "Cell", 29);
    design.setup("Neutral", "Cell", 30);
    design.setup("Neutral", "Cell", 31);
    design.setup("Neutral", "Cell", 39);
    design.setup("Neutral", "Cell", 40);
    design.setup("Neutral", "Cell", 41);
    design.setup("Neutral", "Cell", 42);
    design.setup("Neutral", "Cell", 43);
    design.setup("Neutral", "Cell", 44);
    design.setup("Neutral", "Cell", 51);
    design.setup("Neutral", "Cell", 52);
    design.setup("Neutral", "Cell", 53);
    design.setup("Neutral", "Cell", 54);
    design.setup("Neutral", "Cell", 55);
    design.setup("Neutral", "Cell", 56);
    design.setup("Neutral", "Cell", 63);
    design.setup("Neutral", "Cell", 64);
    design.setup("Neutral", "Cell", 65);
    design.setup("Neutral", "Cell", 66);
    design.setup("Neutral", "Cell", 67);
    design.setup("Neutral", "Cell", 68);
    design.setup("Neutral", "Cell", 75);
    design.setup("Neutral", "Cell", 76);
    design.setup("Neutral", "Cell", 77);
    design.setup("Neutral", "Cell", 78);
    design.setup("Neutral", "Cell", 79);
    design.setup("Neutral", "Cell", 80);
    design.setup("Neutral", "Cell", 88);
    design.setup("Neutral", "Cell", 89);
    design.setup("Neutral", "Cell", 90);
    design.setup("Neutral", "Cell", 91);

}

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
    view.defPiece("BlueP8", "Blue P8");
    view.defPiece("YellowP8", "Yellow P8");
    view.defPiece("BlueP9", "Blue P9");
    view.defPiece("YellowP9", "Yellow P9");
    view.defPiece("BlueP10", "Blue P10");
    view.defPiece("YellowP10", "Yellow P10");
    view.defPiece("BlueP11", "Blue P11");
    view.defPiece("YellowP11", "Yellow P11");
    view.defPiece("BlueP12", "Blue P12");
    view.defPiece("YellowP12", "Yellow P12");
    view.defPiece("BlueP13", "Blue P13");
    view.defPiece("YellowP13", "Yellow P13");
    view.defPiece("BlueP14", "Blue P14");
    view.defPiece("YellowP14", "Yellow P14");
    view.defPiece("BlueP15", "Blue P15");
    view.defPiece("YellowP15", "Yellow P15");
    view.defPiece("BlueZ0", "Blue Z0");
    view.defPiece("YellowZ0", "Yellow Z0");
    view.defPiece("BlueZ1", "Blue Z1");
    view.defPiece("YellowZ1", "Yellow Z1");
    view.defPiece("BlueZ2", "Blue Z2");
    view.defPiece("YellowZ2", "Yellow Z2");
    view.defPiece("BlueZ3", "Blue Z3");
    view.defPiece("YellowZ3", "Yellow Z3");
    view.defPiece("BlueZ4", "Blue Z4");
    view.defPiece("YellowZ4", "Yellow Z4");
    view.defPiece("BlueZ5", "Blue Z5");
    view.defPiece("YellowZ5", "Yellow Z5");
    view.defPiece("BlueZ6", "Blue Z6");
    view.defPiece("YellowZ6", "Yellow Z6");
    view.defPiece("BlueZ7", "Blue Z7");
    view.defPiece("YellowZ7", "Yellow Z7");
    view.defPiece("BlueZ8", "Blue Z8");
    view.defPiece("YellowZ8", "Yellow Z8");
    view.defPiece("BlueZ9", "Blue Z9");
    view.defPiece("YellowZ9", "Yellow Z9");
    view.defPiece("BlueZ10", "Blue Z10");
    view.defPiece("YellowZ10", "Yellow Z10");
    view.defPiece("BlueZ11", "Blue Z11");
    view.defPiece("YellowZ11", "Yellow Z11");
    view.defPiece("BlueZ12", "Blue Z12");
    view.defPiece("YellowZ12", "Yellow Z12");
    view.defPiece("BlueZ13", "Blue Z13");
    view.defPiece("YellowZ13", "Yellow Z13");
    view.defPiece("BlueZ14", "Blue Z14");
    view.defPiece("YellowZ14", "Yellow Z14");
    view.defPiece("BlueZ15", "Blue Z15");
    view.defPiece("YellowZ15", "Yellow Z15");
    view.defPiece("BluePieces", "Blue Pieces");
    view.defPiece("YellowPieces", "Yellow Pieces");
    view.defPiece("NeutralCell", "Neutral Cell");
 
    view.defPosition("C8", 15, 15, 40, 40);
    view.defPosition("B8", 55, 15, 40, 40);
    view.defPosition("A8", 95, 15, 40, 40);
    view.defPosition("a8", 135, 15, 40, 40);
    view.defPosition("b8", 175, 15, 40, 40);
    view.defPosition("c8", 215, 15, 40, 40);
    view.defPosition("d8", 255, 15, 40, 40);
    view.defPosition("e8", 295, 15, 40, 40);
    view.defPosition("f8", 335, 15, 40, 40);
    view.defPosition("g8", 375, 15, 40, 40);
    view.defPosition("h8", 415, 15, 40, 40);
    view.defPosition("i8", 455, 15, 40, 40);
    view.defPosition("C7", 15, 55, 40, 40);
    view.defPosition("B7", 55, 55, 40, 40);
    view.defPosition("A7", 95, 55, 40, 40);
    view.defPosition("a7", 135, 55, 40, 40);
    view.defPosition("b7", 175, 55, 40, 40);
    view.defPosition("c7", 215, 55, 40, 40);
    view.defPosition("d7", 255, 55, 40, 40);
    view.defPosition("e7", 295, 55, 40, 40);
    view.defPosition("f7", 335, 55, 40, 40);
    view.defPosition("g7", 375, 55, 40, 40);
    view.defPosition("h7", 415, 55, 40, 40);
    view.defPosition("i7", 455, 55, 40, 40);
    view.defPosition("C6", 15, 95, 40, 40);
    view.defPosition("B6", 55, 95, 40, 40);
    view.defPosition("A6", 95, 95, 40, 40);
    view.defPosition("a6", 135, 95, 40, 40);
    view.defPosition("b6", 175, 95, 40, 40);
    view.defPosition("c6", 215, 95, 40, 40);
    view.defPosition("d6", 255, 95, 40, 40);
    view.defPosition("e6", 295, 95, 40, 40);
    view.defPosition("f6", 335, 95, 40, 40);
    view.defPosition("g6", 375, 95, 40, 40);
    view.defPosition("h6", 415, 95, 40, 40);
    view.defPosition("i6", 455, 95, 40, 40);
    view.defPosition("C5", 15, 135, 40, 40);
    view.defPosition("B5", 55, 135, 40, 40);
    view.defPosition("A5", 95, 135, 40, 40);
    view.defPosition("a5", 135, 135, 40, 40);
    view.defPosition("b5", 175, 135, 40, 40);
    view.defPosition("c5", 215, 135, 40, 40);
    view.defPosition("d5", 255, 135, 40, 40);
    view.defPosition("e5", 295, 135, 40, 40);
    view.defPosition("f5", 335, 135, 40, 40);
    view.defPosition("g5", 375, 135, 40, 40);
    view.defPosition("h5", 415, 135, 40, 40);
    view.defPosition("i5", 455, 135, 40, 40);
    view.defPosition("C4", 15, 175, 40, 40);
    view.defPosition("B4", 55, 175, 40, 40);
    view.defPosition("A4", 95, 175, 40, 40);
    view.defPosition("a4", 135, 175, 40, 40);
    view.defPosition("b4", 175, 175, 40, 40);
    view.defPosition("c4", 215, 175, 40, 40);
    view.defPosition("d4", 255, 175, 40, 40);
    view.defPosition("e4", 295, 175, 40, 40);
    view.defPosition("f4", 335, 175, 40, 40);
    view.defPosition("g4", 375, 175, 40, 40);
    view.defPosition("h4", 415, 175, 40, 40);
    view.defPosition("i4", 455, 175, 40, 40);
    view.defPosition("C3", 15, 215, 40, 40);
    view.defPosition("B3", 55, 215, 40, 40);
    view.defPosition("A3", 95, 215, 40, 40);
    view.defPosition("a3", 135, 215, 40, 40);
    view.defPosition("b3", 175, 215, 40, 40);
    view.defPosition("c3", 215, 215, 40, 40);
    view.defPosition("d3", 255, 215, 40, 40);
    view.defPosition("e3", 295, 215, 40, 40);
    view.defPosition("f3", 335, 215, 40, 40);
    view.defPosition("g3", 375, 215, 40, 40);
    view.defPosition("h3", 415, 215, 40, 40);
    view.defPosition("i3", 455, 215, 40, 40);
    view.defPosition("C2", 15, 255, 40, 40);
    view.defPosition("B2", 55, 255, 40, 40);
    view.defPosition("A2", 95, 255, 40, 40);
    view.defPosition("a2", 135, 255, 40, 40);
    view.defPosition("b2", 175, 255, 40, 40);
    view.defPosition("c2", 215, 255, 40, 40);
    view.defPosition("d2", 255, 255, 40, 40);
    view.defPosition("e2", 295, 255, 40, 40);
    view.defPosition("f2", 335, 255, 40, 40);
    view.defPosition("g2", 375, 255, 40, 40);
    view.defPosition("h2", 415, 255, 40, 40);
    view.defPosition("i2", 455, 255, 40, 40);
    view.defPosition("C1", 15, 295, 40, 40);
    view.defPosition("B1", 55, 295, 40, 40);
    view.defPosition("A1", 95, 295, 40, 40);
    view.defPosition("a1", 135, 295, 40, 40);
    view.defPosition("b1", 175, 295, 40, 40);
    view.defPosition("c1", 215, 295, 40, 40);
    view.defPosition("d1", 255, 295, 40, 40);
    view.defPosition("e1", 295, 295, 40, 40);
    view.defPosition("f1", 335, 295, 40, 40);
    view.defPosition("g1", 375, 295, 40, 40);
    view.defPosition("h1", 415, 295, 40, 40);
    view.defPosition("i1", 455, 295, 40, 40);
    view.defPosition("C91", 15, 335, 40, 40);
    view.defPosition("B91", 55, 335, 40, 40);
    view.defPosition("A91", 95, 335, 40, 40);
    view.defPosition("a91", 135, 335, 40, 40);
    view.defPosition("b91", 175, 335, 40, 40);
    view.defPosition("c91", 215, 335, 40, 40);
    view.defPosition("d91", 255, 335, 40, 40);
    view.defPosition("e91", 295, 335, 40, 40);
    view.defPosition("f91", 335, 335, 40, 40);
    view.defPosition("g91", 375, 335, 40, 40);
    view.defPosition("h91", 415, 335, 40, 40);
    view.defPosition("i91", 455, 335, 40, 40);
    view.defPosition("C92", 15, 375, 40, 40);
    view.defPosition("B92", 55, 375, 40, 40);
    view.defPosition("A92", 95, 375, 40, 40);
    view.defPosition("a92", 135, 375, 40, 40);
    view.defPosition("b92", 175, 375, 40, 40);
    view.defPosition("c92", 215, 375, 40, 40);
    view.defPosition("d92", 255, 375, 40, 40);
    view.defPosition("e92", 295, 375, 40, 40);
    view.defPosition("f92", 335, 375, 40, 40);
    view.defPosition("g92", 375, 375, 40, 40);
    view.defPosition("h92", 415, 375, 40, 40);
    view.defPosition("i92", 455, 375, 40, 40);
	
	var viewExt = Dagaz.View.getViewExt( view);
	viewExt.defFlipBoard("FlipBoard");
	viewExt.setPiece4ToMove( "P15");
}
