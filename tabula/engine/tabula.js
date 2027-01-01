// Tabula interpreter in JavaScript: a port of tabula.py, plus the parts an interactive board needs
// (source positions in errors, clickable moves, board geometry). No dependencies.
'use strict';

class GameError extends Error {}
class Sym { constructor(name, pos, base) { this.name = name; this.pos = pos; this.base = base; } }

// ---------------------------------------------------------------- reader
function read(text, file = 'script') {
  const re = /;[^\n]*|[()]|[^\s();]+/g, out = [[]]; let m, line = 1, bol = 0, last = 0;
  const fail = (msg, pos) => { const e = new GameError(msg); e.pos = e.at = pos; throw e; };
  while ((m = re.exec(text))) {
    for (let i = text.indexOf('\n', last); i >= 0 && i < m.index; i = text.indexOf('\n', i + 1)) { line++; bol = i + 1; }
    last = m.index;
    const t = m[0], pos = { file, line, col: m.index - bol + 1, index: m.index };
    if (t[0] === ';') continue;
    if (t === '(') { const l = []; l.pos = pos; out.push(l); }
    else if (t === ')') { const x = out.pop(); if (!out.length) fail('This ) closes nothing', pos); out[out.length - 1].push(x); }
    else out[out.length - 1].push(/^-?\d+(\.\d+)?$/.test(t) ? Number(t) : t[0] === ':' ? t : new Sym(t, pos));
  }
  if (out.length > 1) fail('This ( is never closed', out[out.length - 1].pos);
  return out[0];
}
const isSym = (x, n) => x instanceof Sym && (n === undefined || x.name === n);
const show = x => Array.isArray(x) ? '(' + x.map(show).join(' ') + ')' : x instanceof Sym ? (x.base || x.name) : String(x);

// ---------------------------------------------------------------- values
// none = null, numbers, booleans and symbols are JS primitives; tuples, pieces and set members
// are interned, so that === and JS Sets compare them by content.
let nextId = 1;
class Tup { constructor(a) { this.a = a; this.id = 0; } }
class Piece extends Tup {}
class VSet { constructor(s) { this.s = s; this.id = 0; this.o = null; } get size() { return this.s.size; } }
class Image extends VSet {                       // the whole contents of one state variable
  constructor(keys, vals) { super(null); this.keys = keys; this.vals = vals; }
  get size() { return this.keys.length; }
}
Object.defineProperty(Image.prototype, 's', {
  get() { return this._s || (this._s = new Set(this.keys.map((k, i) => tup([k, this.vals[i]])))); }, set() {}
});
delete Image.prototype._s;
class State {
  constructor(v, hist, turn = null, to = null) { this.v = v; this.hist = hist; this.turn = turn; this.to = to; this.img = null; this.key = null; this.memo = null; }   // turn: the player due to move; to: who moves next, if set by (turn-to p)
  but(turn, to = null) { return new State(this.v, this.hist, turn, to); }
}
const tupTable = new Map(), setTable = new Map(), stateTable = new Map();
const sweep = new FinalizationRegistry(([t, k]) => { const r = t.get(k); if (r && !r.deref()) t.delete(k); });
function weak(table, key, make) {
  const r = table.get(key), old = r && r.deref(); if (old) return old;
  const v = make(); table.set(key, new WeakRef(v)); sweep.register(v, [table, key]); return v;
}
function idKey(v) {
  switch (typeof v) {
    case 'number': return 'n' + (v === 0 ? 0 : v);
    case 'string': return 's' + v;
    case 'boolean': return v ? 'T' : 'F';
  }
  return v === null ? '_' : '#' + canon(v).id;
}
function intern(Cls, a) {
  a = a.map(canon); const k = (Cls === Piece ? 'P' : 'T') + a.map(idKey).join(' ');
  return tupTable.get(k) || (() => { const t = new Cls(a); t.id = nextId++; tupTable.set(k, t); return t; })();
}
const tup = a => intern(Tup, a);
const histIds = new WeakMap();
function stateKey(s) {
  return s.key || (s.key = (s.turn || '') + (s.to ? '+' + s.to : '') + '|' + Object.keys(s.v).sort().map(n => s.v[n].map(idKey).join(' ')).join('|'));
}
function canon(v) {
  if (v === null || typeof v !== 'object') return v;
  if (v instanceof State) {
    if (!histIds.has(v.hist)) histIds.set(v.hist, nextId++);
    return weak(stateTable, stateKey(v) + '@' + histIds.get(v.hist), () => { v.id = v.id || nextId++; return v; });
  }
  if (v.id) return v;
  if (v instanceof Tup) return intern(v.constructor, v.a);
  return weak(setTable, [...v.s].map(idKey).sort().join(' '), () => {
    const w = v instanceof Image ? new VSet(v.s) : v; w.id = nextId++; return w;
  });
}
const mkset = it => { const s = new Set(); for (const x of it) if (x !== null) s.add(canon(x)); return new VSet(s); };
const sameArr = (a, b) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (!eq(a[i], b[i])) return false; return true; };
function eq(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (a instanceof State) {
    if (!(b instanceof State) || a.turn !== b.turn || a.to !== b.to) return false;
    for (const n in a.v) if (a.v[n] !== b.v[n] && !(b.v[n] && sameArr(a.v[n], b.v[n]))) return false;
    return true;
  }
  if (a instanceof Tup) return b instanceof Tup && !(a.id && b.id) && sameArr(a.a, b.a);
  if (a instanceof VSet) {
    if (!(b instanceof VSet) || a.size !== b.size) return false;
    if (a instanceof Image && b instanceof Image && a.keys === b.keys) return sameArr(a.vals, b.vals);
    if (a.id && b.id) return false;
    for (const x of a.s) if (!b.s.has(x)) return false;
    return true;
  }
  return false;
}
function seq(v) {
  if (v === null) return [];
  if (v instanceof VSet) return v.s;
  if (v instanceof Tup) return v.a;
  throw new GameError(`expected a set, got ${text(v)}`);
}
const count = v => v === null ? 0 : v instanceof VSet ? v.size : v instanceof Tup ? v.a.length : (seq(v), 0);
const rank = v => typeof v === 'boolean' ? 0 : typeof v === 'number' ? 1 : typeof v === 'string' ? 2 : v instanceof Tup ? 3 : v instanceof VSet ? 4 : 5;
function compare(a, b) {                         // canonical order, so that every run is repeatable
  if (a === b) return 0;
  const r = rank(a), q = rank(b); if (r !== q) return r - q;
  if (r < 3) return a < b ? -1 : 1;
  if (r === 5) return 0;
  const x = r === 3 ? a.a : ordered(a), y = r === 3 ? b.a : ordered(b);
  if (x.length !== y.length) return x.length - y.length;
  for (let i = 0; i < x.length; i++) { const c = compare(x[i], y[i]); if (c) return c; }
  return 0;
}
function ordered(v) {
  if (!(v instanceof VSet)) return seq(v);
  return v.o || (v.o = [...v.s].sort(compare));
}
function truthy(v) {
  if (v === true) return true;
  if (v === false || v === null || v === 0) return false;
  if (v instanceof VSet || v instanceof Tup) return count(v) > 0;
  return true;
}
function text(v) {
  if (v === null) return 'none';
  if (v instanceof Piece) return `${v.a[0]} ${text(v.a[1])}`;
  if (v instanceof Tup) return '(' + v.a.map(text).join(' ') + ')';
  if (v instanceof VSet) return '{' + ordered(v).map(text).join(' ') + '}';
  if (v instanceof State) return 'a position';
  return String(v);
}

