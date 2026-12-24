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
    // Axiom games bring their own evaluation (OnEvaluate, from the side to move)
    if (engine.axiom) {
      const evaluate = (state, me) => {
        const x = Math.max(-WIN / 4, Math.min(WIN / 4, engine.evaluate(state)));
        return engine.currentTurn(state).player === me ? x : -x;
      };
      return { evaluate, values: new Map(), sides: [...new Set(model.turnOrder.turns.map((t) => t.movesFor))], place: new Map(), connection: null, flipping: false };
    }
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
  // Connection games (Hex, Twixt and the like)
  // ---------------------------------------------------------------------------
  //
  // Recognised from the rules, not from game names:
  //  - placement: at the start, nearly all of each side's moves are drops onto
  //    empty cells (rules out chess, Shogi, checkers...);
  //  - two goal edges per side, found among the side's zones; a zone may hold
  //    both edges (Twixt's "borders"), so zones are split into groups of
  //    cells that lie together, and the two groups furthest apart are taken;
  //  - how stones connect: as neighbours (Hex), or through link pieces between
  //    holes a knight's move apart (Twixt), when every step between holes has a
  //    matching link spot (direction "L" + the step's name). Links that would
  //    cross an existing link are blocked, worked out from the holes' centres.
  //
  // Evaluation by electrical resistance (Anshelevich; Hexy, Queenbee): the
  // connection graph is a circuit; each side's resistance between its two
  // edges is found by relaxation (SOR). Unlike a shortest path, it rewards
  // several independent routes, bridges and solid links. The score is the log
  // of the ratio of the opponents' resistance to one's own; a side whose stones
  // already join its two edges has won. The current through an empty cell (in
  // either side's circuit) says how much the cell matters: it orders and
  // filters moves in the search.

  // For the page: the connection-game view of a game, or null.
  function detectConnectionFor(engine) {
    const { model, board } = engine;
    const sides = [...new Set(model.turnOrder.turns.map((t) => t.movesFor))];
    const undirected = [];
    for (let p = 0; p < board.size; p++) undirected.push([]);
    for (const l of board.links) for (let p = 0; p < board.size; p++) if (l[p] >= 0) { undirected[p].push(l[p]); undirected[l[p]].push(p); }
    return detectConnection(engine, sides, undirected);
  }

  function detectConnection(engine, sides, undirected) {
    const { model, board } = engine;
    if (sides.length !== 2) return null;
    const start = ZRF.game.initialState(model, board);

    // 1. Placement: most opening moves of each side are drops onto empty cells
    const targets = new Set();
    for (const side of sides) {
      let total = 0, drops = 0;
      try {
        engine.generate(start, side, { depth: 1 }, (m) => {
          if (m.pass) return true;
          total++;
          const k = ZRF.moves.keyMovement(m);
          if (k.from < 0 && !start.cells[k.to]) { drops++; targets.add(k.to); }
          return total < 3000;
        });
      } catch (e) { return null; }
      if (!total || drops < total * 0.9) return null;
    }

    const centre = (p) => { const r = board.positions[p].rect; return r ? [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2] : null; };
    const inPlay = new Uint8Array(board.size);
    const cells = [];
    for (let p = 0; p < board.size; p++) {
      if (board.positions[p].dummy || !board.positions[p].rect) continue;
      if (targets.has(p)) { inPlay[p] = 1; cells.push(p); }
    }
    // Zone cells where stones can go count too (a side's own edge row may be
    // closed to the side that moves first)
    for (const [, byPlayer] of board.zones) for (const side of sides) {
      const s = byPlayer.get(side);
      if (s) for (const p of s) if (!inPlay[p] && !board.positions[p].dummy && board.positions[p].rect && targets.size && isStoneCell(p)) { inPlay[p] = 1; cells.push(p); }
    }
    function isStoneCell(p) {
      // a cell next to (in the board's links) a drop target, on the same grid spacing
      return undirected[p].some((q) => targets.has(q));
    }
    if (cells.length < 4) return null;
    const ctr = cells.map(centre);
    const idx = new Int32Array(board.size).fill(-1);
    cells.forEach((p, i) => { idx[p] = i; });
    const n = cells.length;

    // Stone-to-stone steps (the board's links between stone cells)
    const pairs = new Map();             // "i,j" -> { a, b, dir }
    for (let d = 0; d < board.directions.length; d++) {
      const l = board.links[d];
      for (const p of cells) {
        const q = l[p];
        if (q < 0 || !inPlay[q]) continue;
        const i = idx[p], j = idx[q];
        const key = Math.min(i, j) + ',' + Math.max(i, j);
        if (!pairs.has(key)) pairs.set(key, { a: Math.min(i, j), b: Math.max(i, j), dirs: [] });
        pairs.get(key).dirs.push({ from: p, dir: board.directions[d] });
      }
    }
    if (!pairs.size) return null;
    const edges = [...pairs.values()];

    // 2. Linked (Twixt) or neighbouring (Hex) stones
    // The link spot of a step in direction d from hole h is reached by the
    // direction "L"+d, either from h itself or from one of h's "tunnel" spots
    // (Twixt: Lese and Lsse lead from a hole to its own spot on each link grid,
    // and the other link directions start from there).
    const tunnels = (h) => board.directions.filter((d) => /^L/.test(d)).map((d) => board.step(h, d, null)).filter((s) => s >= 0 && !inPlay[s]);
    let linked = board.directions.some((d) => /^L/.test(d));
    let withSpot = 0;
    // Only steps with a matching link direction can be links (Twixt also has
    // helper directions such as "reflect" between holes)
    const linkable = edges.filter((e) => e.dirs.some((x) => board.hasDirection('L' + x.dir)));
    if (linked && linkable.length >= edges.length * 0.3) { edges.length = 0; edges.push(...linkable); } else linked = false;
    for (const e of edges) {
      if (!linked) break;
      e.spot = -1;
      for (const { from, dir } of e.dirs) {
        if (!board.hasDirection('L' + dir)) continue;
        for (const s0 of [from].concat(tunnels(from))) {
          const s = board.step(s0, 'L' + dir, null);
          if (s >= 0 && !inPlay[s]) { e.spot = s; break; }
        }
        if (e.spot >= 0) break;
      }
      if (e.spot >= 0) withSpot++;
    }
    // A few links may have no spot (Twixt's corners): those links are impossible
    linked = linked && withSpot >= edges.length * 0.9;

    // 3. Goal edges: groups of zone cells lying together; the two furthest apart
    const dist2 = (u, v) => (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2;
    let spacing = Infinity;
    for (const e of edges) spacing = Math.min(spacing, dist2(ctr[e.a], ctr[e.b]));
    // cells closer than 1.6 x the nearest-neighbour distance (on the screen) lie together
    let minGap = Infinity;
    for (let i = 0; i < Math.min(n, 400); i++) for (let j = i + 1; j < n; j++) { const d = dist2(ctr[i], ctr[j]); if (d > 0 && d < minGap) minGap = d; }
    const near = minGap * 1.6 * 1.6;
    const groups = (list) => {
      const left = new Set(list), out = [];
      while (left.size) {
        const first = left.values().next().value; left.delete(first);
        const g = [first];
        for (let k = 0; k < g.length; k++) for (const o of [...left]) if (dist2(ctr[g[k]], ctr[o]) <= near) { left.delete(o); g.push(o); }
        out.push(g);
      }
      return out;
    };
    let diameter = 0;
    for (let i = 0; i < n; i += Math.max(1, n >> 6)) for (let j = 0; j < n; j++) diameter = Math.max(diameter, dist2(ctr[i], ctr[j]));
    const edgeOf = new Map();
    for (const side of sides) {
      const sets = [];
      for (const [, byPlayer] of board.zones) {
        const s = byPlayer.get(side);
        if (!s) continue;
        const list = [...s].map((p) => idx[p]).filter((i) => i >= 0);
        for (const g of groups(list)) if (g.length >= 2 && !sets.some((x) => x.length === g.length && x.every((i) => g.includes(i)))) sets.push(g);
      }
      let best = null, bestGap = -1;
      for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) {
        if (sets[i].some((x) => sets[j].includes(x))) continue;
        let gap = Infinity;
        for (const x of sets[i]) for (const y of sets[j]) gap = Math.min(gap, dist2(ctr[x], ctr[y]));
        if (gap > bestGap) { bestGap = gap; best = [sets[i], sets[j]]; }
      }
      // The edges must be far apart: at least half way across the board
      if (!best || bestGap < diameter * 0.25) return null;
      edgeOf.set(side, best);
    }

    // Flat adjacency (CSR) with an edge number per entry
    const adjStart = new Int32Array(n + 1), adjList = [], adjEdge = [];
    const per = Array.from({ length: n }, () => []);
    edges.forEach((e, k) => { per[e.a].push([e.b, k]); per[e.b].push([e.a, k]); });
    for (let i = 0; i < n; i++) { adjStart[i] = adjList.length; for (const [j, k] of per[i]) { adjList.push(j); adjEdge.push(k); } }
    adjStart[n] = adjList.length;
    const adj = Int32Array.from(adjList), adjE = Int32Array.from(adjEdge);
    const nbrs = (i) => adj.subarray(adjStart[i], adjStart[i + 1]);

    // Twixt: which links cross which (segments between hole centres)
    let crossers = null;
    if (linked) {
      const cross = (p1, p2, p3, p4) => {
        const o = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
        return o(p1, p2, p3) * o(p1, p2, p4) < 0 && o(p3, p4, p1) * o(p3, p4, p2) < 0;
      };
      crossers = edges.map(() => []);
      const reach = spacing * 9;              // only nearby links can cross
      for (let x = 0; x < edges.length; x++) {
        const e = edges[x];
        for (let y = x + 1; y < edges.length; y++) {
          const f = edges[y];
          if (e.a === f.a || e.a === f.b || e.b === f.a || e.b === f.b) continue;
          if (dist2(ctr[e.a], ctr[f.a]) > reach) continue;
          if (cross(ctr[e.a], ctr[e.b], ctr[f.a], ctr[f.b])) { crossers[x].push(y); crossers[y].push(x); }
        }
      }
    }

    const edgeA = new Map(), edgeB = new Map();
    for (const [side, [a, b]] of edgeOf) {
      const A = new Uint8Array(n), B = new Uint8Array(n);
      a.forEach((i) => { A[i] = 1; }); b.forEach((i) => { B[i] = 1; });
      edgeA.set(side, A); edgeB.set(side, B);
    }
    const R_OWN = 0.1, OMEGA = 1.75;
    const ITER = n > 300 ? 45 : n > 80 ? 70 : 50;
    const GV = 1 / (2 * R_OWN);                 // a solid connection conducts like two own stones
    const r = new Float64Array(n), V = new Float64Array(n), g = new Float64Array(adj.length);
    const toEdge = new Uint8Array(n);           // Hex: 1 virtually joined to A, 2 to B
    const extra = new Int32Array(8 * n), extraStart = new Int32Array(n + 1);
    const stoneAt = (state, i) => state.cells[cells[i]];
    const linkOwner = (state, k) => { const s = edges[k].spot; if (s < 0) return null; const c = state.cells[s]; return c ? c.owner : null; };

    // Conductance of each connection for `side`
    function conductances(state, side) {
      for (let i = 0; i < n; i++) {
        const c = stoneAt(state, i);
        r[i] = !c ? 1 : c.owner === side ? R_OWN : -1;
        toEdge[i] = 0;
      }
      if (linked) {
        // A link of this side conducts fully; a possible link (no enemy peg at
        // either end, its spot free, no link crossing it) conducts like the
        // two holes; anything else is cut.
        for (let i = 0; i < n; i++) for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
          const j = adj[e], k = adjE[e];
          const lo = linkOwner(state, k);
          if (lo === side) { g[e] = GV; continue; }
          if (lo !== null || r[i] < 0 || r[j] < 0 || edges[k].spot < 0) { g[e] = 0; continue; }
          let cut = false;
          for (const x of crossers[k]) { const s = edges[x].spot; if (s >= 0 && state.cells[s]) { cut = true; break; } }
          g[e] = cut ? 0 : 1 / (r[i] + r[j]);
        }
        extraStart.fill(0);
        return;
      }
      for (let i = 0; i < n; i++) for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
        const j = adj[e];
        g[e] = r[i] < 0 || r[j] < 0 ? 0 : 1 / (r[i] + r[j]);
      }
      // Hex: bridges (two own stones with two empty common neighbours) and
      // edge links (an own stone with two empty edge cells) cannot be cut
      const A = edgeA.get(side), B = edgeB.get(side);
      let w = 0;
      for (let i = 0; i < n; i++) {
        extraStart[i] = w;
        if (r[i] !== R_OWN) continue;
        const two = new Map();
        let ea = 0, eb = 0;
        for (const j of nbrs(i)) {
          if (stoneAt(state, j)) continue;
          if (A[j]) ea++;
          if (B[j]) eb++;
          for (const k of nbrs(j)) if (k !== i && r[k] === R_OWN) two.set(k, (two.get(k) || 0) + 1);
        }
        if (!A[i] && ea >= 2) toEdge[i] |= 1;
        if (!B[i] && eb >= 2) toEdge[i] |= 2;
        const ni = nbrs(i);
        for (const [k, cnt] of two) if (cnt >= 2 && !ni.includes(k) && w < extra.length) extra[w++] = k;
      }
      extraStart[n] = w;
    }

    function solve(state, side, wantFlow) {
      const A = edgeA.get(side), B = edgeB.get(side);
      conductances(state, side);
      for (let i = 0; i < n; i++) V[i] = 0.5;
      const ga = (i) => (r[i] < 0 ? 0 : 1 / (r[i] + 0.01));
      for (let it = 0; it < ITER; it++) {
        for (let i = 0; i < n; i++) {
          if (r[i] < 0) continue;
          let num = 0, den = 0;
          for (let e = adjStart[i]; e < adjStart[i + 1]; e++) { const gv = g[e]; if (gv) { num += gv * V[adj[e]]; den += gv; } }
          for (let k = extraStart[i]; k < extraStart[i + 1]; k++) { num += GV * V[extra[k]]; den += GV; }
          if (A[i] || (toEdge[i] & 1)) { const x = ga(i); num += x; den += x; }
          if (B[i] || (toEdge[i] & 2)) den += ga(i);
          if (den > 0) V[i] += OMEGA * (num / den - V[i]);
        }
      }
      let I = 0;
      for (let i = 0; i < n; i++) if ((A[i] || (toEdge[i] & 1)) && r[i] >= 0) I += (1 - V[i]) * ga(i);
      const R = I > 1e-9 ? 1 / I : 1e9;
      if (!wantFlow) return { R };
      const flow = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        if (r[i] < 0) continue;
        let f = 0;
        for (let e = adjStart[i]; e < adjStart[i + 1]; e++) if (g[e]) f += Math.abs(V[i] - V[adj[e]]) * g[e];
        if (A[i] || (toEdge[i] & 1)) f += Math.abs(1 - V[i]) * ga(i);
        if (B[i] || (toEdge[i] & 2)) f += Math.abs(V[i]) * ga(i);
        flow[i] = I > 1e-9 ? f / 2 / I : 0;
      }
      return { R, flow };
    }

    // Do `side`'s stones join its two edges (through links, in Twixt)?
    function connected(state, side) {
      const A = edgeA.get(side), B = edgeB.get(side);
      const own = (i) => { const c = stoneAt(state, i); return !!c && c.owner === side; };
      const seen = new Uint8Array(n), q = [];
      for (let i = 0; i < n; i++) if (A[i] && own(i)) { seen[i] = 1; q.push(i); }
      for (let x = 0; x < q.length; x++) {
        const i = q[x];
        if (B[i]) return true;
        for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
          const j = adj[e];
          if (seen[j] || !own(j)) continue;
          if (linked && linkOwner(state, adjE[e]) !== side) continue;
          seen[j] = 1; q.push(j);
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
      const theirs = m.R.get(sides.find((s) => s !== me));
      return Math.max(-2000, Math.min(2000, 100 * (Math.log(theirs) - Math.log(mine))));
    }

    // How much each empty cell matters for the side to move: its share of the
    // current in both circuits. In Hex, the cell that saves a bridge the
    // opponent just played into comes first.
    function hot(state, side) {
      const m = info(state, true);
      const h = Float64Array.from(m.flow);
      const last = state.lastTo;
      if (!linked && last >= 0 && idx[last] >= 0 && state.cells[last] && state.cells[last].owner !== side) {
        const li = idx[last];
        const own = [...nbrs(li)].filter((j) => { const c = stoneAt(state, j); return c && c.owner === side; });
        for (let x = 0; x < own.length; x++) for (let y = x + 1; y < own.length; y++) {
          const p = own[x], q = own[y];
          if (nbrs(p).includes(q)) continue;
          for (const c of nbrs(p)) if (c !== li && !stoneAt(state, c) && nbrs(q).includes(c)) h[cells[c]] += 10;
        }
      }
      return h;
    }

    // Edges as board positions, for display and tests
    const edgesOut = new Map([...edgeOf].map(([side, [a, b]]) => [side, [a.map((i) => cells[i]), b.map((i) => cells[i])]]));
    // For the tree search (neighbour games only): the bare graph
    const allowed = new Uint8Array(n);
    for (const p of targets) if (idx[p] >= 0) allowed[idx[p]] = 1;
    const graph = linked ? null : { n, adjStart, adj, cells, idx, sides, allowed,
      edges: sides.map((s) => [edgeA.get(s), edgeB.get(s)]) };
    return { evaluate, hot, connected, edges: edgesOut, cells: n, linked, kind: linked ? 'links' : 'neighbours', spotShare: edges.length ? withSpot / edges.length : 0, links: edges.length, graph };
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
      if (s.ax) {
        // Axiom board variables (reserves, links...) and turn
        const b = s.ax.board;
        for (let i = 0; i < b.length; i++) if (b[i]) { h1 = Math.imul(h1 ^ (b[i] + i * 257), 0x01000193); h2 ^= Math.imul(b[i] + 1, i * 2654435761 | 1); }
        h1 ^= Math.imul(s.ax.vars[0] + 11, 0x27D4EB2D);
      }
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

    // --- Connection games: is this a game where each move only adds one
    // stone of the mover to an empty cell, and where conn.connected() is the
    // real goal? Checked once on a few random games played with the rules.
    let fast;            // undefined: not checked yet; null: no
    let fastWhy = '';    // why not (for tests and debugging)
    function fillGame() {
      if (fast !== undefined) return fast;
      fast = null;
      const no = (why) => { fastWhy = why; return null; };
      if (!ZRF.mcts || !conn || !conn.graph) return no('not a neighbour connection game');
      const g = conn.graph;
      try {
        for (let game = 0; game < 3; game++) {
          let s = forward(ZRF.game.initialState(model, board));
          for (let ply = 0; ply < g.n + 5; ply++) {
            const r = s.partial ? null : ZRF.game.result(engine, s, 1);
            const joined = g.sides.filter((side) => conn.connected(s, side));
            if (r) {
              const won = r.winners.length === 1 ? r.winners[0] : r.losers.length === 1 ? g.sides.find((x) => x !== r.losers[0]) : null;
              if (!joined.length || r.draw || won !== joined[0]) return no('the game ended (' + (r.reason || '') + ') but the joined sides were [' + joined + ']');
              break;
            }
            // (a joined side may not have won yet: Hex's Referee traces one
            // chain at a time and can take a few turns to see it)
            const ms = engine.legalMoves(s).filter((m) => !m.pass);
            if (!ms.length) break;
            const m = ms[Math.floor(Math.random() * ms.length)];
            const side = sideOfTurn(engine.currentTurn(s));
            const next = forward(ZRF.game.play(engine, s, m));
            if (!addsOne(s, next, m, side)) return no('the move ' + engine.describe(m, s) + ' does more than add one stone');
            s = next;
          }
        }
      } catch (e) { return no('error: ' + e.message); }
      fast = ZRF.mcts.create(g);
      return fast;
    }
    // The move put one stone of `side` on its target and changed no other owner
    function addsOne(before, after, m, side) {
      const k = ZRF.moves.keyMovement(m);
      if (k.from >= 0 || conn.graph.idx[k.to] < 0 || before.cells[k.to]) return false;
      for (let i = 0; i < before.cells.length; i++) {
        const a = before.cells[i], b = after.cells[i];
        if (i === k.to) { if (!b || b.owner !== side) return false; continue; }
        if (!a !== !b || (a && a.owner !== b.owner)) return false;
      }
      return sideOfTurn(engine.currentTurn(after)) !== side || !!ZRF.game.result(engine, after, 1);
    }

    function treeSearch(state, rootMoves, opts, me, t0) {
      if (state.partial) return null;
      const F = fillGame();
      if (!F) return null;
      const g = conn.graph, si = g.sides.indexOf(me);
      if (si < 0) return null;
      const col = new Int8Array(g.n);
      for (let i = 0; i < g.n; i++) {
        const c = state.cells[g.cells[i]];
        if (!c) continue;
        const k = g.sides.indexOf(c.owner);
        if (k < 0) return null;
        col[i] = k + 1;
      }
      const moves = rootMoves.filter((m) => !m.pass);
      if (!moves.length) return null;
      const cellsOf = [];
      for (const m of moves) {
        const k = ZRF.moves.keyMovement(m);
        if (k.from >= 0 || g.idx[k.to] < 0 || col[g.idx[k.to]]) return null;
        cellsOf.push(g.idx[k.to]);
      }
      if (new Set(cellsOf).size !== cellsOf.length) return null;
      // A few of this position's moves, played with the rules
      for (let x = 0; x < Math.min(4, moves.length); x++) {
        const m = moves[Math.floor((x * moves.length) / 4)];
        if (!addsOne(state, forward(ZRF.game.play(engine, state, m)), m, me)) return null;
      }
      const hot = conn.hot(state, me);
      let top = 0;
      for (const m of moves) top = Math.max(top, hot[ZRF.moves.keyMovement(m).to] || 0);
      const prior = moves.map((m) => (top > 0 ? (hot[ZRF.moves.keyMovement(m).to] || 0) / top : 0));
      const deadline = t0 + opts.timeMs;
      const r = F.think({ col, t: si, moves: cellsOf, prior, deadline, solveUntil: t0 + opts.timeMs * (col.reduce((e, c) => e + (c ? 0 : 1), 0) <= 40 ? 0.3 : 0.1),
        seed: 1 + ((opts.split && opts.split.index) || 0) * 7919 + (Date.now() & 0xffff) });
      const best = moves[r.best];
      const visits = r.visits.reduce((a, b) => a + b, 0);
      const rate = r.visits[r.best] ? r.wins[r.best] / r.visits[r.best] : 0.5;
      const score = r.proven[r.best] === 1 || r.rootRes === 1 ? WIN - 1 : r.rootRes === -1 ? -WIN + 1 : Math.round((rate - 0.5) * 2000);
      return { move: best, score, depth: r.depth, nodes: r.playouts + r.solverNodes, ms: Date.now() - t0, byDepth: [],
        method: 'mcts', playouts: r.playouts, solverNodes: r.solverNodes, rate,
        tree: { moves, visits: r.visits, wins: r.wins, proven: r.proven, total: visits } };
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
      // Connection games where a move only adds a stone: Monte Carlo tree
      // search with a solver (src/connect-mcts.js), except at the easy level
      if (conn && conn.graph && !(opts.noise > 0.3) && opts.mcts !== false) {
        const r = treeSearch(state, rootMoves, opts, me, t0);
        if (r) return r;
      }
      // Several workers (T28c): each searches its share of the root moves,
      // every count-th one starting at index; the page compares the results.
      if (opts.split && opts.split.count > 1) {
        const { index, count } = opts.split;
        rootMoves = rootMoves.filter((_, i) => i % count === index);
        if (!rootMoves.length) return { move: null, score: -Infinity, depth: 0, nodes: 0, ms: 0, byDepth: [], empty: true };
      }
      const byDepth = [];             // best move and score after each completed depth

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
          byDepth.push({ depth, move: bestMove, score: bestScore });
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
      return { move: bestMove, score: Math.round(bestScore), depth: doneDepth, nodes, ms: Date.now() - t0, byDepth };
    }

    return { think, evaluate: evaluator.evaluate, values: evaluator.values,
      treeSearchable: () => { fillGame(); return fast ? '' : fastWhy; } };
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
          const engine = d.axiom ? ZRF.axiom.createEngine(model, board, new Map(d.axiom.files), d.axiom.title)
            : ZRF.moves.createEngine(model, board);
          current = { id: d.id, engine, search: ZRF.ai.createSearch(engine) };
          self.postMessage({ type: 'ready', id: d.id });
        } else if (d.type === 'think') {
          if (d.globals && current.engine.setGlobals) current.engine.setGlobals(d.globals);
          const r = current.search.think(d.state, d.options);
          self.postMessage({ type: 'move', request: d.request, result: r });
        }
      } catch (err) {
        self.postMessage({ type: 'error', request: d.request, message: err.message + '\n' + err.stack });
      }
    }
  }

  // Combines the results of workers that each searched a share of the root
  // moves (T28c). Scores are only comparable at the same depth, so the
  // deepest depth every worker completed is used; a worker that found a
  // forced win or loss keeps that result at every deeper depth.
  function combine(results) {
    const real = results.filter((r) => r && !r.empty);
    if (!real.length) return null;
    const quick = real.find((r) => r.depth === 0 && r.nodes === 0);
    if (quick) return quick;                              // one move only, or a helper's turn
    // Tree searches (each worker grew its own tree over all the moves): add
    // up the visits; a move proven to win is played, proven losses are left out
    if (real.every((r) => r.tree)) {
      const moves = real[0].tree.moves, K = moves.length;
      const v = new Array(K).fill(0), w = new Array(K).fill(0), pr = new Array(K).fill(0);
      for (const r of real) for (let k = 0; k < K; k++) {
        v[k] += r.tree.visits[k] || 0; w[k] += r.tree.wins[k] || 0;
        if (r.tree.proven[k] === 1) pr[k] = 1; else if (r.tree.proven[k] === -1 && pr[k] !== 1) pr[k] = -1;
      }
      let best = pr.indexOf(1);
      if (best < 0) for (let k = 0; k < K; k++) if ((pr[k] !== -1 || pr.every((x) => x === -1)) && (best < 0 || v[k] > v[best])) best = k;
      const rate = v[best] ? w[best] / v[best] : 0.5;
      return { move: moves[best], score: pr[best] === 1 ? WIN - 1 : Math.round((rate - 0.5) * 2000), method: 'mcts', rate,
        depth: Math.max(...real.map((r) => r.depth)), nodes: real.reduce((n, r) => n + r.nodes, 0),
        playouts: real.reduce((n, r) => n + r.playouts, 0), solverNodes: real.reduce((n, r) => n + r.solverNodes, 0),
        ms: Math.max(...real.map((r) => r.ms)), workers: results.length };
    }
    const nodes = real.reduce((n, r) => n + r.nodes, 0);
    const ms = Math.max(...real.map((r) => r.ms));
    const decided = (r) => r.byDepth.length && Math.abs(r.byDepth[r.byDepth.length - 1].score) > WIN / 2;
    const open = real.filter((r) => !decided(r));
    const D = open.length ? Math.min(...open.map((r) => r.depth)) : Math.max(...real.map((r) => r.depth));
    let best = null;
    for (const r of real) {
      let at = null;
      for (const x of r.byDepth) if (x.depth <= D) at = x;         // its result at depth D (or its decided one)
      if (!at && r.move) at = { depth: r.depth, move: r.move, score: r.score };   // nothing completed: its best guess
      if (at && (!best || at.score > best.score)) best = at;
    }
    if (!best) return Object.assign({}, real[0], { nodes, ms });
    return { move: best.move, score: Math.round(best.score), depth: D, nodes, ms, workers: results.length };
  }

  // Page side: a pool of workers (one per core, at most 4). Falls back to
  // searching on the page if a worker cannot start.
  const WORKERS = () => Math.max(1, Math.min(4, (ZRF.ai && ZRF.ai.workers) || (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 2));
  class Client {
    // info: { text, includes, file, gameIndex, engine }
    constructor(info) {
      this.info = info;
      this.workers = [];
      this.request = 0;
      this.pending = null;
      this.local = null;
    }

    start() {
      if (this.workers.length || this.local) return;
      try {
        const src = 'self.window = self; self.ZRF = {};\n' +
          ZRFModule.source(['parser', 'model', 'board', 'moves', 'game', 'forth', 'axiom', 'mcts', 'ai']) +
          '\n(' + workerMain.toString() + ')();';
        const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
        const { text, includes, file, gameIndex, axiom } = this.info;
        const n = WORKERS();
        for (let i = 0; i < n; i++) {
          const w = new Worker(url);
          w.onmessage = (e) => this.onMessage(i, e.data);
          w.onerror = (e) => { console.warn('AI worker failed, searching on the page instead', e.message); this.useLocal(); };
          w.postMessage({ type: 'init', id: 1, text, includes, file, gameIndex, axiom });
          this.workers.push(w);
        }
        URL.revokeObjectURL(url);
      } catch (err) {
        console.warn('Could not start the AI workers, searching on the page instead:', err.message);
        this.useLocal();
      }
    }

    stopWorkers() {
      for (const w of this.workers) w.terminate();
      this.workers = [];
    }

    useLocal() {
      this.stopWorkers();
      this.local = createSearch(this.info.engine);
      if (this.pending) { const p = this.pending; this.pending = null; this.thinkLocal(p); }
    }

    onMessage(i, d) {
      if (d.type === 'ready') return;
      const p = this.pending;
      if (!p || d.request !== p.request) return;
      if (d.type !== 'move') { this.pending = null; p.reject(new Error(d.message)); return; }
      p.results[i] = d.result;
      if (++p.got < p.results.length) return;
      this.pending = null;
      p.resolve(combine(p.results));
    }

    // Returns a promise of { move, score, depth, nodes, ms }.
    think(state, options) {
      this.start();
      this.cancel(true);
      return new Promise((resolve, reject) => {
        const n = this.workers.length || 1;
        const p = { request: ++this.request, state, options, resolve, reject, results: new Array(n), got: 0 };
        this.pending = p;
        if (this.local) { this.thinkLocal(p); return; }
        const eng = this.info.engine;
        const globals = eng && eng.globals ? eng.globals() : null;     // Axiom games
        this.workers.forEach((w, i) => w.postMessage({ type: 'think', request: p.request, state, globals,
          options: Object.assign({}, options, n > 1 ? { split: { index: i, count: n } } : {}) }));
      });
    }

    thinkLocal(p) {
      setTimeout(() => {
        if (this.pending !== p) return;
        this.pending = null;
        try { p.resolve(this.local.think(p.state, p.options)); } catch (err) { p.reject(err); }
      }, 20);
    }

    // Stops any thinking. A busy worker cannot be interrupted, so the workers
    // are replaced (and re-initialised on the next think).
    cancel(keepWorker) {
      if (!this.pending) return;
      this.pending = null;
      if (!keepWorker) this.stopWorkers();
    }

    destroy() {
      this.pending = null;
      this.stopWorkers();
    }
  }

  ZRF.ai = { createSearch, createEvaluator, randomMove, Client, LEVELS, combine, detectConnection: (engine) => detectConnectionFor(engine) };
});
