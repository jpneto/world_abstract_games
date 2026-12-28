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
    design.checkVersion("smart-moves", "false");
    design.checkVersion("come-together-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [0, 1, 2, 3, 4, 5, 6, 7]);
    design.addTurn(1);
    design.addTurn(2);


    design.addPosition("a10", [0, 1, 10, 0, 0, 11, 0, 0]);
    design.addPosition("b10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("c10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("d10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("e10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("f10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("g10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("h10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("i10", [-1, 1, 10, 0, 0, 11, 9, 0]);
    design.addPosition("j10", [-1, 0, 10, 0, 0, 0, 9, 0]);
    design.addPosition("a9", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i9", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j9", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a8", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i8", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j8", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a7", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i7", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j7", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a6", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i6", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j6", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a5", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i5", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j5", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a4", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i4", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j4", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a3", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i3", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j3", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a2", [0, 1, 10, -9, -10, 11, 0, 0]);
    design.addPosition("b2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("c2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("d2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("e2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("f2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("g2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("h2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("i2", [-1, 1, 10, -9, -10, 11, 9, -11]);
    design.addPosition("j2", [-1, 0, 10, 0, -10, 0, 9, -11]);
    design.addPosition("a1", [0, 1, 0, -9, -10, 0, 0, 0]);
    design.addPosition("b1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("c1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("d1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("e1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("f1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("g1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("h1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("i1", [-1, 1, 0, -9, -10, 0, 0, -11]);
    design.addPosition("j1", [-1, 0, 0, 0, -10, 0, 0, -11]);

	Dagaz.Model.addPopupPositions( design, [0, 0, 0, 0, 0, 0, 0, 0]);


    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FORK,	3);
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end


    design.addPiece("Man", 0);
    design.addMove(0, 0, [4, 4, 4, 4, 4], 0);
    design.addMove(0, 0, [2, 2, 2, 2, 2], 0);
    design.addMove(0, 0, [1, 1, 1, 1, 1], 0);
    design.addMove(0, 0, [0, 0, 0, 0, 0], 0);
    design.addMove(0, 0, [7, 7, 7, 7, 7], 1);
    design.addMove(0, 0, [6, 6, 6, 6, 6], 1);
    design.addMove(0, 0, [3, 3, 3, 3, 3], 1);
    design.addMove(0, 0, [5, 5, 5, 5, 5], 1);

    design.addPiece("Stacks", 1);

    design.setup("White", "Man", 0);
    design.setup("White", "Man", 2);
    design.setup("White", "Man", 4);
    design.setup("White", "Man", 6);
    design.setup("White", "Man", 8);
    design.setup("White", "Man", 11);
    design.setup("White", "Man", 13);
    design.setup("White", "Man", 15);
    design.setup("White", "Man", 17);
    design.setup("White", "Man", 19);
    design.setup("White", "Man", 20);
    design.setup("White", "Man", 22);
    design.setup("White", "Man", 24);
    design.setup("White", "Man", 26);
    design.setup("White", "Man", 28);
    design.setup("White", "Man", 31);
    design.setup("White", "Man", 33);
    design.setup("White", "Man", 35);
    design.setup("White", "Man", 37);
    design.setup("White", "Man", 39);
    design.setup("White", "Man", 40);
    design.setup("White", "Man", 42);
    design.setup("White", "Man", 44);
    design.setup("White", "Man", 46);
    design.setup("White", "Man", 48);
    design.setup("White", "Man", 51);
    design.setup("White", "Man", 53);
    design.setup("White", "Man", 55);
    design.setup("White", "Man", 57);
    design.setup("White", "Man", 59);
    design.setup("White", "Man", 60);
    design.setup("White", "Man", 62);
    design.setup("White", "Man", 64);
    design.setup("White", "Man", 66);
    design.setup("White", "Man", 68);
    design.setup("White", "Man", 71);
    design.setup("White", "Man", 73);
    design.setup("White", "Man", 75);
    design.setup("White", "Man", 77);
    design.setup("White", "Man", 79);
    design.setup("White", "Man", 80);
    design.setup("White", "Man", 82);
    design.setup("White", "Man", 84);
    design.setup("White", "Man", 86);
    design.setup("White", "Man", 88);
    design.setup("White", "Man", 91);
    design.setup("White", "Man", 93);
    design.setup("White", "Man", 95);
    design.setup("White", "Man", 97);
    design.setup("White", "Man", 99);
    design.setup("Black", "Man", 1);
    design.setup("Black", "Man", 3);
    design.setup("Black", "Man", 5);
    design.setup("Black", "Man", 7);
    design.setup("Black", "Man", 9);
    design.setup("Black", "Man", 10);
    design.setup("Black", "Man", 12);
    design.setup("Black", "Man", 14);
    design.setup("Black", "Man", 16);
    design.setup("Black", "Man", 18);
    design.setup("Black", "Man", 21);
    design.setup("Black", "Man", 23);
    design.setup("Black", "Man", 25);
    design.setup("Black", "Man", 27);
    design.setup("Black", "Man", 29);
    design.setup("Black", "Man", 30);
    design.setup("Black", "Man", 32);
    design.setup("Black", "Man", 34);
    design.setup("Black", "Man", 36);
    design.setup("Black", "Man", 38);
    design.setup("Black", "Man", 41);
    design.setup("Black", "Man", 43);
    design.setup("Black", "Man", 45);
    design.setup("Black", "Man", 47);
    design.setup("Black", "Man", 49);
    design.setup("Black", "Man", 50);
    design.setup("Black", "Man", 52);
    design.setup("Black", "Man", 54);
    design.setup("Black", "Man", 56);
    design.setup("Black", "Man", 58);
    design.setup("Black", "Man", 61);
    design.setup("Black", "Man", 63);
    design.setup("Black", "Man", 65);
    design.setup("Black", "Man", 67);
    design.setup("Black", "Man", 69);
    design.setup("Black", "Man", 70);
    design.setup("Black", "Man", 72);
    design.setup("Black", "Man", 74);
    design.setup("Black", "Man", 76);
    design.setup("Black", "Man", 78);
    design.setup("Black", "Man", 81);
    design.setup("Black", "Man", 83);
    design.setup("Black", "Man", 85);
    design.setup("Black", "Man", 87);
    design.setup("Black", "Man", 89);
    design.setup("Black", "Man", 90);
    design.setup("Black", "Man", 92);
    design.setup("Black", "Man", 94);
    design.setup("Black", "Man", 96);
    design.setup("Black", "Man", 98);

}

Dagaz.View.loadImg( "LastMovedMarker", "images/10x10/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("WhiteMan", "White Man");
    view.defPiece("BlackMan", "Black Man");
    view.defPiece("WhiteStacks", "White Stacks");
    view.defPiece("BlackStacks", "Black Stacks");
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("a10", 20, 12, 40, 40);
    view.defPosition("b10", 60, 12, 40, 40);
    view.defPosition("c10", 100, 12, 40, 40);
    view.defPosition("d10", 140, 12, 40, 40);
    view.defPosition("e10", 180, 12, 40, 40);
    view.defPosition("f10", 220, 12, 40, 40);
    view.defPosition("g10", 260, 12, 40, 40);
    view.defPosition("h10", 300, 12, 40, 40);
    view.defPosition("i10", 340, 12, 40, 40);
    view.defPosition("j10", 380, 12, 40, 40);
    view.defPosition("a9", 20, 52, 40, 40);
    view.defPosition("b9", 60, 52, 40, 40);
    view.defPosition("c9", 100, 52, 40, 40);
    view.defPosition("d9", 140, 52, 40, 40);
    view.defPosition("e9", 180, 52, 40, 40);
    view.defPosition("f9", 220, 52, 40, 40);
    view.defPosition("g9", 260, 52, 40, 40);
    view.defPosition("h9", 300, 52, 40, 40);
    view.defPosition("i9", 340, 52, 40, 40);
    view.defPosition("j9", 380, 52, 40, 40);
    view.defPosition("a8", 20, 92, 40, 40);
    view.defPosition("b8", 60, 92, 40, 40);
    view.defPosition("c8", 100, 92, 40, 40);
    view.defPosition("d8", 140, 92, 40, 40);
    view.defPosition("e8", 180, 92, 40, 40);
    view.defPosition("f8", 220, 92, 40, 40);
    view.defPosition("g8", 260, 92, 40, 40);
    view.defPosition("h8", 300, 92, 40, 40);
    view.defPosition("i8", 340, 92, 40, 40);
    view.defPosition("j8", 380, 92, 40, 40);
    view.defPosition("a7", 20, 132, 40, 40);
    view.defPosition("b7", 60, 132, 40, 40);
    view.defPosition("c7", 100, 132, 40, 40);
    view.defPosition("d7", 140, 132, 40, 40);
    view.defPosition("e7", 180, 132, 40, 40);
    view.defPosition("f7", 220, 132, 40, 40);
    view.defPosition("g7", 260, 132, 40, 40);
    view.defPosition("h7", 300, 132, 40, 40);
    view.defPosition("i7", 340, 132, 40, 40);
    view.defPosition("j7", 380, 132, 40, 40);
    view.defPosition("a6", 20, 172, 40, 40);
    view.defPosition("b6", 60, 172, 40, 40);
    view.defPosition("c6", 100, 172, 40, 40);
    view.defPosition("d6", 140, 172, 40, 40);
    view.defPosition("e6", 180, 172, 40, 40);
    view.defPosition("f6", 220, 172, 40, 40);
    view.defPosition("g6", 260, 172, 40, 40);
    view.defPosition("h6", 300, 172, 40, 40);
    view.defPosition("i6", 340, 172, 40, 40);
    view.defPosition("j6", 380, 172, 40, 40);
    view.defPosition("a5", 20, 212, 40, 40);
    view.defPosition("b5", 60, 212, 40, 40);
    view.defPosition("c5", 100, 212, 40, 40);
    view.defPosition("d5", 140, 212, 40, 40);
    view.defPosition("e5", 180, 212, 40, 40);
    view.defPosition("f5", 220, 212, 40, 40);
    view.defPosition("g5", 260, 212, 40, 40);
    view.defPosition("h5", 300, 212, 40, 40);
    view.defPosition("i5", 340, 212, 40, 40);
    view.defPosition("j5", 380, 212, 40, 40);
    view.defPosition("a4", 20, 252, 40, 40);
    view.defPosition("b4", 60, 252, 40, 40);
    view.defPosition("c4", 100, 252, 40, 40);
    view.defPosition("d4", 140, 252, 40, 40);
    view.defPosition("e4", 180, 252, 40, 40);
    view.defPosition("f4", 220, 252, 40, 40);
    view.defPosition("g4", 260, 252, 40, 40);
    view.defPosition("h4", 300, 252, 40, 40);
    view.defPosition("i4", 340, 252, 40, 40);
    view.defPosition("j4", 380, 252, 40, 40);
    view.defPosition("a3", 20, 292, 40, 40);
    view.defPosition("b3", 60, 292, 40, 40);
    view.defPosition("c3", 100, 292, 40, 40);
    view.defPosition("d3", 140, 292, 40, 40);
    view.defPosition("e3", 180, 292, 40, 40);
    view.defPosition("f3", 220, 292, 40, 40);
    view.defPosition("g3", 260, 292, 40, 40);
    view.defPosition("h3", 300, 292, 40, 40);
    view.defPosition("i3", 340, 292, 40, 40);
    view.defPosition("j3", 380, 292, 40, 40);
    view.defPosition("a2", 20, 332, 40, 40);
    view.defPosition("b2", 60, 332, 40, 40);
    view.defPosition("c2", 100, 332, 40, 40);
    view.defPosition("d2", 140, 332, 40, 40);
    view.defPosition("e2", 180, 332, 40, 40);
    view.defPosition("f2", 220, 332, 40, 40);
    view.defPosition("g2", 260, 332, 40, 40);
    view.defPosition("h2", 300, 332, 40, 40);
    view.defPosition("i2", 340, 332, 40, 40);
    view.defPosition("j2", 380, 332, 40, 40);
    view.defPosition("a1", 20, 372, 40, 40);
    view.defPosition("b1", 60, 372, 40, 40);
    view.defPosition("c1", 100, 372, 40, 40);
    view.defPosition("d1", 140, 372, 40, 40);
    view.defPosition("e1", 180, 372, 40, 40);
    view.defPosition("f1", 220, 372, 40, 40);
    view.defPosition("g1", 260, 372, 40, 40);
    view.defPosition("h1", 300, 372, 40, 40);
    view.defPosition("i1", 340, 372, 40, 40);
    view.defPosition("j1", 380, 372, 40, 40);

	Dagaz.Model.defPopups( view);
}