// ---------------------------------------------------------------- built-in functions: [min args, max args, function]
const num = v => { if (typeof v !== 'number') throw new GameError(`expected a number, got ${text(v)}`); return v; };
const strict = f => (...a) => a.includes(null) ? null : f(...a);
const cmp = f => (a, b) => a !== null && b !== null && f(typeof a === 'number' && typeof b === 'number' ? a - b : compare(a, b));
const vec = f => strict((a, ...bs) => {
  for (const b of bs) {
    if (a instanceof Tup) {
      if (!(b instanceof Tup)) throw new GameError(`cannot combine ${text(a)} with ${text(b)}`);
      const n = Math.min(a.a.length, b.a.length), r = [];
      for (let i = 0; i < n; i++) r.push(f(num(a.a[i]), num(b.a[i])));
      a = tup(r);
    } else a = f(num(a), num(b));
  }
  return a;
});
const minus = vec((a, b) => a - b);
const extreme = sign => strict((...a) => {
  if (a.length === 1) { a = [...seq(a[0])]; if (!a.length) throw new GameError('min or max of an empty set'); }
  return a.reduce((x, y) => sign * compare(y, x) > 0 ? y : x);
});
const nonzero = b => { if (num(b) === 0) throw new GameError('division by zero'); return b; };
const FUNS = {
  '+': [1, 99, vec((a, b) => a + b)], '-': [1, 99, (a, ...bs) => bs.length ? minus(a, ...bs) : a instanceof Tup ? minus(tup(a.a.map(() => 0)), a) : minus(0, a)], '*': [2, 2, strict((a, b) => num(a) * num(b))],
  'min': [1, 99, extreme(-1)], 'max': [1, 99, extreme(1)],
  'mod': [2, 2, strict((a, b) => num(a) - Math.floor(a / nonzero(b)) * b)], 'quot': [2, 2, strict((a, b) => Math.floor(num(a) / nonzero(b)))],
  '=': [2, 2, eq], '!=': [2, 2, (a, b) => !eq(a, b)], 'not': [1, 1, a => !truthy(a)],
  '<': [2, 2, cmp(c => c < 0)], '>': [2, 2, cmp(c => c > 0)], '<=': [2, 2, cmp(c => c <= 0)], '>=': [2, 2, cmp(c => c >= 0)],
  'set': [0, 999, (...a) => mkset(a)], 'tuple': [0, 999, (...a) => tup(a)],
  'union': [0, 999, (...a) => { const s = new Set(); for (const x of a) for (const y of seq(x)) s.add(canon(y)); return new VSet(s); }],
  'meet': [2, 2, (a, b) => { const s = new Set(), t = b instanceof VSet ? b.s : new Set([...seq(b)].map(canon)); for (const x of seq(a)) if (t.has(canon(x))) s.add(canon(x)); return new VSet(s); }],
  'minus': [2, 2, (a, b) => { const s = new Set(), t = b instanceof VSet ? b.s : new Set([...seq(b)].map(canon)); for (const x of seq(a)) if (!t.has(canon(x))) s.add(canon(x)); return new VSet(s); }],
  'size': [1, 1, count], 'null?': [1, 1, a => count(a) === 0],
  'in?': [2, 2, (x, a) => a instanceof VSet ? a.s.has(canon(x)) : [...seq(a)].some(y => eq(x, y))],
  'nth': [2, 2, strict((t, i) => {
    if (!(t instanceof Tup)) throw new GameError(`nth needs a tuple, got ${text(t)}`);
    const v = t.a[i < 0 ? i + t.a.length : i]; if (v === undefined) throw new GameError(`${text(t)} has no item ${text(i)}`); return v;
  })],
  'the': [1, 1, a => {
    const v = [...seq(a)]; if (v.length > 1) throw new GameError(`the: this set should have one member, but it has ${ordered(a).map(text).join(', ')} (with three or more players, opp and other do not name one player)`);
    return v.length ? v[0] : null;
  }],
  'range': [1, 3, (...a) => {
    a.forEach(num); const [lo, hi, st] = a.length === 1 ? [0, a[0], 1] : [a[0], a[1], nonzero(a[2] ?? 1)], r = [];
    for (let i = lo; st > 0 ? i < hi : i > hi; i += st) r.push(i);
    return mkset(r);
  }],
  'piece': [2, 2, (p, k) => intern(Piece, [p, k])],
  'kind': [1, 1, v => v instanceof Piece ? v.a[1] : null],
};
const CONST = { none: null, true: true, false: false, empty: 'empty', Black: 'Black', White: 'White' };
const KERNEL = new Set(['if', 'let', 'for', 'fold', 'close', 'as', 'under', 'after', 'put', 'do', 'pick', 'either', 'repeat', 'turn-to']);
const DEFAULT = ['Black', 'White'];               // the players, if a game does not name them
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// ---------------------------------------------------------------- macros and modules: syntax -> syntax
const keep = (list, from) => { list.pos = from && from.pos; return list; };
function subst(x, m) {
  if (Array.isArray(x)) return keep(x.map(y => subst(y, m)), x);
  return x instanceof Sym && m.has(x.name) ? m.get(x.name) : x;
}
class Rest { constructor(items) { this.items = items; } }
function match(p, x, b) {
  if (p instanceof Sym) { b.set(p.name, x); return true; }
  if (!Array.isArray(p) || !Array.isArray(x)) return false;
  if (p.length >= 2 && isSym(p[p.length - 1], '...')) {
    const n = p.length - 2; if (x.length < n) return false;
    b.set(p[n].name, new Rest(x.slice(n)));
    return p.slice(0, n).every((q, i) => match(q, x[i], b));
  }
  return p.length === x.length && p.every((q, i) => match(q, x[i], b));
}

// Rough types, only used to tell a picked site from a picked direction: 'S', 'D' or {of: type}
const join = (a, b) => !a ? b : !b ? a : a.of !== undefined && b.of !== undefined ? { of: join(a.of, b.of) } : a === b ? a : null;
const TYPES = { sites: { of: 'S' }, side: { of: 'S' }, orth: { of: 'D' }, diag: { of: 'D' }, step: 'S' };
const typed = (f, t) => { f.t = t || null; return f; };

function closest(name, names) {
  let best = null, score = Math.min(3, Math.ceil(name.length / 2));
  for (const n of names) {
    let row = [...Array(n.length + 1).keys()];
    for (let i = 1; i <= name.length; i++) {
      const r = [i]; for (let j = 1; j <= n.length; j++) r.push(Math.min(row[j] + 1, r[j - 1] + 1, row[j - 1] + (name[i - 1] !== n[j - 1])));
      row = r;
    }
    if (row[n.length] < score) { score = row[n.length]; best = n; }
  }
  return best;
}

