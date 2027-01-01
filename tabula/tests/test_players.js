// node tests/test_players.js [seconds]: checks the players in players/ against the interpreter, in random games.
// Each player must list the same legal moves in every position, know when the game is over, answer in time with a legal
// move, and refuse what it cannot play. The seconds (10 by default) are for the random games of each player.
// node tests/test_players.js [seconds] compiled: the same for players that compiler/tabulac.c makes, of all games. Needs a C compiler.
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), T = require(root + '/engine/tabula.js');
const { Player, moveTexts, setupText } = require(root + '/engine/player.js'), { games, openGame } = require(root + '/engine/library.js'), seconds = +process.argv[2] || 10;
let bad = 0; const check = (what, ok, more = '') => { bad += !ok; console.log(ok ? 'ok  ' : 'FAIL', what, more); };
const open = async (file, about) => { const p = await Player.open(fs.readFileSync(file.includes('/') ? file : `${root}/players/${file === 'general' ? '' : 'dedicated/'}${file}.wasm`)); p.warnings = p.load(about); return p; };

async function agree(file, name, src, limit = seconds) {
  const { g, about } = openGame(name, src), p = await open(file, about), end = Date.now() + limit * 1000; let positions = 0, played = 0, answers = 0, slowest = 0, wrong = p.warnings.join('; ') || null;
  while (Date.now() < end && !wrong) {
    const [drawn, S0] = g.draw(), setup = setupText(T, drawn), moves = []; let S = S0;
    while (Date.now() < end + 5000) {
      const legal = moveTexts(T, g.moves(S, S.turn)), mine = p.legal(setup, moves); positions++;
      if (mine.length !== legal.size || new Set(mine).size !== legal.size || mine.some(m => !legal.has(m))) { wrong = moves.join(', ') + ': different moves'; break; }
      let m = [...legal.keys()][Math.floor(Math.random() * legal.size)];
      if (positions % 40 === 3) { const t = performance.now(); m = p.choose(setup, moves, 50); slowest = Math.max(slowest, performance.now() - t); answers++; if (!legal.has(m)) { wrong = `${moves.join(', ')}: chose ${m}`; break; } }
      const s = legal.get(m)[1], result = g.result(s, S.turn); moves.push(m); S = g.commit(s);
      if (result !== null) { let over = false; try { p.choose(setup, moves, 20); } catch { over = true; } if (!over || p.legal(setup, moves).length) wrong = moves.join(', ') + ': the game is over'; break; }
    }
    played++;
  }
  if (!wrong && p.can.trial) {                   // one random game: the counts of the first positions, and an end
    const t = p.trial(1, 1), u = p.trial(2, 40); if (t.plies !== 1 || !g.draw()[0].length && t.moves !== about.moves || t.moves > u.moves && !g.draw()[0].length || u.plies > 40) wrong = `a random game counts ${t.moves} first moves, not ${about.moves}`;
  }
  if (!wrong && p.can.estimate) {                // what it says about its search
    const legal = p.legal('', []), n = about.players.length; if (!g.setupFn && legal.length > 1) {
      const m = p.choose('', [], 60), e = p.estimate(0, n); if (e && (Math.abs(e.chances.reduce((a, b) => a + b, 0) - 1) > .01 || e.early && !legal.includes(e.early.move))) wrong = `a strange estimate: ${JSON.stringify(e)}`; if (!e && !p.x.problem) wrong = 'no estimate';
      if (!wrong && about.moves < 60 && p.can.survey) { const s = p.survey('', [], 20, 1); if (s.map(x => x.move).sort().join() !== [...legal].sort().join() || s.some(x => !(x.value >= 0 && x.value <= 1))) wrong = 'a strange survey'; if (!legal.includes(m)) wrong = 'an illegal move'; }
    }
  }
  check(`${path.basename(file)} plays ${about.name}, ${about.sites} sites`, !wrong && slowest < 400, wrong || `${played} games, ${positions} positions, ${answers} answers within 50 ms, slowest ${slowest.toFixed(0)} ms`);
}
async function compiled() {
  const { execFileSync } = require('child_process'), dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'tabulac-')), program = dir + '/tabulac', script = dir + '/script.tbl';
  execFileSync(process.env.CC || 'cc', ['-O2', '-w', '-o', program, root + '/compiler/tabulac.c']);
  const make = src => { fs.writeFileSync(script, src); try { execFileSync(program, [script, '-t', '0', '-o', dir + '/player.wasm'], { stdio: 'pipe' }); return ''; } catch (e) { return String(e.stderr).trim() || 'it stopped'; } };
  const own = {
    'my-game': '(module (corner n) (def goal (set (tuple 0 0) (tuple (- n 1) (- n 1)))))\n(game my-game (def n 5) (board square (rect n n)) (use (corner n)) (state (at (s sites)) empty)\n  (move (place me empties)) (end (cond ((every (g goal) (mine? g)) me) ((null? empties) :draw))))',
    'first-game': '(game first-game (misere breakthrough))\n(game second-game (misere first-game))',
    'losing-checkers': '(game losing-checkers (misere checkers))' };
  for (const [name, src] of Object.entries({ ...games, ...own })) { const e = make(src); if (e) check(`${name} compiles`, false, e); else await agree(dir + '/player.wasm', name, src, Math.min(seconds, 1)); }
  fs.writeFileSync(script, games.breakthrough); execFileSync(program, [script, '-t', '0.3', '-o', dir + '/player.wasm'], { stdio: 'pipe' }); await agree(dir + '/player.wasm', 'breakthrough', games.breakthrough);      // a trained one
  for (const [what, src] of [['a missing )', '(game a (board square (rect 3 3))'], ['an unknown name', '(game a (board square (rect 3 3)) (state (at (s sites)) empty) (move (place me emptis)) (end none))'], ['no game', '(module a (def b 1))']]) { const e = make(src); check(`${what} is an error`, !!e, e); }
  fs.rmSync(dir, { recursive: true });
}
(async () => {
  if (process.argv[3] === 'compiled') { await compiled(); console.log(bad ? `${bad} checks failed` : 'all is well'); process.exit(bad ? 1 : 0); }
  await agree('hex', 'hex-11'); await agree('hex', 'hex-11', games['hex-11'].replace('(rhombus 11)', '(rhombus 5)')); await agree('hex', 'hex-11', games['hex-11'].replace('(rhombus 11)', '(rhombus 14)'));
  await agree('breakthrough', 'breakthrough');
  await agree('spora', 'spora'); await agree('spora', 'spora', games.spora.replace('board-size 9', 'board-size 13').replace('pieces-each 48', 'pieces-each 99'));
  await agree('sentinel', 'sentinel');
  await agree('bluestone', 'bluestone'); await agree('bluestone', 'bluestone', games.bluestone.replace('side-length 5', 'side-length 3')); await agree('bluestone', 'bluestone', games.bluestone.replace('side-length 5', 'side-length 7'));
  for (const n of Object.keys(games)) await agree('general', n, games[n], Math.min(seconds, 1));
  const no = async (what, f) => { let e = null; try { await f(); } catch (x) { e = x.message; } check(what, !!e, e || ''); };
  const { about } = openGame('breakthrough', games.breakthrough.replace('board-size 8', 'board-size 6'));
  await no('breakthrough refuses a board of 6x6', () => open('breakthrough', about)); await no('spora refuses a board that is not square', () => open('spora', { ...openGame('spora').about, sites: 80 })); await no('sentinel refuses a board of 6x6', () => open('sentinel', about)); await no('hex refuses a board that is not square', () => open('hex', { ...about, sites: 120 }));
  const other = await open('hex', openGame('hex-11', games['hex-11'].replace('(rhombus 11)', '(rhombus 9)')).about); check('hex takes 9x9 without a warning', !other.warnings.length, other.warnings.join('; '));
  { const hex = await open('hex', openGame('hex-11').about); check('hex takes over a stone in the middle, not one in the corner', hex.choose('', ['(5 5)'], 500) === ':swap (5 5)' && !hex.choose('', ['(0 0)'], 500).startsWith(':swap')); }
  await no('a request that is not a game is refused', () => other.choose('', ['(20 1)'], 50)); await no('a file that is not a player is refused', () => Player.open(new Uint8Array([1, 2, 3])));
  // (module (import "env" "fetch" (func)))
  await no('a file that asks for more than the clock is refused', () => Player.open(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 2, 13, 1, 3, 101, 110, 118, 5, 102, 101, 116, 99, 104, 0, 0])));
  console.log(bad ? `${bad} checks failed` : 'all is well'); process.exit(bad ? 1 : 0);
})();
