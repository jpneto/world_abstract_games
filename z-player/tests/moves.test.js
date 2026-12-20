// Tests for T14-T20 (move interpreter and turn flow), on tiny made-up games.
(function () {
  // A 4x4 board a1..d4 with 8 directions; `pieces` and `setup` are ZRF text.
  async function game(pieces, setup, extra) {
    const text = `(game (title "t") (players White Black) (turn-order White Black)
      (board (grid (start-rectangle 0 0 10 10)
        (dimensions ("a/b/c/d" (10 0)) ("4/3/2/1" (0 10)))
        (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0) (ne 1 -1) (nw -1 -1) (se 1 1) (sw -1 1)))
        (zone (name top) (players White) (positions a4 b4 c4 d4))
        (zone (name top) (players Black) (positions a1 b1 c1 d1))
        (symmetry Black (n s) (s n) (ne se) (se ne) (nw sw) (sw nw)))
      ${pieces} (board-setup ${setup}) ${extra || ''})`;
    const parsed = await ZRF.parser.load(text);
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    const state = ZRF.game.initialState(model, board);
    const list = (s) => engine.legalMoves(s || state).map((m) => engine.describe(m, s || state)).sort();
    const play = (s, text) => {
      const m = engine.legalMoves(s).find((x) => engine.describe(x, s) === text);
      if (!m) throw new Error('no move "' + text + '" in ' + list(s).join(', '));
      return ZRF.game.play(engine, s, m);
    };
    const at = (s, name) => { const c = s.cells[board.index(name)]; return c ? c.owner[0] + c.type + (Object.keys(c.attrs).length ? JSON.stringify(c.attrs) : '') : '.'; };
    return { model, board, engine, state, list, play, at };
  }

  ZRF.test('moves: step, verify, while (slider) and edges', async (eq) => {
    const g = await game(`(piece (name R) (image White "r" Black "r")
        (moves (n (while empty? add n) (verify enemy?) add) (e (verify not-friend?) add)))`,
      '(White (R a1) (R b1)) (Black (R a3))');
    eq(g.list(), ['R a1-a2', 'R a1xa3', 'R b1-b2', 'R b1-b3', 'R b1-b4', 'R b1-c1']);
  });

  ZRF.test('moves: symmetry turns Black around; zones are per player', async (eq) => {
    const g = await game(`(piece (name P) (image White "p" Black "p")
        (moves (n (verify empty?) (if (in-zone? top) (add Q) else add))))
      (piece (name Q) (image White "q" Black "q"))`,
      '(White (P a3)) (Black (P d2))');
    eq(g.list(), ['P a3-a4=Q']);
    const s1 = g.play(g.state, 'P a3-a4=Q');
    eq(g.list(s1), ['P d2-d1=Q']);
    eq(g.at(s1, 'a4'), 'WQ');
  });

  ZRF.test('moves: cascade, from, to, mark, back (swap and castling-like)', async (eq) => {
    const g = await game(`(piece (name K) (image White "k" Black "k")
        (moves (e cascade (verify not-empty?) from w add)
               ((verify (position? a1)) e e (verify empty?) cascade e e (verify friend?) from back e to add)))`,
      '(White (K a1) (K b1) (K d1))');
    const moves = g.engine.legalMoves(g.state);
    const swap = moves.find((m) => m.movements.length === 2 && g.board.name(m.movements[0].to) === 'b1' && g.board.name(m.movements[1].to) === 'a1');
    eq(!!swap, true);
    const s1 = ZRF.game.apply ? null : ZRF.game.play(g.engine, g.state, swap);
    eq([g.at(s1, 'a1'), g.at(s1, 'b1')], ['WK', 'WK']);
  });

  ZRF.test('moves: castling pattern moves two pieces at once', async (eq) => {
    // K on a1 jumps to c1 (cascade), the piece on d1 goes to b1
    const g = await game(`(piece (name K) (image White "k" Black "k")
        (moves ((verify (position? a1)) e (verify empty?) e (verify empty?) cascade e (verify friend?) from back e to add)))`,
      '(White (K a1) (K d1))');
    const m = g.engine.legalMoves(g.state).find((x) => x.movements.length === 2);
    eq(m.movements.map((x) => g.board.name(x.from) + '>' + g.board.name(x.to)), ['a1>c1', 'd1>b1']);
    const s1 = ZRF.game.play(g.engine, g.state, m);
    eq([g.at(s1, 'a1'), g.at(s1, 'b1'), g.at(s1, 'c1'), g.at(s1, 'd1')], ['.', 'WK', 'WK', '.']);
  });

  ZRF.test('moves: capture, flip, change-owner, change-type, create, set-attribute', async (eq) => {
    const g = await game(`(piece (name X) (image White "x" Black "x") (attribute moved? false)
        (moves (n (capture e) (flip w) (change-type Y n) (create Black Y s) (set-attribute moved? true) add)))
      (piece (name Y) (image White "y" Black "y"))`,
      '(White (X b2)) (Black (X c3) (X a3) (X b4))');
    const s1 = g.play(g.state, 'X b2xb3');
    eq([g.at(s1, 'b3'), g.at(s1, 'c3'), g.at(s1, 'a3'), g.at(s1, 'b4'), g.at(s1, 'b2')],
      ['WX{"moved?":true}', '.', 'WX{"moved?":false}', 'BY{"moved?":false}', 'BY']);
  });

  ZRF.test('moves: add-copy leaves the original; flags and position flags', async (eq) => {
    const g = await game(`(piece (name C) (image White "c" Black "c")
        (moves (n (set-flag f true) (set-position-flag here true) (verify (flag? f)) (verify (position-flag? here)) add-copy)
               (e (verify (not-flag? never-set)) (verify (not-position-flag? here)) add)))`,
      '(White (C a1))');
    const s1 = g.play(g.state, 'C a1-a2');
    eq([g.at(s1, 'a1'), g.at(s1, 'a2')], ['WC', 'WC']);
    eq(g.list().includes('C a1-b1'), true);    // position flags are reset per rule
  });

  ZRF.test('moves: opposite and go', async (eq) => {
    const g = await game(`(piece (name G) (image White "g" Black "g")
        (moves (ne (opposite ne) (verify (position? b2)) n n add) (n mark e e (go mark) e add) (n (go from) w add)))`,
      '(White (G b2))');
    eq(g.list(), ['G b2-a2', 'G b2-b4', 'G b2-c3']);
  });

  ZRF.test('drops: everywhere, in a zone, at a position; off-board counts', async (eq) => {
    const g = await game(`(piece (name S) (image White "s" Black "s")
        (drops ((verify empty?) (verify (in-zone? top)) add)))
      (piece (name T) (image White "t" Black "t") (drops (top (verify empty?) add)))
      (piece (name U) (image White "u" Black "u") (drops (c2 add)))`,
      '(White (S off 1) (T off 2) (U off 1)) (Black (S off 1))');
    eq(g.list(), ['S @a4', 'S @b4', 'S @c4', 'S @d4', 'T @a4', 'T @b4', 'T @c4', 'T @d4', 'U @c2']);
    const s1 = g.play(g.state, 'S @a4');
    eq(s1.off.White.S, 0);
    const s2 = g.play(s1, 'S @a1');
    eq(g.list(s2).filter((m) => m.startsWith('S')), []);
  });

  ZRF.test('partial moves: a typed chain continues only with that move type', async (eq) => {
    const g = await game(`(piece (name M) (image White "m" Black "m")
        (moves (move-type jump)
               (n (verify enemy?) capture n (verify empty?) (add-partial jump))
               (e (verify enemy?) capture e (verify empty?) (add-partial jump))
               (move-type step) (e (verify empty?) add)))`,
      '(White (M a1)) (Black (M a2) (M b3))', '(move-priorities jump step)');
    eq(g.list(), ['M a1xa3']);                         // the step a1-b1 loses to the jump
    const s1 = g.play(g.state, 'M a1xa3');
    eq([g.board.name(s1.partial.pos), s1.partial.moveType, s1.turn], ['a3', 'jump', 0]);
    eq(g.list(s1), ['M a3xc3']);                       // only jumps continue the chain
    const s2 = g.play(s1, 'M a3xc3');
    eq([s2.partial, s2.turn], [null, 1]);              // nothing left to jump: Black's turn
    eq([g.at(s2, 'a2'), g.at(s2, 'b3'), g.at(s2, 'c3')], ['.', '.', 'WM']);
  });

  ZRF.test('partial moves: untyped chains allow any move; pass partial', async (eq) => {
    const piece = `(piece (name M) (image White "m" Black "m")
        (moves (n (verify enemy?) capture n (verify empty?) (add-partial)) (e (verify empty?) add)))`;
    const g = await game(piece, '(White (M a1)) (Black (M a2))', '(option "pass partial" true)');
    const t1 = g.play(g.state, 'M a1xa3');
    eq([g.board.name(t1.partial.pos), t1.turn], ['a3', 0]);
    eq(g.list(t1), ['M a3-b3', 'pass']);
    eq(g.play(t1, 'pass').turn, 1);
    const g2 = await game(piece, '(White (M a1)) (Black (M a2))');
    eq(g2.list(g2.play(g2.state, 'M a1xa3')), ['M a3-b3']);   // no passing without the option
  });

  ZRF.test('turn order: move types, moving another side, repeat', async (eq) => {
    const g = await game(`(piece (name A) (image White "a" Black "a")
        (moves (move-type one) (n (verify empty?) add) (move-type two) (e (verify empty?) add)))`,
      '(White (A a1)) (Black (A d4))',
      '(players White Black Ref) (turn-order (White one) repeat (Ref Black two) (White two))');
    eq(g.list(), ['A a1-a2']);
    const s1 = g.play(g.state, 'A a1-a2');
    eq(g.engine.currentTurn(s1), { player: 'Ref', movesFor: 'Black', moveType: 'two' });
    eq(g.list(s1), []);                               // Black's A on d4 cannot go e
    const s2 = ZRF.game.play(g.engine, s1, { pass: true, player: 'Black' });
    eq(g.engine.currentTurn(s2).player, 'White');
    const s3 = g.play(s2, 'A a2-b2');
    eq(s3.turn, 1);                                    // repeat goes back to (Ref Black two)
  });

  ZRF.test('pass turn options', async (eq) => {
    const stuck = '(White (A a1)) (Black (A d4))';
    const piece = '(piece (name A) (image White "a" Black "a") (moves (s (verify empty?) add)))';
    const forced = await game(piece, stuck, '(option "pass turn" forced)');
    eq(forced.list(), ['pass']);
    const always = await game(piece, '(White (A a2)) (Black (A d4))', '(pass-turn true)');
    eq(always.list(), ['A a2-a1', 'pass']);
    const never = await game(piece, stuck);
    eq(never.list(), []);
  });

  ZRF.test('check: no move may leave a checkmated-goal piece attacked', async (eq) => {
    const g = await game(`(piece (name K) (image White "k" Black "k") (moves (n (verify not-friend?) add) (e (verify not-friend?) add)))
        (piece (name R) (image White "r" Black "r") (moves (w (while empty? add w) (verify enemy?) add)))`,
      '(White (K a1)) (Black (R d2))', '(loss-condition (White Black) (checkmated K))');
    eq(g.list(), ['K a1-b1']);                           // a2 is attacked by the rook on row 2
    eq(g.engine.inCheck(g.state, 'White'), false);
  });

  ZRF.test('attacked? inside move rules', async (eq) => {
    // Kings may only step east onto squares the black rook attacks. Black's "s"
    // is mirrored to north on this board, so the rook on b1 attacks b2-b4.
    const g = await game(`(piece (name K) (image White "k" Black "k") (moves (e (verify not-attacked?) add)))
        (piece (name R) (image White "r" Black "r") (moves (s (while empty? add s) (verify enemy?) add)))`,
      '(White (K a3) (K a4) (K c1)) (Black (R b1))');
    eq(g.list(), ['K c1-d1']);
    eq(g.engine.isAttacked(g.state, g.board.index('b2'), 'White', 'K', null), true);
    eq(g.engine.isAttacked(g.state, g.board.index('c2'), 'White', 'K', null), false);
  });

  ZRF.test('maximal captures: only the longest chain', async (eq) => {
    const piece = `(piece (name M) (image White "m" Black "m")
        (moves (n (verify enemy?) capture n (verify empty?) (add-partial)) (e (verify enemy?) capture e (verify empty?) (add-partial))))`;
    const setup = '(White (M a1)) (Black (M a2) (M b1) (M b3))';   // a1xa3 then a3? no; a1xc1 then c1? no; but b1... see below
    const g = await game(piece, setup, '(option "maximal captures" true)');
    // a1 n: a2 enemy, a3 empty -> a3; from a3 e: b3 enemy, c3 empty -> chain of 2
    // a1 e: b1 enemy, c1 empty -> c1; from c1 nothing -> chain of 1
    eq(g.list(), ['M a1xa3']);
    const g2 = await game(piece, setup);
    eq(g2.list(), ['M a1xa3', 'M a1xc1']);
  });

  ZRF.test('moves: a cascade from a square to itself is not the key move (Abalone)', async (eq) => {
    // push: (go from) cascade from n to ... add  -> first movement a1>a1
    const g = await game(`(piece (name M) (image White "m" Black "m")
        (moves (n (verify friend?) (go from) cascade from n to add)))`,
      '(White (M a1) (M a2))');
    const m = g.engine.legalMoves(g.state)[0];
    eq(m.movements.map((x) => g.board.name(x.from) + '>' + g.board.name(x.to)), ['a1>a1', 'a1>a2']);
    eq([g.board.name(ZRF.moves.keyMovement(m).from), g.engine.describe(m, g.state)], ['a1', 'M a1-a2']);
  });

  ZRF.test('moves: Abalone push loop moves the line and leaves no copy behind', async (eq) => {
    // Abalone's 2push: the loop starts on the first stone, so the first cascade is a1>a1.
    const g = await game(`(piece (name M) (image White "m" Black "m")
        (moves (n (verify friend?) n (go from)
          (while (and not-empty? (on-board? n)) cascade from n to) add)))`,
      '(White (M a1) (M a2)) (Black (M a3))');
    const s = g.play(g.state, 'M a1-a2 (+2)');
    eq(['a1', 'a2', 'a3', 'a4'].map((p) => g.at(s, p)), ['.', 'WM', 'WM', 'BM']);
  });

  ZRF.test('recycle captures puts captured pieces back in the store', async (eq) => {
    const g = await game('(piece (name A) (image White "a" Black "a") (moves (n add)) (drops ((verify empty?) add)))',
      '(White (A a1)) (Black (A a2))', '(option "recycle captures" true)');
    const s1 = g.play(g.state, 'A a1xa2');
    eq(s1.off.Black, { A: 1 });
  });

  ZRF.test('moves: rules compiled to JavaScript give the same moves as the interpreter', async (eq) => {
    const pieces = `(piece (name Q) (image White "q" Black "q")
        (moves
          (n (while empty? add n) (verify enemy?) add)
          (ne (if (in-zone? top) (set-flag edge true)) (verify (or empty? enemy?)) (if (flag? edge) (add R) else add))
          (e (verify not-friend?) (if (piece? R) capture) add)
          ((verify (not-in-zone? top)) mark s (verify (on-board? s)) back w (verify (not (or friend? (piece? Q)))) add)))
      (piece (name R) (image White "r" Black "r") (moves (s (while (not-friend? s) s) add)))`;
    const setup = '(White (Q a1) (Q c3) (R b2)) (Black (Q a3) (R d3) (Q b4))';
    const run = async (interpret) => {
      ZRF.moves.interpret = interpret;
      try {
        const g = await game(pieces, setup);
        const s2 = ZRF.game.play(g.engine, g.state, g.engine.legalMoves(g.state)[0]);
        return [g.list(), g.list(s2)];
      } finally { ZRF.moves.interpret = false; }
    };
    const a = await run(true), b = await run(false);
    eq(b, a);
    eq(a[0].length > 3, true);
  });
})();
