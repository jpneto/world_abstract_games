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
    eq([!!client.worker, g.engine.describe(r.move, s)], [true, 'S @c1']);
    client.destroy();
  });

  ZRF.test('ai: module sources are available for the worker', async (eq) => {
    const src = ZRFModule.source(['parser', 'model', 'board', 'moves', 'game', 'ai']);
    eq(['parser', 'model', 'board', 'moves', 'game', 'ai'].every((n) => src.indexOf('/* ' + n + ' */') >= 0), true);
  });
})();