class Game {
  constructor(body, modules) {
    this.modules = modules; this.defs = new Map(); this.macros = new Map(); this.fluents = new Map();
    this.used = new Map(); this.code = new Map(); this.busy = []; this.count = 0; this.dyn = [false]; this.doms = {}; this.tiling = null; this.starts = null;
    this.board = null; this.changes = []; this.loading = []; this.prefixes = new Set();
    this.players = null; this.funs = FUNS; this.const = CONST;
    this.chance = false; this.deal = null;        // while compiling: are these the choices of a setup? while a setup is drawn: the function that makes them
    this.instantiate([new Sym('use'), new Sym('prelude')]); this.load(body);
    this.players ||= DEFAULT; this.const = { ...CONST, ...Object.fromEntries(this.players.map(p => [p, p])) };
    for (const p of this.players) if (this.defs.has(p) || this.fluents.has(p)) throw new GameError(`${p} is a player, so it cannot be defined`);
    this.defs.set('players', { params: [], body: [new Sym('tuple'), ...this.players.map(p => new Sym(p))] });
    const known = new Set(this.players); this.funs = { ...FUNS, 'owner': [1, 1, v => v instanceof Piece ? v.a[0] : known.has(v) ? v : null] };
    if (this.starts && !known.has(this.starts)) throw new GameError(`first must name one of the players: ${this.starts}`);
    this.starts ||= this.players[0]; this.finish();
    for (const need of ['sites', 'orth', 'diag', 'step', 'side', 'edge-count', 'move', 'end'])
      if (!this.defs.has(need)) throw new GameError(['move', 'end'].includes(need) ? `The game has no (${need} ...)` : `The game does not define ${need}; does it have a (board ...)?`);
    this.endFn = this.compileDef('end', 'e').fn; this.moveFn = this.compileDef('move', 'a').fn;
    this.setupFn = this.defs.has('setup') ? this.mode(true, () => this.compileDef('setup', 'a').fn) : null;
  }
  at(x, f) {                                      // run f; an error inside is reported at form x
    try { return f(); } catch (e) { throw locate(e, x); }
  }
  // ---- modules
  load(forms) {
    for (const f of forms) this.at(f, () => {
      const h = Array.isArray(f) && isSym(f[0]) ? f[0].name : null;
      const need = n => { if (f.length < n) throw new GameError(`(${h} ...) is incomplete`); };
      if (h === 'use') { need(2); this.instantiate(f); }
      else if (h === 'board') {
        need(3); if (this.board) throw new GameError('board is given twice; use (change board ...) to replace it');
        this.board = f;
      } else if (h === 'change') {
        const n = isSym(f[1], 'board') ? 4 : 3; need(n); if (f.length > n) throw new GameError(`(change ...) has more than one body; is a parenthesis misplaced?`);
        this.changes.push(f);
      } else if (h === 'def' || h === 'move' || h === 'end' || h === 'setup') {
        need(h === 'def' ? 3 : 2);
        if (f.length > (h === 'def' ? 3 : 2)) throw new GameError(`(${h} ...) has more than one body; is a parenthesis misplaced?`);
        const [sig, body] = h === 'def' ? [f[1], f[2]] : [f[0], f[1]];
        const name = show(Array.isArray(sig) ? sig[0] : sig), params = Array.isArray(sig) ? sig.slice(1).map(p => p.name) : [];
        if (this.defs.has(name) || KERNEL.has(name) || own(FUNS, name) || ['me', 'past', 'turn', 'owner', 'players'].includes(name)) {
          const e = new GameError(`${name} is defined twice`), first = this.defs.get(name);
          throw first && f.pos && f.pos.file !== 'script' ? locate(e, first) : e;       // point at the user's own definition, if one of the two is
        }
        this.defs.set(name, { params, body, pos: f.pos });
      } else if (h === 'first') {
        if (f.length !== 2 || !isSym(f[1])) throw new GameError('first needs one player, such as (first White)');
        if (this.starts) throw new GameError('first is declared twice');
        this.starts = show(f[1]);
      } else if (h === 'players') {
        const names = f.slice(1).map(p => isSym(p) ? p.name : '');
        if (names.length < 2 || names.some(p => !p || ['none', 'true', 'false', 'empty'].includes(p)) || new Set(names).size < names.length) throw new GameError('players must name two or more different players, such as (players Red Green Blue)');
        if (this.players) throw new GameError('players is declared twice');
        this.players = names;
      } else if (h === 'macro') {
        need(3); const n = show(f[1][0]); if (!this.macros.has(n)) this.macros.set(n, []);
        this.macros.get(n).push([keep(f[1].slice(1), f[1]), f[2]]);
      } else if (h === 'state' || h === 'turn-state') {
        need(3); if (!Array.isArray(f[1])) throw new GameError('state needs a name in parentheses, such as (state (passes) 0)');
        this.fluents.set(show(f[1][0]), { binders: f[1].slice(1), init: f[2], form: f, brief: h === 'turn-state' });
      } else if (h && this.modules.has(h)) this.loadGame(f);
      else { const c = h && closest(h, ['use', 'board', 'def', 'move', 'end', 'setup', 'macro', 'first', 'state', 'turn-state', 'change', ...this.modules.keys()].filter(n => !n.includes(' '))); throw new GameError(`unknown clause ${show(f).slice(0, 60)}` + (c ? `; did you mean ${c}?` : '')); }
    });
  }
  loadGame(x) {                                   // a game's name, or a mutator form (module args... game)
    if (Array.isArray(x)) return this.at(x, () => {
      if (x.length < 2 || !isSym(x[0]) || !this.modules.has(x[0].name)) throw new GameError(`${show(x)} is not a mutator applied to a game`);
      this.loadGame(x[x.length - 1]); const name = x[0].name; let prefix = name;
      for (let n = 2; this.prefixes.has(prefix); n++) prefix = name + n;
      this.prefixes.add(prefix);
      this.instantiate(keep([new Sym('use'), keep(x.slice(0, -1), x), ':as', new Sym(prefix)], x));     // own names, so nothing can clash with the game
    });
    const n = show(x), g = this.modules.get('game ' + n);
    if (!g) { const c = closest(n, [...this.modules.keys()].filter(k => k.startsWith('game ')).map(k => k.slice(5))); throw new GameError(`no game ${n}` + (c ? `; did you mean ${c}?` : '')); }
    if (this.loading.includes(n)) throw new GameError(`game ${n} is built from itself`);
    this.loading.push(n); this.load(g.body); this.loading.pop();
  }
  finish() {                                      // the board and all changes wait until everything is loaded, so clauses can be in any order
    for (const f of this.changes) if (isSym(f[1], 'board')) this.at(f, () => {
      if (!this.board) throw new GameError('there is no board to change'); this.board = keep([f[1], f[2], f[3]], f);
    });
    const b = this.board;
    if (b) this.at(b, () => { this.tiling = show(Array.isArray(b[1]) ? b[1][0] : b[1]); this.instantiate(keep([b[0], b[2]], b)); this.instantiate(keep([b[0], b[1]], b)); });
    for (const f of this.changes) if (!isSym(f[1], 'board')) this.at(f, () => {
      const sig = Array.isArray(f[1]) ? f[1] : [f[1]], name = show(sig[0]), params = sig.slice(1).map(p => p.name), old = `${name}~${this.count++}`, body = subst(f[2], new Map([['old', new Sym(old)]]));
      const def = this.defs.get(name), state = this.fluents.get(name);
      if (!def && !state) { const c = closest(name, [...this.defs.keys(), ...this.fluents.keys()]); throw new GameError(`cannot change ${name}: there is no such definition or state` + (c ? `; did you mean ${c}?` : '')); }
      const had = def ? def.params : state.binders.map(b => b[0].name);
      if (had.length !== params.length) throw new GameError(`${name} has ${had.length} parameters, but change gives ${params.length}` + (had.length ? `; write (change (${[name, ...had].join(' ')}) ...)` : ''));
      if (def) { this.defs.set(old, def); this.defs.set(name, { params, body, pos: f.pos }); }
      else {                                      // for state, the change is to the starting value
        const now = `${name}~${this.count++}`; this.defs.set(old, { params: had, body: state.init }); this.defs.set(now, { params, body });
        this.fluents.set(name, { ...state, init: keep([new Sym(now), ...state.binders.map(b => b[0])], f) });
      }
    });
  }
  params(name, args) {                            // -> [given, defaults], both name -> syntax
    if (!this.modules.has(name)) { const c = closest(name, this.modules.keys()); throw new GameError(`no module ${name}` + (c ? `; did you mean ${c}?` : '')); }
    const { params } = this.modules.get(name), m = new Map(), def = new Map();
    if (args.length > params.length) throw new GameError(`module ${name} takes ${params.length} argument${params.length === 1 ? '' : 's'}: ${show([new Sym(name), ...args])}`);
    params.forEach((p, i) => {
      if (i < args.length) m.set(isSym(p) ? p.name : p[0].name, args[i]);
      else if (Array.isArray(p)) def.set(p[0].name, p[1]);
      else throw new GameError(`module ${name} needs ${show(p)}`);
    });
    return [m, def];
  }
  exports(name, args) {                           // every name a module defines, also through the modules it uses
    const [m, def] = this.params(name, args), all = new Map([...def, ...m]), out = new Set();
    for (const b of this.modules.get(name).body) {
      const h = show(b[0]);
      if (['def', 'macro', 'state', 'turn-state'].includes(h)) out.add(show(Array.isArray(b[1]) ? b[1][0] : b[1]));
      else if (h === 'use') {
        let u = subst(b[1], all); u = Array.isArray(u) ? u : [u];
        if (this.modules.has(show(u[0]))) for (const n of this.exports(show(u[0]), u.slice(1))) out.add(b.length > 3 ? `${show(b[3])}/${n}` : n);
      }
    }
    return out;
  }
  instantiate(f) {
    const head = Array.isArray(f[1]) ? f[1] : [f[1]], name = show(head[0]), args = head.slice(1);
    const prefix = f.length > 3 && f[2] === ':as' ? show(f[3]) : null;
    if (!this.modules.has(name) && !args.length && !prefix && this.modules.has('game ' + name)) return this.loadGame(head[0]);
    const [given, def] = this.params(name, args), rename = new Map(prefix ? [...this.exports(name, args)].map(n => [n, new Sym(`${prefix}/${n}`)]) : []);
    const m = new Map([...[...def].map(([k, v]) => [k, subst(v, rename)]), ...given]);
    const ident = name + ' ' + (prefix || ''), val = [...m].map(([k, v]) => k + '=' + show(v)).join(' ');
    if (this.used.has(ident)) {
      if (this.used.get(ident) === val) return;
      throw new GameError(`module ${name} used twice with different arguments; add :as`);
    }
    this.used.set(ident, val); const full = new Map([...rename, ...m]);
    const nested = b => {                         // the module's name is not one of the renamed definitions
      const h = Array.isArray(b[1]) ? keep([subst(b[1][0], m), ...subst(b[1].slice(1), full)], b[1]) : subst(b[1], m), as = [prefix, b.length > 3 ? show(b[3]) : null].filter(Boolean).join('/');
      return keep(as ? [b[0], h, ':as', new Sym(as)] : [b[0], h], b);
    };
    this.load(this.modules.get(name).body.map(b => isSym(b[0], 'use') ? nested(b) : keep([b[0], ...subst(b.slice(1), full)], b)));
  }
  // ---- macros (hygienic: names introduced by a template are renamed)
  expand(name, form) {
    for (const [pat, tmpl] of this.macros.get(name)) {
      const b = new Map(); if (!match(pat, form.slice(1), b)) continue;
      const fresh = new Map();
      const fill = t => {
        if (Array.isArray(t)) {
          const out = [];
          for (const x of t) {
            if (isSym(x, '...')) continue;
            const v = x instanceof Sym ? b.get(x.name) : null;
            if (v instanceof Rest) out.push(...v.items); else out.push(fill(x));
          }
          return keep(out, form);
        }
        if (t instanceof Sym) {
          if (b.has(t.name)) return b.get(t.name);
          if (!fresh.has(t.name)) fresh.set(t.name, new Sym(`${t.name}%${this.count++}`, form.pos, t.name));
          return fresh.get(t.name);
        }
        return t;
      };
      return fill(tmpl);
    }
    throw new GameError(`no pattern of macro ${name} matches ${show(form)}`);
  }
  // Scope: linked list {n, up, t}, innermost first; the run-time environment {v, up} has the same shape.
  lookup(s, sc) { for (let d = 0; sc; sc = sc.up, d++) if (sc.n === s.name) return [d, sc.t]; return null; }
  head(x, sc) {
    if (!x.length) throw new GameError('empty parentheses');
    if (!(x[0] instanceof Sym)) throw new GameError(`${show(x)} does not start with a name`);
    return this.lookup(x[0], sc) ? x[0].name : x[0].base || x[0].name;
  }
  // ---- definitions
  mode(chance, f) {                               // compile with chance making the choices, or a player
    const was = this.chance; this.chance = chance;
    try { return f(); } finally { this.chance = was; }
  }
  compileDef(name, kind) {
    const chance = this.chance && kind === 'a', id = (chance ? 'c' : kind) + name, top = this.dyn.length - 1;
    if (this.code.has(id)) { const r = this.code.get(id); this.dyn[top] ||= r.dyn; return r; }
    if (this.busy.includes(name)) throw new GameError('recursive definition: ' + [...this.busy, name].join(' -> '));
    this.busy.push(name); this.dyn.push(false);
    const { params, body } = this.defs.get(name); let sc = null, fn;
    for (const p of params) sc = { n: p, up: sc, t: null };
    fn = this.mode(chance, () => kind === 'e' ? this.expr(body, sc) : this.action(body, sc));
    const dyn = this.dyn.pop(), t = own(TYPES, name) ? TYPES[name] : fn.t; this.busy.pop(); this.dyn[top] ||= dyn;
    if (kind === 'e' && !dyn) {                   // depends only on the board: becomes a table
      const raw = fn, memo = new Map(), n = params.length;
      fn = (S, me, env) => {
        let k = 0;
        if (n === 1) { k = env.v; if (k !== null && typeof k === 'object' && !(k instanceof Tup)) return raw(S, me, env); }
        else if (n > 1) {
          k = '';
          for (let e = env; e; e = e.up) { if (e.v !== null && typeof e.v === 'object' && !(e.v instanceof Tup)) return raw(S, me, env); k += idKey(e.v) + ' '; }
        }
        let v = memo.get(k); if (v === undefined) memo.set(k, v = raw(S, me, env));
        return v;
      };
    }
    else if (kind === 'e' && !params.length) {    // depends on the position too: worked out once for each position and player
      const raw = fn, P = this.players, slot = (P.length + 1) * this.code.size;
      fn = (S, me) => {
        const k = slot + 1 + P.indexOf(me), m = S.memo ||= new Map();
        let v = m.get(k); if (v === undefined) m.set(k, v = raw(S, me, null));
        return v;
      };
    }
    const r = { fn, dyn, t }; this.code.set(id, r); return r;
  }
  call(name, args, kind, sc) {
    const n = this.defs.get(name).params.length;
    if (n !== args.length) throw new GameError(`${name} takes ${n} argument${n === 1 ? '' : 's'}, not ${args.length}: ${show([new Sym(name), ...args])}`);
    const { fn, t } = this.compileDef(name, kind), cs = args.map(a => this.expr(a, sc));
    if (n === 0) return typed((S, me) => fn(S, me, null), t);
    if (n === 1) { const c = cs[0]; return typed((S, me, env) => fn(S, me, { v: c(S, me, env), up: null }), t); }
    return typed((S, me, env) => { let e = null; for (const c of cs) e = { v: c(S, me, env), up: e }; return fn(S, me, e); }, t);
  }
  // ---- binders shared by for, fold, pick, put
  binder(b) { if (!Array.isArray(b) || b.length !== 2 || !(b[0] instanceof Sym)) throw new GameError(`expected (name value), got ${show(b)}`); return b; }
  binders(bs, sc) {
    const cs = [], ts = [];
    for (const b of bs) { const [v, e] = this.binder(b), c = this.expr(e, sc), t = c.t && c.t.of || null; cs.push(c); ts.push(t); sc = { n: v.name, up: sc, t }; }
    const n = cs.length;
    const each = (S, me, env, order, f, i = 0) => {     // stops as soon as f returns true
      if (i === n) return f(env) === true;
      for (const x of order(cs[i](S, me, env))) if (each(S, me, { v: x, up: env }, order, f, i + 1)) return true;
      return false;
    };
    return { each, cs, ts, sc };
  }
  lets(bs, sc) {
    const cs = [];
    for (const b of bs) { const [v, e] = this.binder(b), c = this.expr(e, sc); cs.push(c); sc = { n: v.name, up: sc, t: c.t }; }
    return { sc, run: (S, me, env) => { for (const c of cs) env = { v: c(S, me, env), up: env }; return env; } };
  }
  unknown(n) {
    const c = closest(n, [...this.defs.keys(), ...this.macros.keys(), ...this.fluents.keys(), ...Object.keys(this.funs), ...KERNEL, ...Object.keys(this.const), 'me', 'past', 'turn']);
    return new GameError(`unknown name ${n}` + (c ? `; did you mean ${c}?` : ''));
  }
  arity(h, a, lo, hi = 1e9) { if (a.length < lo || a.length > hi) throw new GameError(`${h} takes ${lo === hi ? lo : hi > 98 ? 'at least ' + lo : lo + ' to ' + hi} argument${lo === 1 && hi === 1 ? '' : 's'}, not ${a.length}`); }
  // ---- expressions: state -> value
  expr(x, sc) { return this.at(x, () => this.expr1(x, sc)); }
  expr1(x, sc) {
    const top = () => this.dyn.length - 1;
    if (x instanceof Sym) {
      const loc = this.lookup(x, sc);
      if (loc) {
        const [d, t] = loc;
        return typed(d === 0 ? (S, me, e) => e.v : d === 1 ? (S, me, e) => e.up.v : d === 2 ? (S, me, e) => e.up.up.v
          : (S, me, e) => { for (let i = 0; i < d; i++) e = e.up; return e.v; }, t);
      }
      const n = x.base || x.name;
      if (own(this.const, n)) { const v = this.const[n]; return typed(() => v); }
      if (this.defs.has(n)) return this.call(n, [], 'e', sc);
      this.dyn[top()] = true;
      if (n === 'me') return typed((S, me) => me);
      if (n === 'past') return typed(S => S.hist.tup || (S.hist.tup = new Tup(S.hist)));
      if (n === 'turn') return typed(S => S.turn);
      if (this.fluents.has(n)) return typed(S => this.image(S, n));
      throw this.unknown(n);
    }
    if (!Array.isArray(x)) return typed(() => x);
    const h = this.head(x, sc), a = x.slice(1);
    if (this.macros.has(h)) return this.expr(this.expand(h, x), sc);
    if (this.defs.has(h)) return this.call(h, a, 'e', sc);
    if (this.fluents.has(h)) {
      this.dyn[top()] = true; const get = this.access(h, a, sc);
      return typed((S, me, env) => { const i = get(S, me, env); if (!S.v[h]) throw new GameError(`${h} is read before it has a value`); return i === undefined ? null : S.v[h][i]; });
    }
    if (h === 'null?' && a.length === 1 && Array.isArray(a[0]) && a[0].length > 1) {
      const inner = this.head(a[0], sc);
      if (inner === 'after' && !this.defs.has(inner) && !this.macros.has(inner)) {   // stop at the first option
        this.dyn[top()] = true; const act = this.mode(false, () => this.action(a[0][1], sc));
        return typed((S, me, env) => { for (const _ of act(S, me, env)) return false; return true; });
      }
      if (inner === 'for' && !this.defs.has(inner) && !this.macros.has(inner)) {
        const l = a[0], { each, sc: s2 } = this.binders(l.slice(1, -1), sc), b = this.expr(l[l.length - 1], s2);
        return typed((S, me, env) => !each(S, me, env, seq, e => b(S, me, e) !== null));
      }
    }
    if (own(this.funs, h)) {
      const [lo, hi, f] = this.funs[h]; this.arity(h, a, lo, hi); const cs = a.map(y => this.expr(y, sc)), [p, q] = cs;
      const t = h === 'set' ? { of: cs.reduce((t, c) => join(t, c.t), null) } : ['union', 'meet', 'minus'].includes(h) ? cs.reduce((t, c) => join(t, c.t), null) : null;
      const run = cs.length === 1 ? (S, me, env) => f(p(S, me, env)) : cs.length === 2 ? (S, me, env) => f(p(S, me, env), q(S, me, env))
        : (S, me, env) => f(...cs.map(c => c(S, me, env)));
      return typed((S, me, env) => { try { return run(S, me, env); } catch (e) { throw locate(e, x); } }, t);
    }
    if (h === 'if') {
      this.arity(h, a, 3, 3); const [c, t, e] = a.map(y => this.expr(y, sc));
      return typed((S, me, env) => truthy(c(S, me, env)) ? t(S, me, env) : e(S, me, env), join(t.t, e.t));
    }
    if (h === 'let') {
      this.arity(h, a, 1); const { run, sc: s2 } = this.lets(a.slice(0, -1), sc), b = this.expr(a[a.length - 1], s2);
      return typed((S, me, env) => b(S, me, run(S, me, env)), b.t);
    }
    if (h === 'for') {
      this.arity(h, a, 2); const { each, sc: s2 } = this.binders(a.slice(0, -1), sc), b = this.expr(a[a.length - 1], s2);
      return typed((S, me, env) => {
        const out = new Set(); each(S, me, env, seq, e => { const v = b(S, me, e); if (v !== null) out.add(canon(v)); });
        return new VSet(out);
      }, { of: b.t });
    }
    if (h === 'fold') {
      this.arity(h, a, 3); const [acc, init] = this.binder(a[0]), i = this.expr(init, sc);
      const { each, sc: s2 } = this.binders(a.slice(1, -1), sc), b = this.expr(a[a.length - 1], { n: acc.name, up: s2, t: i.t });
      return typed((S, me, env) => { let v = i(S, me, env); each(S, me, env, ordered, e => { v = b(S, me, { v, up: e }); }); return v; }, join(i.t, b.t));
    }
    if (h === 'close') {
      this.arity(h, a, 2, 2); const [v, seed] = this.binder(a[0]), s = this.expr(seed, sc), b = this.expr(a[1], { n: v.name, up: sc, t: s.t && s.t.of });
      return typed((S, me, env) => {
        const seen = new Set(); for (const y of seq(s(S, me, env))) seen.add(canon(y));
        for (const y of seen) for (const z of seq(b(S, me, { v: y, up: env }))) seen.add(canon(z));   // a JS Set visits members added on the way
        return new VSet(seen);
      }, join(s.t, b.t));
    }
    if (h === 'as') { this.arity(h, a, 2, 2); const [p, b] = a.map(y => this.expr(y, sc)); return typed((S, me, env) => b(S, p(S, me, env), env), b.t); }
    if (h === 'under') {
      this.arity(h, a, 2, 2); this.dyn[top()] = true; const [s, b] = a.map(y => this.expr(y, sc));
      return typed((S, me, env) => { const T = s(S, me, env); if (!(T instanceof State)) throw locate(new GameError(`under needs a position, got ${text(T)}`), x); return b(T, me, env); }, b.t);
    }
    if (h === 'after') {
      this.arity(h, a, 1, 1); this.dyn[top()] = true; const act = this.mode(false, () => this.action(a[0], sc));
      return typed((S, me, env) => {
        const seen = new Map(); for (const [, s] of act(S, me, env)) if (!seen.has(stateKey(s))) seen.set(stateKey(s), s);
        return new Tup([...seen.values()]);
      });
    }
    if (KERNEL.has(h)) throw new GameError(`${h} is an action, used where a value is needed`);
    throw this.unknown(h);
  }
  access(h, a, sc) {                              // index of (h a...) in the array of h; undefined outside its domain
    const want = this.fluents.get(h).binders.length; this.arity(h, a, want, want);
    const cs = a.map(y => this.expr(y, sc)), doms = this.doms, c = cs[0];
    if (!want) return () => 0;
    if (want === 1) return (S, me, env) => doms[h] && doms[h].map.get(canon(c(S, me, env)));
    return (S, me, env) => doms[h] && doms[h].map.get(tup(cs.map(c => c(S, me, env))));
  }
  image(S, n) {
    if (!S.v[n]) throw new GameError(`${n} is read before it has a value`);
    S.img = S.img || {}; return S.img[n] || (S.img[n] = new Image(this.doms[n].keys, S.v[n]));
  }
  // ---- actions: state -> stream of [picks made, new state]; a pick is {v: value, t: rough type, S: state it was made in}
  action(x, sc) { return this.at(x, () => this.action1(x, sc)); }
  action1(x, sc) {
    this.dyn[this.dyn.length - 1] = true;
    if (x instanceof Sym) {
      const n = this.lookup(x, sc) ? x.name : x.base || x.name;
      if (n === 'none') return function* () {};
      if (this.defs.has(n)) return this.call(n, [], 'a', sc);
      throw new GameError(`${n} is not an action`);
    }
    if (!Array.isArray(x)) throw new GameError(`${x} is not an action`);
    const h = this.head(x, sc), a = x.slice(1);
    if (this.macros.has(h)) return this.action(this.expand(h, x), sc);
    if (this.defs.has(h)) return this.call(h, a, 'a', sc);
    if (h === 'if') {
      this.arity(h, a, 3, 3); const c = this.expr(a[0], sc), t = this.action(a[1], sc), e = this.action(a[2], sc);
      return (S, me, env) => truthy(c(S, me, env)) ? t(S, me, env) : e(S, me, env);
    }
    if (h === 'let') {
      this.arity(h, a, 1); const { run, sc: s2 } = this.lets(a.slice(0, -1), sc), b = this.action(a[a.length - 1], s2);
      return (S, me, env) => b(S, me, run(S, me, env));
    }
    if (h === 'put') {
      this.arity(h, a, 2); if (!Array.isArray(a[0]) || !a[0].length) throw new GameError('put needs a state in parentheses, such as (put (at s) me)');
      const f = this.head(a[0], sc); if (!this.fluents.has(f)) throw new GameError(`cannot put ${f}: it is not declared with state`);
      const { each, sc: s2 } = this.binders(a.slice(2), sc), get = this.access(f, a[0].slice(1), s2), v = this.expr(a[1], s2);
      const keys = a[0].slice(1).map(y => this.expr(y, s2));
      return function* (S, me, env) {
        const old = S.v[f], arr = old.slice(), done = new Set();
        each(S, me, env, seq, e => {
          const i = get(S, me, e), w = canon(v(S, me, e)), where = () => `(${[f, ...keys.map(c => text(c(S, me, e)))].join(' ')})`;
          if (i === undefined) throw locate(new GameError(`put outside the domain of ${f}: ${where()}`), x);
          if (done.has(i) && arr[i] !== w) throw locate(new GameError(`conflicting puts to ${where()}`), x);
          done.add(i); arr[i] = w;
        });
        yield [[], new State({ ...S.v, [f]: arr }, S.hist, S.turn, S.to)];
      };
    }
    if (h === 'do') {
      const acts = a.map(y => this.action(y, sc)), n = acts.length;
      return function* run(S, me, env, i = 0) {
        if (i === n) { yield [[], S]; return; }
        if (i === n - 1) { yield* acts[i](S, me, env); return; }
        for (const [t, s] of acts[i](S, me, env)) for (const [t2, s2] of run(s, me, env, i + 1)) yield [t.concat(t2), s2];
      };
    }
    if (h === 'either') {
      const acts = a.map(y => this.action(y, sc)), game = this;
      if (this.chance) return function* (S, me, env) {
        if (!acts.length) return;
        const i = game.deal(acts.map((_, j) => j)); for (const [t, s] of acts[i](S, me, env)) yield [[{ v: i }, ...t], s];
      };
      return function* (S, me, env) { for (const b of acts) yield* b(S, me, env); };
    }
    if (h === 'pick') {
      this.arity(h, a, 2); const { cs, ts, sc: s2 } = this.binders(a.slice(0, -1), sc), b = this.action(a[a.length - 1], s2), n = cs.length, game = this;
      if (this.chance) return function* (S, me, env) {
        const made = [];
        for (const c of cs) { const options = ordered(c(S, me, env)); if (!options.length) return; const v = game.deal(options); env = { v, up: env }; made.push({ v }); }
        for (const [t, s] of b(S, me, env)) yield [made.concat(t), s];
      };
      return function* pick(S, me, env, i = 0, made = []) {
        if (i === n) { for (const [t, s] of b(S, me, env)) yield [made.concat(t), s]; return; }
        for (const v of ordered(cs[i](S, me, env))) yield* pick(S, me, { v, up: env }, i + 1, made.concat({ v, t: ts[i], S }));
      };
    }
    if (h === 'turn-to') {
      this.arity(h, a, 1, 1); const p = this.expr(a[0], sc);
      return (S, me, env) => { const q = p(S, me, env); if (!this.players.includes(q)) throw locate(new GameError(`${show(x)}: ${text(q)} is not a player`), x); return [[[], S.but(S.turn, q)]]; };
    }
    if (h === 'repeat') {
      this.arity(h, a, 1, 1); const b = this.action(a[0], sc);
      if (this.chance) {                          // chance never stops early: it goes on until nothing more is possible
        const every = this.mode(false, () => this.action(a[0], sc));
        return function* (S, me, env) {
          const seen = [S], known = s => seen.some(q => eq(q, s)); let made = [];
          for (;;) {
            let got = null; for (const x of b(S, me, env)) if (!known(x[1])) { got = x; break; }
            if (got) { made = made.concat(got[0]); S = got[1]; seen.push(S); continue; }
            for (const [, s] of every(S, me, env)) if (!known(s)) return;      // only an unlucky draw: the whole setup is drawn again
            yield [made, S]; return;
          }
        };
      }
      return function* rep(S, me, env, seen = []) {
        yield [[], S];
        for (const [t, s] of b(S, me, env)) if (!eq(s, S) && !seen.some(q => eq(q, s)))
          for (const [t2, s2] of rep(s, me, env, [...seen, S])) yield [t.concat(t2), s2];
      };
    }
    if (KERNEL.has(h) || own(this.funs, h) || this.fluents.has(h)) throw new GameError(`${show(x)} is not an action`);
    throw this.unknown(h);
  }
  // ---- playing
  start(choices = null) { return this.draw(null, choices)[1]; }      // choices: replay this draw of the setup; otherwise a new one is drawn
  draw(choose = null, choices = null) {           // -> [the choices that chance made, the first position]
    const S = this.blank(), misfit = () => new GameError('these choices do not fit the setup');
    if (!this.setupFn) { if (choices && choices.length) throw new GameError('this game has no setup, so there are no choices to replay'); return [[], S]; }
    choose ||= options => options[Math.floor(Math.random() * options.length)];
    return this.at(this.defs.get('setup'), () => {
      const left = choices && choices.map(canon);
      for (let i = 0; i < (choices ? 1 : 100000); i++) {    // each choice is even; if a require fails, start again
        this.deal = left ? options => { const v = left.shift(); if (v === undefined || !options.some(o => canon(o) === v)) throw misfit(); return v; } : choose;
        let got = null; try { for (got of this.setupFn(S, null, null)) break; } finally { this.deal = null; }
        if (got && !(left && left.length)) { const T = new State(got[1].v, null, got[1].to || this.starts); T.hist = [T]; return [got[0].map(p => p.v), T]; }
      }
      throw choices ? misfit() : new GameError('setup: no starting position was found in 100,000 draws');
    });
  }
  blank() {                                       // the starting values, before any setup
    let S = new State({}, []);
    for (const [n, { binders, init, form }] of this.fluents) this.at(form, () => {
      const { each, sc } = this.binders(binders, null), i = this.expr(init, sc), keys = [], vals = [], map = new Map(), k = binders.length;
      each(S, null, null, seq, env => {
        const key = []; for (let e = env, j = 0; j < k; j++, e = e.up) key.unshift(canon(e.v));
        const t = tup(key); map.set(k === 1 ? key[0] : t, keys.length); keys.push(t); vals.push(canon(i(S, null, env)));
      });
      this.doms[n] = { keys, map }; S = new State({ ...S.v, [n]: vals }, []);
    });
    S.turn = this.starts; S.hist = [S]; return S;
  }
  moves(S, me) {
    const ms = [...this.moveFn(S.turn === me && !S.to ? S : S.but(me), me, null)], brief = [...this.fluents.keys()].filter(n => this.fluents.get(n).brief);
    if (!brief.length) return ms;
    if (!this.rest) { const v = this.blank().v; this.rest = Object.fromEntries(brief.map(n => [n, v[n]])); }
    return ms.map(([t, s]) => [t, this.next(s, me) === me ? s : new State({ ...s.v, ...this.rest }, s.hist, s.turn, s.to)]);      // when the turn passes to another player, every turn-state starts afresh
  }
  next(S2, me) { const P = this.players; return S2.to || P[(P.indexOf(me) + 1) % P.length]; }      // who moves after me
  commit(S2) { const T = new State(S2.v, null, S2.turn && this.next(S2, S2.turn)); T.hist = [...S2.hist, T]; return T; }
  result(S2, me) {                                // null, a player, ':draw', or a set of players who share the win
    const r = this.endFn(S2.but(this.next(S2, me)), me, null); if (!(r instanceof VSet || r instanceof Tup && !(r instanceof Piece))) return r;
    const n = count(r); return !n || n === this.players.length ? ':draw' : n === 1 ? [...seq(r)][0] : mkset(seq(r));
  }
  value(src, S = null, me = null) { return this.expr(read(src)[0], null)(S, me, null); }   // evaluate one expression
}
function locate(e, x) {                           // remember the innermost position, and the innermost one in the user's script
  if (e instanceof RangeError && !e.told) { const g = new GameError('ran out of room: a rule nests or repeats too deeply'); g.told = true; e = g; }
  const p = x && x.pos;
  if (e instanceof GameError && p) { e.at ||= p; if (p.file === 'script') e.pos ||= p; }
  return e;
}

