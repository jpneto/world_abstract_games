// Node only: the games and libraries of this folder, for the tests and the match runner.
'use strict';
const fs = require('fs'), path = require('path'), T = require('./tabula.js'), root = path.join(__dirname, '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8'), scripts = d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.tbl')).sort().map(f => [f.slice(0, -4), read(d, f)]);
const games = Object.fromEntries(fs.readdirSync(path.join(root, 'games')).sort().filter(d => fs.statSync(path.join(root, 'games', d)).isDirectory()).flatMap(d => scripts('games/' + d)));
const libs = [...['prelude', 'boards', 'modules', 'mutators'].map(n => [read('lib', n + '.tbl'), n]), ...Object.entries(games).map(([n, t]) => [t, n])];
function openGame(name, src = games[name]) {     // -> { g, about }: the game for the interpreter, and what Player.load wants to know
  const { modules, games: found } = T.load([...libs, [src, 'script']]), g = new T.Game(found.get(name).body, modules), S = g.start();
  return { g, about: { name, players: g.players, sites: T.ordered(g.value('sites')).length, moves: g.moves(S, S.turn).length, source: [...libs.map(l => l[0]), src].join('\n') } };
}
module.exports = { games, libs, openGame };
