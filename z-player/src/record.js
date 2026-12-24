// Game records: a small text file with the game's name, the players, the
// clock and every move, to save a game and go on with it later, or to paste a
// game into the page (to show a bug, say).
//
//   Z-Player game record
//   Game: Chess
//   File: Chess.zrf
//   White: human
//   Black: computer (medium)
//   Clock: 5 min + 3 s
//   Time left: White 4:31.2, Black 3:59.8
//
//   1. White: Pawn e2-e4
//   ; The most popular first move     (a comment on the move above)
//   2. Black: Pawn e7-e5
//
// Every move is listed, helpers' and dice included, so that a replay comes to
// the same position. A move is found by its description; where two moves read
// the same, the full description follows in {braces}, and if even that is
// shared, its rank among those moves as #n.
ZRFModule('record', function (ZRF) {
  'use strict';

  const HEADER = 'Z-Player game record';

  // How a move is written: its description, plus what tells it apart
  function moveText(engine, state, move, legal) {
    const short = engine.describe(move, state);
    legal = legal || engine.legalMoves(state);
    const same = legal.filter((m) => engine.describe(m, state) === short);
    if (same.length <= 1) return short;
    const full = engine.describeFull ? engine.describeFull(move, state) : short;
    const both = same.filter((m) => (engine.describeFull ? engine.describeFull(m, state) : short) === full);
    return short + ' {' + full + '}' + (both.length > 1 ? ' #' + (both.indexOf(move) + 1) : '');
  }

  function write(info) {
    const lines = [HEADER];
    const head = (k, v) => { if (v !== undefined && v !== null && v !== '') lines.push(k + ': ' + String(v).replace(/\n/g, ' ')); };
    head('Game', info.game);
    head('File', info.file);
    head('Zip', info.zip);
    head('Saved', info.saved);
    for (const [p, role] of Object.entries(info.roles || {})) head(p, role);
    head('Clock', info.clock);
    head('Time left', info.timeLeft);
    head('Result', info.result);
    for (const [k, v] of Object.entries(info.setup || {})) head(k, v);
    head('Comment', info.comment);
    lines.push('');
    const comment = (c) => { if (c) for (const l of String(c).split(/\r?\n/)) lines.push('; ' + l); };
    info.moves.forEach((m, i) => { lines.push((i + 1) + '. ' + m.player + ': ' + m.text); comment(m.comment); });
    return lines.join('\n') + '\n';
  }

  // Header fields and moves; lines that are neither are ignored
  const KNOWN = new Set(['Game', 'File', 'Zip', 'Saved', 'Clock', 'Time left', 'Result', 'Setup', 'To move', 'In hand', 'Comment']);
  function parse(text) {
    const headers = {}, moves = [];
    const lines = String(text).split(/\r?\n/);
    // Without numbered moves (a list pasted by hand), every "Side: move"
    // line that is not a known header is a move
    const numbered = lines.some((l) => /^\s*\d+\.\s*[^:]+:/.test(l)) || lines.some((l) => l.trim() === HEADER);
    let inMoves = false;
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line === HEADER) continue;
      // "; text" after a move is a comment on it (several lines join up)
      if (line.startsWith(';')) {
        const c = line.slice(1).replace(/^ /, '');
        if (moves.length) { const last = moves[moves.length - 1]; last.comment = last.comment === undefined ? c : last.comment + '\n' + c; }
        else headers.Comment = headers.Comment ? headers.Comment + '\n' + c : c;
        continue;
      }
      let m = /^(\d+)\.\s*([^:]+?):\s*(.+)$/.exec(line);
      if (!m && (inMoves || !numbered)) {
        m = /^()([^:]+?):\s*(.+)$/.exec(line);
        if (m && !inMoves && KNOWN.has(m[2].trim())) m = null;
      }
      if (m) {
        inMoves = true;
        let rest = m[3].trim(), rank = 0, full = null;
        const r = /\s#(\d+)$/.exec(rest);
        if (r) { rank = Number(r[1]); rest = rest.slice(0, r.index).trim(); }
        const f = /\s\{(.*)\}$/.exec(rest);
        if (f) { full = f[1]; rest = rest.slice(0, f.index).trim(); }
        moves.push({ player: m[2].trim(), text: rest, full, rank, line: raw });
        continue;
      }
      const h = /^([^:]+):\s*(.*)$/.exec(line);
      if (h && !inMoves) headers[h[1].trim()] = h[2].trim();
    }
    return { headers, moves };
  }

  // Finds the move a record line names, among the legal ones
  function findMove(engine, state, entry, legal) {
    legal = legal || engine.legalMoves(state);
    let c = legal.filter((m) => engine.describe(m, state) === entry.text);
    if (c.length > 1 && entry.full !== null && engine.describeFull) {
      const f = c.filter((m) => engine.describeFull(m, state) === entry.full);
      if (f.length) c = f;
    }
    if (c.length > 1 && entry.rank) return c[entry.rank - 1] || null;
    return c[0] || null;
  }

  // Plays a record's moves from `state`. Returns the moves found and, if one
  // fails, where and why.
  //   play(state, move) -> state;  result(state) -> result or null
  function replay(engine, state, entries, play, result) {
    const found = [];
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      const turn = engine.currentTurn(state);
      const fail = (why) => ({ found, state, error: { index: i, entry: e, message: why } });
      if (result && result(state)) return fail('the game was already over');
      if (turn.player !== e.player) return fail(turn.player + ' is to move, not ' + e.player);
      const legal = engine.legalMoves(state);
      const move = findMove(engine, state, e, legal);
      if (!move) return fail('no legal move reads “' + e.text + '”');
      found.push(move);
      state = play(state, move);
    }
    return { found, state, error: null };
  }

  // "5 min + 3 s" <-> { base, inc } in milliseconds
  function clockText(c) {
    if (!c) return '';
    const t = (ms) => (ms % 60000 === 0 ? ms / 60000 + ' min' : ms / 1000 + ' s');
    return t(c.base) + (c.inc ? ' + ' + c.inc / 1000 + ' s' : '');
  }
  function parseClock(s) {
    const m = /^\s*([\d.]+)\s*(min|s)\s*(?:\+\s*([\d.]+)\s*s)?\s*$/.exec(String(s || ''));
    if (!m) return null;
    return { base: Number(m[1]) * (m[2] === 'min' ? 60000 : 1000), inc: m[3] ? Number(m[3]) * 1000 : 0 };
  }
  // 4:31.2, 1:02:03 ... <-> milliseconds
  function timeText(ms) {
    ms = Math.max(0, ms);
    const s = ms / 1000, h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const ss = sec < 10 && ms < 60000 ? sec.toFixed(1) : Math.floor(sec).toString();
    const pad = (x) => String(x).padStart(2, '0');
    if (h) return h + ':' + pad(m) + ':' + pad(Math.floor(sec));
    return m + ':' + (ms < 60000 ? (sec < 10 ? '0' : '') + ss : pad(Math.floor(sec)));
  }
  function parseTime(s) {
    const parts = String(s).trim().split(':').map(Number);
    if (parts.some((x) => !isFinite(x))) return null;
    let v = 0;
    for (const p of parts) v = v * 60 + p;
    return Math.round(v * 1000);
  }

  // A position made in the position editor, as header lines:
  //   Setup: White King e1; White Rook a1 h1; Black King e8
  //   To move: Black
  //   In hand: White Pawn 3; Black Pawn 2
  function setupHeaders(model, board, state) {
    const groups = new Map();
    state.cells.forEach((c, i) => {
      if (!c) return;
      const k = c.owner + ' ' + c.type;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(board.name(i));
    });
    const hand = [];
    for (const [p, pieces] of Object.entries(state.off || {})) for (const [type, n] of Object.entries(pieces)) if (n > 0) hand.push(p + ' ' + type + ' ' + n);
    const turn = model.turnOrder.turns[state.turn];
    return {
      Setup: [...groups].map(([k, list]) => k + ' ' + list.join(' ')).join('; ') || 'empty',
      'To move': turn ? turn.player + (state.turn !== model.turnOrder.turns.findIndex((x) => x.player === turn.player) ? ' (turn ' + (state.turn + 1) + ')' : '') : '',
      'In hand': hand.join('; '),
    };
  }

  // The state those headers describe; null if there is no Setup header.
  // Throws on names that are not in the game.
  function setupState(model, board, headers) {
    if (!headers.Setup) return null;
    const players = model.players.map((p) => p.name), pieces = [...model.pieces.keys()];
    const cells = new Array(board.size).fill(null);
    const off = {};
    for (const p of players) off[p] = {};
    const attrsOf = (type) => { const a = {}; for (const x of model.pieces.get(type).attributes) a[x.name] = x.initial; return a; };
    // "Owner Type pos pos ...": names may hold spaces, so match the known ones
    const split = (part) => {
      for (const p of players) if (part.startsWith(p + ' ')) {
        const rest = part.slice(p.length + 1);
        const type = pieces.filter((x) => rest === x || rest.startsWith(x + ' ')).sort((a, b) => b.length - a.length)[0];
        if (type) return { player: p, type, rest: rest.slice(type.length).trim() };
        throw new Error('no piece type in “' + part + '”');
      }
      throw new Error('no player in “' + part + '”');
    };
    if (headers.Setup !== 'empty') for (const part of headers.Setup.split(';').map((s) => s.trim()).filter(Boolean)) {
      const { player, type, rest } = split(part);
      for (const name of rest.split(/\s+/).filter(Boolean)) {
        const i = board.index(name);
        if (i < 0) throw new Error('no position ' + name + ' on the board');
        cells[i] = { type, owner: player, attrs: attrsOf(type) };
      }
    }
    for (const part of String(headers['In hand'] || '').split(';').map((s) => s.trim()).filter(Boolean)) {
      const { player, type, rest } = split(part);
      off[player][type] = Number(rest) || 0;
    }
    let turn = 0;
    const tm = /^(.+?)(?: \(turn (\d+)\))?$/.exec(String(headers['To move'] || '').trim());
    if (tm && tm[1]) {
      turn = tm[2] ? Number(tm[2]) - 1 : model.turnOrder.turns.findIndex((x) => x.player === tm[1]);
      if (turn < 0 || turn >= model.turnOrder.turns.length) throw new Error('no turn for ' + tm[1]);
    }
    return { cells, off, turn, partial: null, lastFrom: -1, lastTo: -1, lastMover: null, lastPass: false, passRun: 0, turnRemoved: [], ply: 0 };
  }

  ZRF.record = { write, parse, replay, findMove, moveText, clockText, parseClock, timeText, parseTime, setupHeaders, setupState, HEADER };
});
