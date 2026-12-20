// Tests for T25-T28 (computer player).
(function () {
  const BOARD = `(board (grid (start-rectangle 0 0 10 10)
      (dimensions ("a/b/c/d" (10 0)) ("4/3/2/1" (0 10)))
      (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0) (ne 1 -1) (nw -1 -1) (se 1 1) (sw -1 1))))`;
  const text = (body) => `(game (title "t") (players White Black) (turn-order White Black) ${BOARD} ${body})`;
  async function setup(body) {
    const parsed = await ZRF.parser.load(text(body));
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    return { model, board, engine, state: ZRF.game.initialState(model, board), search: ZRF.ai.createSearch(engine) };
  }
  // Three in a row wins; drops anywhere.
  const TTT = `(piece (name S) (image White "s" Black "s") (drops ((verify empty?) add)))
    (board-setup (White (S off 9)) (Black (S off 9)))
    (win-condition (White Black) (or (relative-config S e S e S) (relative-config S n S n S) (relative-config S ne S ne S) (relative-config S se S se S)))`;

  ZRF.test('ai: takes an immediate win', async (eq) => {
    const g = await setup(TTT);
    let s = g.state;
    for (const d of ['S @a1', 'S @a4', 'S @b1', 'S @b4']) s = ZRF.game.play(g.engine, s, g.engine.legalMoves(s).find((m) => g.engine.describe(m, s) === d));
    const r = g.search.think(s, { level: 'medium', timeMs: 3000 });
    eq([g.engine.describe(r.move, s), r.score > 500000], ['S @c1', true]);
  });

  ZRF.test('ai: blocks the opponent\'s win', async (eq) => {
    const g = await setup(TTT);
    let s = g.state;
    // Black has b4 and c4; d4 is taken by White, so a4 is Black's only winning square.
    for (const d of ['S @a1', 'S @b4', 'S @d4', 'S @c4']) s = ZRF.game.play(g.engine, s, g.engine.legalMoves(s).find((m) => g.engine.describe(m, s) === d));
    const r = g.search.think(s, { level: 'medium', timeMs: 3000 });
    eq(g.engine.describe(r.move, s), 'S @a4');
  });

  ZRF.test('ai: piece values follow mobility; royal pieces count zero', async (eq) => {
    const g = await setup(`(piece (name K) (image White "k" Black "k") (moves (n add)))
      (piece (name Q) (image White "q" Black "q") (moves (n (while empty? add n)) (e (while empty? add e)) (s (while empty? add s)) (w (while empty? add w))))
      (piece (name P) (image White "p" Black "p") (moves (n add)))
      (board-setup (White (K a1)) (Black (K d4)))
      (loss-condition (White Black) (checkmated K))`);
    const v = g.search.values;
    eq([v.get('K'), v.get('Q') > v.get('P'), v.get('P')], [0, true, 2]);
  });

  ZRF.test('ai: sees checkmate without the slow check filter', async (eq) => {
    // White rook a1, king c3; black king a3 (kings move one step in 8 directions)
    const k = '(piece (name K) (image White "k" Black "k") (moves (n (verify not-friend?) add) (e (verify not-friend?) add) (s (verify not-friend?) add) (w (verify not-friend?) add) (ne (verify not-friend?) add) (nw (verify not-friend?) add) (se (verify not-friend?) add) (sw (verify not-friend?) add)))';
    const r = '(piece (name R) (image White "r" Black "r") (moves (n (while empty? add n) (verify enemy?) add) (e (while empty? add e) (verify enemy?) add) (s (while empty? add s) (verify enemy?) add) (w (while empty? add w) (verify enemy?) add)))';
    const g = await setup(k + r + '(board-setup (White (K c3) (R d1)) (Black (K a4))) (loss-condition (White Black) (checkmated K))');
    const t = g.search.think(g.state, { level: 'medium', timeMs: 3000 });
    // Both R d1-d4 and R d1-a1 are mate
    eq([['R d1-d4', 'R d1-a1'].includes(g.engine.describe(t.move, g.state)), t.score > 500000], [true, true]);
  });

  ZRF.test('ai: the worker runs from a Blob on this page', async (eq) => {
    const body = TTT;
    const g = await setup(body);
    const client = new ZRF.ai.Client({ text: text(body), includes: {}, file: 't.zrf', gameIndex: 0, engine: g.engine });
    let s = g.state;
    for (const d of ['S @a1', 'S @a4', 'S @b1', 'S @b4']) s = ZRF.game.play(g.engine, s, g.engine.legalMoves(s).find((m) => g.engine.describe(m, s) === d));
    const r = await client.think(s, { level: 'medium', timeMs: 3000 });
    eq([client.workers.length > 0 && !client.local, g.engine.describe(r.move, s)], [true, 'S @c1']);
    client.destroy();
  });

  ZRF.test('ai: module sources are available for the worker', async (eq) => {
    const src = ZRFModule.source(['parser', 'model', 'board', 'moves', 'game', 'ai']);
    eq(['parser', 'model', 'board', 'moves', 'game', 'ai'].every((n) => src.indexOf('/* ' + n + ' */') >= 0), true);
  });

  // A 4x4 connection game: White joins rows 1 and 4, Black columns a and d.
  const CONNECT = `(piece (name S) (image White "s" Black "s") (drops ((verify empty?) add)))
    (board-setup (White (S off 16)) (Black (S off 16)))
    (win-condition (White) (absolute-config S (top)))`;
  const ZONES = `(zone (name top) (players White) (positions a4 b4 c4 d4)) (zone (name bottom) (players White) (positions a1 b1 c1 d1))
           (zone (name left) (players Black) (positions a1 a2 a3 a4)) (zone (name right) (players Black) (positions d1 d2 d3 d4))`;
  async function setupConnect() {
    const board = BOARD.replace(/\)$/, ' ' + ZONES + ')');
    const parsed = await ZRF.parser.load(`(game (title "t") (players White Black) (turn-order White Black) ${board} ${CONNECT})`);
    const model = ZRF.model.build(parsed, 0);
    const b = ZRF.board.build(model).board;
    const engine = ZRF.moves.createEngine(model, b);
    return { model, board: b, engine, state: ZRF.game.initialState(model, b) };
  }

  ZRF.test('ai: connection games are recognised, with each side\'s two edges', async (eq) => {
    const g = await setupConnect();
    const c = ZRF.ai.createEvaluator(g.engine).connection;
    eq(!!c, true);
    const names = (side) => c.edges.get(side).map((e) => e.map((p) => g.board.name(p)).sort().join(' ')).sort();
    eq(names('White'), ['a1 b1 c1 d1', 'a4 b4 c4 d4']);
    eq(names('Black'), ['a1 a2 a3 a4', 'd1 d2 d3 d4']);
    // Chess-like games (pieces move) are not connection games
    const h = await setup(`(piece (name K) (image White "k" Black "k") (moves (n add))) (board-setup (White (K a1)) (Black (K d4)))`);
    eq(ZRF.ai.createEvaluator(h.engine).connection, null);
  });

  ZRF.test('ai: resistance evaluation prefers a stone that helps connect, and sees a joined chain', async (eq) => {
    const g = await setupConnect();
    const ev = ZRF.ai.createEvaluator(g.engine);
    const put = (list) => { const s = Object.assign({}, g.state, { cells: g.state.cells.slice() }); for (const [p, o] of list) s.cells[g.board.index(p)] = { type: 'S', owner: o, attrs: {} }; return s; };
    eq(ev.evaluate(put([['b2', 'White']]), 'White') > 0, true);
    eq(ev.evaluate(put([['b2', 'White'], ['b3', 'White']]), 'White') > ev.evaluate(put([['b2', 'White']]), 'White'), true);
    eq(ev.evaluate(put([['b2', 'White'], ['b3', 'Black']]), 'White') < ev.evaluate(put([['b2', 'White']]), 'White'), true);
    eq(ev.evaluate(put([['b1', 'White'], ['b2', 'White'], ['b3', 'White'], ['b4', 'White']]), 'White'), 50000);
  });

  ZRF.test('ai: flipping games are recognised (drops that turn stones over)', async (eq) => {
    const g = await setup(`(piece (name D) (image White "d" Black "d") (drops ((verify empty?) (if (enemy? e) e flip back) add)))
      (board-setup (White (D off 9)) (Black (D off 9)))`);
    eq(ZRF.ai.createEvaluator(g.engine).flipping, true);
    const h = await setup(TTT);
    eq(ZRF.ai.createEvaluator(h.engine).flipping, false);
  });

  ZRF.test('ai: a position from earlier in the game counts as a draw in the search', async (eq) => {
    // White is a piece up and can only shuffle its king; Black's king too.
    const g = await setup(`(piece (name K) (image White "k" Black "k") (moves (e (verify empty?) add) (w (verify empty?) add)))
      (piece (name P) (image White "p" Black "p"))
      (board-setup (White (K a1) (P d1)) (Black (K a4)))
      (draw-condition (White Black) repetition)`);
    const s0 = g.state;
    const s1 = ZRF.game.play(g.engine, s0, g.engine.legalMoves(s0).find((m) => g.engine.describe(m, s0) === 'K a1-b1'));
    const s2 = ZRF.game.play(g.engine, s1, g.engine.legalMoves(s1).find((m) => g.engine.describe(m, s1) === 'K a4-b4'));
    // From s2, K b1-a1 then K b4-a4 would bring back s0: with s0 in the history the search avoids it.
    const r = g.search.think(s2, { level: 'hard', timeMs: 800, history: [s0, s1] });
    eq(g.engine.describe(r.move, s2) !== 'K b1-a1', true);
  });

  ZRF.test('ai: one search object playing both sides of tic-tac-toe draws', async (eq) => {
    // Scores in the position table are per side: reusing them for the other
    // side once made O "see" a win and walk into a loss.
    const B3 = `(board (grid (start-rectangle 0 0 10 10) (dimensions ("a/b/c" (10 0)) ("3/2/1" (0 10)))
      (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0) (ne 1 -1) (nw -1 -1) (se 1 1) (sw -1 1))))`;
    const parsed = await ZRF.parser.load(`(game (title "t") (players White Black) (turn-order White Black) ${B3} ${TTT})`);
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    const g = { engine, search: ZRF.ai.createSearch(engine) };
    let s = ZRF.game.initialState(model, board);
    for (let i = 0; i < 9; i++) {
      if (ZRF.game.result(g.engine, s, 1)) break;
      const r = g.search.think(s, { level: 'hard', timeMs: 400 });
      s = ZRF.game.play(g.engine, s, r.move);
    }
    const r = ZRF.game.result(g.engine, s, 1);
    eq(!!r && r.winners.length === 0, true);
  });

  ZRF.test('ai: root moves split between searches give the same best score', async (eq) => {
    const g = await setup(TTT);
    let s = g.state;
    for (const d of ['S @a1', 'S @a4', 'S @b2']) s = ZRF.game.play(g.engine, s, g.engine.legalMoves(s).find((m) => g.engine.describe(m, s) === d));
    const opts = { level: 'hard', timeMs: 20000, maxDepth: 4, noise: 0 };
    const whole = ZRF.ai.createSearch(g.engine).think(s, opts);
    const parts = [0, 1, 2].map((index) => ZRF.ai.createSearch(g.engine).think(s, Object.assign({}, opts, { split: { index, count: 3 } })));
    const both = ZRF.ai.combine(parts);
    eq([both.score, both.depth], [whole.score, 4]);
    // A share with no moves is ignored
    eq(ZRF.ai.combine([null, { empty: true }, whole]).score, whole.score);
  });

  ZRF.test('ai: a zone holding both edges is split into its two sides (Twixt borders)', async (eq) => {
    const zones = `(zone (name borders) (players White) (positions a4 b4 c4 d4 a1 b1 c1 d1))
           (zone (name borders) (players Black) (positions a1 a2 a3 a4 d1 d2 d3 d4))`;
    const board = BOARD.replace(/\)$/, ' ' + zones + ')');
    const parsed = await ZRF.parser.load(`(game (title "t") (players White Black) (turn-order White Black) ${board} ${CONNECT})`);
    const model = ZRF.model.build(parsed, 0);
    const b = ZRF.board.build(model).board;
    const c = ZRF.ai.detectConnection(ZRF.moves.createEngine(model, b));
    eq(!!c && c.kind, 'neighbours');
    const names = (side) => c.edges.get(side).map((e) => e.map((p) => b.name(p)).sort().join(' ')).sort();
    eq(names('White'), ['a1 b1 c1 d1', 'a4 b4 c4 d4']);
    eq(names('Black'), ['a1 a2 a3 a4', 'd1 d2 d3 d4']);
  });
})();
