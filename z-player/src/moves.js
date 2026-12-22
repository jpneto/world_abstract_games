// Move interpreter (T14-T20).
//
//   const engine = ZRF.moves.createEngine(model, board);
//   engine.legalMoves(state)   -> moves for the side to move (filters applied)
//   engine.apply(state, move)  -> new state with the move played (turn not advanced)
//
// Each piece's move and drop rules are compiled once into small JS functions
// ("ops"). An op takes the generation context and returns false to stop the
// rule (failed verify, walked off the board), true to go on.
//
// A move is plain data:
//   { player, pieceType, moveType, partial, partialType,
//     movements: [{ from, to, drop, copy, promote, owner }],   // first one is the key move
//     effects:   [{ kind, pos, ... }],                            // change-type, create, flip, change-owner, set-attribute
//     captures:  [pos] }
// or { pass: true, player }.
ZRFModule('moves', function (ZRF) {
  'use strict';

  const P = ZRF.parser;
  const { isList, isSym, head } = P;

  const ADD_KINDS = new Set(['add', 'add-copy', 'add-partial', 'add-copy-partial']);
  const POS_CONDITIONS = new Set(['adjacent-to-enemy?', 'attacked?', 'defended?', 'empty?', 'enemy?', 'friend?',
    'goal-position?', 'in-zone?', 'last-from?', 'last-to?', 'marked?', 'neutral?', 'on-board?', 'piece?',
    'position?', 'position-flag?']);
  const MAX_STEPS = 200000;        // instructions per rule, like Zillions' limit
  const MAX_LOOP = 10000;          // iterations of one while

  class Stop extends Error {}

  function createEngine(model, board) {
    const warnings = [];
    const warned = new Set();
    const warn = (msg) => { if (!warned.has(msg)) { warned.add(msg); warnings.push(msg); } };

    const pieceTypes = new Set(model.pieces.keys());
    const playerNames = model.players.map((p) => p.name);
    const playerSet = new Set(playerNames);
    const activePlayers = ZRF.model.activePlayers(model);
    const activeSet = new Set(activePlayers);
    // The cycle that "flip" steps through: the (players ...) list as written,
    // duplicates kept, without players that never take a turn. A flipped
    // piece goes to the *previous* player in it (see docs/zrf-notes.md).
    // Hidden "?" players stay in it even when they never move: Arimaa's
    // (players Gold ?neutral Silver ?Ref) hands its step counter over with
    // "flip flip", which only works when ?neutral counts.
    const flipCycle = model.players.map((p) => p.name).filter((n) => activeSet.has(n) || n.startsWith('?'));
    const attributeNames = new Set();
    const attributeDefaults = new Map();     // piece type -> { attr: initial }
    for (const p of model.pieces.values()) {
      const d = {};
      for (const a of p.attributes) { attributeNames.add(a.name); d[a.name] = a.initial; }
      attributeDefaults.set(p.name, d);
    }
    const goalPositions = collectGoalPositions(model, board);

    // Direction steps, per player: STEP.get(player)[d][pos] is the position one
    // step from pos in direction number d as that player sees it (symmetry
    // already applied), or -1; BACK is the same for "opposite". Making these
    // tables once turns every step of every rule into a single array read.
    const STEP = new Map(), BACK = new Map();
    function tablesFor(player) {
      let s = STEP.get(player);
      if (!s) {
        const none = new Int32Array(board.size).fill(-1);
        const mapped = board.directions.map((d) => board.dirIndex.get(board.mapDirection(d, player)));
        s = mapped.map((m) => (m === undefined ? none : Int32Array.from(board.links[m])));
        STEP.set(player, s);
        BACK.set(player, mapped.map((m) => (m === undefined ? none : Int32Array.from(board.reverse[m]))));
      }
      return s;
    }
    const dirNumber = (name) => board.dirIndex.get(name);
    // Flags live in maps that are only made when a rule uses them.
    const flagsOf = (ctx) => ctx.flags || (ctx.flags = new Map());
    const posFlagsOf = (ctx) => ctx.posFlags || (ctx.posFlags = new Map());

    // ---------------------------------------------------------------------
    // Compiling rules
    // ---------------------------------------------------------------------

    const isDirection = (s) => isSym(s) && board.hasDirection(s);
    const isPosition = (s) => (isSym(s) || typeof s === 'number') && board.index(String(s)) >= 0;
    const isZone = (s) => isSym(s) && board.zones.has(s);

    // Position argument: a direction (relative to cur) or a position name.
    // Returns (ctx) => pos or -1.
    function posArg(node) {
      if (node === undefined) return (ctx) => ctx.cur;
      if (isDirection(node)) { const d = dirNumber(node); return (ctx) => (ctx.cur < 0 ? -1 : ctx.L[d][ctx.cur]); }
      if (isPosition(node)) { const i = board.index(String(node)); return () => i; }
      if (isList(node) && head(node) === 'opposite') {
        const d = dirNumber(String(node[1]));
        if (d === undefined) return () => -1;
        return (ctx) => (ctx.cur < 0 ? -1 : ctx.R[d][ctx.cur]);
      }
      warn('unknown position or direction "' + P.toText(node) + '"');
      return () => -1;
    }

    function compileBlock(nodes) {
      const ops = [];
      for (const n of nodes) ops.push(compileInstr(n));
      return ops;
    }

    function run(ops, ctx) {
      for (let i = 0; i < ops.length; i++) {
        if (++ctx.steps > MAX_STEPS) throw new Stop();
        if (!ops[i](ctx)) return false;
        if (ctx.halt) return false;
      }
      return true;
    }

    function compileInstr(node) {
      if (isSym(node) || typeof node === 'number') return compileSymbol(String(node));
      if (!isList(node) || !node.length) { warn('odd instruction ' + P.toText(node)); return () => true; }
      const h = head(node);
      const args = node.slice(1);
      switch (h) {
        case 'verify': { const c = compileCond(args[0]); return (ctx) => c(ctx); }
        case 'if': {
          const elseAt = args.indexOf('else');
          const c = compileCond(args[0]);
          const thenOps = compileBlock(elseAt < 0 ? args.slice(1) : args.slice(1, elseAt));
          const elseOps = elseAt < 0 ? [] : compileBlock(args.slice(elseAt + 1));
          return (ctx) => (c(ctx) ? run(thenOps, ctx) : run(elseOps, ctx));
        }
        case 'while': {
          const c = compileCond(args[0]);
          const body = compileBlock(args.slice(1));
          return (ctx) => {
            let n = 0;
            while (c(ctx)) {
              if (++n > MAX_LOOP) { warn('while loop stopped after ' + MAX_LOOP + ' rounds'); return false; }
              if (!run(body, ctx)) return false;
            }
            return true;
          };
        }
        case 'set-flag': {
          const name = String(args[0]); const c = compileCond(args[1]);
          return (ctx) => { flagsOf(ctx).set(name, c(ctx)); return true; };
        }
        case 'set-position-flag': {
          const name = String(args[0]); const c = compileCond(args[1]); const where = posArg(args[2]);
          return (ctx) => {
            const p = where(ctx);
            if (p < 0) return true;
            const pf = posFlagsOf(ctx);
            let set = pf.get(name);
            if (!set) { set = new Set(); pf.set(name, set); }
            if (c(ctx)) set.add(p); else set.delete(p);
            return true;
          };
        }
        case 'set-attribute': {
          const name = String(args[0]); const c = compileCond(args[1]);
          return (ctx) => { ctx.effects.push({ kind: 'set-attribute', pos: ctx.cur, name, value: c(ctx) }); return true; };
        }
        case 'capture': case 'flip': case 'change-owner': {
          const where = posArg(args[0]);
          return (ctx) => {
            const p = where(ctx);
            if (p >= 0) { if (h === 'capture') ctx.captures.push(p); else ctx.effects.push({ kind: h, pos: p }); }
            return true;
          };
        }
        case 'change-type': {
          const type = String(args[0]); const where = posArg(args[1]);
          if (!pieceTypes.has(type)) warn('change-type to unknown piece "' + type + '"');
          return (ctx) => { const p = where(ctx); if (p >= 0) ctx.effects.push({ kind: 'change-type', pos: p, type }); return true; };
        }
        case 'create': {
          let owner = null, type = null, whereNode;
          for (const a of args) {
            if (isSym(a) && playerSet.has(a) && owner === null && !isDirection(a)) owner = a;
            else if (isSym(a) && pieceTypes.has(a) && type === null) type = a;
            else whereNode = a;
          }
          const where = posArg(whereNode);
          return (ctx) => {
            const p = where(ctx);
            if (p >= 0) ctx.effects.push({ kind: 'create', pos: p, owner: owner || ctx.player, type: type || ctx.pieceType });
            return true;
          };
        }
        case 'mark': {
          const where = posArg(args[0]);
          return (ctx) => { const p = where(ctx); if (p < 0) return false; ctx.mark = p; return true; };
        }
        case 'go': {
          const what = String(args[0]);
          return (ctx) => {
            let p = -1;
            // In a drop, "from" is where the drop started (or the position
            // of the last cascade): the reference's own drop example walks
            // away and comes back with (go from).
            if (what === 'from') p = ctx.from >= 0 ? ctx.from : ctx.dropFrom;
            else if (what === 'to') p = ctx.to >= 0 ? ctx.to : -1;
            else if (what === 'mark') p = ctx.mark;
            else if (what === 'last-from') p = ctx.state.lastFrom;
            else if (what === 'last-to') p = ctx.state.lastTo;
            if (p == null || p < 0) return false;
            ctx.cur = p;
            return true;
          };
        }
        case 'opposite': {
          const dir = args[0];
          const d = dirNumber(String(dir));
          if (d === undefined) return () => false;
          return (ctx) => { const c = ctx.cur; if (c < 0) return false; const p = ctx.R[d][c]; if (p < 0) return false; ctx.cur = p; return true; };
        }
        default:
          if (ADD_KINDS.has(h)) {
            const promote = [], extra = [];
            for (const a of args) (pieceTypes.has(String(a)) ? promote : extra).push(String(a));
            return addOp(h, promote, extra[0] || null);
          }
          if (h === 'else') return () => true;
          // A plain group of instructions
          if (isList(node[0]) || isDirection(h) || isPosition(h)) {
            const ops = compileBlock(node);
            return (ctx) => run(ops, ctx);
          }
          warn('unknown instruction (' + h + ' ...)');
          return () => true;
      }
    }

    function compileSymbol(s) {
      if (ADD_KINDS.has(s)) return addOp(s, [], null);
      switch (s) {
        case 'cascade': return (ctx) => {
          const to = ctx.to >= 0 ? ctx.to : ctx.cur;
          if (ctx.from < 0) ctx.cascades.push({ from: -1, to, drop: ctx.pieceType, owner: ctx.player, copy: false, promote: null });
          else ctx.cascades.push({ from: ctx.from, to, drop: null, copy: false, promote: null });
          if (!ctx.isDrop || ctx.from >= 0) ctx.from = ctx.cur;
          else ctx.dropFrom = ctx.baseDropFrom = ctx.cur;
          ctx.baseFrom = ctx.from;          // an add later resets "from" to here
          ctx.to = -1;
          return true;
        };
        case 'from': return (ctx) => { ctx.from = ctx.cur; return true; };
        case 'to': return (ctx) => { ctx.to = ctx.cur; return true; };
        case 'mark': return (ctx) => { ctx.mark = ctx.cur; return true; };
        case 'back': return (ctx) => { ctx.cur = ctx.mark; return true; };
        case 'capture': return (ctx) => { ctx.captures.push(ctx.cur); return true; };
        case 'flip': case 'change-owner': return (ctx) => { ctx.effects.push({ kind: s, pos: ctx.cur }); return true; };
        case 'create': return (ctx) => { ctx.effects.push({ kind: 'create', pos: ctx.cur, owner: ctx.player, type: ctx.pieceType }); return true; };
        case 'else': return () => true;
      }
      if (isDirection(s)) {
        const d = dirNumber(s);
        return (ctx) => { const c = ctx.cur; if (c < 0) return false; const p = ctx.L[d][c]; if (p < 0) return false; ctx.cur = p; return true; };
      }
      if (isPosition(s)) { const i = board.index(s); return (ctx) => { ctx.cur = i; return true; }; }
      warn('unknown instruction "' + s + '"');
      return () => true;
    }

    // add / add-copy / add-partial / add-copy-partial, with optional promotion
    // piece types and (for partials) a move type for the continuation.
    const NONE = Object.freeze([]);
    const NO_PROMOTION = [null];
    function addOp(kind, promote, extra) {
      const copy = kind.indexOf('copy') >= 0;
      const partial = kind.indexOf('partial') >= 0;
      const partialType = partial ? extra : null;
      return (ctx) => {
        const to = ctx.to >= 0 ? ctx.to : ctx.cur;
        let main;
        if (ctx.from < 0) {
          main = { from: -1, to, drop: ctx.pieceType, owner: ctx.player, copy: false, promote: null };
        } else {
          if (!ctx.state.cells[ctx.from] && !ctx.cascades.some((c) => c.to === ctx.from)) { reset(ctx); return true; }
          main = { from: ctx.from, to, drop: null, copy, promote: null };
        }
        // Moves are never changed once made, so empty lists can be shared.
        const effects = ctx.effects.length ? ctx.effects.slice() : NONE;
        const captures = ctx.captures.length ? ctx.captures.slice() : NONE;
        const types = promote.length ? promote : NO_PROMOTION;
        for (let i = 0; i < types.length; i++) {
          const m = i === 0 && types[0] === null ? main : Object.assign({}, main, { promote: types[i] });
          emit(ctx, {
            player: ctx.player, pieceType: ctx.pieceType, moveType: ctx.moveType,
            partial, partialType,
            movements: ctx.cascades.length ? ctx.cascades.concat([m]) : [m],
            effects, captures,
          });
          if (ctx.halt) return false;
        }
        reset(ctx);
        return true;
      };
    }

    // After an add: changes and captures are cleared; "from" goes back to the
    // piece's square, or to where the last cascade left it while cascades are kept.
    function reset(ctx) {
      if (ctx.effects.length) ctx.effects = [];
      if (ctx.captures.length) ctx.captures = [];
      if (model.options['discard cascades'] === true) { ctx.cascades = []; ctx.baseFrom = ctx.startFrom; }
      ctx.from = ctx.baseFrom;
      ctx.dropFrom = ctx.baseDropFrom;
      ctx.to = -1;
    }

    function emit(ctx, move) {
      if (ctx.sink(move) === false) ctx.halt = true;
    }

    // ---------------------------------------------------------------------
    // Conditions
    // ---------------------------------------------------------------------

    function compileCond(node) {
      if (node === 'true') return () => true;
      if (node === 'false') return () => false;
      if (node === undefined) { warn('missing condition'); return () => false; }
      if (isSym(node)) return compilePosCond(node, []);
      if (!isList(node) || !node.length) { warn('odd condition ' + P.toText(node)); return () => false; }
      const h = head(node);
      const args = node.slice(1);
      if (h === 'not') { const c = compileCond(args[0]); return (ctx) => !c(ctx); }
      if (h === 'and') { const cs = args.map(compileCond); return (ctx) => cs.every((c) => c(ctx)); }
      if (h === 'or') { const cs = args.map(compileCond); return (ctx) => cs.some((c) => c(ctx)); }
      if (h === 'flag?') { const f = String(args[0]); return (ctx) => !!ctx.flags && ctx.flags.get(f) === true; }
      if (h === 'not-flag?') { const f = String(args[0]); return (ctx) => !ctx.flags || ctx.flags.get(f) !== true; }
      if (h) return compilePosCond(h, args);
      warn('odd condition ' + P.toText(node));
      return () => false;
    }

    function compilePosCond(name, args) {
      let negate = false;
      let base = name;
      if (name.startsWith('not-') && (POS_CONDITIONS.has(name.slice(4)) || attributeNames.has(name.slice(4)))) {
        negate = true; base = name.slice(4);
      }
      let test;
      if (attributeNames.has(base) && !POS_CONDITIONS.has(base)) {
        const where = posArg(args[0]);
        test = (ctx) => { const p = where(ctx); const c = p >= 0 ? ctx.state.cells[p] : null; return !!(c && c.attrs && c.attrs[base]); };
      } else {
        test = positionTest(base, args, name);
      }
      return negate ? (ctx) => !test(ctx) : test;
    }

    function positionTest(base, args, original) {
      const cellAt = (ctx, p) => (p >= 0 ? ctx.state.cells[p] : null);
      switch (base) {
        case 'empty?': { const w = posArg(args[0]); return (ctx) => { const p = w(ctx); return p >= 0 && !ctx.state.cells[p]; }; }
        case 'friend?': { const w = posArg(args[0]); return (ctx) => { const c = cellAt(ctx, w(ctx)); return !!c && c.owner === ctx.player; }; }
        case 'enemy?': { const w = posArg(args[0]); return (ctx) => { const c = cellAt(ctx, w(ctx)); return !!c && c.owner !== ctx.player; }; }
        case 'neutral?': { const w = posArg(args[0]); return (ctx) => { const c = cellAt(ctx, w(ctx)); return !!c && !activeSet.has(c.owner); }; }
        case 'on-board?': { const w = posArg(args[0]); return (ctx) => w(ctx) >= 0; }
        case 'marked?': { const w = posArg(args[0]); return (ctx) => { const p = w(ctx); return p >= 0 && p === ctx.mark; }; }
        case 'last-from?': { const w = posArg(args[0]); return (ctx) => { const p = w(ctx); return p >= 0 && p === ctx.state.lastFrom; }; }
        case 'last-to?': { const w = posArg(args[0]); return (ctx) => { const p = w(ctx); return p >= 0 && p === ctx.state.lastTo; }; }
        case 'goal-position?': { const w = posArg(args[0]); return (ctx) => goalPositions.has(w(ctx)); }
        case 'adjacent-to-enemy?': {
          const w = posArg(args[0]);
          return (ctx) => {
            const p = w(ctx);
            if (p < 0) return false;
            for (const n of board.neighbours(p)) { const c = ctx.state.cells[n.to]; if (c && c.owner !== ctx.player) return true; }
            return false;
          };
        }
        case 'piece?': {
          const type = String(args[0]); const w = posArg(args[1]);
          return (ctx) => { const c = cellAt(ctx, w(ctx)); return !!c && c.type === type; };
        }
        case 'position?': {
          const target = board.index(String(args[0]));
          if (target < 0) warn('position? with unknown position "' + args[0] + '"');
          return (ctx) => ctx.cur === target;
        }
        case 'in-zone?': {
          const zone = String(args[0]); const w = posArg(args[1]);
          if (!board.zones.has(zone)) warn('unknown zone "' + zone + '"');
          return (ctx) => board.inZone(zone, ctx.player, w(ctx));
        }
        case 'position-flag?': {
          const f = String(args[0]); const w = posArg(args[1]);
          return (ctx) => { const s = ctx.posFlags && ctx.posFlags.get(f); return !!s && s.has(w(ctx)); };
        }
        case 'attacked?': case 'defended?': {
          let moveType = null, whereNode;
          for (const a of args) {
            if (whereNode === undefined && (isDirection(a) || isPosition(a))) whereNode = a;
            else if (moveType === null) moveType = String(a);
          }
          const w = posArg(whereNode);
          const attack = base === 'attacked?';
          return (ctx) => {
            const p = w(ctx);
            if (p < 0) return false;
            if (ctx.depth > 0) return false;       // no attack checks inside an attack check
            return attack ? isAttacked(ctx.state, p, ctx.player, ctx.pieceType, moveType)
                          : isDefended(ctx.state, p, ctx.player, ctx.pieceType, moveType);
          };
        }
      }
      warn('unknown condition "' + original + '"');
      return () => false;
    }

    // ---------------------------------------------------------------------
    // T28d: rules as generated JavaScript
    // ---------------------------------------------------------------------
    //
    // The closures above run each instruction through a function call. For
    // speed, a rule is also written out as JavaScript source and compiled by
    // the browser (new Function): blocks, if/while/verify, direction steps,
    // positions, from/to/mark/back and the common position tests become plain
    // code. Everything else (add, cascade, effects, attack tests...) calls the
    // closure compiled for it above, so it behaves exactly as before.
    // ZRF.moves.interpret = true turns this off (for comparing the two).

    function generateRule(nodes) {
      const F = [];                                 // closures called from the generated code
      const fallback = (fn) => { F.push(fn); return 'F[' + (F.length - 1) + ']'; };
      const J = (s) => JSON.stringify(String(s));
      const STEP = 'if (++ctx.steps > MAX_STEPS) throw new Stop();';

      function posExpr(node) {
        if (node === undefined) return 'ctx.cur';
        if (isDirection(node)) return '(ctx.cur < 0 ? -1 : L[' + dirNumber(node) + '][ctx.cur])';
        if (isPosition(node) && !isList(node)) return String(board.index(String(node)));
        return fallback(posArg(node)) + '(ctx)';
      }

      const CELL_TESTS = { 'empty?': 1, 'friend?': 1, 'enemy?': 1, 'on-board?': 1, 'piece?': 1, 'in-zone?': 1 };
      function cond(node) {
        if (node === 'true') return 'true';
        if (node === 'false') return 'false';
        let name, args;
        if (isSym(node)) { name = node; args = []; }
        else if (isList(node) && node.length) { name = head(node); args = node.slice(1); }
        else return fallback(compileCond(node)) + '(ctx)';
        if (name === 'not') return '!(' + cond(args[0]) + ')';
        if (name === 'and') return '(' + args.map(cond).join(' && ') + ')';
        if (name === 'or') return '(' + args.map(cond).join(' || ') + ')';
        if (name === 'flag?') return '(ctx.flags !== null && ctx.flags.get(' + J(args[0]) + ') === true)';
        if (name === 'not-flag?') return '(ctx.flags === null || ctx.flags.get(' + J(args[0]) + ') !== true)';
        let negate = false, base = name;
        if (name.startsWith('not-') && CELL_TESTS[name.slice(4)]) { negate = true; base = name.slice(4); }
        if (!CELL_TESTS[base] || attributeNames.has(base)) return fallback(compileCond(node)) + '(ctx)';
        let e;
        switch (base) {
          case 'empty?': e = '((p = ' + posExpr(args[0]) + ') >= 0 && !cells[p])'; break;
          case 'friend?': e = '((p = ' + posExpr(args[0]) + ') >= 0 && (c = cells[p]) != null && c.owner === player)'; break;
          case 'enemy?': e = '((p = ' + posExpr(args[0]) + ') >= 0 && (c = cells[p]) != null && c.owner !== player)'; break;
          case 'on-board?': e = '(' + posExpr(args[0]) + ' >= 0)'; break;
          case 'piece?': e = '((p = ' + posExpr(args[1]) + ') >= 0 && (c = cells[p]) != null && c.type === ' + J(args[0]) + ')'; break;
          case 'in-zone?':
            if (!board.zones.has(String(args[0]))) return fallback(compileCond(node)) + '(ctx)';
            e = 'B.inZone(' + J(args[0]) + ', player, ' + posExpr(args[1]) + ')'; break;
        }
        return negate ? '!' + e : e;
      }

      // Statements for a block; "return false" ends the whole rule, which is
      // what a failing instruction does at any depth.
      function block(list) { return list.map(instr).join('\n'); }
      function instr(node) {
        let body;
        if (isSym(node) || typeof node === 'number') {
          const s = String(node);
          if (s === 'from') body = 'ctx.from = ctx.cur;';
          else if (s === 'to') body = 'ctx.to = ctx.cur;';
          else if (s === 'mark') body = 'ctx.mark = ctx.cur;';
          else if (s === 'back') body = 'ctx.cur = ctx.mark;';
          else if (s === 'else') body = '';
          else if (isDirection(s) && !ADD_KINDS.has(s)) body = '{ const q = ctx.cur; if (q < 0) return false; const r = L[' + dirNumber(s) + '][q]; if (r < 0) return false; ctx.cur = r; }';
          else if (isPosition(s) && !ADD_KINDS.has(s) && !['cascade', 'capture', 'flip', 'change-owner', 'create'].includes(s)) body = 'ctx.cur = ' + board.index(s) + ';';
          else body = 'if (!' + fallback(compileSymbol(s)) + '(ctx)) return false; if (ctx.halt) return false;';
        } else if (isList(node) && node.length) {
          const h = head(node);
          const args = node.slice(1);
          if (h === 'verify') body = 'if (!(' + cond(args[0]) + ')) return false;';
          else if (h === 'if') {
            const elseAt = args.indexOf('else');
            const thenPart = elseAt < 0 ? args.slice(1) : args.slice(1, elseAt);
            const elsePart = elseAt < 0 ? [] : args.slice(elseAt + 1);
            body = 'if (' + cond(args[0]) + ') {\n' + block(thenPart) + '\n} else {\n' + block(elsePart) + '\n}';
          } else if (h === 'while') {
            body = '{ let n = 0; while (' + cond(args[0]) + ') { if (++n > MAX_LOOP) { loopWarn(); return false; }\n' + block(args.slice(1)) + '\n} }';
          } else if (!ADD_KINDS.has(h) && h !== 'else' && (isList(node[0]) || isDirection(h) || isPosition(h)) && !['mark', 'go', 'opposite'].includes(h)) {
            body = block(node);                       // a plain group of instructions
          } else {
            body = 'if (!' + fallback(compileInstr(node)) + '(ctx)) return false; if (ctx.halt) return false;';
          }
        } else {
          body = 'if (!' + fallback(compileInstr(node)) + '(ctx)) return false; if (ctx.halt) return false;';
        }
        return STEP + ' ' + body;
      }

      const src = 'return function rule(ctx) {\n' +
        'const L = ctx.L, cells = ctx.state.cells, player = ctx.player; let p, c;\n' +
        block(nodes) + '\nreturn true;\n};';
      try {
        const make = new Function('F', 'B', 'Stop', 'MAX_STEPS', 'MAX_LOOP', 'loopWarn', src);
        return make(F, board, Stop, MAX_STEPS, MAX_LOOP, () => warn('while loop stopped after ' + MAX_LOOP + ' rounds'));
      } catch (e) {
        return null;                                  // keep the closures
      }
    }
    // Compiled rule as a one-step op list, or the closures if generation is off or fails
    const compileRule = (nodes) => {
      if (!ZRF.moves || !ZRF.moves.interpret) { const g = generateRule(nodes); if (g) return [g]; }
      return compileBlock(nodes);
    };

    // ---------------------------------------------------------------------
    // Compiled rules per piece
    // ---------------------------------------------------------------------

    const rules = new Map();      // piece type -> { moves: [...], drops: [...] }
    for (const piece of model.pieces.values()) {
      const moves = piece.moves.map((m) => ({ moveType: m.moveType, ops: compileRule(isList(m.code) ? m.code : [m.code]) }));
      const drops = piece.drops.map((d) => {
        const code = isList(d.code) ? d.code : [d.code];
        let target = { kind: 'all' };
        let body = code;
        const first = code[0];
        if (isSym(first) && isZone(first)) { target = { kind: 'zone', zone: first }; body = code.slice(1); }
        else if ((isSym(first) || typeof first === 'number') && isPosition(first) && !isDirection(first)) { target = { kind: 'pos', pos: board.index(String(first)) }; body = code.slice(1); }
        return { moveType: d.moveType, target, ops: compileRule(body) };
      });
      rules.set(piece.name, { moves, drops });
    }

    // ---------------------------------------------------------------------
    // Generation
    // ---------------------------------------------------------------------

    function newContext(state, player, pieceType, start, isDrop, moveType, sink, depth) {
      const from = isDrop ? -1 : start;
      return {
        state, player, pieceType, moveType, isDrop, depth: depth || 0,
        cur: start, from, startFrom: from, baseFrom: from, to: -1, mark: start,
        dropFrom: isDrop ? start : -1, baseDropFrom: isDrop ? start : -1,
        flags: null, posFlags: null, effects: [], captures: [], cascades: [],
        L: tablesFor(player), R: BACK.get(player),
        sink, halt: false, steps: 0,
      };
    }

    function runRule(rule, ctx) {
      try { run(rule.ops, ctx); } catch (e) { if (!(e instanceof Stop)) throw e; warn('a rule ran too long and was stopped'); }
      return !ctx.halt;
    }

    // Calls sink(move) for every move `player` can make. Options:
    //   moveType:   only rules of this move type (null = any)
    //   onlyFrom:   only moves of the piece on this position (partial moves)
    //   noDrops:    skip drops
    //   depth:      >0 inside an attack check
    // sink may return false to stop early. Returns false if stopped.
    function generate(state, player, opts, sink) {
      opts = opts || {};
      const typeOk = (t) => opts.moveType == null || t === opts.moveType;
      const cells = state.cells;
      // Moves of pieces on the board
      for (let pos = 0; pos < cells.length; pos++) {
        const c = cells[pos];
        if (!c || c.owner !== player) continue;
        if (opts.onlyFrom != null && pos !== opts.onlyFrom) continue;
        const r = rules.get(c.type);
        if (!r) continue;
        for (const rule of r.moves) {
          if (!typeOk(rule.moveType)) continue;
          const ctx = newContext(state, player, c.type, pos, false, rule.moveType, sink, opts.depth);
          if (!runRule(rule, ctx)) return false;
        }
      }
      if (opts.noDrops || opts.onlyFrom != null) return true;
      // Drops of pieces held off the board
      const store = state.off[player] || {};
      for (const [type, r] of rules) {
        if (!r.drops.length || !(store[type] > 0)) continue;
        for (const rule of r.drops) {
          if (!typeOk(rule.moveType)) continue;
          const targets = rule.target.kind === 'pos' ? [rule.target.pos]
            : rule.target.kind === 'zone' ? board.zonePositions(rule.target.zone, player)
            : range(board.size);
          for (const pos of targets) {
            const ctx = newContext(state, player, type, pos, true, rule.moveType, sink, opts.depth);
            if (!runRule(rule, ctx)) return false;
          }
        }
      }
      return true;
    }

    // Does `move` capture or land on `pos`?
    function hits(move, pos) {
      if (move.pass) return false;
      for (const m of move.movements) if (m.to === pos && m.from !== pos) return true;
      for (const c of move.captures) if (c === pos) return true;
      return false;
    }

    // Is `pos` attacked by an enemy of `player`? As in Zillions, an empty or
    // enemy-occupied square gets a temporary friendly piece first.
    function isAttacked(state, pos, player, pieceType, moveType) {
      const probe = withProbe(state, pos, player, pieceType);
      for (const enemy of activePlayers) {
        if (enemy === player) continue;
        let found = false;
        generate(probe, enemy, { moveType, noDrops: true, depth: 1 }, (m) => { if (hits(m, pos)) { found = true; return false; } return true; });
        if (found) return true;
      }
      return false;
    }

    function isDefended(state, pos, player, pieceType, moveType) {
      // A friendly piece could take an enemy piece placed here.
      const enemy = activePlayers.find((p) => p !== player) || player;
      const probe = withProbe(state, pos, enemy, pieceType);
      let found = false;
      generate(probe, player, { moveType, noDrops: true, depth: 1 }, (m) => { if (hits(m, pos)) { found = true; return false; } return true; });
      return found;
    }

    function withProbe(state, pos, owner, type) {
      const c = state.cells[pos];
      if (c && c.owner === owner) return state;
      const cells = state.cells.slice();
      cells[pos] = { type, owner, attrs: Object.assign({}, attributeDefaults.get(type)) };
      return Object.assign({}, state, { cells });
    }

    // ---------------------------------------------------------------------
    // Playing a move (no turn change; see ZRF.game.play)
    // ---------------------------------------------------------------------

    function apply(state, move) {
      const cells = state.cells.slice();
      const off = {};
      for (const k of Object.keys(state.off)) off[k] = Object.assign({}, state.off[k]);
      const recycle = model.options['recycle captures'] === true;
      const removed = [];     // pieces taken off the board by this move (for the "captured" goal)
      const capture = (p) => {
        const c = cells[p];
        if (!c) return;
        removed.push({ owner: c.owner, type: c.type });
        if (recycle) { off[c.owner] = off[c.owner] || {}; off[c.owner][c.type] = (off[c.owner][c.type] || 0) + 1; }
        cells[p] = null;
      };
      const withType = (c, type) => {
        if (!type || type === c.type) return c;
        return { type, owner: c.owner, attrs: Object.assign({}, attributeDefaults.get(type), c.attrs) };
      };

      if (move.pass) return Object.assign({}, state, { cells, off, removed });

      // 1. Movements, all at once: pick up, clear landing squares, set down.
      // A cascade can record a step from a square to itself (Abalone's push
      // loop starts on the first stone); that step moves nothing, and keeping
      // it would leave a copy of the piece behind when it also moves on.
      const movements = move.movements.filter((m) => !(m.from >= 0 && m.from === m.to && !m.promote));
      const picked = movements.map((m) => {
        if (m.from < 0) {
          const t = m.drop;
          if (off[m.owner] && off[m.owner][t] > 0) off[m.owner][t]--;
          return { type: t, owner: m.owner, attrs: Object.assign({}, attributeDefaults.get(t)) };
        }
        const c = state.cells[m.from];
        return c ? { type: c.type, owner: c.owner, attrs: Object.assign({}, c.attrs) } : null;
      });
      movements.forEach((m) => { if (m.from >= 0 && !m.copy) cells[m.from] = null; });
      movements.forEach((m) => { if (cells[m.to]) capture(m.to); });
      movements.forEach((m, i) => { if (picked[i]) cells[m.to] = withType(picked[i], m.promote); });

      // 2. Changes to pieces
      for (const e of move.effects) {
        const c = cells[e.pos];
        if (e.kind === 'create') {
          if (c) capture(e.pos);
          cells[e.pos] = { type: e.type, owner: e.owner, attrs: Object.assign({}, attributeDefaults.get(e.type)) };
        } else if (!c) {
          continue;
        } else if (e.kind === 'change-type') {
          cells[e.pos] = withType(c, e.type);
        } else if (e.kind === 'change-owner') {
          cells[e.pos] = { type: c.type, owner: move.player, attrs: c.attrs };
        } else if (e.kind === 'flip') {
          // A name listed twice (Backgammon's ?Roller) keeps track of which entry it came from.
          const i = c.flipSlot !== undefined && flipCycle[c.flipSlot] === c.owner ? c.flipSlot : flipCycle.indexOf(c.owner);
          if (i >= 0) {
            const j = (i - 1 + flipCycle.length) % flipCycle.length;
            cells[e.pos] = { type: c.type, owner: flipCycle[j], attrs: c.attrs, flipSlot: j };
          }
        } else if (e.kind === 'set-attribute') {
          cells[e.pos] = { type: c.type, owner: c.owner, attrs: Object.assign({}, c.attrs, { [e.name]: e.value }) };
        }
      }

      // 3. Captures
      for (const p of move.captures) capture(p);

      const key = keyMovement(move);
      return Object.assign({}, state, { cells, off, removed, lastFrom: key.from, lastTo: key.to });
    }

    // ---------------------------------------------------------------------
    // Legal moves for the side to move
    // ---------------------------------------------------------------------

    // Royal piece types per player, from (checkmated ...) goals: Zillions never
    // lets a player leave these attacked.
    const royal = new Map();
    for (const kind of ['loss', 'draw', 'win']) {
      for (const c of model.conditions[kind]) {
        for (const t of findCheckmated(c.goal)) for (const pl of c.players) {
          if (!royal.has(pl)) royal.set(pl, new Set());
          royal.get(pl).add(t);
        }
      }
    }

    function inCheck(state, player) {
      const types = royal.get(player);
      if (!types) return false;
      for (let p = 0; p < state.cells.length; p++) {
        const c = state.cells[p];
        if (c && c.owner === player && types.has(c.type) && isAttacked(state, p, player, c.type, null)) return true;
      }
      return false;
    }

    // The turn now: { player, movesFor, moveType }
    function currentTurn(state) {
      const turns = model.turnOrder.turns;
      return turns[state.turn] || turns[0] || { player: playerNames[0], movesFor: playerNames[0], moveType: null };
    }

    // Moves before pass/priority rules: the side's moves, or the partial-move continuations.
    function candidateMoves(state) {
      const turn = currentTurn(state);
      const player = turn.movesFor;
      const out = [];
      const sink = (m) => { m.turnPlayer = turn.player; out.push(m); return true; };
      if (state.partial) {
        generate(state, player, { onlyFrom: state.partial.pos, moveType: state.partial.moveType || turn.moveType }, sink);
      } else {
        generate(state, player, { moveType: turn.moveType }, sink);
      }
      return out;
    }

    function legalMoves(state, opts) {
      opts = opts || {};
      const turn = currentTurn(state);
      const player = turn.movesFor;
      let moves = candidateMoves(state);

      // No moving into check (the search skips this with opts.pseudo and
      // instead treats a capturable royal piece as an immediate loss)
      if (royal.has(player) && !opts.pseudo) moves = moves.filter((m) => !inCheck(apply(state, m), player));

      // Move priorities: only the best-ranked move type present
      if (model.movePriorities.length) {
        for (const t of model.movePriorities) {
          if (moves.some((m) => m.moveType === t)) { moves = moves.filter((m) => m.moveType === t); break; }
        }
      }

      // Maximal captures: only the longest chains of partial moves
      const maximal = model.options['maximal captures'];
      if ((maximal === true || maximal === 2) && moves.some((m) => m.partial) && !opts.noMaximal) {
        const scored = moves.map((m) => ({ m, s: chainScore(state, m, maximal === 2) }));
        const best = Math.max(...scored.map((x) => x.s.length));
        let keep = scored.filter((x) => x.s.length === best);
        if (maximal === 2) { const bv = Math.max(...keep.map((x) => x.s.value)); keep = keep.filter((x) => x.s.value === bv); }
        moves = keep.map((x) => x.m);
      }

      // Passing
      const passTurn = model.options['pass turn'];
      if (state.partial) {
        if (model.options['pass partial'] === true) moves.push({ pass: true, player, turnPlayer: turn.player, partialPass: true });
      } else if (passTurn === true || (passTurn === 'forced' && !moves.length)) {
        moves.push({ pass: true, player, turnPlayer: turn.player });
      }
      return moves;
    }

    // Length (and captured value) of the longest chain of partial moves starting with `move`.
    function chainScore(state, move, withValue, depth) {
      depth = depth || 0;
      const value = withValue ? takenSquares(move).reduce((s, p) => s + (state.cells[p] ? pieceValue(state.cells[p]) : 0), 0) : 0;
      if (!move.partial || depth > 50) return { length: 1, value };
      const next = apply(state, move);
      const key = move.movements[move.movements.length - 1];
      next.partial = { pos: key.to, moveType: move.partialType };
      next.turn = state.turn;
      const conts = legalMoves(next, { noMaximal: true, pseudo: true }).filter((m) => !m.pass);
      if (!conts.length) return { length: 1, value };
      let best = { length: 0, value: 0 };
      for (const c of conts) {
        const s = chainScore(next, c, withValue, depth + 1);
        if (s.length > best.length || (s.length === best.length && s.value > best.value)) best = s;
      }
      return { length: 1 + best.length, value: value + best.value };
    }

    // Rough piece value: pieces with more move rules are worth more (Kings > men).
    function pieceValue(cell) {
      if (!cell) return 0;
      const r = rules.get(cell.type);
      return 1 + (r ? r.moves.length : 0);
    }

    // Does `move` take a royal piece (one named in a checkmated goal) of another side?
    function capturesRoyal(state, move) {
      if (move.pass) return false;
      const hit = (p) => { const c = state.cells[p]; return c && c.owner !== move.player && royal.has(c.owner) && royal.get(c.owner).has(c.type); };
      return move.captures.some(hit) || move.movements.some((m) => m.from !== m.to && hit(m.to));
    }

    return {
      model, board, warnings, royal,
      generate, legalMoves, candidateMoves, apply, currentTurn, inCheck, isAttacked, capturesRoyal,
      takenSquares,
      describeFull: (move, state) => describeFull(move, state, board, model),
      describe: (move, state) => describe(move, state, board, model),
    };
  }

  // The movement that stands for the move (what a player clicks): the first one
  // that goes somewhere. A cascade can record a step from a square to itself
  // (Abalone's push loop starts that way), which Zillions ignores.
  function keyMovement(move) {
    for (const m of move.movements) if (m.from !== m.to) return m;
    return move.movements[0];
  }

  // Squares whose piece this move takes: its captures, and squares that a
  // movement lands on. A piece carried on by another movement is not taken
  // (Abalone's push) unless it changes side or is captured where it lands
  // (Shogi moves captured pieces into its prison and changes their owner).
  // Moves never change once made, so the answer is kept on the move; a move
  // of one piece with no captures needs none of the bookkeeping below.
  const NOTHING = Object.freeze([]);
  function takenSquares(move) {
    if (move.pass) return NOTHING;
    if (move._taken) return move._taken;
    if (move.movements.length === 1) {
      // One piece moves: no other movement can carry a piece on, so it is the
      // captures plus the landing square, whatever the effects.
      const m = move.movements[0];
      if (m.from === m.to) return (move._taken = move.captures.length ? move.captures : NOTHING);
      return (move._taken = move.captures.length ? move.captures.concat([m.to]) : [m.to]);
    }
    return (move._taken = takenSquaresFull(move));
  }
  function takenSquaresFull(move) {
    const real = move.movements.filter((m) => m.from !== m.to);
    const onward = new Map(real.filter((m) => m.from >= 0 && !m.copy).map((m) => [m.from, m.to]));
    const changed = new Set(move.captures.concat(move.effects
      .filter((e) => e.kind === 'change-owner' || e.kind === 'flip' || e.kind === 'create').map((e) => e.pos)));
    const kept = (pos) => onward.has(pos) && !changed.has(onward.get(pos));
    return move.captures.concat(real.filter((m) => !kept(m.to)).map((m) => m.to));
  }

  // Short text for a move: "Pawn e2-e4", "Knight g1xf3", "Stone @d4", "Pawn e7-e8=Queen", "pass".
  function describe(move, state, board, model) {
    if (move.pass) return 'pass';
    const k = keyMovement(move);
    const piece = model.pieces.get(move.pieceType);
    const name = (piece && piece.notation) || move.pieceType;
    // "x" only when another side's piece is taken (not when a piece replaces a friendly one)
    const taken = (pos) => state && state.cells[pos] && state.cells[pos].owner !== move.player;
    const captured = takenSquares(move).some(taken);
    let s = k.from < 0 ? name + ' @' + board.name(k.to) : name + ' ' + board.name(k.from) + (captured ? 'x' : '-') + board.name(k.to);
    const extra = move.movements.filter((m) => m !== k && m.from !== m.to);
    // One other piece of a different kind moving with it is named (castling:
    // "King e1-g1, Rook h1-f1"); otherwise only counted (Abalone: "(+2)").
    const extraCell = extra.length === 1 && extra[0].from >= 0 && state ? state.cells[extra[0].from] : null;
    if (extraCell && extraCell.owner === move.player && extraCell.type !== move.pieceType && !takenSquares(move).includes(extra[0].from)) {
      const p2 = model.pieces.get(extraCell.type);
      s += ', ' + ((p2 && p2.notation) || extraCell.type) + ' ' + board.name(extra[0].from) + '-' + board.name(extra[0].to);
    } else if (extra.length) s += ' (+' + extra.length + ')';
    const last = move.movements[move.movements.length - 1];
    if (last.promote && last.promote !== move.pieceType) s += '=' + last.promote;
    for (const e of move.effects) if (e.kind === 'change-type' && e.pos === k.to) s += '=' + e.type;
    return s;
  }

  // A longer description that lists every piece's movement, captures and
  // changes, to tell apart moves that share a short description (Pompeii: a
  // swap and a push are both "Roman b2-b3 (+1)").
  function describeFull(move, state, board, model) {
    if (move.pass) return 'pass';
    const k = keyMovement(move);
    const nameOf = (type) => { const p = model.pieces.get(type); return (p && p.notation) || type; };
    const parts = [];
    const one = (m) => {
      if (m.from === m.to && !m.promote) return null;
      const cell = m.from >= 0 && state ? state.cells[m.from] : null;
      const type = m.from < 0 ? (m.drop || move.pieceType) : (cell ? cell.type : move.pieceType);
      let s = nameOf(type) + ' ' + (m.from < 0 ? '@' + board.name(m.to) : board.name(m.from) + '-' + board.name(m.to));
      if (m.promote && m.promote !== type) s += '=' + nameOf(m.promote);
      return s;
    };
    const first = one(k);
    if (first) parts.push(first);
    for (const m of move.movements) if (m !== k) { const s = one(m); if (s) parts.push(s); }
    for (const c of move.captures) parts.push('x' + board.name(c));
    for (const e of move.effects) {
      if (e.kind === 'change-type') parts.push(board.name(e.pos) + '=' + nameOf(e.type));
      else if (e.kind === 'change-owner' || e.kind === 'flip') parts.push(board.name(e.pos) + ' changes side');
      else if (e.kind === 'create') parts.push(nameOf(e.type) + ' @' + board.name(e.pos));
    }
    return parts.join(', ') || describe(move, state, board, model);
  }

  function findCheckmated(goal) {
    const out = [];
    const walk = (g) => {
      if (!isList(g)) return;
      if (head(g) === 'checkmated') out.push(...g.slice(1).map(String));
      else g.forEach(walk);
    };
    walk(goal);
    return out;
  }

  // Positions named in absolute-config goals (for goal-position?).
  function collectGoalPositions(model, board) {
    const set = new Set();
    const walk = (g) => {
      if (!isList(g)) return;
      if (head(g) === 'absolute-config') {
        const last = g[g.length - 1];
        const names = isList(last) ? last : [last];
        for (const n of names) {
          const s = String(n);
          if (board.zones.has(s)) for (const byPlayer of board.zones.get(s).values()) for (const p of byPlayer) set.add(p);
          else if (board.index(s) >= 0) set.add(board.index(s));
        }
      } else g.forEach(walk);
    };
    for (const list of Object.values(model.conditions)) for (const c of list) walk(c.goal);
    return set;
  }

  function range(n) { const a = new Array(n); for (let i = 0; i < n; i++) a[i] = i; return a; }

  ZRF.moves = { createEngine, keyMovement, takenSquares };
});
