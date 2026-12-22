// Stronger play for connection games where every move puts one stone on an
// empty cell and nothing else changes (Hex and its relatives).
//
//   ZRF.mcts.create(graph)   graph = { n, adjStart, adj, edges: [[A0, B0], [A1, B1]], allowed }
//     .think(opts)           Monte Carlo tree search, after a proof-number solver
//     .connected(col, s)     do side s's stones join its edges?
//     .winCells(col, s)      empty cells where side s would join its edges at once
//
// Positions are Int8Array colours per cell: 0 empty, 1 side 0, 2 side 1.
//
// Methods, from the computer Hex literature:
//  - Monte Carlo tree search (UCT) with RAVE / all-moves-as-first statistics
//    (Gelly & Silver 2007), as in MoHex (Arneson, Hayward & Henderson 2010):
//    on a full Hex board exactly one side is connected, so a random filling
//    of the board is a quick, unbiased guess at who wins, and every cell a
//    side ended up holding shares the credit.
//  - Playouts answer an intrusion into a bridge by taking the bridge's other
//    cell, the one pattern MoHex found most valuable.
//  - Tactics in the tree: a side that can join its edges at once wins; a side
//    facing one such cell must take it; facing two, it has lost. Proven wins
//    and losses are backed up the tree (MCTS-Solver, Winands, Björnsson &
//    Saito 2008), so decided lines stop taking time.
//  - Proof-number search (Allis 1994) with the same tactics, run first with a
//    share of the time: it plays a proven win, and drops proven losing moves
//    before the tree search starts.
//  - At the root, the current through each cell in the resistance evaluation
//    (Anshelevich) gives the tree search a head start.
ZRFModule('mcts', function (ZRF) {
  'use strict';

  function create(graph) {
    const { n, adjStart, adj } = graph;
    const edges = graph.edges;                       // [side][0|1] -> Uint8Array
    const allowed = graph.allowed || new Uint8Array(n).fill(1);

    // Adjacency matrix, for the bridge patterns
    const isAdj = new Uint8Array(n * n);
    for (let i = 0; i < n; i++) for (let e = adjStart[i]; e < adjStart[i + 1]; e++) isAdj[i * n + adj[e]] = 1;

    // Bridge patterns: when a stone lands on c, and p, q (not neighbours of
    // each other) have exactly two common neighbours, c and o, then p-q was a
    // bridge and o saves it.
    const patStart = new Int32Array(n + 1), pat = [];
    for (let c = 0; c < n; c++) {
      patStart[c] = pat.length / 3;
      const nb = adj.subarray(adjStart[c], adjStart[c + 1]);
      for (let x = 0; x < nb.length; x++) for (let y = x + 1; y < nb.length; y++) {
        const p = nb[x], q = nb[y];
        if (isAdj[p * n + q]) continue;
        let other = -1, count = 0;
        for (let e = adjStart[p]; e < adjStart[p + 1]; e++) { const k = adj[e]; if (isAdj[q * n + k]) { count++; if (k !== c) other = k; } }
        if (count === 2 && other >= 0) pat.push(p, q, other);
      }
    }
    patStart[n] = pat.length / 3;
    const PAT = Int32Array.from(pat);

    // --- Connectivity (stamped marks instead of clearing arrays)
    const markA = new Int32Array(n), markB = new Int32Array(n), stack = new Int32Array(n);
    let stamp = 1;

    function connected(col, s) {
      const [EA, EB] = edges[s], me = s + 1, st = ++stamp;
      let top = 0;
      for (let i = 0; i < n; i++) if (EA[i] && col[i] === me) { markA[i] = st; stack[top++] = i; }
      while (top) {
        const i = stack[--top];
        if (EB[i]) return true;
        for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
          const j = adj[e];
          if (col[j] === me && markA[j] !== st) { markA[j] = st; stack[top++] = j; }
        }
      }
      return false;
    }

    // Own stones joined to edge E (stamped into mark)
    function grow(col, me, E, mark, st) {
      let top = 0;
      for (let i = 0; i < n; i++) if (E[i] && col[i] === me) { mark[i] = st; stack[top++] = i; }
      while (top) {
        const i = stack[--top];
        for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
          const j = adj[e];
          if (col[j] === me && mark[j] !== st) { mark[j] = st; stack[top++] = j; }
        }
      }
    }
    // Empty cells that would join side s's two edges, up to `max` of them
    function winCells(col, s, max) {
      const [EA, EB] = edges[s], me = s + 1, st = ++stamp;
      grow(col, me, EA, markA, st); grow(col, me, EB, markB, st);
      const out = [];
      for (let c = 0; c < n; c++) {
        if (col[c] || !allowed[c]) continue;
        let a = EA[c] === 1, b = EB[c] === 1;
        for (let e = adjStart[c]; e < adjStart[c + 1] && !(a && b); e++) {
          const j = adj[e];
          if (markA[j] === st) a = true;
          if (markB[j] === st) b = true;
        }
        if (a && b) { out.push(c); if (out.length >= (max || n)) break; }
      }
      return out;
    }

    // --- Virtual connection: side s's stones join its edges through solid
    // links, bridges (two empty common neighbours) and edge templates (a
    // stone with two empty edge cells next to it), every carrier pair kept
    // apart from the others. The opponent cannot stop it: an intrusion into
    // one pair is answered in the same pair. (Greedy, so it can miss some.)
    const used = new Int32Array(n), vmark = new Int32Array(n), vq = new Int32Array(n);
    function edgePair(col, i, E) {
      let a = -1;
      for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
        const j = adj[e];
        if (E[j] && !col[j]) { if (a < 0) a = j; else return [a, j]; }
      }
      return null;
    }
    function virtual(col, s) {
      const [EA, EB] = edges[s], me = s + 1, st = ++stamp;
      let top = 0;
      const take = (x, y) => { if (used[x] === st || used[y] === st) return false; used[x] = st; used[y] = st; return true; };
      for (let i = 0; i < n; i++) {
        if (col[i] !== me) continue;
        let ok = EA[i] === 1;
        if (!ok) { const pr = edgePair(col, i, EA); if (pr && take(pr[0], pr[1])) ok = true; }
        if (ok) { vmark[i] = st; vq[top++] = i; }
      }
      for (let h = 0; h < top; h++) {
        const i = vq[h];
        if (EB[i]) return true;
        const pr = edgePair(col, i, EB);
        if (pr && used[pr[0]] !== st && used[pr[1]] !== st) return true;
        for (let e = adjStart[i]; e < adjStart[i + 1]; e++) {
          const c = adj[e];
          if (col[c] === me) { if (vmark[c] !== st) { vmark[c] = st; vq[top++] = c; } continue; }
          if (col[c] || used[c] === st) continue;
          // bridges through the empty neighbour c: i and k share c and o
          for (let k3 = patStart[c]; k3 < patStart[c + 1]; k3++) {
            const p = PAT[3 * k3], q = PAT[3 * k3 + 1], o = PAT[3 * k3 + 2];
            const k = p === i ? q : q === i ? p : -1;
            if (k < 0 || col[k] !== me || vmark[k] === st || col[o] || used[o] === st) continue;
            used[c] = st; used[o] = st; vmark[k] = st; vq[top++] = k;
            break;
          }
        }
      }
      return false;
    }

    // --- Random numbers (xorshift)
    let seed = 0x9E3779B9;
    const rand = (k) => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return ((seed >>> 0) % k); };

    // --- Playout: fill the board at random, saving bridges. Returns the
    // winning side (0, 1) or -1 when neither joined its edges.
    const E = new Int32Array(n), posE = new Int32Array(n);
    function playout(col, t, last) {
      let cnt = 0;
      for (let i = 0; i < n; i++) if (!col[i] && allowed[i]) { posE[i] = cnt; E[cnt++] = i; }
      while (cnt > 0) {
        let mv = -1;
        if (last >= 0) {
          const me = t + 1;
          for (let k = patStart[last]; k < patStart[last + 1]; k++) {
            const o = PAT[3 * k + 2];
            if (col[o] === 0 && col[PAT[3 * k]] === me && col[PAT[3 * k + 1]] === me && allowed[o]) { mv = o; break; }
          }
        }
        if (mv < 0) mv = E[rand(cnt)];
        const at = posE[mv], tail = E[--cnt];
        E[at] = tail; posE[tail] = at;
        col[mv] = t + 1; last = mv; t ^= 1;
      }
      if (connected(col, 0)) return 0;
      if (connected(col, 1)) return 1;
      return -1;
    }

    // --- Position analysis shared by the tree search and the solver.
    // res: +1 the side to move wins, -1 it loses, 0 open; moves: what to try.
    function analyse(col, t, hasParent) {
      if (hasParent && connected(col, t ^ 1)) return { res: -1, moves: [] };
      const wins = winCells(col, t, 1);
      if (wins.length) return { res: 1, moves: wins };
      if (useVirtual) {
        if (virtual(col, t ^ 1)) return { res: -1, moves: [] };
        if (virtual(col, t)) return { res: 1, moves: firstEmpty(col), vc: true };
      }
      const threats = winCells(col, t ^ 1, 2);
      if (threats.length >= 2) return { res: -1, moves: [] };
      if (threats.length === 1) return { res: 0, moves: threats };
      const moves = [];
      for (let i = 0; i < n; i++) if (!col[i] && allowed[i]) moves.push(i);
      return { res: 0, moves };
    }

    let useVirtual = true;
    const firstEmpty = (col) => { for (let i = 0; i < n; i++) if (!col[i] && allowed[i]) return [i]; return []; };

    // --- Proof-number search: does the side to move at the root win?
    // Positions reached by different move orders are shared (a table keyed
    // by a Zobrist hash), so the search tree is a graph; values are backed up
    // along the path that was followed down.
    const Z = [new Float64Array(n), new Float64Array(n)];
    for (let i = 0; i < n; i++) for (let s = 0; s < 2; s++) Z[s][i] = Math.floor(Math.random() * 2 ** 52);
    const zx = (h, c, s) => { const a = Z[s][c]; return (((h % 2 ** 26) ^ (a % 2 ** 26)) + 2 ** 26 * ((Math.floor(h / 2 ** 26)) ^ Math.floor(a / 2 ** 26))); };

    function solve(col0, t0, rootMoves, deadline, maxNodes) {
      const col = Int8Array.from(col0);
      const INF = 1e9;
      const table = new Map();
      const root = { t: t0, h: 0, kids: null, pn: 1, dn: 1 };
      let nodes = 0;
      const set = (nd, res) => {
        // res from the point of view of the side to move at nd
        const rootWins = (res > 0) === (nd.t === t0);
        nd.pn = rootWins ? 0 : INF; nd.dn = rootWins ? INF : 0;
      };
      function expand(nd, isRoot) {
        const a = analyse(col, nd.t, !isRoot);
        if (a.res && !(isRoot && a.vc)) { set(nd, a.res); nd.kids = []; return; }
        let moves = a.moves;
        if (isRoot) moves = a.moves.length === 1 && rootMoves.includes(a.moves[0]) ? a.moves : rootMoves;
        nd.kids = moves.map((c) => {
          const h = zx(nd.h, c, nd.t);
          let k = isRoot ? null : table.get(h);
          if (!k) { k = { t: nd.t ^ 1, h, kids: null, pn: 1, dn: 1 }; table.set(h, k); nodes++; }
          return { cell: c, node: k };
        });
        update(nd);
      }
      function update(nd) {
        const or = nd.t === t0;
        let pn = or ? INF : 0, dn = or ? 0 : INF;
        for (const { node: k } of nd.kids) {
          if (or) { pn = Math.min(pn, k.pn); dn = Math.min(INF, dn + k.dn); }
          else { pn = Math.min(INF, pn + k.pn); dn = Math.min(dn, k.dn); }
        }
        nd.pn = pn; nd.dn = dn;
      }
      expand(root, true);
      const path = [], cellsDown = [];
      let iter = 0;
      while (root.pn && root.dn && nodes < maxNodes) {
        if ((++iter & 31) === 0 && Date.now() > deadline) break;
        // Down to the most-proving node
        let nd = root;
        path.length = 0; cellsDown.length = 0;
        while (nd.kids && nd.kids.length) {
          const or = nd.t === t0;
          let best = nd.kids[0];
          for (const e of nd.kids) if (or ? e.node.pn < best.node.pn : e.node.dn < best.node.dn) best = e;
          path.push(nd);
          col[best.cell] = nd.t + 1; cellsDown.push(best.cell);
          nd = best.node;
        }
        if (!nd.kids) expand(nd, false);
        for (let i = path.length - 1; i >= 0; i--) update(path[i]);
        for (const c of cellsDown) col[c] = 0;
        if (table.size > maxNodes) break;
      }
      const winE = root.pn === 0 ? root.kids.find((e) => e.node.pn === 0) : null;
      const losing = new Set(root.dn === 0 ? [] : root.kids.filter((e) => e.node.dn === 0).map((e) => e.cell));
      return { win: winE ? winE.cell : -1, lost: root.dn === 0, losing, nodes };
    }

    // --- Monte Carlo tree search
    const RAVE_K = 600, C = 0.12, PRIOR_N = 40;
    class Node {
      constructor(t, moves, res) {
        const K = moves.length;
        this.t = t; this.c = Int16Array.from(moves); this.K = K; this.res = res;
        this.n = new Float32Array(K); this.w = new Float32Array(K);
        this.rn = new Float32Array(K); this.rw = new Float32Array(K);
        this.kids = new Array(K).fill(null);
        this.N = 0; this.lost = 0; this.counted = false;
      }
    }

    function select(nd) {
      let best = -1, bestV = -Infinity;
      const logN = Math.log(nd.N + 1), off = nd.K > 1 ? rand(nd.K) : 0;
      for (let x = 0; x < nd.K; x++) {
        const k = (x + off) % nd.K;
        const kid = nd.kids[k];
        if (kid) { if (kid.res === -1) return k; if (kid.res === 1) continue; }
        const n = nd.n[k], rn = nd.rn[k];
        let v = 0.5;
        if (n + rn > 0) {
          const beta = rn / (rn + n + (rn * n) / RAVE_K);
          v = (1 - beta) * (n ? nd.w[k] / n : 0) + beta * (rn ? nd.rw[k] / rn : 0);
        }
        v += C * Math.sqrt(logN / (n + 1));
        if (v > bestV) { bestV = v; best = k; }
      }
      return best < 0 ? 0 : best;
    }

    // opts: { col, t, moves (root cells), prior (per root move, 0..1 or null),
    //         deadline, solveUntil, seed, nodeCap }
    function think(opts) {
      seed = (opts.seed * 0x9E3779B1) | 1;
      const t0 = Date.now();
      const col0 = opts.col, T = opts.t;
      let rootMoves = opts.moves.slice();

      // Immediate tactics at the root
      const a = analyse(col0, T, false);
      const quick = (cell, why) => ({ moves: rootMoves, best: rootMoves.indexOf(cell), visits: rootMoves.map((c) => (c === cell ? 1 : 0)), wins: rootMoves.map(() => 0), proven: rootMoves.map((c) => (c === cell ? why : 0)), rootRes: why, playouts: 0, solverNodes: 0, ms: Date.now() - t0, depth: 1 });
      if (a.res > 0 && !a.vc && rootMoves.includes(a.moves[0])) return quick(a.moves[0], 1);

      // 1. Solver
      let solverNodes = 0, losing = new Set();
      if (opts.solveUntil > t0) {
        const s = solve(col0, T, rootMoves, opts.solveUntil, opts.solverCap || 400000);
        solverNodes = s.nodes;
        if (s.win >= 0) { const r = quick(s.win, 1); r.solverNodes = solverNodes; return r; }
        losing = s.losing;
      }
      if (a.moves.length === 1 && rootMoves.includes(a.moves[0])) rootMoves = [a.moves[0]].concat(rootMoves.filter((c) => c !== a.moves[0]));
      let treeMoves = rootMoves.filter((c) => !losing.has(c));
      if (a.moves.length === 1 && treeMoves.includes(a.moves[0])) treeMoves = [a.moves[0]];
      if (!treeMoves.length) treeMoves = rootMoves.slice();

      // 2. Tree search
      const root = new Node(T, treeMoves, 0);
      if (opts.prior) for (let k = 0; k < treeMoves.length; k++) {
        const p = opts.prior[rootMoves.indexOf(treeMoves[k])] || 0;
        root.rn[k] = PRIOR_N; root.rw[k] = PRIOR_N * (0.35 + 0.3 * p);
      }
      const EXPAND = n > 60 ? 6 : 2;
      const cap = opts.nodeCap || Math.max(2000, Math.floor(6e7 / (16 * n * n)));
      const col = new Int8Array(n);
      const pathN = [], pathK = [];
      let playouts = 0, nodes = 1, maxDepth = 0;
      while (true) {
        if ((playouts & 63) === 0 && Date.now() > opts.deadline) break;
        if (root.res !== 0) break;
        col.set(col0);
        let nd = root, t = T, d = 0, last = -1, winner = -2, filled = false;
        while (true) {
          if (nd.res !== 0) { winner = nd.res > 0 ? t : t ^ 1; break; }
          const k = select(nd);
          const cell = nd.c[k];
          col[cell] = t + 1; pathN[d] = nd; pathK[d] = k; d++;
          last = cell; t ^= 1;
          let kid = nd.kids[k];
          if (!kid) {
            if (nd.n[k] + 1 >= EXPAND && nodes < cap) {
              const an = analyse(col, t, true);
              kid = nd.kids[k] = new Node(t, an.res ? [] : an.moves, an.res);
              nodes++;
              if (an.res) { winner = an.res > 0 ? t : t ^ 1; break; }
            }
            winner = playout(col, t, last); filled = true;
            break;
          }
          nd = kid;
        }
        if (d > maxDepth) maxDepth = d;
        playouts++;
        // Back up results, RAVE and proven values
        for (let i = d - 1; i >= 0; i--) {
          const p = pathN[i], k = pathK[i], mover = p.t;
          const score = winner === mover ? 1 : winner < 0 ? 0.5 : 0;
          p.N++; p.n[k]++; p.w[k] += score;
          if (filled) {
            const me = mover + 1;
            for (let j = 0; j < p.K; j++) if (col[p.c[j]] === me) { p.rn[j]++; p.rw[j] += score; }
          }
          const kid = p.kids[k];
          if (kid && p.res === 0) {
            if (kid.res === -1) p.res = 1;
            else if (kid.res === 1 && !kid.counted) { kid.counted = true; if (++p.lost >= p.K) p.res = -1; }
          }
        }
      }

      // Choice: a proven win, else the most visited move not proven lost
      let best = -1;
      for (let k = 0; k < root.K; k++) {
        const kid = root.kids[k];
        if (kid && kid.res === -1) { best = k; break; }
      }
      if (best < 0) for (let k = 0; k < root.K; k++) {
        const kid = root.kids[k];
        if (kid && kid.res === 1 && root.res !== -1) continue;
        if (best < 0 || root.n[k] > root.n[best]) best = k;
      }
      const visits = rootMoves.map(() => 0), wins = rootMoves.map(() => 0), proven = rootMoves.map((c) => (losing.has(c) ? -1 : 0));
      for (let k = 0; k < root.K; k++) {
        const i = rootMoves.indexOf(root.c[k]);
        visits[i] = root.n[k]; wins[i] = root.w[k];
        const kid = root.kids[k];
        if (kid && kid.res) proven[i] = kid.res === -1 ? 1 : -1;
      }
      return { moves: rootMoves, best: rootMoves.indexOf(root.c[Math.max(0, best)]), visits, wins, proven,
        rootRes: root.res, playouts, solverNodes, nodes, depth: maxDepth, ms: Date.now() - t0 };
    }

    return { think, solve, connected, winCells, virtual, playout, analyse, patterns: PAT.length / 3,
      set virtualConnections(v) { useVirtual = !!v; } };
  }

  ZRF.mcts = { create };
});
