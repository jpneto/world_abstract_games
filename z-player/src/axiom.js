// Axiom games (T37): games whose .zrf names the engine plug-in "axiom" keep
// their rules in ForthScript files (*.4th) next to the plug-in. This module
// plays them: it runs the game's own CORE.4TH, axiom.4th and game files in
// the ForthScript interpreter (src/forth.js), and supplies the words the
// Axiom plug-in itself provides (board access, move generation, moves lists,
// repetition, ring buffers...), written from the "Axiom Developer's Guide".
//
//   const engine = ZRF.axiom.createEngine(model, board, files, title)
//     files: Map of lower-case file name -> text, for the plug-in's folder
//
// The engine looks like the one in moves.js to the rest of Z-Player, plus
// initialState / play / result / evaluate, which game.js and the computer
// player use instead of the ZRF rules.
//
// A state keeps a copy of the Axiom board (positions and board variables),
// the turn variables, the repetition history, and the moves generated for
// it: the compiled move words are copied back into memory to play one.
ZRFModule('axiom', function (ZRF) {
  'use strict';

  const TYPE_MASK = 0x03FF, PLAYER_MASK = 0xFC00, PLAYER_NUMBER = 0xF800, NEUTRAL = 0x0400, PLAYER_SHIFT = 11;
  const UNKNOWN = -2140000000, LOSS = -2130000000, DRAW = 0, WIN = 2130000000;

  // Which ForthScript file holds a variant: its title with spaces as dashes
  // ("Network - Equalized" -> Network---Equalized.4th)
  function gameFile(files, title) {
    const want = String(title).replace(/ /g, '-').toLowerCase() + '.4th';
    if (files.has(want)) return want;
    const norm = (s) => s.toLowerCase().replace(/\.4th$/, '').replace(/[^a-z0-9]/g, '');
    const t = norm(title);
    for (const k of files.keys()) if (k.endsWith('.4th') && norm(k) === t) return k;
    return null;
  }

  function createEngine(model, board, files, title) {
    const F = ZRF.forth;
    const fileName = (n) => String(n).split(/[\\/]/).pop().toLowerCase();
    const loaded = [];
    // LOAD finds files in the plug-in's folder, or elsewhere in the zip by
    // name ("LOAD ..\..\GameClock.txt")
    const vm = F.create({ load: (name) => {
      const k = fileName(name); loaded.push(k);
      return files.has(k) ? files.get(k) : files.has('*/' + k) ? files.get('*/' + k) : null;
    } });
    const { fetch, store, push, pop, ds, cfaOf } = vm;
    const C = vm.CELL;
    const warnings = [];

    // ------------------------------------------------------------------
    // Words provided by the plug-in
    // ------------------------------------------------------------------
    const N = (name, fn) => vm.native(name, fn);
    let V = null;                                   // addresses of axiom.4th variables, after loading
    const v = (name) => fetch(V[name]);
    const setv = (name, x) => store(V[name], x);
    const boardAddr = () => v('$board');
    const cell = (pos) => boardAddr() + pos * C;
    const pieceAt = (pos) => fetch(cell(pos));
    const setPiece = (pos, p) => store(cell(pos), p);

    // Moves being generated: a stack of generation contexts
    const gens = [];
    let gen = null;
    const metaByAddr = new Map();                   // move address -> { actions, type }
    // Move records. Version 151 of axiom.4th: [next][move type][-][code...];
    // older versions (146) also keep a pointer to the move string:
    // [next][string][move type][-][code...]
    let LAYOUT = { type: C, cfa: 3 * C, str: -1 };
    function beginMove() {
      vm.align();
      gen.start = vm.here();
      vm.comma(0);
      if (LAYOUT.str >= 0) vm.comma(0);
      vm.comma(gen.moveType); vm.comma(0); vm.comma(vm.NEST);
      gen.actions = [];
      gen.text = '';
    }
    function compileLit(x) { vm.comma(vm.LIT); vm.comma(x); }
    function need() { if (!gen) throw new vm.ForthError('a move word was used outside move generation'); }
    function act(a, code, ...lits) { need(); for (const x of lits) compileLit(x); vm.comma(code); gen.actions.push(a); }
    function addMove() {
      need();
      vm.comma(vm.SEMI);
      if (LAYOUT.str >= 0) {
        // the move string, after the code
        const s = vm.here(), text = (gen.text ? gen.text + ' ' : '') + actionsText(gen.actions);
        vm.writeString(s, text.trim() || 'Pass');
        vm.setHere(s + ((text.length + 1 + 3) & ~3) + 4);
        store(gen.start + LAYOUT.str, s);
      }
      const list = gen.list;
      if (gen.last) store(gen.last, gen.start); else store(list + 2 * C, gen.start);
      gen.last = gen.start;
      store(list + C, fetch(list + C) + 1);
      metaByAddr.set(gen.start, { actions: gen.actions, type: gen.moveType, text: gen.text });
      beginMove();
    }

    // Run-time words compiled into moves
    const MV = N('(mv)', () => { const to = pop(), from = pop(); const p = pieceAt(from); setPiece(from, 0); setPiece(to, p); });
    const PUT = N('(put)', () => { const pos = pop(), p = pop(); setPiece(pos, p); });
    const RM = N('(rm)', () => setPiece(pop(), 0));
    const CHT = N('(chtype)', () => { const pos = pop(), t = pop(); setPiece(pos, (pieceAt(pos) & ~TYPE_MASK) | (t & TYPE_MASK)); });
    const CHO = N('(chown)', () => { const pos = pop(), pl = pop(); setPiece(pos, (pieceAt(pos) & ~PLAYER_MASK) | (pl & PLAYER_MASK)); });

    // Board
    N('board[]', () => push(cell(pop())));
    for (const w of ['(add-piece)', '$AddPieceZ', '$AddPieceU']) N(w, () => { const pos = pop(), p = pop(); setPiece(pos, p); });
    for (const w of ['(remove-piece)', '$RemovePieceZ', '$RemovePieceU']) N(w, () => setPiece(pop(), 0));
    const boardStack = [];
    N('$CloneBoard', () => {
      const size = v('$boardSize'), old = boardAddr();
      vm.align();
      const a = vm.here();
      vm.u8.copyWithin(a, old, old + size);
      vm.setHere(a + size);
      boardStack.push(old);
      setv('$board', a);
    });
    N('$DeallocateBoard', () => {
      if (!boardStack.length) return;
      vm.setHere(boardAddr());
      setv('$board', boardStack.pop());
    });
    const pieceValue = (p) => {
      const t = p & TYPE_MASK;
      if (t < 1 || t > v('$pieceCount')) return 0;
      return fetch(v('$pieces') + ((t - 1) * 4 + 3) * C);
    };
    N('piece-value', () => push(pieceValue(pop())));
    N('material-balance', () => {
      const me = pop() & PLAYER_NUMBER;
      let sum = 0;
      for (let pos = 0; pos < v('$positions'); pos++) {
        const p = pieceAt(pos);
        if (!p || (p & NEUTRAL)) continue;
        sum += (p & PLAYER_NUMBER) === me ? pieceValue(p) : -pieceValue(p);
      }
      push(sum);
    });

    // Building moves
    N('add-move', addMove);
    N('$Exit', () => { throw new vm.ExitSignal('exit'); });
    N('last', () => push(v('$lastPos')));
    const curPlayer = () => v('$player');
    const curPiece = () => v('$piece');
    N('move', () => { const to = pop(), from = pop(); act({ k: 'move', from, to, piece: pieceAt(from) }, MV, from, to); setv('$lastPos', to); });
    const put = (piece, pos) => { act({ k: 'put', pos, piece }, PUT, piece, pos); setv('$lastPos', pos); };
    N('drop', () => put(curPiece(), v('$pos')));
    N('drop-piece', () => put(curPlayer() | pop(), v('$pos')));
    N('drop-piece-at', () => { const pos = pop(); put(curPlayer() | pop(), pos); });
    N('create', () => put(curPlayer() | (curPiece() & TYPE_MASK), v('$pos')));
    N('create-at', () => put(curPlayer() | (curPiece() & TYPE_MASK), pop()));
    N('create-player', () => put(pop() | (curPiece() & TYPE_MASK), v('$pos')));
    N('create-player-at', () => { const pos = pop(); put(pop() | (curPiece() & TYPE_MASK), pos); });
    N('create-piece-type', () => put(curPlayer() | pop(), v('$pos')));
    N('create-piece-type-at', () => { const pos = pop(); put(curPlayer() | pop(), pos); });
    N('create-player-piece-type', () => { const t = pop(); put(pop() | t, v('$pos')); });
    N('create-player-piece-type-at', () => { const pos = pop(), t = pop(); put(pop() | t, pos); });
    const capture = (pos) => act({ k: 'capture', pos }, RM, pos);
    N('capture', () => capture(v('$pos')));
    N('capture-at', () => capture(pop()));
    const change = (k, code) => (val, pos) => act({ k, pos, val }, code, val, pos);
    const chType = change('type', CHT), chOwner = change('owner', CHO);
    N('change-type', () => chType(pop(), v('$lastPos') >= 0 ? v('$lastPos') : v('$pos')));
    N('change-type-at', () => { const pos = pop(); chType(pop(), pos); });
    N('change-owner', () => chOwner(pop(), v('$lastPos') >= 0 ? v('$lastPos') : v('$pos')));
    N('change-owner-at', () => { const pos = pop(); chOwner(pop(), pos); });

    // Move generation
    function generate(player, forPlayer, ofType) {
      const save = { player: v('$player'), forPlayer: v('$forPlayer'), from: v('$from'), pos: v('$pos'), piece: v('$piece') };
      vm.align();
      const list = vm.here();
      vm.comma(v('$movesList')); vm.comma(0); vm.comma(0); vm.comma(0);
      setv('$movesList', list);
      gens.push(gen);
      gen = { list, last: 0, start: 0, actions: [], moveType: 0, ofType };
      setv('$passed', 0);
      setv('$player', player);
      try {
        const pieces = v('$pieces'), count = v('$scanPieceCount') || v('$pieceCount'), scan = v('$scanPositions') || v('$positions');
        const owner = forPlayer & PLAYER_NUMBER;
        for (let k = 0; k < count; k++) {
          const entry = pieces + k * 4 * C;
          const pieceCfa = fetch(entry), movesCfa = fetch(entry + C), dropsCfa = fetch(entry + 2 * C);
          if (!pieceCfa) continue;
          const type = k + 1;
          if (dropsCfa) for (let pos = 0; pos < scan; pos++) block(dropsCfa, pos, forPlayer | type);
          if (movesCfa) for (let pos = 0; pos < scan; pos++) {
            const p = pieceAt(pos);
            if ((p & TYPE_MASK) === type && (p & PLAYER_NUMBER) === owner && !(p & NEUTRAL)) block(movesCfa, pos, p);
          }
        }
        if (fetch(list + C) === 0 && v('$passTurnForced')) { beginMove(); addMove(); }
        // Move priorities: keep the moves of the most urgent type only
        const pri = v('$move-priorities');
        if (pri && fetch(list + C) > 1) {
          let best = Infinity;
          for (let m = fetch(list + 2 * C); m; m = fetch(m)) best = Math.min(best, fetch(pri + fetch(m + LAYOUT.type) * C));
          let prev = 0, n = 0;
          for (let m = fetch(list + 2 * C); m; m = fetch(m)) {
            if (fetch(pri + fetch(m + LAYOUT.type) * C) !== best) continue;
            if (prev) store(prev, m); else store(list + 2 * C, m);
            prev = m; n++;
          }
          if (prev) store(prev, 0);
          store(list + C, n);
        }
      } finally {
        vm.setHere(gen.start || list + 4 * C);     // drop the unfinished move
        gen = gens.pop();
        setv('$player', save.player); setv('$forPlayer', save.forPlayer);
        setv('$from', save.from); setv('$pos', save.pos); setv('$piece', save.piece);
      }
      return list;
    }
    function block(blockCfa, pos, piece) {
      const pfa = blockCfa + C, n = fetch(pfa);
      for (let j = 0; j < n; j++) {
        const cfa = fetch(pfa + C + j * 2 * C), type = fetch(pfa + 2 * C + j * 2 * C);
        if (gen.ofType && type !== gen.ofType) continue;
        setv('$from', pos); setv('$pos', pos); setv('$piece', piece); setv('$lastPos', -1);
        gen.moveType = type;
        const depth = ds.length;
        beginMove();
        try { vm.run(cfa); }
        catch (e) { if (!(e instanceof vm.ExitSignal)) throw e; }
        finally { vm.setHere(gen.start); ds.length = depth; }
      }
    }
    const generateTurn = () => generate(v('$player'), v('$forPlayer') || v('$player'), v('$ofType'));
    const GEN_NFA = vm.find(vm.nameOfCfa(N('OnGenerateMoves', generateTurn)));
    N('$GenerateMoves', () => {
      const ofType = pop(), allOpp = pop(), player = pop();
      if (!allOpp) { generate(player, player, ofType); return; }
      // Moves for every opponent of `player`, in one list
      const players = turnPlayers().filter((p) => !friends(p, player));
      const list = generate(players[0] || player, players[0] || player, ofType);
      for (let i = 1; i < players.length; i++) {
        const more = generate(players[i], players[i], ofType);
        // append `more` to `list`
        let last = 0;
        for (let m = fetch(list + 2 * C); m; m = fetch(m)) last = m;
        const first = fetch(more + 2 * C);
        if (first) { if (last) store(last, first); else store(list + 2 * C, first); store(list + C, fetch(list + C) + fetch(more + C)); }
        setv('$movesList', list);
      }
    });
    N('$DeallocateMoves', () => {
      const list = v('$movesList');
      if (!list) return;
      setv('$movesList', fetch(list));
      vm.setHere(list);
    });
    const runMove = () => vm.run(v('$moveAddr') + LAYOUT.cfa);
    const MAKE_NFA = vm.find(vm.nameOfCfa(N('OnMakeAMove', runMove)));
    // Axiom before version 141: OnIsGameOver hands its answer to GameResult!
    let gameResult = null;
    N('GameResult!', () => { gameResult = pop(); });
    N('OnFriends?', () => push(pop() === pop() ? -1 : 0));
    N('$EngineSetTurn', () => { if (ds.length) pop(); });   // ( previousPlayer -- )
    const friends = (a, b) => { push(a); push(b); vm.call('OnFriends?'); return pop() !== 0; };
    function turnPlayers() {
      const out = [], to = v('$turnOrder'), lim = v('$turnLimit');
      for (let off = 0; off < lim; off += 3 * C) { vm.run(fetch(to + off)); const p = pop(); if (!out.includes(p)) out.push(p); }
      return out;
    }

    // Move strings
    function moveText(addr) {
      const meta = metaByAddr.get(addr);
      if (!meta || !meta.actions.length) return 'Pass';
      return actionsText(meta.actions);
    }
    function actionsText(actions) {
      return actions.map((a) => {
        const pos = (p) => posName(p);
        if (a.k === 'move') return pieceName(a.piece) + ' ' + pos(a.from) + ' - ' + pos(a.to);
        if (a.k === 'put') return playerName(a.piece) + ' ' + pieceName(a.piece) + ' ' + pos(a.pos);
        if (a.k === 'capture') return 'x ' + pos(a.pos);
        if (a.k === 'type') return '= ' + pieceName(a.val) + ' on ' + pos(a.pos);
        return '= ' + playerName(a.val) + ' on ' + pos(a.pos);
      }).join(' ');
    }
    N('$DecompileMove', () => { const s = pop(), m = pop(); vm.writeString(s, moveText(m)); });

    // Search engines are the computer player's job in Z-Player
    for (const w of ['$NegamaxMove', '$UCTMove', '$Yield']) N(w, () => {});
    for (const w of ['CurrentMove!', 'BestMove!', 'Nodes!', 'Score!', 'Depth!']) N(w, () => { pop(); });
    N('SearchStatus@', () => push(0));
    N('$Rand64!', () => { const a = pop(); store(a, (Math.random() * 2 ** 32) | 0); store(a + C, (Math.random() * 2 ** 32) | 0); });

    // End of game text
    let message = '';
    // (while moves are being generated, older axiom.4th versions use these
    // to write the move string: "partial 0")
    const say = (s) => { if (gen) gen.text += s; else message += s; };
    N('^string', () => say(vm.readString(pop())));
    N('^char', () => say(String.fromCharCode(pop() & 255)));
    N('^number', () => say(' ' + String(pop()) + ' '));

    // Repetition detector (a stack of positions, kept with each state)
    let rep = [];
    const positionHash = () => {
      let h = 'p' + v('$player') + ':';
      const n = v('$positions'), a = boardAddr();
      for (let i = 0; i < n; i++) { const x = fetch(a + i * C); if (x) h += i + '=' + x + ','; }
      return h;
    };
    N('repetition-reset', () => { rep = []; });
    N('repetition-push-position', () => { const h = positionHash(); rep = rep.concat([h]); push(rep.filter((x) => x === h).length); });
    N('repetition-pop-position', () => { rep = rep.slice(0, -1); });

    // Ring buffers
    const rings = [[], []];
    ['', '2'].forEach((suffix, i) => {
      N('ringbuffer' + suffix + '-reset', () => { rings[i] = []; });
      N('ringbuffer' + suffix + '-add-item', () => rings[i].push(pop()));
      N('ringbuffer' + suffix + '-remove-item', () => push(rings[i].length ? rings[i].shift() : 0));
      N('ringbuffer' + suffix + '-empty?', () => push(rings[i].length ? 0 : -1));
    });
    // their names before version 140
    N('RB-Reset', () => { rings[0] = []; });
    N('RB-AddItem', () => rings[0].push(pop()));
    N('RB-RemoveItem', () => push(rings[0].length ? rings[0].shift() : 0));
    N('RB-Empty?', () => push(rings[0].length ? 0 : -1));

    // ------------------------------------------------------------------
    // Loading: CORE.4TH, axiom.4th, then the game's file
    // ------------------------------------------------------------------
    const want = gameFile(files, title);
    if (!files.has('core.4th') && !files.has('axiom.4th')) throw new Error('the zip has none of the Axiom files (CORE.4TH, axiom.4th, axiom.dll); only the game\'s own .4th files are there');
    if (!files.has('core.4th')) throw new Error('CORE.4TH is missing from the Axiom folder');
    if (!files.has('axiom.4th')) throw new Error('axiom.4th is missing from the Axiom folder');
    if (!want) throw new Error('the zip has no ForthScript file for "' + title + '" (' + String(title).replace(/ /g, '-') + '.4th)');
    loaded.push('CORE.4TH');
    vm.interpret(files.get('core.4th'), 'CORE.4TH');
    loaded.push('axiom.4th');
    vm.interpret(files.get('axiom.4th'), 'axiom.4th');
    if (vm.find('.moveString')) LAYOUT = { str: C, type: 2 * C, cfa: 4 * C };
    V = {};
    const spare = () => { vm.align(); const a = vm.here(); vm.comma(0); return a; };
    for (const name of ['$lastPos', '$searching', '$playerToMove', '$shareMovesList', '$scanPositions', '$scanPieceCount', '$repeatOffset',
      '$add-move', '$moveAddr', '$moveString', '$passTurnForced', '$move-priorities']) if (!vm.find(name)) V[name] = spare();
    // Older axiom.4th versions define these events themselves, as hooks:
    // Axiom then generated and applied moves around them
    const oldGenerate = vm.find('OnGenerateMoves') !== GEN_NFA;
    const oldMake = vm.find('OnMakeAMove') !== MAKE_NFA;
    for (const name of ['$board', '$boardSize', '$positions', '$scanPositions', '$pieces', '$pieceCount', '$scanPieceCount',
      '$players', '$playerCount', '$turnOrder', '$turnOffset', '$turnLimit', '$player', '$playerName', '$playerOffset',
      '$forPlayer', '$ofType', '$turnNumber', '$movesList', '$from', '$pos', '$piece', '$partial', '$passed', '$add-move',
      '$moveAddr', '$moveString', '$passTurnForced', '$searching', '$move-priorities', '$lastPos', '$playerToMove', '$shareMovesList']) {
      if (!V[name]) V[name] = vm.body(name);
    }
    store(V['$add-move'], cfaOf(vm.find('add-move')));
    loaded.push(want);
    vm.interpret(files.get(want), want);
    const BASE = vm.here();

    // ------------------------------------------------------------------
    // Names: Axiom positions, pieces and players <-> the ZRF's
    // ------------------------------------------------------------------
    const nPos = v('$positions');
    const posNames = [];
    const namesAt = fetch(vm.body('$posNames'));
    for (let i = 0; i < nPos; i++) posNames.push(vm.readString(fetch(namesAt + i * C)));
    function posName(i) { return posNames[i] || String(i); }
    const pieceNames = [];
    for (let k = 0; k < v('$pieceCount'); k++) pieceNames.push(vm.nameOfCfa(fetch(v('$pieces') + k * 4 * C)));
    const playerNames = [];
    for (let k = 0; k < v('$playerCount'); k++) playerNames.push(vm.nameOfCfa(fetch(v('$players') + k * C)));
    function pieceName(p) { return pieceNames[(p & TYPE_MASK) - 1] || '?'; }
    function playerName(p) { return playerNames[((p & PLAYER_NUMBER) >> PLAYER_SHIFT) - 1] || '?'; }
    const playerCode = (name) => { const k = playerNames.indexOf(name); return k < 0 ? 0 : (k + 1) << PLAYER_SHIFT; };
    const typeCode = (name) => pieceNames.indexOf(name) + 1;
    const toAx = new Int32Array(board.size).fill(-1), toZrf = new Int32Array(nPos).fill(-1);
    for (let i = 0; i < nPos; i++) {
      const z = board.index(posNames[i]);
      if (z >= 0) { toAx[z] = i; toZrf[i] = z; }
    }
    const unmatched = posNames.filter((n, i) => toZrf[i] < 0);
    if (unmatched.length && unmatched.length === nPos) throw new Error('none of the Axiom positions (' + posNames.slice(0, 4).join(', ') + '...) are on the ZRF board');
    for (const p of playerNames) if (!model.players.some((x) => x.name === p)) warnings.push('Axiom player ' + p + ' is not in the ZRF');

    // ------------------------------------------------------------------
    // States
    // ------------------------------------------------------------------
    const TURN_VARS = ['$turnOffset', '$player', '$playerName', '$playerOffset', '$forPlayer', '$ofType', '$turnNumber'];
    function snapshot(extra) {
      const a = boardAddr(), size = v('$boardSize');
      const list = v('$movesList');
      const metas = [];
      for (let m = list ? fetch(list + 2 * C) : 0; m; m = fetch(m)) metas.push({ addr: m, actions: (metaByAddr.get(m) || {}).actions || [], type: fetch(m + LAYOUT.type) });
      const ax = {
        board: vm.u8.slice(a, a + size),
        vars: TURN_VARS.map((n) => v(n)),
        rep,
        list,
        mem: vm.u8.slice(BASE, vm.here()),
        metas,
      };
      Object.assign(ax, extra);
      return ax;
    }
    function restore(ax) {
      setv('$board', mainBoard);
      boardStack.length = 0;
      vm.u8.set(ax.board, mainBoard);
      TURN_VARS.forEach((n, i) => setv(n, ax.vars[i]));
      rep = ax.rep;
      vm.u8.set(ax.mem, BASE);
      vm.setHere(BASE + ax.mem.length);
      setv('$movesList', ax.list);
      metaByAddr.clear();
      for (const m of ax.metas) metaByAddr.set(m.addr, { actions: m.actions, type: m.type });
      ds.length = 0;
    }
    // Generates the moves of the side to move and asks whether the game is over
    function settle() {
      vm.setHere(BASE);
      setv('$movesList', 0);
      metaByAddr.clear();
      if (oldGenerate) { vm.call('OnGenerateMoves'); ds.length = 0; generateTurn(); }
      else vm.call('OnGenerateMoves');
      message = '';
      gameResult = null;
      ds.length = 0;
      vm.call('OnIsGameOver');
      const score = ds.length ? pop() : gameResult === null ? UNKNOWN : gameResult;
      ds.length = 0;
      return { score, message };
    }
    function toState(ax, prev, move) {
      const cells = new Array(board.size).fill(null);
      const a = boardAddr();
      for (let i = 0; i < nPos; i++) {
        const p = fetch(a + i * C);
        if (!p || toZrf[i] < 0) continue;
        cells[toZrf[i]] = { type: pieceName(p), owner: playerName(p), attrs: {} };
      }
      const key = move ? keyOf(move) : null;
      return {
        cells, off: {}, turn: v('$turnOffset') / (3 * C), partial: ax.partial ? { pos: key ? key.to : -1, moveType: v('$ofType') } : null,
        lastFrom: key ? key.from : -1, lastTo: key ? key.to : -1,
        lastMover: prev ? { player: playerName(prev.ax.vars[1]), movesFor: playerName(prev.ax.vars[4] || prev.ax.vars[1]) } : null,
        lastPass: !!(move && move.pass), passRun: move && move.pass ? (prev.passRun || 0) + 1 : 0, turnRemoved: [],
        ply: prev ? (prev.ply || 0) + 1 : 0,
        ax,
      };
    }
    const mainBoard = boardAddr();

    function initialState() {
      vm.call('$NewGame');
      setv('$turnNumber', 1);
      vm.call('OnNewGame');
      for (const s of model.setup) {
        for (const name of s.positions) {
          const z = board.index(name);
          const pos = z >= 0 ? toAx[z] : -1;
          if (pos < 0) { warnings.push('setup position ' + name + ' is not an Axiom position'); continue; }
          push(playerCode(s.player)); push(typeCode(s.piece)); push(pos);
          vm.call(vm.find('OnEditAdd') ? 'OnEditAdd' : '$EditAdd');
          ds.length = 0;
        }
      }
      const res = settle();
      return toState(snapshot({ result: res, partial: false }), null, null);
    }

    function play(state, move) {
      restore(state.ax);
      const meta = state.ax.metas[move.ax];
      if (!meta) throw new Error('unknown Axiom move');
      setv('$moveAddr', meta.addr);
      setv('$partial', 0);
      if (oldMake) { vm.call('OnMakeAMove'); ds.length = 0; runMove(); }
      else vm.call('OnMakeAMove');
      ds.length = 0;
      let partial = v('$partial') !== 0;
      let res;
      if (partial) {
        res = settle();
        const list = v('$movesList');
        if (!list || fetch(list + C) === 0) partial = false;
      }
      if (!partial) {
        setv('$partial', 0);                          // a partial sequence ends with the turn
        setv('$turnNumber', v('$turnNumber') + 1);
        vm.call('OnNextTurn');
        ds.length = 0;
        res = settle();
      }
      return toState(snapshot({ result: res, partial }), state, move);
    }

    // Z-Player moves, from what each move does
    function keyOf(move) { return ZRF.moves.keyMovement(move); }
    function legalMoves(state) {
      if (state._moves) return state._moves;
      const player = playerName(state.ax.vars[1]);
      const list = state.ax.metas.map((m, i) => {
        const movements = [], captures = [], effects = [];
        let pieceType = null;
        for (const a of m.actions) {
          const z = (p) => (p >= 0 && p < nPos ? toZrf[p] : -1);
          if (a.k === 'move') { movements.push({ from: z(a.from), to: z(a.to) }); pieceType = pieceType || pieceName(a.piece); }
          else if (a.k === 'put') {
            if (!movements.length) { movements.push({ from: -1, to: z(a.pos) }); pieceType = pieceName(a.piece); }
            else effects.push({ kind: 'create', pos: z(a.pos), type: pieceName(a.piece) });
          } else if (a.k === 'capture') captures.push(z(a.pos));
          else if (a.k === 'type') effects.push({ kind: 'change-type', pos: z(a.pos), type: pieceName(a.val) });
          else effects.push({ kind: 'change-owner', pos: z(a.pos), owner: playerName(a.val) });
        }
        if (!movements.length && captures.length) movements.push({ from: captures[0], to: captures[0] });
        const pass = !movements.length;
        return { ax: i, player, movesFor: player, pieceType, movements: pass ? [{ from: -1, to: -1 }] : movements,
          captures: captures.filter((p) => p >= 0), effects, pass, moveType: m.type, text: null };
      });
      Object.defineProperty(state, '_moves', { value: list, enumerable: false });
      return list;
    }
    function currentTurn(state) {
      const player = playerName(state.ax.vars[1]);
      const movesFor = state.ax.vars[4] ? playerName(state.ax.vars[4]) : player;
      return { player, movesFor, moveType: null, index: state.turn };
    }
    function result(state) {
      if (state.partial) return null;
      const { score, message: text } = state.ax.result;
      if (score === UNKNOWN || score === undefined) return null;
      const mover = sideOf(state.ax.vars[1], state.ax.vars[0]);
      const others = turnSides.filter((p) => p !== mover);
      const reason = (text || '').replace(/\s+/g, ' ').trim();
      if (score >= WIN - 1000000) return { winners: [mover], losers: others, draw: false, reason: reason || mover + ' wins' };
      if (score <= LOSS + 1000000) return { winners: others, losers: [mover], draw: false, reason: reason || (others.length ? mover + ' loses' : mover + ' did not reach the goal') };
      return { winners: [], losers: [], draw: true, reason: reason || 'draw' };
    }
    // The side a turn plays for: a hidden "?" player (Mozaic's ?SouthPick)
    // counts for the real player it is friends with (OnFriends?), else for
    // the next real player in the turn order
    function sideOf(code, turnOffset) {
      const name = playerName(code);
      if (!name.startsWith('?')) return name;
      for (const q of turnCodes) if (!playerName(q).startsWith('?') && friends(code, q)) return playerName(q);
      const to = v('$turnOrder'), lim = v('$turnLimit');
      for (let off = turnOffset + 3 * C, k = 0; k < lim / (3 * C) + 2; k++, off += 3 * C) {
        if (off >= lim) off = fetch(V['$repeatOffset']);
        vm.run(fetch(to + off)); const p = pop();
        if (!playerName(p).startsWith('?')) return playerName(p);
      }
      return name;
    }
    const turnCodes = turnPlayers();
    const turnSides = turnCodes.map((p) => playerName(p)).filter((n) => !n.startsWith('?'));
    // Score from the side to move's point of view, by the game's OnEvaluate
    function evaluate(state) {
      if (state._eval !== undefined) return state._eval;
      restore(state.ax);
      vm.call('OnEvaluate');
      const s = pop();
      ds.length = 0;
      Object.defineProperty(state, '_eval', { value: s, enumerable: false });
      return s;
    }
    function describe(move, state) {
      if (move.pass) return 'pass';
      const k = keyOf(move);
      const name = (t) => { const p = model.pieces.get(t); return (p && p.notation) || t || ''; };
      if (k.from < 0) return name(move.pieceType) + ' @' + board.name(k.to);
      if (k.from === k.to) return 'x ' + board.name(k.to);
      return name(move.pieceType) + ' ' + board.name(k.from) + (move.captures.length ? 'x' : '-') + board.name(k.to);
    }
    function describeFull(move, state) {
      if (move.pass) return 'pass';
      restoreMeta(state);
      return moveText(state.ax.metas[move.ax].addr);
    }
    function restoreMeta(state) {
      metaByAddr.clear();
      for (const m of state.ax.metas) metaByAddr.set(m.addr, { actions: m.actions, type: m.type });
    }

    // Start a game once, so that what OnNewGame sets outside the board
    // (Limit's DEFERred words, variables) is set here too: a worker's copy
    // only ever receives states made elsewhere
    initialState();

    return {
      axiom: true, model, board, warnings, files: loaded,
      initialState, play, result, legalMoves, currentTurn, evaluate, describe, describeFull,
      takenSquares: (m) => ZRF.moves.takenSquares(m), royal: new Set(),
      capturesRoyal: () => false, inCheck: () => false, isAttacked: () => false,
      output: () => vm.takeOutput(), vm,
      // The dictionary's variables (DEFERred words too), to hand to a copy of
      // this engine in a worker: games may set them while generating moves
      // (Limit), and a worker only sees the positions it is sent
      globals: () => vm.u8.slice(8192, BASE),
      setGlobals: (bytes) => { if (bytes && bytes.length === BASE - 8192) vm.u8.set(bytes, 8192); },
    };
  }

  // The plug-in folder's ForthScript files, from the zip's entries (a Map of
  // normalised path -> entry): engine "Axiom\SquarePegSolitaire\axiom" ->
  // the folder .../axiom/squarepegsolitaire/ holding axiom.4th
  async function collectFiles(entries, zrfPath, enginePath) {
    const norm = ZRF.zip.normalizePath;
    const engineDir = norm(enginePath).split('/').slice(0, -1).join('/');
    const zrfDir = norm(zrfPath || '').split('/').slice(0, -1).join('/');
    const folders = [];
    for (const path of entries.keys()) if (/(^|\/)axiom\.4th$/.test(path)) folders.push(path.split('/').slice(0, -1).join('/'));
    if (!folders.length) return new Map();
    const exact = [zrfDir ? zrfDir + '/' + engineDir : engineDir, engineDir];
    let folder = folders.find((f) => exact.includes(f)) || folders.find((f) => engineDir && f.endsWith(engineDir)) || folders[0];
    const files = new Map();
    for (const [path, entry] of entries) {
      if (!path.endsWith('.4th')) continue;
      const dir = path.split('/').slice(0, -1).join('/');
      if (dir !== folder) continue;
      files.set(path.split('/').pop(), new TextDecoder('windows-1252').decode(await entry.async('uint8array')));
    }
    // other text files anywhere, for LOADs outside the folder
    for (const [path, entry] of entries) {
      if (!/\.(4th|txt|fs)$/.test(path)) continue;
      const key = '*/' + path.split('/').pop();
      if (!files.has(key) && !files.has(key.slice(2))) files.set(key, new TextDecoder('windows-1252').decode(await entry.async('uint8array')));
    }
    return files;
  }

  const isAxiom = (model) => !!(model.engine && model.engine.some((x) => /(^|[\\/])axiom(\.dll)?$/i.test(String(x).trim())));

  ZRF.axiom = { createEngine, collectFiles, isAxiom, gameFile };
});