function load(sources) {                          // sources: [[text, file], ...] -> {modules, games}
  const modules = new Map(), games = new Map();
  for (const [src, file] of sources) for (const f of read(src, file)) {
    try {
      const h = Array.isArray(f) && f.length ? show(f[0]) : null;
      if (h === 'module' && f.length > 1) {
        const [n, ...ps] = Array.isArray(f[1]) ? f[1] : [f[1]]; modules.set(show(n), { params: ps, body: f.slice(2) });
      } else if (h === 'game' && f.length > 1) {
        const n = show(f[1]); modules.set('game ' + n, { params: [], body: f.slice(2) });      // so that other games can build on it
        if (file !== 'script') continue;            // the games that come with the IDE can be used, but are not in the script
        if (games.has(n)) throw new GameError(`there are two games named ${n}`);
        games.set(n, { body: f.slice(2), form: f });
      } else throw new GameError(`expected (game ...) or (module ...), got ${show(f).slice(0, 60)}`);
    } catch (e) { throw locate(e, f); }
  }
  return { modules, games };
}

// ---------------------------------------------------------------- geometry: where each site is drawn
// Returns, per site: x, y (y points up), r (radius that fits inside), poly (outline, or null for a free graph).
function geometry(g) {
  const sites = ordered(g.value('sites')), orth = ordered(g.value('orth')), n = sites.length;
  if (!n) throw new GameError('The board has no sites');
  const index = new Map(sites.map((s, i) => [s, i]));
  const stepFn = g.compileDef('step', 'e').fn, step = (d, s) => stepFn(null, null, { v: s, up: { v: d, up: null } });
  const adj = sites.map(s => [...new Set(orth.map(d => index.get(step(d, s))).filter(j => j !== undefined))]);
  if (g.tiling === 'alquerque') for (const [i, s] of sites.entries()) for (const d of ordered(g.value('diag'))) { const j = index.get(step(d, s)); if (j !== undefined) adj[i].push(j); }      // its diagonals are lines too
  const nums = k => sites.every(s => s instanceof Tup && s.a.length === k && s.a.every(v => typeof v === 'number'));
  const has = (...v) => orth.includes(tup(v)), H = Math.sqrt(3) / 2;
  let kind = 'graph', pos; const own = outlines(g, sites);
  if (own) { kind = own.some(c => c.poly) ? 'shapes' : 'graph'; pos = s => own[index.get(s)]; }
  else if (nums(2)) {
    if (has(-1, 1) && has(1, 0) && !has(1, 1)) {
      kind = 'hex'; const q = 1 / Math.sqrt(3);
      pos = ({ a: [x, y] }) => ({ x: x + y / 2, y: y * H, r: .47, poly: [[0, q], [.5, q / 2], [.5, -q / 2], [0, -q], [-.5, -q / 2], [-.5, q / 2]] });
    } else { kind = 'square'; pos = ({ a: [x, y] }) => ({ x, y, r: .47, poly: [[.5, .5], [.5, -.5], [-.5, -.5], [-.5, .5]] }); }
  } else if (nums(3) && g.tiling === 'tri') {
    kind = 'tri'; const S = 1.7;                  // cells drawn larger, so that stones have a normal size
    pos = ({ a: [q, r, k] }) => {
      const v = (k ? [[q + 1, r], [q, r + 1], [q + 1, r + 1]] : [[q, r], [q, r + 1], [q + 1, r]]).map(([a, b]) => [(a + b / 2) * S, b * H * S]);
      const x = (v[0][0] + v[1][0] + v[2][0]) / 3, y = (v[0][1] + v[1][1] + v[2][1]) / 3;
      return { x, y, r: .42, poly: v.map(([a, b]) => [a - x, b - y]) };
    };
  } else if (nums(3) && g.tiling === 'octagon-square') {
    kind = 'octagon'; const S = 1.3, a = .5 * S, b = .2071 * S, c = .2929 * S;
    pos = ({ a: [x, y, k] }) => k ? { x: (x + .5) * S, y: (y + .5) * S, r: .23, poly: [[0, c], [c, 0], [0, -c], [-c, 0]] }
      : { x: x * S, y: y * S, r: .47, poly: [[b, a], [a, b], [a, -b], [b, -a], [-b, -a], [-a, -b], [-a, b], [-b, a]] };
  }
  let cells;
  if (pos) cells = sites.map(pos);
  else {                                          // any other graph: place sites so that drawn distance follows graph distance
    const D = sites.map((_, i) => { const d = Array(n).fill(Infinity), q = [i]; d[i] = 0; for (const u of q) for (const v of adj[u]) if (d[v] === Infinity) { d[v] = d[u] + 1; q.push(v); } return d; });
    const far = Math.max(1, ...D.flat().filter(isFinite)) + 1;
    const P = sites.map((_, i) => [Math.cos(i * 2.399963) * Math.sqrt(i + 1), Math.sin(i * 2.399963) * Math.sqrt(i + 1)]);
    for (let it = 0, reps = n > 200 ? 60 : 300; it < reps; it++) for (let i = 0; i < n; i++) {
      let x = 0, y = 0, w = 0;
      for (let j = 0; j < n; j++) if (j !== i) {
        const d = Math.min(D[i][j], D[j][i], far), dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], l = Math.hypot(dx, dy) || 1e-6, k = 1 / (d * d);
        x += k * (P[j][0] + dx / l * d); y += k * (P[j][1] + dy / l * d); w += k;
      }
      if (w) P[i] = [x / w, y / w];
    }
    let min = Infinity; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) min = Math.min(min, Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]));
    const s = isFinite(min) ? Math.min(3, 1.15 / Math.max(min, .3)) : 1;
    cells = P.map(([x, y]) => ({ x: x * s, y: y * s, r: .47, poly: null }));
  }
  cells.forEach((c, i) => { c.label = siteName(sites[i]); c.adj = adj[i]; c.parity = kind === 'square' ? (((sites[i].a[0] + sites[i].a[1]) % 2) + 2) % 2 : 0; });
  return { kind, cells, sites, index, step };
}
// A board can say itself where each site is drawn: (outline site) gives the point (tuple x y), or (tuple x y height), or
// a tuple with the corners of the cell. The height is for pieces that rest on others; neighbours are 1 apart.
function outlines(g, sites) {
  const d = g.defs.get('outline'); if (!d || d.params.length !== 1) return null;
  const f = g.compileDef('outline', 'e').fn, bad = s => { throw new GameError(`outline of ${text(s)}: expected (tuple x y), (tuple x y height), or a tuple of three or more corners`); };
  const plain = (t, ...n) => t instanceof Tup && n.includes(t.a.length) && t.a.every(v => typeof v === 'number' && isFinite(v));
  const cells = sites.map(s => {
    const v = f(null, null, { v: s, up: null });
    if (plain(v, 2, 3)) return { x: v.a[0], y: v.a[1], z: v.a[2] || 0, r: .47, poly: null };
    if (!(v instanceof Tup) || v.a.length < 3 || !v.a.every(c => plain(c, 2))) bad(s);
    let p = v.a.map(c => c.a), A = 0, X = 0, Y = 0;
    p.forEach(([a, b], i) => { const [c, e] = p[(i + 1) % p.length], k = a * e - c * b; A += k; X += (a + c) * k; Y += (b + e) * k; });
    if (Math.abs(A) < 1e-9) bad(s); const x = X / (3 * A), y = Y / (3 * A); if (A < 0) p.reverse();
    p = p.map(([a, b]) => [a - x, b - y]);
    const r = Math.min(...p.map(([a, b], i) => { const [c, e] = p[(i + 1) % p.length]; return Math.abs(a * e - c * b) / Math.hypot(c - a, e - b); }));
    return { x, y, z: 0, r: r * .94, poly: p.reverse() };
  });
  return cells;
}
const siteName = s => s instanceof Tup ? s.a.map(text).join(',') : text(s);

