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
    design.checkVersion("zrf", "2.0");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("show-captures", "false");
    design.checkVersion("zrf-compatible", "true");		//	for <attribute> checking, see zrf-model-mod.js
    design.checkVersion("hanniball-extension", "true");

    design.addDirection("w");
    design.addDirection("e");
    design.addDirection("s");
    design.addDirection("ne");
    design.addDirection("n");
    design.addDirection("se");
    design.addDirection("sw");
    design.addDirection("nw");

    design.addPlayer("White", [1, 0, 4, 6, 2, 7, 3, 5]);
    design.addPlayer("Black", [0, 1, 4, 5, 2, 3, 7, 6]);
    design.addPlayer("Neutral", []);
    design.addTurn(1);
    design.addTurn(1, [0,1,2,3]);		//	resp. regular-type, kick-type, ricochet-type, leave-type
    design.repeatMark();
    design.addTurn(2);
    design.addTurn(2, [0,1,2,3]);
    design.addTurn(2, [0,1,2,3]);
    design.addTurn(2, [0,1,2,3]);
    design.addTurn(1);
    design.addTurn(1, [0,1,2,3]);
    design.addTurn(1, [0,1,2,3]);
    design.addTurn(1, [0,1,2,3]);


    design.addPosition("a15", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b15", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c15", [0, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("d15", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("e15", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("f15", [-1, 1, 9, 0, 0, 10, 8, 0]);
    design.addPosition("g15", [-1, 0, 9, 0, 0, 10, 8, 0]);
    design.addPosition("h15", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i15", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("a14", [0, 1, 9, 0, 0, 10, 0, 0]);
    design.addPosition("b14", [-1, 1, 9, -8, 0, 10, 8, 0]);
    design.addPosition("c14", [-1, 1, 9, -8, -9, 10, 8, 0]);
    design.addPosition("d14", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e14", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f14", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g14", [-1, 1, 9, 0, -9, 10, 8, -10]);
    design.addPosition("h14", [-1, 1, 9, 0, 0, 10, 8, -10]);
    design.addPosition("i14", [-1, 0, 9, 0, 0, 0, 8, 0]);
    design.addPosition("a13", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h13", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i13", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a12", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h12", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i12", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a11", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h11", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i11", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a10", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h10", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i10", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a9", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h9", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i9", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a8", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h8", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i8", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a7", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h7", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i7", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a6", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h6", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i6", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a5", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h5", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i5", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a4", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h4", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i4", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a3", [0, 1, 9, -8, -9, 10, 0, 0]);
    design.addPosition("b3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("c3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("d3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("h3", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("i3", [-1, 0, 9, 0, -9, 0, 8, -10]);
    design.addPosition("a2", [0, 1, 0, -8, -9, 0, 0, 0]);
    design.addPosition("b2", [-1, 1, 0, -8, -9, 10, 0, -10]);
    design.addPosition("c2", [-1, 1, 9, -8, -9, 10, 0, -10]);
    design.addPosition("d2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("e2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("f2", [-1, 1, 9, -8, -9, 10, 8, -10]);
    design.addPosition("g2", [-1, 1, 9, -8, -9, 0, 8, -10]);
    design.addPosition("h2", [-1, 1, 0, -8, -9, 0, 8, -10]);
    design.addPosition("i2", [-1, 0, 0, 0, -9, 0, 0, -10]);
    design.addPosition("a1", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("b1", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("c1", [0, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("d1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("e1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("f1", [-1, 1, 0, -8, -9, 0, 0, -10]);
    design.addPosition("g1", [-1, 0, 0, -8, -9, 0, 0, -10]);
    design.addPosition("h1", [0, 0, 0, 0, 0, 0, 0, 0]);
    design.addPosition("i1", [0, 0, 0, 0, 0, 0, 0, 0]);

	Dagaz.Model.addPopupPositions( design, [0, 0, 0, 0, 0, 0, 0, 0]);

    design.addZone("no-go-zone", 1, [2, 6, 128, 132]);
    design.addZone("no-go-zone", 2, [2, 6, 128, 132]);
    design.addZone("my-goal-zone", 1, [129, 130, 131]);
    design.addZone("my-goal-zone", 2, [3, 4, 5]);
    design.addZone("goal-zones", 1, [3, 4, 5, 129, 130, 131]);
    design.addZone("goal-zones", 2, [3, 4, 5, 129, 130, 131]);
    design.addZone("my-keeper-zone", 1, [110, 111, 112, 113, 114, 119, 120, 121, 122, 123, 129, 130, 131]);
    design.addZone("my-keeper-zone", 2, [3, 4, 5, 11, 12, 13, 14, 15, 20, 21, 22, 23, 24]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.FUNCTION,	6);	// mark
    design.addCommand(0, ZRF.PARAM,	0);	// $1
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	8);
    design.addCommand(0, ZRF.LITERAL,	0);	// Ball
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	5);
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	23);
    design.addCommand(0, ZRF.PARAM,	1);	// $2
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.IF,	6);
//    design.addCommand(0, ZRF.PARAM,	2);	// $3
    design.addCommand(0, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	2);	// Horse-w-Ball
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	7);
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	36);
    design.addCommand(0, ZRF.FUNCTION,	7);	// back
    design.addCommand(0, ZRF.PARAM,	3);	// $4
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.IF,	8);
    design.addCommand(0, ZRF.LITERAL,	0);	// Ball
    design.addCommand(0, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(0, ZRF.IF,	5);
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.PARAM,	4);	// $5
    design.addCommand(0, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(0, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(0, ZRF.IF,	6);
//    design.addCommand(0, ZRF.PARAM,	5);	// $6
    design.addCommand(0, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	3);
    design.addCommand(0, ZRF.LITERAL,	1);	// true
    design.addCommand(0, ZRF.JUMP,	2);
    design.addCommand(0, ZRF.LITERAL,	0);	// false
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.IF,	4);
    design.addCommand(0, ZRF.PROMOTE,	2);	// Horse-w-Ball
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.JUMP,	7);
    design.addCommand(0, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(0, ZRF.FUNCTION,	0);	// not
    design.addCommand(0, ZRF.FUNCTION,	20);	// verify
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.FUNCTION,	6);	// mark
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(1, ZRF.IF,	31);
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.LITERAL,	0);	// Ball
    design.addCommand(1, ZRF.FUNCTION,	11);	// create
    design.addCommand(1, ZRF.JUMP,	21);
    design.addCommand(1, ZRF.LITERAL,	1);	// Horse
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(1, ZRF.FUNCTION,	11);	// create
    design.addCommand(1, ZRF.JUMP,	14);
    design.addCommand(1, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(1, ZRF.FUNCTION,	11);	// create
    design.addCommand(1, ZRF.JUMP,	7);
    design.addCommand(1, ZRF.LITERAL,	5);	// Lion
    design.addCommand(1, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	3);
    design.addCommand(1, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(1, ZRF.FUNCTION,	11);	// create
    design.addCommand(1, ZRF.LITERAL,	1);	// Horse
    design.addCommand(1, ZRF.FUNCTION,	11);	// create
    design.addCommand(1, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.FUNCTION,	6);	// mark
    design.addCommand(2, ZRF.PARAM,	0);	// $1
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	20);	// verify
    design.addCommand(2, ZRF.FUNCTION,	6);	// mark
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	1);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	2);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	3);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	4);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	5);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	6);	// $7
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	7);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	8);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	9);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	10);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	11);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	12);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	13);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	14);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	15);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	16);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	17);	// $18
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	18);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	19);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	20);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	21);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	22);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	23);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	24);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	25);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	26);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	27);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	28);	// $29
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	29);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	30);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	31);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	32);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	33);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	34);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	35);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	36);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	37);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	38);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	39);	// $40
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	40);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	41);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	42);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	43);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	44);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	45);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	46);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	47);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	48);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	49);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	7);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	50);	// $51
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	51);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	52);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	53);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	54);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	55);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	56);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	57);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	58);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	59);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	60);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	61);	// $62
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	62);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	63);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	64);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	65);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	66);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	67);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	68);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	69);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	70);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	71);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	72);	// $73
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	73);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	74);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	75);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	76);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	77);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	7);	// back
    design.addCommand(2, ZRF.PARAM,	78);	// false
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.PARAM,	79);	// false
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.PARAM,	80);	// false
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.PARAM,	81);	// false
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.PARAM,	82);	// false
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	5);
    design.addCommand(2, ZRF.FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	1);	// true
    design.addCommand(2, ZRF.JUMP,	2);
    design.addCommand(2, ZRF.LITERAL,	0);	// false
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	66);
    design.addCommand(2, ZRF.PARAM,	83);	// $84
    design.addCommand(2, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(2, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(2, ZRF.IF,	35);
    design.addCommand(2, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(2, ZRF.IF,	33);
    design.addCommand(2, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	14);
    design.addCommand(2, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.JUMP,	7);
    design.addCommand(2, ZRF.LITERAL,	5);	// Lion
    design.addCommand(2, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	3);
    design.addCommand(2, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.LITERAL,	1);	// Horse
    design.addCommand(2, ZRF.FUNCTION,	11);	// create
    design.addCommand(2, ZRF.FORK,	4);
    design.addCommand(2, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end
    design.addCommand(2, ZRF.FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	84);	// true
    design.addCommand(2, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(2, ZRF.JUMP,	21);
    design.addCommand(2, ZRF.FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	85);	// true
    design.addCommand(2, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(2, ZRF.JUMP,	15);
    design.addCommand(2, ZRF.FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	86);	// true
    design.addCommand(2, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(2, ZRF.JUMP,	9);
    design.addCommand(2, ZRF.FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.FUNCTION,	0);	// not
    design.addCommand(2, ZRF.IF,	4);
    design.addCommand(2, ZRF.PARAM,	87);	// true
    design.addCommand(2, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(2, ZRF.JUMP,	3);
    design.addCommand(2, ZRF.PARAM,	88);	// true
    design.addCommand(2, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(2, ZRF.JUMP,	-74);
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.FUNCTION,	6);	// mark
    design.addCommand(3, ZRF.LITERAL,	0);	// Ball
    design.addCommand(3, ZRF.FUNCTION,	11);	// create
    design.addCommand(3, ZRF.PARAM,	0);	// $1
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	8);
    design.addCommand(3, ZRF.LITERAL,	0);	// Ball
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.IF,	11);
    design.addCommand(3, ZRF.PARAM,	1);	// $2
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PROMOTE,	1);	// Horse
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.JUMP,	24);
    design.addCommand(3, ZRF.FUNCTION,	7);	// back
    design.addCommand(3, ZRF.PARAM,	2);	// $3
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.IF,	8);
    design.addCommand(3, ZRF.LITERAL,	0);	// Ball
    design.addCommand(3, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(3, ZRF.IF,	5);
    design.addCommand(3, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(3, ZRF.IF,	3);
    design.addCommand(3, ZRF.LITERAL,	0);	// false
    design.addCommand(3, ZRF.JUMP,	2);
    design.addCommand(3, ZRF.LITERAL,	1);	// true
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PARAM,	3);	// $4
    design.addCommand(3, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(3, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(3, ZRF.FUNCTION,	0);	// not
    design.addCommand(3, ZRF.FUNCTION,	20);	// verify
    design.addCommand(3, ZRF.PROMOTE,	1);	// Horse
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PARAM,	0);	// $1
    design.addCommand(4, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(4, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(4, ZRF.IF,	6);
//    design.addCommand(4, ZRF.PARAM,	1);	// $2
    design.addCommand(4, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	3);
    design.addCommand(4, ZRF.LITERAL,	1);	// true
    design.addCommand(4, ZRF.JUMP,	2);
    design.addCommand(4, ZRF.LITERAL,	0);	// false
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.IF,	4);
    design.addCommand(4, ZRF.PROMOTE,	4);	// Elephant-w-Ball
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.JUMP,	7);
    design.addCommand(4, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(4, ZRF.FUNCTION,	0);	// not
    design.addCommand(4, ZRF.FUNCTION,	20);	// verify
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.FUNCTION,	6);	// mark
    design.addCommand(5, ZRF.PARAM,	0);	// $1
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.PARAM,	1);	// $2
    design.addCommand(5, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(5, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.FUNCTION,	20);	// verify
    design.addCommand(5, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(5, ZRF.IF,	31);
    design.addCommand(5, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.LITERAL,	0);	// Ball
    design.addCommand(5, ZRF.FUNCTION,	11);	// create
    design.addCommand(5, ZRF.JUMP,	21);
    design.addCommand(5, ZRF.LITERAL,	1);	// Horse
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(5, ZRF.FUNCTION,	11);	// create
    design.addCommand(5, ZRF.JUMP,	14);
    design.addCommand(5, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	4);
    design.addCommand(5, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(5, ZRF.FUNCTION,	11);	// create
    design.addCommand(5, ZRF.JUMP,	7);
    design.addCommand(5, ZRF.LITERAL,	5);	// Lion
    design.addCommand(5, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(5, ZRF.FUNCTION,	0);	// not
    design.addCommand(5, ZRF.IF,	3);
    design.addCommand(5, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(5, ZRF.FUNCTION,	11);	// create
    design.addCommand(5, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(5, ZRF.FUNCTION,	11);	// create
    design.addCommand(5, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.FUNCTION,	6);	// mark
    design.addCommand(6, ZRF.PARAM,	0);	// $1
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.PARAM,	1);	// $2
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	20);	// verify
    design.addCommand(6, ZRF.FUNCTION,	6);	// mark
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	2);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	3);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	4);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	5);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	6);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	7);	// $8
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	8);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	9);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	10);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	11);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	12);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	13);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	14);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	15);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	16);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	17);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	18);	// $19
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	19);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	20);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	21);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	22);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	23);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	24);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	25);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	26);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	27);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	28);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	29);	// $30
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	30);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	31);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	32);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	33);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	34);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	35);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	36);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	37);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	38);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	39);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	40);	// $41
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	41);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	42);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	43);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	44);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	45);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	46);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	47);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	48);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	49);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	50);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	7);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	51);	// $52
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	52);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	53);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	54);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	55);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	56);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	57);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	58);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	59);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	60);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	61);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	62);	// $63
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	63);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	64);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	65);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	66);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	67);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	68);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	69);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	70);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	71);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	72);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	73);	// $74
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	74);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	75);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	76);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	77);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	78);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	7);	// back
    design.addCommand(6, ZRF.PARAM,	79);	// false
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.PARAM,	80);	// false
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.PARAM,	81);	// false
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.PARAM,	82);	// false
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.PARAM,	83);	// false
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	5);
    design.addCommand(6, ZRF.FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	1);	// true
    design.addCommand(6, ZRF.JUMP,	2);
    design.addCommand(6, ZRF.LITERAL,	0);	// false
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	66);
    design.addCommand(6, ZRF.PARAM,	84);	// $85
    design.addCommand(6, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(6, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(6, ZRF.IF,	35);
    design.addCommand(6, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(6, ZRF.IF,	33);
    design.addCommand(6, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.LITERAL,	1);	// Horse
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	14);
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.JUMP,	7);
    design.addCommand(6, ZRF.LITERAL,	5);	// Lion
    design.addCommand(6, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	3);
    design.addCommand(6, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(6, ZRF.FUNCTION,	11);	// create
    design.addCommand(6, ZRF.FORK,	4);
    design.addCommand(6, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end
    design.addCommand(6, ZRF.FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	85);	// true
    design.addCommand(6, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(6, ZRF.JUMP,	21);
    design.addCommand(6, ZRF.FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	86);	// true
    design.addCommand(6, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(6, ZRF.JUMP,	15);
    design.addCommand(6, ZRF.FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	87);	// true
    design.addCommand(6, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(6, ZRF.JUMP,	9);
    design.addCommand(6, ZRF.FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.FUNCTION,	0);	// not
    design.addCommand(6, ZRF.IF,	4);
    design.addCommand(6, ZRF.PARAM,	88);	// true
    design.addCommand(6, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(6, ZRF.JUMP,	3);
    design.addCommand(6, ZRF.PARAM,	89);	// true
    design.addCommand(6, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(6, ZRF.JUMP,	-74);
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.FUNCTION,	6);	// mark
    design.addCommand(7, ZRF.LITERAL,	0);	// Ball
    design.addCommand(7, ZRF.FUNCTION,	11);	// create
    design.addCommand(7, ZRF.PARAM,	0);	// $1
    design.addCommand(7, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(7, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(7, ZRF.FUNCTION,	0);	// not
    design.addCommand(7, ZRF.FUNCTION,	20);	// verify
    design.addCommand(7, ZRF.PROMOTE,	3);	// Elephant
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.FUNCTION,	6);	// mark
    design.addCommand(8, ZRF.PARAM,	0);	// $1
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.IF,	8);
    design.addCommand(8, ZRF.LITERAL,	0);	// Ball
    design.addCommand(8, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(8, ZRF.IF,	5);
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.IF,	3);
    design.addCommand(8, ZRF.LITERAL,	0);	// false
    design.addCommand(8, ZRF.JUMP,	2);
    design.addCommand(8, ZRF.LITERAL,	1);	// true
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	23);
    design.addCommand(8, ZRF.PARAM,	1);	// $2
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.IF,	6);
//    design.addCommand(8, ZRF.PARAM,	2);	// $3
    design.addCommand(8, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	3);
    design.addCommand(8, ZRF.LITERAL,	1);	// true
    design.addCommand(8, ZRF.JUMP,	2);
    design.addCommand(8, ZRF.LITERAL,	0);	// false
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	4);
    design.addCommand(8, ZRF.PROMOTE,	6);	// Lion-w-Ball
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.JUMP,	7);
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.JUMP,	36);
    design.addCommand(8, ZRF.FUNCTION,	7);	// back
    design.addCommand(8, ZRF.PARAM,	3);	// $4
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.IF,	8);
    design.addCommand(8, ZRF.LITERAL,	0);	// Ball
    design.addCommand(8, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(8, ZRF.IF,	5);
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.IF,	3);
    design.addCommand(8, ZRF.LITERAL,	0);	// false
    design.addCommand(8, ZRF.JUMP,	2);
    design.addCommand(8, ZRF.LITERAL,	1);	// true
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.PARAM,	4);	// $5
    design.addCommand(8, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(8, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(8, ZRF.IF,	6);
//    design.addCommand(8, ZRF.PARAM,	5);	// $6
    design.addCommand(8, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	3);
    design.addCommand(8, ZRF.LITERAL,	1);	// true
    design.addCommand(8, ZRF.JUMP,	2);
    design.addCommand(8, ZRF.LITERAL,	0);	// false
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.IF,	4);
    design.addCommand(8, ZRF.PROMOTE,	6);	// Lion-w-Ball
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.JUMP,	7);
    design.addCommand(8, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(8, ZRF.FUNCTION,	0);	// not
    design.addCommand(8, ZRF.FUNCTION,	20);	// verify
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end

    design.addCommand(9, ZRF.FUNCTION,	24);	// from
    design.addCommand(9, ZRF.PARAM,	0);	// $1
    design.addCommand(9, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(9, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(9, ZRF.IF,	6);
//    design.addCommand(9, ZRF.PARAM,	1);	// $2
    design.addCommand(9, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(9, ZRF.FUNCTION,	0);	// not
    design.addCommand(9, ZRF.IF,	3);
    design.addCommand(9, ZRF.LITERAL,	1);	// true
    design.addCommand(9, ZRF.JUMP,	2);
    design.addCommand(9, ZRF.LITERAL,	0);	// false
    design.addCommand(9, ZRF.FUNCTION,	0);	// not
    design.addCommand(9, ZRF.IF,	4);
    design.addCommand(9, ZRF.PROMOTE,	6);	// Lion-w-Ball
    design.addCommand(9, ZRF.FUNCTION,	25);	// to
    design.addCommand(9, ZRF.JUMP,	7);
    design.addCommand(9, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(9, ZRF.FUNCTION,	20);	// verify
    design.addCommand(9, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(9, ZRF.FUNCTION,	0);	// not
    design.addCommand(9, ZRF.FUNCTION,	20);	// verify
    design.addCommand(9, ZRF.FUNCTION,	25);	// to
    design.addCommand(9, ZRF.FUNCTION,	28);	// end

    design.addCommand(10, ZRF.FUNCTION,	24);	// from
    design.addCommand(10, ZRF.FUNCTION,	6);	// mark
    design.addCommand(10, ZRF.PARAM,	0);	// $1
    design.addCommand(10, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(10, ZRF.PARAM,	1);	// $2
    design.addCommand(10, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(10, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(10, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.FUNCTION,	20);	// verify
    design.addCommand(10, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(10, ZRF.IF,	31);
    design.addCommand(10, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.IF,	4);
    design.addCommand(10, ZRF.LITERAL,	0);	// Ball
    design.addCommand(10, ZRF.FUNCTION,	11);	// create
    design.addCommand(10, ZRF.JUMP,	21);
    design.addCommand(10, ZRF.LITERAL,	1);	// Horse
    design.addCommand(10, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.IF,	4);
    design.addCommand(10, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(10, ZRF.FUNCTION,	11);	// create
    design.addCommand(10, ZRF.JUMP,	14);
    design.addCommand(10, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(10, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.IF,	4);
    design.addCommand(10, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(10, ZRF.FUNCTION,	11);	// create
    design.addCommand(10, ZRF.JUMP,	7);
    design.addCommand(10, ZRF.LITERAL,	5);	// Lion
    design.addCommand(10, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(10, ZRF.FUNCTION,	0);	// not
    design.addCommand(10, ZRF.IF,	3);
    design.addCommand(10, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(10, ZRF.FUNCTION,	11);	// create
    design.addCommand(10, ZRF.LITERAL,	5);	// Lion
    design.addCommand(10, ZRF.FUNCTION,	11);	// create
    design.addCommand(10, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(10, ZRF.FUNCTION,	25);	// to
    design.addCommand(10, ZRF.FUNCTION,	28);	// end

    design.addCommand(11, ZRF.FUNCTION,	24);	// from
    design.addCommand(11, ZRF.FUNCTION,	6);	// mark
    design.addCommand(11, ZRF.PARAM,	0);	// $1
    design.addCommand(11, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(11, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.FUNCTION,	20);	// verify
    design.addCommand(11, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(11, ZRF.IF,	31);
    design.addCommand(11, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	4);
    design.addCommand(11, ZRF.LITERAL,	0);	// Ball
    design.addCommand(11, ZRF.FUNCTION,	11);	// create
    design.addCommand(11, ZRF.JUMP,	21);
    design.addCommand(11, ZRF.LITERAL,	1);	// Horse
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	4);
    design.addCommand(11, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(11, ZRF.FUNCTION,	11);	// create
    design.addCommand(11, ZRF.JUMP,	14);
    design.addCommand(11, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	4);
    design.addCommand(11, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(11, ZRF.FUNCTION,	11);	// create
    design.addCommand(11, ZRF.JUMP,	7);
    design.addCommand(11, ZRF.LITERAL,	5);	// Lion
    design.addCommand(11, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(11, ZRF.FUNCTION,	0);	// not
    design.addCommand(11, ZRF.IF,	3);
    design.addCommand(11, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(11, ZRF.FUNCTION,	11);	// create
    design.addCommand(11, ZRF.LITERAL,	5);	// Lion
    design.addCommand(11, ZRF.FUNCTION,	11);	// create
    design.addCommand(11, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(11, ZRF.FUNCTION,	25);	// to
    design.addCommand(11, ZRF.FUNCTION,	28);	// end

    design.addCommand(12, ZRF.FUNCTION,	24);	// from
    design.addCommand(12, ZRF.FUNCTION,	6);	// mark
    design.addCommand(12, ZRF.PARAM,	0);	// $1
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.PARAM,	1);	// $2
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	20);	// verify
    design.addCommand(12, ZRF.FUNCTION,	6);	// mark
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	2);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	3);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	4);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	5);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	6);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	7);	// $8
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	8);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	9);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	10);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	11);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	12);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	13);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	14);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	15);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	16);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	17);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	18);	// $19
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	19);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	20);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	21);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	22);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	23);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	24);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	25);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	26);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	27);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	28);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	29);	// $30
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	30);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	31);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	32);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	33);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	34);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	35);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	36);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	37);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	38);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	39);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	40);	// $41
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	41);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	42);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	43);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	44);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	45);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	46);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	47);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	48);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	49);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	50);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	7);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	51);	// $52
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	52);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	53);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	54);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	55);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	56);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	57);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	58);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	59);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	60);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	61);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	62);	// $63
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	63);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	64);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	65);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	66);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	67);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	68);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	69);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	70);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	71);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	72);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	73);	// $74
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	74);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	75);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	76);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	77);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	78);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	7);	// back
    design.addCommand(12, ZRF.PARAM,	79);	// false
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.PARAM,	80);	// false
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.PARAM,	81);	// false
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.PARAM,	82);	// false
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.PARAM,	83);	// false
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	5);
    design.addCommand(12, ZRF.FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	1);	// true
    design.addCommand(12, ZRF.JUMP,	2);
    design.addCommand(12, ZRF.LITERAL,	0);	// false
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	66);
    design.addCommand(12, ZRF.PARAM,	84);	// $85
    design.addCommand(12, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(12, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(12, ZRF.IF,	35);
    design.addCommand(12, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(12, ZRF.IF,	33);
    design.addCommand(12, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.LITERAL,	1);	// Horse
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	14);
    design.addCommand(12, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.JUMP,	7);
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	3);
    design.addCommand(12, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.LITERAL,	5);	// Lion
    design.addCommand(12, ZRF.FUNCTION,	11);	// create
    design.addCommand(12, ZRF.FORK,	4);
    design.addCommand(12, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end
    design.addCommand(12, ZRF.FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	85);	// true
    design.addCommand(12, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(12, ZRF.JUMP,	21);
    design.addCommand(12, ZRF.FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	86);	// true
    design.addCommand(12, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(12, ZRF.JUMP,	15);
    design.addCommand(12, ZRF.FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	87);	// true
    design.addCommand(12, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(12, ZRF.JUMP,	9);
    design.addCommand(12, ZRF.FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.FUNCTION,	0);	// not
    design.addCommand(12, ZRF.IF,	4);
    design.addCommand(12, ZRF.PARAM,	88);	// true
    design.addCommand(12, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(12, ZRF.JUMP,	3);
    design.addCommand(12, ZRF.PARAM,	89);	// true
    design.addCommand(12, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(12, ZRF.JUMP,	-74);
    design.addCommand(12, ZRF.FUNCTION,	28);	// end

    design.addCommand(13, ZRF.FUNCTION,	24);	// from
    design.addCommand(13, ZRF.FUNCTION,	6);	// mark
    design.addCommand(13, ZRF.PARAM,	0);	// $1
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	20);	// verify
    design.addCommand(13, ZRF.FUNCTION,	6);	// mark
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	1);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	2);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	3);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	4);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	5);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	1);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	6);	// $7
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	7);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	8);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	9);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	10);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	11);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	12);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	13);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	14);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	15);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	16);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	17);	// $18
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	18);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	19);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	20);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	21);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	22);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	23);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	24);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	25);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	26);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	27);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	4);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	28);	// $29
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	29);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	30);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	31);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	32);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	33);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	34);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	35);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	36);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	37);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	38);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	2);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	39);	// $40
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	40);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	41);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	42);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	43);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	44);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	45);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	46);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	47);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	48);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	49);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	7);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	50);	// $51
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	51);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	52);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	53);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	54);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	55);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	56);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	57);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	58);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	59);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	60);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	3);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	61);	// $62
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	62);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	63);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	64);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	65);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	66);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	67);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	68);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	69);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	70);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	71);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	6);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	72);	// $73
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	73);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	74);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	75);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	76);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	77);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	7);	// back
    design.addCommand(13, ZRF.PARAM,	78);	// false
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.PARAM,	79);	// false
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.PARAM,	80);	// false
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.PARAM,	81);	// false
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.PARAM,	82);	// false
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.ON_BOARD_DIR,	5);	// name
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	5);
    design.addCommand(13, ZRF.FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	1);	// true
    design.addCommand(13, ZRF.JUMP,	2);
    design.addCommand(13, ZRF.LITERAL,	0);	// false
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	66);
    design.addCommand(13, ZRF.PARAM,	83);	// $84
    design.addCommand(13, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(13, ZRF.IN_ZONE,	2);	// goal-zones
    design.addCommand(13, ZRF.IF,	35);
    design.addCommand(13, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(13, ZRF.IF,	33);
    design.addCommand(13, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.LITERAL,	1);	// Horse
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	14);
    design.addCommand(13, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.JUMP,	7);
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	3);
    design.addCommand(13, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.LITERAL,	5);	// Lion
    design.addCommand(13, ZRF.FUNCTION,	11);	// create
    design.addCommand(13, ZRF.FORK,	4);
    design.addCommand(13, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end
    design.addCommand(13, ZRF.FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	84);	// true
    design.addCommand(13, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(13, ZRF.JUMP,	21);
    design.addCommand(13, ZRF.FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	85);	// true
    design.addCommand(13, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(13, ZRF.JUMP,	15);
    design.addCommand(13, ZRF.FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	86);	// true
    design.addCommand(13, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(13, ZRF.JUMP,	9);
    design.addCommand(13, ZRF.FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.FUNCTION,	0);	// not
    design.addCommand(13, ZRF.IF,	4);
    design.addCommand(13, ZRF.PARAM,	87);	// true
    design.addCommand(13, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(13, ZRF.JUMP,	3);
    design.addCommand(13, ZRF.PARAM,	88);	// true
    design.addCommand(13, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(13, ZRF.JUMP,	-74);
    design.addCommand(13, ZRF.FUNCTION,	28);	// end

    design.addCommand(14, ZRF.FUNCTION,	24);	// from
    design.addCommand(14, ZRF.FUNCTION,	6);	// mark
    design.addCommand(14, ZRF.LITERAL,	0);	// Ball
    design.addCommand(14, ZRF.FUNCTION,	11);	// create
    design.addCommand(14, ZRF.PARAM,	0);	// $1
    design.addCommand(14, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(14, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(14, ZRF.IF,	8);
    design.addCommand(14, ZRF.LITERAL,	0);	// Ball
    design.addCommand(14, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(14, ZRF.IF,	5);
    design.addCommand(14, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(14, ZRF.IF,	3);
    design.addCommand(14, ZRF.LITERAL,	0);	// false
    design.addCommand(14, ZRF.JUMP,	2);
    design.addCommand(14, ZRF.LITERAL,	1);	// true
    design.addCommand(14, ZRF.FUNCTION,	0);	// not
    design.addCommand(14, ZRF.IF,	11);
    design.addCommand(14, ZRF.PARAM,	1);	// $2
    design.addCommand(14, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(14, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(14, ZRF.FUNCTION,	20);	// verify
    design.addCommand(14, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(14, ZRF.FUNCTION,	0);	// not
    design.addCommand(14, ZRF.FUNCTION,	20);	// verify
    design.addCommand(14, ZRF.PROMOTE,	5);	// Lion
    design.addCommand(14, ZRF.FUNCTION,	25);	// to
    design.addCommand(14, ZRF.JUMP,	24);
    design.addCommand(14, ZRF.FUNCTION,	7);	// back
    design.addCommand(14, ZRF.PARAM,	2);	// $3
    design.addCommand(14, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(14, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(14, ZRF.IF,	8);
    design.addCommand(14, ZRF.LITERAL,	0);	// Ball
    design.addCommand(14, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(14, ZRF.IF,	5);
    design.addCommand(14, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(14, ZRF.IF,	3);
    design.addCommand(14, ZRF.LITERAL,	0);	// false
    design.addCommand(14, ZRF.JUMP,	2);
    design.addCommand(14, ZRF.LITERAL,	1);	// true
    design.addCommand(14, ZRF.FUNCTION,	20);	// verify
    design.addCommand(14, ZRF.PARAM,	3);	// $4
    design.addCommand(14, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(14, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(14, ZRF.FUNCTION,	20);	// verify
    design.addCommand(14, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(14, ZRF.FUNCTION,	0);	// not
    design.addCommand(14, ZRF.FUNCTION,	20);	// verify
    design.addCommand(14, ZRF.PROMOTE,	5);	// Lion
    design.addCommand(14, ZRF.FUNCTION,	25);	// to
    design.addCommand(14, ZRF.FUNCTION,	28);	// end

    design.addCommand(15, ZRF.FUNCTION,	24);	// from
    design.addCommand(15, ZRF.FUNCTION,	6);	// mark
    design.addCommand(15, ZRF.LITERAL,	0);	// Ball
    design.addCommand(15, ZRF.FUNCTION,	11);	// create
    design.addCommand(15, ZRF.PARAM,	0);	// $1
    design.addCommand(15, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(15, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(15, ZRF.FUNCTION,	20);	// verify
    design.addCommand(15, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(15, ZRF.FUNCTION,	0);	// not
    design.addCommand(15, ZRF.FUNCTION,	20);	// verify
    design.addCommand(15, ZRF.PROMOTE,	5);	// Lion
    design.addCommand(15, ZRF.FUNCTION,	25);	// to
    design.addCommand(15, ZRF.FUNCTION,	28);	// end

    design.addCommand(16, ZRF.FUNCTION,	24);	// from
    design.addCommand(16, ZRF.PARAM,	0);	// $1
    design.addCommand(16, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(16, ZRF.IN_ZONE,	3);	// my-keeper-zone
    design.addCommand(16, ZRF.FUNCTION,	0);	// not
    design.addCommand(16, ZRF.IF,	20);
    design.addCommand(16, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(16, ZRF.IF,	6);
//    design.addCommand(16, ZRF.PARAM,	1);	// $2
    design.addCommand(16, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(16, ZRF.FUNCTION,	0);	// not
    design.addCommand(16, ZRF.IF,	3);
    design.addCommand(16, ZRF.LITERAL,	1);	// true
    design.addCommand(16, ZRF.JUMP,	2);
    design.addCommand(16, ZRF.LITERAL,	0);	// false
    design.addCommand(16, ZRF.FUNCTION,	0);	// not
    design.addCommand(16, ZRF.IF,	4);
    design.addCommand(16, ZRF.PROMOTE,	8);	// Keeper-w-Ball
    design.addCommand(16, ZRF.FUNCTION,	25);	// to
    design.addCommand(16, ZRF.JUMP,	7);
    design.addCommand(16, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(16, ZRF.FUNCTION,	20);	// verify
    design.addCommand(16, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(16, ZRF.FUNCTION,	0);	// not
    design.addCommand(16, ZRF.FUNCTION,	20);	// verify
    design.addCommand(16, ZRF.FUNCTION,	25);	// to
    design.addCommand(16, ZRF.FUNCTION,	28);	// end

    design.addCommand(17, ZRF.FUNCTION,	24);	// from
    design.addCommand(17, ZRF.FUNCTION,	6);	// mark
    design.addCommand(17, ZRF.PARAM,	0);	// $1
    design.addCommand(17, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(17, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(17, ZRF.IF,	8);
    design.addCommand(17, ZRF.LITERAL,	0);	// Ball
    design.addCommand(17, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(17, ZRF.IF,	5);
    design.addCommand(17, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(17, ZRF.IF,	3);
    design.addCommand(17, ZRF.LITERAL,	0);	// false
    design.addCommand(17, ZRF.JUMP,	2);
    design.addCommand(17, ZRF.LITERAL,	1);	// true
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	26);
    design.addCommand(17, ZRF.PARAM,	1);	// $2
    design.addCommand(17, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(17, ZRF.IN_ZONE,	3);	// my-keeper-zone
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	20);
    design.addCommand(17, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(17, ZRF.IF,	6);
//    design.addCommand(17, ZRF.PARAM,	2);	// $3
    design.addCommand(17, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	3);
    design.addCommand(17, ZRF.LITERAL,	1);	// true
    design.addCommand(17, ZRF.JUMP,	2);
    design.addCommand(17, ZRF.LITERAL,	0);	// false
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	4);
    design.addCommand(17, ZRF.PROMOTE,	8);	// Keeper-w-Ball
    design.addCommand(17, ZRF.FUNCTION,	25);	// to
    design.addCommand(17, ZRF.JUMP,	7);
    design.addCommand(17, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(17, ZRF.FUNCTION,	20);	// verify
    design.addCommand(17, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.FUNCTION,	20);	// verify
    design.addCommand(17, ZRF.FUNCTION,	25);	// to
    design.addCommand(17, ZRF.JUMP,	39);
    design.addCommand(17, ZRF.FUNCTION,	7);	// back
    design.addCommand(17, ZRF.PARAM,	3);	// $4
    design.addCommand(17, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(17, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(17, ZRF.IF,	8);
    design.addCommand(17, ZRF.LITERAL,	0);	// Ball
    design.addCommand(17, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(17, ZRF.IF,	5);
    design.addCommand(17, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(17, ZRF.IF,	3);
    design.addCommand(17, ZRF.LITERAL,	0);	// false
    design.addCommand(17, ZRF.JUMP,	2);
    design.addCommand(17, ZRF.LITERAL,	1);	// true
    design.addCommand(17, ZRF.FUNCTION,	20);	// verify
    design.addCommand(17, ZRF.PARAM,	4);	// $5
    design.addCommand(17, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(17, ZRF.IN_ZONE,	3);	// my-keeper-zone
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	20);
    design.addCommand(17, ZRF.FUNCTION,	3);	// friend?
    design.addCommand(17, ZRF.IF,	6);
//    design.addCommand(17, ZRF.PARAM,	5);	// $6
    design.addCommand(17, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	3);
    design.addCommand(17, ZRF.LITERAL,	1);	// true
    design.addCommand(17, ZRF.JUMP,	2);
    design.addCommand(17, ZRF.LITERAL,	0);	// false
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.IF,	4);
    design.addCommand(17, ZRF.PROMOTE,	8);	// Keeper-w-Ball
    design.addCommand(17, ZRF.FUNCTION,	25);	// to
    design.addCommand(17, ZRF.JUMP,	7);
    design.addCommand(17, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(17, ZRF.FUNCTION,	20);	// verify
    design.addCommand(17, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(17, ZRF.FUNCTION,	0);	// not
    design.addCommand(17, ZRF.FUNCTION,	20);	// verify
    design.addCommand(17, ZRF.FUNCTION,	25);	// to
    design.addCommand(17, ZRF.FUNCTION,	28);	// end

    design.addCommand(18, ZRF.FUNCTION,	24);	// from
    design.addCommand(18, ZRF.FUNCTION,	6);	// mark
    design.addCommand(18, ZRF.PARAM,	0);	// false
    design.addCommand(18, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(18, ZRF.PARAM,	1);	// false
    design.addCommand(18, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(18, ZRF.PARAM,	2);	// false
    design.addCommand(18, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(18, ZRF.PARAM,	3);	// false
    design.addCommand(18, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(18, ZRF.PARAM,	4);	// false
    design.addCommand(18, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(18, ZRF.FLAG,	5);	// cnt5
    design.addCommand(18, ZRF.IF,	66);
    design.addCommand(18, ZRF.PARAM,	5);	// $6
    design.addCommand(18, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(18, ZRF.IN_ZONE,	3);	// my-keeper-zone
    design.addCommand(18, ZRF.IF,	35);
    design.addCommand(18, ZRF.IN_ZONE,	0);	// no-go-zone
    design.addCommand(18, ZRF.IF,	33);
    design.addCommand(18, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.LITERAL,	0);	// Ball
    design.addCommand(18, ZRF.FUNCTION,	11);	// create
    design.addCommand(18, ZRF.JUMP,	21);
    design.addCommand(18, ZRF.LITERAL,	1);	// Horse
    design.addCommand(18, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.LITERAL,	2);	// Horse-w-Ball
    design.addCommand(18, ZRF.FUNCTION,	11);	// create
    design.addCommand(18, ZRF.JUMP,	14);
    design.addCommand(18, ZRF.LITERAL,	3);	// Elephant
    design.addCommand(18, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.LITERAL,	4);	// Elephant-w-Ball
    design.addCommand(18, ZRF.FUNCTION,	11);	// create
    design.addCommand(18, ZRF.JUMP,	7);
    design.addCommand(18, ZRF.LITERAL,	5);	// Lion
    design.addCommand(18, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	3);
    design.addCommand(18, ZRF.LITERAL,	6);	// Lion-w-Ball
    design.addCommand(18, ZRF.FUNCTION,	11);	// create
    design.addCommand(18, ZRF.LITERAL,	7);	// Keeper
    design.addCommand(18, ZRF.FUNCTION,	11);	// create
    design.addCommand(18, ZRF.FORK,	4);
    design.addCommand(18, ZRF.PROMOTE,	0);	// Ball
    design.addCommand(18, ZRF.FUNCTION,	25);	// to
    design.addCommand(18, ZRF.FUNCTION,	28);	// end
    design.addCommand(18, ZRF.FLAG,	4);	// cnt4
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.PARAM,	6);	// true
    design.addCommand(18, ZRF.SET_FLAG,	5);	// cnt5
    design.addCommand(18, ZRF.JUMP,	21);
    design.addCommand(18, ZRF.FLAG,	3);	// cnt3
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.PARAM,	7);	// true
    design.addCommand(18, ZRF.SET_FLAG,	4);	// cnt4
    design.addCommand(18, ZRF.JUMP,	15);
    design.addCommand(18, ZRF.FLAG,	2);	// cnt2
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.PARAM,	8);	// true
    design.addCommand(18, ZRF.SET_FLAG,	3);	// cnt3
    design.addCommand(18, ZRF.JUMP,	9);
    design.addCommand(18, ZRF.FLAG,	1);	// cnt1
    design.addCommand(18, ZRF.FUNCTION,	0);	// not
    design.addCommand(18, ZRF.IF,	4);
    design.addCommand(18, ZRF.PARAM,	9);	// true
    design.addCommand(18, ZRF.SET_FLAG,	2);	// cnt2
    design.addCommand(18, ZRF.JUMP,	3);
    design.addCommand(18, ZRF.PARAM,	10);	// true
    design.addCommand(18, ZRF.SET_FLAG,	1);	// cnt1
    design.addCommand(18, ZRF.JUMP,	-66);
    design.addCommand(18, ZRF.FUNCTION,	28);	// end

    design.addCommand(19, ZRF.FUNCTION,	2);	// enemy?
    design.addCommand(19, ZRF.FUNCTION,	0);	// not
    design.addCommand(19, ZRF.IF,	6);
    design.addCommand(19, ZRF.LITERAL,	0);	// Ball
    design.addCommand(19, ZRF.FUNCTION,	10);	// piece?
    design.addCommand(19, ZRF.IF,	3);
    design.addCommand(19, ZRF.LITERAL,	1);	// true
    design.addCommand(19, ZRF.JUMP,	2);
    design.addCommand(19, ZRF.LITERAL,	0);	// false
    design.addCommand(19, ZRF.FUNCTION,	20);	// verify
//    design.addCommand(19, ZRF.PARAM,	0);	// $1
    design.addCommand(19, ZRF.ATTR,	0);	// with-ball? (evz: replaces previous command)
    design.addCommand(19, ZRF.FUNCTION,	0);	// not
    design.addCommand(19, ZRF.IF,	4);
    design.addCommand(19, ZRF.LITERAL,	0);	// Ball
    design.addCommand(19, ZRF.FUNCTION,	11);	// create
    design.addCommand(19, ZRF.JUMP,	2);
    design.addCommand(19, ZRF.FUNCTION,	26);	// capture
    design.addCommand(19, ZRF.FUNCTION,	25);	// to
    design.addCommand(19, ZRF.FUNCTION,	28);	// end


    design.addPiece("Ball", 0);
    design.addAttribute(0, 0, true);

    design.addPiece("Horse", 1);
    design.addAttribute(1, 0, false);
    design.addMove(1, 0, [4, 3, 0, 3, 4, 0], 0);
    design.addMove(1, 0, [4, 7, 0, 7, 4, 0], 0);
    design.addMove(1, 0, [2, 5, 0, 5, 2, 0], 0);
    design.addMove(1, 0, [2, 6, 0, 6, 2, 0], 0);
    design.addMove(1, 0, [1, 3, 0, 3, 1, 0], 0);
    design.addMove(1, 0, [1, 5, 0, 5, 1, 0], 0);
    design.addMove(1, 0, [0, 7, 0, 7, 0, 0], 0);
    design.addMove(1, 0, [0, 6, 0, 6, 0, 0], 0);

    design.addPiece("Horse-w-Ball", 2);
    design.addAttribute(2, 0, true);
    design.addMove(2, 0, [4, 3, 0, 3, 4, 0], 0);
    design.addMove(2, 0, [4, 7, 0, 7, 4, 0], 0);
    design.addMove(2, 0, [2, 5, 0, 5, 2, 0], 0);
    design.addMove(2, 0, [2, 6, 0, 6, 2, 0], 0);
    design.addMove(2, 0, [1, 3, 0, 3, 1, 0], 0);
    design.addMove(2, 0, [1, 5, 0, 5, 1, 0], 0);
    design.addMove(2, 0, [0, 7, 0, 7, 0, 0], 0);
    design.addMove(2, 0, [0, 6, 0, 6, 0, 0], 0);
    design.addMove(2, 1, [1], 1);
    design.addMove(2, 1, [0], 1);
    design.addMove(2, 1, [4], 1);
    design.addMove(2, 1, [2], 1);
    design.addMove(2, 1, [3], 1);
    design.addMove(2, 1, [5], 1);
    design.addMove(2, 1, [7], 1);
    design.addMove(2, 1, [6], 1);
    design.addMove(2, 2, [1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [4, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [2, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [5, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [7, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 2, [6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(2, 3, [4, 3, 3, 4], 3);
    design.addMove(2, 3, [4, 7, 7, 4], 3);
    design.addMove(2, 3, [2, 5, 5, 2], 3);
    design.addMove(2, 3, [2, 6, 6, 2], 3);
    design.addMove(2, 3, [1, 3, 3, 1], 3);
    design.addMove(2, 3, [1, 5, 5, 1], 3);
    design.addMove(2, 3, [0, 7, 7, 0], 3);
    design.addMove(2, 3, [0, 6, 6, 0], 3);

    design.addPiece("Elephant", 3);
    design.addAttribute(3, 0, false);
    design.addMove(3, 4, [1, 0], 0);
    design.addMove(3, 4, [0, 0], 0);
    design.addMove(3, 4, [4, 0], 0);
    design.addMove(3, 4, [2, 0], 0);
    design.addMove(3, 4, [3, 0], 0);
    design.addMove(3, 4, [5, 0], 0);
    design.addMove(3, 4, [7, 0], 0);
    design.addMove(3, 4, [6, 0], 0);

    design.addPiece("Elephant-w-Ball", 4);
    design.addAttribute(4, 0, true);
    design.addMove(4, 4, [1, 0], 0);
    design.addMove(4, 4, [0, 0], 0);
    design.addMove(4, 4, [4, 0], 0);
    design.addMove(4, 4, [2, 0], 0);
    design.addMove(4, 4, [3, 0], 0);
    design.addMove(4, 4, [5, 0], 0);
    design.addMove(4, 4, [7, 0], 0);
    design.addMove(4, 4, [6, 0], 0);
    design.addMove(4, 5, [4, 3], 1);
    design.addMove(4, 5, [4, 7], 1);
    design.addMove(4, 5, [2, 5], 1);
    design.addMove(4, 5, [2, 6], 1);
    design.addMove(4, 5, [1, 3], 1);
    design.addMove(4, 5, [1, 5], 1);
    design.addMove(4, 5, [0, 7], 1);
    design.addMove(4, 5, [0, 6], 1);
    design.addMove(4, 6, [4, 3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [4, 7, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [2, 5, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [2, 6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [1, 3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [1, 5, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [0, 7, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 6, [0, 6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(4, 7, [1], 3);
    design.addMove(4, 7, [0], 3);
    design.addMove(4, 7, [4], 3);
    design.addMove(4, 7, [2], 3);
    design.addMove(4, 7, [3], 3);
    design.addMove(4, 7, [5], 3);
    design.addMove(4, 7, [7], 3);
    design.addMove(4, 7, [6], 3);

    design.addPiece("Lion", 5);
    design.addAttribute(5, 0, false);
    design.addMove(5, 8, [4, 3, 0, 3, 4, 0], 0);
    design.addMove(5, 8, [4, 7, 0, 7, 4, 0], 0);
    design.addMove(5, 8, [2, 5, 0, 5, 2, 0], 0);
    design.addMove(5, 8, [2, 6, 0, 6, 2, 0], 0);
    design.addMove(5, 8, [1, 3, 0, 3, 1, 0], 0);
    design.addMove(5, 8, [1, 5, 0, 5, 1, 0], 0);
    design.addMove(5, 8, [0, 7, 0, 7, 0, 0], 0);
    design.addMove(5, 8, [0, 6, 0, 6, 0, 0], 0);
    design.addMove(5, 9, [1, 0], 0);
    design.addMove(5, 9, [0, 0], 0);
    design.addMove(5, 9, [4, 0], 0);
    design.addMove(5, 9, [2, 0], 0);
    design.addMove(5, 9, [3, 0], 0);
    design.addMove(5, 9, [5, 0], 0);
    design.addMove(5, 9, [7, 0], 0);
    design.addMove(5, 9, [6, 0], 0);

    design.addPiece("Lion-w-Ball", 6);
    design.addAttribute(6, 0, true);
    design.addMove(6, 8, [4, 3, 0, 3, 4, 0], 0);
    design.addMove(6, 8, [4, 7, 0, 7, 4, 0], 0);
    design.addMove(6, 8, [2, 5, 0, 5, 2, 0], 0);
    design.addMove(6, 8, [2, 6, 0, 6, 2, 0], 0);
    design.addMove(6, 8, [1, 3, 0, 3, 1, 0], 0);
    design.addMove(6, 8, [1, 5, 0, 5, 1, 0], 0);
    design.addMove(6, 8, [0, 7, 0, 7, 0, 0], 0);
    design.addMove(6, 8, [0, 6, 0, 6, 0, 0], 0);
    design.addMove(6, 9, [1, 0], 0);
    design.addMove(6, 9, [0, 0], 0);
    design.addMove(6, 9, [4, 0], 0);
    design.addMove(6, 9, [2, 0], 0);
    design.addMove(6, 9, [3, 0], 0);
    design.addMove(6, 9, [5, 0], 0);
    design.addMove(6, 9, [7, 0], 0);
    design.addMove(6, 9, [6, 0], 0);
    design.addMove(6, 10, [4, 3], 1);
    design.addMove(6, 10, [4, 7], 1);
    design.addMove(6, 10, [2, 5], 1);
    design.addMove(6, 10, [2, 6], 1);
    design.addMove(6, 10, [1, 3], 1);
    design.addMove(6, 10, [1, 5], 1);
    design.addMove(6, 10, [0, 7], 1);
    design.addMove(6, 10, [0, 6], 1);
    design.addMove(6, 11, [1], 1);
    design.addMove(6, 11, [0], 1);
    design.addMove(6, 11, [4], 1);
    design.addMove(6, 11, [2], 1);
    design.addMove(6, 11, [3], 1);
    design.addMove(6, 11, [5], 1);
    design.addMove(6, 11, [7], 1);
    design.addMove(6, 11, [6], 1);
    design.addMove(6, 12, [4, 3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [4, 7, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [2, 5, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [2, 6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [1, 3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [1, 5, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [0, 7, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 12, [0, 6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [4, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [2, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [3, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [5, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [7, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 13, [6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 2);
    design.addMove(6, 14, [4, 3, 3, 4], 3);
    design.addMove(6, 14, [4, 7, 7, 4], 3);
    design.addMove(6, 14, [2, 5, 5, 2], 3);
    design.addMove(6, 14, [2, 6, 6, 2], 3);
    design.addMove(6, 14, [1, 3, 3, 1], 3);
    design.addMove(6, 14, [1, 5, 5, 1], 3);
    design.addMove(6, 14, [0, 7, 7, 0], 3);
    design.addMove(6, 14, [0, 6, 6, 0], 3);
    design.addMove(6, 15, [1], 3);
    design.addMove(6, 15, [0], 3);
    design.addMove(6, 15, [4], 3);
    design.addMove(6, 15, [2], 3);
    design.addMove(6, 15, [3], 3);
    design.addMove(6, 15, [5], 3);
    design.addMove(6, 15, [7], 3);
    design.addMove(6, 15, [6], 3);

    design.addPiece("Keeper", 7);
    design.addAttribute(7, 0, false);
    design.addMove(7, 16, [1, 0], 0);
    design.addMove(7, 16, [0, 0], 0);
    design.addMove(7, 16, [4, 0], 0);
    design.addMove(7, 16, [2, 0], 0);
    design.addMove(7, 16, [7, 0], 0);
    design.addMove(7, 16, [3, 0], 0);
    design.addMove(7, 16, [6, 0], 0);
    design.addMove(7, 16, [5, 0], 0);
    design.addMove(7, 17, [4, 3, 0, 3, 4, 0], 0);
    design.addMove(7, 17, [4, 7, 0, 7, 4, 0], 0);
    design.addMove(7, 17, [2, 5, 0, 5, 2, 0], 0);
    design.addMove(7, 17, [2, 6, 0, 6, 2, 0], 0);
    design.addMove(7, 17, [1, 3, 0, 3, 1, 0], 0);
    design.addMove(7, 17, [1, 5, 0, 5, 1, 0], 0);
    design.addMove(7, 17, [0, 7, 0, 7, 0, 0], 0);
    design.addMove(7, 17, [0, 6, 0, 6, 0, 0], 0);

    design.addPiece("Keeper-w-Ball", 8);
    design.addAttribute(8, 0, true);
    design.addMove(8, 16, [1, 0], 0);
    design.addMove(8, 16, [0, 0], 0);
    design.addMove(8, 16, [4, 0], 0);
    design.addMove(8, 16, [2, 0], 0);
    design.addMove(8, 16, [7, 0], 0);
    design.addMove(8, 16, [3, 0], 0);
    design.addMove(8, 16, [6, 0], 0);
    design.addMove(8, 16, [5, 0], 0);
    design.addMove(8, 17, [4, 3, 0, 3, 4, 0], 0);
    design.addMove(8, 17, [4, 7, 0, 7, 4, 0], 0);
    design.addMove(8, 17, [2, 5, 0, 5, 2, 0], 0);
    design.addMove(8, 17, [2, 6, 0, 6, 2, 0], 0);
    design.addMove(8, 17, [1, 3, 0, 3, 1, 0], 0);
    design.addMove(8, 17, [1, 5, 0, 5, 1, 0], 0);
    design.addMove(8, 17, [0, 7, 0, 7, 0, 0], 0);
    design.addMove(8, 17, [0, 6, 0, 6, 0, 0], 0);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 4, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 7, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 6, 1, 1, 1, 1, 1], 1);
    design.addMove(8, 18, [0, 0, 0, 0, 0, 5, 1, 1, 1, 1, 1], 1);

    design.addPiece("Red-Card", 9);
    design.addAttribute(9, 0, false);
    design.addDrop(9, 19, [0], 4);

    design.setup("Black", "Keeper", 4);
    design.setup("Black", "Lion", 11);
    design.setup("Black", "Lion", 15);
    design.setup("Black", "Elephant", 19);
    design.setup("Black", "Elephant", 21);
    design.setup("Black", "Elephant", 23);
    design.setup("Black", "Elephant", 25);
    design.setup("Black", "Horse", 28);
    design.setup("Black", "Horse", 30);
    design.setup("Black", "Horse", 32);
    design.setup("Black", "Horse", 34);
    design.reserve("Black", "Red-Card", 10);
    design.setup("Neutral", "Ball", 67);
    design.setup("White", "Horse", 100);
    design.setup("White", "Horse", 102);
    design.setup("White", "Horse", 104);
    design.setup("White", "Horse", 106);
    design.setup("White", "Elephant", 109);
    design.setup("White", "Elephant", 111);
    design.setup("White", "Elephant", 113);
    design.setup("White", "Elephant", 115);
    design.setup("White", "Lion", 119);
    design.setup("White", "Lion", 123);
    design.setup("White", "Keeper", 130);
    design.reserve("White", "Red-Card", 10);

}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("NeutralBall", "Neutral Ball");
    view.defPiece("WhiteBall", "White Ball");
    view.defPiece("BlackBall", "Black Ball");
    view.defPiece("WhiteHorse", "White Horse");
    view.defPiece("BlackHorse", "Black Horse");
    view.defPiece("WhiteHorse-w-Ball", "White Horse-w-Ball");
    view.defPiece("BlackHorse-w-Ball", "Black Horse-w-Ball");
    view.defPiece("WhiteElephant", "White Elephant");
    view.defPiece("BlackElephant", "Black Elephant");
    view.defPiece("WhiteElephant-w-Ball", "White Elephant-w-Ball");
    view.defPiece("BlackElephant-w-Ball", "Black Elephant-w-Ball");
    view.defPiece("WhiteLion", "White Lion");
    view.defPiece("BlackLion", "Black Lion");
    view.defPiece("WhiteLion-w-Ball", "White Lion-w-Ball");
    view.defPiece("BlackLion-w-Ball", "Black Lion-w-Ball");
    view.defPiece("WhiteKeeper", "White Keeper");
    view.defPiece("BlackKeeper", "Black Keeper");
    view.defPiece("WhiteKeeper-w-Ball", "White Keeper-w-Ball");
    view.defPiece("BlackKeeper-w-Ball", "Black Keeper-w-Ball");
    view.defPiece("WhiteRed-Card", "White Red-Card");
    view.defPiece("BlackRed-Card", "Black Red-Card");
 
    view.defPosition("a15", 22, 14, 32, 32);
    view.defPosition("b15", 54, 14, 32, 32);
    view.defPosition("c15", 86, 14, 32, 32);
    view.defPosition("d15", 118, 14, 32, 32);
    view.defPosition("e15", 150, 14, 32, 32);
    view.defPosition("f15", 182, 14, 32, 32);
    view.defPosition("g15", 214, 14, 32, 32);
    view.defPosition("h15", 246, 14, 32, 32);
    view.defPosition("i15", 278, 14, 32, 32);
    view.defPosition("a14", 22, 46, 32, 32);
    view.defPosition("b14", 54, 46, 32, 32);
    view.defPosition("c14", 86, 46, 32, 32);
    view.defPosition("d14", 118, 46, 32, 32);
    view.defPosition("e14", 150, 46, 32, 32);
    view.defPosition("f14", 182, 46, 32, 32);
    view.defPosition("g14", 214, 46, 32, 32);
    view.defPosition("h14", 246, 46, 32, 32);
    view.defPosition("i14", 278, 46, 32, 32);
    view.defPosition("a13", 22, 78, 32, 32);
    view.defPosition("b13", 54, 78, 32, 32);
    view.defPosition("c13", 86, 78, 32, 32);
    view.defPosition("d13", 118, 78, 32, 32);
    view.defPosition("e13", 150, 78, 32, 32);
    view.defPosition("f13", 182, 78, 32, 32);
    view.defPosition("g13", 214, 78, 32, 32);
    view.defPosition("h13", 246, 78, 32, 32);
    view.defPosition("i13", 278, 78, 32, 32);
    view.defPosition("a12", 22, 110, 32, 32);
    view.defPosition("b12", 54, 110, 32, 32);
    view.defPosition("c12", 86, 110, 32, 32);
    view.defPosition("d12", 118, 110, 32, 32);
    view.defPosition("e12", 150, 110, 32, 32);
    view.defPosition("f12", 182, 110, 32, 32);
    view.defPosition("g12", 214, 110, 32, 32);
    view.defPosition("h12", 246, 110, 32, 32);
    view.defPosition("i12", 278, 110, 32, 32);
    view.defPosition("a11", 22, 142, 32, 32);
    view.defPosition("b11", 54, 142, 32, 32);
    view.defPosition("c11", 86, 142, 32, 32);
    view.defPosition("d11", 118, 142, 32, 32);
    view.defPosition("e11", 150, 142, 32, 32);
    view.defPosition("f11", 182, 142, 32, 32);
    view.defPosition("g11", 214, 142, 32, 32);
    view.defPosition("h11", 246, 142, 32, 32);
    view.defPosition("i11", 278, 142, 32, 32);
    view.defPosition("a10", 22, 174, 32, 32);
    view.defPosition("b10", 54, 174, 32, 32);
    view.defPosition("c10", 86, 174, 32, 32);
    view.defPosition("d10", 118, 174, 32, 32);
    view.defPosition("e10", 150, 174, 32, 32);
    view.defPosition("f10", 182, 174, 32, 32);
    view.defPosition("g10", 214, 174, 32, 32);
    view.defPosition("h10", 246, 174, 32, 32);
    view.defPosition("i10", 278, 174, 32, 32);
    view.defPosition("a9", 22, 206, 32, 32);
    view.defPosition("b9", 54, 206, 32, 32);
    view.defPosition("c9", 86, 206, 32, 32);
    view.defPosition("d9", 118, 206, 32, 32);
    view.defPosition("e9", 150, 206, 32, 32);
    view.defPosition("f9", 182, 206, 32, 32);
    view.defPosition("g9", 214, 206, 32, 32);
    view.defPosition("h9", 246, 206, 32, 32);
    view.defPosition("i9", 278, 206, 32, 32);
    view.defPosition("a8", 22, 238, 32, 32);
    view.defPosition("b8", 54, 238, 32, 32);
    view.defPosition("c8", 86, 238, 32, 32);
    view.defPosition("d8", 118, 238, 32, 32);
    view.defPosition("e8", 150, 238, 32, 32);
    view.defPosition("f8", 182, 238, 32, 32);
    view.defPosition("g8", 214, 238, 32, 32);
    view.defPosition("h8", 246, 238, 32, 32);
    view.defPosition("i8", 278, 238, 32, 32);
    view.defPosition("a7", 22, 270, 32, 32);
    view.defPosition("b7", 54, 270, 32, 32);
    view.defPosition("c7", 86, 270, 32, 32);
    view.defPosition("d7", 118, 270, 32, 32);
    view.defPosition("e7", 150, 270, 32, 32);
    view.defPosition("f7", 182, 270, 32, 32);
    view.defPosition("g7", 214, 270, 32, 32);
    view.defPosition("h7", 246, 270, 32, 32);
    view.defPosition("i7", 278, 270, 32, 32);
    view.defPosition("a6", 22, 302, 32, 32);
    view.defPosition("b6", 54, 302, 32, 32);
    view.defPosition("c6", 86, 302, 32, 32);
    view.defPosition("d6", 118, 302, 32, 32);
    view.defPosition("e6", 150, 302, 32, 32);
    view.defPosition("f6", 182, 302, 32, 32);
    view.defPosition("g6", 214, 302, 32, 32);
    view.defPosition("h6", 246, 302, 32, 32);
    view.defPosition("i6", 278, 302, 32, 32);
    view.defPosition("a5", 22, 334, 32, 32);
    view.defPosition("b5", 54, 334, 32, 32);
    view.defPosition("c5", 86, 334, 32, 32);
    view.defPosition("d5", 118, 334, 32, 32);
    view.defPosition("e5", 150, 334, 32, 32);
    view.defPosition("f5", 182, 334, 32, 32);
    view.defPosition("g5", 214, 334, 32, 32);
    view.defPosition("h5", 246, 334, 32, 32);
    view.defPosition("i5", 278, 334, 32, 32);
    view.defPosition("a4", 22, 366, 32, 32);
    view.defPosition("b4", 54, 366, 32, 32);
    view.defPosition("c4", 86, 366, 32, 32);
    view.defPosition("d4", 118, 366, 32, 32);
    view.defPosition("e4", 150, 366, 32, 32);
    view.defPosition("f4", 182, 366, 32, 32);
    view.defPosition("g4", 214, 366, 32, 32);
    view.defPosition("h4", 246, 366, 32, 32);
    view.defPosition("i4", 278, 366, 32, 32);
    view.defPosition("a3", 22, 398, 32, 32);
    view.defPosition("b3", 54, 398, 32, 32);
    view.defPosition("c3", 86, 398, 32, 32);
    view.defPosition("d3", 118, 398, 32, 32);
    view.defPosition("e3", 150, 398, 32, 32);
    view.defPosition("f3", 182, 398, 32, 32);
    view.defPosition("g3", 214, 398, 32, 32);
    view.defPosition("h3", 246, 398, 32, 32);
    view.defPosition("i3", 278, 398, 32, 32);
    view.defPosition("a2", 22, 430, 32, 32);
    view.defPosition("b2", 54, 430, 32, 32);
    view.defPosition("c2", 86, 430, 32, 32);
    view.defPosition("d2", 118, 430, 32, 32);
    view.defPosition("e2", 150, 430, 32, 32);
    view.defPosition("f2", 182, 430, 32, 32);
    view.defPosition("g2", 214, 430, 32, 32);
    view.defPosition("h2", 246, 430, 32, 32);
    view.defPosition("i2", 278, 430, 32, 32);
    view.defPosition("a1", 22, 462, 32, 32);
    view.defPosition("b1", 54, 462, 32, 32);
    view.defPosition("c1", 86, 462, 32, 32);
    view.defPosition("d1", 118, 462, 32, 32);
    view.defPosition("e1", 150, 462, 32, 32);
    view.defPosition("f1", 182, 462, 32, 32);
    view.defPosition("g1", 214, 462, 32, 32);
    view.defPosition("h1", 246, 462, 32, 32);
    view.defPosition("i1", 278, 462, 32, 32);

	Dagaz.Model.defPopups( view);
	
	var viewExt = Dagaz.View.getViewExt();
	viewExt.defFlipBoard( "FlipBoard");
	viewExt.setPiece4ToMove( "Keeper");
}
