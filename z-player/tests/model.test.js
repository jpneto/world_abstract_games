// Tests for T08 (game model and variant inheritance).
(function () {
  const build = async (text, index) => {
    const parsed = await ZRF.parser.load(text);
    const i = index === undefined ? parsed.games.findIndex((g) => g.kind === 'game') : index;
    return ZRF.model.build(parsed, i);
  };

  const GAME = `
    (define pawn-step ($1 (verify empty?) add))
    (game
      (title "Base")
      (description "Line one\\Line two")
      (players White Black)
      (turn-order White Black)
      (pass-turn forced)
      (board
        (image "images\\board.bmp" "images\\board2.bmp")
        (grid
          (start-rectangle 4 4 36 36)
          (dimensions ("a/b/c" (32 0)) ("3/2/1" (0 32)))
          (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0)))
        (symmetry Black (n s) (s n))
        (zone (name promo) (players White) (positions a3 b3 c3))
        (zone (name promo) (players Black) (positions a1 b1 c1))
        (unlink (a1 b1) c2 (a3 n))
        (kill-positions b2))
      (board-setup
        (White (Pawn a1 b1) (King c1 off 2))
        (Black (Pawn a3 b3) (King c3)))
      (piece (name Pawn) (notation "P") (help "Pawn: steps")
        (image White "w.bmp" Black "b.bmp")
        (attribute moved? false)
        (moves (move-type normal) (pawn-step n) (move-type capture) (n (verify enemy?) add)))
      (piece (name King) (image White "wk.bmp" Black "bk.bmp") (drops ((verify empty?) add)))
      (loss-condition (White Black) (pieces-remaining 0 King))
      (draw-condition (White Black) stalemated)
      (option "maximal captures" 2)
      (default))
    (variant (title "Kings only")
      (piece (name King) (image White "wk2.bmp" Black "bk2.bmp"))
      (win-condition White (absolute-config King (a3)))
      (option "pass turn" true))
    (variant (title "Three players")
      (players White Black ?Dice Neutral)
      (turn-order (White first) repeat (?Dice White) Black (Black Neutral move-wall)))`;

  ZRF.test('model: players, texts, turn order', async (eq) => {
    const m = await build(GAME);
    eq(m.title, 'Base');
    eq(m.description, 'Line one\nLine two');
    eq(m.players.map((p) => p.name), ['White', 'Black']);
    eq(m.turnOrder, { turns: [
      { player: 'White', movesFor: 'White', moveType: null },
      { player: 'Black', movesFor: 'Black', moveType: null }], repeatFrom: 0 });
    eq(m.warnings, []);
  });

  ZRF.test('model: board description', async (eq) => {
    const b = (await build(GAME)).board;
    eq(b.images, ['images\\board.bmp', 'images\\board2.bmp']);
    eq(b.grids[0].startRect, [4, 4, 36, 36]);
    eq(b.grids[0].dimensions, [{ names: ['a', 'b', 'c'], dx: 32, dy: 0 }, { names: ['3', '2', '1'], dx: 0, dy: 32 }]);
    eq(b.grids[0].directions[0], { name: 'n', offsets: [0, -1] });
    eq(b.symmetry, [{ player: 'Black', pairs: [['n', 's'], ['s', 'n']] }]);
    eq(b.zones.map((z) => [z.name, z.players, z.positions.length]), [['promo', ['White'], 3], ['promo', ['Black'], 3]]);
    eq(b.unlink, [['a1', 'b1'], ['c2'], ['a3', 'n']]);
    eq(b.killPositions, ['b2']);
  });

  ZRF.test('model: pieces, move blocks, setup with off', async (eq) => {
    const m = await build(GAME);
    const pawn = m.pieces.get('Pawn');
    eq([pawn.notation, pawn.help, pawn.images], ['P', 'Pawn: steps', { White: ['w.bmp'], Black: ['b.bmp'] }]);
    eq(pawn.attributes, [{ name: 'moved?', initial: false }]);
    eq(pawn.moves.map((mv) => [mv.moveType, ZRF.parser.toText(mv.code)]),
      [['normal', '(n (verify empty?) add)'], ['capture', '(n (verify enemy?) add)']]);
    eq(m.pieces.get('King').notation, 'King');
    eq(m.pieces.get('King').drops.length, 1);
    eq(m.setup, [
      { player: 'White', piece: 'Pawn', positions: ['a1', 'b1'], off: 0 },
      { player: 'White', piece: 'King', positions: ['c1'], off: 2 },
      { player: 'Black', piece: 'Pawn', positions: ['a3', 'b3'], off: 0 },
      { player: 'Black', piece: 'King', positions: ['c3'], off: 0 }]);
  });

  ZRF.test('model: conditions and options (old keywords too)', async (eq) => {
    const m = await build(GAME);
    eq(m.conditions.loss.map((c) => [c.players, ZRF.parser.toText(c.goal)]), [[['White', 'Black'], '(pieces-remaining 0 King)']]);
    eq(m.conditions.draw[0].goal, 'stalemated');
    eq(m.options['pass turn'], 'forced');
    eq(m.options['maximal captures'], 2);
    eq(m.options['recycle captures'], false);
  });

  ZRF.test('variant: pieces replaced by name, others inherited', async (eq) => {
    const m = await build(GAME, 1);
    eq([...m.pieces.keys()].sort(), ['King', 'Pawn']);
    eq(m.pieces.get('King').images.White, ['wk2.bmp']);
    eq(m.pieces.get('Pawn').moves.length, 2);
    eq(m.board.grids.length, 1);                          // board inherited
    eq(m.setup.length, 4);
  });

  ZRF.test('variant: own end conditions replace all of the game\'s', async (eq) => {
    const m = await build(GAME, 1);
    eq(m.conditions.loss.length, 0);
    eq(m.conditions.draw.length, 0);
    eq(m.conditions.win.map((c) => c.players), [['White']]);
  });

  ZRF.test('variant: options merge, default not inherited', async (eq) => {
    const parsed = await ZRF.parser.load(GAME);
    const m = ZRF.model.build(parsed, 1);
    eq(m.options['pass turn'], true);                    // variant wins over the game's (pass-turn forced)
    eq(m.options['maximal captures'], 2);                 // inherited
    eq(parsed.games[1].isDefault, false);
    eq(ZRF.model.effectiveSections(parsed, 1).sections.some((s) => ZRF.parser.head(s) === 'default'), false);
  });

  ZRF.test('variant: turn order forms, repeat, random players', async (eq) => {
    const m = await build(GAME, 2);
    eq(m.players.map((p) => [p.name, p.random]), [['White', false], ['Black', false], ['?Dice', true], ['Neutral', false]]);
    eq(m.turnOrder, { turns: [
      { player: 'White', movesFor: 'White', moveType: 'first' },
      { player: '?Dice', movesFor: 'White', moveType: null },
      { player: 'Black', movesFor: 'Black', moveType: null },
      { player: 'Black', movesFor: 'Neutral', moveType: 'move-wall' }], repeatFrom: 1 });
    eq(ZRF.model.activePlayers(m), ['White', '?Dice', 'Black']);
  });

  ZRF.test('variant: game section may come after the variants (Reversi)', async (eq) => {
    const parsed = await ZRF.parser.load(
      '(variant (title "Small") (board (image "s.bmp"))) (game (title "Big") (players A B) (board (image "b.bmp")) (loss-condition (A B) stalemated))');
    const m = ZRF.model.build(parsed, 0);
    eq(m.title, 'Small');
    eq(m.players.map((p) => p.name), ['A', 'B']);
    eq(m.board.images, ['s.bmp']);
  });

  ZRF.test('model: condition forms (bare player, no player list)', async (eq) => {
    const m = await build('(game (title "t") (players A B) (loss-condition A stalemated) (win-condition (total-piece-count 64)) (count-condition (A B) stalemated))');
    eq(m.conditions.loss[0].players, ['A']);
    eq(m.conditions.win[0].players, ['A', 'B']);
    eq(ZRF.parser.toText(m.conditions.win[0].goal), '(total-piece-count 64)');
    eq(m.conditions.count[0].players, ['A', 'B']);
  });

  ZRF.test('model: warnings for broken references', async (eq) => {
    const m = await build(`(game (title "t") (players A B) (turn-order A C)
      (board (zone (name z) (players D) (positions a1)) (grid (dimensions ("a/b" (1 0))) (directions (e 1 0 0))))
      (board-setup (A (Ghost a1)))
      (piece (name P) (image Z "p.bmp"))
      (strange-thing 1))`);
    const has = (s) => m.warnings.some((w) => w.indexOf(s) >= 0);
    eq([has('"C", which is not in (players'), has('unknown player "D"'), has('without (start-rectangle'),
        has('direction e has 3 offsets'), has('piece "Ghost"'), has('unknown player "Z"'),
        has('(strange-thing ...) ignored'), m.noEndCondition],
      [true, true, true, true, true, true, true, true]);
  });

  ZRF.test('model: image list marks board images', async (eq) => {
    const refs = ZRF.model.imageRefs(await build(GAME));
    eq(refs.filter((r) => r.isBoard).map((r) => r.file), ['images\\board.bmp', 'images\\board2.bmp']);
    eq(refs.find((r) => r.file === 'b.bmp'), { file: 'b.bmp', isBoard: false, piece: 'Pawn', player: 'Black', playerIndex: 1 });
  });
})();