// Sides that belong to one player, found through the usual definition (goals p); a map site -> [{owner, cx, cy}]
function goalSides(g, geo) {
  const d = g.defs.get('goals'); if (!d || d.params.length !== 1) return null;
  try {
    const of = p => [...seq(g.value(`(goals ${p})`))]; const lists = g.players.map(p => [p, of(p)]);
    if (!lists.flatMap(l => l[1]).every(s => s instanceof VSet && [...s.s].every(x => geo.index.has(x)))) return null;
    const out = [];
    for (const [owner, list] of lists) for (const s of list) if (!lists.some(([p, l]) => p !== owner && l.includes(s))) out.push({ owner, sites: [...s.s].map(x => geo.index.get(x)) });
    return out.length ? out : null;
  } catch { return null; }
}

// A square board with a definition called dots is drawn as dots joined by lines: the part that each site plays, or null.
function dotParts(g, geo) {
  const d = g.defs.get('dots'); if (!d || d.params.length || geo.kind !== 'square') return null;
  const dots = g.value('dots'); if (!(dots instanceof VSet) || !dots.s.size) return null;
  const is = geo.sites.map(s => dots.s.has(s)), set = new Set([...dots.s].map(s => s.a.join()));
  return geo.sites.map((s, i) => { const [x, y] = s.a, at = (a, b) => set.has(a + ',' + b); return is[i] ? 'dot' : at(x - 1, y) && at(x + 1, y) && at(x, y - 1) && at(x, y + 1) ? 'cross' : at(x - 1, y) && at(x + 1, y) ? 'across' : at(x, y - 1) && at(x, y + 1) ? 'up' : 'box'; });
}

