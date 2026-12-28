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
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "false");
    design.checkVersion("lifeline-invariant", "true");
    design.checkVersion("ko", "immediate");

    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("nw");
    design.addDirection("sw");

    design.addPlayer("Black", [2, 5, 0, 4, 3, 1]);
    design.addPlayer("White", [0, 1, 2, 3, 4, 5]);
    design.addTurn(1, [1]);			//	0	Black setup
    design.addTurn(1, [1]);			//	1	Black setup
    design.addTurn(2, [1,2]);		//	2	White setup/swap
    design.addTurn(2, [1]);			//	3	White setup
    design.repeatMark();
    design.addTurn(1, [0]);			//	4	Black normal
    design.addTurn(2, [0]);			//	5	White normal


    design.addPosition("e5", [6, 0, 0, 1, 0, 5]);
    design.addPosition("d5", [6, 0, 0, 1, -1, 5]);
    design.addPosition("c5", [6, 0, 0, 0, -1, 5]);
    design.addPosition("b5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("a5", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e4", [6, -5, 0, 1, 0, 5]);
    design.addPosition("d4", [6, -5, -6, 1, -1, 5]);
    design.addPosition("c4", [6, -5, -6, 1, -1, 5]);
    design.addPosition("b4", [6, 0, -6, 0, -1, 5]);
    design.addPosition("a4", [0, 0, 0, 0, 0, 0]);
    design.addPosition("e3", [6, -5, 0, 1, 0, 0]);
    design.addPosition("d3", [6, -5, -6, 1, -1, 5]);
    design.addPosition("c3", [6, -5, -6, 1, -1, 5]);
    design.addPosition("b3", [6, -5, -6, 1, -1, 5]);
    design.addPosition("a3", [0, 0, -6, 0, -1, 5]);
    design.addPosition("e2", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d2", [6, -5, -6, 1, 0, 0]);
    design.addPosition("c2", [6, -5, -6, 1, -1, 5]);
    design.addPosition("b2", [6, -5, -6, 1, -1, 5]);
    design.addPosition("a2", [0, -5, -6, 0, -1, 5]);
    design.addPosition("e1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("d1", [0, 0, 0, 0, 0, 0]);
    design.addPosition("c1", [0, -5, -6, 1, 0, 0]);
    design.addPosition("b1", [0, -5, -6, 1, -1, 0]);
    design.addPosition("a1", [0, -5, -6, 0, -1, 0]);

    design.addZone("board-zone", 2, [0, 5, 1, 10, 6, 2, 11, 7, 16, 12, 8, 17, 13, 22, 18, 14, 23, 19, 24]);
    design.addZone("board-zone", 1, [0, 5, 1, 10, 6, 2, 11, 7, 16, 12, 8, 17, 13, 22, 18, 14, 23, 19, 24]);

    design.addCommand(0, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.IN_ZONE,	0);	// board-zone
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	43);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	35);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	2);	// $3
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	27);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	3);	// $4
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	19);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	4);	// $5
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	11);
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_PUSH);
    design.addCommand(1, ZRF.PARAM,	5);	// $6
    design.addCommand(1, ZRF.FUNCTION,	Dagaz.Model.ZRF_NAVIGATE_PRETEST_false);	// navigate - mod in mindsports-manager
    design.addCommand(1, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION, Dagaz.Model.ZRF_POP);
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	1);	// true
    design.addCommand(1, ZRF.JUMP,	2);
    design.addCommand(1, ZRF.LITERAL,	0);	// false
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end


    design.addPiece("Stone", 0);
    design.addDrop(0, 0, [], 0);
    design.addDrop(0, 1, [2, 0, 4, 1, 5, 3], 1);
    design.addDrop(0, 2, [], 2);

//    design.reserve("Black", "Stone", 100);
//    design.reserve("White", "Stone", 100);

}

Dagaz.View.loadImg( "Ko", "images/base3/ko.png");
Dagaz.View.loadImg( "LastMovedMarker", "images/base3/lastmovedmarker.png");

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("BlackStone", "Black Stone");
    view.defPiece("WhiteStone", "White Stone");
// don't show    view.defPiece("Ko", "Ko"); 
    view.defPiece("LastMovedMarker", "LastMovedMarker");
 
    view.defPosition("e5", 196, 101, 40, 46);
    view.defPosition("d5", 236, 124, 40, 46);
    view.defPosition("c5", 276, 147, 40, 46);
    view.defPosition("b5", 316, 170, 40, 46);
    view.defPosition("a5", 356, 193, 40, 46);
    view.defPosition("e4", 156, 124, 40, 46);
    view.defPosition("d4", 196, 147, 40, 46);
    view.defPosition("c4", 236, 170, 40, 46);
    view.defPosition("b4", 276, 193, 40, 46);
    view.defPosition("a4", 316, 216, 40, 46);
    view.defPosition("e3", 116, 147, 40, 46);
    view.defPosition("d3", 156, 170, 40, 46);
    view.defPosition("c3", 196, 193, 40, 46);
    view.defPosition("b3", 236, 216, 40, 46);
    view.defPosition("a3", 276, 239, 40, 46);
    view.defPosition("e2", 76, 170, 40, 46);
    view.defPosition("d2", 116, 193, 40, 46);
    view.defPosition("c2", 156, 216, 40, 46);
    view.defPosition("b2", 196, 239, 40, 46);
    view.defPosition("a2", 236, 262, 40, 46);
    view.defPosition("e1", 36, 193, 40, 46);
    view.defPosition("d1", 76, 216, 40, 46);
    view.defPosition("c1", 116, 239, 40, 46);
    view.defPosition("b1", 156, 262, 40, 46);
    view.defPosition("a1", 196, 285, 40, 46);
}
