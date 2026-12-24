// A ForthScript interpreter (T37), for games whose rules are written for the
// Axiom engine plug-in. Written from the public "ForthScript Language
// Reference": an indirect-threaded Forth with a byte-addressed memory,
// 32-bit cells and the dictionary layout that CORE.4TH and axiom.4th expect:
//
//   name string (null terminated, cell aligned)
//   NFA:  address of the name string
//         flags (bit 0 immediate, bit 1 hidden while being defined)
//   LFA:  NFA of the previous word
//   CFA:  code: a native word's number, NEST for colon words, DOVAR for
//         CREATE / <BUILDS, or the address of the code after DOES>
//   PFA:  the body
//
// The nucleus is native; CORE.4TH (shipped with every Axiom game) adds the
// control structures, strings and so on, in Forth.
//
//   const vm = ZRF.forth.create({ load: (name) => text or null, output: (s) => {} });
//   vm.interpret(text, 'file.4th');     vm.run(cfa);     vm.find('name') -> nfa
ZRFModule('forth', function (ZRF) {
  'use strict';

  const CELL = 4;
  const MEM_SIZE = 16 * 1024 * 1024;
  const NEST = 1, DOVAR = 2, FIRST_NATIVE = 8;
  const CODE_LIMIT = 4096;                 // CFA values below this are native codes
  // Fixed addresses
  const A_DP = 16, A_STATE = 20, A_BASE = 24, A_CURRENT = 28, A_CONTEXT = 32, A_VOC = 36;
  const PAD = 1024, PAD_SIZE = 1024, DICT = 8192;
  const TRUE = -1, FALSE = 0;

  class ForthError extends Error {}
  class ExitSignal { constructor(kind) { this.kind = kind; } }

  function create(options) {
    options = options || {};
    const buf = new ArrayBuffer(MEM_SIZE);
    const dv = new DataView(buf), u8 = new Uint8Array(buf);
    const f32 = new Float32Array(1), i32 = new Int32Array(f32.buffer);
    const ds = [], rs = [];
    let ip = 0;
    const natives = [null];           // code number -> function
    const nativeNames = [null];
    const names = new Map();          // name -> [nfa, ...] (latest last)
    let out = '';
    const output = options.output || ((s) => { out += s; if (out.length > 20000) out = out.slice(-10000); });
    const sources = [];               // input stack: { text, pos, name }
    let rngA = 0x12345678, rngB = 0x9abcdef1;
    let maxSteps = options.maxSteps || 1e9;      // Fractal Sampler's Mandelbrot 3 needs about 3e8 to start

    // --- memory
    const fetch = (a) => dv.getInt32(a, true);
    const store = (a, v) => dv.setInt32(a, v | 0, true);
    const cfetch = (a) => u8[a];
    const cstore = (a, v) => { u8[a] = v & 255; };
    const here = () => fetch(A_DP);
    const setHere = (a) => store(A_DP, a);
    const comma = (v) => { const h = here(); store(h, v); setHere(h + CELL); };
    const align = () => { const h = here(); if (h & 3) setHere((h + 3) & ~3); };
    function readString(a) { let s = ''; for (let i = a; u8[i]; i++) s += String.fromCharCode(u8[i]); return s; }
    function writeString(a, s) { for (let i = 0; i < s.length; i++) u8[a + i] = s.charCodeAt(i) & 255; u8[a + s.length] = 0; }

    // --- stacks
    const pop = () => { if (!ds.length) throw new ForthError('stack underflow'); return ds.pop(); };
    const push = (v) => { ds.push(v | 0); };
    const fpop = () => { i32[0] = pop(); return f32[0]; };
    const fpush = (x) => { f32[0] = x; push(i32[0]); };
    const flag = (b) => (b ? TRUE : FALSE);

    // --- dictionary
    function latest() { return fetch(fetch(A_CURRENT)); }
    function header(name, code) {
      align();
      const nameAddr = here();
      writeString(nameAddr, name);
      setHere(nameAddr + ((name.length + 1 + 3) & ~3));
      const nfa = here();
      comma(nameAddr); comma(0); comma(latest()); comma(code);
      store(fetch(A_CURRENT), nfa);
      let list = names.get(name);
      if (!list) names.set(name, (list = []));
      list.push(nfa);
      return nfa;
    }
    function find(name) {
      const list = names.get(name);
      if (!list) return 0;
      for (let i = list.length - 1; i >= 0; i--) if (!(fetch(list[i] + 4) & 2)) return list[i];
      return 0;
    }
    const cfaOf = (nfa) => nfa + 3 * CELL;
    function native(name, fn, immediate) {
      const code = natives.length;
      natives.push(fn); nativeNames.push(name);
      const nfa = header(name, code);
      if (immediate) store(nfa + 4, 1);
      return cfaOf(nfa);
    }
    const nameOfCfa = (cfa) => readString(fetch(cfa - 3 * CELL));

    // --- input
    function source() { return sources[sources.length - 1]; }
    const isSpace = (c) => c === 32 || c === 9 || c === 10 || c === 13 || c === 12 || c === 0;
    // WORD: parse up to the delimiter into PAD (null terminated); a blank
    // delimiter skips leading white space and stops at any white space.
    function word(delim) {
      const s = source();
      let text = '';
      if (s) {
        const t = s.text;
        if (delim === 32) {
          while (s.pos < t.length && isSpace(t.charCodeAt(s.pos))) s.pos++;
          const start = s.pos;
          while (s.pos < t.length && !isSpace(t.charCodeAt(s.pos))) s.pos++;
          text = t.slice(start, s.pos);
          if (s.pos < t.length) s.pos++;
        } else {
          const end = t.indexOf(String.fromCharCode(delim), s.pos);
          text = t.slice(s.pos, end < 0 ? t.length : end);
          s.pos = end < 0 ? t.length : end + 1;
        }
      }
      writeString(PAD, text.slice(0, PAD_SIZE - 1));
      return text;
    }

    // --- inner interpreter
    function execute(cfa) {
      const code = fetch(cfa);
      if (code === NEST) { rs.push(ip); ip = cfa + CELL; }
      else if (code === DOVAR) push(cfa + CELL);
      else if (code >= CODE_LIMIT) { push(cfa + CELL); rs.push(ip); ip = code; }
      else if (code > 0 && code < natives.length) natives[code]();
      else throw new ForthError('bad code field at ' + cfa);
    }
    let steps = 0;
    const SENTINEL = -1;
    // Runs a word to completion (re-entrant: natives may call run)
    let runDepth = 0;
    function run(cfa) {
      if (runDepth === 0) steps = 0;          // the limit is per call from outside
      runDepth++;
      const base = rs.length;
      rs.push(ip);
      ip = SENTINEL;
      try {
        execute(cfa);
        while (ip !== SENTINEL) {
          const c = fetch(ip);
          ip += CELL;
          execute(c);
          if (++steps > maxSteps) throw new ForthError('the program ran too long (an endless loop?)');
        }
      } finally {
        ip = rs[base];
        rs.length = base;
        runDepth--;
      }
    }

    // --- outer interpreter
    function parseNumber(t) {
      const base = fetch(A_BASE);
      let neg = false, s = t;
      if (s.length > 1 && s[0] === '-') { neg = true; s = s.slice(1); }
      if (!s.length) return null;
      if (base === 10 && /^\d*\.\d*$/.test(s) && /\d/.test(s)) { const x = parseFloat(s) * (neg ? -1 : 1); f32[0] = x; return i32[0]; }
      let v = 0;
      for (const ch of s.toUpperCase()) {
        const d = ch >= '0' && ch <= '9' ? ch.charCodeAt(0) - 48 : ch >= 'A' && ch <= 'Z' ? ch.charCodeAt(0) - 55 : 99;
        if (d >= base) return null;
        v = (v * base + d) >>> 0;
      }
      return neg ? -v | 0 : v | 0;
    }
    function interpretSource() {
      const s = source();
      for (;;) {
        const t = word(32);
        if (!t) { if (s.pos >= s.text.length) break; continue; }
        const nfa = find(t);
        if (nfa) {
          const cfa = cfaOf(nfa);
          if (fetch(A_STATE) && !(fetch(nfa + 4) & 1)) comma(cfa);
          else run(cfa);
          continue;
        }
        const n = parseNumber(t);
        if (n === null) throw new ForthError(t + ' is not defined');
        if (fetch(A_STATE)) { comma(LIT); comma(n); } else push(n);
      }
    }
    function where() {
      const s = source();
      if (!s) return '';
      const line = s.text.slice(0, s.pos).split('\n').length;
      return (s.name || 'input') + ', line ' + line;
    }
    function interpret(text, name) {
      sources.push({ text: String(text).replace(/\r/g, ''), pos: 0, name });
      try { interpretSource(); }
      catch (e) {
        if (e instanceof ExitSignal) throw e;
        if (!e.forthWhere) { e.forthWhere = where(); e.message = e.message + ' (' + e.forthWhere + ')'; }
        throw e;
      } finally { sources.pop(); }
    }
    function load(name) {
      const text = options.load ? options.load(name) : null;
      if (text == null) throw new ForthError('cannot find the file ' + name);
      interpret(text, name);
    }

    // --- set up memory
    store(A_VOC, 0); store(A_CURRENT, A_VOC); store(A_CONTEXT, A_VOC);
    store(A_BASE, 10); store(A_STATE, 0); setHere(DICT);
    for (let i = 1; i < FIRST_NATIVE; i++) { natives.push(null); nativeNames.push(null); }

    // --- the nucleus
    const N = native;
    const LIT = N('LIT', () => { push(fetch(ip)); ip += CELL; });
    N('BRANCH', () => { ip = fetch(ip); });
    N('0BRANCH', () => { if (pop() === 0) ip = fetch(ip); else ip += CELL; });
    N('(DO)', () => { const start = pop(), limit = pop(); rs.push(limit, start); });
    N('(LOOP)', () => {
      const i = rs.length - 1;
      rs[i]++;
      if (rs[i] < rs[i - 1]) ip = fetch(ip); else { rs.length -= 2; ip += CELL; }
    });
    N('(+LOOP)', () => {
      const n = pop(), i = rs.length - 1, limit = rs[i - 1], old = rs[i];
      rs[i] = old + n;
      const done = n >= 0 ? rs[i] >= limit : rs[i] < limit;
      if (!done) ip = fetch(ip); else { rs.length -= 2; ip += CELL; }
    });
    N('I', () => push(rs[rs.length - 1]));
    N('J', () => push(rs[rs.length - 3]));
    N('K', () => push(rs[rs.length - 5]));
    N('LEAVE', () => { const i = rs.length - 1; rs[i] = rs[i - 1] - 1; });
    const SEMI = N('(;)', () => { ip = rs.pop(); });
    N('EXECUTE', () => execute(pop()));
    N(':', () => {
      const name = word(32);
      if (!name) throw new ForthError('a name must follow :');
      const nfa = header(name, NEST);
      store(nfa + 4, 2);                       // hidden until ;
      store(A_STATE, 1);
    });
    N(';', () => {
      comma(SEMI);
      const nfa = latest();
      store(nfa + 4, fetch(nfa + 4) & ~2);
      store(A_STATE, 0);
    }, true);
    N('IMMEDIATE', () => { const nfa = latest(); store(nfa + 4, fetch(nfa + 4) | 1); });
    N('[', () => store(A_STATE, 0), true);
    N(']', () => store(A_STATE, 1));
    N('CREATE', () => { header(word(32), DOVAR); });
    N('<BUILDS', () => { header(word(32), DOVAR); });
    N('HEADER', () => { header(readString(pop()), DOVAR); });
    N('DOES>', () => { store(cfaOf(latest()), ip); ip = rs.pop(); });
    N('COMPILE', () => { comma(fetch(ip)); ip += CELL; });
    N(',', () => comma(pop()));
    N('C,', () => { const h = here(); cstore(h, pop()); setHere(h + 1); });
    N('I,', () => { const h = here(); dv.setInt16(h, pop(), true); setHere(h + 2); });
    N('HERE', () => push(here()));
    N('DP', () => push(A_DP));
    N('STATE', () => push(A_STATE));
    N('BASE', () => push(A_BASE));
    N('CURRENT', () => push(A_CURRENT));
    N('CONTEXT', () => push(A_CONTEXT));
    N('PAD', () => push(PAD));
    N('LIMIT', () => push(MEM_SIZE));
    N('WORD', () => { word(pop()); });
    N('-FIND', () => push(find(word(32))));
    N('CFA>PFA', () => push(pop() + CELL));
    N('UNDEFINED', () => { throw new ForthError(readString(pop()) + ' is not defined'); });
    N('ERROR', () => { throw new ForthError(readString(pop())); });
    N('ABORT', () => { throw new ForthError('ABORT'); });
    N('QUIT', () => { throw new ForthError('QUIT'); });
    N('LOAD', () => { load(word(32)); });
    N('VOCABULARY', () => { header(word(32), DOVAR); comma(0); });
    N('DEFINITIONS', () => { store(A_CURRENT, fetch(A_CONTEXT)); });

    // Stack
    N('DUP', () => { const a = pop(); push(a); push(a); });
    N('2DUP', () => { const b = pop(), a = pop(); push(a); push(b); push(a); push(b); });
    N('SWAP', () => { const b = pop(), a = pop(); push(b); push(a); });
    N('DROP', () => { pop(); });
    N('2DROP', () => { pop(); pop(); });
    N('OVER', () => { const b = pop(), a = pop(); push(a); push(b); push(a); });
    N('ROT', () => { const c = pop(), b = pop(), a = pop(); push(b); push(c); push(a); });
    N('-ROT', () => { const c = pop(), b = pop(), a = pop(); push(c); push(a); push(b); });
    N('NIP', () => { const b = pop(); pop(); push(b); });
    N('TUCK', () => { const b = pop(), a = pop(); push(b); push(a); push(b); });
    N('?DUP', () => { const a = pop(); push(a); if (a) push(a); });
    N('PICK', () => { const n = pop(); if (n < 0 || n >= ds.length) throw new ForthError('PICK out of range'); push(ds[ds.length - 1 - n]); });
    N('DEPTH', () => push(ds.length));
    N('R@', () => push(rs[rs.length - 1]));
    N('R', () => push(rs[rs.length - 1]));
    N('>R', () => rs.push(pop()));
    N('R>', () => { if (rs.length < 1) throw new ForthError('return stack underflow'); push(rs.pop()); });
    N('SP@', () => push(ds.length));
    N('RP@', () => push(rs.length));

    // Memory
    N('@', () => push(fetch(pop())));
    N('!', () => { const a = pop(); store(a, pop()); });
    N('C@', () => push(cfetch(pop())));
    N('C!', () => { const a = pop(); cstore(a, pop()); });
    N('C>N', () => push((pop() << 24) >> 24));
    N('I@', () => push(dv.getInt16(pop(), true)));
    N('UI@', () => push(dv.getUint16(pop(), true)));
    N('I!', () => { const a = pop(); dv.setInt16(a, pop(), true); });
    N('+!', () => { const a = pop(); store(a, fetch(a) + pop()); });
    N('++', () => { const a = pop(); store(a, fetch(a) + 1); });
    N('--', () => { const a = pop(); store(a, fetch(a) - 1); });
    N('C++', () => { const a = pop(); cstore(a, cfetch(a) + 1); });
    N('C--', () => { const a = pop(); cstore(a, cfetch(a) - 1); });
    N('MOVE', () => { const n = pop(), b = pop(), a = pop(); u8.copyWithin(b, a, a + n * CELL); });
    N('CMOVE', () => { const n = pop(), b = pop(), a = pop(); if (n > 0) u8.copyWithin(b, a, a + n); });
    N('FILL', () => { const c = pop(), n = pop(), a = pop(); if (n > 0) u8.fill(c & 255, a, a + n); });
    N('ALLOT', () => setHere(here() + pop()));

    // Arithmetic
    const div = (a, b) => { if (b === 0) throw new ForthError('division by zero'); return (a / b) | 0; };
    const mod = (a, b) => { if (b === 0) throw new ForthError('division by zero'); return a % b; };
    N('+', () => { const b = pop(); push(pop() + b); });
    N('-', () => { const b = pop(); push(pop() - b); });
    N('*', () => { const b = pop(); push(Math.imul(pop(), b)); });
    N('/', () => { const b = pop(); push(div(pop(), b)); });
    N('MOD', () => { const b = pop(); push(mod(pop(), b)); });
    N('/MOD', () => { const b = pop(), a = pop(); push(mod(a, b)); push(div(a, b)); });
    N('*/', () => { const c = pop(), b = pop(), a = pop(); push(Math.trunc((a * b) / c)); });
    N('*/MOD', () => { const c = pop(), b = pop(), a = pop(); const p = a * b; push(p % c); push(Math.trunc(p / c)); });
    N('1+', () => push(pop() + 1));
    N('1-', () => push(pop() - 1));
    N('2+', () => push(pop() + 2));
    N('2-', () => push(pop() - 2));
    N('2*', () => push(pop() << 1));
    N('2/', () => push(pop() >> 1));
    N('AND', () => push(pop() & pop()));
    N('OR', () => push(pop() | pop()));
    N('XOR', () => push(pop() ^ pop()));
    N('NOT', () => push(flag(pop() === 0)));
    N('INVERT', () => push(~pop()));
    N('LSHIFT', () => { const n = pop(); push(pop() << n); });
    N('RSHIFT', () => { const n = pop(); push(pop() >>> n); });
    N('TRUE', () => push(TRUE));
    N('FALSE', () => push(FALSE));
    N('=', () => push(flag(pop() === pop())));
    N('<>', () => push(flag(pop() !== pop())));
    N('<', () => { const b = pop(); push(flag(pop() < b)); });
    N('>', () => { const b = pop(); push(flag(pop() > b)); });
    N('<=', () => { const b = pop(); push(flag(pop() <= b)); });
    N('>=', () => { const b = pop(); push(flag(pop() >= b)); });
    N('0=', () => push(flag(pop() === 0)));
    N('0<', () => push(flag(pop() < 0)));
    N('0>', () => push(flag(pop() > 0)));
    N('0<>', () => push(flag(pop() !== 0)));

    // Floating point (single precision in a cell)
    const F2 = (name, fn) => N(name, () => { const b = fpop(), a = fpop(); fpush(fn(a, b)); });
    const F1 = (name, fn) => N(name, () => fpush(fn(fpop())));
    const FC = (name, fn) => N(name, () => { const b = fpop(), a = fpop(); push(flag(fn(a, b))); });
    F2('F+', (a, b) => a + b); F2('F-', (a, b) => a - b); F2('F*', (a, b) => a * b); F2('F/', (a, b) => a / b);
    F2('FMOD', (a, b) => a % b);
    F1('FSQRT', Math.sqrt); F1('FSIN', Math.sin); F1('FCOS', Math.cos); F1('FTAN', Math.tan);
    F1('FASIN', Math.asin); F1('FACOS', Math.acos); F1('FATAN', Math.atan);
    F1('FLN', Math.log); F1('FLOG', Math.log10); F1('FEXP', Math.exp); F1('FLOOR', Math.floor); F1('CEIL', Math.ceil);
    FC('F=', (a, b) => a === b); FC('F<', (a, b) => a < b); FC('F>', (a, b) => a > b);
    FC('F<=', (a, b) => a <= b); FC('F>=', (a, b) => a >= b); FC('F<>', (a, b) => a !== b);
    N('F0=', () => push(flag(fpop() === 0))); N('F0<', () => push(flag(fpop() < 0)));
    N('F0>', () => push(flag(fpop() > 0))); N('F0<>', () => push(flag(fpop() !== 0)));
    N('N>F', () => fpush(pop()));
    N('F>N', () => push(Math.trunc(fpop())));
    N('F@', () => push(fetch(pop())));
    N('F!', () => { const a = pop(); store(a, pop()); });
    N('FDUP', () => { const a = pop(); push(a); push(a); });
    N('F2DUP', () => { const b = pop(), a = pop(); push(a); push(b); push(a); push(b); });
    N('FSWAP', () => { const b = pop(), a = pop(); push(b); push(a); });
    N('FDROP', () => { pop(); });
    N('F2DROP', () => { pop(); pop(); });
    N('FOVER', () => { const b = pop(), a = pop(); push(a); push(b); push(a); });
    N('FROT', () => { const c = pop(), b = pop(), a = pop(); push(b); push(c); push(a); });
    N('FPICK', () => { const n = pop(); push(ds[ds.length - 1 - n]); });
    N('F.', () => output(String(+fpop().toPrecision(7)) + ' '));

    // Text
    const numText = (n) => { const b = fetch(A_BASE); return n < 0 ? '-' + (-n).toString(b).toUpperCase() : (n >>> 0).toString(b).toUpperCase(); };
    N('EMIT', () => output(String.fromCharCode(pop() & 255)));
    N('TYPE', () => output(readString(pop())));
    N('.', () => output(numText(pop()) + ' '));
    N('.R', () => { const w = pop(); output(numText(pop()).padStart(w)); });
    N('(NUMBER)', () => writeString(PAD, numText(pop())));
    N('(FNUMBER)', () => { const d = pop(); writeString(PAD, fpop().toFixed(Math.max(0, d))); });
    N('"MOVE', () => { const b = pop(), a = pop(); const s = readString(a); writeString(b, s); });
    N('"COUNT', () => { const a = pop(); let n = 0; while (u8[a + n]) n++; push(n); });
    N('"=', () => push(flag(readString(pop()) === readString(pop()))));
    N('MESSAGEBOX', () => { pop(); pop(); pop(); push(1); });

    // Random numbers (two streams) and time
    const xs = (s) => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return s >>> 0; };
    const r1 = () => (rngA = xs(rngA)), r2 = () => (rngB = xs(rngB));
    const within = (r) => () => { const b = pop(), a = pop(); push(a + (r() % (Math.abs(b - a) + 1))); };
    N('RAND-WITHIN', within(r1)); N('RAND-WITHIN2', within(r2));
    N('SEED!', () => { rngA = pop() | 1; }); N('SEED2!', () => { rngB = pop() | 1; });
    N('FRAND', () => fpush(r1() / 4294967296)); N('FRAND2', () => fpush(r2() / 4294967296));
    N('SYSTEM-TIME', () => push(Date.now() & 0x7fffffff));
    N('START-TIMER', () => store(pop(), Date.now() & 0x7fffffff));
    N('READ-TIMER', () => push((Date.now() & 0x7fffffff) - fetch(pop())));

    const vm = {
      ForthError, ExitSignal, CELL, TRUE, FALSE, LIT, SEMI, NEST,
      u8, dv, fetch, store, cfetch, cstore, push, pop, ds, rs,
      here, setHere, comma, align, readString, writeString,
      native, find, cfaOf, nameOfCfa, header, latest,
      run, execute, interpret, load, output,
      // Runs a word by name (the latest definition)
      call(name) { const nfa = find(name); if (!nfa) throw new ForthError(name + ' is not defined'); run(cfaOf(nfa)); },
      // Address of a variable's (or CREATE'd word's) body
      body(name) { const nfa = find(name); if (!nfa) throw new ForthError(name + ' is not defined'); return cfaOf(nfa) + CELL; },
      value(name) { this.call(name); return pop(); },
      get steps() { return steps; },
      set maxSteps(n) { maxSteps = n; },
      takeOutput() { const s = out; out = ''; return s; },
      memory: buf,
    };
    return vm;
  }

  ZRF.forth = { create, ForthError, ExitSignal };
});
