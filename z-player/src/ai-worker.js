// Computer player (T25-T28).
//
//   createSearch(engine)            alpha-beta search for one game/variant
//   search.think(state, options)    -> { move, score, depth, nodes, ms }
//   new ZRF.ai.Client(info)         runs the search in a Web Worker (page side)
//
// The search works for any ZRF game:
//   - a node is a position; a chain of partial moves (multiple jumps, the Hex
//     Referee tracing a chain) stays within one turn and costs no depth;
//   - the computer's side maximises, every other side minimises ("paranoid"
//     search, which also covers games with more than two sides);
//   - random players ("?Dice") are chance nodes: the average of their moves;
//   - iterative deepening until the time runs out, a transposition table, and
//     captures-first move ordering; a short capture search at the leaves.
// The evaluation is generic: material (each piece type is worth roughly how
// many moves it has on an empty board), mobility, and distance to the
// squares of absolute-config win goals (races like Chinese Checkers).
ZRFModule('ai', function (ZRF) {
  'use strict';

  const P = ZRF.parser;
  const WIN = 1e6;
  const LEVELS = {
    easy:   { timeMs: 300,  maxDepth: 2,  noise: 0.6 },
    medium: { timeMs: 1500, maxDepth: 30, noise: 0.05 },
    hard:   { timeMs: 6000, maxDepth: 30, noise: 0 },
  };

  class Abort extends Error {}

  // ---------------------------------------------------------------------------
  // Evaluation
  // ---------------------------------------------------------------------------

  function createEvaluator(engine) {
    const { model, board } = engine;
    const active = ZRF.model.activePlayers(model);
    // Sides that own pieces (the Hex Referee owns none)
    const sides = [...new Set(model.turnOrder.turns.map((t) => t.movesFor))];

    // Royal pieces (checkmated goals) are never traded, so they count for nothing.
    const royal = new Set();
    const walkGoals = (g, fn) => { if (Array.isArray(g)) { fn(g); g.forEach((x) => walkGoals(x, fn)); } };
    for (const list of Object.values(model.conditions)) for (const c of list) {
      walkGoals(c.goal, (g) => { if (P.head(g) === 'checkmated') g.slice(1).forEach((t) => royal.add(String(t))); });
    }

    // Piece values: 1 + typical (median) number of moves on an otherwise empty
    // board. The median ignores odd squares, such as Shogi's prison, from
    // where a piece can be dropped almost anywhere.
    //
    // Placement: a piece is worth a little more where it has more moves on an
    // empty board (a knight in the centre, a rook on an open board), and a
    // little less where it has fewer. place.get(side + '|' + type)[pos] is
    // that bonus, per side because pieces like pawns move differently for
    // each side.
    const values = new Map();
    const place = new Map();
    const owner = sides[0] || active[0];
    const empty = { cells: new Array(board.size).fill(null), off: {}, turn: 0, partial: null, lastFrom: -1, lastTo: -1 };
    const movesFrom = (type, side, pos) => {
      const cells = empty.cells.slice();
      cells[pos] = { type, owner: side, attrs: {} };
      let n = 0;
      try { engine.generate(Object.assign({}, empty, { cells }), side, { onlyFrom: pos, depth: 1 }, () => { n++; return n < 200; }); } catch (e) { /* ignore odd rules */ }
      return n;
    };
    const onBoard = [];
    for (let pos = 0; pos < board.size; pos++) if (!board.positions[pos].dummy && board.positions[pos].rect) onBoard.push(pos);
    const pieceList = [...model.pieces.values()].filter((p) => p.moves.length && !royal.has(p.name));
    // Placement tables cost one move generation per side, piece and square:
    // only made when that stays reasonable.
    const withPlacement = onBoard.length * pieceList.length * Math.max(1, sides.length) <= 30000;
    for (const piece of model.pieces.values()) {
      if (royal.has(piece.name)) { values.set(piece.name, 0); continue; }
      if (!piece.moves.length) { values.set(piece.name, 1); continue; }
      const counts = onBoard.map((pos) => movesFrom(piece.name, owner, pos));
      const sorted = counts.slice().sort((a, b) => a - b);
      const median = sorted.length ? (sorted[(sorted.length - 1) >> 1] + sorted[sorted.length >> 1]) / 2 : 0;
      values.set(piece.name, 1 + median);
      if (!withPlacement || median <= 0) continue;
      for (const side of sides) {
        const tab = new Float32Array(board.size);
        onBoard.forEach((pos, i) => {
          const n = side === owner ? counts[i] : movesFrom(piece.name, side, pos);
          tab[pos] = Math.max(-3, Math.min(3, (n - median) / Math.max(1, median) * 3));
        });
        place.set(side + '|' + piece.name, tab);
      }
    }

    // Race goals: for each side, the positions of its absolute-config win goals,
    // and the distance (in steps along any link) from every position to them.
    const goalDist = new Map();   // side -> { types: Set, dist: Int32Array }
    const undirected = [];
    for (let p = 0; p < board.size; p++) undirected.push([]);
    for (let d = 0; d < board.directions.length; d++) {
      const l = board.links[d];
      for (let p = 0; p < board.size; p++) if (l[p] >= 0) { undirected[p].push(l[p]); undirected[l[p]].push(p); }
    }
    for (const c of model.conditions.win) {
      walkGoals(c.goal, (g) => {
        if (P.head(g) !== 'absolute-config') return;
        const last = g[g.length - 1];
        const places = Array.isArray(last) && !['not', 'opponent', 'any-owner'].includes(P.head(last)) ? last : [last];
        const types = new Set(g.slice(1, -1).filter((x) => !Array.isArray(x)).map(String));
        if (!types.size) return;
        for (const side of c.players) {
          const targets = [];
          for (const a of places) {
            const name = String(a);
            if (board.zones.has(name)) targets.push(...board.zonePositions(name, side));
            else if (board.index(name) >= 0) targets.push(board.index(name));
          }
          if (!targets.length) continue;
          const dist = new Int32Array(board.size).fill(-1);
          const queue = targets.slice();
          targets.forEach((t) => { dist[t] = 0; });
          for (let i = 0; i < queue.length; i++) {
            for (const n of undirected[queue[i]]) if (dist[n] < 0) { dist[n] = dist[queue[i]] + 1; queue.push(n); }
          }
          goalDist.set(side, { types, dist });
        }
      });
    }

    const connection = detectConnection(engine, sides, undirected);
    const useMobility = sides.length <= 2;

    // Flipping games (Reversi): stones are only dropped, and dropping one
    // turns others over. Disc counts swing until the very end, so they count
    // more as the board fills; mobility and stable squares count most before.
    // Corners (the cells with fewest neighbours) can never be flipped; a cell
    // next to an empty corner hands the corner to the opponent.
    const mentions = (code, words) => {
      const walk = (x) => (Array.isArray(x) ? x.some(walk) : words.includes(String(x)));
      return walk(code);
    };
    const flipping = !connection && [...model.pieces.values()].every((p) => p.dummy || !p.moves.length) &&
      [...model.pieces.values()].some((p) => p.drops.some((d) => mentions(d.code, ['flip', 'change-owner'])));
    let squareValue = null, cornerOf = null, playable = 0;
    if (flipping) {
      const inPlay = (p) => !board.positions[p].dummy && board.positions[p].rect;
      const deg = [];
      for (let p = 0; p < board.size; p++) deg.push(inPlay(p) ? new Set(undirected[p].filter(inPlay)).size : 0);
      const degs = deg.filter((d) => d > 0);
      const maxDeg = Math.max(...degs), minDeg = Math.min(...degs);
      squareValue = new Float32Array(board.size);
      cornerOf = new Int32Array(board.size).fill(-1);
      for (let p = 0; p < board.size; p++) {
        if (!deg[p]) continue;
        playable++;
        if (minDeg < maxDeg && deg[p] === minDeg) {
          squareValue[p] = 25;                                         // corner
          for (const q of undirected[p]) if (inPlay(q) && deg[q] > minDeg) cornerOf[q] = p;
        } else if (deg[p] < maxDeg) squareValue[p] = 3;                // side
      }
    }
    function evaluateFlipping(state, me, mob) {
      let filled = 0;
      const discs = {}, places = {};
      for (const s of sides) { discs[s] = 0; places[s] = 0; }
      for (let i = 0; i < state.cells.length; i++) {
        const c = state.cells[i];
        if (!c || !(c.owner in discs)) continue;
        filled++;
        discs[c.owner]++;
        let v = squareValue[i];
        if (cornerOf[i] >= 0 && !state.cells[cornerOf[i]]) v -= 10;   // gives the corner away
        places[c.owner] += v;
      }
      const others = sides.filter((s) => s !== me);
      const avg = (o) => (others.length ? others.reduce((a, s) => a + o[s], 0) / others.length : 0);
      const f = playable ? filled / playable : 0;
      let score = (discs[me] - avg(discs)) * (1 + 9 * f * f * f) + (places[me] - avg(places));
      if (useMobility) {
        const count = (side) => {
          if (mob && mob.side === side && mob.n !== undefined) return mob.n;
          if (mob && mob.side !== side && mob.other !== undefined && others.length === 1) return mob.other;
          let n = 0; engine.generate(state, side, { depth: 1 }, () => { n++; return n < 300; }); return n;
        };
        let theirs = 0;
        for (const s of others) theirs += count(s);
        score += (count(me) - theirs / Math.max(1, others.length)) * 3;
      }
      return score;
    }

    const countOff = model.options['recycle captures'] === true;

    // Score of `state` for side `me` (higher is better for me). `mob`, when
    // given, carries move counts the search already knows: { side, n } is the
    // number of moves of the side to move, { other } that of the other side
    // (from the parent position), so they need not be generated again.
    function evaluate(state, me, mob) {
      if (connection) return connection.evaluate(state, me);
      if (flipping) return evaluateFlipping(state, me, mob);
      const material = {};
      const race = {};
      for (const s of sides) { material[s] = 0; race[s] = 0; }
      for (let i = 0; i < state.cells.length; i++) {
        const c = state.cells[i];
        if (!c || !(c.owner in material)) continue;
        material[c.owner] += values.get(c.type) || 1;
        const pt = place.size ? place.get(c.owner + '|' + c.type) : null;
        if (pt) material[c.owner] += pt[i] * 0.1;
        const g = goalDist.get(c.owner);
        if (g && g.types.has(c.type) && g.dist[i] > 0) race[c.owner] += g.dist[i];
      }
      if (countOff) {
        for (const s of sides) for (const [t, n] of Object.entries(state.off[s] || {})) material[s] += n * (values.get(t) || 1);
      }
      const others = sides.filter((s) => s !== me);
      const avg = (obj) => (others.length ? others.reduce((a, s) => a + obj[s], 0) / others.length : 0);
      let score = (material[me] - avg(material)) * 10 - (race[me] - avg(race)) * 0.8;
      if (useMobility) {
        const count = (side) => {
          if (mob && mob.side === side && mob.n !== undefined) return mob.n;
          if (mob && mob.side !== side && mob.other !== undefined && others.length === 1) return mob.other;
          let n = 0; engine.generate(state, side, { depth: 1 }, () => { n++; return n < 300; }); return n;
        };
        let theirs = 0;
        for (const s of others) theirs += count(s);
        score += (Math.min(count(me), 300) - Math.min(theirs, 300) / Math.max(1, others.length)) * 0.4;
      }
      return score;
    }

    return { evaluate, values, sides, place, connection, flipping };
  }

  // ---------------------------------------------------------------------------
  // Connection games (Hex and the like)
  // ---------------------------------------------------------------------------
  //
  // A game counts as a connection game when the sides only ever drop stones
  // (no piece of theirs moves) and every side has two edge zones far apart:
  // Hex gives Black rows 1 and 7, White columns a and g. Of a side's zones that
  // lie on the rim of the board, the two furthest apart are its edges.
  //
  // Evaluation by electrical resistance (as in Queenbee and Hexy): the board is
  // a circuit where own stones conduct well, empty cells resist and enemy
  // stones block; each side's resistance between its two edges is found by
  // relaxation (SOR). Unlike a shortest path, it rewards several independent
  // routes, bridges and wide groups. The score is the log of the ratio of the
  // opponents' resistance to one's own. The current through an empty cell
  // (in either side's circuit) says how much the cell matters: it orders and
  // filters moves in the search.

  function detectConnection(engine, sides, undirected) {
    const { model, board } = engine;
    if (sides.length < 2) return null;
    for (const p of model.pieces.values()) if (!p.dummy && p.moves.length) return null;
    if (![...model.pieces.values()].some((p) => p.drops.length)) return null;

    const cells = [];
    for (let p = 0; p < board.size; p++) if (!board.positions[p].dummy && board.positions[p].rect) cells.push(p);
    const inPlay = new Uint8Array(board.size);
    cells.forEach((p) => { inPlay[p] = 1; });
    const nbrs = [];
    for (let p = 0; p < board.size; p++) nbrs.push([...new Set(undirected[p])].filter((q) => inPlay[q] && q !== p));
    const maxDeg = Math.max(...cells.map((p) => nbrs[p].length));
    const rim = (p) => nbrs[p].length < maxDeg;
    const bfs = (from) => {
      const d = new Int32Array(board.size).fill(-1);
      const q = [...from]; q.forEach((p) => { d[p] = 0; });
      for (let i = 0; i < q.length; i++) for (const n of nbrs[q[i]]) if (d[n] < 0) { d[n] = d[q[i]] + 1; q.push(n); }
      return d;
    };
    let diameter = 0;
    { const d = bfs([cells[0]]); const far = cells.reduce((a, p) => (d[p] > d[a] ? p : a), cells[0]); const d2 = bfs([far]); diameter = Math.max(...cells.map((p) => d2[p])); }

    const edges = new Map();
    for (const side of sides) {
      const sets = [];
      for (const [, byPlayer] of board.zones) {
        const s = byPlayer.get(side);
        if (!s || s.size < 2) continue;
        const list = [...s].filter((p) => inPlay[p]);
        if (list.length >= 2 && list.every(rim) && !sets.some((x) => x.length === list.length && x.every((p) => s.has(p)))) sets.push(list);
      }
      let best = null, bestGap = -1;
      for (let i = 0; i < sets.length; i++) {
        const d = bfs(sets[i]);
        for (let j = i + 1; j < sets.length; j++) {
          const gap = Math.min(...sets[j].map((p) => d[p]));
          if (gap > bestGap) { bestGap = gap; best = [sets[i], sets[j]]; }
        }
      }
      if (!best || bestGap < Math.max(2, diameter / 2)) return null;
      edges.set(side, best);
    }

    // Flat adjacency for the solver
    const idx = new Int32Array(board.size).fill(-1);
    cells.forEach((p, i) => { idx[p] = i; });
    const n = cells.length;
    const start = new Int32Array(n + 1), list = [];
    cells.forEach((p, i) => { start[i] = list.length; for (const q of nbrs[p]) list.push(idx[q]); });
    start[n] = list.length;
    const adj = Int32Array.from(list);
    const edgeA = new Map(), edgeB = new Map();
    for (const [side, [a, b]] of edges) {
      const A = new Uint8Array(n), B = new Uint8Array(n);
      a.forEach((p) => { A[idx[p]] = 1; }); b.forEach((p) => { B[idx[p]] = 1; });
      edgeA.set(side, A); edgeB.set(side, B);
    }
    const R_OWN = 0.1, ITER = n > 80 ? 70 : 50, OMEGA = 1.75;
    const r = new Float64Array(n), V = new Float64Array(n);

    // Virtual connections of `side` (cell indices): bridges between two own
    // stones that share two empty neighbours, and own stones joined to an edge
    // by two empty edge cells. Neither can be cut in one move.
    const own = (state, i, side) => { const c = state.cells[cells[i]]; return !!c && c.owner === side; };
    const empty = (state, i) => !state.cells[cells[i]];
    const extra = new Int32Array(8 * n), extraStart = new Int32Array(n + 1);
    const toEdge = new Uint8Array(n);                     // 1: virtually joined to A, 2: to B
    const nb = (i) => adj.subarray(start[i], start[i + 1]);
    function virtualLinks(state, side) {
      const A = edgeA.get(side), B = edgeB.get(side);
      const lists = [];
      for (let i = 0; i < n; i++) {
        lists.push(null);
        toEdge[i] = 0;
        if (!own(state, i, side)) continue;
        const two = new Map();                              // second neighbour -> common empty cells
        let edgeAEmpty = 0, edgeBEmpty = 0;
        for (const j of nb(i)) {
          if (!empty(state, j)) continue;
          if (A[j]) edgeAEmpty++;
          if (B[j]) edgeBEmpty++;
          for (const k of nb(j)) if (k !== i && own(state, k, side)) two.set(k, (two.get(k) || 0) + 1);
        }
        if (!A[i] && edgeAEmpty >= 2) toEdge[i] |= 1;
        if (!B[i] && edgeBEmpty >= 2) toEdge[i] |= 2;
        const l = [];
        for (const [k, cnt] of two) if (cnt >= 2 && !nb(i).includes(k)) l.push(k);
        lists[i] = l;
      }
      let w = 0;
      for (let i = 0; i < n; i++) { extraStart[i] = w; if (lists[i]) for (const k of lists[i]) if (w < extra.length) extra[w++] = k; }
      extraStart[n] = w;
    }

    // Solves one side's circuit. Returns { R, flow per cell }.
    function solve(state, side, wantFlow) {
      const A = edgeA.get(side), B = edgeB.get(side);
      for (let i = 0; i < n; i++) {
        const c = state.cells[cells[i]];
        r[i] = !c ? 1 : c.owner === side ? R_OWN : -1;        // -1: blocked
        V[i] = 0.5;
      }
      virtualLinks(state, side);
      const GV = 1 / (2 * R_OWN);                           // a virtual connection conducts like a stone
      for (let it = 0; it < ITER; it++) {
        for (let i = 0; i < n; i++) {
          if (r[i] < 0) continue;
          let num = 0, den = 0;
          for (let k = start[i]; k < start[i + 1]; k++) {
            const j = adj[k];
            if (r[j] < 0) continue;
            const g = 1 / (r[i] + r[j]);
            num += g * V[j]; den += g;
          }
          for (let k = extraStart[i]; k < extraStart[i + 1]; k++) { num += GV * V[extra[k]]; den += GV; }
          if (A[i] || (toEdge[i] & 1)) { const g = 1 / (r[i] + 0.01); num += g; den += g; }
          if (B[i] || (toEdge[i] & 2)) { den += 1 / (r[i] + 0.01); }
          if (den > 0) V[i] += OMEGA * (num / den - V[i]);
        }
      }
      let I = 0;
      for (let i = 0; i < n; i++) if ((A[i] || (toEdge[i] & 1)) && r[i] >= 0) I += (1 - V[i]) / (r[i] + 0.01);
      const R = I > 1e-9 ? 1 / I : 1e9;
      if (!wantFlow) return { R };
      const flow = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        if (r[i] < 0) continue;
        let f = 0;
        for (let k = start[i]; k < start[i + 1]; k++) { const j = adj[k]; if (r[j] >= 0) f += Math.abs(V[i] - V[j]) / (r[i] + r[j]); }
        if (A[i] || (toEdge[i] & 1)) f += Math.abs(1 - V[i]) / (r[i] + 0.01);
        if (B[i] || (toEdge[i] & 2)) f += Math.abs(V[i]) / (r[i] + 0.01);
        flow[i] = I > 1e-9 ? f / 2 / I : 0;                    // share of the total current
      }
      return { R, flow };
    }

    // Has `side` joined its two edges with its own stones?
    function connected(state, side) {
      const A = edgeA.get(side), B = edgeB.get(side);
      const seen = new Uint8Array(n), q = [];
      for (let i = 0; i < n; i++) { const c = state.cells[cells[i]]; if (A[i] && c && c.owner === side) { seen[i] = 1; q.push(i); } }
      for (let k = 0; k < q.length; k++) {
        const i = q[k];
        if (B[i]) return true;
        for (let e = start[i]; e < start[i + 1]; e++) {
          const j = adj[e];
          if (seen[j]) continue;
          const c = state.cells[cells[j]];
          if (c && c.owner === side) { seen[j] = 1; q.push(j); }
        }
      }
      return false;
    }

    const memo = new WeakMap();
    function info(state, wantFlow) {
      let m = memo.get(state);
      if (m && (m.flow || !wantFlow)) return m;
      m = { R: new Map(), flow: wantFlow ? new Float64Array(board.size) : null, won: null };
      for (const side of sides) if (connected(state, side)) m.won = side;
      for (const side of sides) {
        const s = solve(state, side, wantFlow);
        m.R.set(side, s.R);
        if (wantFlow) for (let i = 0; i < n; i++) m.flow[cells[i]] += s.flow[i];
      }
      memo.set(state, m);
      return m;
    }

    function evaluate(state, me) {
      const m = info(state, false);
      if (m.won) return m.won === me ? 50000 : -50000;
      const mine = m.R.get(me);
      let theirs = 0, k = 0;
      for (const s of sides) if (s !== me) { theirs += Math.log(m.R.get(s)); k++; }
      return Math.max(-2000, Math.min(2000, 100 * (theirs / Math.max(1, k) - Math.log(mine))));
    }

    // How much each empty cell matters for the side to move: its share of the
    // current in both sides' circuits, plus the cell that saves a bridge the
    // opponent just played into (two own stones not side by side whose two
    // common neighbours were both empty: one is now taken, take the other).
    function hot(state, side) {
      const m = info(state, true);
      const h = Float64Array.from(m.flow);
      const last = state.lastTo;
      if (last >= 0 && state.cells[last] && state.cells[last].owner !== side && inPlay[last]) {
        const own = nbrs[last].filter((p) => state.cells[p] && state.cells[p].owner === side);
        for (let a = 0; a < own.length; a++) for (let b = a + 1; b < own.length; b++) {
          const p = own[a], q = own[b];
          if (nbrs[p].includes(q)) continue;
          for (const c of nbrs[p]) if (c !== last && !state.cells[c] && nbrs[q].includes(c)) h[c] += 10;
        }
      }
      return h;
    }

    return { evaluate, hot, edges, cells: n };
  }

  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  function createSearch(engine) {
    const { model, board } = engine;
    const evaluator = createEvaluator(engine);
    const randomPlayers = new Set(model.players.filter((p) => p.random).map((p) => p.name));
    let tt = new Map();
    const TT_MAX = 400000;

    // --- Position hash (Zobrist): a number for the table of known positions.
    // It covers the pieces (with their attributes), whose turn it is, pieces
    // held off the board (Shogi's hands) and a partial move in progress.
    const typeId = new Map([...model.pieces.keys()].map((k, i) => [k, i + 1]));
    const playerId = new Map(model.players.map((p, i) => [p.name, i + 1]));
    const T = typeId.size + 2, PL = playerId.size + 2, N = board.size;
    let seed = 0x2545F491;
    const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
    const Z1 = new Int32Array(N * T * PL), Z2 = new Int32Array(N * T * PL);
    for (let i = 0; i < Z1.length; i++) { Z1[i] = rnd(); Z2[i] = rnd(); }
    const strHash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h | 0; };
    const hasAttributes = [...model.pieces.values()].some((p) => p.attributes.length);
    let hashSalt = 0;      // the thinking side, so the table keeps scores per side
    function hash(s) {
      let h1 = Math.imul(s.turn + 1, 0x9E3779B1) ^ hashSalt, h2 = Math.imul(s.turn + 7, 0x85EBCA6B);
      const cells = s.cells;
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        if (!c) continue;
        const k = (i * T + (typeId.get(c.type) || 0)) * PL + (playerId.get(c.owner) || 0);
        h1 ^= Z1[k]; h2 ^= Z2[k];
        if (hasAttributes && c.attrs) {
          for (const a in c.attrs) if (c.attrs[a]) { const x = strHash(a + '=' + c.attrs[a]) ^ Math.imul(i + 1, 0x27D4EB2D); h1 ^= x; h2 ^= Math.imul(x, 0x165667B1); }
        }
      }
      for (const pl in s.off) {
        const hand = s.off[pl];
        for (const ty in hand) {
          const n = hand[ty];
          if (!n) continue;
          const x = Math.imul((playerId.get(pl) || 0) * 131 + (typeId.get(ty) || 0) + 1, 0x01000193) ^ Math.imul(n + 1, 0x5bd1e995);
          h1 ^= x; h2 = Math.imul(h2 ^ x, 0x01000193);
        }
      }
      if (s.partial) { h1 ^= Math.imul(s.partial.pos + 3, 0x7FEB352D) ^ strHash(String(s.partial.moveType)); h2 ^= 0x2F1D5A3B; }
      return (h1 >>> 0) * 2097152 + ((h2 >>> 0) & 0x1fffff);
    }

    // --- Moves as numbers, for killer moves and the history table.
    const moveKey = (m) => {
      if (m.pass) return -1;
      const k = ZRF.moves.keyMovement(m);
      const drop = k.from < 0 ? (typeId.get(k.drop) || 0) : 0;
      const promo = k.promote ? (typeId.get(k.promote) || 0) : 0;
      return (((k.from + 1) * (N + 1) + (k.to + 1)) * T + drop) * T + promo;
    };
    const takenValue = (state, m) => {
      if (m.pass) return 0;
      let v = 0;
      for (const p of engine.takenSquares(m)) {
        const c = state.cells[p];
        if (c && c.owner !== m.player) v += (evaluator.values.get(c.type) || 1) + 1;
      }
      return v;
    };
    const isPromotion = (m) => !m.pass && m.movements.some((x) => x.promote);
    const history = new Map();
    const conn = evaluator.connection;

    // Helper players (Hex's Referee) only do bookkeeping for others: their
    // turns are played straight through (first move each time) instead of
    // being searched, as every order of their steps leads to the same place.
    const helpers = new Set(ZRF.model.activePlayers(model).filter((name) => {
      const p = model.players.find((x) => x.name === name);
      const mine = model.turnOrder.turns.filter((tu) => tu.player === name);
      return !(p && p.random) && mine.length > 0 && mine.every((tu) => tu.movesFor !== name) &&
        !model.setup.some((s) => s.player === name);
    }));
    // The side a turn plays for: the player itself, unless it is a helper
    // (the Referee works for Black). In Reversed Reversi, Black places White's
    // discs but plays for Black.
    const sideOfTurn = (turn) => (helpers.has(turn.player) ? turn.movesFor : turn.player);
    function forward(s) {
      for (let k = 0; k < 400 && helpers.size; k++) {
        if (!helpers.has(engine.currentTurn(s).player)) return s;
        if (!s.partial && ZRF.game.result(engine, s, 1)) return s;
        const legal = engine.legalMoves(s, { pseudo: true });
        if (!legal.length) return s;
        s = ZRF.game.play(engine, s, legal.find((m) => !m.pass) || legal[0]);
      }
      return s;
    }

    function think(state, options) {
      const opts = Object.assign({}, LEVELS[options.level] || LEVELS.medium, options);
      const me = sideOfTurn(engine.currentTurn(state));
      hashSalt = strHash('side:' + me);
      const t0 = Date.now();
      const deadline = t0 + opts.timeMs;
      let nodes = 0;
      if (tt.size > TT_MAX) tt = new Map();
      history.clear();
      const killers = [];
      // Repetitions: earlier positions of the game (options.history, a list of
      // states) and those on the line being searched count as a draw, so a
      // side that is ahead steers clear of them and one behind seeks them.
      const seen = new Set((opts.history || []).filter((h) => h && !h.partial).map(hash));
      const onPath = new Set();

      let rootMoves = engine.legalMoves(state);
      if (!rootMoves.length) return null;
      // Moves that leave every piece as it was (only flags or attributes
      // change) are bookkeeping, or tricks: in Twixt, clicking one's own peg
      // enters "manual mode", which forces the opponent to pass. The computer
      // does not choose them while it has real moves.
      const changes = (m) => {
        if (m.pass) return true;
        const after = ZRF.game.play(engine, state, m);
        if (after.partial) return true;
        for (let i = 0; i < state.cells.length; i++) {
          const a = state.cells[i], b = after.cells[i];
          if (!a !== !b || (a && (a.type !== b.type || a.owner !== b.owner))) return true;
        }
        return JSON.stringify(after.off) !== JSON.stringify(state.off);
      };
      const real = rootMoves.filter((m) => !m.pass && changes(m));
      if (real.length && real.length < rootMoves.filter((m) => !m.pass).length) rootMoves = real.concat(rootMoves.filter((m) => m.pass));
      if (rootMoves.length === 1) return { move: rootMoves[0], score: 0, depth: 0, nodes: 0, ms: 0 };
      if (helpers.has(engine.currentTurn(state).player)) return { move: rootMoves.find((m) => !m.pass) || rootMoves[0], score: 0, depth: 0, nodes: 0, ms: 0 };

      const terminal = (s, legal, ply) => {
        if (s.partial) return null;
        const r = ZRF.game.result(engine, s, 1, legal);
        if (!r) return null;
        if (r.winners.includes(me)) return WIN - ply;
        if (r.losers.includes(me) || (r.winners.length && !r.winners.includes(me))) return -WIN + ply;
        return 0;
      };

      // Move ordering: the best move from the table, captures of valuable
      // pieces, promotions, the killer moves of this ply, then the history
      // score (moves that caused cut-offs elsewhere in the tree).
      const order = (s, moves, bestKey, ply) => {
        const k1 = killers[ply * 2], k2 = killers[ply * 2 + 1];
        const h = conn && !s.partial ? conn.hot(s, sideOf(s)) : null;
        const scored = new Array(moves.length);
        for (let i = 0; i < moves.length; i++) {
          const m = moves[i];
          const key = moveKey(m);
          const cap = takenValue(s, m);
          let score;
          if (m.pass) score = -1e9;
          else if (key === bestKey) score = 1e9;
          else if (cap > 0) score = 1e8 + cap * 1000;
          else if (isPromotion(m)) score = 9e7;
          else if (h && h[ZRF.moves.keyMovement(m).to] >= 10) score = 9.5e7;     // saves a bridge
          else if (key === k1) score = 8e7;
          else if (key === k2) score = 7e7;
          else if (h) score = 6e7 * Math.min(1, h[ZRF.moves.keyMovement(m).to]) + (history.get(key) || 0);
          else score = history.get(key) || 0;
          scored[i] = { m, key, score, quiet: cap === 0 && !isPromotion(m) && !m.pass };
        }
        scored.sort((a, b) => b.score - a.score);
        return scored;
      };
      const rememberCut = (x, depth, ply) => {
        if (!x.quiet) return;
        history.set(x.key, (history.get(x.key) || 0) + depth * depth);
        if (killers[ply * 2] !== x.key) { killers[ply * 2 + 1] = killers[ply * 2]; killers[ply * 2] = x.key; }
      };

      // Moves are generated without the "no moving into check" filter, which is
      // slow; instead, a side that can take an enemy royal piece wins on the spot
      // (the previous move was illegal or lost).
      const royalGame = engine.royal.size > 0;
      const gen = (s) => engine.legalMoves(s, { pseudo: true });
      const royalTaken = (s, legal, ply) => {
        if (!royalGame) return null;
        for (const m of legal) if (engine.capturesRoyal(s, m)) return sideOf(s) === me ? WIN - ply : -WIN + ply;
        return null;
      };

      // Chains of partial moves cost no depth for their first CHAIN_FREE steps,
      // and may not come back to a position already on the current chain
      // (Chinese Checkers jumps can go back and forth).
      const CHAIN_FREE = 6;
      const onChain = new Set();
      const EPS = 1e-3;
      const next = (s, m) => forward(ZRF.game.play(engine, s, m));
      const CONN_WIDTH = (ply) => (ply <= 1 ? 16 : 10);
      const sideOf = (s) => sideOfTurn(engine.currentTurn(s));
      // What the evaluation needs to know about move counts (see evaluate)
      const mobInfo = (s, legal, parent) => {
        const side = sideOf(s);
        return { side, n: legal.length, other: parent && parent.side !== side ? parent.n : undefined };
      };

      // `parent`: { side, n } of the position before, for the mobility term.
      function search(s, depth, alpha, beta, ply, chain, parent) {
        // The clock is checked at every position: in some games (19x19 Ayu) one
        // position takes 100 ms.
        if (++nodes && Date.now() > deadline) throw new Abort();
        const legal = gen(s);
        const rt = royalTaken(s, legal, ply);
        if (rt !== null) return rt;
        const t = terminal(s, legal, ply);
        if (t !== null) return t;
        const mob = mobInfo(s, legal, parent);
        if (!legal.length) return evaluator.evaluate(s, me, mob);
        if (depth <= 0) return quiesce(s, legal, alpha, beta, ply, 0, mob);

        const key = hash(s);
        if (!s.partial && ply > 0 && (seen.has(key) || onPath.has(key))) return 0;
        // Scores are from `me`'s point of view, so the table is kept per side:
        // one search object may think for both sides (computer v computer).
        const tkey = key;
        const entry = tt.get(tkey);
        if (entry && entry.depth >= depth) {
          if (entry.flag === 0) return entry.value;
          if (entry.flag === 1 && entry.value >= beta) return entry.value;
          if (entry.flag === -1 && entry.value <= alpha) return entry.value;
        }
        const turn = engine.currentTurn(s);
        let moves = order(s, legal, entry ? entry.best : -2, ply);
        // Connection games: below the first ply, only the cells that matter most.
        if (conn && moves.length > CONN_WIDTH(ply)) moves = moves.slice(0, CONN_WIDTH(ply));

        if (randomPlayers.has(turn.player)) {           // chance node: the average
          let sum = 0;
          for (const x of moves) sum += search(next(s, x.m), depth - 1, -Infinity, Infinity, ply + 1, 0, mob);
          return sum / moves.length;
        }

        const maximise = sideOfTurn(turn) === me;
        const a0 = alpha, b0 = beta;
        let best = maximise ? -Infinity : Infinity, bestKey = -2, searched = 0;
        const pathAdded = !s.partial && !onPath.has(key);
        if (pathAdded) onPath.add(key);
        try {
        for (let i = 0; i < moves.length; i++) {
          const x = moves[i];
          const child = next(s, x.m);
          let ck = null;
          if (child.partial) {
            ck = hash(child);
            if (onChain.has(ck)) continue;                  // going round in circles
            onChain.add(ck);
          }
          const d = child.partial && chain < CHAIN_FREE ? depth : depth - 1;
          const c = child.partial ? chain + 1 : 0;
          let v;
          try {
            if (searched === 0 || (maximise ? alpha === -Infinity : beta === Infinity)) {
              v = search(child, d, alpha, beta, ply + 1, c, mob);
            } else {
              // Principal-variation search: later moves are first tried with a
              // narrow window, and quiet ones that come late also one ply
              // shallower; only a move that looks better is searched again fully.
              const r = x.quiet && depth >= 3 && searched >= 3 && !child.partial ? (searched >= 8 && depth >= 5 ? 2 : 1) : 0;
              if (maximise) {
                v = search(child, d - r, alpha, alpha + EPS, ply + 1, c, mob);
                if (v > alpha && (r > 0 || v < beta)) v = search(child, d, alpha, beta, ply + 1, c, mob);
              } else {
                v = search(child, d - r, beta - EPS, beta, ply + 1, c, mob);
                if (v < beta && (r > 0 || v > alpha)) v = search(child, d, alpha, beta, ply + 1, c, mob);
              }
            }
          } finally {
            if (ck !== null) onChain.delete(ck);
          }
          searched++;
          if (maximise ? v > best : v < best) { best = v; bestKey = x.key; }
          if (maximise) alpha = Math.max(alpha, v); else beta = Math.min(beta, v);
          if (alpha >= beta) { rememberCut(x, depth, ply); break; }
        }
        } finally {
          if (pathAdded) onPath.delete(key);
        }
        // Every move loses the royal piece: checkmate, or stalemate (a draw) if
        // it is not attacked now.
        if (royalGame && Math.abs(best) > WIN / 2 && (maximise ? best < 0 : best > 0) && !s.partial &&
            engine.royal.has(turn.movesFor) && !engine.inCheck(s, turn.movesFor)) {
          const real = engine.legalMoves(s).filter((m) => !m.pass);
          if (!real.length) best = 0;
        }
        if (!searched) return evaluator.evaluate(s, me, mob);   // every move went round in circles
        const flag = best <= a0 ? -1 : best >= b0 ? 1 : 0;
        tt.set(tkey, { depth, value: best, flag, best: bestKey });
        return best;
      }

      // At the leaves, play out captures (and forced continuations) so the
      // evaluation is not taken in the middle of an exchange.
      function quiesce(s, legal, alpha, beta, ply, q, mob) {
        if (++nodes && Date.now() > deadline) throw new Abort();
        const turn = engine.currentTurn(s);
        const stand = evaluator.evaluate(s, me, mob);
        if (q >= 4 || randomPlayers.has(turn.player)) return stand;
        const maximise = sideOfTurn(turn) === me;
        let forcing;
        if (s.partial) forcing = legal.filter((m) => !m.pass);
        else {
          // Only follow captures when they are the exception: in Clobber every
          // move is a capture, and following them all would explode.
          const caps = [];
          for (const m of legal) { const v = takenValue(s, m); if (v > 0) caps.push({ m, v }); }
          if (caps.length > Math.max(6, legal.length / 3)) return stand;
          forcing = caps.sort((a, b) => b.v - a.v).map((x) => x.m);
        }
        if (!forcing.length) return stand;
        let best = stand;
        if (!s.partial) {
          if (maximise) { if (stand >= beta) return stand; alpha = Math.max(alpha, stand); }
          else { if (stand <= alpha) return stand; beta = Math.min(beta, stand); }
        } else {
          best = maximise ? -Infinity : Infinity;
        }
        for (const m of forcing) {
          const child = next(s, m);
          if (child.partial && onChain.has(hash(child))) continue;
          const childLegal = gen(child);
          const t = royalTaken(child, childLegal, ply + 1) ?? terminal(child, childLegal, ply + 1);
          const v = t !== null ? t : quiesce(child, childLegal, alpha, beta, ply + 1, q + 1, mobInfo(child, childLegal, mob));
          if (maximise ? v > best : v < best) best = v;
          if (maximise) alpha = Math.max(alpha, v); else beta = Math.min(beta, v);
          if (alpha >= beta) break;
        }
        return best;
      }

      // Iterative deepening at the root
      if (!state.partial) onPath.add(hash(state));
      const rootMob = mobInfo(state, rootMoves, null);
      let bestMove = rootMoves[0], bestScore = -Infinity, doneDepth = 0;
      let rootOrder = order(state, rootMoves, -2, 0).map((x) => x.m);
      let iterBest = null, iterScore = -Infinity;
      try {
        for (let depth = 1; depth <= opts.maxDepth; depth++) {
          let alpha = -Infinity;
          iterBest = null; iterScore = -Infinity;
          const scores = [];
          for (let i = 0; i < rootOrder.length; i++) {
            const m = rootOrder[i];
            const child = next(state, m);
            const d = child.partial ? depth : depth - 1, c = child.partial ? 1 : 0;
            let v;
            if (i === 0 || alpha === -Infinity || opts.noise) v = search(child, d, alpha, Infinity, 1, c, rootMob);
            else {
              v = search(child, d, alpha, alpha + EPS, 1, c, rootMob);
              if (v > alpha) v = search(child, d, alpha, Infinity, 1, c, rootMob);
            }
            if (opts.noise) v += (Math.random() - 0.5) * opts.noise * 10;
            scores.push({ m, v });
            if (v > iterScore) { iterScore = v; iterBest = m; }
            alpha = Math.max(alpha, iterScore);
          }
          bestMove = iterBest; bestScore = iterScore; doneDepth = depth;
          // Best first next time; the others keep their order (their scores are only bounds).
          rootOrder = [iterBest].concat(rootOrder.filter((m) => m !== iterBest));
          if (Math.abs(bestScore) > WIN / 2) break;          // a forced win or loss is found
          if (Date.now() - t0 > opts.timeMs / 2) break;     // the next depth would not finish
        }
      } catch (e) {
        if (!(e instanceof Abort)) throw e;
        // Out of time: a move that already beat the previous best at this depth
        // is kept; before depth 1 is done, the best move seen so far is used.
        if (!doneDepth && iterBest) { bestMove = iterBest; bestScore = iterScore; }
        else if (iterBest) { bestMove = iterBest; bestScore = iterScore; }
      }
      return { move: bestMove, score: Math.round(bestScore), depth: doneDepth, nodes, ms: Date.now() - t0 };
    }

    return { think, evaluate: evaluator.evaluate, values: evaluator.values };
  }

  // ---------------------------------------------------------------------------
  // Simple helpers (also used by the page)
  // ---------------------------------------------------------------------------

  function randomMove(engine, state) {
    const ms = engine.legalMoves(state);
    return ms.length ? ms[Math.floor(Math.random() * ms.length)] : null;
  }

  // ---------------------------------------------------------------------------
  // Web Worker (T25)
  // ---------------------------------------------------------------------------

  // Code that runs inside the worker. It rebuilds the engine from the ZRF text
  // (trees with classes do not survive postMessage), then answers "think".
  function workerMain() {
    let current = null;      // { id, engine, search }
    let queue = Promise.resolve();
    // Messages are handled strictly in order (init awaits the parser).
    self.onmessage = (e) => { queue = queue.then(() => handle(e.data)); };
    async function handle(d) {
      try {
        if (d.type === 'init') {
          const parsed = await ZRF.parser.load(d.text, { file: d.file, loadInclude: async (p) => (d.includes && d.includes[p]) || null });
          const model = ZRF.model.build(parsed, d.gameIndex);
          const { board } = ZRF.board.build(model);
          const engine = ZRF.moves.createEngine(model, board);
          current = { id: d.id, engine, search: ZRF.ai.createSearch(engine) };
          self.postMessage({ type: 'ready', id: d.id });
        } else if (d.type === 'think') {
          const r = current.search.think(d.state, d.options);
          self.postMessage({ type: 'move', request: d.request, result: r });
        }
      } catch (err) {
        self.postMessage({ type: 'error', request: d.request, message: err.message + '\n' + err.stack });
      }
    }
  }

  // Page side. Falls back to searching on the page if a worker cannot start.
  class Client {
    // info: { text, includes, file, gameIndex, engine }
    constructor(info) {
      this.info = info;
      this.worker = null;
      this.request = 0;
      this.pending = null;
      this.local = null;
    }

    start() {
      if (this.worker || this.local) return;
      try {
        const src = 'self.window = self; self.ZRF = {};\n' +
          ZRFModule.source(['parser', 'model', 'board', 'moves', 'game', 'ai']) +
          '\n(' + workerMain.toString() + ')();';
        const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
        this.worker = new Worker(url);
        URL.revokeObjectURL(url);
        this.worker.onmessage = (e) => this.onMessage(e.data);
        this.worker.onerror = (e) => { console.warn('AI worker failed, searching on the page instead', e.message); this.useLocal(); };
        const { text, includes, file, gameIndex } = this.info;
        this.worker.postMessage({ type: 'init', id: 1, text, includes, file, gameIndex });
      } catch (err) {
        console.warn('Could not start the AI worker, searching on the page instead:', err.message);
        this.useLocal();
      }
    }

    useLocal() {
      if (this.worker) { this.worker.terminate(); this.worker = null; }
      this.local = createSearch(this.info.engine);
      if (this.pending) { const p = this.pending; this.pending = null; this.thinkLocal(p); }
    }

    onMessage(d) {
      if (d.type === 'ready') return;
      if (!this.pending || d.request !== this.pending.request) return;
      const p = this.pending;
      this.pending = null;
      if (d.type === 'move') p.resolve(d.result);
      else p.reject(new Error(d.message));
    }

    // Returns a promise of { move, score, depth, nodes, ms }.
    think(state, options) {
      this.start();
      this.cancel(true);
      return new Promise((resolve, reject) => {
        const p = { request: ++this.request, state, options, resolve, reject };
        this.pending = p;
        if (this.local) this.thinkLocal(p);
        else this.worker.postMessage({ type: 'think', request: p.request, state, options });
      });
    }

    thinkLocal(p) {
      setTimeout(() => {
        if (this.pending !== p) return;
        this.pending = null;
        try { p.resolve(this.local.think(p.state, p.options)); } catch (err) { p.reject(err); }
      }, 20);
    }

    // Stops any thinking. A busy worker cannot be interrupted, so it is
    // replaced (and re-initialised on the next think).
    cancel(keepWorker) {
      if (!this.pending) return;
      this.pending = null;
      if (!keepWorker && this.worker) { this.worker.terminate(); this.worker = null; }
    }

    destroy() {
      this.pending = null;
      if (this.worker) { this.worker.terminate(); this.worker = null; }
    }
  }

  ZRF.ai = { createSearch, createEvaluator, randomMove, Client, LEVELS };
});
