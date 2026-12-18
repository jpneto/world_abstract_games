// Tests for T22 (end of game) and the turn flow around it.
(function () {
  async function game(body, setup) {
    const text = `(game (title "t") (players White Black) (turn-order White Black)
      (board (grid (start-rectangle 0 0 10 10)
        (dimensions ("a/b/c/d" (10 0)) ("4/3/2/1" (0 10)))
        (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0) (ne 1 -1)))
        (zone (name goal) (players White) (positions a4 b4))
        (zone (name goal) (players Black) (positions a1 b1)))
      (piece (name K) (image White "k" Black "k") (moves (n (verify not-friend?) add) (e (verify not-friend?) add) (w (verify not-friend?) add) (s (verify not-friend?) add)))
      (piece (name S) (image White "s" Black "s") (drops ((verify empty?) add)))
      (board-setup ${setup}) ${body})`;
    const parsed = await ZRF.parser.load(text);
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    const state = ZRF.game.initialState(model, board);
    const play = (s, d) => { const m = engine.legalMoves(s).find((x) => engine.describe(x, s) === d); if (!m) throw new Error('no ' + d); return ZRF.game.play(engine, s, m); };
    const result = (s, repeats) => ZRF.game.result(engine, s || state, repeats || 1);
    const brief = (r) => (r ? (r.winners.length ? 'win:' + r.winners.join(',') : r.draw ? 'draw' : 'loss:' + r.losers.join(',')) : null);
    return { engine, board, state, play, result, brief };
  }

  ZRF.test('end: absolute-config with a zone (any position) and positions (all)', async (eq) => {
    const g = await game('(win-condition (White Black) (absolute-config K (goal)))', '(White (K a3)) (Black (K d1))');
    eq(g.brief(g.result()), null);
    eq(g.brief(g.result(g.play(g.state, 'K a3-a4'))), 'win:White');
    const h = await game('(win-condition (White) (absolute-config K (a4 b4)))', '(White (K a4) (K b3)) (Black (K d1))');
    eq(h.brief(h.result()), null);
    eq(h.brief(h.result(h.play(h.state, 'K b3-b4'))), 'win:White');
  });

  ZRF.test('end: opponent, not and any-owner occupants', async (eq) => {
    const g = await game('(loss-condition (White) (absolute-config (opponent K) (a4)))', '(White (K d4)) (Black (K a3))');
    eq(g.brief(g.result()), null);
    const s1 = g.play(g.play(g.state, 'K d4-d3'), 'K a3-a4');
    eq(g.brief(g.result(s1)), 'win:Black');
    const n = await game('(win-condition (White) (absolute-config (not (any-owner K)) (c2 c3)))', '(White (K c2)) (Black (K a1))');
    eq(n.brief(n.result(n.play(n.state, 'K c2-d2'))), 'win:White');
  });

  ZRF.test('end: relative-config (three in a row)', async (eq) => {
    const g = await game('(win-condition (White Black) (relative-config S e S e S))', '(White (S off 9)) (Black (S off 9))');
    let s = g.state;
    for (const d of ['S @a1', 'S @a4', 'S @b1', 'S @b4']) s = g.play(s, d);
    eq(g.brief(g.result(s)), null);
    eq(g.brief(g.result(g.play(s, 'S @c1'))), 'win:White');
  });

  ZRF.test('end: pieces-remaining, captured, total-piece-count without players', async (eq) => {
    const g = await game('(loss-condition (White Black) (pieces-remaining 0 K))', '(White (K a1)) (Black (K a2))');
    eq(g.brief(g.result(g.play(g.state, 'K a1xa2'))), 'win:White');
    const c = await game('(loss-condition (White Black) (captured K))', '(White (K a1)) (Black (K a2) (K d4))');
    eq(g.brief(c.result(c.play(c.state, 'K a1xa2'))), 'win:White');
    const t = await game('(win-condition (total-piece-count 3))', '(White (S off 9)) (Black (S off 9))');
    const s2 = t.play(t.play(t.state, 'S @a1'), 'S @a2');
    eq(t.brief(t.result(s2)), null);
    eq(t.brief(t.result(t.play(s2, 'S @a3'))), 'win:White');   // the side that just moved
  });

  ZRF.test('end: count-condition counts pieces', async (eq) => {
    const g = await game('(count-condition (total-piece-count 3))', '(White (S off 9) (K d4)) (Black (S off 9))');
    const s = g.play(g.play(g.state, 'S @a1'), 'S @a2');
    eq(g.brief(g.result(s)), 'win:White');                     // 2 against 1
    eq(g.result(s).reason.indexOf('White 2, Black 1') >= 0, true);
  });

  ZRF.test('end: no moves is a draw by default; stalemated can change that', async (eq) => {
    // White K on a4 is walled in by black kings it cannot take (no captures allowed here)
    const body = '';
    const g = await game(body, '(White (S off 1)) (Black (S off 0))');
    const s = g.play(g.state, 'S @a1');                       // Black has nothing to drop
    eq(g.brief(g.result(s)), 'draw');
    const h = await game('(loss-condition (White Black) stalemated)', '(White (S off 1)) (Black (S off 0))');
    eq(h.brief(h.result(h.play(h.state, 'S @a1'))), 'win:White');
  });

  ZRF.test('end: with forced passing, the game ends when nobody can move', async (eq) => {
    const g = await game('(pass-turn forced) (count-condition (White Black) stalemated)', '(White (S off 1)) (Black (S off 0))');
    const s1 = g.play(g.state, 'S @a1');
    eq(g.brief(g.result(s1)), null);                           // Black passes first
    const s2 = g.play(s1, 'pass');
    eq(g.brief(g.result(s2)), 'win:White');                    // White cannot move either: count
  });

  ZRF.test('end: checkmate, and stalemate as a draw', async (eq) => {
    // Kings step n/e/s/w and capture. White's king in the corner a4:
    // mate: Black kings on b4 (giving check) and b3 (guarding b4 and a3)
    const mate = await game('(loss-condition (White Black) (checkmated K))', '(White (K a4)) (Black (K b4) (K b3))');
    eq(mate.engine.legalMoves(mate.state).length, 0);
    eq(mate.brief(mate.result()), 'win:Black');
    eq(mate.result().reason, 'White loses: (checkmated K)');
    // stalemate: no check, but b4 and a3 are both covered
    const stale = await game('(loss-condition (White Black) (checkmated K))', '(White (K a4)) (Black (K b3) (K c4))');
    eq(stale.engine.legalMoves(stale.state).length, 0);
    eq(stale.brief(stale.result()), 'draw');
  });

  ZRF.test('end: third repetition is a draw by default', async (eq) => {
    const g = await game('', '(White (K a1)) (Black (K d4))');
    eq(g.brief(g.result(g.state, 2)), null);
    eq(g.brief(g.result(g.state, 3)), 'draw');
  });
})();