// ---------------------------------------------------------------- a game being played by clicks
const TRAITS = new Set([':tall', ':short']);      // a Quarto piece is a tuple of its traits
const cellsOf = v => v instanceof Tup && v.a.length === 2 && v.a.every(x => x instanceof VSet && cellsOf(x)) ? [...cellsOf(v.a[0]), ...cellsOf(v.a[1]).map(c => [...c, 1])] : v instanceof VSet && v.size && [...seq(v)].every(c => c instanceof Tup && c.a.length === 2 && c.a.every(n => Number.isInteger(n))) ? ordered(v).map(c => c.a) : null;     // a shape made of squares
class Session {
  constructor(src, libs, name, watch = {}) {
    const { modules, games } = load([...libs, [src, 'script']]);
    this.names = [...games.keys()];
    if (!this.names.length) throw new GameError('The script has no (game name ...)');
    this.name = games.has(name) ? name : this.names[0];
    const { body, form } = games.get(this.name);
    try {
      this.g = new Game(body, modules); [this.drawn, this.S0] = this.g.draw(); this.geo = geometry(this.g);
    } catch (e) { throw locate(e, { pos: form[1].pos || form.pos }); }
    const g = this.g, site = k => k.a.length && this.geo.index.has(k.a[0]);
    this.boards = [...g.fluents.keys()].filter(n => { const k = g.doms[n].keys; return k.length && k.every(site) && (k[0].a.length === 1 || k[0].a.length === 2 && k.every(t => typeof t.a[1] === 'number')); });
    if (this.boards.includes('at')) this.boards = ['at', ...this.boards.filter(n => n !== 'at')];
    this.others = [...g.fluents.keys()].filter(n => !this.boards.includes(n));
    this.played = new Set(this.boards.flatMap(n => g.doms[n].keys.map(k => this.geo.index.get(k.a[0]))));     // some sites may be left out of the game
    this.goals = goalSides(g, this.geo); this.parts = dotParts(g, this.geo);
    this.readable = this.listReadable(); this.watch = watch[this.name] || this.readable.filter(r => r.on).map(r => r.name);
    this.line = [{ S: this.S0, me: this.S0.turn, label: null, marks: [], result: null }]; this.ply = 0; this.reset();
    if (this.played.size < this.geo.cells.length) { this.think(); this.used = new Set([...this.played, ...this.moves.flatMap(m => m.tok.filter(t => typeof t === 'number'))]); } else this.used = this.played;     // sites outside the board may still be clicked, as in Gipf
  }
  redraw() { [this.drawn, this.S0] = this.g.draw(); this.line = [{ S: this.S0, me: this.S0.turn, label: null, marks: [], result: null }]; this.ply = 0; this.reset(); }      // a new random setup
  get now() { return this.line[this.ply]; }
  reset() { this.moves = null; this.prefix = []; }
  think() {                                       // list the legal moves of the current position as sequences of clicks
    if (this.moves) return;
    const { S, me, result } = this.now; if (result !== null) { this.moves = []; return; }
    this.moves = this.g.moves(S, me).map(([picks, s]) => {
      let last = null;
      const tok = picks.map((p, i) => {
        const v = canon(p.v); let at = p.t === 'D' ? undefined : this.geo.index.get(v);
        if (p.t === 'D') {                        // a direction: click where the piece lands, or else the next site that way
          at = this.landing(p.S, i + 1 < picks.length ? picks[i + 1].S : s);
          if (at === undefined && last !== null) at = this.geo.index.get(this.geo.step(v, this.geo.sites[last]));
        }
        if (at !== undefined) { last = at; return at; }
        return 'o' + idKey(v);
      });
      return { tok, picks, s };
    });
  }
  landing(S, T) {
    const n = this.boards[0]; if (!n || S === T) return undefined;
    const a = S.v[n], b = T.v[n], hit = new Set();
    if (a !== b) for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && b[i] !== 'empty' && b[i] !== null) hit.add(this.geo.index.get(this.g.doms[n].keys[i].a[0]));
    return hit.size === 1 ? [...hit][0] : undefined;
  }
  live() { this.think(); const p = this.prefix; return this.moves.filter(m => m.tok.length >= p.length && p.every((t, i) => m.tok[i] === t)); }
  offer() {                                       // what can be clicked now
    const k = this.prefix.length, live = this.live(), sites = new Set(), opts = new Map(), done = new Map();
    for (const m of live) {
      const t = m.tok[k];
      if (t === undefined) { const q = stateKey(m.s); if (!done.has(q)) done.set(q, m); }
      else if (typeof t === 'number') sites.add(t);
      else if (!opts.has(t)) opts.set(t, m.picks[k].v);
    }
    return { live, sites, opts, done: [...done.values()], more: sites.size + opts.size > 0 };
  }
  choose(token) {                                 // returns true if the click meant something
    this.think(); let o = this.offer();
    const ok = t => typeof t === 'number' ? o.sites.has(t) : o.opts.has(t);
    if (typeof token === 'string' && token.startsWith('done')) { const m = o.done[+token.slice(4)]; if (m) this.play(m); return !!m; }
    if (!ok(token)) {
      const had = this.prefix.length > 0, first = this.prefix[0]; this.prefix = []; if (!had) return false;
      o = this.offer(); if (token === first || !ok(token)) return true;      // clicking elsewhere drops the selection
    }
    for (;;) {
      this.prefix.push(token); o = this.offer();
      if (!o.more) { if (o.done.length === 1) this.play(o.done[0]); return true; }
      const options = [...o.sites, ...o.opts.keys()];     // once an option is chosen, or if only an option is left, do not ask for what is forced
      if (o.done.length || options.length > 1 || typeof token === 'number' && typeof options[0] === 'number') return true;
      token = options[0];
    }
  }
  play(m) {
    const { S, me } = this.now, T = this.g.commit(m.s), names = m.tok.map((t, i) => typeof t === 'number' ? this.geo.cells[t].label : cellsOf(m.picks[i].v) ? cellsOf(m.picks[i].v).length + ' squares' : text(m.picks[i].v).replace(/^:/, ''));
    const result = this.g.result(m.s, me), said = [...this.named()].find(([, o]) => o === m || eq(o.s, m.s) && Session.said(o) === Session.said(m))[0], sites = m.tok.filter(t => typeof t === 'number');
    this.line.length = this.ply + 1;
    this.line.push({ S: T, me: T.turn, label: names.join(' ') || 'play', said, marks: [...new Set(sites)], result, by: me });
    this.ply++; this.reset();
  }
  static said(m) { return m.picks.map(p => text(p.v)).join(' ') || '()'; }      // a move as text: what computer players read and write (docs/players.md)
  named() {                                       // every legal move by its text; moves that pick the same but differ get #2, #3 ...
    this.think(); const out = new Map();
    for (const m of this.moves) { const said = Session.said(m); let k = said; for (let n = 2; out.has(k); n++) { if (eq(out.get(k).s, m.s)) { k = null; break; } k = `${said} #${n}`; } if (k !== null) out.set(k, m); }
    return out;
  }
  unlike(list) {                                  // how a player's list of legal moves differs from the real one, or null
    const real = this.named(), theirs = new Set(list), extra = list.find(t => !real.has(t)), missing = [...real.keys()].find(t => !theirs.has(t));
    return extra === undefined && missing === undefined ? null : { extra, missing };
  }
  say(move) {                                     // play the move with this text; false if it is not legal
    const m = this.named().get(move.trim()); this.prefix = []; if (m) this.play(m); return !!m;
  }
  record() { return { draw: this.drawn.map(text).join(' '), moves: this.line.slice(1, this.ply + 1).map(l => l.said) }; }
  touching() {                                    // for each site the sites next to it: also diagonally on a board of squares, because many pieces move or capture that way
    const { cells, sites, index, step, kind } = this.geo, diag = kind === 'square' ? ordered(this.g.value('diag')) : [];
    return this.near ||= cells.map((c, i) => [...new Set([...c.adj, ...diag.map(d => index.get(step(d, sites[i]))).filter(j => j !== undefined)])]);
  }
  replay(draw, moves) {                           // another game, given as record() gives it; false if it does not fit the rules
    if (this.g.setupFn) {
      let left = draw; const [drawn, S0] = this.g.draw(options => { const o = options.filter(o => left === text(o) || left.startsWith(text(o) + ' ')).sort((a, b) => text(b).length - text(a).length)[0]; if (o === undefined) throw new GameError('this setup does not fit the game'); left = left.slice(text(o).length + 1); return o; });
      this.drawn = drawn; this.S0 = S0; this.line = [{ S: S0, me: S0.turn, label: null, marks: [], result: null }];
    }
    this.go(0); this.line.length = 1; return moves.every(m => this.say(m));
  }
  random() { this.think(); this.prefix = []; if (!this.moves.length) return false; this.play(this.moves[Math.floor(Math.random() * this.moves.length)]); return true; }
  go(ply) { this.ply = Math.max(0, Math.min(this.line.length - 1, ply)); this.reset(); }
  item(v) {
    if (v === null || v === 'empty' || v === false) return null;
    if (v === 'Black' || v === 'White' || this.g.players.includes(v)) return { p: v };
    if (v instanceof Piece) return { p: v.a[0], k: text(v.a[1]).replace(/^:/, '') };
    if (typeof v === 'number') return { n: v };
    if (v instanceof Tup && TRAITS.has(v.a[0])) return { k: v.a.map(x => text(x).slice(1)).join(' '), traits: true };
    return { k: text(v).replace(/^:/, '') };
  }
  // What can be read below the board: every state that the board does not draw, and the definitions of the game
  // that depend on the position, if they take a player or nothing. Counting functions of the library come last.
  listReadable() {
    const g = this.g, out = this.others.map(name => ({ name, group: 'State', on: !g.fluents.get(name).brief })), library = ['area', 'territory', 'groups', 'stones'];
    const own = [], lib = [];
    for (const [name, d] of g.defs) {
      if (name.includes('~') || name === 'end' || name === 'move' || d.params.length > 1 || d.params.length === 1 && !['player', 'p', 'who'].includes(d.params[0])) continue;
      const mine = !['prelude', 'boards', 'modules', 'mutators'].includes(d.pos && d.pos.file); if (!mine && !library.includes(name)) continue;
      const busy = g.busy.length, dyn = g.dyn.length; let ok = false;
      try { ok = g.compileDef(name, 'e').dyn; } catch { g.busy.length = busy; g.dyn.length = dyn; }     // an action has no value
      if (ok) (mine ? own : lib).push({ name, group: mine ? 'Definitions' : 'Library', params: d.params.length, on: name === 'score' && d.params.length === 1 });
    }
    return [...out, ...own, ...lib];
  }
  read(S, me) {                                   // the chosen values, one for each player where there are players
    const brief = v => { const t = v instanceof State ? 'a position' : v instanceof VSet && v.size > 3 ? `${v.size} items` : text(v); return t.length > 80 ? t.slice(0, 77) + '…' : t; };
    return [...this.watch].sort((a, b) => (b === 'score') - (a === 'score')).flatMap(name => {
      const r = this.readable.find(r => r.name === name); if (!r) return [];
      if (r.group === 'State') { const { keys } = this.g.doms[name]; const all = keys.map((k, i) => ({ of: k.a.map(text), v: brief(S.v[name][i]) })), long = keys.length > 4 && keys[0].a.length > 1;
        const some = long ? all.filter(x => x.v !== '0' && x.v !== 'false' && x.v !== 'none') : all;      // a long list leaves out what is zero, such as pieces not in hand
        return [{ name, values: some.length ? some.slice(0, long ? 24 : 12) : [{ of: [], v: long ? '0' : '–' }] }]; }
      const get = (src, of) => { try { return { of, v: brief(this.g.value(src, S, me)) }; } catch { return { of, v: '–' }; } };
      return [{ name, values: r.params ? this.g.players.map(p => get(`(${name} ${p})`, [p])) : [get(name, [])] }];
    });
  }
  drawnBridges(S) {                               // pairs of sites from a definition called bridges, drawn over the pieces
    const d = this.g.defs.get('bridges'); if (!d || d.params.length) return [];
    try { return [...seq(this.g.value('bridges', S, S.turn || this.g.starts))].map(p => [...seq(p)].map(x => this.geo.index.get(x))).filter(p => p.length === 2 && p.every(i => i !== undefined)); } catch { return []; }
  }
  frames(S) {                                     // sets of sites from a definition called frames: the IDE draws a line around each
    const d = this.g.defs.get('frames'); if (!d || d.params.length) return [];
    try { return [...seq(this.g.value('frames', S, S.turn || this.g.starts))].filter(x => x instanceof VSet).map(x => [...seq(x)].map(y => this.geo.index.get(y)).filter(i => i !== undefined)); } catch { return []; }
  }
  inView(S) {                                     // the sites of a definition called in-view: the IDE shows only that part of the board
    const d = this.g.defs.get('in-view'); if (!d || d.params.length) return null;
    try { return [...seq(this.g.value('in-view', S, S.turn || this.g.starts))].map(x => this.geo.index.get(x)).filter(i => i !== undefined); } catch { return null; }
  }
  contents(S) {                                   // per site: main = pieces from the bottom up, height, extra = other markers
    const out = this.geo.cells.map(() => ({ main: [], height: null, extra: [], links: [], plank: false }));
    this.boards.forEach((n, b) => {
      const { keys } = this.g.doms[n], vals = S.v[n], two = keys[0].a.length === 2;
      keys.map((k, i) => [k.a, vals[i]]).sort((x, y) => two ? x[0][1] - y[0][1] : 0).forEach(([k, v]) => {
        const c = out[this.geo.index.get(k[0])];
        if (this.geo.index.has(v)) { c.links.push(this.geo.index.get(v)); c.plank = true; return; }     // one site holds another: drawn as a bridge between them
        if (v instanceof VSet && v.size && [...seq(v)].every(x => this.geo.index.has(x))) { c.links.push(...[...seq(v)].map(x => this.geo.index.get(x))); return; }     // or it holds several
        const items = v instanceof Tup && !(v instanceof Piece) && !TRAITS.has(v.a[0]) || v instanceof VSet ? ordered(v).map(x => this.item(x)) : [this.item(v)];
        for (const it of items) if (it) {
          if (it.n !== undefined && b > 0) { if (c.height === null) c.height = it.n; else c.extra.push(it); }
          else (b === 0 ? c.main : c.extra).push(it);
        }
      });
    });
    return out;
  }
  view(thinking = false) {
    const { S, me, result, marks } = this.now; let shown = S, o = null;
    if (!thinking) {
      this.think(); o = this.offer();
      if (this.prefix.length && o.live.length) { const m = o.live.find(m => m.picks[this.prefix.length]); if (m) shown = m.picks[this.prefix.length].S; }
    }
    return {
      cells: this.contents(shown), bridges: this.drawnBridges(shown), window: this.inView(shown), frames: this.frames(shown), me, same: this.now.by === me, result: result === null ? null : result instanceof VSet ? ordered(result).map(text).join(' and ') : text(result).replace(/^:/, ''), thinking,
      sites: o ? [...o.sites] : [], picked: this.prefix.filter(t => typeof t === 'number'), started: this.prefix.length > 0,
      opts: o ? [...[...o.opts].map(([id, v]) => ({ id, label: text(v).replace(/^:/, ''), cells: cellsOf(v) })),
        ...(o.done.length && (o.more || o.done.length > 1 || !this.prefix.length) ? o.done.map((_, i) => ({ id: 'done' + i, label: o.done.length > 1 ? `Result ${i + 1}` : this.prefix.length ? 'Finish move' : 'Play' })) : [])] : [],
      stuck: !!o && result === null && !this.moves.length, count: o ? this.moves.length : null,
      marks, given: S.v.given ? this.geo.index.get(shown.v.given[0]) : undefined, ply: this.ply, history: this.line.slice(1).map(l => ({ by: l.by, label: l.label })),
      state: this.read(shown, me), record: this.record(),
    };
  }
  tints() {                                       // a definition (cell-colour site) that does not depend on the position colours the cells
    const d = this.g.defs.get('cell-colour'); if (!d || d.params.length !== 1) return null;
    try { const f = this.g.expr(read('(for (s sites) (tuple s (cell-colour s)))')[0], null), out = this.geo.cells.map(() => null); for (const t of seq(f(this.S0, this.g.starts, null))) if (t.a[1] !== null) out[this.geo.index.get(t.a[0])] = text(t.a[1]).replace(/^:/, ''); return out; } catch { return null; }
  }
  ownLines() {                                    // a definition board-lines, a set of pairs of sites: the lines of a board of points, in place of the usual ones
    const d = this.g.defs.get('board-lines'); if (!d || d.params.length) return null;
    try { return [...seq(this.g.value('board-lines', this.S0, this.g.starts))].map(p => [...seq(p)].map(x => this.geo.index.get(x))).filter(p => p.length === 2 && p.every(i => i !== undefined)); } catch { return null; }
  }
  info() {
    const { kind, cells } = this.geo, S = this.contents(this.S0);
    return {
      names: this.names, name: this.name, players: this.g.players, first: this.S0.turn, random: !!this.g.setupFn, tints: this.tints(), lines: this.ownLines(), dice: S.some(c => c.main.some(m => m.p && /^[1-6]$/.test(m.k || ''))), readable: this.readable, watch: this.watch, kind, cells, goals: this.goals, parts: this.parts, stacks: this.boards.some(n => n === 'height' || this.g.doms[n].keys[0].a.length === 2), tiling: this.g.tiling,
      played: cells.map((_, i) => this.played.has(i)), used: cells.map((_, i) => this.used.has(i)),
      look: this.parts ? 'dots' : this.boards.some(n => show(this.g.fluents.get(n).binders[0][0]) === 'pit') ? 'pits' : kind === 'square' && this.boards.some(n => show(this.g.fluents.get(n).binders[0][0]) === 'hole') ? 'holes' : kind === 'graph' || this.g.tiling === 'alquerque' || this.boards.some(n => show(this.g.fluents.get(n).binders[0][0]) === 'point') || this.g.used.has('enclosure ') || this.g.used.has('territory ') || kind === 'square' && this.g.used.has('lines ') && cells.length > 80 ? 'points'
        : kind === 'square' && this.g.tiling !== 'torus' && cells.length < 300 && !S.some(c => c.main.some(m => m.traits || m.k === 'lance')) && (S.some(c => c.main.length) || this.boards.length && new Set(this.g.doms[this.boards[0]].keys.map(k => k.a[0])).size < cells.length) ? 'checkered' : 'cells',
    };
  }
}
const describe = e => ({ message: e instanceof GameError ? e.message : 'Internal error: ' + e.message, pos: e.pos || null, at: e.at && e.at.file !== 'script' ? e.at : null });

