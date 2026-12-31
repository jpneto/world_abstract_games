// Matches between two players, with the interpreter as the referee.
//   node players/match.js hex-11 players/dedicated/hex.wasm other.wasm [games=100] [ms=200] [threads=4] [plies=2] [open="(1 9);(0 3)"] [seed=1] [change="board-size 9->board-size 13"]
// Every opening is played twice, once with each player moving first, so an unfair opening helps nobody. An opening is one of
// the list open, or a number of random moves (plies) that do not end the game. change replaces parts of the script, separated by ; for example for another board. After a file made with TUNE=1, settings can follow: hex.wasm:0=8,1=0.2
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const T = require(root + '/engine/tabula.js'), { Player, moveTexts, setupText } = require(root + '/engine/player.js'), { games, openGame } = require(root + '/engine/library.js');

async function work({ game, files, ms, plies, open, seed, change }) {
  let src = games[game]; for (const c of change ? change.split(';') : []) { const [from, to] = c.split('->'); if (!src || !src.includes(from) || to === undefined) throw new Error(`the script has no ${from}`); src = src.replace(from, to); }
  const { g, about } = openGame(game, src), players = [];
  let x = 0; const random = n => { x = Math.imul(x ^ x >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; const y = Math.imul(x ^ x >>> 13, 0x297a2d39); return ((y ^ y >>> 16) >>> 0) % n; };
  for (const f of files) {
    const [file, set] = f.split(/:(?=\d+=)/), p = await Player.open(fs.readFileSync(file)); p.load(about);
    if (set) for (const s of set.split(',')) { const [i, v] = s.split('='); p.x.tune(+i, +v); }
    players.push(p);
  }
  parentPort.on('message', k => {                // game k: opening k >> 1, and player k & 1 goes first
    x = seed * 7919 + (k >> 1) * 104729; for (let i = 0; i < 5; i++) random(2);
    const [drawn, S0] = g.draw(options => options[random(options.length)]), setup = setupText(T, drawn); let S = S0, moves = [], result = null, slow = 0;
    let first = open ? open[(k >> 1) % open.length].split(',') : null;
    for (let tries = 0; !first; tries++) {      // random moves, but not some that end the game before the players begin
      let s = S0, over = false; const list = [];
      while (!over && list.length < plies) { const legal = moveTexts(T, g.moves(s, s.turn)); if (!legal.size) { over = true; break; } const m = [...legal.keys()][random(legal.size)], me = s.turn, after = legal.get(m)[1]; list.push(m); over = g.result(after, me) !== null; s = g.commit(after); }
      if (!over) first = list; else if (tries >= 1000) throw new Error(`${plies} random moves always end this game; give fewer plies`);
    }
    while (result === null) {
      const me = S.turn, legal = moveTexts(T, g.moves(S, me)); if (!legal.size) { result = ':stuck'; break; }
      let m; const at = moves.length, who = (g.players.indexOf(me) + k) % 2;
      if (at < first.length) m = first[at];
      else { const t = performance.now(); try { m = players[who].choose(setup, moves, ms, seed * 1000003 + k * 1009 + at); } catch (e) { throw new Error(`${files[who]} failed after ${moves.join(', ')}: ${e.message}`); } slow = Math.max(slow, performance.now() - t); }
      if (!legal.has(m)) throw new Error(`${files[who]} played ${m}, which is not legal after ${moves.join(', ')}`);
      const s = legal.get(m)[1]; result = g.result(s, me); moves.push(m); S = g.commit(s); if (moves.length > 1000) result = ':draw';
    }
    const i = g.players.indexOf(result); parentPort.postMessage({ k, won: i < 0 ? null : (i + k) % 2, first: i === 0, moves, slow });
  });
  parentPort.postMessage(null);
}
async function main() {
  const [game, a, b, ...rest] = process.argv.slice(2), opt = { games: 100, ms: 200, threads: 4, plies: 2, open: null, change: null, seed: 1, show: 0, ...Object.fromEntries(rest.map(r => [r.slice(0, r.indexOf('=')), r.slice(r.indexOf('=') + 1)])) };
  const total = +opt.games; let next = 0, done = 0, wins = [0, 0], draws = 0, firsts = 0, length = 0, slow = 0;
  await new Promise(end => {
    for (let i = 0; i < +opt.threads; i++) {
      const w = new Worker(__filename, { workerData: { game, files: [a, b], ms: +opt.ms, plies: +opt.plies, open: opt.open && opt.open.split(';'), seed: +opt.seed, change: opt.change } });
      w.on('error', e => { console.error(e); process.exit(1); });
      w.on('message', r => {
        if (r) { done++; if (r.won === null) draws++; else wins[r.won]++; firsts += r.first; length += r.moves.length; slow = Math.max(slow, r.slow); if (+opt.show) console.log(r.k, r.won, r.moves.join(', ')); }
        if (next < total) w.postMessage(next++); else w.terminate(); if (done === total) end();
      });
    }
  });
  const p = (wins[0] + draws / 2) / total, err = 1.96 * Math.sqrt(p * (1 - p) / total), elo = q => q <= 0 ? '-inf' : q >= 1 ? '+inf' : Math.round(400 * Math.log10(q / (1 - q)));
  console.log(`${game}, ${total} games, ${opt.ms} ms a move: ${path.basename(a)} ${wins[0]} - ${wins[1]} ${path.basename(b)}${draws ? `, ${draws} draws` : ''}: ${(100 * p).toFixed(1)}% ± ${(100 * err).toFixed(1)} (Elo ${elo(p)}, from ${elo(p - err)} to ${elo(p + err)}); first player won ${firsts}, ${(length / total).toFixed(0)} moves a game, slowest answer ${slow.toFixed(0)} ms`);
}
if (isMainThread) main(); else work(workerData);
