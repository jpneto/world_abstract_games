// The host's side of the player API (docs/players.md): loads a .wasm player and talks to it. No dependencies.
// The IDE uses it inside a Web Worker; the tests and the match runner use it in Node.
'use strict';

class PlayerError extends Error {}
const PLAYER_API = 1;

class Player {
  static async open(bytes, { report = () => {}, now = () => performance.now() } = {}) {       // bytes: the contents of the file
    let mod; try { mod = await WebAssembly.compile(bytes); } catch (e) { throw new PlayerError('This is not a player: ' + e.message); }
    const allowed = ['now', 'report'], p = new Player(); p.said = '';
    for (const i of WebAssembly.Module.imports(mod)) if (i.module !== 'env' || i.kind !== 'function' || !allowed.includes(i.name)) throw new PlayerError(`This player asks for ${i.module}.${i.name}, which players may not use`);
    const has = new Map(WebAssembly.Module.exports(mod).map(e => [e.name, e.kind]));
    for (const [n, kind] of [['memory', 'memory'], ['buffer', 'function'], ['info', 'function'], ['choose', 'function']]) if (has.get(n) !== kind) throw new PlayerError(`This is not a player: it has no ${n}`);
    p.x = (await WebAssembly.instantiate(mod, { env: { now, report: (at, n) => report(p.said = new TextDecoder().decode(new Uint8Array(p.x.memory.buffer, at, n))) } })).exports;
    p.can = { load: has.get('load') === 'function', legal: has.get('legal') === 'function', trial: has.get('trial') === 'function', estimate: has.get('estimate') === 'function', survey: has.get('survey') === 'function' };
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
    this.request(setup, moves); this.said = ''; const t = this.text(this.x.choose(ms, seed));
    if (!t || t[0] === '?') throw new PlayerError(t.slice(1).trim() || 'The player gave no move'); return t;
  }
  // What the last choose found out, or null: { chances: [one for each player], sure, games, choices, settled, value: { value, games }, early: { value, games, move } }, see docs/players.md.
  // A player without estimate() may still say "57% wins" in its report; that gives the chances if there are two players. who: 0 or 1, the player who was to move
  estimate(who, players = 2) {
    if (!this.can.estimate) {
      const m = /(\d+(?:\.\d+)?)% wins/.exec(this.said), mine = m ? m[1] / 100 : /^(a sure win|wins\b)/.test(this.said) ? 1 : /^(a lost position|loses\b)/.test(this.said) ? 0 : null;
      return mine === null || players !== 2 ? null : { chances: who ? [1 - mine, mine] : [mine, 1 - mine] };
    }
    const out = {};
    for (const l of this.text(this.x.estimate()).split('\n')) {
      const [, word, rest] = /^(\S+) (.+)$/.exec(l) || []; if (!word) continue; const v = rest.split(' ');
      if (word === 'chances') out.chances = v.map(Number); else if (word === 'sure') out.sure = rest; else if (word === 'early') out.early = { value: +v[0], games: +v[1], move: v.slice(2).join(' ') }; else if (word === 'value') out.value = { value: +v[0], games: +v[1] }; else if (v.length === 1 && isFinite(rest)) out[word] = +rest;
    }
    return out.chances && out.chances.length === players && out.chances.every(x => x >= 0 && x <= 1) ? out : null;
  }
  // How good every legal move is for the player to move: [{ value, games, move }], after the same number of games for each, at least least
  survey(setup, moves, ms, least, seed = Math.random() * 2 ** 32 | 0) {
    this.request(setup, moves); const t = this.text(this.x.survey(ms, seed, least)); if (!t || t[0] === '?') throw new PlayerError(t.slice(1).trim() || 'The player gave no survey');
    return t.split('\n').map(l => { const [v, n, ...m] = l.split(' '); return { value: +v, games: +n, move: m.join(' ') }; });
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
// What a survey says about the move that was played: { clarity: how much better it is than the mean of all others, worse: the part of the others that are
// at least MUCH worse }. The move was found by another search, so its value here is not the luckiest of many. A few games for each move leave
// much chance in the values, which would make many moves look bad; so each is moved towards the mean by the part of the spread that is chance.
const MUCH = .1;
function compared(all, move) {
  const own = all.find(a => a.move === move), rest = all.filter(a => a !== own); if (!own || !rest.length) return null;
  const mean = rest.reduce((a, x) => a + x.value, 0) / rest.length, spread = rest.length > 1 ? rest.reduce((a, x) => a + (x.value - mean) ** 2, 0) / (rest.length - 1) : 0;
  const chance = rest.reduce((a, x) => a + x.value * (1 - x.value) / Math.max(1, x.games), 0) / rest.length, keep = spread > 0 ? Math.sqrt(Math.max(0, 1 - chance / spread)) : 1;
  return { clarity: own.value - mean, worse: rest.filter(x => own.value - (mean + keep * (x.value - mean)) >= MUCH).length / rest.length };
}
// Who holds each site, and how many pieces each player has: { top, count, free: empty sites, pieces: all pieces of each site as text }
function holders(s) {
  const top = [], pieces = [], count = {}; let free = 0; const mine = new Set(s.g.players);
  s.contents(s.now.S).forEach((c, i) => {
    const own = c.main.filter(x => mine.has(x.p)); top.push(own.length ? own[own.length - 1].p : null); pieces.push(own.map(x => x.p).join()); for (const x of own) count[x.p] = (count[x.p] || 0) + 1;
    if (s.played.has(i) && c.main.every(x => x.n === 0)) free++;
  });
  return { top, pieces, count, free };
}
// How a move touched the pieces of others: { hits: it captured, flipped, pushed or covered one, nears: a piece landed next to one }
function contact(a, b, me, near) {
  const enemy = p => p !== null && p !== me; let hits = Object.keys(a.count).some(p => p !== me && (b.count[p] || 0) < a.count[p]), nears = false;
  a.top.forEach((p, i) => { if (enemy(p) && b.top[i] !== p) hits = true; if (b.top[i] === me && a.pieces[i] !== b.pieces[i] && near[i].some(j => enemy(b.top[j]))) nears = true; });
  return { hits, nears };
}
// Plays one game for the doctor (engine/doctor.js says what it returns). s: a Session of tabula.js; bots: a player for all sides or, if strong is given,
// one for the side with that index and one for all others, which get a quarter of the time. alive is called after every move.
function examined(T, s, bots, ms, strong, alive = () => {}, longest = 2000) {
  if (s.g.setupFn) s.redraw(); else s.go(0);
  const starts = s.now.me, players = [starts, ...s.g.players.filter(p => p !== starts)], turns = [], LEAST = 16; let credit = 0;      // LEAST: games for each move in a survey; credit: the time saved up for one
  for (;;) {
    const { result, me } = s.now; s.think(); const why = result !== null ? 'end' : !s.moves.length ? 'stuck' : s.ply >= longest ? 'long' : null, { draw, moves } = s.record();
    if (why) return { players, won: result === null ? [] : result instanceof T.VSet ? T.ordered(result).map(T.text) : [T.text(result)], why, turns, draw, moves, strong };
    const who = players.indexOf(me), weak = strong !== undefined && who !== strong, bot = bots[weak ? 1 : 0], legal = s.moves.length;
    const move = bot.choose(draw, moves, weak ? ms / 4 : ms, Math.random() * 2 ** 31 | 0), e = legal > 1 ? bot.estimate(s.g.players.indexOf(me), players.length) : null;
    // Some positions also get a survey of all moves. It may take long, so all surveys together get about as much time as the moves
    let better = null; credit += ms; const cost = e && e.games ? Math.max(ms, LEAST * legal * ms / e.games) : Infinity;
    if (strong === undefined && bot.can.survey && cost <= Math.min(credit, 10000) && Math.random() < .5) { credit -= cost; better = compared(bot.survey(draw, moves, ms, LEAST), move); }
    const before = holders(s); if (!s.say(move)) throw new PlayerError(`it answered ${move.slice(0, 60) || 'nothing'}, which is not a legal move`);
    turns.push({ ...e, ...better, ...contact(before, holders(s), me, s.touching()), free: before.free, who, legal, move, chances: e && players.map(p => e.chances[s.g.players.indexOf(p)]) }); alive();
  }
}
if (typeof module !== 'undefined') module.exports = { Player, PlayerError, moveTexts, setupText, examined, compared, holders, contact };
