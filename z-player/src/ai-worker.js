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
    const values = new Map();
    const owner = sides[0] || active[0];
    for (const piece of model.pieces.values()) {
      if (royal.has(piece.name)) { values.set(piece.name, 0); continue; }
      if (!piece.moves.length) { values.set(piece.name, 1); continue; }
      const counts = [];
      const empty = { cells: new Array(board.size).fill(null), off: {}, turn: 0, partial: null, lastFrom: -1, lastTo: -1 };
      for (let pos = 0; pos < board.size; pos++) {
        if (board.positions[pos].dummy || !board.positions[pos].rect) continue;
        const cells = empty.cells.slice();
        cells[pos] = { type: piece.name, owner, attrs: {} };
        let n = 0;
        try { engine.generate(Object.assign({}, empty, { cells }), owner, { onlyFrom: pos, depth: 1 }, () => { n++; return n < 200; }); } catch (e) { /* ignore odd rules */ }
        counts.push(n);
      }
      counts.sort((a, b) => a - b);
      const median = counts.length ? (counts[(counts.length - 1) >> 1] + counts[counts.length >> 1]) / 2 : 0;
      values.set(piece.name, 1 + median);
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

    const countOff = model.options['recycle captures'] === true;
    const useMobility = sides.length <= 2;

    // Score of `state` for side `me` (higher is better for me).
    function evaluate(state, me) {
      const material = {};
      const race = {};
      for (const s of sides) { material[s] = 0; race[s] = 0; }
      for (let i = 0; i < state.cells.length; i++) {
        const c = state.cells[i];
        if (!c || !(c.owner in material)) continue;
        material[c.owner] += values.get(c.type) || 1;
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
        let mine = 0, theirs = 0;
        const count = (side) => { let n = 0; engine.generate(state, side, { depth: 1 }, () => { n++; return n < 300; }); return n; };
        mine = count(me);
        for (const s of others) theirs += count(s);
        score += (mine - theirs / Math.max(1, others.length)) * 0.4;
      }
      return score;
    }

    return { evaluate, values, sides };
  }

  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  function createSearch(engine) {
    const { model } = engine;
    const evaluator = createEvaluator(engine);
    const randomPlayers = new Set(model.players.filter((p) => p.random).map((p) => p.name));
    let tt = new Map();

    const isCapture = (state, m) => !m.pass && (m.captures.length > 0 ||
      engine.takenSquares(m).some((p) => state.cells[p] && state.cells[p].owner !== m.player));
    const isPromotion = (m) => !m.pass && m.movements.some((x) => x.promote);
    const keyOf = (s) => ZRF.game.positionKey(s) + (s.partial ? '@' + s.partial.pos + ':' + s.partial.moveType : '');

    function think(state, options) {
      const opts = Object.assign({}, LEVELS[options.level] || LEVELS.medium, options);
      const me = engine.currentTurn(state).movesFor;
      const t0 = Date.now();
      const deadline = t0 + opts.timeMs;
      let nodes = 0;
      if (tt.size > 300000) tt = new Map();

      const rootMoves = engine.legalMoves(state);
      if (!rootMoves.length) return null;
      if (rootMoves.length === 1) return { move: rootMoves[0], score: 0, depth: 0, nodes: 0, ms: 0 };

      const terminal = (s, legal, ply) => {
        if (s.partial) return null;
        const r = ZRF.game.result(engine, s, 1, legal);
        if (!r) return null;
        if (r.winners.includes(me)) return WIN - ply;
        if (r.losers.includes(me) || (r.winners.length && !r.winners.includes(me))) return -WIN + ply;
        return 0;
      };

      const order = (s, moves, best) => {
        const scored = moves.map((m, i) => ({ m, k: (i === best ? 1000 : 0) + (isCapture(s, m) ? 100 : 0) + (isPromotion(m) ? 50 : 0) + (m.pass ? -10 : 0) }));
        scored.sort((a, b) => b.k - a.k);
        return scored.map((x) => x.m);
      };

      // Moves are generated without the "no moving into check" filter, which is
      // slow; instead, a side that can take an enemy royal piece wins on the spot
      // (the previous move was illegal or lost).
      const royalGame = engine.royal.size > 0;
      const gen = (s) => engine.legalMoves(s, { pseudo: true });
      const royalTaken = (s, legal, ply) => {
        if (!royalGame) return null;
        for (const m of legal) if (engine.capturesRoyal(s, m)) return engine.currentTurn(s).movesFor === me ? WIN - ply : -WIN + ply;
        return null;
      };

      // Chains of partial moves cost no depth for their first CHAIN_FREE steps,
      // and may not come back to a position already on the current chain
      // (Chinese Checkers jumps can go back and forth).
      const CHAIN_FREE = 6;
      const onChain = new Set();
      const childDepth = (child, depth, chain) => (child.partial && chain < CHAIN_FREE ? depth : depth - 1);

      function search(s, depth, alpha, beta, ply, chain) {
        chain = chain || 0;
        // The clock is checked at every position: in some games (19x19 Ayu) one
        // position takes 100 ms.
        if (++nodes && Date.now() > deadline) throw new Abort();
        const legal = gen(s);
        const rt = royalTaken(s, legal, ply);
        if (rt !== null) return rt;
        const t = terminal(s, legal, ply);
        if (t !== null) return t;
        if (!legal.length) return evaluator.evaluate(s, me);
        if (depth <= 0) return quiesce(s, legal, alpha, beta, ply, 0);

        const key = keyOf(s);
        const entry = tt.get(key);
        if (entry && entry.depth >= depth) {
          if (entry.flag === 0) return entry.value;
          if (entry.flag === 1 && entry.value >= beta) return entry.value;
          if (entry.flag === -1 && entry.value <= alpha) return entry.value;
        }
        const turn = engine.currentTurn(s);
        const moves = order(s, legal, entry ? entry.best : -1);

        if (randomPlayers.has(turn.player)) {           // chance node
          let sum = 0;
          for (const m of moves) sum += search(next(s, m), depth - 1, -Infinity, Infinity, ply + 1, 0);
          return sum / moves.length;
        }

        const maximise = turn.movesFor === me;
        const a0 = alpha, b0 = beta;
        let best = maximise ? -Infinity : Infinity, bestIndex = -1;
        for (const m of moves) {
          const child = next(s, m);
          let v;
          if (child.partial) {
            const ck = keyOf(child);
            if (onChain.has(ck)) continue;                  // going round in circles
            onChain.add(ck);
            try { v = search(child, childDepth(child, depth, chain), alpha, beta, ply + 1, chain + 1); }
            finally { onChain.delete(ck); }
          } else {
            v = search(child, depth - 1, alpha, beta, ply + 1, 0);
          }
          if (maximise ? v > best : v < best) { best = v; bestIndex = legal.indexOf(m); }
          if (maximise) alpha = Math.max(alpha, v); else beta = Math.min(beta, v);
          if (alpha >= beta) break;
        }
        // Every move loses the royal piece: checkmate, or stalemate (a draw) if
        // it is not attacked now.
        if (royalGame && Math.abs(best) > WIN / 2 && (maximise ? best < 0 : best > 0) && !s.partial &&
            engine.royal.has(turn.movesFor) && !engine.inCheck(s, turn.movesFor)) {
          const real = engine.legalMoves(s).filter((m) => !m.pass);
          if (!real.length) best = 0;
        }
        if (bestIndex < 0) return evaluator.evaluate(s, me);   // every move went round in circles
        const flag = best <= a0 ? -1 : best >= b0 ? 1 : 0;
        tt.set(key, { depth, value: best, flag, best: bestIndex });
        return best;
      }

      // At the leaves, play out captures (and forced continuations) so the
      // evaluation is not taken in the middle of an exchange.
      function quiesce(s, legal, alpha, beta, ply, q) {
        if (++nodes && Date.now() > deadline) throw new Abort();
        const turn = engine.currentTurn(s);
        const stand = evaluator.evaluate(s, me);
        if (q >= 4 || randomPlayers.has(turn.player)) return stand;
        const maximise = turn.movesFor === me;
        const forcing = s.partial ? legal.filter((m) => !m.pass) : legal.filter((m) => isCapture(s, m));
        if (!forcing.length) return stand;
        // Only follow captures when they are the exception: in Clobber every
        // move is a capture, and following them all would explode.
        if (!s.partial && forcing.length > Math.max(6, legal.length / 3)) return stand;
        let best = stand;
        if (!s.partial) {
          if (maximise) { if (stand >= beta) return stand; alpha = Math.max(alpha, stand); }
          else { if (stand <= alpha) return stand; beta = Math.min(beta, stand); }
        } else {
          best = maximise ? -Infinity : Infinity;
        }
        for (const m of forcing) {
          const child = next(s, m);
          if (child.partial && onChain.has(keyOf(child))) continue;
          const childLegal = gen(child);
          const t = royalTaken(child, childLegal, ply + 1) ?? terminal(child, childLegal, ply + 1);
          const v = t !== null ? t : quiesce(child, childLegal, alpha, beta, ply + 1, q + 1);
          if (maximise ? v > best : v < best) best = v;
          if (maximise) alpha = Math.max(alpha, v); else beta = Math.min(beta, v);
          if (alpha >= beta) break;
        }
        return best;
      }

      const next = (s, m) => ZRF.game.play(engine, s, m);

      // Iterative deepening at the root
      let bestMove = rootMoves[0], bestScore = -Infinity, doneDepth = 0;
      let rootOrder = order(state, rootMoves, -1);
      let iterBest = null, iterScore = -Infinity;
      try {
        for (let depth = 1; depth <= opts.maxDepth; depth++) {
          let alpha = -Infinity;
          iterBest = null; iterScore = -Infinity;
          const scores = [];
          for (const m of rootOrder) {
            const child = next(state, m);
            let v = search(child, child.partial ? depth : depth - 1, alpha, Infinity, 1, child.partial ? 1 : 0);
            if (opts.noise) v += (Math.random() - 0.5) * opts.noise * 10;
            scores.push({ m, v });
            if (v > iterScore) { iterScore = v; iterBest = m; }
            alpha = Math.max(alpha, iterScore);
          }
          bestMove = iterBest; bestScore = iterScore; doneDepth = depth;
          rootOrder = scores.sort((a, b) => b.v - a.v).map((x) => x.m);
          if (Math.abs(bestScore) > WIN / 2) break;          // a forced win or loss is found
          if (Date.now() - t0 > opts.timeMs / 2) break;     // the next depth would not finish
        }
      } catch (e) {
        if (!(e instanceof Abort)) throw e;
        // Out of time before depth 1 was done: use the best move seen so far.
        if (!doneDepth && iterBest) { bestMove = iterBest; bestScore = iterScore; }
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
