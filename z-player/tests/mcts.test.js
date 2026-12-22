// Tests for the connection-game tree search and solver (src/connect-mcts.js),
// on a hand-made 4x4 Hex board: side 0 joins rows 0 and 3, side 1 columns 0 and 3.
(function () {
  function hex4() {
    const N = 4, n = N * N, at = (r, c) => r * N + c;
    const adjStart = new Int32Array(n + 1), list = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      adjStart[at(r, c)] = list.length;
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, 1], [1, -1]]) {
        const rr = r + dr, cc = c + dc;
        if (rr >= 0 && rr < N && cc >= 0 && cc < N) list.push(at(rr, cc));
      }
    }
    adjStart[n] = list.length;
    const mask = (f) => { const m = new Uint8Array(n); for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (f(r, c)) m[at(r, c)] = 1; return m; };
    const edges = [[mask((r) => r === 0), mask((r) => r === N - 1)], [mask((r, c) => c === 0), mask((r, c) => c === N - 1)]];
    const F = ZRF.mcts.create({ n, adjStart, adj: Int32Array.from(list), edges });
    const col = (stones) => { const x = new Int8Array(n); for (const [r, c, s] of stones) x[at(r, c)] = s + 1; return x; };
    return { F, at, col, n };
  }

  ZRF.test('mcts: cells that join a side at once, and threats', async (eq) => {
    const { F, at, col } = hex4();
    const p = col([[1, 1, 0], [2, 1, 0], [3, 1, 0]]);
    eq(F.winCells(p, 0).sort((a, b) => a - b), [at(0, 1), at(0, 2)]);
    eq(F.winCells(p, 1), []);
    // side 1 to move faces two winning cells of side 0: lost
    eq(F.analyse(p, 1, true).res, -1);
    // with one threat left, the only move is to block it
    const q = col([[1, 1, 0], [2, 1, 0], [3, 1, 0], [0, 2, 1]]);
    eq(F.analyse(q, 1, true).moves, [at(0, 1)]);
  });

  ZRF.test('mcts: a filled Hex board has exactly one winner', async (eq) => {
    const { F, n } = hex4();
    let ok = 0;
    for (let i = 0; i < 50; i++) {
      const c = new Int8Array(n);
      const w = F.playout(c, i % 2, -1);
      if (w >= 0 && F.connected(c, w) && !F.connected(c, 1 - w)) ok++;
    }
    eq(ok, 50);
  });

  ZRF.test('mcts: the solver finds a forced win, the tree search plays it', async (eq) => {
    const { F, at, col, n } = hex4();
    // side 0 to move: a stone on b1 (row 1, col 1) leaves two ways to reach row 0
    const p = col([[2, 1, 0], [3, 1, 0], [2, 2, 1], [1, 3, 1]]);
    const moves = []; for (let i = 0; i < n; i++) if (!p[i]) moves.push(i);
    const s = F.solve(p, 0, moves, Date.now() + 2000, 100000);
    eq(s.win >= 0, true);
    const r = F.think({ col: p, t: 0, moves, prior: null, deadline: Date.now() + 300, solveUntil: Date.now() + 100, seed: 1 });
    eq(r.proven[r.best], 1);
  });
  ZRF.test('mcts: virtual connections through bridges and edge templates', async (eq) => {
    const { F, at, col } = hex4();
    // side 0: a stone on row 1 (two empty cells of row 0 next to it), a
    // bridge down to row 3 through two empty common neighbours
    const p = col([[1, 1, 0], [3, 0, 0]]);
    eq(F.virtual(p, 0), true);
    // side 1 takes one cell of the bridge: still joined (answer in the other)
    eq(F.virtual(col([[1, 1, 0], [3, 0, 0], [2, 1, 1]]), 0), false);
    eq(F.virtual(col([[1, 1, 0], [3, 0, 0], [2, 0, 1]]), 0), false);
    eq(F.analyse(p, 1, true).res, -1);
  });
})();
