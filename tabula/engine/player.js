// The host's side of the player API (docs/players.md): loads a .wasm player and talks to it. No dependencies.
// The IDE uses it inside a Web Worker; the tests and the match runner use it in Node.
'use strict';

class PlayerError extends Error {}
const PLAYER_API = 1;

class Player {
  static async open(bytes, { report = () => {}, now = () => performance.now() } = {}) {       // bytes: the contents of the file
    let mod; try { mod = await WebAssembly.compile(bytes); } catch (e) { throw new PlayerError('This is not a player: ' + e.message); }
    const allowed = ['now', 'report'], p = new Player();
    for (const i of WebAssembly.Module.imports(mod)) if (i.module !== 'env' || i.kind !== 'function' || !allowed.includes(i.name)) throw new PlayerError(`This player asks for ${i.module}.${i.name}, which players may not use`);
    const has = new Map(WebAssembly.Module.exports(mod).map(e => [e.name, e.kind]));
    for (const [n, kind] of [['memory', 'memory'], ['buffer', 'function'], ['info', 'function'], ['choose', 'function']]) if (has.get(n) !== kind) throw new PlayerError(`This is not a player: it has no ${n}`);
    p.x = (await WebAssembly.instantiate(mod, { env: { now, report: (at, n) => report(new TextDecoder().decode(new Uint8Array(p.x.memory.buffer, at, n))) } })).exports;
    p.can = { load: has.get('load') === 'function', legal: has.get('legal') === 'function', trial: has.get('trial') === 'function' };
    if (has.get('_initialize') === 'function') p.x._initialize();
    p.info = {}; for (const l of p.text(p.x.info()).split('\n')) { const m = l.match(/^(\S+)\s+(.*\S)/); if (m) p.info[m[1]] = m[2]; }
    if (Number(p.info.api) !== PLAYER_API) throw new PlayerError(`This player uses version ${p.info.api || '?'} of the API, and this program version ${PLAYER_API}`);
    return p;
  }
  text(at) { const m = new Uint8Array(this.x.memory.buffer); at >>>= 0; return new TextDecoder().decode(m.subarray(at, m.indexOf(0, at))); }
  send(s) { const b = new TextEncoder().encode(s), at = this.x.buffer(b.length + 1) >>> 0, m = new Uint8Array(this.x.memory.buffer); m.set(b, at); m[at + b.length] = 0; }
  // game: { name, players: [...], sites, moves, source }; returns a list of warnings, throws if the player refuses the game
  load(game) {
    const all = { game: game.name, players: game.players.join(' '), sites: String(game.sites), moves: String(game.moves) }, warn = [];
    for (const k in all) if (this.info[k] && this.info[k] !== '*' && this.info[k] !== all[k]) warn.push(k === 'game' ? `it was made for ${this.info[k]}, not for ${all[k]}` : k === 'players' ? `it expects the players ${this.info[k]}` : k === 'sites' ? `it was made for a board of ${this.info[k]} sites, and this one has ${all[k]}` : `it expects ${this.info[k]} possible first moves, and here there are ${all[k]}`);
    if (this.can.load) { this.send([all.game, all.players, all.sites, all.moves, game.source].join('\n')); const no = this.text(this.x.load()); if (no) throw new PlayerError(no); }
    return warn;
  }
  request(setup, moves) { this.send([setup, ...moves].join('\n')); }
  choose(setup, moves, ms, seed = Math.random() * 2 ** 32 | 0) {
    this.request(setup, moves); const t = this.text(this.x.choose(ms, seed));
    if (!t || t[0] === '?') throw new PlayerError(t.slice(1).trim() || 'The player gave no move'); return t;
  }
  legal(setup, moves) { this.request(setup, moves); const t = this.text(this.x.legal()); return t ? t.split('\n') : []; }
  // one random game: { plies, moves, result }, where moves counts the legal moves of all positions, and result is null if there was none after most plies
  trial(seed, most) {
    const t = this.text(this.x.trial(seed | 0, most)), m = /^(\d+) (\d+) (.+)$/.exec(t); if (!m) throw new PlayerError(t.replace(/^\?\s*/, '') || 'The player gave no game');
    return { plies: +m[1], moves: +m[2], result: m[3] === '-' ? null : m[3] };
  }
}

// The text of every legal move: ms is what g.moves returns, T the exports of tabula.js. Returns a Map from text to [picks, state].
function moveTexts(T, ms) {
  const out = new Map();
  for (const m of ms) {
    const t = m[0].map(p => T.text(p.v)).join(' ') || '()'; let k = t;
    for (let n = 2; out.has(k); n++) { if (T.eq(out.get(k)[1], m[1])) { k = null; break; } k = `${t} #${n}`; }
    if (k !== null) out.set(k, m);
  }
  return out;
}
const setupText = (T, choices) => choices.map(T.text).join(' ');
if (typeof module !== 'undefined') module.exports = { Player, PlayerError, moveTexts, setupText };
