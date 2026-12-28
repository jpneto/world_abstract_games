// Learns the evaluation of breakthrough.c from its own games, and writes breakthrough_weights.h. Repeat it to improve on the last result:
//   node breakthrough_train.js [positions=2000000] [depth=5] [threads=4] [trust=0.5] [keep=file]
// The value of a position is learned from who won; trust is the share given to what the search thought of it, once that can be trusted.
// The file keep holds the positions of earlier runs, which are used again. Afterwards, compare the new player with the old one in match.js.
'use strict';
const { Worker, isMainThread, parentPort, workerData: w } = require('worker_threads'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const wasm = path.join(require('os').tmpdir(), 'breakthrough_train.wasm'), SIZE = 32;
if (!isMainThread) WebAssembly.instantiate(fs.readFileSync(wasm), { env: { now: () => performance.now(), report() { } } }).then(({ instance: { exports: x } }) => {
  x._initialize?.(); const room = 20000, at = x.room(room * SIZE);
  parentPort.on('message', seed => { const n = x.self_play(at, room, seed, w.depth); parentPort.postMessage(Buffer.from(x.memory.buffer.slice(at, at + n * SIZE))); }); parentPort.postMessage(null);
});
else (async () => {
  const opt = { positions: 2e6, depth: 5, threads: 4, trust: 0, keep: '', ...Object.fromEntries(process.argv.slice(2).map(a => a.split('='))) };
  execFileSync('clang', ['--target=wasm32', '-std=c17', '-O3', '-w', '-nostdlib', '-ffreestanding', '-ffast-math', '-msimd128', '-mbulk-memory', '-mnontrapping-fptoint', '-msign-ext', '-DTRAIN', '-Wl,--no-entry', '-Wl,-z,stack-size=262144', '-o', wasm, path.join(__dirname, 'breakthrough.c')]);
  let have = 0, seed = Date.now() & 0xffffff, lastSaid = 0; const parts = [];
  await new Promise(done => { for (let i = 0; i < +opt.threads; i++) { const t = new Worker(__filename, { workerData: { depth: +opt.depth } }); t.on('message', b => { if (b) { parts.push(b); have += b.length / SIZE; } if (have < +opt.positions) t.postMessage(seed++); else { t.terminate(); done(); } }); } });
  if (opt.keep) { if (fs.existsSync(opt.keep)) parts.push(fs.readFileSync(opt.keep)); }
  let all = Buffer.concat(parts); if (opt.keep) fs.writeFileSync(opt.keep, all);
  const n = all.length / SIZE; console.log(n, 'positions');
  const p3 = new Uint16Array(256), m3 = new Uint16Array(256); for (let i = 0; i < 256; i++) for (let k = 0, p = 1; k < 8; k++, p *= 3) { if (i >> k & 1) p3[i] += p; if (i >> (k ^ 3) & 1) m3[i] += p; }
  const F = 35, idx = new Uint32Array(n * F), won = new Float32Array(n), order = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * SIZE; won[i] = (1 - opt.trust) * all[o + 16] + opt.trust / (1 + Math.exp(-all.readInt32LE(o + 20) / 80)); order[i] = i; let f = i * F;
    for (let y = 0; y < 7; y++) { const m = all[o + y] | all[o + y + 1] << 8, q = all[o + 8 + y] | all[o + 9 + y] << 8; for (let x = 0; x < 5; x++) { const a = m >> x & 15 | m >> x + 4 & 240, b = q >> x & 15 | q >> x + 4 & 240, t = x < 3 ? p3 : m3; idx[f++] = (y * 3 + (x < 3 ? x : 4 - x)) * 6561 + t[a] + 2 * t[b]; } }
  }
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
  const W = new Float32Array(21 * 6561), G = new Float32Array(21 * 6561).fill(1e-2), test = Math.min(100000, n >> 4);
  for (let y = 0; y < 21; y++) W[y * 6561] = 0;
  // First the value of a piece on each square, which holds for every pattern; then what a pattern adds to its pieces.
  const S = new Float32Array(128), H = new Float32Array(128).fill(1e-2), square = (y, x) => y * 8 + Math.min(x, 7 - x), base = new Float32Array(n);
  const pieces = (i, f) => { const o = i * SIZE; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { if (all[o + y] >> x & 1) f(square(y, x)); if (all[o + 8 + y] >> x & 1) f(64 + square(y, x)); } };
  for (let ep = 0; ep < 3; ep++) for (let k = test; k < n; k++) { const i = order[k]; let v = 0; pieces(i, q => { v += S[q]; }); const e = won[i] - 1 / (1 + Math.exp(-v)); pieces(i, q => { H[q] += e * e; S[q] += .1 * e / Math.sqrt(H[q]); }); }
  for (let i = 0; i < n; i++) { let v = 0; pieces(i, q => { v += S[q]; }); base[i] = v; }
  const predict = i => { let v = base[i]; for (let f = i * F, e = f + F; f < e; f++) v += W[idx[f]]; return 1 / (1 + Math.exp(-v)); };
  const EPOCHS = 8; for (let ep = 0; ep < EPOCHS; ep++) {
    const rate = .06 * (1 - ep / EPOCHS) + .004; let loss = 0;
    for (let k = test; k < n; k++) { const i = order[k], e = won[i] - predict(i), g2 = e * e; for (let f = i * F, z = f + F; f < z; f++) { const j = idx[f]; if (j % 6561 === 0) continue; G[j] += g2; W[j] += rate * (e - 2e-3 * W[j]) / Math.sqrt(G[j]); } }
    let hit = 0; for (let k = 0; k < test; k++) { const i = order[k], p = predict(i); loss -= won[i] * Math.log(p) + (1 - won[i]) * Math.log(1 - p); hit += (p > .5) === !!all[i * SIZE + 16]; }
    console.log(`round ${ep + 1}: unseen positions, loss ${(loss / test).toFixed(4)}, right ${(100 * hit / test).toFixed(1)}%`);
  }
  for (let y = 0; y < 7; y++) for (let x = 0; x < 3; x++) for (let j = 1; j < 6561; j++) for (let k = 0, r = j; k < 8; k++, r = Math.floor(r / 3)) if (r % 3) {      // each block takes its share of its pieces
    const sy = y + (k >> 2), sx = x + (k & 3), blocks = (sy > 0 && sy < 7 ? 2 : 1) * (Math.min(sx, 4) - Math.max(sx - 3, 0) + 1); W[(y * 3 + x) * 6561 + j] += S[(r % 3 - 1) * 64 + square(sy, sx)] / blocks;
  }
  console.log('a piece on each row:', [0, 1, 2, 3, 4, 5, 6].map(y => [0, 1, 2, 3].map(x => S[y * 8 + x].toFixed(2)).join(' ')).join(' | '));
  const UNIT = 40, rows = []; let cut = 0;          // 40 units are one unit of log-odds
  for (let y = 0; y < 7; y++) rows.push('{' + [0, 1, 2].map(x => '{' + Array.from(W.subarray((y * 3 + x) * 6561, (y * 3 + x + 1) * 6561), v => { const r = Math.round(v * UNIT); if (Math.abs(r) > 127) cut++; return Math.max(-127, Math.min(127, r)); }).join(',') + '}').join(',\n') + '}');
  fs.writeFileSync(path.join(__dirname, 'breakthrough_weights.h'), `// Made by breakthrough_train.js\nenum { SCALE = 2 };\nstatic const i8 weights[7][3][6561] = {\n${rows.join(',\n')}};\n`); console.log('cut', cut);
})();
