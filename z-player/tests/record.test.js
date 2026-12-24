// Tests for game records (src/record.js)
(function () {
  const BOARD = `(board (grid (start-rectangle 0 0 10 10)
      (dimensions ("a/b/c" (10 0)) ("3/2/1" (0 10)))
      (directions (n 0 -1) (e 1 0) (s 0 1) (w -1 0))))`;
  async function setup() {
    const parsed = await ZRF.parser.load(`(game (title "t") (players X O) (turn-order X O) ${BOARD}
      (piece (name man) (image X "x" O "o") (drops ((verify empty?) add)) (moves ((verify friend?) n (verify empty?) add)))
      (board-setup (X (man off 9)) (O (man off 9))))`);
    const model = ZRF.model.build(parsed, 0);
    const { board } = ZRF.board.build(model);
    const engine = ZRF.moves.createEngine(model, board);
    return { model, board, engine, start: ZRF.game.initialState(model, board, engine) };
  }

  ZRF.test('record: write and parse keep headers and moves', async (eq) => {
    const text = ZRF.record.write({ game: 'Chess', file: 'Chess.zrf', roles: { White: 'human', Black: 'computer (medium)' },
      clock: '5 min + 3 s', timeLeft: 'White 4:31.2, Black 3:59', moves: [{ player: 'White', text: 'Pawn e2-e4' }, { player: 'Black', text: 'man @a1 {man a1} #2' }] });
    const r = ZRF.record.parse(text);
    eq(r.headers.Game, 'Chess');
    eq(r.headers.Black, 'computer (medium)');
    eq(r.headers.Clock, '5 min + 3 s');
    eq(r.moves.length, 2);
    eq([r.moves[0].player, r.moves[0].text], ['White', 'Pawn e2-e4']);
    eq([r.moves[1].text, r.moves[1].full, r.moves[1].rank], ['man @a1', 'man a1', 2]);
    // a pasted list of moves without numbers or headers
    eq(ZRF.record.parse('X: man @a1\nO: man @b2').moves.map((m) => m.text), ['man @a1', 'man @b2']);
  });

  ZRF.test('record: clocks and times as text', async (eq) => {
    eq(ZRF.record.parseClock('5 min + 3 s'), { base: 300000, inc: 3000 });
    eq(ZRF.record.parseClock('30 s'), { base: 30000, inc: 0 });
    eq(ZRF.record.parseClock(''), null);
    eq(ZRF.record.clockText({ base: 600000, inc: 5000 }), '10 min + 5 s');
    eq(ZRF.record.timeText(271200), '4:31');
    eq(ZRF.record.timeText(8400), '0:08.4');
    eq(ZRF.record.timeText(3723000), '1:02:03');
    eq(ZRF.record.parseTime('4:31.2'), 271200);
  });

  ZRF.test('record: a game replays to the same position; a wrong move stops it', async (eq) => {
    const g = await setup();
    const play = (s, m) => ZRF.game.play(g.engine, s, m);
    let s = g.start;
    const moves = [];
    for (let i = 0; i < 5; i++) {
      const legal = g.engine.legalMoves(s);
      const m = legal[(i * 7) % legal.length];
      moves.push({ player: g.engine.currentTurn(s).player, text: ZRF.record.moveText(g.engine, s, m, legal) });
      s = play(s, m);
    }
    const back = ZRF.record.parse(ZRF.record.write({ game: 't', moves }));
    const r = ZRF.record.replay(g.engine, g.start, back.moves, play);
    eq(r.error, null);
    eq(ZRF.game.positionKey(r.state), ZRF.game.positionKey(s));
    const bad = ZRF.record.replay(g.engine, g.start, [{ player: 'X', text: 'man @a1' }, { player: 'X', text: 'man @b1' }], play);
    eq(bad.error && bad.error.index, 1);
    eq(bad.error && /O is to move/.test(bad.error.message), true);
  });
})();

// Connection codes for playing online (src/net.js)
ZRF.test('net: connection codes survive being copied, and damaged ones are refused', async (eq) => {
  const sdp = 'v=0\r\no=- 123 2 IN IP4 127.0.0.1\r\n' + 'a=candidate:1 1 udp 2122260223 192.168.1.5 54321 typ host\r\n'.repeat(4);
  const code = await ZRF.net.encode({ t: 'offer', sdp });
  eq(code.startsWith('ZP1.'), true);
  eq(code.length < sdp.length, true);
  const back = await ZRF.net.decode('  ' + code.slice(0, 40) + '\n' + code.slice(40) + ' ');
  eq(back, { t: 'offer', sdp });
  let err = '';
  try { await ZRF.net.decode(code.slice(0, code.length - 20)); } catch (e) { err = e.message; }
  eq(/damaged/.test(err), true);
  try { await ZRF.net.decode('hello'); } catch (e) { err = e.message; }
  eq(/not a Z-Player connection code/.test(err), true);
  eq(ZRF.net.fingerprint('abc') === ZRF.net.fingerprint('abc') && ZRF.net.fingerprint('abc') !== ZRF.net.fingerprint('abd'), true);
});

ZRF.test('record: comments on moves and on the start', async (eq) => {
  const text = ZRF.record.write({ game: 'Chess', comment: 'A puzzle', moves: [
    { player: 'White', text: 'Pawn e2-e4', comment: 'Best by test' },
    { player: 'Black', text: 'Pawn e7-e5' },
    { player: 'White', text: 'Knight g1-f3', comment: 'Two lines:\nwith a colon here' }] });
  eq(/\n; Best by test\n/.test(text), true);
  const r = ZRF.record.parse(text);
  eq(r.headers.Comment, 'A puzzle');
  eq(r.moves.length, 3);
  eq(r.moves.map((m) => m.comment), ['Best by test', undefined, 'Two lines:\nwith a colon here']);
});
