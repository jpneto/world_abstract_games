// Rule tests: games kept with what they led to, to replay after the rules
// change (in the rules editor, or a new version of a game) and see what moved.
//
//   Z-Player rule tests
//
//   Test: castling
//   Game: Chess
//   Setup: White King e1; White Rook h1; Black King e8     (optional: a set-up position)
//   To move: White
//   1. White: King e1-g1
//   Expect moves: 15 5          legal moves before each move, and at the end
//   Expect result: none         or "White wins", "Black loses", "draw", with the reason after it
//   Expect position: 3fa21c09   a fingerprint of the last position
//
// A test fails at the first difference: a move that is no longer legal, a
// different number of legal moves, a game that ends sooner or differently, or
// another last position.
ZRFModule('ruletests', function (ZRF) {
  'use strict';

  const HEADER = 'Z-Player rule tests';
  const R = () => ZRF.record;

  const resultLine = (r) => !r ? 'none' : r.draw ? 'draw' + (r.reason ? ' (' + r.reason + ')' : '')
    : (r.winners.length ? r.winners.join(' and ') + ' win' + (r.winners.length === 1 ? 's' : '') : r.losers.join(' and ') + ' lose' + (r.losers.length === 1 ? 's' : '')) + (r.reason ? ' (' + r.reason + ')' : '');
  const resultKey = (s) => String(s || 'none').replace(/\s*\(.*$/, '').trim();

  function writeSuite(tests) {
    const out = [HEADER, ''];
    for (const t of tests) {
      out.push('Test: ' + t.name);
      if (t.game) out.push('Game: ' + t.game);
      for (const [k, v] of Object.entries(t.setup || {})) if (v) out.push(k + ': ' + v);
      t.moves.forEach((m, i) => out.push((i + 1) + '. ' + m.player + ': ' + m.text + (m.full ? ' {' + m.full + '}' : '') + (m.rank ? ' #' + m.rank : '')));
      out.push('Expect moves: ' + t.expect.counts.join(' '));
      out.push('Expect result: ' + t.expect.result);
      out.push('Expect position: ' + t.expect.position);
      out.push('');
    }
    return out.join('\n');
  }

  function parseSuite(text) {
    const blocks = String(text).split(/\r?\n(?=\s*Test:)/);
    const head = R().parse(blocks[0]).headers;
    const tests = [];
    for (const b of blocks) {
      const m = /^\s*Test:\s*(.*)$/.exec(b.split(/\r?\n/)[0]);
      if (!m) continue;
      const lines = b.split(/\r?\n/);
      const expect = { counts: null, result: null, position: null };
      const rest = [];
      for (const l of lines.slice(1)) {
        const e = /^\s*Expect (moves|result|position):\s*(.*)$/.exec(l);
        if (e) {
          if (e[1] === 'moves') expect.counts = e[2].trim().split(/\s+/).filter(Boolean).map(Number);
          else expect[e[1]] = e[2].trim();
        } else rest.push(l);
      }
      const rec = R().parse(R().HEADER + '\n' + rest.join('\n'));
      const setup = {};
      for (const k of ['Setup', 'To move', 'In hand']) if (rec.headers[k]) setup[k] = rec.headers[k];
      tests.push({ name: m[1].trim(), game: rec.headers.Game || head.Game || '', setup, moves: rec.moves, expect });
    }
    return { tests };
  }

  // Plays a test. With `expect` missing, works out what to expect.
  //   returns { ok, message, at (move index or -1), found: { counts, result, position } }
  function run(engine, test) {
    const { model, board } = engine;
    let state;
    try {
      state = test.setup && test.setup.Setup ? R().setupState(model, board, test.setup) : ZRF.game.initialState(model, board, engine);
    } catch (err) { return { ok: false, message: 'the set-up position does not fit: ' + err.message, at: -1, found: null }; }
    const keys = [ZRF.game.positionKey(state)];
    const counts = [];
    const e = test.expect || {};
    const resultOf = (s) => {
      const key = keys[keys.length - 1];
      return ZRF.game.result(engine, s, s.partial ? 0 : keys.filter((k) => k === key).length);
    };
    const fail = (at, message) => ({ ok: false, message, at, found: { counts, result: null, position: null } });
    for (let i = 0; i < test.moves.length; i++) {
      const m = test.moves[i];
      const r = resultOf(state);
      if (r) return fail(i, 'move ' + (i + 1) + ': the game is already over (' + resultLine(r) + ')');
      const turn = engine.currentTurn(state);
      if (turn.player !== m.player) return fail(i, 'move ' + (i + 1) + ': ' + turn.player + ' is to move, not ' + m.player);
      const legal = engine.legalMoves(state);
      counts.push(legal.length);
      if (e.counts && e.counts[i] !== undefined && e.counts[i] !== legal.length)
        return fail(i, 'before move ' + (i + 1) + ' (' + m.player + ': ' + m.text + ') there are ' + legal.length + ' legal moves, not ' + e.counts[i]);
      const move = R().findMove(engine, state, m, legal);
      if (!move) return fail(i, 'move ' + (i + 1) + ': no legal move reads “' + m.text + '”');
      state = ZRF.game.play(engine, state, move);
      if (!state.partial) keys.push(ZRF.game.positionKey(state));
    }
    const r = resultOf(state);
    const endLegal = r ? 0 : engine.legalMoves(state).length;
    counts.push(endLegal);
    const found = { counts, result: resultLine(r), position: ZRF.net.fingerprint(ZRF.game.positionKey(state)) };
    const n = test.moves.length;
    if (e.counts && e.counts[n] !== undefined && e.counts[n] !== endLegal) return { ok: false, message: 'at the end there are ' + endLegal + ' legal moves, not ' + e.counts[n], at: n, found };
    if (e.result && resultKey(e.result) !== resultKey(found.result)) return { ok: false, message: 'the result is “' + found.result + '”, not “' + e.result + '”', at: n, found };
    if (e.position && e.position !== found.position) return { ok: false, message: 'the last position is not the same', at: n, found };
    return { ok: true, message: n + ' move' + (n === 1 ? '' : 's') + ', ' + found.result, at: -1, found };
  }

  ZRF.ruleTests = { writeSuite, parseSuite, run, resultLine, HEADER };
});
