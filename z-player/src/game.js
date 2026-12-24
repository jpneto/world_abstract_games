// Game state, turn flow and end of game (T20-T22).
ZRFModule('game', function (ZRF) {
  'use strict';

  const P = ZRF.parser;
  const { isList, isSym, head } = P;

  // State (treated as immutable: every move makes a new one):
  //   cells[pos]  null | { type, owner, attrs: { name: bool } }
  //   off[player][pieceType]  pieces held off the board, for drops
  //   turn        index into model.turnOrder.turns
  //   partial     null | { pos, moveType }: a piece in the middle of a partial move
  //   lastFrom, lastTo   key move of the previous move (-1: none)
  //   lastMover   { player, movesFor } of the turn that just finished
  //   lastPass    whether that turn was a pass
  //   passRun     how many turns in a row ended with a pass
  //   turnRemoved pieces removed during that whole turn (all its partial moves)
  //   ply         number of moves played
  function initialState(model, board, engine) {
    if (engine && engine.initialState) return engine.initialState();    // Axiom games
    const cells = new Array(board.size).fill(null);
    const off = {};
    for (const p of model.players) off[p.name] = {};
    for (const s of model.setup) {
      const piece = model.pieces.get(s.piece);
      const attrs = {};
      if (piece) for (const a of piece.attributes) attrs[a.name] = a.initial;
      for (const name of s.positions) {
        const i = board.index(name);
        if (i >= 0) cells[i] = { type: s.piece, owner: s.player, attrs: Object.assign({}, attrs) };
      }
      if (s.off) {
        off[s.player] = off[s.player] || {};
        off[s.player][s.piece] = (off[s.player][s.piece] || 0) + s.off;
      }
    }
    return { cells, off, turn: 0, partial: null, lastFrom: -1, lastTo: -1, lastMover: null, lastPass: false, passRun: 0, turnRemoved: [], ply: 0 };
  }

  // Index of the turn after `turn`, honouring "repeat".
  function nextTurn(model, turn) {
    const n = model.turnOrder.turns.length;
    if (!n) return 0;
    return turn + 1 < n ? turn + 1 : model.turnOrder.repeatFrom;
  }

  // Plays `move` and moves the game on: after a partial move the same piece
  // continues if it can; otherwise the turn passes to the next in the order.
  function play(engine, state, move) {
    if (engine.play) return engine.play(state, move);                   // Axiom games
    const turn = engine.currentTurn(state);
    const next = engine.apply(state, move);
    next.ply = (state.ply || 0) + 1;
    next.turnRemoved = (state.partial ? state.turnRemoved || [] : []).concat(next.removed || []);
    if (!move.pass && move.partial) {
      const last = move.movements[move.movements.length - 1];
      next.partial = { pos: last.to, moveType: move.partialType };
      next.turn = state.turn;
      if (engine.legalMoves(next).some((m) => !m.pass)) return next;
    }
    next.partial = null;
    next.turn = nextTurn(engine.model, state.turn);
    next.lastMover = { player: turn.player, movesFor: turn.movesFor };
    next.lastPass = !!move.pass;
    next.passRun = move.pass ? (state.passRun || 0) + 1 : 0;
    return next;
  }

  // A string that identifies a position for repetition: pieces (with their
  // attributes) and whose turn it is. Off-board stores are not compared,
  // as in Zillions.
  function positionKey(state) {
    let k = state.turn + '|';
    if (state.ax) for (const b of state.ax.board) k += b.toString(36);    // Axiom board variables too
    for (let i = 0; i < state.cells.length; i++) {
      const c = state.cells[i];
      if (!c) continue;
      k += i + ':' + c.owner + '/' + c.type;
      for (const a in c.attrs) if (c.attrs[a]) k += '+' + a;
      k += ';';
    }
    return k;
  }

  // ---------------------------------------------------------------------------
  // T22: end of game
  // ---------------------------------------------------------------------------

  // Checks whether the game is over after a complete move.
  //   repeats: how many times the current position has occurred (this one included)
  //   legal:   the legal moves of `state`, if already known (saves work in the search)
  // Returns null, or { winners: [...], losers: [...], draw: bool, reason: text }.
  function result(engine, state, repeats, legal) {
    if (engine.result) return engine.result(state, repeats, legal);     // Axiom games
    if (state.partial) return null;
    const { model, board } = engine;
    const players = model.players.map((p) => p.name);
    const active = ZRF.model.activePlayers(model);
    const turn = engine.currentTurn(state);
    legal = legal || engine.legalMoves(state);
    const realMoves = legal.filter((m) => !m.pass);
    const canPass = legal.some((m) => m.pass);
    // Stuck: no move and no pass; or (with passing allowed) nobody can move:
    // passing now would make a whole round of the turn order pass in a row.
    // (A side that must pass while the others can still move is not stuck:
    // Backgammon's Light passes several of its turns in a row.)
    const t = model.turnOrder;
    const round = Math.max(1, t.turns.length - (t.repeatFrom || 0));
    const stuck = !realMoves.length && (!canPass || (state.passRun || 0) + 1 >= round);
    const repetition = (repeats || 0) >= 3 && !model.solutions.length;
    const ctx = { engine, state, board, model, players, turn, stuck, repetition, realCount: realMoves.length };

    const outcome = { winners: new Set(), losers: new Set(), draw: false, reasons: [] };
    const mentionsRepetition = [];
    const mentionsStalemate = [];
    for (const [kind, list] of Object.entries(model.conditions)) {
      for (const c of list) {
        if (containsTop(c.goal, 'repetition')) mentionsRepetition.push(kind);
        if (containsTop(c.goal, 'stalemated')) mentionsStalemate.push(kind);
        const who = c.implicit && state.lastMover ? [state.lastMover.player] : c.players;
        for (const p of who) {
          if (!goal(c.goal, p, ctx)) continue;
          const text = explain(c.goal, p, ctx, kind);
          if (kind === 'win') { outcome.winners.add(p); outcome.reasons.push(text); }
          else if (kind === 'loss') { outcome.losers.add(p); outcome.reasons.push(text); }
          else if (kind === 'draw') { outcome.draw = true; outcome.reasons.push(text); }
          else if (kind === 'count') { countResult(state, active, outcome); }
        }
      }
    }

    // Defaults from the reference: a repeated position is a draw; a side that
    // cannot move draws (or loses in a one-player game).
    if (!outcome.winners.size && !outcome.losers.size && !outcome.draw) {
      if (repetition && !mentionsRepetition.length) { outcome.draw = true; outcome.reasons.push('the same position came up three times'); }
      else if (stuck && !mentionsStalemate.length && !checkmatedPlayer(ctx)) {
        if (active.length === 1) { outcome.losers.add(turn.player); outcome.reasons.push(turn.player + ' cannot move'); }
        else { outcome.draw = true; outcome.reasons.push(turn.player + ' cannot move'); }
      }
    }
    if (!outcome.winners.size && !outcome.losers.size && !outcome.draw) return null;

    // A loss in a two-sided game is a win for the other side, and the reverse.
    let winners = [...outcome.winners], losers = [...outcome.losers];
    if (winners.length && !losers.length) losers = active.filter((p) => !winners.includes(p));
    if (losers.length && !winners.length && active.length - losers.length === 1) winners = active.filter((p) => !losers.includes(p));
    const draw = !winners.length && (outcome.draw || !losers.length);
    // One reason is enough: "no pieces left" usually also means "no legal move".
    return { winners, losers, draw, reason: outcome.reasons.filter(Boolean)[0] || '' };
  }

  function countResult(state, active, outcome) {
    const n = {};
    for (const p of active) n[p] = 0;
    for (const c of state.cells) if (c && c.owner in n) n[c.owner]++;
    const best = Math.max(...Object.values(n));
    const top = active.filter((p) => n[p] === best);
    if (top.length === 1) top.forEach((p) => outcome.winners.add(p));
    else outcome.draw = true;
    outcome.reasons.push('counting pieces: ' + active.map((p) => p + ' ' + n[p]).join(', '));
  }

  // Is player `p` checkmated with respect to any (checkmated ...) goal?
  function checkmatedPlayer(ctx) {
    for (const list of Object.values(ctx.model.conditions)) {
      for (const c of list) if (containsTop(c.goal, 'checkmated') && goal(c.goal, ctx.turn.movesFor, ctx)) return true;
    }
    return false;
  }

  function containsTop(g, name) {
    if (g === name) return true;
    if (isList(g)) {
      if (head(g) === name) return true;
      if (['and', 'or', 'not'].includes(head(g))) return g.slice(1).some((x) => containsTop(x, name));
    }
    return false;
  }

  // Evaluates a goal for player `p`.
  function goal(g, p, ctx) {
    const { state, board, engine } = ctx;
    if (g === 'stalemated') return ctx.stuck && (ctx.turn.player === p || ctx.turn.movesFor === p);
    if (g === 'repetition') return ctx.repetition;
    if (g === 'true') return true;
    if (g === 'false') return false;
    if (!isList(g)) return false;
    const h = head(g);
    const args = g.slice(1);
    switch (h) {
      case 'not': return !goal(args[0], p, ctx);
      case 'and': return args.every((x) => goal(x, p, ctx));
      case 'or': return args.some((x) => goal(x, p, ctx));
      case 'captured': {
        const types = new Set(args.map(String));
        return (state.turnRemoved || []).some((r) => r.owner === p && types.has(r.type));
      }
      case 'checkmated': {
        // In check with no real move left (a pass does not get you out of check)
        if (ctx.turn.movesFor !== p || ctx.realCount > 0) return false;
        const types = new Set(args.map(String));
        for (let i = 0; i < state.cells.length; i++) {
          const c = state.cells[i];
          if (c && c.owner === p && types.has(c.type) && engine.isAttacked(state, i, p, c.type, null)) return true;
        }
        return false;
      }
      case 'pieces-remaining': {
        const n = Number(args[0]); const type = args[1] !== undefined ? String(args[1]) : null;
        let count = 0;
        for (const c of state.cells) if (c && c.owner === p && (!type || c.type === type)) count++;
        if (ctx.model.options['include off-pieces'] === true) {
          const store = state.off[p] || {};
          for (const [t, k] of Object.entries(store)) if (!type || t === type) count += k;
        }
        return count === n;
      }
      case 'total-piece-count': {
        const n = Number(args[0]); const type = args[1] !== undefined ? String(args[1]) : null;
        let count = 0;
        for (const c of state.cells) if (c && (!type || c.type === type)) count++;
        return count === n;
      }
      case 'absolute-config': return absoluteConfig(args, p, ctx);
      case 'relative-config': return relativeConfig(args, p, ctx);
    }
    return false;
  }

  // A short, readable account of why goal `g` holds for player `p`: for an
  // (or ...) only the branch that is true, e.g. "three in a row",
  // "Pawn reached the goal", "King checkmated", "no Men left".
  const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const plural = (w, n) => (n === 1 ? w : /s$/.test(w) ? w : /man$/i.test(w) ? w.replace(/man$/i, (m) => m[0] + 'en') : w + 's');
  const nice = (s) => String(s).replace(/-/g, ' ');
  function occupantText(o, p) {
    if (isList(o)) {
      const h = head(o);
      if (h === 'opponent') return 'the opponent’s ' + nice(o[1]);
      if (h === 'any-owner') return 'a ' + nice(o[1]);
      if (h === 'not') return 'no ' + occupantText(o[1], p);
    }
    return nice(o);
  }
  const occupantType = (o) => (isList(o) && o.length > 1 ? occupantType(o[1]) : o);
  // An absolute-config that only names dummy pieces
  function onlyDummies(g, ctx) {
    if (!isList(g) || head(g) !== 'absolute-config' || !ctx.model) return false;
    const args = g.slice(1, -1);
    return args.length > 0 && args.every((o) => { const pc = ctx.model.pieces.get(String(occupantType(o))); return !!(pc && pc.dummy); });
  }
  function explain(g, p, ctx, kind) {
    const who = (kind === 'loss' || kind === 'draw') ? p + ': ' : '';
    const why = explainGoal(g, p, ctx);
    if (!why) return kind === 'draw' ? 'draw' : '';
    return /^(the same|nobody|counting)/.test(why) ? why : who + why;
  }
  function explainGoal(g, p, ctx) {
    if (g === 'stalemated') return 'no legal move';
    if (g === 'repetition') return 'the same position came up three times';
    if (!isList(g)) return '';
    const h = head(g);
    const args = g.slice(1);
    switch (h) {
      case 'or': { const b = args.find((x) => goal(x, p, ctx)); return b ? explainGoal(b, p, ctx) : ''; }
      case 'and': {
        // Leave out conditions on dummy pieces: they are bookkeeping (SanQi's
        // FirstTurn marker), unless nothing else is left.
        const shown = args.filter((x) => !onlyDummies(x, ctx));
        return (shown.length ? shown : args).map((x) => explainGoal(x, p, ctx)).filter(Boolean).join(' and ');
      }
      case 'not': return 'not ' + explainGoal(args[0], p, ctx);
      case 'captured': return args.map(nice).join('/') + ' captured';
      case 'checkmated': return args.map(nice).join('/') + ' checkmated';
      case 'pieces-remaining': {
        const n = Number(args[0]); const type = args[1] !== undefined ? nice(args[1]) : 'piece';
        return (NUMBERS[n] || n) + ' ' + plural(type, n) + ' left';
      }
      case 'total-piece-count': return Number(args[0]) + ' pieces on the board';
      case 'absolute-config': {
        const last = args[args.length - 1];
        const places = isList(last) && !isOccupant(last) ? last : [last];
        const what = args.slice(0, -1).map((o) => occupantText(o, p)).join(' or ');
        return what + ' reached ' + places.map((x) => (ctx.board.zones.has(String(x)) ? 'the ' + nice(x) : x)).join(', ');
      }
      case 'relative-config': {
        const items = args.filter((a) => !(isSym(a) && ctx.board.hasDirection(a)));
        const dirs = args.filter((a) => isSym(a) && ctx.board.hasDirection(a));
        const same = items.every((x) => P.toText(x) === P.toText(items[0]));
        if (same && new Set(dirs.map(String)).size <= 1 && items.length >= 3) return (NUMBERS[items.length] || items.length) + ' in a row';
        if (same && !(isList(items[0]) && head(items[0]) === 'opponent')) return 'made a pattern of ' + (NUMBERS[items.length] || items.length) + ' ' + plural(nice(occupantType(items[0])), items.length);
        return 'made the pattern ' + items.map((o) => occupantText(o, p)).join('–');
      }
    }
    return P.toText(g).replace(/\s+/g, ' ');
  }

  // (piece), (opponent piece), (any-owner piece), (not ...) -> test(cell)
  function occupantTest(o, p) {
    if (isList(o)) {
      const h = head(o);
      if (h === 'not') { const t = occupantTest(o[1], p); return (c) => !t(c); }
      if (h === 'opponent') { const type = String(o[1]); return (c) => !!c && c.type === type && c.owner !== p; }
      if (h === 'any-owner') { const type = String(o[1]); return (c) => !!c && c.type === type; }
    }
    const type = String(o);
    return (c) => !!c && c.type === type && c.owner === p;
  }

  const isOccupant = (x) => !isList(x) || ['not', 'opponent', 'any-owner'].includes(head(x));

  // Every position argument must be satisfied; a zone is satisfied by any of
  // its positions; a position by any of the occupants.
  function absoluteConfig(args, p, ctx) {
    const last = args[args.length - 1];
    const placeArgs = isList(last) && !isOccupant(last) ? last : [last];
    const tests = args.slice(0, -1).map((o) => occupantTest(o, p));
    const { board, state } = ctx;
    return placeArgs.every((a) => {
      const name = String(a);
      const positions = board.zones.has(name) ? board.zonePositions(name, p) : [board.index(name)];
      return positions.some((pos) => pos >= 0 && tests.some((t) => t(state.cells[pos])));
    });
  }

  // A pattern of occupants and directions that may start anywhere.
  function relativeConfig(args, p, ctx) {
    const { board, state } = ctx;
    const steps = args.map((a) => (isSym(a) && board.hasDirection(a) ? { dir: a } : { test: occupantTest(a, p) }));
    for (let start = 0; start < board.size; start++) {
      let pos = start, ok = true;
      for (const s of steps) {
        if (s.dir) { pos = board.step(pos, s.dir, p); if (pos < 0) { ok = false; break; } }
        else if (!s.test(state.cells[pos])) { ok = false; break; }
      }
      if (ok) return true;
    }
    return false;
  }

  ZRF.game = { initialState, nextTurn, play, positionKey, result };
});
