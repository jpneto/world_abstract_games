// Finds the interpreter and the libraries of the project: the folder board-language/, two levels above this guide.
'use strict';
const path = require('path'), fs = require('fs');
const root = process.env.TABULA || path.join(__dirname, '..', '..', '..');
const T = require(path.join(root, 'engine', 'tabula.js')), lib = require(path.join(root, 'engine', 'library.js'));
const guide = path.join(__dirname, '..');
const read = f => fs.readFileSync(f, 'utf8');
// A position: { game | src, name, rows + legend, at: { "x y": value }, moves: ["(0 0)", ...], me, later: not the first turn }
const value = (g, text) => g.value(text);
function open(p) {
  const src = p.game ? lib.games[p.game] : p.src, s = new T.Session(src, lib.libs, p.name || p.game), g = s.g;
  let S = s.S0;
  if (p.rows || p.at) {
    const at = S.v.at.slice(), map = g.doms.at.map, put = (site, v) => { const i = map.get(site); if (i === undefined) throw new Error('no such place ' + T.text(site)); at[i] = v; };
    if (p.rows) p.rows.forEach((row, i) => row.trim().split(/\s+/).forEach((c, x) => put(T.tup([x, p.rows.length - 1 - i]), { '.': 'empty', b: 'Black', w: 'White', ...Object.fromEntries(Object.entries(p.legend || {}).map(([k, t]) => [k, value(g, t)])) }[c])));
    if (p.at) for (const [k, t] of Object.entries(p.at)) put(value(g, k.startsWith('(') || k.startsWith(':') ? k : `(tuple ${k})`), value(g, t));
    S = new T.State({ ...S.v, at }, null, p.me || S.turn); S.hist = p.later ? [s.S0, S] : [S];
    s.line = [{ S, me: S.turn, label: null, marks: [], result: null }]; s.S0 = S; s.ply = 0; s.reset();
  }
  for (const m of p.moves || []) if (!s.say(m)) throw new Error(`illegal move ${m} in ${p.name || p.game}; there are ${[...s.named().keys()].slice(0, 12).join(', ')}`);
  return { s, g, S: s.now.S, me: s.now.me };
}
module.exports = { T, lib, root, guide, read, open };
