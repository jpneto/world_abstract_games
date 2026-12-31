// Draws the boards of the guide as TikZ pictures in figures/, from positions that the interpreter has worked out.
'use strict';
const fs = require('fs'), path = require('path'), { T, guide, open } = require('./engine.js'), positions = require('./positions.js');
const n = v => +v.toFixed(3), COLOURS = { Black: 'black!88', White: 'white', Red: 'BrickRed', Green: 'ForestGreen', Blue: 'RoyalBlue' };
function draw(id, o) {
  const p = typeof o.position === 'string' ? positions[o.position] : o.position, { s, S } = open(p), info = s.info(), { cells, sites, kind } = s.geo;
  const look = o.look || info.look, out = [], key = i => T.text(sites[i]).replace(/[()]/g, ''), find = k => { const i = sites.findIndex((_, j) => key(j) === k); if (i < 0) throw new Error(`${id}: no site ${k}`); return i; };
  const put = l => out.push('  ' + l), xy = i => `(${n(cells[i].x)},${n(cells[i].y)})`, shade = Object.fromEntries((o.shade || []).map(k => [find(k), 'shadeA']).concat((o.shade2 || []).map(k => [find(k), 'shadeB'])));
  const shown = i => info.used[i], poly = (c, f = 1) => c.poly.map(([a, b]) => `(${n(c.x + a * f)},${n(c.y + b * f)})`).join(' -- ') + ' -- cycle';
  if (look === 'dots') {
    cells.forEach((c, i) => { const part = info.parts[i], v = S.v.at[s.g.doms.at.map.get(sites[i])];
      if (part === 'box' && v !== 'empty') put(`\\fill[${v === 'Black' ? 'black!25' : 'markred!25'}] (${c.x - .9},${c.y - .9}) rectangle (${c.x + .9},${c.y + .9}); \\node at ${xy(i)} {\\sffamily ${v}};`);
      if (part === 'across') put(`\\draw[${v !== 'empty' ? 'line width=2.2pt,black!80' : 'dotted,black!45'}] (${c.x - 1},${c.y}) -- (${c.x + 1},${c.y});`);
      if (part === 'up') put(`\\draw[${v !== 'empty' ? 'line width=2.2pt,black!80' : 'dotted,black!45'}] (${c.x},${c.y - 1}) -- (${c.x},${c.y + 1});`); });
    cells.forEach((c, i) => { if (info.parts[i] === 'dot') put(`\\fill ${xy(i)} circle (0.13);`); });
  } else if (look === 'points' || kind === 'graph') {
    if (kind !== 'graph') { const xs = cells.map(c => c.x), ys = cells.map(c => c.y); put(`\\fill[boardfill] (${Math.min(...xs) - .6},${Math.min(...ys) - .6}) rectangle (${Math.max(...xs) + .6},${Math.max(...ys) + .6});`); }
    if (info.lines) for (const [i, j] of info.lines) put(`\\draw[boardline,line width=.5pt] ${xy(i)} -- ${xy(j)};`);
    else cells.forEach((c, i) => { for (const j of c.adj) if (i < j || !cells[j].adj.includes(i)) put(`\\draw[boardline,line width=.5pt] ${xy(i)} -- ${xy(j)};`); });
    cells.forEach((c, i) => { if (shade[i]) put(`\\fill[${shade[i]}] ${xy(i)} circle (0.3);`); else if (kind === 'graph') put(`\\fill[boardfill,draw=boardline] ${xy(i)} circle (0.27);`); });
  } else cells.forEach((c, i) => { if (shown(i)) put(`\\fill[${shade[i] || (look === 'checkered' && c.parity === 0 ? 'boarddark' : 'boardfill')},draw=boardline,line width=.4pt] ${poly(c)};`); });
  if (info.goals && o.goals !== false) for (const { owner, sites: list } of info.goals) for (const i of list) {       // a thick line along the sides that a player must join
    const c = cells[i], mates = new Set(list), cx = cells.reduce((a, b) => a + b.x, 0) / cells.length, cy = cells.reduce((a, b) => a + b.y, 0) / cells.length;
    c.poly.forEach(([a, b], k) => { const [d, e] = c.poly[(k + 1) % c.poly.length], mx = c.x + a + d, my = c.y + b + e;
      const next = cells.some((q, j) => j !== i && Math.hypot(q.x - mx, q.y - my) < .01); if (next) return;
      const side = list.map(j => cells[j]), flat = side.every(q => Math.abs(q.y - side[0].y) < .01), out = flat ? Math.sign(b + e) === Math.sign(c.y - cy) && Math.abs(b + e) > .3 : Math.sign(a + d) === Math.sign(c.x - (cx + (c.y - cy) / Math.sqrt(3))) && Math.abs(a + d) > .3;
      if (out) put(`\\draw[line width=2.4pt,line cap=round,${owner === 'Black' ? 'black' : 'white'}${owner === 'White' ? ',preaction={draw=black!60,line width=3.4pt}' : ''}] (${n(c.x + a)},${n(c.y + b)}) -- (${n(c.x + d)},${n(c.y + e)});`); });
  }
  if (S && look !== 'dots') s.contents(S).forEach((q, i) => {
    q.main.forEach(it => {
      const v = cells[i];
      if (it.n !== undefined) return put(`\\node at ${xy(i)} {\\sffamily ${it.n}};`);
      if (it.k === 'stone' || it.k === 'blue') return put(`\\fill[${it.k === 'blue' ? 'RoyalBlue!75' : 'markred!75'},draw=black,line width=.5pt] ${xy(i)} circle (${it.k === 'blue' ? .24 : .38});`);
      if (!it.p) return put(it.k === 'arrow' ? `\\draw[markred,line width=1.6pt] (${n(v.x - .2)},${n(v.y - .2)}) -- (${n(v.x + .2)},${n(v.y + .2)}) (${n(v.x - .2)},${n(v.y + .2)}) -- (${n(v.x + .2)},${n(v.y - .2)});` : `\\node at ${xy(i)} {\\sffamily ${it.k}};`);
      if (o.chess) return put(`\\node at ${xy(i)} {${o.chess(it)}};`);
      put(`\\fill[${COLOURS[it.p] || 'black!35'},draw=black,line width=.5pt] ${xy(i)} circle (${kind === 'tri' ? .3 : it.k === 'seed' ? .2 : .38});`);
      if (it.k && it.k !== 'man' && it.k !== 'seed') put(`\\node[${it.p === 'White' ? 'black' : 'white'}] at ${xy(i)} {\\sffamily\\small ${it.k.length > 2 ? it.k[0].toUpperCase() : it.k}};`);
    });
  });
  const onTop = s.contents(S).map(q => q.main[0]);       // coordinates give way to kinds, and are white on black stones
  if (o.coords) cells.forEach((c, i) => { if (shown(i) && !(onTop[i] && onTop[i].k && onTop[i].k !== 'man')) put(`\\node[text=${onTop[i] && onTop[i].p === 'Black' ? 'white' : 'ink!80'}] at ${xy(i)} {\\fontsize{${o.coords}}{${o.coords}}\\selectfont\\sffamily ${key(i).replace(/-/g, '--')}};`); });
  for (const [k, t] of Object.entries(o.text || {})) put(`\\node[text=${o.ink || 'ink'}] at ${xy(find(k))} {\\sffamily ${t}};`);
  for (const k of o.ring || []) put(`\\draw[markred,line width=1.3pt] ${xy(find(k))} circle (0.44);`);
  for (const k of o.dot || []) put(`\\fill[markred] ${xy(find(k))} circle (0.1);`);
  for (const [a, b] of o.arrows || []) put(`\\draw[-{Stealth[length=2.4mm]},accent,line width=1.3pt,shorten <=2.5mm,shorten >=1mm] ${xy(find(a))} -- ${xy(find(b))};`);
  fs.writeFileSync(path.join(guide, 'figures', id + '.tex'), `% made by tools/figures.js\n\\begin{tikzpicture}[scale=${o.scale || .7},line join=round]\n${out.join('\n')}\n\\end{tikzpicture}%\n`);
}
const empty = (board, extra = '') => ({ src: `(game t (board ${board}) (state (at (s sites)) empty) (move (place me empties)) (end none) ${extra})` });
const mid = n => n >= 2 && n <= 4, xy = (n, ok) => [...Array(n * n)].map((_, i) => [i % n, i / n | 0]).filter(([x, y]) => ok(x, y)).map(p => p.join(' '));
const glyph = { king: 'King', queen: 'Queen', rook: 'Rook', bishop: 'Bishop', knight: 'Knight', pawn: 'Pawn' };
const F = {
  title: { position: { src: '(game hex-7 (use hex-11) (change board hex (rhombus 7)))', name: 'hex-7', at: { '3 6': 'Black', '3 5': 'Black', '3 4': 'Black', '4 3': 'Black', '4 2': 'Black', '5 1': 'Black', '5 0': 'Black', '0 5': 'White', '1 5': 'White', '2 4': 'White', '2 3': 'White', '3 3': 'White', '4 4': 'White', '5 2': 'White', '6 1': 'White', '3 2': 'White' } }, scale: .95 },
  'ttt-coordinates': { position: 'empty3', look: 'cells', coords: 11, scale: 1.05 },
  'ttt-won': { position: 'tictactoe', look: 'cells', scale: 1.05 },
  demo: { position: 'demo', look: 'cells', scale: 1.05 },
  directions: { position: empty('square (rect 3 3)'), look: 'cells', scale: 1.15, dot: ['1 1'], arrows: [['1 1', '1 2'], ['1 1', '2 1'], ['1 1', '1 0'], ['1 1', '0 1'], ['1 1', '2 2'], ['1 1', '0 0'], ['1 1', '2 0'], ['1 1', '0 2']] },
  row: { position: 'row', look: 'points', scale: .75, ring: ['1 2'], arrows: [['1 2', '4 2']] },
  'pente-before': { position: 'pente', look: 'points', ring: ['3 2'] },
  'pente-after': { position: 'pente2', look: 'points' },
  'break-start': { position: 'breakthrough', look: 'checkered', scale: .6 },
  'break-targets': { position: 'breakmid', look: 'checkered', scale: .8, ring: ['3 3'], shade: ['2 4', '3 4', '4 4'], arrows: [['3 3', '2 4'], ['3 3', '3 4'], ['3 3', '4 4']] },
  amazons: { position: 'amazons', look: 'checkered', scale: .8, ring: ['2 2'], shade: '0 2/1 2/3 2/4 2/2 0/2 1/2 3/2 4/2 5/1 1/3 3/4 4/1 3/0 4'.split('/') },
  'reversi-before': { position: 'reversi', look: 'cells', scale: .58, ring: ['2 2'], dot: ['3 3'] },
  'reversi-after': { position: 'reversi1', look: 'cells', scale: .58 },
  'hex-coordinates': { position: 'hexempty', coords: 9, scale: .95 },
  'hex-flood': { position: 'hex', scale: .95, text: { '1 4': '0', '1 3': '1', '2 2': '2', '2 1': '3' }, ink: 'white' },
  'hav-ring': { position: 'ring', scale: .42 }, 'hav-bridge': { position: 'bridge', scale: .42 }, 'hav-fork': { position: 'fork', scale: .42 },
  'go-before': { position: 'go', look: 'points', scale: .8, ring: ['3 2'] }, 'go-after': { position: 'go2', look: 'points', scale: .8 },
  'ko-before': { position: 'ko', look: 'points', scale: .8, ring: ['1 2'] }, 'ko-after': { position: 'ko2', look: 'points', scale: .8, ring: ['2 2'] },
  territory: { position: 'territory', look: 'points', scale: .8, shade: '0 2/0 3/0 4/0 0/1 0/2 0'.split('/'), shade2: '3 4/4 4/3 3/4 3'.split('/') },
  checkers: { position: 'checkers', look: 'checkered', scale: .68, arrows: [['1 1', '3 3'], ['3 3', '5 5'], ['5 5', '7 7']] },
  'dots-before': { position: 'dots', scale: .55 }, 'dots-after': { position: 'dots2', scale: .55 },
  'b-square': { position: empty('square (rect 5 4)'), look: 'cells', coords: 6, scale: .72 },
  'b-cut': { position: empty('square (cut-rect 6 6 2)'), look: 'cells', coords: 6, scale: .62 },
  'b-alquerque': { position: empty('alquerque (rect 5 5)'), look: 'points', scale: .8 },
  'b-rhombus': { position: empty('hex (rhombus 4)'), coords: 6, scale: .72 },
  'b-hexagon': { position: empty('hex (hexagon 3)'), coords: 6, scale: .78 },
  'b-triangle': { position: empty('hex (triangle 5)'), coords: 6, scale: .78 },
  'b-brick': { position: empty('hex (brick 5 4)'), coords: 6, scale: .72 },
  'b-long': { position: empty('hex (long-hexagon 2 3)'), coords: 6, scale: .78 },
  'b-wide': { position: empty('hex (wide-hexagon 5 2)'), coords: 6, scale: .72 },
  'b-tri': { position: empty('tri (rhombus 3)'), coords: 6, scale: .62 },
  'b-octagon': { position: empty('octagon-square (rect 3 3)'), coords: 6, scale: .85 },
  'b-cairo': { position: empty('cairo (rect 3 3)'), coords: 6, scale: .72 },
  'b-pentagon': { position: empty('pentagonal (pentagon 4)'), coords: 6, scale: .6 },
  wheel: { position: 'wheel', coords: 6, scale: .8 },
  oust: { position: 'oust', scale: .66, coords: 6, ring: ['1 -1'] }, oust2: { position: 'oust2', scale: .66 },
  product: { position: 'product', scale: .85, coords: 7, ring: ['0 0'] }, product2: { position: 'product2', scale: .85 },
  trike: { position: 'trike', scale: .72, coords: 6, ring: ['1 4'], shade: '0 4/0 5/1 3/1 5/2 3/2 4'.split('/') }, trike2: { position: 'trike2', scale: .72, ring: ['1 3'], shade: '0 3/0 4/1 2/1 4/2 2/2 3/1 3'.split('/') },
  tumbleweed: { position: 'tumbleweed', scale: .8, coords: 7, ring: ['-1 1'] },
  epaminondas: { position: 'epaminondas', look: 'checkered', scale: .74, coords: 6, arrows: [['4 2', '6 2']] }, epaminondas2: { position: 'epaminondas2', look: 'checkered', scale: .74 },
  acc: { position: 'acc', scale: .85, coords: 8, arrows: [['0 0', '-1 0'], ['1 0', '0 0']] }, acc2: { position: 'acc2', scale: .85 },
  set: { position: 'set', scale: .74, look: 'cells' }, set2: { position: 'set2', scale: .74, look: 'cells' },
  out: { position: 'out', scale: .74, look: 'cells', coords: 6, arrows: [['6 1', '4 1']] }, out2: { position: 'out2', scale: .74, look: 'cells' },
  grow: { position: 'grow', scale: .74, look: 'cells', coords: 6, ring: ['3 4'] }, grow2: { position: 'grow2', scale: .74, look: 'cells', shade: ['0 3', '1 2', '1 4', '2 3'] },
  agros: { position: 'agros', scale: .85, look: 'cells', coords: 6, arrows: [['1 1', '3 1']] }, agros2: { position: 'agros2', scale: .85, look: 'cells' },
  blue: { position: 'blue', scale: .86, coords: 5, ring: ['3 2'] }, blue2: { position: 'blue2', scale: .86 },
  loa: { position: 'loa', look: 'checkered', scale: .8, coords: 7, ring: ['3 4'], arrows: [['3 4', '6 4'], ['3 4', '6 7'], ['3 4', '0 1']] },
  'cross-shape': { position: empty('square (rect 7 7)'), look: 'cells', coords: 7, scale: .68, shade: xy(7, (x, y) => mid(x)), shade2: xy(7, (x, y) => !mid(x) && mid(y)) },
  'cross-lines': { position: { src: '(game c (use fox-and-geese) (change (at s) empty))', name: 'c' }, look: 'points', scale: .78 },
  'serpents-small': { position: { src: '(game s (use awithlaknannai) (change outer-points 6) (change (at p) empty))', name: 's' }, scale: 1.75, coords: 6.5, shade: ['4 0'], arrows: ['2 0', '6 0', '3 1', '5 1', '3 -1', '5 -1'].map(k => ['4 0', k]) },
  'serpents-start': { position: 'serpents', scale: .8 },
  'cross-start': { position: 'cross', look: 'points', scale: .78 },
  chess: { position: 'chess', look: 'checkered', scale: .66, chess: it => `\\${it.p}${glyph[it.k]}Piece`, ring: ['4 4'], arrows: [['4 4', '3 5']] },
};
if (require.main === module) { fs.mkdirSync(path.join(guide, 'figures'), { recursive: true }); for (const [id, o] of Object.entries(F)) if (!process.argv[2] || id.includes(process.argv[2])) try { draw(id, o); } catch (e) { console.log(id, e.message); process.exitCode = 1; } }
