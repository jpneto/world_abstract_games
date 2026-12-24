// Tests for set-up positions (src/record.js) and rule tests (src/ruletests.js)
(function () {
  const BOARD = `(board (grid (start-rectangle 0 0 10 10)
      (dimensions ("a/b/c" (10 0)) ("3/2/1" (0 10)))
      (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0))))`;
  // A drop game on 3x3: three in a row wins
  async function setup(extra) {
    const parsed = await ZRF.parser.load(`(game (title "t") (players X O) (turn-order X O) ${BOARD}
      (piece (name man) (image X "x" O "o") (drops ((verify empty?) add)))
      (piece (name Big-Stone) (image X "x" O "o") (drops ((verify empty?) add)))
      (board-setup (X (man off 5)) (O (man off 5)))
      (win-condition (X O) (relative-config man e man e man))
      ${extra || ''})`);
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    return { model, board, engine };
  }

  ZRF.test('setup: a set-up position goes to header lines and back', async (eq) => {
    const { model, board, engine } = await setup();
    const s = ZRF.game.initialState(model, board, engine);
    s.cells[board.index('a1')] = { type: 'man', owner: 'X', attrs: {} };
    s.cells[board.index('c1')] = { type: 'man', owner: 'X', attrs: {} };
    s.cells[board.index('b2')] = { type: 'Big-Stone', owner: 'O', attrs: {} };
    s.off = { X: { man: 2 }, O: { man: 1 } };
    s.turn = 1;
    const h = ZRF.record.setupHeaders(model, board, s);
    eq(h.Setup, 'X man a1 c1; O Big-Stone b2');
    eq(h['To move'], 'O');
    eq(h['In hand'], 'X man 2; O man 1');
    // through a saved record
    const text = ZRF.record.write({ game: 't', setup: h, moves: [{ player: 'O', text: 'man b1' }] });
    const back = ZRF.record.parse(text);
    eq(back.moves.length, 1);
    const s2 = ZRF.record.setupState(model, board, back.headers);
    eq(ZRF.game.positionKey(s2), ZRF.game.positionKey(Object.assign({}, s, { ply: 0 })));
    let err = '';
    try { ZRF.record.setupState(model, board, { Setup: 'X man z9' }); } catch (e) { err = e.message; }
    eq(/no position z9/.test(err), true);
    try { ZRF.record.setupState(model, board, { Setup: 'Y man a1' }); } catch (e) { err = e.message; }
    eq(/no player/.test(err), true);
    eq(ZRF.record.setupState(model, board, { Setup: 'empty' }).cells.every((c) => !c), true);
  });

  ZRF.test('rule tests: record expectations, pass, and fail after a rule change', async (eq) => {
    const g = await setup();
    const s = ZRF.game.initialState(g.model, g.board, g.engine);
    const moves = [];
    // X takes the top row
    for (const [p, to] of [['X', 'a3'], ['O', 'a2'], ['X', 'b3'], ['O', 'b2'], ['X', 'c3']]) {
      const legal = g.engine.legalMoves(s.ply === undefined ? s : s);
      moves.push({ player: p, text: null, to });
    }
    // Find each move's text by playing
    let st = s;
    for (const m of moves) {
      const mv = g.engine.legalMoves(st).find((x) => g.board.name(x.to !== undefined ? x.to : -1) === m.to || g.engine.describe(x, st).endsWith(m.to));
      m.text = ZRF.record.moveText(g.engine, st, mv);
      st = ZRF.game.play(g.engine, st, mv);
    }
    const test = { name: 'row', game: 't', setup: {}, moves: moves.map((m) => ({ player: m.player, text: m.text, full: null, rank: 0 })), expect: null };
    const first = ZRF.ruleTests.run(g.engine, test);
    eq(first.ok, true);
    eq(first.found.result.startsWith('X wins'), true);
    test.expect = { counts: first.found.counts, result: first.found.result, position: first.found.position };
    eq(test.expect.counts.slice(0, 2), [9, 8]);       // only men are in hand
    // Through the file format
    const suite = ZRF.ruleTests.parseSuite(ZRF.ruleTests.writeSuite([test]));
    eq(suite.tests.length, 1);
    eq(suite.tests[0].game, 't');
    eq(ZRF.ruleTests.run(g.engine, suite.tests[0]).ok, true);
    // Rules changed: a draw after four moves ends the game sooner
    const g2 = await setup('(draw-condition (X O) (total-piece-count 4))');
    const r2 = ZRF.ruleTests.run(g2.engine, suite.tests[0]);
    eq(r2.ok, false);
    eq(r2.at, 4);
    eq(/already over/.test(r2.message), true);
    // A set-up test
    const t3 = { name: 'puzzle', game: 't', setup: { Setup: 'X man a1 b1', 'To move': 'X', 'In hand': 'X man 1' }, moves: [], expect: null };
    const r3 = ZRF.ruleTests.run(g.engine, t3);
    eq(r3.found.counts, [7]);
    t3.expect = { counts: [8], result: null, position: null };
    eq(/7 legal moves, not 8/.test(ZRF.ruleTests.run(g.engine, t3).message), true);
  });
})();
