'use strict';
const late = (x, y) => x.every(k => !/\| (P|draw)/.test(k)) && y.every(k => / \| draw$/.test(k));     // Ludii calls a full board a draw one step later
const WB = ['White', 'Black'];
module.exports = {
  'tic-tac-toe': { games: 20, lenient: late }, gomoku: { every: 9, lenient: late },
  pente: { players: WB, every: 40, games: 2 }, breakthrough: { games: 5 }, reversi: { games: 12, late: true },
  hex: { tabula: 'hex-11', edit: s => s.replace(/ *\(meta \(swap\)\)\n/, ''), lenient: (x, y) => !x.length && y.length === 1, every: 15 },
  y: { src: '(game y (board hex (triangle 9)) (use connection) (state (at (cell sites)) empty) (move (place me empties)) (end (when (connects? me sides) me)))', games: 8 },
  havannah: { games: 10, src: '(game h (use havannah) (change board hex (hexagon 5)))', name: 'h', lenient: late },
  'eight-ways': { games: 6, lenient: late, src: `(game eight-ways (board square (rect 7 7)) (def (near site) (for (direction (union orth diag)) (step direction site))) (use (connection near)) (state (at (point sites)) empty) (move (place me empties)) (end (cond ((connects? me (set (side 0) (side 2))) me) ((null? empties) :draw))))` },
  go: { tabula: 'go-9', max: 200, games: 4, every: 3 }, checkers: { games: 6, turns: true, kinds: { DoubleCounter: 'king' } },
  'connect-six': { every: 9, lenient: late, src: `(game connect-six (board square (rect 13 13)) (use lines) (state (at (point sites)) empty) (turn-state (first-done) false) (move (do (place me empties) (if (or (= turn-number 0) (first-done)) (do) (do (put (first-done) true) (again))))) (end (cond ((line? me 6) me) ((null? empties) :draw))))` },
  amazons: { turns: true, games: 1, max: 100, kinds: { Dot: 'arrow' } }, 'score-four': { games: 5, lenient: late },
  towers: { games: 4, max: 120, src: require('./tabula-sources.js').towers }, 'thin-ice': { games: 8, kinds: { King: 'king', Dot: 'hole' }, src: require('./tabula-sources.js').thinIce, extra: (S, g, o) => S.v.ground.forEach((v, i) => { if (v === ':hole' || String(v) !== 'empty') o[i] = ':hole'; }) },
  sowing: { games: 8, src: require('./tabula-sources.js').sowing, piece: st => 'n' + st[0].count },
  'three-gardens': { games: 6, players: ['Red', 'Green', 'Blue'], src: require('./tabula-sources.js').gardens }, 'cross-lines': { games: 10, lenient: late, src: require('./tabula-sources.js').cross },
  'yavalath-for-three': { games: 10, lenient: late, players: WB.concat('Red'), src: require('./tabula-sources.js').yavalath }, 'nine-stones': { games: 10, src: require('./tabula-sources.js').nine },
  'fox-and-geese': { turns: true, games: 4, max: 120, kinds: {}, src: '(game f (use fox-and-geese) (change end (cond ((< (size (stones White)) 4) Black) ((stuck? opp) me))))' },
  'fighting-serpents': { turns: true, games: 6, ludxy: e => [e.xy[0], e.xy[1] * 2], players: ['Black', 'White'], src: '(game f (use awithlaknannai) (change end (when (stuck? opp) me)))' },
  oust: { games: 3, max: 250, every: 3 }, product: { games: 4, every: 3 }, 'lines-of-action': { games: 5 }, tumbleweed: { games: 3, max: 60, every: 3, nopass: true, piece: (st, P) => (P[st[0].who - 1] || ':neutral') + ':' + st.length },
  trike: { games: 10, edit: s => s.replace(/ *\(meta \(swap\)\)\n/, ''), src: '(game t (use trike) (change move (pick (cell (if (= ply 0) sites reachable)) (do (put (at cell) me) (put (pawn old-cell) empty (old-cell pawn-cell)) (put (pawn cell) :ball)))))' , ignore: x => x.k === 'ball' },
  epaminondas: { turns: true, games: 6, max: 60, players: ['White', 'Black'], edit: s => s.replace('"Columns" 14', '"Columns" 9').replace('"Rows" 12', '"Rows" 7'), src: '(game e (use epaminondas) (change columns 9) (change rows 7))' },
  chess: { turns: true, games: 4, max: 250, players: ['White', 'Black'], kinds: Object.fromEntries(['Pawn', 'Rook', 'Bishop', 'Queen', 'Knight', 'King'].map(k => [k, k.toLowerCase()])), src: '(game c (use chess) (change end (cond ((stuck? opp) (if (as opp in-check?) me :draw)) ((>= (quiet-moves) 100) :draw))))' },
  'dots-and-boxes': { games: 6, graph: true, piece: (st, P) => P[st[0].who - 1] + ':' },
};
