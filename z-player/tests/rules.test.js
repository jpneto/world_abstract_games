// Tests for ZRF behaviour found with the second batch of games (Atomic,
// Backgammon, Square Peg Solitaire). See docs/zrf-notes.md.
(function () {
  async function setup(text) {
    const parsed = await ZRF.parser.load(text);
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    const state = ZRF.game.initialState(model, board);
    const play = (s, d) => { const m = engine.legalMoves(s).find((x) => engine.describe(x, s) === d); if (!m) throw new Error('no ' + d + ' in ' + engine.legalMoves(s).map((x) => engine.describe(x, s))); return ZRF.game.play(engine, s, m); };
    const at = (s, p) => { const c = s.cells[board.index(p)]; return c ? c.owner + ' ' + c.type : '.'; };
    return { model, engine, state, play, at };
  }
  const BOARD = `(board (grid (start-rectangle 0 0 10 10) (dimensions ("a/b/c" (10 0)) ("1" (0 10))) (directions (e 1 0) (w -1 0))))`;

  ZRF.test('rules: flip gives the piece to the previous player in (players)', async (eq) => {
    // Atomic: on ?d1's turn, "change-owner flip" must give the piece to red.
    const g = await setup(`(game (title "t") (players red ?d1 blue ?d2) (turn-order red ?d1 blue ?d2) ${BOARD}
      (piece (name P) (image red "p" blue "p") (drops ((verify empty?) (if (on-board? e) e change-owner flip back) add)))
      (board-setup (blue (P b1)) (red (P off 5)) (?d1 (P off 5))))`);
    let s = g.play(g.state, 'P @c1');          // red drops at c1 (nothing east of it)
    s = g.play(s, 'P @a1');                    // ?d1 drops at a1: b1 becomes ?d1's, then flips to red
    eq(g.at(s, 'b1'), 'red P');
  });

  ZRF.test('rules: two flips with a player listed twice (Backgammon)', async (eq) => {
    const g = await setup(`(game (title "t") (players L ?R D ?R) (turn-order L ?R D ?R) ${BOARD}
      (piece (name P) (image L "p" D "p") (drops ((verify empty?) e flip flip back add)))
      (board-setup (L (P b1) (P off 5)) (D (P c1) (P off 5))))`);
    let s = g.play(g.state, 'P @a1');          // L flips b1 twice: L -> ?R -> D
    eq(g.at(s, 'b1'), 'D P');
  });

  ZRF.test('rules: a forced pass is a stalemate only after a whole round of passes', async (eq) => {
    // A moves three times in a row; after its one drop it must pass, but B can still move.
    const g = await setup(`(game (title "t") (players A B) (turn-order A A A B) (pass-turn forced) ${BOARD}
      (piece (name P) (image A "p" B "p") (drops ((verify empty?) add)))
      (board-setup (A (P off 1)) (B (P off 1)))
      (count-condition (A B) stalemated))`);
    let s = g.play(g.state, 'P @a1');
    s = g.play(s, 'pass');
    eq(ZRF.game.result(g.engine, s, 1), null);   // A passes again next, but B still has a move
    s = g.play(s, 'pass');
    eq(ZRF.game.result(g.engine, s, 1), null);
    s = g.play(s, 'P @b1');                       // B drops; now nobody can move
    s = g.play(s, 'pass'); s = g.play(s, 'pass'); s = g.play(s, 'pass');
    eq(!!ZRF.game.result(g.engine, s, 1), true);
  });

  ZRF.test('rules: a game whose rules are in an engine plug-in is recognised', async (eq) => {
    const g = await setup(`(game (title "t") (engine "Axiom\\\\Peg\\\\axiom") (players P) (turn-order P) ${BOARD}
      (piece (name Peg) (image P "p")) (piece (name Dummy) (dummy) (moves (from)))
      (board-setup (P (Peg a1))))`);
    eq(g.model.rulesInEngine, true);
    const h = await setup(`(game (title "t") (engine "Engines\\\\Jello.dll") (players P) (turn-order P) ${BOARD}
      (piece (name Peg) (image P "p") (drops ((verify empty?) add)))
      (board-setup (P (Peg off 1))))`);
    eq(h.model.rulesInEngine, false);              // only the computer player is a plug-in
  });
})();
