// node tests/check_player.js player.wasm game.tbl [seconds=10] [ms=100] [game name]: does the player follow the API of docs/players.md and the
// rules of the script? The interpreter is the judge. In random games it compares the legal moves of every position, asks for a move now
// and then, and checks that the player knows when the game is over. For writers of players, and of programs that make them.
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), T = require(root + '/engine/tabula.js');
const { Player, moveTexts, setupText } = require(root + '/engine/player.js'), { openGame } = require(root + '/engine/library.js');
const [file, script, seconds = 10, ms = 100, wanted] = process.argv.slice(2);
if (!script) { console.log('node tests/check_player.js player.wasm game.tbl [seconds=10] [ms=100] [game name]'); process.exit(1); }
(async () => {
  let bad = 0; const say = (ok, what) => { bad += !ok; console.log(ok ? 'ok   ' : 'FAIL ', what); }, src = fs.readFileSync(script, 'utf8');
  const name = wanted || (src.replace(/;[^\n]*/g, '').match(/\(\s*game\s+([^\s()]+)/) || [])[1], { g, about } = openGame(name, src);
  const player = await Player.open(fs.readFileSync(file)); say(true, `opened: ${player.info.name}`);
  const t0 = performance.now(), warnings = player.load(about), t1 = performance.now(); say(!warnings.length, warnings.join('; ') || `made for ${name}; load took ${(t1 - t0).toFixed(0)} ms`);
  let positions = 0, games = 0, moves = 0, slowest = 0, wrong = ''; const end = Date.now() + seconds * 1000;
  while (Date.now() < end && !wrong) {
    let [drawn, S] = g.draw(), result = null; const setup = setupText(T, drawn), line = [], at = () => `[${setup}] ${line.join(', ') || 'the first position'}`;
    while (result === null && Date.now() < end && !wrong) {
      const legal = moveTexts(T, g.moves(S, S.turn)), all = [...legal.keys()]; if (!all.length) break; positions++; let m = all[Math.floor(Math.random() * all.length)];
      if (player.can.legal) { const mine = player.legal(setup, line), extra = mine.find(x => !legal.has(x)), missing = all.find(x => !mine.includes(x)); if (extra || missing || mine.length !== all.length) { wrong = `${at()}: ${extra ? `it allows ${extra}` : missing ? `it lacks ${missing}` : 'it lists a move twice'}`; break; } }
      if (positions % 5 === 1) { const t = performance.now(); try { m = player.choose(setup, line, +ms, positions); } catch (e) { wrong = `${at()}: ${e.message}`; break; } slowest = Math.max(slowest, performance.now() - t); moves++; if (!legal.has(m)) { wrong = `${at()}: it chose ${m}, which is not legal`; break; } }
      const S2 = legal.get(m)[1]; result = g.result(S2, S.turn); line.push(m); S = g.commit(S2);
    }
    if (result !== null) { games++; let answer = null; try { answer = player.choose(setup, line, 20); } catch (e) { if (e.name === 'RuntimeError') wrong = `${at()}: ${e.message}`; } if (answer) wrong = `${at()}: the game is over (${T.text(result)}), but it chose ${answer}`; else if (player.can.legal && player.legal(setup, line).length) wrong = `${at()}: the game is over, but it lists moves`; }
  }
  say(!wrong, wrong || `${positions} positions of random games, ${games} played to the end; ${player.can.legal ? 'the same legal moves in all' : 'it has no legal(), so only its own moves were checked'}`);
  say(slowest < +ms + 1000, `${moves} moves chosen, the slowest in ${slowest.toFixed(0)} ms of ${ms}`);
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL ', e.message); process.exit(1); });