// ---------------------------------------------------------------- worker protocol
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  let s = null, libs = [];
  self.onmessage = ({ data: m }) => {
    const send = (type, x) => postMessage({ type, id: m.id, ...x });
    try {
      if (m.type === 'run') { libs = m.libs; s = null; s = new Session(m.src, libs, m.game, m.watch); send('ready', { info: s.info() }); }
      if (!s) return;
      const before = s.ply; let ok = true;
      if (m.type === 'choose') ok = s.choose(m.token);
      if (m.type === 'random') ok = s.random();
      let unlike = null; if (m.type === 'say') { if (m.legal) unlike = s.unlike(m.legal); ok = s.say(m.move); }
      if (m.type === 'go') s.go(m.ply);
      if (m.type === 'redraw') s.redraw();
      if (m.type === 'replay') { ok = s.replay(m.draw, m.moves); s.go(m.ply); }
      if (m.type === 'watch') s.watch = m.names;
      if (m.type === 'film') { const at = s.ply, views = s.line.map((_, i) => { s.go(i); return { ...s.view(true), history: [], record: null }; }); s.go(at); send('film', { views }); }
      if (s.ply !== before || ['run', 'go', 'redraw', 'replay'].includes(m.type)) send('view', { view: s.view(true) });
      send('view', { view: s.view(), ok, unlike });
    } catch (e) { send('error', describe(e)); }
  };
}
if (typeof module !== 'undefined') module.exports = { read, load, Game, GameError, Session, State, Tup, Piece, VSet, tup, text, ordered, stateKey, eq, describe };
