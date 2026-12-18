// Tests for T10-T12 (board geometry) and the starting position.
(function () {
  const make = async (boardCode, extra) => {
    const parsed = await ZRF.parser.load('(game (title "t") (players White Black) ' + boardCode + ' ' + (extra || '') + ')');
    const model = ZRF.model.build(parsed, 0);
    return Object.assign(ZRF.board.build(model), { model });
  };
  const GRID = `(board (grid (start-rectangle 10 20 40 50)
      (dimensions ("a/b/c" (30 0)) ("3/2/1" (0 30)))
      (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0) (ne 1 -1))))`;

  ZRF.test('board: grid names, order and rectangles', async (eq) => {
    const { board, warnings } = await make(GRID);
    eq(warnings, []);
    eq(board.positions.map((p) => p.name), ['a3', 'a2', 'a1', 'b3', 'b2', 'b1', 'c3', 'c2', 'c1']);
    eq(board.positions[board.index('a3')].rect, [10, 20, 40, 50]);
    eq(board.positions[board.index('c1')].rect, [70, 80, 100, 110]);
    eq(board.bounds(), [10, 20, 100, 110]);
  });

  ZRF.test('board: links, edges and opposite', async (eq) => {
    const { board } = await make(GRID);
    const at = (p, d) => board.name(board.step(board.index(p), d));
    eq([at('a1', 'n'), at('a1', 'e'), at('a1', 'ne'), at('a1', 's'), at('a1', 'w'), at('c3', 'ne')], ['a2', 'b1', 'b2', null, null, null]);
    eq(board.name(board.opposite(board.index('b2'), 'ne')), 'a1');      // opposite of ne, though no "sw" exists
    eq(board.name(board.opposite(board.index('b2'), 'n')), 'b1');
    eq(board.step(board.index('a1'), 'nowhere'), -1);
    eq(board.neighbours(board.index('b2')).map((n) => n.dir + board.name(n.to)), ['nb3', 'ec2', 'sb1', 'wa2', 'nec3']);
  });

  ZRF.test('board: three dimensions (reference example)', async (eq) => {
    const { board } = await make(`(board (grid (start-rectangle 4 4 31 31)
      (dimensions ("I-/II-" (0 80)) ("a/b" (58 0)) ("1/2" (29 14)))
      (directions (up 0 0 1) (e 0 1 0))))`);
    eq(board.positions.map((p) => p.name), ['I-a1', 'I-a2', 'I-b1', 'I-b2', 'II-a1', 'II-a2', 'II-b1', 'II-b2']);
    eq(board.positions[board.index('II-b2')].rect, [4 + 58 + 29, 4 + 80 + 14, 31 + 58 + 29, 31 + 80 + 14]);
    eq(board.name(board.step(board.index('I-a1'), 'up')), 'I-a2');
  });

  ZRF.test('board: explicit positions, links, dummy', async (eq) => {
    const { board, warnings } = await make(`(board (positions (x 0 0 10 10) (y 20 0 30 10)) (links e (x y)) (links w (y x) (y nope)) (dummy hold))`);
    eq(board.positions.map((p) => [p.name, !!p.rect, p.dummy]), [['x', true, false], ['y', true, false], ['hold', false, true]]);
    eq(board.name(board.step(0, 'e')), 'y');
    eq(board.name(board.step(1, 'w')), 'x');
    eq(board.step(1, 'e'), -1);                       // links are one-way
    eq(warnings, ['links w: unknown position "nope"']);
  });

  ZRF.test('board: links may name positions defined further down (Morris, Akron)', async (eq) => {
    const { board, warnings } = await make(`(board (links e (x y) (y end)) (positions (x 0 0 10 10) (y 20 0 30 10)) (dummy end))`);
    eq(warnings, []);
    eq([board.name(board.step(board.index('x'), 'e')), board.name(board.step(board.index('y'), 'e'))], ['y', 'end']);
  });

  ZRF.test('board: unlink (position, pair, direction) and kill-positions', async (eq) => {
    const { board } = await make(GRID.replace('))))', '))) (unlink b2 (a1 b1) (c1 n)) (kill-positions a3))'));
    const at = (p, d) => board.name(board.step(board.index(p), d));
    eq([at('a2', 'e'), at('b1', 'n'), at('c2', 'w')], [null, null, null]);   // all links into/out of b2 gone
    eq([at('a1', 'e'), at('b1', 'w')], [null, null]);                        // a1-b1 disconnected both ways
    eq([at('c1', 'n'), at('c2', 's')], [null, 'c1']);                         // only c1's n link removed
    eq([board.index('a3'), board.size, at('a2', 'n')], [-1, 8, null]);        // a3 killed, links to it dropped
    eq(at('c1', 'w'), 'b1');
  });

  ZRF.test('board: zones per player, symmetry, hit testing', async (eq) => {
    const { board } = await make(GRID.replace('))))', '))) (zone (name promo) (players White) (positions a3 b3)) (zone (name promo) (players Black) (positions a1)) (symmetry Black (n s) (s n)))'));
    eq([board.inZone('promo', 'White', board.index('a3')), board.inZone('promo', 'Black', board.index('a3')), board.inZone('promo', 'Black', board.index('a1'))], [true, false, true]);
    eq(board.zonePositions('promo', 'White').map((i) => board.name(i)), ['a3', 'b3']);
    eq(board.name(board.step(board.index('b2'), 'n', 'White')), 'b3');
    eq(board.name(board.step(board.index('b2'), 'n', 'Black')), 'b1');       // Black's "n" is "s"
    eq(board.name(board.positionAt(75, 85)), 'c1');
    eq(board.positionAt(5, 5), -1);
  });

  ZRF.test('board: warnings for unknown names', async (eq) => {
    const { warnings } = await make(GRID.replace('))))', '))) (zone (name z) (players White) (positions q9)) (kill-positions zz) (symmetry Black (up down)))'),
      '(board-setup (White (P x7)))');
    eq(warnings.length, 4);
  });

  ZRF.test('game: starting position with off-board pieces and attributes', async (eq) => {
    const { board, model } = await make(GRID,
      '(piece (name P) (attribute moved? false)) (piece (name K)) (board-setup (White (P a1 b1) (K off 3)) (Black (P a3)))');
    const st = ZRF.game.initialState(model, board);
    eq(st.cells[board.index('a1')], { type: 'P', owner: 'White', attrs: { 'moved?': false } });
    eq(st.cells[board.index('a3')].owner, 'Black');
    eq(st.cells.filter(Boolean).length, 3);
    eq(st.off, { White: { K: 3 }, Black: {} });
    st.cells[board.index('a1')].attrs['moved?'] = true;                          // attributes are per piece
    eq(st.cells[board.index('b1')].attrs['moved?'], false);
  });
})();
