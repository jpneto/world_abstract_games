// Plays the games of this guide in Ludii and in Tabula at the same time: node compare.js job ...   (jobs are in compare-jobs.js)
// In every position of some random games the set of all positions that a move leads to must be the same in both systems.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = process.env.TABULA || path.join(__dirname, '..', '..', '..'), T = require(path.join(root, 'engine', 'tabula.js')), lib = require(path.join(root, 'engine', 'library.js'));
const jobs = require('./compare-jobs.js'), want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(jobs), games = path.join(__dirname, '..', 'games');
const tmp = '/tmp/compare' + process.pid;
fs.writeFileSync(tmp + '.json', JSON.stringify(want.map(n => ({ op: 'trace', games: 3, seed: 7, ...jobs[n], ...JSON.parse(process.env.JOB || '{}'), lud: (jobs[n].edit || (s => s))(fs.readFileSync(path.join(games, (jobs[n].lud || n) + '.lud'), 'utf8')) }))));
cp.execFileSync('sh', [process.env.LUDII_RUN || path.join(__dirname, 'run.sh'), tmp + '.json', tmp + '.out'], { stdio: 'inherit' });
const all = JSON.parse(fs.readFileSync(tmp + '.out', 'utf8'));
// where each Ludii site is in Tabula: the pictures of both boards are laid over each other, turned and mirrored until all sites meet
function maps(a, b) {
  const norm = p => { const mx = p.reduce((s, q) => s + q[0], 0) / p.length, my = p.reduce((s, q) => s + q[1], 0) / p.length; let r = 0; for (const q of p) r = Math.max(r, Math.hypot(q[0] - mx, q[1] - my)); return p.map(q => [(q[0] - mx) / r, (q[1] - my) / r]); };
  const A = norm(a), B = norm(b), out = [];
  for (const flip of [1, -1]) for (let k = 0; k < 24; k++) { const t = k * Math.PI / 12, c = Math.cos(t), s = Math.sin(t);
    const m = A.map(([x, y]) => { x *= flip; const X = x * c - y * s, Y = x * s + y * c; let best = -1, d = .02; B.forEach((q, i) => { const e = Math.hypot(q[0] - X, q[1] - Y); if (e < d) { d = e; best = i; } }); return best; });
    if (!m.includes(-1) && new Set(m).size === m.length) out.push(m); }
  return out;
}
let bad = 0;
want.forEach((n, w) => {
  const j = { ...jobs[n], ...JSON.parse(process.env.JOB || '{}') }, r = all[w]; if (r.error) { console.log(n, 'ERROR', r.error, r.trace.slice(0, 400)); bad++; return; }
  const s = new T.Session(j.src || lib.games[j.tabula || n], lib.libs, j.name || (j.src ? undefined : j.tabula || n)), g = s.g, P = j.players || g.players, geo = s.geo, board = j.graph ? [...r.board.Edge, ...r.board.Cell, ...r.board.Vertex] : r.board[r.board.use];
  const tab = S => { const o = {}; s.contents(S).forEach((q, i) => { const m = q.main.filter(x => !j.ignore || !j.ignore(x)).map(x => x.n !== undefined ? 'n' + x.n : (j.plain ? '' : x.p || '') + ':' + (x.k && x.k !== 'man' ? x.k : '')); if (m.length && m.join() !== 'n0') o[i] = m.join('+'); }); if (j.extra) j.extra(S, g, o); return o; };
  const key = o => Object.keys(o).map(Number).sort((a, b) => a - b).map(i => i + '=' + o[i]).join(' ');
  const xs = board.map(e => j.ludxy ? j.ludxy(e) : e.xy), ms = j.map ? [j.map(board, geo)] : maps(xs, geo.cells.map(c => [c.x, c.y]));
  if (!ms.length) { console.log(n, 'boards do not match', xs.length, geo.cells.length); bad++; return; }
  const ludii = (at, m) => { const o = {}; for (const [i, st] of Object.entries(at)) { if (/^V/.test(i)) continue; const v = (j.piece ? j.piece(st, P) : st.map(x => (P[x.who - 1] || '') + ':' + ((j.kinds || {})[x.what] || '')).join('+')); if (v) o[m[i[0] === 'C' ? r.board.Edge.length + +i.slice(1) : i]] = v; } return key(o); };
  const res = x => x === null ? '-' : x === ':draw' || T.text(x) === ':draw' ? 'draw' : P.includes(x) ? 'P' + (P.indexOf(x) + 1) : T.text(x);
  const nexts = (S, me) => { const o = new Map(); for (const [, q] of g.moves(S, me)) { const result = res(g.result(q, me)), C = g.commit(q), k = key(tab(q)) + ' | ' + (result === '-' ? C.turn : result); if (!o.has(k)) o.set(k, C); } return o; };
  let far = [-1, ''], fail = null, plies = 0, moves = 0, m0 = null, ended = 0;
  outer: for (const m of ms) { fail = null; plies = moves = ended = 0;
    for (const game of r.games) { let S = s.S0;
      for (let i = 0; i < game.length; i++) { const p = game[i];
        if (p.result !== '-') { ended++; break; }
        const there = nexts(S, S.turn), here = new Map(p.next.map(q => [ludii(q.at, m) + ' | ' + (q.result === '-' ? P[q.me - 1] : q.result), q]));
        if (ludii(p.at, m) !== key(tab(S))) { fail = `position ${i} differs\n  L ${ludii(p.at, m)}\n  T ${key(tab(S))}`; break; }
        if (j.passes && p.next.length === 1 && p.next[0].name === 'Pass' && !there.size) { ended++; break; }
        if (p.full) { const x = [...here.keys()].filter(k => !there.has(k)), y = [...there.keys()].filter(k => !here.has(k)); const ok = j.lenient && j.lenient(x, y) || j.late && x.length === y.length && x.every(k => !/ \| (P\d|draw)$/.test(k) && y.some(q => q.replace(/ \| [^|]*$/, '') === k.replace(/ \| [^|]*$/, '') && / \| (P\d|draw)$/.test(q)));
          if ((x.length || y.length) && !ok) { fail = `after ${i} moves (${game.slice(0, i).map(q => q.played).slice(-3)}), ${here.size} against ${there.size}\n  before ${ludii(p.at, m)} | ${P[p.me - 1]}\n  only Ludii  (${x.length}) ${x[0]} by ${x[0] && here.get(x[0]).name}\n  only Tabula (${y.length}) ${y[0]}`; break; } moves += here.size; }
        plies++; const q = game[i + 1]; if (!q) break;
        const k = ludii(q.at, m) + ' | ' + (q.result === '-' ? P[q.me - 1] : q.result); if (!there.has(k) && j.late) {            // Ludii ends this game after both have passed; the result must be the same
          const end = [...there.keys()].find(q => q.replace(/ \| [^|]*$/, '') === k.replace(/ \| [^|]*$/, '')), last = game[game.length - 1].result;
          if (end && last === end.replace(/.* \| /, '')) { ended++; break; } fail = `lost after ${i}: ${end} against ${last}`; break; }
        if (!there.has(k)) { if (j.lenient && there.has(k.replace(/ \| .*/, ' | draw'))) { ended++; break; } if (q.result === 'draw' && j.lenient) { ended++; break; } fail = `lost after ${i}: ${q.result} for ${P[q.me - 1]} after ${p.played}\n  ${k}\n  ${[...there.keys()][0]}`; break; } S = there.get(k); }
      if (fail) break; }
    if (!fail) { m0 = m; break outer; } if (plies > far[0]) far = [plies, fail]; }
  if (fail) fail = far[1];
  if (fail) { bad++; console.log(`${n}: DIFFERENT (${ms.length} maps) ${fail}`); } else console.log(`${n}: the same, ${r.games.length} games (${ended} finished), ${plies} positions, ${moves} moves`);
});
process.exit(bad ? 1 : 0);
