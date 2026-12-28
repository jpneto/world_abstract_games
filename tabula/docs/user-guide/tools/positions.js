// The positions that the examples and the figures of the guide use.
'use strict';
const at3 = '(state (at (square sites)) empty) (move (place me empties)) (end none)';
const uses = '(use connection) (use enclosure) (use territory) (use lines) (use crossing) (use repetition)';
const place = (board, extra = '') => `(game t (board ${board}) ${uses} (state (at (s sites)) empty) (move (place me empties)) (end none) ${extra})`;
const many = o => Object.fromEntries(Object.entries(o).flatMap(([v, l]) => l.split('/').map(k => [k, v])));
const P = module.exports = {
  // three stones on a 3x3 board: the board of the Reference in the IDE
  demo: { src: `(game t (board square (rect 3 3)) ${uses} (state (at (s sites)) (cond ((in? s (set (tuple 0 0) (tuple 1 0))) Black) ((= s (tuple 1 1)) White) (true empty))) (move (place me empties)) (end none))` },
  empty3: { src: place('square (rect 3 3)') },
  tictactoe: { game: 'tic-tac-toe', moves: ['(1 1)', '(0 1)', '(0 0)', '(1 0)', '(2 2)'] },
  row: { src: place('square (rect 7 5)'), rows: ['. . . . . . .', '. . . . w . .', '. b b b b . .', '. . w . . . .', '. . . w . . .'] },
  pente: { src: `(game pente7 (use pente) (change board-size 7))`, name: 'pente7', rows: ['. . . . . . .', '. . . b . . .', '. . . w . . .', '. . . w . . .', '. b w . . . .', '. . . . . . .', '. . . . . . .'], me: 'Black', later: true },
  pente2: { src: `(game pente7 (use pente) (change board-size 7))`, name: 'pente7', rows: ['. . . . . . .', '. . . b . . .', '. . . w . . .', '. . . w . . .', '. b w . . . .', '. . . . . . .', '. . . . . . .'], me: 'Black', later: true, moves: ['(3 2)'] },
  breakthrough: { game: 'breakthrough' },
  breakmid: { src: '(game small (use breakthrough) (change board-size 6))', name: 'small', rows: ['w w . w . w', 'w . w . w w', '. w . b . .', '. . . . . .', 'b b b . b b', 'b b . b b b'], me: 'Black' },
  amazons: { src: '(game a6 (board square (rect 6 6)) (def directions (union orth diag)) (def (reach from) (joined (direction directions) (slide from direction))) (state (at (square sites)) empty) (move (pick (queen (stones me)) (to (reach queen)) (do (shift queen to) (place :arrow (reach to))))) (end (when (stuck? opp) me)))', name: 'a6', rows: ['. . . . . w', '. x . . . .', '. . . . . .', '. . b . . w', '. . . x . .', 'b . . . . .'], legend: { x: ':arrow' } },
  reversi: { game: 'reversi', moves: ['(2 3)'] },
  reversi1: { game: 'reversi', moves: ['(2 3)', '(2 2)'] },
  hex: { src: '(game hex-5 (use hex-11) (change board hex (rhombus 5)))', name: 'hex-5', at: { '1 4': 'Black', '1 3': 'Black', '2 2': 'Black', '0 2': 'White', '3 3': 'White', '1 1': 'White', '2 1': 'Black', '3 1': 'White', '4 0': 'Black' }, me: 'Black' },
  hexempty: { src: '(game hex-5 (use hex-11) (change board hex (rhombus 5)))', name: 'hex-5' },
  ring: { game: 'havannah', at: Object.fromEntries('1 0/0 1/-1 1/-1 0/0 -1/1 -1'.split('/').map(k => [k, 'Black'])) },
  bridge: { game: 'havannah', at: Object.fromEntries('4 0/4 -1/4 -2/4 -3/4 -4'.split('/').map(k => [k, 'Black'])) },
  fork: { game: 'havannah', at: Object.fromEntries('4 -1/3 -1/2 -1/1 -1/0 -1/0 0/0 1/0 2/-1 3/-1 4/-1 -1/-2 -1/-3 -1'.split('/').map(k => [k, 'Black'])) },
  go: { src: '(game go-5 (use go-9) (change board square (rect 5 5)))', name: 'go-5', rows: ['. . . . .', '. b b . .', 'b w w . .', '. b b . .', '. . . . .'], me: 'Black' },
  go2: { src: '(game go-5 (use go-9) (change board square (rect 5 5)))', name: 'go-5', rows: ['. . . . .', '. b b . .', 'b w w . .', '. b b . .', '. . . . .'], me: 'Black', moves: ['(3 2)'] },
  ko: { src: '(game go-5 (use go-9) (change board square (rect 5 5)))', name: 'go-5', rows: ['. . . . .', '. b w . .', 'b . b w .', '. b w . .', '. . . . .'], me: 'White' },
  ko2: { src: '(game go-5 (use go-9) (change board square (rect 5 5)))', name: 'go-5', rows: ['. . . . .', '. b w . .', 'b . b w .', '. b w . .', '. . . . .'], me: 'White', moves: ['(1 2)'] },
  territory: { src: '(game go-5 (use go-9) (change board square (rect 5 5)))', name: 'go-5', rows: ['. b w . .', '. b w . .', '. b w w w', 'b b b b w', '. . . b .'], me: 'Black' },
  checkers: { src: '(game c (use checkers) (change (at square) empty))', name: 'c', at: { '1 1': '(piece Black :man)', '2 2': '(piece White :man)', '4 4': '(piece White :man)', '6 6': '(piece White :man)', '6 2': '(piece Black :man)', '0 6': '(piece White :man)' }, me: 'Black' },
  dots: { src: '(game d (use dots-and-boxes) (change boxes-across 3) (change boxes-up 2))', name: 'd', moves: ['(1 0)', '(0 1)', '(2 1)', '(3 4)', '(5 2)'] },
  dots2: { src: '(game d (use dots-and-boxes) (change boxes-across 3) (change boxes-up 2))', name: 'd', moves: ['(1 0)', '(0 1)', '(2 1)', '(3 4)', '(5 2)', '(1 2)'] },
  wheel: { src: null, name: 'mill-wheel' },
  // Part II
  oust: { src: '(game small-oust (use oust) (change board hex (hexagon 4)))', name: 'small-oust', at: many({ Black: '0 0/1 0', White: '0 1/1 1/2 -1/-1 -1/-2 0/-2 -1' }), me: 'Black', later: true },
  oust2: { src: '(game small-oust (use oust) (change board hex (hexagon 4)))', name: 'small-oust', at: many({ Black: '0 0/1 0', White: '0 1/1 1/2 -1/-1 -1/-2 0/-2 -1' }), me: 'Black', later: true, moves: ['(1 -1)'] },
  product: { src: '(game small-product (use product) (change board hex (hexagon 3)))', name: 'small-product', at: many({ Black: '-2 0/-2 1/-1 0/-1 1/2 -1/2 0/1 0/-1 -1', White: '0 2/-1 2/-2 2/0 1/0 -2/1 -2/2 -2/1 1' }), me: 'White', later: true },
  product2: { src: '(game small-product (use product) (change board hex (hexagon 3)))', name: 'small-product', at: many({ Black: '-2 0/-2 1/-1 0/-1 1/2 -1/2 0/1 0/-1 -1', White: '0 2/-1 2/-2 2/0 1/0 -2/1 -2/2 -2/1 1' }), me: 'White', later: true, moves: ['(0 0) Black'] },
  trike: { src: '(game small-trike (use trike) (change side-length 7))', name: 'small-trike', moves: ['(2 2)', '(1 2)', '(0 2)', '(2 0)', '(4 0)', '(4 1)', '(3 2)', '(1 4)'] },
  trike2: { src: '(game small-trike (use trike) (change side-length 7))', name: 'small-trike', moves: ['(2 2)', '(1 2)', '(0 2)', '(2 0)', '(4 0)', '(4 1)', '(3 2)', '(1 4)', '(0 4)', '(0 6)', '(2 4)', '(2 3)', '(0 3)', '(1 3)'] },
  tumbleweed: { src: '(game small-tumbleweed (use tumbleweed) (change side-length 5))', name: 'small-tumbleweed', at: { ...many({ '(piece Black 1)': '-3 1/2 -3/-1 3', '(piece Black 2)': '-2 2', '(piece White 1)': '3 0/0 -3', '(piece White 2)': '1 1', '(piece White 3)': '2 -1' }) }, me: 'Black', later: true },
  epaminondas: { src: '(game small-epaminondas (use epaminondas) (change columns 9) (change rows 7))', name: 'small-epaminondas', rows: ['b . . b . . . b .', '. b . . . . . . .', '. . . . b b . . .', '. . . . . . . . .', '. . w w w . b b .', '. w . . . . . . .', 'w . . w . w . . .'], me: 'White', later: true },
  epaminondas2: { src: '(game small-epaminondas (use epaminondas) (change columns 9) (change rows 7))', name: 'small-epaminondas', rows: ['b . . b . . . b .', '. b . . . . . . .', '. . . . b b . . .', '. . . . . . . . .', '. . w w w . b b .', '. w . . . . . . .', 'w . . w . w . . .'], me: 'White', later: true, moves: ['(2 2) (4 2) (6 2)'] },
  loa: { game: 'lines-of-action', rows: ['. . b . . . . .', '. . . . . b . .', 'w . . b . . . .', '. . b b . . w .', '. w . b . w . .', '. . . . b . . w', 'w . . . . . . .', '. . . b . . w .'], me: 'Black', later: true },
  chess: { game: 'chess', moves: ['(4 1) (4 3)', '(0 6) (0 5)', '(4 3) (4 4)', '(3 6) (3 4)'] },
};
const fs = require('fs'), path = require('path'), root = process.env.TABULA || path.join(__dirname, '..', '..', '..');
P.wheel.src = fs.readFileSync(path.join(root, 'examples', 'boards.tbl'), 'utf8');
