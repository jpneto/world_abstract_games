// Game model: turns the expanded ZRF tree of one game/variant into plain data (T08).
//
//   const model = ZRF.model.build(parsed, gameIndex);
//
// `parsed` is the result of ZRF.parser.load(); `gameIndex` is an index into
// parsed.games. Variants inherit from the file's single (game ...) section,
// wherever it appears in the file:
//   - most sections replace the game's section of the same kind;
//   - pieces replace the game's piece of the same name, other pieces are kept;
//   - end conditions (win/loss/draw/count-condition) come from the variant if
//     it has any, otherwise all of them from the game;
//   - options merge by name; (default) is not inherited.
// Board geometry (positions, links) is built later from model.board (T10-T12);
// move and drop code stays as trees for the move interpreter (T14).
ZRFModule('model', function (ZRF) {
  'use strict';

  const P = ZRF.parser;
  const { isList, isStr, isSym, head } = P;

  // Sections a game or variant may contain (reference: "game, variant").
  const SOUND_KEYS = ['capture-sound', 'change-sound', 'click-sound', 'draw-sound', 'drop-sound',
    'loss-sound', 'move-sound', 'opening-sound', 'release-sound', 'win-sound'];
  const END_KEYS = ['win-condition', 'loss-condition', 'draw-condition', 'count-condition'];
  // Pre-2.0 keywords that are now options: keyword -> [option name, value mapper]
  const OLD_OPTIONS = {
    'animate-captures': ['animate captures'],
    'animate-drops': ['animate drops'],
    'include-off-pieces': ['include off-pieces'],
    'maximal-captures': ['maximal captures'],
    'pass-partial': ['pass partial'],
    'pass-turn': ['pass turn'],
    'recycle-captures': ['recycle captures'],
    'recycle-promotions': ['recycle promotions'],
    'allow-flipping': ['prevent flipping', (v) => (v === true ? false : v === false ? true : v)],
  };
  const REPLACED = ['title', 'description', 'history', 'strategy', 'players', 'turn-order', 'board',
    'board-setup', 'move-priorities', 'music', 'engine', 'solution', 'help', 'notation'].concat(SOUND_KEYS);
  const KNOWN = new Set(REPLACED.concat(END_KEYS, Object.keys(OLD_OPTIONS), ['piece', 'option', 'default', 'variant', 'game']));

  // Option defaults (reference: "option"). "default" = up to the user's settings.
  const OPTION_DEFAULTS = {
    'animate captures': 'default', 'animate drops': 'default', 'discard cascades': false,
    'highlight goals': 'default', 'include off-pieces': false, 'maximal captures': false,
    'pass partial': false, 'pass turn': false, 'prevent flipping': false, 'progressive levels': false,
    'recycle captures': false, 'recycle promotions': false, 'selection screen': 'default',
    'show moves list': 'default', 'silent ? moves': false, 'smart moves': 'default',
  };

  // ---------------------------------------------------------------------------
  // Inheritance
  // ---------------------------------------------------------------------------

  // Returns the list of sections that make up game/variant `index`, with the
  // variant rules applied.
  function effectiveSections(parsed, index) {
    const entry = parsed.games[index];
    if (!entry) throw new Error('No game/variant #' + index);
    const gameEntry = parsed.games.find((g) => g.kind === 'game');
    const own = entry.node.slice(1).filter(isList);
    if (entry.kind === 'game' || !gameEntry) return { sections: own, base: null };

    const base = gameEntry.node.slice(1).filter(isList);
    const ownHeads = new Set(own.map(head));
    const ownPieces = new Set(own.filter((s) => head(s) === 'piece').map(pieceName));
    const ownHasEnd = own.some((s) => END_KEYS.includes(head(s)));

    const inherited = base.filter((s) => {
      const h = head(s);
      if (h === 'default') return false;
      if (h === 'piece') return !ownPieces.has(pieceName(s));
      if (END_KEYS.includes(h)) return !ownHasEnd;
      if (h === 'option' || OLD_OPTIONS[h]) return true;          // merged below, later ones win
      return !ownHeads.has(h);
    });
    return { sections: inherited.concat(own), base: gameEntry };
  }

  function pieceName(pieceNode) {
    const n = P.find(pieceNode, 'name');
    return n ? atomText(n[1]) : null;
  }

  // ---------------------------------------------------------------------------
  // Build
  // ---------------------------------------------------------------------------

  function build(parsed, index) {
    const entry = parsed.games[index];
    const { sections } = effectiveSections(parsed, index);
    const warnings = [];
    const warn = (node, msg) => warnings.push((node && node.line ? 'line ' + node.line + ': ' : '') + msg);
    const last = (key) => { let r = null; for (const s of sections) if (head(s) === key) r = s; return r; };
    const all = (key) => sections.filter((s) => head(s) === key);
    const text = (key) => { const s = last(key); return s && isStr(s[1]) ? P.displayText(s[1]) : null; };

    for (const s of sections) {
      const h = head(s);
      if (h && !KNOWN.has(h)) warn(s, 'unknown section (' + h + ' ...) ignored');
    }

    const model = {
      title: entry.title,
      kind: entry.kind,
      index,
      description: text('description'),
      help: text('help'),
      history: text('history'),
      strategy: text('strategy'),
      players: [],
      turnOrder: null,
      board: null,
      setup: [],
      pieces: new Map(),
      conditions: { win: [], loss: [], draw: [], count: [] },
      movePriorities: [],
      options: Object.assign({}, OPTION_DEFAULTS),
      sounds: {},
      music: null,
      engine: null,
      solutions: [],
      warnings,
    };

    // players
    const playersNode = last('players');
    if (!playersNode) warn(entry.node, 'no (players ...) section');
    else model.players = playersNode.slice(1).map((p) => ({ name: atomText(p), random: atomText(p).startsWith('?') }));
    const playerSet = new Set(model.players.map((p) => p.name));

    // turn order
    const to = last('turn-order');
    model.turnOrder = to ? parseTurnOrder(to, playerSet, warn) : defaultTurnOrder(model.players);

    // board
    const boards = all('board');
    if (!boards.length) warn(entry.node, 'no (board ...) section');
    if (boards.length > 1) warn(boards[1], 'more than one (board ...); using the last');
    if (boards.length) model.board = parseBoard(boards[boards.length - 1], playerSet, warn);

    // pieces (later definitions of the same name win; inheritance already applied)
    for (const p of all('piece')) {
      const piece = parsePiece(p, playerSet, warn);
      if (!piece.name) { warn(p, '(piece ...) without a (name ...) ignored'); continue; }
      model.pieces.set(piece.name, piece);
    }

    // setup
    const setupNode = last('board-setup');
    if (setupNode) model.setup = parseSetup(setupNode, playerSet, model.pieces, warn);

    // end conditions
    for (const key of END_KEYS) {
      const kind = key.replace('-condition', '');
      for (const c of all(key)) model.conditions[kind].push(parseCondition(c, model.players, playerSet, warn));
    }
    // No end condition at all is a valid design (Go: the players count the
    // territory themselves once both have passed), so it is not a warning.
    model.noEndCondition = !END_KEYS.some((k) => all(k).length);

    // move priorities
    const mp = last('move-priorities');
    if (mp) model.movePriorities = mp.slice(1).map(atomText);

    // options, in order (later ones win), old keywords included
    for (const s of sections) {
      const h = head(s);
      if (h === 'option') {
        if (!isStr(s[1])) { warn(s, '(option ...) needs a name in quotes'); continue; }
        model.options[s[1].value.trim().toLowerCase()] = optionValue(s[2]);
      } else if (OLD_OPTIONS[h]) {
        const [name, map] = OLD_OPTIONS[h];
        const v = s.length > 1 ? optionValue(s[1]) : true;
        model.options[name] = map ? map(v) : v;
      }
    }

    // sounds and other extras
    for (const key of SOUND_KEYS) {
      const s = last(key);
      if (s) model.sounds[key.replace('-sound', '')] = s.slice(1).filter(isStr).map((x) => x.value);
    }
    const music = last('music');
    if (music) model.music = music.slice(1).filter(isStr).map((x) => x.value);
    const engine = last('engine');
    if (engine) model.engine = engine.slice(1).map(atomText);
    model.solutions = all('solution');

    // Some games keep their rules in an engine plug-in (Axiom, written in a
    // Forth-like language, or a DLL) and the .zrf only declares the board and
    // pieces: no piece moves or drops. Z-Player cannot run such plug-ins.
    const pluginName = model.engine && model.engine.find((x) => x && x.trim());
    model.rulesInEngine = !!pluginName &&
      ![...model.pieces.values()].some((p) => !p.dummy && (p.moves.length || p.drops.length));
    // Axiom always plays the whole game, even when the .zrf keeps some moves
    model.axiom = !!pluginName && /(^|[\\/])axiom(\.dll)?$/i.test(pluginName.trim());
    if (model.rulesInEngine && !model.axiom) warn(engine, 'the rules are in the engine plug-in "' + pluginName + '", which Z-Player cannot run');

    // Cross-checks that are possible before the board is built
    checkReferences(model, warn);
    return model;
  }

  // (turn-order White (Black first-drop) repeat (Referee Black connect-move) ...)
  // Each turn: { player, movesFor, moveType }. `repeatFrom` is the index the
  // order loops back to after the last turn (0 if there's no repeat).
  function parseTurnOrder(node, players, warn) {
    const turns = [];
    let repeatFrom = 0;
    for (const t of node.slice(1)) {
      if (t === 'repeat') { repeatFrom = turns.length; continue; }
      if (isSym(t)) {
        turns.push({ player: t, movesFor: t, moveType: null });
      } else if (isList(t) && t.length >= 1) {
        const [p, a, b] = t.map(atomText);
        if (t.length === 2) {
          // (<player> <player>) or (<player> <move-type>)
          if (players.has(a)) turns.push({ player: p, movesFor: a, moveType: null });
          else turns.push({ player: p, movesFor: p, moveType: a });
        } else if (t.length === 3) {
          turns.push({ player: p, movesFor: a, moveType: b });
        } else {
          turns.push({ player: p, movesFor: p, moveType: null });
        }
      } else {
        warn(node, 'odd entry in turn-order: ' + P.toText(t));
        continue;
      }
      const last = turns[turns.length - 1];
      if (!players.has(last.player)) warn(node, 'turn-order names "' + last.player + '", which is not in (players ...)');
      if (!players.has(last.movesFor)) warn(node, 'turn-order names "' + last.movesFor + '", which is not in (players ...)');
    }
    if (repeatFrom >= turns.length && turns.length) { warn(node, '"repeat" at the end of turn-order has no effect'); repeatFrom = 0; }
    return { turns, repeatFrom };
  }

  function defaultTurnOrder(players) {
    return { turns: players.filter((p) => !p.random).map((p) => ({ player: p.name, movesFor: p.name, moveType: null })), repeatFrom: 0 };
  }

  // Board description. Geometry is computed later (T10-T12) from this.
  function parseBoard(node, players, warn) {
    const board = { images: [], grids: [], positions: [], links: [], killPositions: [], unlink: [], symmetry: [], zones: [], dummy: [], sequence: [], line: node.line };
    // `sequence` keeps grids, positions, links, unlinks and dummies in file order:
    // an unlink only removes links made before it (Shogi unlinks its prison
    // squares from the grid, then links them with to-prison).
    const seq = (kind, data) => board.sequence.push({ kind, data });
    for (const s of node.slice(1)) {
      const h = head(s);
      if (h === 'image') {
        board.images.push(...s.slice(1).filter((x) => isStr(x) && x.value.trim()).map((x) => x.value));
      } else if (h === 'grid') {
        board.grids.push(parseGrid(s, warn));
        seq('grid', board.grids[board.grids.length - 1]);
      } else if (h === 'positions') {
        for (const p of s.slice(1)) {
          let pos = null;
          if (isList(p) && p.length >= 5) pos = { name: atomText(p[0]), rect: p.slice(1, 5).map(Number) };
          else if (isList(p) && p.length === 1) pos = { name: atomText(p[0]), rect: null };
          else warn(s, 'odd position definition: ' + P.toText(p));
          if (pos) { board.positions.push(pos); seq('position', pos); }
        }
      } else if (h === 'links') {
        const dir = atomText(s[1]);
        const pairs = s.slice(2).filter((x) => isList(x) && x.length === 2).map((x) => [atomText(x[0]), atomText(x[1])]);
        board.links.push({ direction: dir, pairs });
        seq('links', board.links[board.links.length - 1]);
      } else if (h === 'kill-positions') {
        board.killPositions.push(...s.slice(1).map(atomText));
      } else if (h === 'unlink') {
        for (const u of s.slice(1)) {
          const entry = isList(u) ? u.map(atomText) : [atomText(u)];
          board.unlink.push(entry);
          seq('unlink', entry);
        }
      } else if (h === 'symmetry') {
        board.symmetry.push({ player: atomText(s[1]), pairs: s.slice(2).filter(isList).map((x) => x.map(atomText)) });
      } else if (h === 'zone') {
        const name = P.find(s, 'name'), zp = P.find(s, 'players'), pos = P.find(s, 'positions');
        if (!name || !zp || !pos) warn(s, 'zone needs (name ...), (players ...) and (positions ...)');
        board.zones.push({
          name: name ? atomText(name[1]) : null,
          players: zp ? zp.slice(1).map(atomText) : [],
          positions: pos ? pos.slice(1).map(atomText) : [],
        });
      } else if (h === 'dummy') {
        const names = s.slice(1).map(atomText);
        board.dummy.push(...names);
        names.forEach((n) => seq('dummy', n));
      } else if (isStr(s)) {
        board.images.push(s.value);                           // tolerate a bare file name
      } else {
        warn(s, 'unknown board part ' + (h ? '(' + h + ' ...)' : P.toText(s)) + ' ignored');
      }
    }
    for (const z of board.zones) for (const p of z.players) if (!players.has(p)) warn(node, 'zone ' + z.name + ' names unknown player "' + p + '"');
    return board;
  }

  function parseGrid(node, warn) {
    const grid = { startRect: null, dimensions: [], directions: [], line: node.line };
    for (const s of node.slice(1)) {
      const h = head(s);
      if (h === 'start-rectangle') grid.startRect = s.slice(1, 5).map(Number);
      else if (h === 'dimensions') {
        for (const d of s.slice(1)) {
          if (!isList(d) || !isStr(d[0])) { warn(s, 'odd dimension: ' + P.toText(d)); continue; }
          const off = isList(d[1]) ? d[1].map(Number) : [0, 0];
          grid.dimensions.push({ names: d[0].value.split('/'), dx: off[0] || 0, dy: off[1] || 0 });
        }
      } else if (h === 'directions') {
        for (const d of s.slice(1)) {
          if (!isList(d) || !isSym(d[0])) { warn(s, 'odd direction: ' + P.toText(d)); continue; }
          grid.directions.push({ name: d[0], offsets: d.slice(1).map(Number) });
        }
      } else {
        warn(s, 'unknown grid part ' + P.toText(s).slice(0, 40) + ' ignored');
      }
    }
    if (!grid.startRect) warn(node, 'grid without (start-rectangle ...)');
    if (!grid.dimensions.length) warn(node, 'grid without (dimensions ...)');
    for (const d of grid.directions) {
      if (d.offsets.length !== grid.dimensions.length) warn(node, 'direction ' + d.name + ' has ' + d.offsets.length + ' offsets for ' + grid.dimensions.length + ' dimensions');
    }
    return grid;
  }

  // (piece (name Pawn) (notation "P") (image White "w.bmp" Black "b.bmp") (moves ...) ...)
  function parsePiece(node, players, warn) {
    const piece = {
      name: pieceName(node), notation: null, help: null, description: null, open: null,
      images: {}, dummy: false, attributes: [], moves: [], drops: [], line: node.line,
    };
    for (const s of node.slice(1)) {
      const h = head(s);
      if (h === 'name') continue;
      else if (h === 'notation') piece.notation = String(atomText(s[1])).replace(/\s+/g, ' ').trim() || null;
      else if (h === 'help') piece.help = isStr(s[1]) ? s[1].value : null;
      else if (h === 'description') piece.description = isStr(s[1]) ? P.displayText(s[1]) : null;
      else if (h === 'open') piece.open = isStr(s[1]) ? s[1].value : null;
      else if (h === 'dummy') piece.dummy = true;
      else if (h === 'attribute') piece.attributes.push({ name: atomText(s[1]), initial: s[2] === 'true' });
      else if (h === 'image') {
        let player = null;
        for (const x of s.slice(1)) {
          if (isStr(x)) {
            if (!player) { warn(s, 'piece ' + piece.name + ': image file before any player name'); continue; }
            if (x.value.trim()) piece.images[player].push(x.value);
          } else {
            player = atomText(x);
            if (!players.has(player)) warn(s, 'piece ' + piece.name + ': image for unknown player "' + player + '"');
            piece.images[player] = piece.images[player] || [];
          }
        }
      } else if (h === 'moves' || h === 'drops') {
        piece[h] = parseMoveBlock(s);
      } else {
        warn(s, 'piece ' + piece.name + ': unknown part (' + h + ' ...) ignored');
      }
    }
    if (!piece.notation) piece.notation = piece.name;
    return piece;
  }

  // (moves (move-type a) (...) (...) (move-type b) (...)) ->
  // [{ moveType: 'a', code: (...) }, ...]  -- move-type applies to what follows.
  function parseMoveBlock(node) {
    const out = [];
    let moveType = null;
    for (const d of node.slice(1)) {
      if (head(d) === 'move-type') { moveType = atomText(d[1]); continue; }
      out.push({ moveType, code: d });
    }
    return out;
  }

  // Accepts both forms from the reference:
  //   (board-setup (White (King e1) (Pawn a2 b2)) (Black ...))
  //   (board-setup White (King e1))
  // Returns [{ player, piece, positions: [...], off: n }].
  function parseSetup(node, players, pieces, warn) {
    const out = [];
    const placement = (player, pl) => {
      if (!isList(pl) || !pl.length) { warn(node, 'odd placement for ' + player + ': ' + P.toText(pl)); return; }
      const piece = atomText(pl[0]);
      const entry = { player, piece, positions: [], off: 0 };
      for (let i = 1; i < pl.length; i++) {
        if (pl[i] === 'off') { entry.off += Number(pl[i + 1]) || 0; i++; }
        else entry.positions.push(atomText(pl[i]));
      }
      if (!pieces.has(piece)) warn(node, 'board-setup uses piece "' + piece + '", which is not defined');
      out.push(entry);
    };
    let current = null;
    for (const a of node.slice(1)) {
      if (isSym(a)) { current = a; if (!players.has(a)) warn(node, 'board-setup names unknown player "' + a + '"'); }
      else if (isList(a) && isSym(a[0]) && players.has(a[0])) {
        for (const pl of a.slice(1)) placement(a[0], pl);
        current = null;
      } else if (current) placement(current, a);
      else warn(node, 'odd entry in board-setup: ' + P.toText(a).slice(0, 60));
    }
    return out;
  }

  // (win-condition (White Black) goal), (loss-condition White goal),
  // (win-condition (total-piece-count 64)) -> { players: [...], goal }
  function parseCondition(node, allPlayers, players, warn) {
    const args = node.slice(1);
    const everyone = allPlayers.map((p) => p.name);
    const isPlayerList = (x) => isList(x) && x.length > 0 && x.every((y) => isSym(y) && players.has(y));
    let who, goal;
    if (args.length >= 2 && isSym(args[0]) && players.has(args[0])) { who = [args[0]]; goal = args[1]; }
    else if (args.length >= 2 && isPlayerList(args[0])) { who = args[0].slice(); goal = args[1]; }
    else if (args.length === 1) { who = everyone; goal = args[0]; }
    else {
      warn(node, head(node) + ': could not tell the players from the goal');
      who = everyone; goal = args[args.length - 1];
    }
    if (args.length > 2) warn(node, head(node) + ' has extra arguments; only the first goal is used');
    // Without a player list (total-piece-count only), the side that just moved is meant.
    return { players: who, goal, implicit: args.length === 1, line: node.line };
  }

  function optionValue(v) {
    if (v === 'true') return true;
    if (v === 'false') return false;
    if (isStr(v)) return v.value;
    return v === undefined ? true : v;                      // numbers stay numbers, e.g. "maximal captures" 2
  }

  function checkReferences(model, warn) {
    const playerSet = new Set(model.players.map((p) => p.name));
    if (model.turnOrder && !model.turnOrder.turns.length) warn(null, 'turn-order has no turns');
    // A piece without a picture for a player is allowed: it is an invisible
    // marker (Atomic's empty squares), so it is not reported.
    for (const t of model.turnOrder.turns) if (!playerSet.has(t.player)) { /* already warned */ }
  }

  // Symbols, numbers and strings as plain text.
  function atomText(x) {
    if (isStr(x)) return x.value;
    if (x === undefined || x === null) return '';
    return String(x);
  }

  // Players that actually take turns (others are neutral).
  function activePlayers(model) {
    return [...new Set(model.turnOrder.turns.map((t) => t.player))];
  }

  // Every image file the model refers to, with whether it is a board image.
  function imageRefs(model) {
    const out = [];
    const seen = new Set();
    const add = (file, isBoard, info) => { if (!seen.has(file)) { seen.add(file); out.push(Object.assign({ file, isBoard }, info)); } };
    if (model.board) model.board.images.forEach((f) => add(f, true, {}));
    const players = model.players.map((p) => p.name);
    for (const piece of model.pieces.values()) {
      for (const [player, files] of Object.entries(piece.images)) {
        files.forEach((f) => add(f, false, { piece: piece.name, player, playerIndex: Math.max(0, players.indexOf(player)) }));
      }
    }
    return out;
  }

  ZRF.model = { build, effectiveSections, activePlayers, imageRefs, OPTION_DEFAULTS };
});
