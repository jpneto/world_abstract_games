// Learns which moves hex.c should look at first, from its own games, and writes hex_weights.h. Repeat it to improve on the last result:
//   node hex_train.js [positions=100000] [steps=1500] [threads=4] [size=11] [keep=file]
// steps: random games for each move. The file keep holds the positions of earlier runs, which are used again.
'use strict';
const { Worker, isMainThread, parentPort, workerData: w } = require('worker_threads'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const wasm = path.join(require('os').tmpdir(), 'hex_train.wasm');
if (!isMainThread) WebAssembly.instantiate(fs.readFileSync(wasm), { env: { now: () => performance.now(), report() { } } }).then(({ instance: { exports: x } }) => {
  x.size(w.size); const room = 1e6, at = x.room(room * 2);
  parentPort.on('message', seed => { const n = x.self_play(at, room, seed, w.steps); parentPort.postMessage(new Uint16Array(x.memory.buffer.slice(at, at + n * 2))); }); parentPort.postMessage(null);
});
else (async () => {
  const opt = { positions: 1e5, steps: 1500, threads: 4, size: 11, keep: '', ...Object.fromEntries(process.argv.slice(2).map(a => a.split('='))) };
  execFileSync('clang', ['--target=wasm32', '-std=c17', '-O3', '-w', '-nostdlib', '-ffreestanding', '-ffast-math', '-msimd128', '-mbulk-memory', '-mnontrapping-fptoint', '-msign-ext', '-DTRAIN', '-Wl,--no-entry', '-Wl,-z,stack-size=262144', '-o', wasm, path.join(__dirname, 'hex.c')]);
  let have = 0, seed = Date.now() & 0xffffff; const parts = []; const count = b => { let c = 0; for (let i = 0; i < b.length; i += 2 + 5 * b[i]) c++; return c; };
  await new Promise(done => { for (let i = 0; i < +opt.threads; i++) { const t = new Worker(__filename, { workerData: { steps: +opt.steps, size: +opt.size } }); t.on('message', b => { if (b) { parts.push(b); have += count(b); } if (have < +opt.positions) t.postMessage(seed++); else { t.terminate(); done(); } }); } });
  if (opt.keep && fs.existsSync(opt.keep)) { const b = fs.readFileSync(opt.keep); parts.push(new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length))); }
  const all = new Uint16Array(parts.reduce((n, p) => n + p.length, 0)); { let o = 0; for (const p of parts) { all.set(p, o); o += p.length; } } if (opt.keep) fs.writeFileSync(opt.keep, Buffer.from(all.buffer));
  const at = []; for (let i = 0; i < all.length; i += 2 + 5 * all[i]) if (all[i + 1] < all[i]) at.push(i);
  for (let i = at.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [at[i], at[j]] = [at[j], at[i]]; }
  const base = [0, 0, 19683, 19683 + 36, 19683 + 86], total = 19683 + 136, W = new Float32Array(total), G = new Float32Array(total).fill(1e-2), test = at.length >> 4, p = new Float32Array(300);
  const guess = i => { const c = all[i]; let top = -1e9, sum = 0; for (let k = 0; k < c; k++) { let v = 0; for (let f = 0; f < 5; f++) v += W[base[f] + all[i + 2 + k * 5 + f]]; p[k] = v; if (v > top) top = v; } for (let k = 0; k < c; k++) sum += p[k] = Math.exp(p[k] - top); for (let k = 0; k < c; k++) p[k] /= sum; };
  console.log(at.length, 'positions');
  for (let ep = 0; ep < 6; ep++) {
    const rate = .15 * (1 - ep / 6) + .005; let loss = 0, first = 0, five = 0;
    for (let q = test; q < at.length; q++) { const i = at[q], c = all[i], b = all[i + 1]; guess(i); for (let k = 0; k < c; k++) { const e = (k === b) - p[k]; if (Math.abs(e) < 1e-4) continue; for (let f = 0; f < 5; f++) { const j = base[f] + all[i + 2 + k * 5 + f], g = e - 1e-4 * W[j]; G[j] += g * g; W[j] += rate * g / Math.sqrt(G[j]); } } }
    for (let q = 0; q < test; q++) { const i = at[q], b = all[i + 1]; guess(i); loss -= Math.log(p[b]); let r = 0; for (let k = 0; k < all[i]; k++) r += p[k] > p[b]; first += r === 0; five += r < 5; }
    console.log(`round ${ep + 1}: unseen positions, loss ${(loss / test).toFixed(3)}, best move guessed ${(100 * first / test).toFixed(1)}%, among five ${(100 * five / test).toFixed(1)}%`);
  }
  const UNIT = 16, row = (name, a, n) => `static const i8 ${name}[] = {${Array.from(W.subarray(a, a + n), v => Math.max(-127, Math.min(127, Math.round(v * UNIT)))).join(',')}};\n`;
  fs.writeFileSync(path.join(__dirname, 'hex_weights.h'), `// Made by hex_train.js\nenum { UNIT = ${UNIT} };\n` + row('shape', 0, 19683) + row('place', 19683, 36) + row('reply', 19683 + 36, 50) + row('follow', 19683 + 86, 50));
})();
