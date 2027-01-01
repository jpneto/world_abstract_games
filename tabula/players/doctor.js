// The game doctor on the command line: what the button Examine of the IDE does, for one game or many.
//   node players/doctor.js hex-11 breakthrough my-game.tbl [games=20] [depth=10] [ms=100] [threads=4] [player=players/general.wasm] [change="board-size 9->board-size 13"] [json=out.json]
// depth: further games in which one player has a quarter of the time of the other. json: keeps all games, to look at them later.
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const T = require(root + '/engine/tabula.js'), P = require(root + '/engine/player.js'), D = require(root + '/engine/doctor.js'), { games, libs } = require(root + '/engine/library.js');

function script(name, change) {                   // -> [the text, the name of the game]
  let src = games[name]; if (!src && fs.existsSync(name)) src = fs.readFileSync(name, 'utf8'); if (!src) throw new Error(`there is no game ${name}`);
  for (const c of change ? change.split(';') : []) { const [from, to] = c.split('->'); if (to === undefined || !src.includes(from)) throw new Error(`the script of ${name} has no ${from}`); src = src.replace(from, to); }
  return [src, games[name] ? name : undefined];
}
async function work({ name, change, player, ms }) {
  const [src, game] = script(name, change), s = new T.Session(src, libs, game); s.think();
  const about = { name: s.name, players: s.g.players, sites: s.geo.cells.length, moves: s.moves.length, source: [...libs.map(l => l[0]), src].join('\n') }, bots = [];
  const open = async () => { const p = await P.Player.open(fs.readFileSync(player)); p.load(about); return p; };
  parentPort.on('message', async strong => { while (bots.length < (strong === undefined ? 1 : 2)) bots.push(await open()); parentPort.postMessage(P.examined(T, s, bots, ms, strong)); }); parentPort.postMessage(null);
}
async function main() {
  const all = process.argv.slice(2), names = all.filter(a => !/^(games|depth|ms|threads|player|change|json)=/.test(a)), opt = { games: 20, depth: 10, ms: 100, threads: 4, player: path.join(__dirname, 'general.wasm'), change: null, json: null, ...Object.fromEntries(all.filter(a => !names.includes(a)).map(a => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) };
  if (!names.length) return console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 3).join('\n')); const kept = {};
  for (const name of names) {
    const done = [], total = +opt.games + +opt.depth, count = new T.Session(script(name, opt.change)[0], libs, games[name] ? name : undefined).g.players.length; let next = 0;
    await new Promise((end, fail) => { for (let i = 0; i < Math.min(+opt.threads, total); i++) {
      const w = new Worker(__filename, { workerData: { name, change: opt.change, player: opt.player, ms: +opt.ms } }); w.on('error', fail);
      w.on('message', g => { if (g) done.push(g); if (next < total) { const k = next++; w.postMessage(k < +opt.games ? undefined : D.strongIn(k - opt.games, count)); } else w.terminate(); if (done.length === total) end(); });
    } });
    kept[name] = done; const r = D.examine(done), pc = x => (100 * x).toFixed(0) + '%', part = s => s ? `${pc(s.share)} (${pc(s.low)} to ${pc(s.high)})` : '-', row = (a, b) => console.log('  ' + a.padEnd(32) + b);
    console.log(`\n${name}: ${r.n} games${+opt.depth ? ` and ${opt.depth} to test depth` : ''}, ${opt.ms} ms a move`); for (const n of r.notes) console.log(`  * ${n.text}`);
    row('Average length', D.estimateOf(done.filter(g => g.strong === undefined).map(g => g.turns.length)).mean.toFixed(1) + ' plies'); r.players.forEach((p, k) => row(`${p} wins`, part(r.balance[k]))); row('No single winner', part(r.draws));
    for (const m of r.measures) row(m.name, m.mean === null ? '-' : m.kind === 'share' ? `${pc(m.mean)}${m.n > 1 ? ' ± ' + pc(m.error) : ''}` : `${m.mean.toFixed(m.digits || 1)}${m.n > 1 ? ' ± ' + m.error.toFixed(m.digits || 1) : ''}`);
    row('Four times the time wins', part(r.depth)); row('Ahead late, and won', part(r.trust));
  }
  if (opt.json) fs.writeFileSync(opt.json, JSON.stringify(kept, (k, v) => k === 'curve' ? undefined : v));
}
if (isMainThread) main().catch(e => { console.error('doctor: ' + e.message); process.exit(1); }); else work(workerData);
