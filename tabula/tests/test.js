// node tests/test.js : checks the JavaScript interpreter against tabula.py and the published counts
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), T = require(root + '/engine/tabula.js');
const get = f => fs.readFileSync(f, 'utf8');
const scripts = d => fs.readdirSync(`${root}/${d}`).filter(f => f.endsWith('.tbl')).sort().map(f => [f.slice(0, -4), `${root}/${d}/${f}`]);
const library = fs.readdirSync(root + '/games').sort().filter(d => fs.statSync(`${root}/games/${d}`).isDirectory()).flatMap(d => scripts('games/' + d)), examples = scripts('examples');
const libs = [...['prelude', 'boards', 'modules', 'mutators'].map(n => [get(`${root}/lib/${n}.tbl`), n]), ...library.map(([n, f]) => [get(f), n])];
const files = Object.fromEntries([...library, ...examples].map(([n, f]) => [n, get(f)]));      // the text of every script, by name
const make = (n, src = files[n]) => { const { modules, games } = T.load([...libs, [src, 'script']]); return new T.Game(games.get(n).body, modules); };
const part = process.argv[2], on = p => !part || part === p;      // parts: counts, agree, ui, doctor, rules, reference, speed; names of games after agree limit it to these
let bad = 0; const check = (l, a, b) => { const ok = JSON.stringify(a) === JSON.stringify(b); bad += !ok; console.log(ok ? 'ok  ' : 'FAIL', l, JSON.stringify(a), ok ? '' : 'expected ' + JSON.stringify(b)); };
function perft(g, S, me, d) { const ms = g.moves(S, me); if (d === 1) return ms.length; let n = 0; for (const [, s] of ms) if (g.result(s, me) === null) n += perft(g, g.commit(s), g.next(s, me), d - 1); return n; }
const pf = (n, d) => { const g = make(n), S = g.start(); return Array.from({ length: d }, (_, i) => perft(g, S, 'Black', i + 1)); };
if (on('counts')) {
{ const g = make('tic-tac-toe'), rec = (S, me) => g.moves(S, me).reduce((n, [, s]) => n + (g.result(s, me) !== null ? 1 : rec(g.commit(s), g.next(s, me))), 0); check('tic-tac-toe complete games', rec(g.start(), 'Black'), 255168); }
check('reversi perft', pf('reversi', 5), [4, 12, 56, 244, 1396]);
check('checkers perft', pf('checkers', 5), [7, 49, 302, 1469, 7361]);
{ const g = make('tic-tac-toe'), v = e => T.text(g.value(e)); check('unary minus', ['(- 3)', '(- (tuple 1 -2))', '(- none)', '(- 5 2)', '(= 0 (- 0))'].map(v), ['-3', '(-1 2)', 'none', '3', 'true']); }
check('breakthrough perft', pf('breakthrough', 2), [22, 484]);
check('amazons first moves', pf('amazons', 1), [2176]);
{ // every legal Go position on 2x3 is reached
  const g = make('go-9', files['go-9'].replace('(rect 9 9)', '(rect 2 3)')), S = g.start(), seen = new Set([S.v.at.join()]), todo = [[S, 'Black'], [S, 'White']];
  while (todo.length) { const [S, me] = todo.pop(); for (const [, s] of g.moves(S, me)) { const U = new T.State({ ...s.v, passes: [0] }, null); U.hist = [U]; if (!seen.has(U.v.at.join())) { seen.add(U.v.at.join()); todo.push([U, 'Black'], [U, 'White']); } } }
  check('go 2x3 legal positions', seen.size, 489);
}
}
if (on('agree')) { // the same scripted games, move by move, in both interpreters
  const py = String.raw`
import sys, json, random; sys.path.insert(0, sys.argv[1] + '/engine'); from tabula import *
B, W = Kw('Black'), Kw('White')
def text(v):
    if v is None: return 'none'
    if isinstance(v, bool): return str(v).lower()
    if isinstance(v, Piece): return f'{v[0]} {text(v[1])}'
    if isinstance(v, frozenset): return '{' + ' '.join(map(text, ordered(v))) + '}'
    if isinstance(v, tuple): return '(' + ' '.join(map(text, v)) + ')'
    return str(v)
paths, cap = json.load(sys.stdin)
for path in paths:
    M, G = load(path)
    for n in G:
        for seed in (1, 2):
            g = Game(G[n], M); (drawn, S), r, i = g.draw(random.Random(seed)), None, 0; me = S.turn
            while r is None and i < cap.get(n, 60):
                ms = g.moves(S, me)
                if not ms: break
                t, s = ms[(i * 7919 + seed * 104729) % len(ms)]; r = g.result(s, me)
                print(json.dumps([n, seed, i, len(ms), text(t), ' '.join(sorted(text(k) + '=' + text(v) for f in s.f for k, v in s.f[f].items())), text(r), g.next(s, me), None if i else [text(c) for c in drawn]]))
                S = g.commit(s); me = S.turn; i += 1
`;
  const cap = { 'capturing-hex': 8, 'progressive-gomoku': 16, 'pair-gomoku': 24, 'distant-hex': 30, 'atomic-chess': 12, 'tired-lines-of-action': 20, 'patient-hex': 24, 'whimsical-gomoku': 24, 'late-pie-gomoku': 24, accumulation: 30, agros: 24, outbound: 12, xiangqi: 12, hnefatafl: 16, 'dablot-prejjesne': 40, konane: 60, awithlaknannai: 60, 'fox-and-geese': 60, posit: 20, connections: 40, onyx: 12, 'virus-wars': 20, locus: 6, 'tower-of-power': 5, gyges: 20, chase: 25, chikara: 32, guerilla: 40, palanquee: 6, gomoku: 30, pente: 12, 'lines-of-action': 40, epaminondas: 5, emergo: 50, chess: 14, court: 40, fanorona: 60, seega: 40, halma: 40, bashni: 60, dameo: 60, tanbo: 8, quax: 12, connect6: 12, nex: 3, iqishiqi: 20, oust: 25, product: 20, symple: 20, 'murus-gallicus': 40, ayu: 6, linage: 8, asli: 14, 'advanced-slither': 14, akimbo: 12, scaffold: 10, 'root-bound': 14, meridians: 16, sunspot: 16, bitesize: 30, lielow: 30, mimic: 40, sentinel: 40, spora: 16, 'cul-de-sac': 10, tumbleweed: 12, trike: 40, mattock: 16, cubeo: 24, blooms: 12, rampart: 12, catchup: 12, veletas: 14, cannon: 20, nonaga: 14, urbino: 7, 'ponte-del-diavolo': 8, twixt: 6, abalone: 30, focus: 40, irensei: 6, 'gomoku-ninuki': 12, oware: 60, dvonn: 60, gipf: 14, yinsh: 24, zertz: 16, quarto: 14, 'blokus-duo': 5, shogi: 12, triskelion: 30, triad: 24, 'yavalath-3': 40, chess960: 12, strands: 40,
    'kings-valley': 40, gorgon: 20, enso: 20, thrall: 20, tzaar: 10, 'church-in-town': 24, tide: 10, unlur: 12, atoll: 10, glaisher: 20, duplohex: 10, adere: 20, lynx: 12, volo: 6, quintus: 10, akron: 14, seekeh: 8, 'make-muster': 16, crosscontrol: 2, 'po-go': 14, 'shape-chess': 6,
    margo: 14, carnac: 10, fendo: 5, bluestone: 8, 'odd-y': 40, 'cairo-corridor': 24, 'natal-seas': 8, wunchunk: 10, terrana: 3, 'boom-and-zoom': 30, pilare: 20, abande: 16, tak: 14, volterra: 12, 'dots-and-boxes': 60, amazons: 6, 'go-9': 25, 'hex-11': 60, towers: 30, octagons: 30, bricks: 30, triangles: 30, hexhex: 30 };
  const only = process.argv.slice(3), jobs = [...library, ...examples].filter(([n]) => !only.length || only.includes(n)).map(([, f]) => f);
  const want = execFileSync('python3', ['-c', py, root], { input: JSON.stringify([jobs, cap]), maxBuffer: 1e9, env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } }).toString().trim().split('\n').map(l => JSON.parse(l));
  const games = {}; let same = 0, wrong = 0;
  for (const [n, seed, i, count, picks, state, result, then, drawn] of want) {
    const k = n + seed; if (!games[k]) { const g = make(n, Object.values(files).find(f => new RegExp(`\\(game ${n}\\s`).test(f))); const left = drawn.slice(), S = g.draw(options => { const c = left.shift(); return options.find(o => T.text(o) === c); })[1]; games[k] = { g, S, me: S.turn }; }
    const G = games[k], ms = G.g.moves(G.S, G.me), [t, s] = ms[(i * 7919 + seed * 104729) % ms.length];
    const got = [ms.length, '(' + t.map(p => T.text(p.v)).join(' ') + ')', Object.keys(s.v).flatMap(f => G.g.doms[f].keys.map((q, j) => T.text(q) + '=' + T.text(s.v[f][j]))).sort().join(' '), T.text(G.g.result(s, G.me)), G.g.next(s, G.me)];
    if (got[0] === count && got[1] === picks && got[2] === state && got[3] === result && got[4] === then) same++; else if (wrong++ < 3) console.log('FAIL', n, seed, i, count, got[0], picks, got[1], result, got[3], then, got[4], state === got[2] ? '' : state.split(' ').filter(x => !got[2].split(' ').includes(x)).join(' ').slice(0, 300) + ' | ' + got[2].split(' ').filter(x => !state.split(' ').includes(x)).join(' ').slice(0, 300));
    G.S = G.g.commit(s); G.me = G.S.turn;
  }
  check(`positions agree with tabula.py over ${Object.keys(games).length} games`, [same, wrong], [want.length, 0]);
}
if (on('doctor')) { // the measures of engine/doctor.js, on games made up for it, and the parts that look at the board
  const D = require(root + '/engine/doctor.js'), P = require(root + '/engine/player.js');
  const game = (list, won, more = {}) => ({ players: ['Black', 'White'], won: [won], why: 'end', turns: list.map((x, i) => ({ who: i % 2, legal: 10, move: 'm' + i, chances: x === null ? null : [x, 1 - x], ...more })) });
  const of = (id, g) => { const x = D.MEASURES.find(m => m.id === id).of(g); return x === null ? null : Math.round(x * 1000) / 1000; }, flat = (x, n = 5) => Array(n).fill(x);
  const swing = [...flat(.7), ...flat(.3), ...flat(.8), ...flat(1)];
  check('two lead changes', [of('drama', game(swing, 'Black')), of('dramatic', game(swing, 'Black'))], [2, 1]);
  check('a wobble around the middle is no lead change', of('drama', game(Array.from({ length: 30 }, (_, i) => i % 2 ? .56 : .44), 'Black')), 0);
  check('one stray estimate is no lead change', of('drama', game([...flat(.6), .4, ...flat(.6)], 'Black')), 0);
  check('the worst moment of the winner, and of the loser', [of('worst', game(swing, 'Black')), of('worst', game(swing, 'White')), of('comebacks', game(swing, 'Black')), of('comebacks', game(flat(.6, 9), 'Black'))], [.3, 0, 1, 0]);
  check('Decisive Floor', [of('floor', game([...flat(.5, 10), ...flat(.9, 10)], 'Black')), of('after', game([...flat(.5, 10), ...flat(.9, 10)], 'Black')), of('floor', game(flat(.8, 10), 'White')), of('floor', game(flat(.8, 10), ':draw'))], [.45, 11, 1, null]);
  check('how far the winner was behind', [of('behind', game(flat(.7), 'Black')), of('behind', game(flat(.7), 'White'))], [0, .4]);
  check('a position without an estimate keeps the last one', D.curve(game([.8, null, .8, null], 'Black')).map(x => +x[0].toFixed(2)), [.8, .8, .8, .8]);
  check('a player that says nothing', D.MEASURES.map(m => m.of(game([null, null], 'Black'))).every(x => x === null), true);
  check('three players', D.changes({ players: ['A', 'B', 'C'], won: ['C'], turns: [...flat([.6, .2, .2]), ...flat([.2, .6, .2]), ...flat([.2, .2, .6])].map(chances => ({ chances })) }).length, 2);
  { const r = D.examine([...Array.from({ length: 30 }, (_, i) => game(flat(.9, 9), i % 10 ? 'Black' : 'White')), ...Array.from({ length: 20 }, () => ({ ...game(flat(.6, 9), 'White'), strong: 1 }))]);
    check('the examination', [r.n, r.balance[0].share, r.depth.share, r.notes.some(n => /Black, who moves first, wins 90%/.test(n.text)), r.notes.some(n => /rewards skill/.test(n.text))], [30, .9, 1, true, true]); }
  check('no games, and one', [D.examine([]).n, D.examine([game([.5], ':draw')]).n], [0, 1]);
  { const c = P.compared([{ move: 'a', value: .9, games: 1e6 }, { move: 'b', value: .85, games: 1e6 }, { move: 'c', value: .3, games: 1e6 }, { move: 'd', value: .35, games: 1e6 }], 'a'); check('Sharpness and Average Clarity', [+c.worse.toFixed(3), +c.clarity.toFixed(3)], [.667, .4]);
    let x = 1; const luck = () => (x = x * 16807 % 2147483647) / 2147483647, few = Array.from({ length: 100 }, (_, i) => ({ move: 'm' + i, value: Array.from({ length: 16 }, () => +(luck() < .5)).reduce((a, b) => a + b) / 16, games: 16 })); few[0].value = .5; check('equal moves do not look sharp after a few games each', P.compared(few, 'm0').worse < .15, true); }
  const touch = (name, moves) => { const s = new T.Session(files[name], libs, name); let out; for (const m of moves) { const me = s.now.me, a = P.holders(s); if (!s.say(m)) return m + ' is not legal'; const c = P.contact(a, P.holders(s), me, s.touching()); out = [c.hits, c.nears, a.free]; } return out; };
  check('a flip', touch('reversi', [[...new T.Session(files.reversi, libs, 'reversi').named().keys()][0]]), [true, true, 60]);
  check('stones far apart, and next to each other', [touch('hex-11', ['(5 5)', '(0 0)']), touch('hex-11', ['(5 5)', '(5 6)'])], [[false, false, 120], [false, true, 120]]);
  check('a step, and a capture', [touch('breakthrough', ['(3 1) (3 2)']), touch('breakthrough', ['(3 1) (3 2)', '(4 6) (4 5)', '(3 2) (3 3)', '(4 5) (4 4)', '(3 3) (4 4)'])], [[false, false, 32], [true, false, 32]]);
  const bad = []; for (const n of Object.keys(files)) { const s = new T.Session(files[n], libs, n), c = new T.Session(files[n], libs, n); for (let i = 0; i < 8 && s.random(); i++) { P.holders(s); s.touching(); } const { draw, moves } = s.record(); if (!c.replay(draw, moves) || !T.eq(c.now.S, s.now.S) || c.ply !== s.ply) bad.push(n); }
  check('every game can be shown again, with its setup', bad, []);
}
if (on('ui')) { // clicks
  { // moves as text, for computer players: a game that is written down and said again must be the same game
    const { moveTexts } = require(root + '/engine/player.js'); let bad = [], twice = 0;
    for (const n of Object.keys(files)) {
      const s = new T.Session(files[n], libs, n); for (let i = 0; i < 6 && s.random(); i++) if (i === 3 && s.now.result === null) { const names = s.named(); twice += [...names.keys()].some(k => k.includes(' #')); if ([...moveTexts(T, s.g.moves(s.now.S, s.now.me)).keys()].join('\n') !== [...names.keys()].join('\n')) bad.push(n + ' names'); }
      const { draw, moves } = s.record(), c = new T.Session(files[n], libs, n); if (draw) { c.drawn = s.drawn; c.line[0] = { ...s.line[0] }; c.reset(); }
      if (!moves.every(m => c.say(m)) || c.record().moves.join() !== moves.join() || !T.eq(c.now.S, s.now.S)) bad.push(n);
    }
    check('every game can be said again as text', bad, []);
    const s = new T.Session(files['hex-11'], libs, 'hex-11'), all = [...s.named().keys()];
    check('say: a legal move, an illegal one, and lists of moves', [s.unlike(all), s.unlike(all.slice(1)), s.unlike([...all, '(11 0)']), s.say('(5 5)'), s.say('(5 5)'), s.record()], [null, { missing: all[0] }, { extra: '(11 0)' }, true, false, { draw: '', moves: ['(5 5)'] }]);
  }
  const play = (src, name, ...toks) => { const s = new T.Session(src, libs, name); for (const t of toks) { const i = s.geo.cells.findIndex(c => c.label === t); if (i >= 0) s.choose(i); else { const o = s.view().opts.find(o => o.label === t); s.choose(o ? o.id : 'x'); } } return s; };
  let s = play(files['hex-11'], 'hex-11', '2,5', 'swap'); check('hex swap by one click', [s.ply, s.now.S.v.at.filter(v => v !== 'empty')], [2, ['White']]);
  s = play(files['amazons'], 'amazons', '3,0', '3,5'); check('amazons shows the queen moved before the arrow', [s.ply, s.view().cells[s.geo.cells.findIndex(c => c.label === '3,5')].main], [0, [{ p: 'Black' }]]);
  s.choose(s.geo.cells.findIndex(c => c.label === '3,0')); check('amazons arrow may hit the start square', s.ply, 1);
  s = play(files['checkers'], 'checkers', '2,2', '3,3', '5,5', '4,4'); check('checkers capture is clicked by its landing square', [...s.offer().sites].map(i => s.geo.cells[i].label), ['3,3']);
  s.choose(s.geo.cells.findIndex(c => c.label === '3,3')); s.choose(s.geo.cells.findIndex(c => c.label === '5,5')); check('checkers capture', [s.ply, s.now.label], [3, '3,3 5,5']);
  s = play(files['towers'], 'towers', '0,0', '1,0', '0,1', '1,1', '1,0'); check('towers offers how many to move', s.view().opts.map(o => o.label), ['1', '2']);
  s = play(files.mutators, 'double-tic-tac-toe', '0,0', '1,0', '2,0'); check('two moves in one turn', [s.ply, s.now.me, s.now.label], [2, 'Black', '1,0 2,0']);
  s = play(files.mutators, 'hexagonal-gomoku'); check('another board is drawn as such', [s.geo.kind, s.geo.cells.length], ['hex', 169]);
  s = play(files.mutators, 'losing-tic-tac-toe', '0,0', '0,1', '1,0', '1,1', '2,0'); check('misere tic-tac-toe', s.now.result, 'White');
  const err = src => { try { new T.Session(src, libs).view(); return null; } catch (e) { const d = T.describe(e); return [d.message, d.pos && d.pos.line]; } };
  const base = '(game t\n (board square (rect 3 3))\n (state (at (s sites)) empty)\n %\n (end none))';
  check('error: typo', err(base.replace('%', '(move (place me emptis))')), ['unknown name emptis; did you mean empties?', 4]);
  check('error: recursion', err(base.replace('%', '(def (f x) (f x)) (move (place me (f empties)))')), ['recursive definition: move -> f -> f', 4]);
  check('error: paren', err('(game t\n (board square'), ['This ( is never closed', 2]);
  check('error: change', err('(game t (use breakthrough)\n (change board-sise 6))'), ['cannot change board-sise: there is no such definition or state; did you mean board-size?', 2]);
  check('error: mutator', err('(game t\n (miser checkers))'), ['unknown clause (miser checkers); did you mean misere?', 2]);
  check('error: game', err('(game t\n (misere chekers))'), ['no game chekers; did you mean checkers?', 2]);
  check('error: a name the board also defines', err('(game t (board square (rect 3 3))\n (def north 1) (move (place me empties)) (end none))'), ['north is defined twice', 2]);
  { const mk = src => { const { modules, games } = T.load([...libs, [src, 'script']]); return new T.Game(games.get('t').body, modules); };
    const g = mk('(game t (board square (rect 2 2)) (state (at (s sites)) empty) (move (pick (s empties) (do (put (at s) me) (if (= (nth s 0) 0) (again) (do))))) (end (when (null? empties) turn)))');
    const last = cells => { let S = g.start(), me = 'Black', r; for (const c of cells) { const s = g.moves(S, me).find(([t]) => T.text(t[0].v) === c)[1]; r = g.result(s, me); S = g.commit(s); me = S.turn; } return [r, me]; };
    check('again: who moves next', ['(0 0)', '(1 0)'].map(c => last([c])[1]), ['Black', 'White']); check('again lasts one turn', last(['(0 0)', '(1 0)'])[1], 'White');
    check('turn in end is the next player', [last(['(1 0)', '(1 1)', '(0 0)', '(0 1)']), last(['(0 0)', '(0 1)', '(1 0)', '(1 1)'])].map(x => x[0]), ['Black', 'Black']);
    const h = mk('(game t (board square (rect 1 1)) (state (at (s sites)) empty) (move (place me empties)) (def n (size (after (either (do) (again))))) (end n))'); check('again tells positions apart', h.result(h.start(), 'Black'), 2);
    const k = mk('(game t (board square (rect 2 1)) (use repetition) (state (at (s sites)) empty) (state (n) 0) (move (do (put (n) (+ (n) 1)) (if (= (n) 1) (again) (do)))) (end earlier-times))'); let S = k.start(), me = 'Black'; const seen = []; for (let i = 0; i < 5; i++) { const s = k.moves(S, me)[0][1]; seen.push(k.result(s, me)); S = k.commit(s); me = S.turn; } check('earlier-times counts by player to move', seen, [1, 0, 2, 1, 3]); }
  check('error: again as a value', err(base.replace('%', '(move (place me (again)))')), ['turn-to is an action, used where a value is needed', 4]);
  check('error: value as action', err(base.replace('%', '(move (+ 1 2))')), ['(+ 1 2) is not an action', 4]);
}
if (on('rules')) { // the larger games: known counts, scripted games and hand-made positions
  const P = (g, fen) => {                         // chess position from FEN
    const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }, [b, me, c, e] = fen.split(' '), v = { ...g.start().v }; v.at = v.at.map(() => 'empty');
    b.split('/').forEach((row, i) => { let x = 0; for (const ch of row) if (/\d/.test(ch)) x += +ch; else v.at[g.doms.at.map.get(T.tup([x++, 7 - i]))] = g.value(`(piece ${ch < 'a' ? 'White' : 'Black'} :${names[ch.toLowerCase()]})`); });
    v['may-castle'] = g.doms['may-castle'].keys.map(({ a: [p, col] }) => c.includes(p === 'White' ? (col ? 'K' : 'Q') : col ? 'k' : 'q'));
    v['jumped-over'] = [e === '-' ? null : T.tup([e.charCodeAt(0) - 97, e[1] - 1])]; const S = new T.State(v, null); S.hist = [S]; return [S, me === 'w' ? 'White' : 'Black'];
  };
  const count = (g, S, me, d) => { const ms = g.moves(S, me); return d === 1 ? ms.length : ms.reduce((n, [, s]) => { const U = new T.State(s.v, null); U.hist = [U]; return n + count(g, U, g.next(s, me), d - 1); }, 0); };
  const g = make('chess');
  for (const [n, fen, want] of [['opening', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', [20, 400, 8902]], ['castling', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -', [48, 2039]],
    ['en passant', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - -', [14, 191, 2812]], ['promotion', 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq -', [6, 264, 9467]], ['mixed', 'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ -', [44, 1486]]]) {
    const [S, me] = P(g, fen); check(`chess perft, ${n}`, want.map((_, i) => count(g, S, me, i + 1)), want);
  }
  const session = (src, name, clicks, edit) => { const s = new T.Session(src, libs, name); if (edit) { edit(s); s.reset(); } for (const t of clicks) { const i = s.geo.cells.findIndex(c => c.label === t); if (i >= 0) s.choose(i); else { const o = s.view().opts.find(o => o.label === t); s.choose(o ? o.id : 'x'); } } return s; };
  const sq = m => m.split(' ').flatMap(w => [w.slice(0, 2), w.slice(2)].map(q => `${q.charCodeAt(0) - 97},${q[1] - 1}`));
  check('chess: mate in two', session(files['chess'], 'chess', sq('f2f3 e7e5 g2g4 d8h4')).now.result, 'Black');
  check('chess: threefold repetition', session(files['chess'], 'chess', sq('g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8')).now.result, ':draw');
  check('chess: castling by clicking the king', session(files['chess'], 'chess', sq('e2e4 e7e5 g1f3 g8f6 f1c4 f8c5 e1g1')).view().cells.filter((c, i) => [40, 48].includes(i)).map(c => c.main[0].k), ['rook', 'king']);
  const put = (s, cells, me, more = {}) => { const v = { ...s.S0.v, ...more }; v.at = more.at ? [...more.at] : v.at.map(() => 'empty'); for (const [k, x] of cells) v.at[s.g.doms.at.map.get(k.length === 3 && s.g.doms.at.keys[0].a.length === 2 ? T.tup([T.tup(k.slice(0, 2)), k[2]]) : T.tup(k))] = x; const S = new T.State(v, null, me); S.hist = [S, S, S]; s.line[0] = { ...s.line[0], S, me }; };
  const at = (s, k) => s.view().cells[s.geo.cells.findIndex(c => c.label === k)].main.map(m => m.p[0]).join(''), next = s => [...s.offer().sites].map(i => s.geo.cells[i].label).sort();
  { const [S, me] = P(g, '7k/8/5K2/8/8/8/6Q1/8 w - -'); const s = new T.Session(files['chess'], libs, 'chess'); s.line[0] = { ...s.line[0], S, me }; s.choose(s.geo.cells.findIndex(c => c.label === '6,1')); s.choose(s.geo.cells.findIndex(c => c.label === '6,5')); check('chess: stalemate', s.now.result, ':draw'); }
  { const [S, me] = P(g, '7k/P7/8/8/8/8/8/K7 w - -'); const s = new T.Session(files['chess'], libs, 'chess'); s.line[0] = { ...s.line[0], S, me }; for (const c of ['0,6', '0,7']) s.choose(s.geo.cells.findIndex(q => q.label === c)); check('chess: promotion offers four pieces', s.view().opts.map(o => o.label), ['bishop', 'knight', 'queen', 'rook']); }
  { const l = make('lines-of-action'); check('lines of action: 36 first moves', l.moves(l.start(), 'Black').length, 36); }
  { const s = session(files['lines-of-action'], 'lines-of-action', ['0,0'], s => put(s, [[[0, 0], 'Black'], [[1, 0], 'White'], [[0, 2], 'White'], [[3, 3], 'Black']], 'Black')); check('lines of action: distance, jumps and captures', next(s), ['0,2', '2,2']); s.choose(s.geo.cells.findIndex(c => c.label === '2,2')); check('lines of action: united', s.now.result, 'Black'); }
  check('pente: first stone in the centre', next(new T.Session(files['pente'], libs, 'pente')), ['9,9']);
  { const s = session(files['pente'], 'pente', ['3,0'], s => put(s, [[[0, 0], 'White'], [[1, 0], 'Black'], [[2, 0], 'Black'], [[3, 1], 'Black'], [[3, 2], 'White']], 'White')); check('pente: captures a pair, not one stone', [at(s, '1,0'), at(s, '2,0'), at(s, '3,1'), s.view().state.flatMap(x => x.values.map(y => y.of + ' ' + y.v))], ['', '', 'B', ['Black 0', 'White 2']]); }
  { const s = session(files['pente'], 'pente', ['2,0'], s => put(s, [[[0, 0], 'White'], [[1, 0], 'Black'], [[3, 0], 'White']], 'Black')); check('pente: moving into a pair is safe', [at(s, '1,0'), at(s, '2,0')], ['B', 'B']); }
  check('gomoku: five wins', session(files['gomoku'], 'gomoku', ['0,0', '0,1', '1,0', '1,1', '2,0', '2,1', '3,0', '3,1', '4,0']).now.result, 'Black');
  { const row = [[2, 3], [3, 3], [4, 3]].map(k => [k, 'White']), s = session(files['epaminondas'], 'epaminondas', ['2,3', '4,3'], s => put(s, [...row, [[7, 3], 'Black'], [[8, 3], 'Black'], [[0, 9], 'Black']], 'White')); check('epaminondas: a phalanx of three goes up to three squares', next(s), ['5,3', '6,3', '7,3']); s.choose(s.geo.cells.findIndex(c => c.label === '7,3')); check('epaminondas: captures the shorter phalanx', ['4,3', '5,3', '6,3', '7,3', '8,3'].map(k => at(s, k)), ['', 'W', 'W', 'W', '']); }
  { const s = session(files['epaminondas'], 'epaminondas', ['2,3', '3,3'], s => put(s, [[[2, 3], 'White'], [[3, 3], 'White'], [[4, 3], 'Black'], [[5, 3], 'Black']], 'White')); check('epaminondas: no capture of an equal phalanx', next(s).includes('4,3'), false); }
  { const s = session(files['epaminondas'], 'epaminondas', ['2,10', '2,10', '2,11', '9,5', '9,5', '9,6'], s => put(s, [[[2, 10], 'White'], [[9, 5], 'Black']], 'White')); check('epaminondas: an unanswered crossing wins', [s.line[1].result, s.now.result], [null, 'White']); }
  { const s = new T.Session(files['emergo'], libs, 'emergo'); check('emergo: the centre is closed on the first move', [s.offer().sites.size, next(s).includes('4,4')], [40, false]); s.choose(s.geo.cells.findIndex(c => c.label === '2,2')); check('emergo: a man may not be entered where it must be captured', ['1,1', '3,3', '1,3', '3,1', '0,0', '4,4'].map(k => next(s).includes(k)), [false, false, false, false, true, true]); }
  const none = { 'in-hand': [0, 0] };
  { const s = session(files['emergo'], 'emergo', [], s => put(s, [[[0, 0, 0], 'White'], [[1, 1, 0], 'Black'], [[3, 3, 0], 'White'], [[3, 3, 1], 'Black'], [[8, 0, 0], 'White'], [[7, 1, 0], 'Black']], 'White', none)); check('emergo: the largest capture is compulsory', next(s), ['0,0']); for (const c of ['0,0', '2,2', '4,4']) s.choose(s.geo.cells.findIndex(q => q.label === c)); check('emergo: prisoners go underneath', [at(s, '4,4'), at(s, '3,3'), at(s, '1,1')], ['BBW', 'W', '']); }
  { const s = session(files['emergo'], 'emergo', ['8,8'], s => put(s, [[[0, 0, 0], 'White']], 'Black', { 'in-hand': s.g.doms['in-hand'].keys.map(k => k.a[0] === 'Black' ? 5 : 0) })); check('emergo: the shadow piece', at(s, '8,8'), 'BBBBB'); }
  // eight more: Court, Fanorona, Seega, Halma, Bashni, Dameo, Tanbo, Dots and Boxes
  const first = n => { const g = make(n); return new Set(g.moves(g.start(), g.starts).map(([, s]) => T.stateKey(s))).size; };
  check('first moves: court, fanorona, dameo, halma, bashni, tanbo, dots', ['court', 'fanorona', 'dameo', 'halma', 'bashni', 'tanbo', 'dots-and-boxes'].map(first), [42, 5, 52, 40, 7, 24, 60]);
  const src = name => files[name];
  const on2 = (name, cells, me, clicks = [], more = {}) => session(src(name), name, clicks, s => put(s, cells.map(([k, x]) => [k, typeof x === 'string' && x.includes(' ') ? s.g.value(`(piece ${x})`) : x]), me, typeof more === 'function' ? more(s) : more));
  const W = 'White', B = 'Black', wp = 'White :pawn', bp = 'Black :pawn', wm = 'White :man', bm = 'Black :man', wk = 'White :king', bk = 'Black :king', whole = s => s.view().cells.map((c, i) => [s.geo.cells[i].label, c.main.map(m => (m.p || m.k)[0].toLowerCase() + (m.k === 'king' ? 'K' : '')).join('')]).filter(x => x[1]).map(x => x.join(' ')).sort();
  const opts = s => s.view().opts.map(o => o.label);
  { const s = session(files['court'], 'court', ['1,1']); check('court: a blocked pawn can only be promoted', [next(s), opts(s)], [[], ['bishop', 'knight', 'rook']]); }
  { const s = on2('court', [[[2, 2], wp], [[2, 3], bp], [[3, 3], bp], [[6, 6], bp]], W, ['2,2']); check('court: pawns capture only diagonally', next(s), ['3,3']); }
  { const s = session(files['court'], 'court', ['1,1', 'knight', '1,6', 'knight', '2,1', 'knight', '2,6', 'knight', '3,1']); check('court: only two knights in reserve', opts(s), ['bishop', 'rook']); }
  check('court: promoting the last pawn loses', on2('court', [[[2, 2], wp], [[5, 5], bp]], W, ['2,2', 'rook']).now.result, B);
  check('court: capturing the last pawn wins', on2('court', [[[2, 2], wp], [[3, 3], bp], [[7, 7], 'Black :rook']], W, ['2,2', '3,3']).now.result, W);
  const res = n => s => ({ reserve: s.g.doms.reserve.keys.map(() => n) }), stuck = [[[7, 7], wp], [[0, 0], bp], [[4, 4], 'White :rook']];
  check('court: no move and no promotion loses', [2, 0].map(n => on2('court', stuck, W, ['4,4', '4,5'], res(n)).now.result), [null, W]);
  check('court: fifty turns, but a loss counts first', [on2('court', stuck, W, ['4,4', '4,5'], s => ({ ...res(2)(s), 'quiet-turns': [49] })).now.result, on2('court', stuck, W, ['4,4', '4,5'], s => ({ ...res(0)(s), 'quiet-turns': [49] })).now.result], [':draw', W]);
  check('court: threefold repetition', on2('court', [...stuck, [[5, 1], 'Black :rook']], W, sq('e5e6 f2f3 e6e5 f3f2 e5e6 f2f3 e6e5 f3f2')).now.result, ':draw');

  { const s = session(files['fanorona'], 'fanorona', ['3,2', '4,2']); check('fanorona: choose between approach and withdrawal', next(s), ['2,2', '5,2']); s.choose(s.geo.cells.findIndex(c => c.label === '2,2')); check('fanorona: withdrawal takes one line only', [at(s, '2,2'), at(s, '5,2')], ['', 'B']); }
  { const s = on2('fanorona', [[[0, 0], W], [[2, 0], B], [[3, 0], B], [[5, 0], B], [[1, 2], B], [[8, 4], B]], W, ['0,0', '1,0']); check('fanorona: a whole line, but not across a gap; then stop or go on', [at(s, '2,0'), at(s, '3,0'), at(s, '5,0'), next(s), opts(s)], ['', '', 'B', ['1,1'], ['Finish move']]); }
  { const s = heading => on2('fanorona', [[[2, 2], W], [[4, 2], B], [[2, 4], B]], W, [], { mover: [T.tup([2, 2])], heading: [heading] }), ways = (s, visited) => T.text(s.g.value('(capture-points (mover))', new T.State({ ...s.now.S.v, visited: [s.g.value(visited)] }, null), W)); check('fanorona: not twice the same way, nor back to an old point', [ways(s(null), '(set)'), ways(s(T.tup([1, 0])), '(set)'), ways(s(null), '(set (tuple 2 3))')], ['{(2 3) (3 2)}', '{(2 3)}', '{(3 2)}']); }
  check('fanorona: diagonals only at strong points', [[1, 0], [1, 1]].map(k => next(on2('fanorona', [[k, W], [[8, 0], B]], W, [k.join()])).length), [3, 8]);
  { const s = on2('fanorona', [[[0, 0], W], [[5, 0], W], [[2, 0], B], [[8, 4], B]], W); check('fanorona: capture is compulsory', next(s), ['0,0']); }

  { const s = new T.Session(files['seega'], libs, 'seega'); for (let i = 0; i < 12; i++) s.random(); const last = s.now.by; check('seega: whoever places last also moves first, into the centre', [last, s.now.me, s.view().same, s.now.S.v['in-hand']], [W, W, true, [0, 0]]); s.random(); check('seega: then the other player moves', [s.now.me, s.now.label.split(' ')[1] === '2,2' || s.now.label === 'pass'], [B, true]); }
  const spent = { 'in-hand': [0, 0] };
  check('seega: moving in between two enemies is safe', whole(on2('seega', [[[0, 0], B], [[0, 1], W], [[2, 1], W], [[1, 0], B], [[3, 3], W]], B, ['1,0', '1,1'], spent)), ['0,0 b', '0,1 w', '1,1 b', '2,1 w', '3,3 w']);
  check('seega: a trapped stone is taken, but not on the centre', [whole(on2('seega', [[[0, 0], B], [[1, 1], W], [[1, 2], B], [[3, 3], W], [[4, 4], W]], B, ['0,0', '1,0'], spent)), whole(on2('seega', [[[0, 1], B], [[2, 2], W], [[3, 2], B], [[1, 1], 'empty'], [[4, 4], W]], B, ['0,1', '1,1'], spent)).includes('2,2 w')], [['1,0 b', '1,2 b', '3,3 w', '4,4 w'], true]);
  check('seega: two enemies side by side are not trapped', whole(on2('seega', [[[0, 0], B], [[1, 1], W], [[2, 1], W], [[3, 1], B]], B, ['0,0', '0,1'], spent)), ['0,1 b', '1,1 w', '2,1 w', '3,1 b']);
  { const s = on2('seega', [[[0, 0], B], [[1, 2], B], [[1, 1], W], [[3, 0], W], [[4, 0], B], [[3, 3], W], [[4, 4], W]], B, ['0,0', '1,0'], spent); check('seega: a capture may go on, or stop', [next(s), opts(s)], [['2,0'], ['Finish move']]); s.choose(s.geo.cells.findIndex(c => c.label === '2,0')); check('seega: second capture', whole(s), ['1,2 b', '2,0 b', '3,3 w', '4,0 b', '4,4 w']); }
  check('seega: a blocked player passes', opts(on2('seega', [[[0, 0], B], [[0, 1], W], [[1, 0], W]], B, [], spent)), ['pass']);
  check('seega: one stone left loses', on2('seega', [[[0, 0], B], [[1, 1], W], [[1, 2], B], [[3, 3], W]], B, ['0,0', '1,0'], spent).now.result, B);

  { const s = new T.Session(files['halma'], libs, 'halma'); check('halma: 19 pieces a side', ['Black', 'White'].map(p => s.S0.v.at.filter(v => v === p).length), [19, 19]); }
  check('halma: steps and chains of jumps, not over itself', next(on2('halma', [[[5, 7], B], [[6, 7], W], [[8, 7], B]], B, ['5,7'])), ['4,6', '4,7', '4,8', '5,6', '5,8', '6,6', '6,8', '7,7', '9,7']);
  check('halma: a piece stays inside the goal', next(on2('halma', [[[11, 15], B], [[0, 9], W]], B, ['11,15'])), ['11,14', '12,14', '12,15']);
  { const s = new T.Session(files['halma'], libs, 'halma'), goal = s.S0.v.at.map((v, i) => v === W ? s.g.doms.at.keys[i].a[0].a : null).filter(Boolean), last = goal.find(k => k.join() === '11,15'); check('halma: filling the goal wins', on2('halma', [...goal.filter(k => k !== last).map(k => [k, B]), [[10, 15], B], [[0, 0], W]], B, ['10,15', '11,15']).now.result, B); }

  { const s = on2('bashni', [[[0, 0, 0], wm], [[1, 1, 0], wm], [[1, 1, 1], bm], [[7, 7, 0], bm], [[6, 0, 0], wm]], W); check('bashni: capture is compulsory', next(s), ['0,0']); ['0,0', '2,2'].forEach(c => s.choose(s.geo.cells.findIndex(q => q.label === c))); check('bashni: only the top man is taken, and goes underneath', whole(s), ['1,1 w', '2,2 bw', '6,0 w', '7,7 b']); }
  { const s = on2('bashni', [[[1, 5, 0], wm], [[2, 6, 0], bm], [[5, 5, 0], bm], [[7, 7, 0], bm]], W, ['1,5', '3,7']); check('bashni: crowned during a capture, it goes on as a king', next(s), ['6,4', '7,3']); s.choose(s.geo.cells.findIndex(c => c.label === '7,3')); check('bashni: the new king', whole(s), ['7,3 bbwK', '7,7 b']); }
  check('bashni: a king must land where it can go on', next(on2('bashni', [[[0, 0, 0], wk], [[2, 2, 0], bm], [[2, 6, 0], bm], [[7, 1, 0], bm]], W, ['0,0'])), ['4,4']);
  { const s = on2('bashni', [[[2, 2, 0], wm], [[3, 3, 0], bm], [[3, 3, 1], bm], [[5, 3, 0], bm], [[5, 5, 0], bm], [[3, 5, 0], bm], [[0, 6, 0], bm]], W, ['2,2', '4,4']); check('bashni: not straight back', next(s), ['2,6', '6,2', '6,6']); }
  { const s = on2('bashni', [[[2, 2, 0], wm], [[3, 3, 0], bm], [[3, 3, 1], bm], [[5, 5, 0], bm], [[5, 5, 0], bm]], W, ['2,2', '4,4', '6,6']); check('bashni: the turn ends when nothing is left to jump', whole(s), ['3,3 b', '6,6 bbw']); }

  { const s = on2('dameo', [[[2, 1], wm], [[2, 2], wm], [[2, 3], wm], [[7, 7], bm]], W, ['2,1']); check('dameo: a line of men moves as one', next(s), ['1,2', '2,4', '3,2']); s.choose(s.geo.cells.findIndex(c => c.label === '2,4')); check('dameo: after the line has moved', whole(s), ['2,2 w', '2,3 w', '2,4 w', '7,7 b']); }
  check('dameo: the largest capture is compulsory', next(on2('dameo', [[[0, 0], wm], [[0, 1], bm], [[4, 0], wm], [[5, 0], bm], [[6, 1], bm]], W)), ['4,0']);
  check('dameo: men capture straight only, also backwards', next(on2('dameo', [[[3, 3], wm], [[3, 2], bm], [[2, 3], bm], [[4, 4], bm]], W, ['3,3'])), ['1,3', '3,1']);
  { const s = on2('dameo', [[[1, 1], wk], [[1, 3], bm], [[4, 4], bm], [[7, 7], bm]], W, ['1,1']); check('dameo: a king must land where it can take the second man', next(s), ['1,4']); s.choose(s.geo.cells.findIndex(c => c.label === '1,4')); check('dameo: jumped men stay until the end', [at(s, '1,3'), next(s)], ['B', ['5,4', '6,4', '7,4']]); }
  check('dameo: no man is jumped twice, and it stays in the way', next(on2('dameo', [[[3, 3], wk], [[3, 5], bm], [[0, 0], bm]], W, ['3,3', '3,6'])), []);
  { const s = on2('dameo', [[[2, 5], wm], [[2, 6], bm], [[3, 7], bm], [[7, 0], bm]], W, ['2,5', '2,7', '4,7']); check('dameo: crowned at the end of the move', whole(s), ['4,7 wK', '7,0 b']); }
  { const s = on2('dameo', [[[4, 5], wm], [[4, 6], bm], [[5, 7], bm], [[6, 6], bm], [[0, 0], bm]], W, ['4,5', '4,7', '6,7', '6,5']); check('dameo: no crown for passing the far row', whole(s), ['0,0 b', '6,5 w']); }

  { const s = new T.Session(files['tanbo'], libs, 'tanbo'), v = s.contents(s.S0), p = k => v[s.geo.cells.findIndex(c => c.label === k)].main[0].p; check('tanbo: starting stones', [['0,18', '12,18', '6,12', '18,12', '0,6', '12,6', '6,0', '18,0'].map(p).join('') === B.repeat(8), ['6,18', '18,18', '0,12', '12,12', '6,6', '18,6', '0,0', '12,0'].map(p).join('') === W.repeat(8), s.now.me], [true, true, B]); }
  check('tanbo: exactly one neighbour of its own colour', [['0,1', '1,0'], next(on2('tanbo', [[[0, 0], B], [[1, 1], B], [[18, 18], W]], B)).filter(k => ['0,1', '1,0', '2,2', '1,2', '2,1'].includes(k))], [['0,1', '1,0'], ['1,2', '2,1']]);
  check('tanbo: a root that is shut in dies', whole(on2('tanbo', [[[0, 0], W], [[0, 1], B], [[2, 0], B], [[18, 18], W]], B, ['1,0'])), ['0,1 b', '1,0 b', '18,18 w', '2,0 b']);
  check('tanbo: no stones left loses', on2('tanbo', [[[0, 0], W], [[0, 1], B], [[2, 0], B]], B, ['1,0']).now.result, B);
  { const s = on2('tanbo', [[[0, 0], B], [[0, 1], W], [[2, 0], W], [[1, 1], W], [[9, 9], B]], B, ['1,0']); check('tanbo: a root that shuts itself in dies alone', whole(s), ['0,1 w', '1,1 w', '2,0 w', '9,9 b']); }

  const edges = (s, skip) => { const keys = s.g.doms.at.keys.map(k => k.a[0].a); return keys.filter(([x, y]) => (x + y) % 2 && !skip.includes(x + ',' + y)).map(k => [k, B]); };
  const boxesLeft = (skip, clicks) => on2('dots-and-boxes', edges(new T.Session(files['dots-and-boxes'], libs, 'dots-and-boxes'), skip), W, clicks);
  { const s = boxesLeft(['1,0', '2,1', '4,5'], ['2,1']); check('dots: a completed box gives another turn', [at(s, '1,1'), at(s, '3,1'), s.now.me, s.now.result, next(s)], ['', 'W', W, null, ['1,0', '4,5']]); s.choose(s.geo.cells.findIndex(c => c.label === '1,0')); s.choose(s.geo.cells.findIndex(c => c.label === '4,5')); check('dots: the last line ends the game', [s.now.result, at(s, '3,5'), at(s, '5,5'), s.ply], [W, 'W', 'W', 3]); s.go(1); check('dots: undo returns to the same player', s.now.me, W); }
  { const s = boxesLeft(['2,1', '1,0', '4,1', '6,1'], ['4,1']); check('dots: otherwise the turn passes', [s.now.me, s.ply, at(s, '3,1')], [B, 1, '']); }
  { const s = boxesLeft(['2,1', '4,5'], ['2,1']); check('dots: one line can complete two boxes', [at(s, '1,1'), at(s, '3,1')], ['W', 'W']); }

  // thirteen modern games
  { const count = n => { const g = make(n); return new Set(g.moves(g.start(), g.starts).map(([, s]) => T.stateKey(s))).size; };
    const want = { quax: 121, connect6: 1, nex: 14520, yavalath: 61, iqishiqi: 42, oust: 127, product: 122, symple: 169, 'murus-gallicus': 20, ayu: 98, linage: 122, asli: 81, 'advanced-slither': 169 };
    check('first moves of the modern games', Object.fromEntries(Object.keys(want).map(n => [n, count(n)])), want); }
  const S3 = ':stone', set = (...a) => new T.VSet(new Set(a.map(k => T.tup(k))));
  { const s = on2('quax', [[[3, 3, 0], B], [[4, 4, 0], B], [[7, 7, 0], B], [[8, 8, 0], W]], B); check('quax: links only between two own diagonal neighbours', next(s).filter(k => k.endsWith(',1')), ['3,3,1']); }
  { const col = Array.from({ length: 11 }, (_, y) => [[y < 6 ? 4 : 5, y, 0], B]); check('quax: a link completes the connection', [on2('quax', [...col, [[4, 6, 0], W]], B, ['4,5,1']).now.result, on2('quax', [...col, [[4, 6, 0], W]], B, ['0,0,0']).now.result], [B, null]); }
  { const s = session(files['connect6'], 'connect6', ['9,9', '0,0']); check('connect6: one stone, then two each', [s.now.me, s.view().same], [W, true]); s.choose(s.geo.cells.findIndex(c => c.label === '1,0')); check('connect6: then the other player', s.now.me, B); }
  { const row = n => Array.from({ length: n }, (_, x) => [[x, 0], B]); check('connect6: six wins, five does not', [on2('connect6', row(5), B, ['5,0']).now.result, on2('connect6', row(4), B, ['4,0']).now.result], [B, null]); }
  { const s = on2('nex', [[[0, 0], S3], [[1, 0], S3], [[5, 5], B], [[9, 9], W]], B, ['0,0', '1,0', '5,5']); check('nex: two neutral stones become yours and one of yours neutral', whole(s), ['0,0 b', '1,0 b', '5,5 s', '9,9 w']); }
  { const s = session(files['nex'], 'nex', ['2,3', '5,7', 'swap']); check('nex: swap mirrors the position', whole(s), ['3,2 w', '7,5 s']); }
  check('yavalath: three loses, four wins, also together', [[[0, 0], [1, 0]], [[0, 0], [1, 0], [3, 0]], [[0, 0], [1, 0], [3, 0], [2, 1], [2, 2]]].map(c => on2('yavalath', c.map(k => [k, B]), B, ['2,0']).now.result), [W, B, B]);
  { const s = on2('iqishiqi', [[[0, 0], ':ball'], [[2, 0], S3], [[3, 0], S3]], B, ['4,0']); check('iqishiqi: a group of three pushes the ball three cells', next(s), ['-3,0']); s.choose(s.geo.cells.findIndex(c => c.label === '-3,0')); check('iqishiqi: the ball has moved', [s.now.me, s.now.result], [W, null]); }
  { const ball = (k, d, me) => on2('iqishiqi', [[k, ':ball']], me, [d]).view().opts.length; const g = make('iqishiqi'), owner = [0, 1, 2, 3, 4, 5].map(i => [B, W].filter(p => T.text(g.value(`(in? (side ${i}) (goals ${p}))`)) === 'true')[0]); check('iqishiqi: every second side', owner, [B, W, B, W, B, W]);
    check('iqishiqi: the ball on a side wins for its owner, in a corner for the pusher', [[[6, 0], '5,0', '7,0'], [[-6, 0], '-5,0', '-7,0'], [[6, -3], '5,-3', '7,-3'], [[-6, 3], '-5,3', '-7,3']].map(([b, c, t]) => [B, W].map(me => on2('iqishiqi', [[b, ':ball']], me, [c, t]).now.result)), [[B, W], [B, W], [B, B], [W, W]]); }
  { const s = on2('oust', [[[0, 0], B], [[1, 0], B], [[3, 0], W], [[3, -1], W], [[-3, 0], W], [[5, 0], B]], B); check('oust: extending a group must capture smaller groups', ['2,0', '0,1'].map(k => next(s).includes(k)), [true, false]); s.choose(s.geo.cells.findIndex(c => c.label === '2,0')); check('oust: after a capture, play again', [at(s, '3,0'), at(s, '3,-1'), at(s, '-3,0'), s.now.me, s.now.result], ['', '', 'W', B, null]); }
  check('oust: no capture of an equal group', next(on2('oust', [[[0, 0], B], [[2, 0], W], [[3, 0], W]], B)).includes('1,0'), false);
  check('oust: capturing everything wins', on2('oust', [[[0, 0], B], [[2, 0], W]], B, ['1,0']).now.result, B);
  { const s = session(files['product'], 'product', ['0,0']); check('product: a stone of either colour', s.view().opts.map(o => o.label), [B, W]); }
  { const g = make('product'), S = g.start(), keys = g.doms.at.keys.map(k => k.a[0].a), v = { ...S.v, at: keys.map(([x, y]) => (y === 0 ? W : y === 1 || y > 2 ? B : W)) }, U = new T.State(v, null, B); check('product: the score multiplies the two largest groups', ['Black', 'White'].map(p => g.value(`(score ${p})`, U, B)), [8 * 11, 35 * 7]); }
  { const s = on2('symple', [[[0, 0], W], [[5, 5], W], [[6, 6], W]], W, ['5,6'], { 'grown-before': [true] }); check('symple: one stone can grow two groups, and the rest must follow', [s.now.me, next(s)], [W, ['0,1', '1,0']]); s.choose(s.geo.cells.findIndex(c => c.label === '0,1')); check('symple: when all have grown, the turn ends', s.now.me, B); }
  { const s = on2('symple', [[[0, 0], W], [[3, 0], W]], W, ['1,0'], { 'grown-before': [true] }); check('symple: two new stones may touch, but not a group that has grown', next(s), ['2,0', '3,1', '4,0']); }
  { const s = on2('symple', [[[0, 0], W], [[2, 0], W], [[1, 1], W]], W, ['0,1'], { 'grown-before': [true] }); check('symple: a group that has grown gets no second stone', [next(s), next(s).includes('1,0')], [['3,0'], false]); }
  { const s = on2('symple', [[[0, 0], B]], B, ['0,1']); check('symple: Black may add a stone if nobody has grown before', [s.now.me, opts(s), next(s).includes('5,5'), next(s).includes('1,0')], [B, ['done'], true, false]); s.choose(s.geo.cells.findIndex(c => c.label === '5,5')); check('symple: then White moves', [s.now.me, s.now.S.v['extra-stone']], [W, [false]]); }
  check('symple: White does not', on2('symple', [[[0, 0], W]], W, ['0,1']).now.me, B);
  const tower = (k, p) => [0, 1].map(l => [[...k, l], p]), wall = (k, p) => [[[...k, 0], p]];
  { const s = on2('murus-gallicus', [...tower([3, 2], W), ...wall([3, 3], W), ...wall([4, 3], B), ...tower([7, 6], B)], W, ['3,2']); check('murus gallicus: a tower moves in any direction with room, or destroys a wall', next(s), ['2,1', '2,2', '2,3', '3,1', '3,3', '4,1', '4,2', '4,3']); s.choose(s.geo.cells.findIndex(c => c.label === '3,3')); check('murus gallicus: its stones go to the next two squares', whole(s), ['3,3 ww', '3,4 w', '4,3 b', '7,6 bb']); }
  check('murus gallicus: destroying a wall costs a stone', whole(on2('murus-gallicus', [...tower([3, 2], W), ...wall([4, 3], B), ...tower([7, 6], B)], W, ['3,2', '4,3'])), ['3,2 w', '7,6 bb']);
  check('murus gallicus: reaching the far row wins', on2('murus-gallicus', [...tower([3, 4], W), ...tower([7, 6], B)], W, ['3,4', '3,5']).now.result, W);
  check('murus gallicus: an enemy that cannot move loses', on2('murus-gallicus', [...tower([3, 2], W), ...wall([7, 6], B)], W, ['3,2', '3,3']).now.result, W);
  { const s = on2('ayu', [[[0, 0], B], [[4, 0], B], [[10, 10], W], [[10, 8], W]], B, ['0,0']); check('ayu: only towards the nearest friend', next(s), ['1,0']); }
  { const s = on2('ayu', [[[0, 0], B], [[1, 0], B], [[2, 0], B], [[2, 3], B], [[10, 10], W], [[10, 8], W]], B, ['1,0']); check('ayu: a group may not be split', next(s), ['0,0', '2,3']); s.choose(s.geo.cells.findIndex(c => c.label === '0,0')); check('ayu: a stone goes to the point nearest to the friend', next(s), ['2,1']); }
  check('ayu: a player with a single group has won when it is their turn', on2('ayu', [[[0, 0], B], [[1, 0], B], [[10, 10], W], [[10, 8], W], [[10, 5], W]], W, ['10,10', '10,9']).now.result, B);
  check('ayu: whoever cannot move wins', on2('ayu', [[[0, 0], B], [[2, 0], B], [[4, 0], B], [[10, 10], W], [[10, 9], W]], B, ['0,0', '1,0']).now.result, W);
  { const s = new T.Session(files['linage'], libs, 'linage'), keys = s.g.doms.at.keys.map(k => k.a[0].a), fill = open => keys.filter(k => !open.includes(k.join())).map(k => [k, S3]), row = [0, 1, 2, 3, 4, 5, 6].map(x => `${x},0`), L = [...row, '0,1', '0,2'];
    const v = open => { const t = on2('linage', fill(open), B); return [T.text(t.g.value('playable', t.now.S, B)), t.g.value('(points-of Black)', t.now.S, B), t.g.value('(points-of White)', t.now.S, B)]; };
    check('linage: a row belongs to Horizontal', v(row), ['{}', 0, 7]); check('linage: a free region counts for nobody, and every part keeps a line', v(L), ['{}', 0, 0].map((x, i) => i ? x : '{(0 2) (1 0) (2 0) (3 0) (6 0)}'));
    check('linage: two passes end the game', session(files['linage'], 'linage', ['pass', 'pass']).now.result, W); }
  { const g = [[[1, 0], W], [[0, 1], W], [[1, 1], W], [[2, 0], B], [[2, 1], B], [[0, 2], B], [[1, 2], B], [[7, 7], W], [[5, 7], W], [[7, 5], B]], both = { split: [true, true] };
    let s = on2('asli', g, B, ['0,0'], both); check('asli: a group without a path to a friend is captured, and the enemy point was an incursion', [whole(s), s.view().state.flatMap(x => x.values.map(y => [x.name, ...y.of].join(' ') + ',' + y.v))], [['0,0 b', '0,2 b', '1,2 b', '2,0 b', '2,1 b', '5,7 w', '7,5 b', '7,7 w'], ['prison Black,0', 'prison White,3', 'split Black,true', 'split White,true', 'minimal-incursion,true', 'held,false']]);
    check('asli: no minimal incursion right after another', next(on2('asli', g, B, [], { ...both, 'minimal-incursion': [true] })).includes('0,0'), false);
    s = on2('asli', g, B, ['0,0'], { split: [true, true], prison: s.g.doms.prison.keys.map(k => k.a[0] === B ? 2 : 0) }); check('asli: prisoners of both colours leave in pairs', s.view().state[0].values.map(y => 'prison ' + y.of + ',' + y.v), ['prison Black,0', 'prison White,1']);
    check('asli: hold takes an enemy stone out of the prison', [opts(s), on2('asli', g, B, ['hold'], { prison: s.g.doms.prison.keys.map(k => k.a[0] === W ? 1 : 0) }).view().state[0].values.map(y => y.v)], [[], ['0', '0']]);
    check('asli: joining all your groups is refused', next(on2('asli', [[[0, 0], B], [[2, 0], B], [[8, 8], W], [[8, 6], W]], B, [], both)).includes('1,0'), false);
    check('asli: the only group so far cannot die', whole(on2('asli', [[[0, 0], W], [[0, 1], B]], B, ['1,0'])), ['0,0 w', '0,1 b', '1,0 b']); }
  { const s = on2('advanced-slither', [[[3, 3], B], [[8, 8], B], [[8, 9], W]], B); check('advanced slither: no bare diagonal', ['4,4', '4,3', '2,2'].map(k => next(s).includes(k)), [false, true, false]); check('advanced slither: only stones in a mixed cluster move', ['3,3', '8,8'].map(k => next(s).includes(k)), [false, true]); s.choose(s.geo.cells.findIndex(c => c.label === '8,8')); s.choose(s.geo.cells.findIndex(c => c.label === '7,8')); check('advanced slither: after moving, place a stone', [s.ply, next(s).includes('8,8'), next(s).includes('6,7')], [0, true, false]); }
  { const s = on2('advanced-slither', [[[3, 3], B], [[3, 4], B], [[4, 4], B], [[2, 4], W]], B, ['3,4', '3,5']); check('advanced slither: a contact laid bare by the move must be mended', next(s), ['3,4']); }
  check('advanced slither: swap', whole(session(files['advanced-slither'], 'advanced-slither', ['2,5', 'swap'])), ['5,2 w']);

  // turn-state
  { const game = (body, uses = '') => `(game t (board square (rect 3 3)) ${uses} (state (at (s sites)) empty) ${body})`, open = src => { const { modules, games } = T.load([...libs, [src, 'script']]); return new T.Game(games.get('t').body, modules); };
    const g = open(game('(turn-state (count (p players)) 5) (turn-state (note) none) (move (do (place me empties) (put (count me) (+ (count me) 1)) (put (note) 1) (if (< (count me) 7) (again) (do)))) (end (when (= (note) none) opp))')), look = s => [...s.v.count, s.v.note[0]].map(T.text).join(' ');
    const s1 = g.moves(g.start(), 'Black')[0][1], U = g.commit(s1), s2 = g.moves(U, 'Black')[0][1], V = g.commit(s2);
    check('turn-state lasts through again', [look(s1), U.turn, g.result(s1, 'Black')], ['6 5 1', 'Black', null]);
    check('turn-state starts afresh when the turn passes', [look(s2), look(V), V.turn, g.result(s2, 'Black')], ['5 5 none', '5 5 none', 'White', 'White']);
    const c = open(game('(turn-state (n) 1) (change n 4) (move (pick (k (set (n))) (put (n) 9))) (end none)')), [t, s] = c.moves(c.start(), 'Black')[0]; check('change works on turn-state', [t.map(p => p.v), s.v.n], [[4], [4]]);
    const m = open('(module notes (turn-state (n) 0) (def bump (put (n) (+ (n) 1)))) ' + game('(move (do k/bump (place me empties))) (end none)', '(use notes :as k)')); check('turn-state in a prefixed module', m.moves(m.start(), 'Black')[0][1].v['k/n'], [0]); }

  // eleven recent games
  { const count = n => { const g = make(n); return new Set(g.moves(g.start(), g.starts).map(([, s]) => T.stateKey(s))).size; };
    const want = { akimbo: 121, scaffold: 361, 'root-bound': 127, meridians: 114, sunspot: 127, bitesize: 37, lielow: 46, mimic: 50, sentinel: 15, spora: 324, 'cul-de-sac': 16 };
    check('first moves of the recent games', Object.fromEntries(Object.keys(want).map(n => [n, count(n)])), want); }
  { // the last of nine buildings slides down to the others: the village must be one group, with tower and nave together and off the edge
    const village = (tower, nave, to) => { const s = on2('church-in-town', [[tower, 'White :tower'], [nave, 'White :nave'], ...[[2, 3], [3, 3], [4, 3], [4, 2], [1, 2], [1, 3], [5, 5]].map(k => [k, 'White :house']), [[0, 6], 'Black :house'], [[6, 6], ':brown :bishop']], W, ['5,5', to],
      s => ({ reserve: s.g.doms.reserve.keys.map(() => 0), ridge: s.g.doms.ridge.keys.map(k => [k.a[0], k.a[1]].join() === '5,5' ? s.g.value(':up') : null) })); return s.now.result; };
    check('church-in-town: the village', [village([2, 2], [3, 2], '5,3'), village([2, 2], [3, 2], '5,4'), village([2, 2], [0, 2], '5,3'), village([2, 1], [2, 0], '5,3')], [W, null, null, null]); }
  { const s = session(files.sentinel, 'sentinel', [], null), i = s.geo.cells.findIndex(c => c.label === '4,4'); check('sentinel: the grey town marks the centre', [s.view().cells[i].main.map(m => m.k), s.offer().sites.has(i)], [['town'], false]); }
  // like on2, but late in the game, and with stack heights given as [site, piece, height]
  const late = (name, cells, me, clicks = [], more = {}) => session(files[name], name, clicks, s => {
    const h = s.g.doms.height, all = { ...(h ? { height: h.keys.map(k => { const c = cells.find(([q]) => q.join() === k.a[0].a.join()); return c ? c[2] || 1 : 0; }) } : {}), ...(typeof more === 'function' ? more(s) : more) };
    put(s, cells.map(([k, x]) => [k, x.includes(' ') ? s.g.value(`(piece ${x})`) : x]), me, all); const S = s.line[0].S, T0 = new T.State(S.v, null, s.g.next(S, S.turn)); S.hist = Array.from({ length: 12 }, (_, i) => i % 2 ? S : T0); });
  const has = (s, ...ks) => ks.map(k => next(s).includes(k)), tall = (s, k) => s.view().cells[s.geo.cells.findIndex(c => c.label === k)].height, st = (s, n) => s.now.S.v[n], cs = (p, ...ks) => ks.map(k => [k.split(',').map(Number), p]);

  check('akimbo: only one naked diagonal', has(late('akimbo', cs(B, '2,2', '3,3', '7,7'), B), '8,8', '2,3', '0,0'), [false, true, true]);
  { const cross = more => late('akimbo', [...cs(B, '2,2', ...more), ...cs(W, '3,2', '2,3')], B); const s = cross([]); s.choose(s.geo.cells.findIndex(c => c.label === '3,3')); check('akimbo: a crosscut costs the older stone, and is illegal with another naked diagonal', [whole(s), has(cross(['7,7', '8,8']), '3,3')], [['2,3 w', '3,2 w', '3,3 b'], [false]]); }
  { const col = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10].map(y => [[4, y], B]); check('akimbo: orthogonal connection', ['4,5', '0,0'].map(k => late('akimbo', col, B, [k]).now.result), [B, null]); }

  { const s = late('scaffold', cs(B, '2,2'), B, ['4,2']); check('scaffold: a point between two groups must be filled', [s.now.me, next(s)], [B, ['3,2']]); s.choose(s.geo.cells.findIndex(c => c.label === '3,2')); check('scaffold: then the turn ends', [s.now.me, st(s, 'links')[0].s.size], [W, 0]); }
  { const s = late('scaffold', cs(B, '2,2', '5,5'), B, ['3,3']); const a = next(s); s.choose(s.geo.cells.findIndex(c => c.label === '3,2')); check('scaffold: one corner of two is enough', [a, s.now.me], [['2,3', '3,2'], W]); }
  { const s = late('scaffold', cs(B, '2,2', '6,2'), B, ['4,2', '3,2']); check('scaffold: links may cascade', [s.now.me, next(s)], [B, ['5,2']]); }

  { const s = session(files['root-bound'], 'root-bound', ['0,0', '3,0']); check('root bound: the two white stones may not touch', has(s, '3,-1', '3,1', '5,0'), [false, false, true]); s.choose(s.geo.cells.findIndex(c => c.label === '-3,0')); s.choose(s.geo.cells.findIndex(c => c.label === '1,0')); check('root bound: black must keep one stone apart', [s.now.me, ...has(s, '2,0', '0,1', '5,0')], [B, false, false, true]); }
  { const corner = cs(B, '5,-6', '5,-5', '6,-5'), rest = [...corner, ...cs(W, '0,-3', '-3,0'), ...cs(B, '0,2', '1,2')];
    check('root bound: no stones in a claimed region, no small triangles', [B, W].map(p => has(late('root-bound', rest, p), '6,-6', '0,3', '4,0')), [[false, false, true], [false, true, true]]);
    const s = late('root-bound', rest.filter(([k]) => k.join() !== '1,2'), B, ['1,2']); check('root bound: two new stones may not grow straight on', has(s, '2,2', '-1,2', '2,1'), [false, true, true]);
    const f = late('root-bound', rest, B, ['pass', 'pass']); check('root bound: runners without a root wither, and the smallest go first', [whole(f), f.now.result], [['0,2 b', '1,2 b', '5,-5 b', '5,-6 b', '6,-5 b'], B]);
    const even = [...corner, ...cs(W, '-5,6', '-5,5', '-6,5')]; check('root bound: whoever passed first wins a tie', [B, W].map(p => late('root-bound', even, p, ['pass', 'pass']).now.result), [B, W]); }
  { const s = late('root-bound', [...cs(W, '6,0', '-3,0', '-3,2'), ...cs(B, '6,-1', '5,0', '0,-3')], B, ['0,0', '5,1']); check('root bound: a runner that is cut off dies', [at(s, '6,0'), at(s, '-3,0'), s.now.me], ['', 'W', W]); }
  { const s = late('root-bound', [...cs(W, '6,0', '-3,0', '-3,2'), ...cs(B, '6,-1', '5,0', '0,-3')], B, ['5,1']); check('root bound: but only at the end of the turn', [at(s, '6,0'), opts(s)], ['W', ['done']]); }

  check('meridians: the second stone sees the first across a gap', has(session(files['meridians'], 'meridians', ['5,5', '8,8']), '5,6', '5,8', '6,8', '7,3'), [false, true, false, true]);
  { const cells = [...cs(W, '0,6', '4,6'), ...cs(B, '2,6', '2,9')], play = k => late('meridians', cells, W, [k]); check('meridians: your groups without a path die after your turn', [whole(play('6,6')), play('6,6').now.result, whole(play('3,6')), play('3,6').now.result], [['2,6 b', '2,9 b', '4,6 w', '6,6 w'], null, ['2,6 b', '2,9 b'], B]); check('meridians: stones must be in line with a friend', has(play('6,6'), '2,7', '1,6', '4,8', '3,10'), [true, true, false, false]); }

  { const ring = [...cs(W, '0,0', '1,0', '-1,1', '0,-1', '1,-1'), ...cs(B, '0,1', '-1,0')], s = late('sunspot', ring, B, ['5,-5']); check('sunspot: only a stone that cannot see the edge may be flipped', [s.now.me, next(s), opts(s)], [B, ['0,0'], ['done']]);
    s.choose(s.geo.cells.findIndex(c => c.label === '0,0')); check('sunspot: then one set of edge stones goes back', next(s), ['-1,0', '0,1']); s.choose(s.geo.cells.findIndex(c => c.label === '0,1')); check('sunspot: after the flip', [at(s, '0,0'), at(s, '0,1'), at(s, '-1,0'), s.now.me, s.now.result], [B[0], W[0], B[0], W, null]); }
  { const five = p => cs(p, '1,0', '0,1', '-1,1', '-1,0', '0,-1'); check('sunspot: a loop around an empty cell or an enemy stone wins', [late('sunspot', five(B), B, ['1,-1']).now.result, late('sunspot', [...five(B), ...cs(W, '0,0')], B, ['1,-1']).now.result, late('sunspot', [...cs(W, '0,0', '1,-1'), ...five(B)], B, ['5,-5', '0,0', '1,0']).now.result], [B, B, W]); }
  check('sunspot: swap recolours the stone', whole(session(files['sunspot'], 'sunspot', ['2,1', 'swap'])), ['2,1 w']);

  { const s = late('bitesize', [...cs(B, '0,0', '-2,0', '-2,1'), ...cs(W, '2,0', '-1,0')], W, ['1,0']); check('bitesize: a creature eats those one smaller', [whole(s), st(s, 'eaten')], [['-1,0 w', '-2,0 b', '-2,1 b', '1,0 w', '2,0 w'], [0, 1]]); }
  check('bitesize: no creature of five', has(late('bitesize', cs(W, '-3,0', '-2,0', '-1,0', '0,0'), W), '1,0', '2,0'), [false, true]);
  { const big = cs(B, '-1,0', '0,0', '1,0', '2,0'), swarm = more => late('bitesize', [...big, ...cs(W, ...more)], W, ['0,1']), s = swarm(['-2,0', '3,0']); check('bitesize: a swarm of three eats a creature of four', [whole(s), st(s, 'eaten'), st(swarm(['-2,0']), 'eaten')], [['-2,0 w', '0,1 w', '3,0 w'], [0, 4], [0, 0]]); }
  check('bitesize: the target ends the game', late('bitesize', cs(B, '0,0').concat(cs(W, '2,0')), W, ['1,0'], { eaten: [5, 11] }).now.result, W);

  { const s = session(files['lielow'], 'lielow', ['2,1', '2,2']), main = (s, k) => s.view().cells[s.geo.cells.findIndex(c => c.label === k)].main; check('lielow: the tallest stack becomes king', [main(s, '2,2'), tall(s, '2,2')], [[{ p: B, k: 'king' }], 2]);
    const stacks = [[[2, 2], 'Black :king', 2], [[0, 0], B, 1], [[2, 4], W, 3], [[7, 7], 'White :king', 5]], t = late('lielow', stacks, B, ['2,2', '2,4']); check('lielow: a jump over anything, and a capture leaves one', [main(t, '2,4'), tall(t, '2,4'), t.now.result], [[{ p: B, k: 'king' }], 1, null]);
    const tie = late('lielow', stacks, B, ['0,0', '1,1']); check('lielow: on a tie the crown stays', [main(tie, '1,1'), main(tie, '2,2')], [[{ p: B }], [{ p: B, k: 'king' }]]);
    check('lielow: without a king you lose', [late('lielow', [...stacks, [[0, 7], B, 7]], B, ['0,7', '7,7']).now.result, late('lielow', [[[1, 1], 'Black :king', 2], ...stacks.slice(1)], B, ['1,1', 'off-the-board']).now.result], [B, W]);
    check('lielow: only a stack that can reach the border leaves', late('lielow', stacks, B, ['2,2']).view().opts.length, 0); }

  { const share = (a, b) => { const p = c => c.poly.map(([x, y]) => [c.x + x, c.y + y]); return p(a).filter(([x, y]) => p(b).some(([u, v]) => Math.hypot(x - u, y - v) < 1e-6)).length > 1; };
    const s = new T.Session(files['cairo-corridor'], libs, 'cairo-corridor'), { cells } = s.geo, v = e => T.text(s.g.value(e));
    check('cairo: neighbours are the cells whose drawings share an edge', cells.filter((c, i) => cells.some((d, j) => i !== j && share(c, d) !== c.adj.includes(j))).length, 0);
    check('cairo: how many neighbours, and the length of the sides', [v('(for (k (range 6)) (tuple k (size (only (s sites) (= (size (adj s)) k)))))'), v('(for (i (range 4)) (size (side i)))')], ['{(0 0) (1 0) (2 4) (3 8) (4 20) (5 40)}', '{9}']);
    const edge = i => { const c = i % 2 ? cells.map(c => c.x) : cells.map(c => c.y), low = i > 1, far = low ? Math.min(...c) : Math.max(...c); return cells.filter((_, j) => Math.abs(c[j] - far) < .75).map(c => c.label).sort().join(' '); };
    check('cairo: the sides are top, right, bottom and left', [0, 1, 2, 3].filter(i => [...s.g.value(`(side ${i})`).s].map(x => x.a.join()).sort().join(' ') !== edge(i)), []);
    let wrong = 0, ties = 0; for (let n = 0; n < 40; n++) {      // whole games against the rules written with the drawing alone
      const g = new T.Session(files['cairo-corridor'], libs, 'cairo-corridor'), rims = [0, 1, 2, 3].map(i => new Set(edge(i).split(' ').map(k => cells.findIndex(c => c.label === k))));
      const way = free => { for (const a of free) { const seen = new Set([a]); for (const x of seen) cells.forEach((c, j) => { if (free.has(j) && !seen.has(j) && nb[x].includes(j)) seen.add(j); }); if (rims.every(r => [...seen].some(x => r.has(x)))) return seen; } return null; }, nb = cells.map((c, i) => cells.map((d, j) => i !== j && share(c, d) ? j : -1).filter(j => j >= 0));
      const free = () => new Set(g.view().cells.flatMap((c, i) => c.main.length ? [] : [i])), left = () => { const w = way(free()); return w && [...w].some(x => way(new Set([...w].filter(y => y !== x)))); };
      if (n < 3) for (;;) { const over = !left(); if (over !== (g.now.result !== null)) { wrong++; break; } if (over || !g.random()) break; } else while (g.now.result === null && g.random());
      const w = way(free()), by = g.now.by, points = p => g.view().cells.filter((c, i) => c.main.length && c.main[0].p === p && nb[i].some(j => w.has(j))).length, b = points(B), h = points(W); ties += b === h;
      if (left() || g.now.result !== (b > h ? B : h > b ? W : by === B ? W : B)) wrong++;
    }
    check('cairo corridor: the end and the winner of 40 random games', [wrong, ties > 0], [0, true]);
    const book = [['0,2,1 0,4,1 1,0,1 1,2,1 1,3,1 2,1,0 2,2,1 2,3,1 2,5,0 3,0,0 3,2,0 3,3,1 4,0,0 4,1,1 4,2,1 4,3,1 4,4,1 5,0,1 5,3,0', '0,1,1 0,2,0 0,3,1 1,2,0 1,4,1 2,0,1 2,1,1 3,0,1 3,1,1 3,3,0 3,4,1 3,5,1 4,2,0 4,3,0 4,5,1 5,0,0 5,1,1 5,5,1'], ['0,2,0 0,3,1 0,4,1 1,1,0 1,2,1 2,1,1 2,4,0 3,2,1 3,3,1 4,0,0 4,1,0 4,2,1 4,3,1 5,2,0 5,4,0 5,4,1', '0,2,1 0,5,0 0,5,1 1,0,1 1,5,1 2,0,0 2,0,1 2,2,1 2,3,1 2,4,1 3,2,0 3,3,0 3,5,1 4,4,0 5,1,0 5,2,1'], ['0,0,0 0,2,0 1,1,0 1,1,1 1,3,0 1,4,0 2,3,0 2,4,1 2,5,0 3,0,1 3,5,1 4,0,1 4,3,0 5,1,1 5,2,1', '0,3,0 1,0,0 1,0,1 1,2,0 2,1,0 2,2,1 2,4,0 2,5,1 3,2,0 3,3,1 4,1,0 4,2,1 4,4,0 4,5,0 5,0,0 5,2,0']];      // the three examples of the rulebook, seen in a mirror; its red is White here
    check('cairo corridor: the examples of the rulebook', book.map(([b, w]) => { const { g, now } = late('cairo-corridor', [...cs(B, ...b.split(' ')), ...cs(W, ...w.split(' '))], B); return ['(score Black)', '(score White)', 'finished?'].map(e => g.value(e, now.S, B)); }), [[14, 11, true], [14, 13, true], [14, 15, false]]);
    const o = (cells, me, ...c) => late('odd-y', cells, me, c).now.result, line = (r, a, b) => Array.from({ length: b - a }, (_, i) => `${r},${(a + i + r * 5) % (r * 5)}`);
    check('odd-y: three sides in a row are not enough; a corner more makes four', [o(cs(B, ...line(6, 1, 12)), B, '6,12'), o(cs(B, ...line(6, 1, 13)), B, '6,0'), o(cs(W, ...line(6, 7, 18)), W, '6,18')], [null, B, null]);
    check('odd-y: the second player may take the first stone', whole(session(files['odd-y'], 'odd-y', ['2,1', 'swap'])), ['2,1 w']); }

  { const lv = cells => cells.map(([k, p]) => [[...k, 0], p]), m = (cells, me, ...c) => late('mimic', lv(cells), me, c), far = [...cs(B, '9,1'), ...cs(W, '8,6')];
    { const s = m([...far, ...cs(B, '4,4'), ...cs(W, '4,7')], B, '4,4', '5,5'); check('mimic: the enemy copies the move, turned round', [at(s, '5,5'), at(s, '3,6'), at(s, '4,7')], ['B', 'W', '']); }
    { const s = m([...far, ...cs(B, '4,4'), ...cs(W, '4,6')], B, '4,4', '4,5'); check('mimic: it may land on top', at(s, '4,5'), 'BW'); for (const k of ['8,6', '8,7']) s.choose(s.geo.cells.findIndex(c => c.label === k)); check('mimic: a covered piece cannot move', next(s), ['9,1']); }
    { const s = m([...far, ...cs(B, '0,4'), ...cs(W, '0,7')], B, '0,4', '1,5'); check('mimic: or fall off the board', whole(s), ['1,5 b', '8,6 w', '9,1 b']); }
    check('mimic: two enemies in sight freeze a piece', has(m([...far, ...cs(B, '4,4'), ...cs(W, '4,7', '7,4')], B), '4,4', '9,1'), [false, true]);
    check('mimic: the far row wins, also for the copy, but the mover comes first', [m([...far, ...cs(B, '4,4'), ...cs(W, '4,1')], B, '4,4', '4,5').now.result, m([...far, ...cs(B, '4,8'), ...cs(W, '4,1')], B, '4,8', '4,9').now.result], [W, B]);
    check('mimic: you may not go back to the position after your last turn', has(m([...far, ...cs(B, '4,4'), ...cs(W, '4,7')], B, '4,4', '4,5', '4,6'), '4,7', '5,7'), [false, true]); }

  { const base = [[[4, 0], W], [[4, 8], B]], s = late('sentinel', [...base, [[0, 0], W, 2], [[2, 0], B, 3], [[1, 0], W, 1]], W, ['0,0', '1,0']); check('sentinel: sowing adds a stone, joins friends and captures', ['0,0', '1,0', '2,0', '3,0'].map(k => at(s, k) + (tall(s, k) || 0)), ['0', 'W2', 'W1', 'W1']);
    check('sentinel: never onto the centre', has(late('sentinel', [...base, [[3, 3], W]], W, ['3,3']), '4,4', '3,4', '2,4'), [false, true, true]);
    check('sentinel: stepping off at the side', [[0, 5], [1, 5]].map(k => opts(late('sentinel', [...base, [k, W]], W, [k.join()]))), [['off-the-board'], []]);
    check('sentinel: you lose without a guard', late('sentinel', base, W, ['4,0', '3,1']).now.result, B);
    const five = cs(B, '4,8', '0,4', '8,4', '8,8', '0,8'); check('sentinel: five guards win at the start of your turn', [late('sentinel', [...cs(W, '4,0', '2,0'), ...five], W, ['2,0', '2,1']).now.result, late('sentinel', [...cs(W, '4,0', '2,0'), ...five.slice(1)], W, ['2,0', '2,1']).now.result], [B, null]);
    check('sentinel: no stack that is too tall to sow', has(late('sentinel', [...base, [[3, 4], W, 7], [[2, 3], W]], W, ['2,3']), '3,4', '2,4'), [false, true]); }

  { const s = session(files['spora'], 'spora', ['4,4', '3']); check('spora: a drop from the reserve, then another stack may be sown', [st(s, 'reserve'), tall(s, '4,4'), s.now.me, next(s), opts(s)], [[45, 48], 3, B, [], ['done']]); s.choose(s.view().opts[0].id); check('spora: then the enemy plays', [s.now.me, has(s, '4,4')], [W, [false]]);
    const both = { split: [true, true] }, eye = [...cs(W, '1,0', '0,1', '5,5'), ...cs(B, '4,4', '7,7')]; check('spora: no drop that dies at once', has(late('spora', eye, B, [], both), '0,0', '8,8'), [false, true]);
    { const s = late('spora', [...cs(W, '0,0', '5,5', '3,3'), ...cs(B, '1,0', '4,4', '7,7')], B, ['0,1', '1'], both); check('spora: a group without a path to a friend is taken', [at(s, '0,0'), at(s, '5,5'), T.text(st(s, 'closed')[0])], ['', 'W', '{(0 0)}']); }
    const turn = more => ({ ...both, dropped: [T.tup([8, 8])], ...more }), sow = (cells, ...c) => late('spora', [...cs(W, '0,0', '0,8'), ...cs(B, '8,8'), ...cells], B, c, turn());
    { const s = sow([[[4, 4], B, 2]], '4,4', '2', '5,4', '5,5'); check('spora: sowing round a corner', [whole(s), s.now.me], [['0,0 w', '0,8 w', '5,4 b', '5,5 b', '8,8 b'], W]); }
    check('spora: capture needs twice as many pieces in hand', [[1, 2], [2, 2], [2, 4]].map(([h, n]) => has(sow([[[4, 4], B, 4], [[5, 4], W, h]], '4,4', String(n)), '5,4')[0]), [true, false, true]);
    { const s = n => sow([[[4, 4], B, 4]], '4,4', n, '5,4', '5,5', ...(n === '4' ? ['4,5'] : [])); check('spora: four pieces may go in a circle, three may not', [next(s('4')).includes('4,4'), next(s('3'))], [true, ['4,5', '5,6', '6,5']]); }
    check('spora: a full stack is in the way', has(sow([[[4, 4], B, 1], [[5, 4], B, 4], [[4, 5], B, 3]], '4,4', '1'), '5,4', '4,5'), [false, true]);
    { const s = late('spora', [...cs(W, '0,0'), ...cs(B, '8,8')], B, ['4,4', '4'], { reserve: [6, 0] }); check('spora: the last drops go on without sowing', [s.now.me, st(s, 'reserve')[0], next(s).length], [B, 2, 79]); s.choose(s.geo.cells.findIndex(c => c.label === '4,5')); s.choose(s.view().opts.find(o => o.label === '2').id); check('spora: then stacks and surrounded points count, with 3.5 for White', s.now.result, W); }
    check('spora: a player without stacks loses', late('spora', [...cs(W, '0,0'), ...cs(B, '1,0', '4,4', '7,7')], B, ['0,1', '1'], { ...both, reserve: [40, 40] }).now.result, B); }

  { const pawns = [...[[[7, 7], bp], [[15, 7], bp]], ...[[[7, 21], wp], [[15, 21], wp]]], s = session(files['cul-de-sac'], 'cul-de-sac', ['7,7']); check('cul-de-sac: two squares in a line or one diagonally', next(s), ['11,7', '3,7', '5,5', '5,9', '7,11', '7,3', '9,5', '9,9'].sort());
    s.choose(s.geo.cells.findIndex(c => c.label === '7,11')); s.choose(s.geo.cells.findIndex(c => c.label === '6,10')); check('cul-de-sac: then a wall, by its centre and one half', [s.now.me, next(s)], [B, ['5,10', '6,11', '6,9', '7,10']]); s.choose(s.geo.cells.findIndex(c => c.label === '5,10')); check('cul-de-sac: a level wall is used', [['5,10', '6,10', '7,10'].map(k => at(s, k)).join(''), st(s, 'walls'), s.now.me], ['BBB', [8, 9, 9, 9], W]);
    const wall = (...ks) => cs(W, ...ks), moves = more => next(late('cul-de-sac', [...pawns, ...more], B, ['7,7']));
    check('cul-de-sac: a wall stops pawns, but not the way round it', ['7,11', '9,9', '5,9'].map(k => moves(wall('7,8', '8,8', '9,8')).includes(k)), [false, false, true]);
    check('cul-de-sac: a pawn may jump, or stop short of an occupied square', [['7,11', '7,9'].map(k => moves([[[7, 9], wp]]).includes(k)), ['7,11', '7,9'].map(k => moves([[[7, 11], wp]]).includes(k))], [[true, false], [false, true]]);
    check('cul-de-sac: one square is enough to win, even if a pawn stands there', late('cul-de-sac', [[[7, 19], bp], [[15, 7], bp], [[7, 21], wp], [[15, 21], wp]], B, ['7,19', '7,21']).now.result, B);
    const shut = pawn => has(late('cul-de-sac', [pawn, [[15, 7], bp], [[7, 21], wp], [[15, 21], wp], ...wall('2,1', '2,2', '2,3')], B, ['2,4'], { 'moved?': [true] }), '1,4'); check('cul-de-sac: walls may not shut a pawn in', [shut([[1, 1], bp]), shut([[7, 7], bp])], [[false], [true]]);
    check('cul-de-sac: walls do not overlap or cross', [has(late('cul-de-sac', [...pawns, ...wall('5,4', '6,4', '7,4')], B, [], { 'moved?': [true] }), '6,4', '4,4', '8,4')], [[false, true, true]]); }
  // Tumbleweed, Trike, Mattock, Cubeo and Blooms
  { const want = { tumbleweed: 168, trike: 66, mattock: 30, cubeo: 3, blooms: 182 }, count = n => { const g = make(n); return new Set(g.moves(g.start(), g.starts).map(([, s]) => T.stateKey(s))).size; }; check('first moves of five more games', Object.fromEntries(Object.keys(want).map(n => [n, count(n)])), want); }
  const thing = (s, k) => s.view().cells[s.geo.cells.findIndex(c => c.label === k)].main.map(m => `${m.p || ''} ${m.k || ''}`.trim()).join(), value = (s, e, me = B) => T.text(s.g.value(e, s.now.S, me));

  { const s = session(files['tumbleweed'], 'tumbleweed', ['2,0', '-2,0', 'swap']); check('tumbleweed: one stack of each colour, then a swap', [thing(s, '2,0'), thing(s, '-2,0'), thing(s, '0,0'), s.now.me], ['White 1', 'Black 1', ':neutral 2', B]); }
  { const seen = [[[2, 0], 'Black 1'], [[0, 2], 'Black 1'], [[-2, 0], 'Black 1'], [[-4, 0], 'Black 1']], on = x => late('tumbleweed', [...seen, [[0, 0], x]], B); check('tumbleweed: a stack replaces only lower ones', ['White 2', 'White 3', 'Black 2', ':neutral 2'].map(x => has(on(x), '0,0')[0]), [true, false, true, true]); const s = on('White 2'); s.choose(s.geo.cells.findIndex(c => c.label === '0,0')); check('tumbleweed: the height is the number of stacks in sight', thing(s, '0,0'), 'Black 3'); }
  { const s = late('tumbleweed', [[[0, 0], 'Black 2'], [[7, 0], 'White 1'], [[7, -7], 'White 1']], B, ['pass', 'pass']); check('tumbleweed: stacks and the cells that see more of them', [value(s, '(score Black)'), s.now.result], ['27', B]); }

  { const s = session(files['trike'], 'trike', ['0,0']); check('trike: only cells in line with the pawn', [next(s).length, has(s, '1,1', '10,0', '0,10')], [20, [false, true, true]]); s.choose(s.geo.cells.findIndex(c => c.label === '3,0')); check('trike: stones stop the line', has(s, '0,0', '1,0', '2,1', '1,2', '10,0'), [false, true, true, true, true]); }
  { const s = session(files['trike'], 'trike', ['4,2', 'swap']); check('trike: a swap changes the stone', [whole(s), s.now.me], [['4,2 w'], B]); }
  check('trike: most stones around and under the pawn', session(files['trike'], 'trike', ['0,1', '1,0', '0,0']).now.result, B);

  { const dig = (tiles, miners, me, clicks = [], more = {}) => late('mattock', miners, me, clicks, s => ({ ground: s.g.doms.ground.keys.map(k => tiles.includes(k.a[0].a.join()) ? ':tile' : 'empty'), ...more })), row = ['0,0', '1,0', '2,0', '-5,0'], far = [[-5, 0], W];
    check('mattock: a mine may not collapse', has(dig([...row, '0,1'], [[[0, 0], B], far], B), '1,1', '2,-1', '3,0', '-1,0'), [false, false, true, true]);
    check('mattock: an enemy miner blocks the way, your own does not', [W, B].map(p => has(dig(row, [[[0, 0], B], [[1, 0], p], far], B), '3,0')[0]), [false, true]);
    const lone = [[[0, 0], B], [[2, 0], B], [[1, 0], W], far];
    { const s = dig(row, lone, B, ['-1,0', 'done']); check('mattock: a lone enemy between two miners goes home', [at(s, '1,0'), st(s, 'in-hand'), s.now.me, st(s, 'supply')], ['', [0, 1], W, [77]]); }
    { const s = dig([...row, '1,1'], [...lone, [[1, 1], W]], B, ['-1,0', 'done']); check('mattock: but not if it is connected to a friend', at(s, '1,0'), 'W'); }
    { const s = dig(row, [[[0, 0], B], far], B, ['3,0'], { 'in-hand': [1, 0] }); check('mattock: a miner comes back where you mine, and one may move', [at(s, '3,0'), opts(s), next(s)], ['B', ['done'], ['0,0', '3,0']]); }
    check('mattock: whoever cannot mine loses', dig(row, [[[0, 0], B], far], B, ['3,0', 'done'], { supply: [1] }).now.result, B); }

  { const on = (cells, me, ...c) => late('cubeo', cells.map(([x, y, v]) => [[x, y], v]), me, c), b = 'Black 1', w = 'White 1';
    check('cubeo: a new die touches only your own', next(session(files['cubeo'], 'cubeo', [])), ['6,7', '7,6', '7,8']);
    check('cubeo: a die slides exactly its pips', next(on([[7, 7, 'Black 3'], [8, 7, w], [9, 7, w]], B, '7,7')), ['9,6', '9,8']);
    check('cubeo: a die that holds the others together stays', [has(on([[6, 7, w], [7, 7, 'Black 2'], [8, 7, w]], B), '7,7'), has(on([[7, 7, 'Black 2'], [8, 7, w]], B), '7,7')], [[false], [true]]);
    { const four = v => [[7, 7, 'Black 4'], [7, 8, `Black ${v}`], [6, 7, b], [8, 7, w]]; check('cubeo: a sum over six wins', [2, 3].map(v => { const s = on(four(v), B, '7,8', '7,7'); return [thing(s, '7,7'), s.now.result]; }), [['Black 6', null], ['Black 7', B]]); check('cubeo: no merging with only two dice', next(on([[7, 7, 'Black 4'], [7, 8, 'Black 4'], [8, 7, w]], B, '7,8')).includes('7,7'), false); }
    check('cubeo: no die enters a closed space', has(on([[7, 8, b], [7, 6, b], [6, 7, b], [8, 7, b], [6, 6, w], [6, 8, w], [8, 6, w], [8, 8, w]], B), '7,7', '7,9'), [false, true]);
    check('cubeo: the table has no edge', has(on([[0, 7, b], [1, 7, w]], B), '14,7'), [true]);
    const form = cells => value(on(cells, B), 'formation'); check('cubeo: a formation is the same anywhere on the table, but not mirrored', [form([[0, 0, b], [1, 0, w], [0, 1, b]]) === form([[14, 5, b], [0, 5, w], [14, 6, b]]), form([[0, 0, b], [1, 0, w], [0, 1, b]]) === form([[1, 0, b], [0, 0, w], [1, 1, b]])], [true, false]); }

  { const s = session(files['blooms'], 'blooms', ['0,0']); check('blooms: choose a colour', opts(s), ['red', 'yellow']); s.choose(s.view().opts[0].id); check('blooms: Black starts with one stone', s.now.me, W); }
  { const s = late('blooms', [[[5, 0], 'Black :red'], [[4, 0], 'Black :yellow'], [[4, 1], 'White :blue']], W, ['5,-1', 'green']); check('blooms: captures wait for the end of the turn, and the second stone has the other colour', [s.now.me, thing(s, '5,0'), opts(s)], [W, 'Black :red'.replace(':', ''), ['done']]);
    s.choose(s.view().opts[0].id); check('blooms: a fenced bloom of one colour is captured', [thing(s, '5,0'), thing(s, '4,0'), st(s, 'captured')], ['', 'Black yellow', [0, 1]]);
    const near = late('blooms', [[[5, 0], 'Black :red'], [[4, 0], 'Black :yellow'], [[4, 1], 'White :blue']], W, ['5,-1', 'green', 'done'], { captured: [0, 29] }); check('blooms: the target wins', near.now.result, W); }
  { const want = { rampart: 30, catchup: 61, veletas: 100, cannon: 8, nonaga: 9, urbino: 81, 'ponte-del-diavolo': 100 }, count = n => { const g = make(n); return new Set(g.moves(g.start(), g.starts).map(([, s]) => T.stateKey(s))).size; }; check('first moves of the seven newest games', Object.fromEntries(Object.keys(want).map(n => [n, count(n)])), want); }
  { const ring = cs(W, '4,5', '6,5', '5,4', '5,6'), inside = cs(B, '5,5', '0,0');
    check('rampart: a stone that is shut in by enemies may go', has(late('rampart', [...ring, ...inside], W), '5,5', '0,0'), [true, false]);
    check('rampart: on this board, not one that is shut in by friends only', has(late('rampart', cs(B, '5,5', '4,5', '6,5', '5,4', '5,6').concat(cs(W, '9,9')), W), '5,5', '4,5'), [false, false]);
    check('rampart: the whole group goes', (s => [whole(s).length, s.now.result])(late('rampart', cs(B, '0,0', '1,0', '9,9').concat(cs(W, '0,1', '5,5')), W, ['1,0'])), [3, null]);
    check('rampart: the last group wins', late('rampart', cs(B, '0,0', '1,0').concat(cs(W, '0,1', '1,1', '2,0')), W, ['1,0']).now.result, W); }
  { const s = (...c) => session(files.catchup, 'catchup', c), a = x => [x.now.me, st(x, 'stones-allowed')[0]];
    check('catchup: three stones after the other player caught up', [a(s('0,0')), a(s('0,0', '2,0', '3,0')), a(s('0,0', '2,0', '-2,0')), a(s('0,0', '2,0', '3,0', '1,0', 'done')), a(s('0,0', '2,0', '3,0', '1,0', 'done', '0,3', 'done'))], [[B, 2], [W, 3], [W, 2], [B, 3], [W, 2]]);
    const fill = black => s().geo.cells.map(c => [c.label.split(',').map(Number), black(...c.label.split(',').map(Number)) ? B : W]), end = f => { const all = fill(f), x = late('catchup', all.filter(([q]) => q.join() !== '0,0'), W, ['0,0'], { score: [1, 1], 'stones-allowed': [2] }); return x.now.result; };
    check('catchup: the largest group wins', [end((x, y) => y > 0), end((x, y) => y > 1 || y < -1)], [W, W]); }
  { const claim = (corner, more = []) => thing(late('veletas', [[[0, 0], ':neutral :shooter'], [[1, 0], B], [[1, 1], corner], [[8, 8], ':neutral :shooter'], ...more], W, ['0,1']), '0,0');
    check('veletas: a trapped shooter goes to the largest group beside it, or on a tie to the opponent', [claim(W), claim(B), claim('White :shooter')], ['White shooter', 'Black shooter', 'Black shooter']);
    check('veletas: shooters are placed apart', has(session(files.veletas, 'veletas', ['5,5']), '6,6', '5,6', '7,5'), [false, false, true]);
    const s = late('veletas', [[[0, 0], ':neutral :shooter'], [[8, 1], ':neutral :shooter'], [[3, 0], B]], W, ['0,0', '0,5']); check('veletas: a shooter that moved must shoot itself', [s.now.me, has(s, '0,0', '9,1', '9,5')], [W, [true, false, true]]); }
  { const towns = [[[5, 0], 'Black :town'], [[5, 9], 'White :town']], on = (cells, me, ...c) => late('cannon', [...towns, ...cells], me, c), line = cs(B, '2,2', '3,3', '4,4');
    check('cannon: slide over the other two', [next(on(line, B, '2,2')), next(on(line, B, '4,4'))], [['1,3', '2,3', '5,5'], ['1,1', '3,5', '4,5', '5,5']]);
    check('cannon: shoot two or three squares away, over an empty square', [['7,7'], ['6,6', '7,7'], ['5,5', '7,7']].map(w => has(on([...line, ...cs(W, ...w)], B, '4,4'), '6,6', '7,7')), [[false, true], [true, true], [false, false]]);
    check('cannon: retreat only beside an enemy', [next(on(cs(B, '4,4', '8,8'), B, '4,4')), next(on(cs(B, '4,4').concat(cs(W, '5,3')), B, '4,4'))], [['3,5', '4,5', '5,5'], ['2,2', '3,5', '4,2', '4,5', '5,5']]);
    check('cannon: taking the Town wins', on(cs(B, '4,9').concat(cs(W, '0,5')), B, '4,9', '5,9').now.result, B); }
  { const s = session(files.nonaga, 'nonaga', ['0,-2', '0,1', '1,-2']); check('nonaga: a pawn slides until something stops it, then an edge disc leaves', [s.now.me, has(s, '-2,-1', '-1,3', '-3,3', '2,1', '0,0', '1,-2')], [B, [true, true, false, true, false, false]]);
    s.choose(s.geo.cells.findIndex(c => c.label === '2,1')); check('nonaga: the disc that just moved must stay', [s.now.me, st(s, 'last-disc').map(T.text), (s.choose(s.geo.cells.findIndex(c => c.label === '2,-2')), next(s))], [W, ['(2 1)'], ['-1,1', '2,-1']]);
    check('nonaga: three pawns together win', late('nonaga', cs(B, '-2,0', '-1,1', '1,0').concat(cs(W, '0,-2', '2,-2', '0,2')), B, ['1,0', '-1,0']).now.result, B); }
  { const on = (cells, me, ...c) => late('urbino', [[[0, 0], ':neutral :architect'], [[8, 8], ':neutral :architect'], ...cells.map(([x, y, v]) => [[x, y], v])], me, c), b = k => 'Black :' + k, w = k => 'White :' + k;
    check('urbino: build where both architects look', next(late('urbino', [[[0, 0], ':neutral :architect'], [[0, 3], ':neutral :architect'], [[8, 8], w('house')]], B)), ['0,0', '0,1', '0,2', '0,3', '3,0', '3,3']);
    check('urbino: one block of each colour in a district', value(on([[3, 3, b('house')], [4, 3, w('house')]], B), '(in? (tuple 5 3) building-squares)'), 'false');
    check('urbino: but the block may grow', value(on([[3, 3, b('house')], [4, 3, w('house')]], B), '(in? (tuple 3 4) building-squares)'), 'true');
    check('urbino: palaces do not touch palaces', opts(on([[4, 5, w('palace')]], B, '4,4')), ['house', 'tower']);
    check('urbino: only districts of both colours score, and towers decide a tie', [[[1, 5, b('tower')], [2, 5, w('palace')], [2, 6, w('house')], [7, 2, b('tower')]], [[1, 5, b('house')], [2, 5, w('palace')]]].map(c => value(on(c, B), '(tuple (nth (score Black) 0) (nth (score White) 0))')), ['(3 0)', '(0 2)']);
    check('urbino: Black may let White begin', (s => [opts(s), s.now.me])(session(files.urbino, 'urbino', ['0,0', '0,4', 'you-begin'])), [[], W]); }
  { const tile = p => p + ' :tile', on = (white, black, me, c = [], more = {}) => late('ponte-del-diavolo', [...white.map(k => [k.split(',').map(Number), tile(W)]), ...black.map(k => [k.split(',').map(Number), tile(B)])], me, c, more), links = (...ps) => s => ({ bridge: s.g.doms.bridge.keys.map(k => { const p = ps.find(p => p.includes(k.a[0].a.join())); return p ? s.g.value('(tuple ' + p.find(q => q !== k.a[0].a.join()).replace(',', ' ') + ')') : null; }) });
    const swap = session(files['ponte-del-diavolo'], 'ponte-del-diavolo', ['0,0', '5,5', 'swap']); check('ponte: Black may take over both tiles', [thing(swap, '0,0'), thing(swap, '5,5'), swap.now.me], ['Black tile', 'Black tile', W]);
    check('ponte: an island touches nothing of its colour', has(on(['0,0', '1,0', '2,0', '5,5', '6,5'], [], W), '3,0', '4,0', '4,1', '7,6'), [true, true, true, true]);
    check('ponte: nor may a group of three grow into another tile', has(on(['0,0', '1,0', '2,0', '4,1'], [], W), '3,0', '2,1'), [false, true]);
    check('ponte: bridges are straight, diagonal or a knight\'s move', next(on(['4,4', '6,4', '6,6', '5,6', '7,5'], [], W, ['4,4'])), ['5,6', '6,4', '6,6']);
    check('ponte: no tile under a bridge, and no bridges that cross', [has(on(['4,4', '6,4', '5,3', '5,5'], [], W, [], links(['4,4', '6,4'])), '5,4')[0], ...[links(['4,4', '6,4']), {}].map(m => value(on(['4,4', '6,4', '5,3', '5,5'], [], W, [], m), '(in? (tuple 5 5) (other-ends (tuple 5 3)))', W))], [false, 'false', 'true']);
    const isles = ['0,0', '1,0', '0,1', '1,1', '0,4', '1,4', '0,5', '1,5', '0,8', '1,8', '0,9', '1,9', '3,2'];
    check('ponte: linked islands score 1 + 2 + ...', [{}, links(['1,1', '3,2']), links(['1,1', '3,2'], ['1,5', '1,8'])].map(m => value(on(isles, [], W, [], m), '(nth (score White) 0)')), ['3', '3', '4']); }
  { const on = (cells, me, c, ...pairs) => late('twixt', cells, me, c, s => ({ links: s.g.doms.links.keys.map(k => { const h = k.a[0].a.join(); return s.g.value('(set ' + pairs.filter(p => p.includes(h)).map(p => `(tuple ${p.find(q => q !== h).replace(',', ' ')})`).join(' ') + ')'); }) })), linked = (s, h) => s.view().cells[s.geo.cells.findIndex(c => c.label === h)].links.map(i => s.geo.cells[i].label).sort();
    check('twixt: first moves', next(session(files.twixt, 'twixt', [])).length, 528);
    { const s = session(files.twixt, 'twixt', ['9,3', 'swap']); check('twixt: the first peg is taken over at the mirrored hole', [whole(s), s.now.me], [['3,9 w'], B]); }
    { const s = on(cs(B, '5,5', '9,7', '20,20'), B, ['7,6']); check('twixt: links are offered after the peg', [s.now.me, next(s), opts(s)], [B, ['5,5', '9,7'], ['link-all', 'done']]); const o = s.view().opts[0].id; s.choose(o); check('twixt: link all', [linked(s, '7,6'), linked(s, '5,5'), s.now.me], [['5,5', '9,7'], ['7,6'], W]); }
    check('twixt: links do not cross, whoever owns them', [W, B].map(p => has(on([...cs(B, '5,5'), ...cs(p, '6,4', '5,6')], B, ['7,6'], ['5,6', '6,4']), '5,5')[0]), [false, false]);
    check('twixt: a link of your own can go before the peg', (s => [linked(s, '5,5'), s.now.me])(on(cs(B, '5,5', '7,6'), B, ['5,5', '7,6'], ['5,5', '7,6'])), [[], B]);
    const column = Array.from({ length: 12 }, (_, i) => `${5 + i % 2},${2 * i}`), chain = column.slice(1).map((h, i) => [column[i], h]);
    check('twixt: a chain of links from border to border wins, but not pegs without a link', [['link-all'], ['done']].map(c => on(cs(B, ...column), B, ['8,23', ...c], ...chain).now.result), [B, null]); }
  { const want = { abalone: 52, focus: 68, irensei: 361, 'gomoku-ninuki': 1 }, count = n => { const g = make(n); return new Set(g.moves(g.start(), g.starts).map(([, s]) => T.stateKey(s))).size; }; check('first moves of Abalone, Focus, Irensei and Gomoku-Ninuki', Object.fromEntries(Object.keys(want).map(n => [n, count(n)])), want); }
  { const push = (blacks, whites, ...c) => { const s = late('abalone', cs(B, ...blacks).concat(cs(W, ...whites, '-4,4')), B, c); return s; };
    check('abalone: three push two, two do not push two', [has(push(['-1,0', '0,0', '1,0'], ['2,0', '3,0'], '-1,0'), '2,0'), has(push(['0,0', '1,0'], ['2,0', '3,0'], '0,0'), '2,0')], [[true], [false]]);
    { const s = push(['0,0', '1,0', '2,0'], ['3,0', '4,0'], '0,0', '3,0'); check('abalone: the last one falls off', [whole(s), st(s, 'captured')], [['-4,4 w', '1,0 b', '2,0 b', '3,0 b', '4,0 w'], [1, 0]]); }
    { const s = push(['0,0', '1,0', '2,0'], [], '0,0', '2,0', '2,1'); check('abalone: three marbles sideways', whole(s), ['-4,4 w', '0,1 b', '1,1 b', '2,1 b']); }
    check('abalone: your own marble blocks a push', has(push(['0,0', '1,0', '3,0'], ['2,0'], '0,0'), '2,0'), [false]); }
  { const s = session(files.focus, 'focus', ['2,1', '2,0']); check('focus: White may not mirror the first move', [has((s.choose(s.geo.cells.findIndex(c => c.label === '5,6')), s), '5,7', '4,6'), s.now.me], [[false, true], W]); }
  { const pile = (sq, cols) => cols.split('').map((c, i) => [sq, i, c === 'b' ? B : W]), on = (list, me, c, more = {}) => session(files.focus, 'focus', c, s => { const m = new Map(list.map(([q, i, p]) => [q + ' ' + i, p])), S = s.line[0].S, v = { ...S.v, ...more }; v.at = s.g.doms.at.keys.map(k => m.get(k.a[0].a.join() + ' ' + k.a[1]) || 'empty'); const N = new T.State(v, null, me); N.hist = Array(12).fill(N); s.line[0] = { ...s.line[0], S: N, me }; });
    const s = on([...pile('2,3', 'wbb'), ...pile('4,3', 'bwww'), ...pile('6,6', 'w')], B, ['2,3', '4,3']); check('focus: two pieces go two squares, and what exceeds five leaves', [at(s, '2,3'), at(s, '4,3'), st(s, 'reserve')], ['W', 'WWWBB', [1, 0]]);
    check('focus: a piece from the reserve', at(on(pile('4,3', 'w'), B, ['from-the-reserve', '4,3'], { reserve: [1, 0] }), '4,3'), 'WB');
    check('focus: no pile and no reserve loses', on([...pile('2,3', 'b'), ...pile('3,3', 'w')], B, ['2,3', '3,3']).now.result, B); }
  { const row = (y, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${a + i},${y}`), on = (p, y, a, b, c) => late('irensei', cs(p, ...row(y, a, b)), p, [c]).now;
    check('irensei: seven wins, but not with the outer lines', [on(B, 5, 3, 8, '9,5').result, on(B, 1, 3, 8, '9,1').result, on(B, 5, 0, 5, '6,5').result], [B, null, null]);
    check('irensei: eight wins for White and is forbidden to Black', [late('irensei', cs(W, ...row(5, 3, 5), ...row(5, 7, 10)), W, ['6,5']).now.result, has(late('irensei', cs(B, ...row(5, 3, 5), ...row(5, 7, 10)), B), '6,5')], [W, [false]]);
    check('irensei: capture, and no suicide', [whole(late('irensei', cs(W, '0,0').concat(cs(B, '1,0')), B, ['0,1'])), has(late('irensei', cs(B, '0,1', '1,0'), W), '0,0')], [['0,1 b', '1,0 b'], [false]]); }
  { const on = (b, w, me, c = [], cap = [0, 0]) => late('gomoku-ninuki', cs(B, ...b).concat(cs(W, ...w)), me, c, { captured: cap }), three = ['5,7', '6,7', '7,5', '7,6'];
    check('ninuki: no double open three', [has(on(three, [], B), '7,7'), has(on(three, ['4,7'], B), '7,7')], [[false], [true]]);
    check('ninuki: a double three that stops a five is allowed', [has(on([...three, '12,12'], ['8,8', '9,9', '10,10', '11,11'], B), '7,7'), has(on([...three, '12,12'], ['8,8', '9,9', '10,10'], B), '7,7')], [[true], [false]]);
    check('ninuki: a five that can be broken does not win yet', [on(['3,7', '4,7', '5,7', '6,7'], [], B, ['7,7']).now.result, on(['3,7', '4,7', '5,7', '6,7', '5,8'], ['5,6'], B, ['7,7']).now.result], [B, null]);
    check('ninuki: break it or lose', [['5,9'], ['0,0']].map(c => on(['3,7', '4,7', '5,7', '6,7', '7,7', '5,8'], ['5,6'], W, c).now.result), [null, B]);
    check('ninuki: six do not count, five pairs win', [on(['3,7', '4,7', '5,7', '7,7', '8,7'], [], B, ['6,7']).now.result, on(['0,0'], ['1,0', '2,0'], B, ['3,0'], [8, 0]).now.result], [null, B]); }
  { const s = late('akimbo', cs(B, '2,2', '3,3'), B); check('akimbo: the IDE is told where to draw a bridge', s.view().bridges.map(p => p.map(i => s.geo.cells[i].label).sort()), [['2,2', '3,3']]); }
  { const s = session(files.oust.replace('(game oust', '(game oust (def (score player) (size (stones player)))'), 'oust', ['0,0']); check('the score is shown below the board', s.view().state[0], { name: 'score', values: [{ of: [B], v: '1' }, { of: [W], v: '0' }] });
    s.watch = ['quiet-stone', 'capture', 'score']; check('only what has a value can be chosen', [s.readable.map(r => r.name).filter(n => ['quiet-stone', 'capture', 'end', 'move'].includes(n)), s.view().state.length], [[], 1]); }
  { const g = n => { const m = make(n); return new Set(m.moves(m.start(), m.starts).map(([, s]) => T.stateKey(s))).size; }, want = { oware: 6, dvonn: 49, gipf: 24, yinsh: 85, zertz: 111, quarto: 16, 'blokus-duo': 828, shogi: 30 };
    check('first moves of the eight newest games', Object.fromEntries(Object.keys(want).map(n => [n, g(n)])), want); }
  const fill = (name, values) => s => Object.fromEntries(Object.entries(values).map(([f, o]) => [f, s.g.doms[f].keys.map(k => { const q = k.a.map(x => T.text(x).replace(/^\((.*)\)$/, '$1').replace(' ', ',')).join(' '); return q in o ? o[q] : 0; })])), pits = (...n) => fill('', { at: Object.fromEntries(n.map((v, i) => [i < 6 ? i + ',0' : 11 - i + ',1', v])) });
  { const row = s => { const h = s.geo.cells.map((c, i) => [c.label, s.now.S.v.at[s.g.doms.at.keys.findIndex(k => T.text(k.a[0]).slice(1, -1).replace(' ', ',') === c.label)]]), o = Object.fromEntries(h); return Array.from({ length: 12 }, (_, i) => o[i < 6 ? i + ',0' : 11 - i + ',1']).join(' '); };
    check('oware: a full round skips the pit it started from', row(late('oware', [], B, ['0,0'], pits(13, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0))), '0 2 2 1 1 1 5 5 1 1 1 1');
    const s = late('oware', [], B, ['5,0'], pits(1, 0, 0, 0, 0, 3, 5, 1, 2, 0, 0, 1)); check('oware: captures run backwards to the first pit that does not fit', [row(s), st(s, 'score')], ['1 0 0 0 0 0 6 0 0 0 0 1', [5, 0]]);
    check('oware: you may not take everything, and must feed an empty row', [next(late('oware', [], B, [], pits(1, 0, 0, 0, 0, 2, 1, 1))), next(late('oware', [], B, [], pits(1, 0, 0, 0, 4, 1)))], [['0,0'], ['4,0', '5,0']]); }
  { const s = late('gipf', [...cs(W, '-3,0', '-2,0', '-1,0'), ...cs(B, '1,0', '0,2')], W, ['-4,0', '-3,0'], { reserve: [5, 5] });
    check('gipf: four in a row leave with what touches them on the line', [whole(s), st(s, 'reserve'), st(s, 'lost'), s.now.me], [['0,2 b'], [5, 8], [1, 0], B]);
    check('gipf: a full line is closed', has(late('gipf', cs(B, '-3,0', '-1,0', '1,0', '3,0').concat(cs(W, '-2,0', '0,0', '2,0')), W), '-4,0', '4,0', '0,4'), [false, false, true]);
    check('gipf: no piece to push loses', late('gipf', [], W, ['-4,0', '-3,0'], { reserve: [0, 5] }).now.result, W);
    const x = late('gipf', cs(B, '-3,0', '-2,0', '-1,0', '0,1', '0,2', '0,3', '0,-3'), W, ['4,0', '3,0'], { reserve: [5, 5] }); check('gipf: nothing to take yet', x.now.me, B);
    const y = late('gipf', cs(B, '-3,0', '-2,0', '-1,0', '0,0', '0,1', '0,2', '0,3'), B, [], { reserve: [5, 5] }); check('gipf: of two rows that cross, the player takes one', [next(y), (y.choose(y.geo.cells.findIndex(c => c.label === '-3,0')), y.choose(y.geo.cells.findIndex(c => c.label === '0,0')), whole(y)), y.now.me], [['-3,0', '0,0', '0,3'], ['0,1 b', '0,2 b', '0,3 b'], B]); }
  { const R = 'White :ring', on = (cells, me, ...c) => late('yinsh', cells, me, c), line = [[[0, 0], R], [[1, 0], B], [[2, 0], W], [[-3, 0], 'Black :ring'], [[4, 0], 'Black :ring']];
    check('yinsh: a ring jumps one line of markers and flips it', [has(on(line, W, '0,0'), '3,0', '4,0', '-2,0', '-4,0', '0,3'), ['0,0', '1,0', '2,0', '3,0'].map(k => thing(on(line, W, '0,0', '3,0'), k))], [[true, false, true, false, true], [W, W, B, 'White ring']]);
    const s = on([[[0, 0], R], [[-4, 1], R], [[0, -3], 'Black :ring'], ...cs(W, '1,0', '2,0', '3,0', '4,0')], W, '0,0', '0,1');
    check('yinsh: five in a row come off, and then a ring', [whole(s).length, st(s, 'rows-made'), s.now.me, next(s), (s.choose(s.geo.cells.findIndex(c => c.label === '0,1')), s.now.me)], [3, [0, 1], W, ['-4,1', '0,1'], B]);
    const o = on([[[0, 0], R], [[-4, 1], R], [[0, -3], 'Black :ring'], [[1, 1], W], ...cs(B, '1,-2', '1,-1', '1,0', '1,2')], W, '0,0', '0,1'); check('yinsh: not yet a row', o.now.me, B); }
  { const s = session(files.zertz, 'zertz', ['0,0', 'white', '3,0', '1,0', 'black']); check('zertz: place a marble and then remove a ring from the edge', [s.now.me, has(s, '-3,0', '0,1', '-1,0')], [W, [true, false, false]]);
    s.choose(s.geo.cells.findIndex(c => c.label === '-3,0')); check('zertz: captures are compulsory', [s.now.me, next(s)], [B, ['0,0', '1,0']]); s.choose(s.geo.cells.findIndex(c => c.label === '0,0')); s.choose(s.geo.cells.findIndex(c => c.label === '2,0')); check('zertz: the marble that was jumped is captured', [st(s, 'captured').reduce((a, b) => a + b), whole(s).length, s.now.me], [1, 1, W]); }
  { const line = (...n) => late('quarto', [], B, ['3,0'], s => { const base = s.now.S.v.at.slice(), i = k => s.g.doms.at.keys.findIndex(q => T.text(q.a[0]) === k), from = n => `(${5 + n % 4} ${n >> 2})`; n.slice(0, 3).forEach((m, x) => { base[i(`(${x} 0)`)] = base[i(from(m))]; base[i(from(m))] = 'empty'; }); return { at: base, given: [s.g.value('(tuple ' + from(n[3]).slice(1), s.now.S, B)] }; });
    check('quarto: four that share a trait win, whichever trait it is', [[8, 9, 10, 15], [0, 1, 2, 7], [1, 3, 5, 15], [0, 7, 9, 14]].map(n => line(...n).now.result), [B, B, B, null]); }
  { const base = [[[4, 2], ':red'], [[5, 2], W], [[6, 2], B], [[7, 2], W], [[8, 2], B]], s = session(files.dvonn, 'dvonn', ['5,2', '4,2'], s => {
      const S = s.now.S, v = { ...S.v }, find = (n, k) => s.g.doms[n].keys.findIndex(q => T.text(q) === k); v.at = v.at.map(() => 'empty'); v.height = v.height.map(() => 0);
      for (const [[x, y], p] of base) { v.at[find('at', `((${x} ${y}) 0)`)] = p; v.height[find('height', `((${x} ${y}))`)] = 1; }
      const Q = new T.State(v, null, W); Q.hist = Array(60).fill(Q); s.line[0] = { ...s.now, S: Q, me: W }; });
    check('dvonn: what loses touch with the red pieces disappears, and the red one stays in sight', [thing(s, '4,2'), whole(s).length, s.now.result], ['red,White', 1, W]); }
  { const s = session(files['blokus-duo'], 'blokus-duo', []); const pick = (n, k = 0) => { const o = s.view().opts.filter(o => o.cells.length === n)[k]; s.choose(o.id); }, go = k => s.choose(s.geo.cells.findIndex(c => c.label === k));
    pick(1); check('blokus-duo: the first shape covers a starting square', next(s), ['4,4', '9,9']); go('4,4'); pick(1); go('9,9'); pick(1 + 1); const v = s.view().opts.length; s.choose(s.view().opts[0].id); check('blokus-duo: then corner to corner, never side to side', [v, has(s, '5,5', '3,5', '4,5', '5,4')], [2, s.view().sites.map(i => s.geo.cells[i].label).includes('5,5') ? [true, true, false, false] : []]); }
  { const g = make('shogi'), perft = (S, me, d) => d ? g.moves(S, me).reduce((n, [, s]) => { if (d === 1) return n + 1; const U = g.commit(s); return n + perft(U, U.turn, d - 1); }, 0) : 1; check('shogi: move sequences to depth 3', [1, 2, 3].map(d => perft(g.start(), g.starts, d)), [30, 900, 25470]);
    const near = (me, clicks, hand) => late('shogi', [[[4, 0], 'Black :king'], [[4, 8], 'White :king'], [[3, 8], 'White :lance'], [[5, 8], 'White :lance'], [[4, 6], 'Black :gold'], [[0, 2], 'Black :pawn']], me, clicks, fill('', { hand }));
    const h = { 'Black :pawn': 1, 'Black :lance': 1 }, drop = k => next(near(B, [k], h));
    check('shogi: no mate by dropping a pawn, but by a lance', [drop('pawn').includes('4,7'), drop('lance').includes('4,7'), near(B, ['lance', '4,7'], h).now.result], [false, true, B]);
    check('shogi: one pawn in a column, and none on the last row', ['0,4', '1,4', '1,8'].map(k => drop('pawn').includes(k)), [false, true, false]);
    const p = late('shogi', [[[4, 0], 'Black :king'], [[8, 8], 'White :king'], [[0, 5], 'Black :silver'], [[1, 7], 'Black :pawn'], [[0, 6], 'White :tokin']], B); p.choose(p.geo.cells.findIndex(c => c.label === '0,5')); p.choose(p.geo.cells.findIndex(c => c.label === '0,6'));
    check('shogi: promotion is a choice', opts(p).sort(), ['keep', 'promote']); p.choose(p.view().opts.find(o => o.label === 'promote').id); check('shogi: a captured tokin is a pawn again', [thing(p, '0,6'), p.view().state.find(x => x.name === 'hand').values], ['Black promoted-silver', [{ of: [B, ':pawn'], v: '1' }]]);
    const lap = (...m) => [].concat(...Array(3).fill(m)), kings = lap('4,0', '4,1', '4,8', '4,7', '4,1', '4,0', '4,7', '4,8'); check('shogi: the fourth time is a draw', [session(files.shogi, 'shogi', kings.slice(0, -2)).now.result, session(files.shogi, 'shogi', kings).now.result], [null, ':draw']);
    const up = ['0,7', '0,8', 'keep'], chase = [...lap(...up, '8,8', '8,7', '0,8', '0,7', 'keep', '8,7', '8,8')], rook = [[[4, 0], 'Black :king'], [[8, 8], 'White :king'], [[0, 7], 'Black :rook']]; check('shogi: whoever keeps giving check loses', [chase.slice(0, -2), chase].map(c => { const s = late('shogi', rook, B); s.now.S.hist = [s.now.S]; for (const k of c) s.choose(k === 'keep' ? s.view().opts.find(o => o.label === k).id : s.geo.cells.findIndex(q => q.label === k)); return s.now.result; }), [null, W]);
    check('shogi: a pawn on the last row must promote', thing(late('shogi', [[[4, 0], 'Black :king'], [[8, 5], 'White :king'], [[1, 7], 'Black :pawn']], B, ['1,7', '1,8']), '1,8'), 'Black tokin'); }
  { const three = (rest, clauses = '(players Red Green Blue)', move = '(place me empties)', end = 'none') => new T.Session(`(game t3 ${clauses} (board square (rect 3 3)) (state (at (s sites)) empty) ${rest} (move ${move}) (end ${end}))`, libs), run = (s, n) => { for (let i = 0; i < n; i++) { s.think(); s.play(s.moves[0]); } return s.line.map(l => l.me[0]).join(''); }, fails = f => { try { f(); return ''; } catch (e) { return e.message; } };
    check('three players: order of play', [run(three(''), 4), run(three('', '(players Red Green Blue) (first Blue)'), 4)], ['RGBRG', 'BRGBR']);
    const s = three(''); run(s, 4); check('three players: opps, next-player, leaders', ['opps', '(for (p players) (when (= (next-player p) Red) p))', '(size (only (s sites) (theirs? s)))', '(leaders (p players) (size (stones p)))', '(leaders (p opps) (size (stones p)))'].map(e => value(s, e, 'Red')), ['{Blue Green}', '{Blue}', '2', '{Red}', '{Blue Green}']);
    check('three players: opp is refused', fails(() => value(s, 'opp', 'Red')).includes('opp and other do not name one player'), true);
    check('three players: turn-to and again', [run(three('', undefined, '(pick (s empties) (do (put (at s) me) (turn-to (next-player (next-player me)))))'), 4), run(three('(turn-state (n) 0)', undefined, '(pick (s empties) (do (put (at s) me) (put (n) (+ (n) 1)) (if (< (n) 2) (again) (do))))'), 5)], ['RBGRB', 'RRGGBB']);
    check('three players: elimination', run(three('(use elimination)', undefined, '(pick (s empties) (do (put (at s) me) (if (= s (tuple 0 1)) (eliminate me) (do)) pass-on))'), 6), 'RGBRBRB');
    check('three players: shared win, all, one, nobody', ['opps', 'players', '(set me)', '(set)', '(only (p players) true)'].map(e => { const s = three('', undefined, undefined, e); run(s, 1); return s.view().result; }), ['Blue and Green', 'draw', 'Red', 'draw', 'draw']);
    check('three players: wrong clauses', ['(players Red)', '(players Red Red)', '(players Red Blue) (players Red Blue)', '(players Red Blue) (first Black)', '(players Red at)'].map(c => !!fails(() => three('', c))), [true, true, true, true, true]);
    const pal = (name, cells, me, clicks) => { const s = session(files[name], name, []); put(s, cells, me, s.g.doms['out?'] ? { 'out?': s.S0.v['out?'] } : {}); s.reset(); for (const k of clicks) s.choose(s.geo.cells.findIndex(c => c.label === k)); return s; };
    const y = (cells, me, ...c) => pal('yavalath-3', cells, me, c), V = 'White', R = 'Red';
    check('yavalath-3: three in a row puts you out, and play skips you', [y(cs(V, '0,0', '1,0'), V, '2,0').now.me, (s => { s.choose(s.geo.cells.findIndex(c => c.label === '4,0')); s.choose(s.geo.cells.findIndex(c => c.label === '4,-1')); return [s.now.me, s.now.result]; })(y(cs(V, '0,0', '1,0'), V, '2,0'))], [B, [B, null]]);
    check('yavalath-3: four wins, and the last one left wins', [y(cs(V, '0,0', '1,0', '3,0'), V, '2,0').now.result, y([...cs(V, '0,0', '1,0'), ...cs(B, '0,2', '1,2')], V, '2,0', '2,2').now.result], [V, R]);
    check('yavalath-3: stop the next player, or win yourself', [next(y(cs(B, '0,0', '1,0', '3,0'), V)), next(y([...cs(B, '0,0', '1,0', '3,0'), ...cs(V, '0,3', '-1,3', '-3,3')], V)), next(y(cs(R, '0,0', '1,0', '3,0'), V)).length], [['2,0'], ['-2,3', '2,0'], 58]);
    const k = (cells, me, ...c) => pal('triskelion', cells, me, c).now.result, line = (p, y) => cs(p, ...[-4, -3, -2, -1, 0, 1, 2, 3, 4].filter(x => Math.abs(x + y) < 5 && (x || y)).map(x => `${x},${y}`));
    check('triskelion: any stone chain serves the player whose sides it joins', [k(line(B, 0), 'Red', '0,0'), k(line(W, 0), 'Red', '0,0')], ['Red', null]);
    { const f = session(files.triskelion, 'triskelion', '1,2 -3,0 3,-4 -2,3 0,4 2,-1 -2,0 -1,2 0,0 2,-4 0,-3 1,-3 -2,2 -1,-1 -4,4 2,0 0,-4 -3,1 4,-3 3,-3 -2,1 2,-2 0,2 1,0 0,-1 -3,4 -4,2 -1,1 -2,-1 -4,0 0,1 -1,0 3,-1 -1,-2 -1,4 2,-3 1,-2 4,0 3,-2 1,-4 -1,3 -2,4 -1,-3 -2,-2 -3,-1 2,2 -4,3 3,0 2,1 4,-2 -3,3 1,3 1,1 1,-1 4,-1 -3,2 3,1 4,-4 -4,1 0,3'.split(' ')), left = f.geo.cells.findIndex((_, i) => f.view().sites.includes(i)), stuck = [f.ply, f.now.me, f.view().sites.length]; f.choose(left);
      check('triskelion: a stone that serves only the other two is a last resort, and then the next player wins', [stuck, f.now.result], [[60, 'Red', 1], 'Green']); }
    { const q = p => { const f = pal('triskelion', cs(B, '-4,1', '-3,1', '-2,1', '-1,0', '-3,-1', '-2,-1', '-1,-1', '1,0', '2,-1', '3,-1', '4,-1', '1,1', '2,1', '3,1'), p, []); return [f.view().sites.some(i => f.geo.cells[i].label === '0,0'), (f.choose(f.geo.cells.findIndex(c => c.label === '0,0')), f.now.result)]; };
      check('triskelion: a stone that serves Red and Green', ['Red', 'Green', 'Blue'].map(q), [[true, 'Red'], [true, 'Green'], [false, null]]); }
    check('triad: the start', (s => [s.view().count, whole(s).length, s.view().state])(session(files.triad, 'triad', [])), [144, 27, [{ name: 'score', values: ['Red', 'Green', 'Blue'].map(p => ({ of: [p], v: '9' })) }]]);
    const d = pal('triad', [...cs('Red', '0,0', '-4,0'), ...cs('Green', '3,0', '4,-4'), ...cs('Blue', '-2,0')], 'Red', []); check('triad: you must take what you can', [next(d), (d.choose(d.geo.cells.findIndex(c => c.label === '0,0')), next(d)), T.text(d.g.value('most-prey', d.now.S, 'Red'))], [['0,0'], ['-1,0', '2,0'], '1']);
    const e = pal('triad', [...cs('Red', '0,0'), ...cs('Green', '2,0', '4,-4', '-4,4'), ...cs('Blue', '1,1')], 'Red', ['0,0', '1,0']); check('triad: when a player has no pieces left, the most pieces win', [e.now.result, whole(e)], ['Green', ['-4,4 g', '1,0 r', '4,-4 g']]); }
  { // random setups
    const mk = src => { const { modules, games } = T.load([...libs, [src, 'script']]); return new T.Game(games.get('t').body, modules); };
    const G = (setup, rest = '', move = '(place me empties)') => mk(`(game t (board square (rect 3 1)) (state (at (s sites)) empty) ${rest} (setup ${setup}) (move ${move}) (end none))`);
    const tally = (g, n = 6000) => { const c = {}; for (let i = 0; i < n; i++) { const k = g.start().v.at.map(v => T.text(v)[0]).join(''); c[k] = (c[k] || 0) + 1; } return Object.fromEntries(Object.keys(c).sort().map(k => [k, Math.round(c[k] * 12 / n)])); }, thirds = { BWW: 4, WBW: 4, WWB: 4 };
    check('setup: pick, require and either', [tally(G('(place Black empties)')), tally(G('(pick (a sites) (b sites) (do (require (> a b)) (put (at a) Black) (put (at b) White)))')), tally(G('(either (do) (place Black empties) (place White (set (tuple 0 0))))'))], [{ Bee: 4, eBe: 4, eeB: 4 }, { WBe: 4, WeB: 4, eWB: 4 }, { Bee: 1, Wee: 4, eBe: 1, eeB: 1, eee: 4 }]);
    const fill = '(place (if (null? (stones Black)) Black White) empties)'; check('setup: repeat goes on to the end', [tally(G(`(repeat ${fill})`)), tally(G(`(exhaust ${fill})`)), tally(G('(repeat (pick (s sites) (do (require (empty? s)) (put (at s) Black))))'), 300)], [thirds, thirds, { BBB: 12 }]);
    check('setup: after lists every option', tally(G('(if (= (size (after (place Black empties))) 3) (place White (set (tuple 1 0))) (do))'), 50), { eWe: 12 });
    const s = G('(do (place Black empties) (pick (p players) (turn-to p)))'), [c, S] = s.draw(), again = s.start(c), who = new Set(Array.from({ length: 60 }, () => s.start().turn));
    check('setup: the same draw again, and who starts', [T.eq(S, again), S.turn === again.turn, c.length, S.hist.length, S.to, [...who].sort()], [true, true, 2, 1, null, ['Black', 'White']]);
    const fails = f => { try { f(); return null; } catch (e) { return e.message.slice(0, 40); } };
    check('setup: errors', [() => s.start(c.slice(1)), () => s.start([...c, ...c]), () => make('hex-11').start([1]), () => G('none').start()].map(fails), ['these choices do not fit the setup', 'these choices do not fit the setup', 'this game has no setup, so there are no ', 'setup: no starting position was found in']);
    const h = G('(do (put (at (tuple 0 0)) Black) (put (n) 5))', '(turn-state (n) 0) (change setup (do old (put (at (tuple 2 0)) White)))'), S0 = h.start(); check('setup: change and turn-state', [S0.v.at, S0.v.n, h.moves(S0, 'Black')[0][1].v.n], [['Black', 'empty', 'White'], [5], [0]]);
    const at960 = (choices, fen) => { const g = make('chess960'), first = g.start(choices); if (!fen) return [g, first]; const [S] = P(g, fen + ' w - -'); const T2 = new T.State({ ...S.v, 'may-castle': first.v['may-castle'] }, null, 'White'); T2.hist = [first, T2]; return [g, T2]; };
    const count9 = (g, S, me, d) => { const ms = g.moves(S, me); return d === 1 ? ms.length : ms.reduce((n, [, s]) => n + count9(g, g.commit(s), g.next(s, me), d - 1), 0); };
    { const [g, S] = at960([2, 5, 3, 1, 6]), chess = make('chess').start(); check('chess960: one of the setups is that of chess', [S.v.at.every((v, i) => v === chess.v.at[i]), [1, 2, 3].map(d => count9(g, S, 'White', d))], [true, [20, 400, 8902]]); }
    { const [g, S] = at960([0, 3, 1, 2, 4], 'bqnb1rkr/pp3ppp/3ppn2/2p5/5P2/P2P4/NPP1P1PP/BQ1BNRKR'); check('chess960 perft, king between two rooks', [1, 2, 3].map(d => count9(g, S, 'White', d)), [21, 528, 12189]); }
    const r = session(files.chess960, 'chess960', []), first = r.S0; r.random(); r.random(); r.go(0); const kept = r.now.S === first; r.random(); r.redraw(); check('restart keeps the setup, a new setup starts again', [kept, r.S0 !== first, r.ply, r.line.length, r.info().random, session(files.chess, 'chess', []).info().random], [true, true, 0, 1, true, false]);
    const q = session(files.strands, 'strands', []), num = i => q.now.S.v.number[i], open = () => [...q.offer().sites].map(num); const o = open(); q.choose([...q.offer().sites][0]); const w = q.now.me; q.choose([...q.offer().sites].find(i => num(i) === 4)); const f = open();
    check('strands: Black covers a 2, then up to that many of one number', [o.every(n => n === 2), w, f.every(n => n === 4) && f.length > 1, q.view().opts.map(x => x.label), q.now.me], [true, 'White', true, ['done'], 'White']); }
  { // six old games; whole games were compared with João's pages when they were added
    const cs = (v, ...l) => l.map(c => [c.split(',').map(Number), v]), after = (...a) => { const s = late(...a); return s.now.result; }, can = (s, from) => { s.think(); return s.moves.filter(m => s.geo.cells[m.tok[0]].label === from).map(m => m.tok.slice(1).map(t => s.geo.cells[t].label).join('>')).sort(); };
    const fox = late('fox-and-geese', [...cs(B, '3,3'), ...cs(W, '3,4', '4,4', '0,2', '6,4', '1,2')], B);
    check('fox and geese: jumps may go on, or stop', can(fox, '3,3').filter(m => m.startsWith('3,5')), ['3,5', '3,5>5,3']);
    check('fox and geese: a fox that cannot move has lost', after('fox-and-geese', [...cs(B, '3,6'), ...cs(W, '2,6', '4,6', '3,5', '2,5', '4,5', '2,4', '3,4', '4,3')], W, ['4,3', '4,4']), W);
    check('awithlaknannai: capturing is compulsory and goes on', (s => [can(s, '10,0'), can(s, '2,0')])(late('awithlaknannai', [...cs(B, '10,0', '2,0'), ...cs(W, '12,0', '15,1', '16,0', '20,-1')], B)), [['14,0>18,0'], []]);
    check('konane: several jumps, but in one direction', can(late('konane', [...cs(B, '0,0', '9,9'), ...cs(W, '1,0', '3,0', '2,1')], B), '0,0'), ['2,0', '4,0']);
    const king = (...at) => [[at, 'White :king']];
    check('hnefatafl: two warriors catch the king, but not next to his throne', [after('hnefatafl', [...king(2, 5), ...cs(B, '1,5', '3,8')], B, ['3,8', '3,5']), after('hnefatafl', [...king(4, 5), ...cs(B, '4,4', '4,8', '0,0')], B, ['4,8', '4,6'])], [B, null]);
    check('hnefatafl: a corner is an escape', after('hnefatafl', [...king(0, 5), ...cs(B, '5,8')], W, ['0,5', '0,0']), W);
    const kings = [[[4, 0], 'Black :king'], [[3, 9], 'White :king']];
    check('xiangqi: a cannon takes over exactly one piece', can(late('xiangqi', [...kings, [[0, 0], 'Black :cannon'], [[0, 3], 'Black :pawn'], [[0, 6], 'White :pawn'], [[0, 8], 'White :rook']], B), '0,0'), ['0,1', '0,2', '0,6', '1,0', '2,0', '3,0']);
    check('xiangqi: a king may not step in front of the other', can(late('xiangqi', kings, B), '4,0'), ['4,1', '5,0']);
  }
}
if (on('reference')) { // every example in the reference runs; --write stores the results that the page shows
  const file = root + '/docs/reference.txt', lines = get(file).split('\n'), out = []; let n = 0, wrong = 0;
  const clauses = ['(state (at (s sites)) empty)', '(move (place me empties))', '(end none)'];
  const game = (body, uses = '') => `(game t ${/\((board|use \((?:ring|wheel))/.test(body) ? '' : '(board square (rect 3 3))'} ${uses} ${body}\n ${clauses.filter(c => !body.includes(c.split(' ')[0] + (c.startsWith('(state') ? ' (at' : ''))).join(' ')})`;
  const s = new T.Session(game('(state (at (s sites)) (cond ((in? s (set (tuple 0 0) (tuple 1 0))) Black) ((= s (tuple 1 1)) White) (true empty)))', '(use connection) (use enclosure) (use territory) (use lines) (use crossing)'), libs);
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i], kind = l[0]; if (kind === '=' && l[1] === ' ') continue; out.push(l); if (!'>!+*'.includes(kind) || l[1] !== ' ') continue;
    try {
      n++;
      if (kind === '>') { const r = '= ' + T.text(s.g.value(l.slice(2), s.S0, 'Black')); out.push(r); if (lines[i + 1] !== r) { wrong++; if (!process.argv.includes('--write')) console.log('FAIL', l, r, 'reference says', lines[i + 1]); } continue; }
      const block = [l.slice(2)]; while (lines[i + 1].startsWith(kind + ' ')) { block.push(lines[++i].slice(2)); out.push(lines[i]); }
      const text = block.join('\n'), x = new T.Session(kind === '*' ? text : kind === '+' ? game(text) : game(`(state (passes) 0) (state (at (s sites)) (if (= s (tuple 0 0)) Black empty)) (move ${text})`), libs);
      if (!x.view().count) throw new Error('no legal moves');
    } catch (e) { wrong++; console.log('FAIL', l, e.message); }
  }
  if (process.argv.includes('--write')) fs.writeFileSync(file, out.join('\n')); else check(`${n} reference examples run as shown`, wrong, 0);
}
if (on('speed')) for (const [n, src, plies] of [['go-9', files['go-9'], 60], ['go-19', files['go-9'].replace('go-9', 'go-19').replace('(rect 9 9)', '(rect 19 19)'), 60], ['amazons', files['amazons'], 10], ['havannah', files['havannah'], 30], ['score-four', files['score-four'], 30], ['towers', files['towers'], 30], ['gomoku', files['gomoku'], 40], ['pente', files['pente'], 60], ['lines-of-action', files['lines-of-action'], 60], ['epaminondas', files['epaminondas'], 60], ['emergo', files['emergo'], 80], ['chess', files['chess'], 60], ['court', files['court'], 80], ['fanorona', files['fanorona'], 60], ['seega', files['seega'], 60], ['halma', files['halma'], 80], ['bashni', files['bashni'], 80], ['dameo', files['dameo'], 60], ['tanbo', files['tanbo'], 100], ['dots-and-boxes', files['dots-and-boxes'], 60], ...['quax', 'connect6', 'nex', 'yavalath', 'iqishiqi', 'oust', 'product', 'symple', 'murus-gallicus', 'ayu', 'linage', 'asli', 'advanced-slither'].map(n => [n, files[n], 60]), ...['akimbo', 'scaffold', 'root-bound', 'meridians', 'sunspot', 'bitesize', 'lielow', 'mimic', 'sentinel', 'spora', 'cul-de-sac', 'tumbleweed', 'trike', 'mattock', 'cubeo', 'blooms', 'rampart', 'catchup', 'veletas', 'cannon', 'nonaga', 'urbino', 'ponte-del-diavolo', 'twixt', 'abalone', 'focus', 'irensei', 'gomoku-ninuki', 'oware', 'dvonn', 'gipf', 'yinsh', 'zertz', 'quarto', 'blokus-duo', 'shogi', 'triskelion', 'triad', 'yavalath-3'].map(n => [n, files[n], 80])]) {
  const s = new T.Session(src, libs, n); let worst = 0; for (let i = 0; i < plies; i++) { const t = performance.now(); if (!s.random()) break; worst = Math.max(worst, performance.now() - t); }
  console.log(`     ${n}: slowest of ${s.ply} random turns ${worst.toFixed(0)} ms`);
}
console.log('FAILURES:', bad); process.exit(bad ? 1 : 0);
