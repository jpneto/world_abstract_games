// Page: open a zip, pick a game/variant, play it (T03, T09, T21-T23, T33).
(function (ZRF) {
  'use strict';

  const P = ZRF.parser;
  const $ = (id) => document.getElementById(id);
  const status = (msg, isError) => {
    $('status').textContent = msg;
    $('status').className = isError ? 'error' : '';
  };
  const AUTO_DELAY = 350;   // ms before a computer / forced move, so people can follow
  const ICON = 22;          // size of the piece pictures in the side column

  // ---------------------------------------------------------------------------
  // Opening a zip
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // Loading problems (T33)
  // ---------------------------------------------------------------------------

  // A panel over the board for a problem that stops a game from opening:
  // what happened, the details, and what to try. Any game already open stays
  // underneath, and the panel can be closed.
  function showProblem({ title, message, details, hint }) {
    const old = document.getElementById('loaderror');
    if (old) old.remove();
    const panel = document.createElement('div');
    panel.id = 'loaderror';
    panel.innerHTML = '<button class="close" title="Close">×</button><h3></h3><p class="msg"></p><ul></ul><p class="hint"></p>';
    panel.querySelector('h3').textContent = title;
    panel.querySelector('.msg').textContent = message || '';
    const ul = panel.querySelector('ul');
    for (const d of details || []) {
      const li = document.createElement('li');
      if (typeof d === 'string') li.textContent = d;
      else { li.textContent = d.text; if (d.code) { const pre = document.createElement('pre'); pre.textContent = d.code; li.appendChild(pre); } }
      ul.appendChild(li);
    }
    if (!ul.children.length) ul.remove();
    panel.querySelector('.hint').textContent = hint || '';
    panel.querySelector('.close').onclick = () => panel.remove();
    const drop = document.getElementById('drop');
    if (drop) drop.hidden = true;
    $('board').appendChild(panel);
    status(title, true);
  }
  const clearProblem = () => { const old = document.getElementById('loaderror'); if (old) old.remove(); };

  // The line of a rules file an error points at, with its neighbours.
  function excerpt(text, line) {
    if (!text || !line) return '';
    const lines = String(text).split(/\r?\n/);
    const from = Math.max(1, line - 1), to = Math.min(lines.length, line + 1);
    const out = [];
    for (let i = from; i <= to; i++) out.push((i === line ? '→ ' : '  ') + String(i).padStart(4) + ' | ' + lines[i - 1]);
    return out.join('\n');
  }

  // ---------------------------------------------------------------------------
  // Opening a zip
  // ---------------------------------------------------------------------------

  async function openZip(file) {
    if (!file) return;
    status('Reading ' + file.name + '…');
    let zrfFiles, entries;
    try {
      // A rules file on its own is opened as if zipped (pictures will be stand-ins)
      let source = file;
      if (/\.zrf$/i.test(file.name)) {
        const z = new JSZip();
        z.file(file.name, await file.arrayBuffer());
        source = await z.generateAsync({ type: 'blob' });
      }
      ({ zrfFiles, entries } = await ZRF.zip.loadZip(source));
    } catch (err) {
      console.error(err);
      showProblem({
        title: 'Can’t open ' + file.name,
        message: 'This file is not a zip archive, or it is damaged.',
        hint: 'Z-Player opens the zip of a Zillions game: the .zrf rules file with its pictures. A .zrf file on its own also works.',
      });
      return;
    }
    if (zrfFiles.length === 0) {
      const names = [...entries.keys()];
      const zips = names.filter((n) => n.endsWith('.zip'));
      showProblem({
        title: 'No game in ' + file.name,
        message: 'The zip has no .zrf rules file' + (names.length ? ' (it holds ' + names.length + ' other file' + (names.length === 1 ? '' : 's') + ')' : ' (it is empty)') + '.',
        details: zips.length ? ['It contains other zips: ' + zips.slice(0, 6).join(', ') + (zips.length > 6 ? '…' : '')] : names.slice(0, 8),
        hint: zips.length ? 'Unzip it and open one of the zips inside.' : 'Make sure the zip holds the game’s .zrf file, not only its pictures or documents.',
      });
      return;
    }
    const rules = [];
    const skipped = [];
    const includeWarnings = [];
    for (const zrf of zrfFiles) {
      const includes = {};        // kept for the computer player's worker
      try {
        const parsed = await P.load(zrf.text, {
          file: zrf.path,
          loadInclude: async (path) => {
            const found = ZRF.zip.findEntry(entries, path, zrf.path);
            if (!found) return null;
            includes[path] = new TextDecoder('windows-1252').decode(await found.entry.async('uint8array'));
            return includes[path];
          },
        });
        rules.push({ zrf, parsed, includes });
        parsed.warnings.forEach((w) => (/included file not found/.test(w) ? includeWarnings : []).push(zrf.path + ': ' + w));
      } catch (err) {
        console.error(err);
        // The text the error points at: the rules file itself or an include
        const src = !err.file || err.file === zrf.path ? zrf.text : Object.entries(includes).find(([k]) => err.file && err.file.toLowerCase().endsWith(k.toLowerCase().replace(/\\/g, '/').split('/').pop()))?.[1];
        skipped.push({ file: zrf.path, message: err.message, line: err.line, code: excerpt(src, err.line) });
      }
    }
    if (!rules.length) {
      showProblem({
        title: 'The rules of ' + file.name + ' could not be read',
        message: skipped.length === 1 ? 'The rules file has an error:' : 'None of its ' + skipped.length + ' rules files could be read:',
        details: skipped.map((s) => ({ text: s.message, code: s.code })),
        hint: 'This usually means a missing or extra bracket, or a quote that is never closed, near the line shown.',
      });
      return;
    }
    clearProblem();
    // Stop everything that belongs to the previous zip before replacing it
    const old = ZRF.current;
    if (old) {
      if (old.net && old.net.peer) { const p = old.net.peer; old.net = null; try { p.send({ type: 'bye' }); } catch (e) { /* closing */ } p.close('left'); }
      $('netbar').hidden = true;
      $('netpanel').hidden = true;
      clearTimeout(old.autoTimer);
      if (old.ai) old.ai.destroy();
      if (old.view) old.view.destroy();
      old.gameId = -1;
    }
    ZRF.current = { file: file.name, entries, rules, skipped, includeWarnings };
    fillPicker(rules);
    try {
      await showGame($('variant').value);
    } catch (err) {
      console.error(err);
      showProblem({
        title: 'This game could not be set up',
        message: err.message,
        details: err.line ? [{ text: (err.file || '') + (err.line ? ' line ' + err.line : ''), code: excerpt(rules[0].zrf.text, err.line) }] : [],
        hint: 'Other games or variants in the menu may still work.',
      });
    }
  }

  // One entry per game/variant, grouped by rules file; "-" variants are separators (T09).
  function fillPicker(rules) {
    const sel = $('variant');
    sel.innerHTML = '';
    let defaultValue = null;
    rules.forEach((r, ri) => {
      const group = rules.length > 1 ? document.createElement('optgroup') : sel;
      if (rules.length > 1) { group.label = r.zrf.path.split('/').pop(); sel.appendChild(group); }
      for (const g of r.parsed.games) {
        const opt = new Option(g.isSeparator ? '──────────' : g.title, ri + ':' + g.index);
        if (g.isSeparator) opt.disabled = true;
        group.appendChild(opt);
        if (g.isDefault && defaultValue === null) defaultValue = opt.value;
      }
    });
    if (defaultValue) sel.value = defaultValue;
    sel.hidden = sel.options.length < 2;
  }

  // ---------------------------------------------------------------------------
  // Setting up a game
  // ---------------------------------------------------------------------------

  async function showGame(value) {
    const cur = ZRF.current;
    cur.gameId = ++gameCounter;          // anything still pending for the old game is dropped
    clearTimeout(cur.autoTimer);
    stopThinking();
    const [ri, gi] = String(value).split(':').map(Number);
    const { zrf, parsed } = cur.rules[ri];
    const g = parsed.games[gi];
    const model = ZRF.model.build(parsed, gi);
    const { board, warnings: boardWarnings } = ZRF.board.build(model);
    let engine, axiom = null;
    cur.axiomSources = null;
    if (ZRF.axiom && ZRF.axiom.isAxiom(model)) {
      // Rules written for the Axiom plug-in: run its ForthScript files
      const plugin = model.engine.find((x) => x && x.trim());
      try {
        const files = await ZRF.axiom.collectFiles(cur.entries, zrf.path, plugin);
        // the rules editor's changes to the .4th files
        if (cur.edits) for (const [k, text] of cur.edits) if (k.startsWith('ax:') && files.has(k.slice(3))) files.set(k.slice(3), text);
        cur.axiomSources = files;
        engine = ZRF.axiom.createEngine(model, board, files, g.title);
        axiom = { files: [...files], title: g.title };
        model.rulesInEngine = false;
        model.axiomFiles = engine.files;
      } catch (e) {
        model.axiomError = e.message;
        if (!ED.applying) showProblem({ title: 'The Axiom rules of “' + g.title + '” could not be loaded', message: e.message,
          hint: 'The game\'s rules are written in ForthScript for the Axiom plug-in; Z-Player runs them itself, and stopped at the place named above.' });
        engine = ZRF.moves.createEngine(model, board);
      }
    } else engine = ZRF.moves.createEngine(model, board);
    const resolver = ZRF.zip.createResolver(cur.entries, zrf.path);
    const image = await ZRF.render.loadImages(model, resolver, { modern: $('modern').checked });

    if (cur.view) cur.view.destroy();
    if (cur.ai) cur.ai.destroy();
    clearTimeout(cur.autoTimer);
    cur.ai = new ZRF.ai.Client({ text: zrf.text, includes: cur.rules[ri].includes, file: zrf.path, gameIndex: gi, engine, axiom });
    cur.thinkingFor = null;
    const view = makeView(model, board, image);
    stopReplay();
    Object.assign(cur, { title: g.title, kind: g.kind, parsed, model, board, engine, view, roles: defaultRoles(model), zrfPath: zrf.path, watching: null, preview: null });
    cur.credits = ZRF.credits.find(model, zrf.text);
    // Connection games: to say when a side has joined its edges, for games
    // whose rules do not end there (Twixt)
    try { cur.connection = ZRF.ai.detectConnection(engine); } catch (e) { cur.connection = null; }
    document.querySelectorAll('.gameonly').forEach((e) => { e.hidden = false; });
    $('current').hidden = false;

    buildPanel(parsed, model);
    cur.setupWarnings = model.warnings.concat(boardWarnings);
    cur.report = buildReport(model, resolver);
    cur.baseStatus = cur.file + ' · ' + board.size + ' positions';
    newGame();
    $('editrules').disabled = false;
    if (ED.open && !ED.applying) fillEditorFiles();
  }

  // The Loading report at the top of the Info section: rules files that were
  // skipped, missing includes, missing or unreadable pictures (and which
  // pieces use them), and warnings about the rules. Returns { count, ... }.
  function buildReport(model, resolver) {
    const cur = ZRF.current;
    const sections = [];
    if (cur.skipped && cur.skipped.length) {
      sections.push(['Rules files that could not be read (their games are not in the menu)',
        cur.skipped.map((s) => s.message + (s.code ? '\n' + s.code : ''))]);
    }
    if (cur.includeWarnings && cur.includeWarnings.length) sections.push(['Included files not found', cur.includeWarnings]);
    // Which pieces (or the board) use each missing picture
    const users = new Map();
    const use = (file, who) => { if (!file) return; const k = String(file).toLowerCase().replace(/\\/g, '/'); if (!users.has(k)) users.set(k, new Set()); users.get(k).add(who); };
    if (model.board && model.board.image) [].concat(model.board.image).forEach((f) => use(f, 'the board'));
    for (const p of model.pieces.values()) for (const [owner, files] of Object.entries(p.images)) for (const f of files) use(f, owner + ' ' + p.name);
    const who = (ref) => { const u = users.get(String(ref).toLowerCase().replace(/\\/g, '/')); return u ? ' (' + [...u].slice(0, 4).join(', ') + (u.size > 4 ? '…' : '') + ')' : ''; };
    if (resolver.missing.length) sections.push(['Pictures not in the zip, drawn as stand-ins', resolver.missing.map((r) => r + who(r))]);
    if (resolver.broken.length) sections.push(['Pictures that could not be read', resolver.broken.map((b) => b.ref + who(b.ref) + ': ' + b.error)]);
    if (cur.setupWarnings.length) sections.push(['Warnings about the rules', cur.setupWarnings]);
    const count = sections.reduce((n, s) => n + s[1].length, 0);
    // Axiom games: which ForthScript files ran (shown, but not counted as a problem)
    if (model.axiomFiles && model.axiomFiles.length) sections.push(['Axiom rules, run from these ForthScript files', model.axiomFiles.slice()]);

    const info = $('gameinfo');
    const det = document.createElement('details');
    det.className = 'report';
    det.hidden = true;
    det.innerHTML = '<summary>Loading report</summary>';
    const fill = (extra) => {
      while (det.children.length > 1) det.lastChild.remove();
      const all = extra && extra.length ? sections.concat([['Warnings found while playing', extra]]) : sections;
      for (const [title, items] of all) {
        const h = document.createElement('div'); h.className = 'rtitle'; h.textContent = title + ' (' + items.length + ')';
        const pre = document.createElement('pre'); pre.textContent = items.join('\n');
        det.append(h, pre);
      }
      det.hidden = !all.length;
    };
    fill();
    info.insertBefore(det, info.firstChild);
    return { count, engineList: fill };
  }

  // The board view, plus the result and review notes shown over it.
  function makeView(model, board, image) {
    const container = $('board');
    container.innerHTML = '';
    const view = new ZRF.render.BoardView(container, { model, board, image });
    view.showLabels = $('labels').checked;
    view.showPositions = $('showpos').checked;
    view.zoom = Number($('zoom').value) || 1;
    view.onClick = onBoardClick;
    const result = document.createElement('div');
    result.id = 'result';
    result.hidden = true;
    result.title = 'Click to hide';
    result.onclick = () => { ZRF.current.resultHidden = ZRF.current.state; result.hidden = true; };
    const review = document.createElement('div');
    review.id = 'review';
    review.hidden = true;
    container.append(result, review);
    $('pieceset').hidden = view.pieceSetCount < 2;
    return view;
  }

  // Redraws the current game with the pictures loaded again (e.g. after the
  // "Modern pieces" switch), keeping the position and the move history.
  async function reloadPictures() {
    const cur = ZRF.current;
    if (!cur || !cur.view) return;
    const [ri] = String($('variant').value).split(':').map(Number);
    const resolver = ZRF.zip.createResolver(cur.entries, cur.rules[ri].zrf.path);
    const image = await ZRF.render.loadImages(cur.model, resolver, { modern: $('modern').checked });
    const pieceSet = cur.view.pieceSet;
    cur.view.destroy();
    cur.view = makeView(cur.model, cur.board, image);
    cur.view.pieceSet = pieceSet % cur.view.pieceSetCount;
    buildRules();
    render();
  }

  // Helper players (like Hex's Referee) own no pieces and only ever move
  // other players' pieces. (In Reversed Reversi, Black always places White's
  // discs, but Black has discs of its own: it is a real side.)
  function isHelper(model, name) {
    const p = model.players.find((x) => x.name === name);
    const mine = model.turnOrder.turns.filter((t) => t.player === name);
    return !(p && p.random) && mine.length > 0 && mine.every((t) => t.movesFor !== name) &&
      !model.setup.some((s) => s.player === name);
  }

  // Human for real players, computer for helper players, random for "?" players.
  function defaultRoles(model) {
    const roles = {};
    for (const name of ZRF.model.activePlayers(model)) {
      const p = model.players.find((x) => x.name === name);
      if (p && p.random) roles[name] = 'random';
      else if (isHelper(model, name)) roles[name] = 'medium';
      else roles[name] = 'human';
    }
    return roles;
  }

  let gameCounter = 0;
  // A new game, from the game's own start or from `start`, a position made in
  // the position editor (`setup`: its header lines, for saved games and tests).
  function newGame(start, setup) {
    const cur = ZRF.current;
    clearTimeout(cur.autoTimer);
    stopThinking();
    cur.gameId = ++gameCounter;
    const state = start || ZRF.game.initialState(cur.model, cur.board, cur.engine);
    cur.setup = start && setup ? setup : null;
    cur.startComment = null;
    cur.startRemote = null;
    cur.preview = null;
    cur.setupMode = false;
    $('setuppanel').hidden = true;
    Object.assign(cur, {
      state, start: state, selected: -1, history: [], redo: [], moveLog: [], plies: [], review: null,
      keys: [ZRF.game.positionKey(state)], choices: null, resultFor: null, resultHidden: null, lastThink: null,
      hint: null, analysis: null, flag: null,
    });
    resetClock();
    refresh();
    if (!$('testpanel').hidden) renderTests();
  }

  const isComputer = (role) => role in ZRF.ai.LEVELS;

  function stopThinking() {
    const cur = ZRF.current;
    if (cur.ai) cur.ai.cancel();
    cur.thinkingFor = null;
    cur.analysisFor = null;
    if (cur.hint && cur.hint.waiting) cur.hint = null;
  }

  // The parts of the side column that only change with the game.
  function buildPanel(parsed, model) {
    const cur = ZRF.current;
    $('gametitle').textContent = cur.title;
    const credits = [];
    if (cur.credits.designer) credits.push('Designed by ' + cur.credits.designer);
    if (cur.credits.programmer) credits.push('Programmed by ' + cur.credits.programmer);
    $('credits').textContent = credits.join('\n');
    $('credits').style.whiteSpace = 'pre-line';

    // Players: human or computer, next to "New game"
    const roles = $('roles');
    roles.innerHTML = '';
    for (const name of Object.keys(cur.roles)) {
      const label = document.createElement('label');
      label.style.cssText = 'display:flex;align-items:center;gap:6px';
      const icon = sideIcon(name, ZRF.game.initialState(model, cur.board));
      if (icon) label.appendChild(icon);
      label.appendChild(document.createTextNode(name));
      const sel = document.createElement('select');
      if (cur.roles[name] === 'random') {
        sel.add(new Option('Random (dice)', 'random'));
        sel.disabled = true;
      } else {
        sel.add(new Option('Human', 'human'));
        sel.add(new Option('Computer – easy', 'easy'));
        sel.add(new Option('Computer – medium', 'medium'));
        sel.add(new Option('Computer – hard', 'hard'));
      }
      sel.value = cur.roles[name];
      sel.onchange = () => { cur.roles[name] = sel.value; sel.blur(); stopThinking(); refresh(); };
      const clock = document.createElement('span');
      clock.className = 'clock';
      clock.dataset.player = name;
      roles.append(label, sel, clock);
    }

    // Info: the game's own texts and the technical details
    const info = $('gameinfo');
    info.innerHTML = '';
    buildRules();
    for (const t of [model.history, model.strategy]) {
      if (!t) continue;
      const p = document.createElement('p');
      p.textContent = t.replace(/\\/g, '\n');
      info.appendChild(p);
    }
    const fold = (summary, text) => {
      const det = document.createElement('details');
      det.innerHTML = '<summary></summary><pre></pre>';
      det.firstChild.textContent = summary;
      det.lastChild.textContent = text;
      info.appendChild(det);
      return det;
    };
    cur.modelFold = fold('Game model', '');
    fold('Expanded rules (' + parsed.macros.size + ' macros, ' + parsed.macroCalls + ' calls)', P.toText(parsed.games.find((g) => g.title === cur.title).node));
  }

  // A picture of one of `player`'s pieces: the kind they have most of on the
  // board, else in hand, else any kind with a picture for them.
  function sideIcon(player, state) {
    const cur = ZRF.current;
    if (!cur.view) return null;
    const good = (t) => cur.view.goodIcon(player, t);
    const counts = new Map();
    for (const c of state.cells) if (c && c.owner === player && good(c.type)) counts.set(c.type, (counts.get(c.type) || 0) + 1);
    let type = [...counts.entries()].sort((a, b) => b[1] - a[1]).map((e) => e[0])[0];
    if (!type) type = Object.entries(state.off[player] || {}).filter(([t, n]) => n > 0 && good(t)).map(([t]) => t)[0];
    if (!type) for (const p of cur.model.pieces.values()) if (!p.dummy && good(p.name)) { type = p.name; break; }
    if (!type) for (const p of cur.model.pieces.values()) if (!p.dummy && p.images[player] && p.images[player].length) { type = p.name; break; }
    return type ? cur.view.pieceIcon(player, type, ICON) : null;
  }

  // ---------------------------------------------------------------------------
  // The game loop
  // ---------------------------------------------------------------------------

  // Recomputes legal moves and the result, redraws, and lets the computer move.
  function refresh() {
    const cur = ZRF.current;
    const { engine, state } = cur;
    clearTimeout(cur.autoTimer);
    if (cur.setupMode) {                  // the position editor: nothing is played
      cur.result = null;
      cur.legal = [];
      cur.legalFor = state;
      render();
      return;
    }
    if (cur.model.rulesInEngine) {        // nothing can be played: just show the board
      cur.result = null;
      cur.legal = [];
      render();
      return;
    }
    if (cur.resultFor !== state) {
      const key = cur.keys[cur.keys.length - 1];
      const repeats = state.partial ? 0 : cur.keys.filter((k) => k === key).length;
      cur.result = ZRF.game.result(engine, state, repeats);
      cur.resultFor = state;
    }
    if (cur.flag && !cur.result) {
      // A side's clock ran out
      const others = clockedSides().filter((p) => p !== cur.flag);
      cur.result = { winners: others, losers: [cur.flag], draw: !others.length, reason: cur.flag + ' ran out of time' };
    }
    cur.legal = cur.result ? [] : engine.legalMoves(state);
    cur.legalFor = state;
    if (state.partial) cur.selected = state.partial.pos;
    startClock();
    render();
    if (!cur.result) { scheduleAuto(engine.currentTurn(state)); analyse(); }
  }

  function resultText(r) {
    return r.winners.length ? r.winners.join(' and ') + ' win' + (r.winners.length === 1 ? 's' : '')
      : r.draw ? 'Draw' : r.losers.join(' and ') + ' lose' + (r.losers.length === 1 ? 's' : '');
  }

  // Updates everything on screen from the current game, without moving.
  function render() {
    const cur = ZRF.current;
    const { engine, state, model } = cur;
    const over = !!cur.result;
    const turn = engine.currentTurn(state);
    const role = cur.roles[turn.player];

    // Next to move, with a picture of that side's pieces
    const ti = $('turninfo');
    ti.innerHTML = '';
    ti.className = over ? 'over' : '';
    if (cur.setupMode) {
      ti.className = 'setup';
      ti.textContent = 'Setting up a position – ' + countPieces(state) + ' piece' + (countPieces(state) === 1 ? '' : 's') + ' on the board, ' + turn.player + ' to move';
    } else if (over) {
      ti.textContent = 'Game over: ' + resultText(cur.result);
    } else {
      const icon = sideIcon(turn.movesFor, state);
      if (icon) ti.appendChild(icon);
      const span = document.createElement('span');
      span.textContent = turn.player + (turn.movesFor !== turn.player ? ' (moving ' + turn.movesFor + ')' : '') + ' to move' +
        (cur.watching && cur.watching.paused && role !== 'human' ? ' – paused' : isComputer(role) ? ' – computer thinking…' : role === 'random' ? ' – rolling…' : '') +
        (!cur.legal.length ? ' – no legal moves' : '');
      ti.appendChild(span);
    }
    const plugin = model.rulesInEngine && model.engine.find((x) => x && x.trim());
    if (plugin) {
      ti.textContent = 'This game can’t be played in Z-Player';
      ti.className = '';
    }
    $('partialinfo').textContent = plugin && model.axiomError ? 'Its rules are written for the Axiom plug-in, but they could not be run: ' + model.axiomError
      : plugin ? 'Its rules are in an engine plug-in (' + plugin + ') that only Zillions can run; the game file itself only describes the board and pieces.'
      : over ? '(' + cur.result.reason + ')'
      : (turn.moveType ? 'Move type: ' + turn.moveType : '') +
        (state.partial ? (turn.moveType ? ' · ' : '') + 'continue with ' + cur.board.name(state.partial.pos) : '');

    // A side whose stones join its two edges, when the rules have not ended the game
    if (!over && cur.connection) {
      const joined = [...cur.connection.edges.keys()].filter((s) => cur.connection.connected(state, s));
      if (joined.length) {
        const note = joined.join(' and ') + (joined.length === 1 ? ' has' : ' have') + ' joined its two sides (the rules leave it to the players to stop).';
        $('partialinfo').textContent = ($('partialinfo').textContent ? $('partialinfo').textContent + ' · ' : '') + note;
      }
    }
    renderReserves(state);
    const t = cur.lastThink;
    $('aistats').textContent = !t ? '' : !t.nodes ? 'Computer (' + t.player + '): only one possible move, played at once' : t.method === 'mcts' ?
      'Computer (' + t.player + '): ' + t.playouts.toLocaleString('en') + ' random games' + (t.solverNodes ? ' and ' + t.solverNodes.toLocaleString('en') + ' solver positions' : '') +
      ' in ' + (t.ms / 1000).toFixed(1) + ' s' + (t.workers > 1 ? ' on ' + t.workers + ' cores' : '') +
      (Math.abs(t.score) > 500000 ? (t.score > 0 ? ' – sees a win' : ' – sees a loss') : ', expects to win ' + Math.round(t.rate * 100) + '%') :
      'Computer (' + t.player + '): depth ' + t.depth + ', ' + t.nodes.toLocaleString('en') +
      ' positions in ' + (t.ms / 1000).toFixed(1) + ' s' + (t.workers > 1 ? ' on ' + t.workers + ' cores' : '') +
      (Math.abs(t.score) > 500000 ? (t.score > 0 ? ' – sees a win' : ' – sees a loss') : '');

    $('pass').disabled = !cur.legal.some((m) => m.pass) || role !== 'human';
    $('hint').disabled = over || role !== 'human' || !cur.legal.length || cur.review !== null;
    $("savegame").disabled = (!(cur.plies || []).length && !cur.clock && !cur.setup) || !!cur.setupMode;
    renderClocks();
    renderEval();
    const online = !!(cur.net && cur.net.peer);
    $('undo').disabled = !cur.history.length || online;
    $('redo').disabled = !cur.redo.length || online;
    $('newgame').disabled = online && cur.net.role !== 'host';
    $('loadgame').disabled = online;
    $('editrules').disabled = online;
    $('variant').disabled = online && cur.net.role !== 'host';
    $('clock').disabled = online;
    $('playonline').disabled = online || !!cur.setupMode;
    renderReplay();
    $('setuppos').disabled = online || !setupAllowed();
    $('testadd').disabled = !!cur.setupMode || !!model.rulesInEngine;
    if (cur.setupMode) for (const id of ['undo', 'redo', 'newgame', 'loadgame', 'hint', 'pass']) $(id).disabled = true;

    // Move list; while reviewing, the position shown is marked
    const ml = $('movelist');
    ml.innerHTML = '';
    cur.moveLog.forEach((e, i) => {
      const li = document.createElement('li');
      li.textContent = e.text;
      lineComments(li, e);
      if (cur.review === i) li.className = 'current';
      li.onclick = () => reviewAt(i);
      ml.appendChild(li);
    });
    const marked = ml.querySelector('.current');
    if (marked) marked.scrollIntoView({ block: 'nearest' });
    else ml.scrollTop = ml.scrollHeight;

    // Result over the board, until clicked away
    const res = $('result');
    if (res) {
      res.hidden = !(over || plugin) || cur.resultHidden === state || cur.review !== null;
      if (plugin) {
        res.innerHTML = '<b>Rules not available</b><span></span>';
        res.lastChild.textContent = 'This game needs the ' + plugin + ' engine plug-in';
      } else if (over) {
        res.innerHTML = '<b></b><span></span>';
        res.firstChild.textContent = resultText(cur.result);
        res.lastChild.textContent = cur.result.reason;
      }
    }
    const rv = $('review');
    if (rv) {
      rv.hidden = cur.review === null;
      if (cur.review !== null) rv.textContent = (cur.review < 0 ? 'Start position' : 'After move ' + (cur.review + 1) + ' of ' + cur.moveLog.length) + ' · → or End to return';
    }

    const warnings = cur.setupWarnings.concat(engine.warnings);
    cur.modelFold.lastChild.textContent = summarize(model, cur.board, warnings);
    const notes = cur.report.count + engine.warnings.length;
    status(cur.baseStatus + (notes ? ' · ' + notes + ' loading note' + (notes === 1 ? '' : 's') + ', see Info › Loading report' : ''), notes > 0);
    if (cur.report.engineList) cur.report.engineList(engine.warnings);
    showChoices(cur.choices);
    redraw();
  }

  // Pieces off the board (in hand, in reserve), as pictures with counts.
  // Left out: random players' stores (dice), pieces without a picture, and
  // huge supplies that only mean "unlimited" (Ludo's 10000).
  const UNLIMITED = 500;
  function renderReserves(state) {
    const box = $('reserves');
    box.innerHTML = '';
    const cur = ZRF.current;
    for (const [player, pieces] of Object.entries(state.off)) {
      const p = cur.model.players.find((x) => x.name === player);
      if (p && p.random) continue;
      const items = Object.entries(pieces).filter(([type, n]) => n > 0 && n < UNLIMITED && cur.view.hasPicture(player, type));
      if (!items.length) continue;
      const row = document.createElement('div');
      row.className = 'row';
      const who = document.createElement('span');
      who.className = 'who';
      who.textContent = player + ' in hand:';
      row.appendChild(who);
      for (const [type, n] of items) {
        const item = document.createElement('span');
        item.className = 'item';
        item.title = n + ' × ' + type;
        const icon = ZRF.current.view.pieceIcon(player, type, ICON);
        item.append(icon, document.createTextNode('×' + n));
        row.appendChild(item);
      }
      box.appendChild(row);
    }
  }

  // Moves nobody needs to click: forced passes, random players, and the
  // computer (which thinks in a Web Worker so the page stays responsive).
  function scheduleAuto(turn) {
    const cur = ZRF.current;
    const role = cur.roles[turn.player];
    if (!cur.legal.length || role === 'remote') return;     // the other page plays it
    if (cur.watching && cur.watching.paused) return;        // watching the computers, paused
    if (cur.net && cur.net.peer && !cur.net.ready) return;   // online, until both pages are set
    // An automatic move is only played if the game and position are still the
    // ones it was chosen for (a new game or zip may have been opened meanwhile).
    const state = cur.state, game = cur.gameId;
    // Opening another zip replaces ZRF.current, so that is checked too.
    const stale = () => ZRF.current !== cur || cur.gameId !== game;
    const later = (fn, wait) => {
      cur.autoTimer = setTimeout(() => {
        if (stale() || cur.state !== state) return;
        const m = fn();
        if (m) playMove(m, true);
      }, wait);
    };
    if (cur.legal.length === 1 && cur.legal[0].pass) {
      const pass = cur.legal[0];
      later(() => pass, autoDelay());
    } else if (role === 'random') {
      later(() => ZRF.ai.randomMove(cur.engine, cur.state), autoDelay());
    } else if (isComputer(role) && cur.thinkingFor !== state) {
      cur.thinkingFor = state;
      const started = Date.now();
      // Recent positions, so the computer knows which moves would repeat one
      const history = cur.history.slice(-60).map((h) => h.state);
      const timeMs = thinkTime(role, turn.player);
      cur.ai.think(state, Object.assign({ level: role, history }, timeMs ? { timeMs } : {})).then((r) => {
        if (stale() || cur.thinkingFor !== state || cur.state !== state || !r) return;
        cur.thinkingFor = null;
        if (!isHelper(cur.model, turn.player)) {
          cur.lastThink = Object.assign({ player: turn.player }, r);
          cur.analysis = { state, player: turn.player, score: r.score, rate: r.method === 'mcts' ? r.rate : null, move: r.move };
        }
        // Keep a short pause so people can follow fast replies.
        later(() => r.move, Math.max(0, autoDelay() - (Date.now() - started)));
      }).catch((err) => {
        if (stale()) return;
        console.error(err);
        cur.thinkingFor = null;
        status('The computer player failed: ' + err.message, true);
      });
    }
  }

  const keyOf = (m) => ZRF.moves.keyMovement(m);
  // While watching the computers, the chosen speed sets the pace
  const autoDelay = () => (ZRF.current.watching ? Math.max(AUTO_DELAY, Number($('rpspeed').value) || 1000) : AUTO_DELAY);

  function onBoardClick(pos) {
    const cur = ZRF.current;
    if (cur.setupMode) { setupClick(pos); return; }
    // While looking at an earlier position, a click comes back to the game.
    if (cur.review !== null) { cur.review = null; render(); return; }
    const turn = cur.engine.currentTurn(cur.state);
    if (cur.result || cur.roles[turn.player] !== 'human') return;
    if (cur.net && cur.net.peer && !cur.net.ready) return;
    if (pos < 0) { cancelSelection(); return; }
    const real = cur.legal.filter((m) => !m.pass);
    // 1. A target of the selected piece
    if (cur.selected >= 0) {
      const options = real.filter((m) => keyOf(m).from === cur.selected && keyOf(m).to === pos);
      if (options.length) { choose(options); return; }
    }
    // 2. A piece that can move
    if (real.some((m) => keyOf(m).from === pos) && pos !== cur.selected) {
      // Moves whose targets cannot be clicked (Twixt removes a link to an
      // "off-board" spot outside the picture) are played on the click itself,
      // as are single moves when the game asks for "smart moves".
      const mine = real.filter((m) => keyOf(m).from === pos);
      const unreachable = mine.every((m) => !clickable(keyOf(m).to));
      const smart = cur.model.options['smart moves'] === true && mine.length === 1;
      if (unreachable || smart) { cur.selected = pos; choose(mine); return; }
      cur.selected = pos; cur.choices = null; render(); return;
    }
    // 3. A drop onto this position
    const drops = real.filter((m) => keyOf(m).from < 0 && keyOf(m).to === pos);
    if (drops.length) { choose(drops); return; }
    cur.selected = cur.state.partial ? cur.state.partial.pos : (pos === cur.selected ? -1 : pos);
    cur.choices = null;
    render();
  }

  // Can a position be clicked on the board picture?
  function clickable(pos) {
    const cur = ZRF.current;
    const r = cur.view.rect(pos);
    if (!r) return false;
    const [w, h] = cur.view.worldSize();
    return r[2] > 0 && r[3] > 0 && r[0] < w && r[1] < h;
  }

  function cancelSelection() {
    const cur = ZRF.current;
    cur.selected = cur.state.partial ? cur.state.partial.pos : -1;
    cur.choices = null;
    render();
  }

  // One move: play it. Several (promotions, different drops): ask.
  function choose(options) {
    if (options.length === 1) { playMove(options[0]); return; }
    ZRF.current.choices = options;
    render();
  }

  // A promotion: every option moves the same piece between the same squares
  // and only what it becomes differs (chess: Queen, Rook, Bishop, Knight;
  // Shogi: promote or not).
  // What a move leaves on its target square (a promotion may be written as
  // (add Queen) or as a change-type effect, as in Shogi captures).
  const resultCache = new WeakMap();
  function resultType(m) {
    if (resultCache.has(m)) return resultCache.get(m);
    const cur = ZRF.current;
    const k = ZRF.moves.keyMovement(m);
    let type = null;
    try { const c = ZRF.game.play(cur.engine, cur.state, m).cells[k.to]; type = c ? c.type : null; } catch (e) { /* ignore */ }
    resultCache.set(m, type);
    return type;
  }
  function isPromotion(options) {
    if (options.length < 2 || options.some((m) => m.pass)) return false;
    const keys = options.map((m) => ZRF.moves.keyMovement(m));
    if (keys.some((k) => k.from !== keys[0].from || k.to !== keys[0].to)) return false;
    const types = options.map(resultType);
    return !types.includes(null) && new Set(types).size === options.length;
  }

  // The promotion panel: a picture of each choice, over the target square.
  function showPromotion(options) {
    const old = document.getElementById('promo');
    if (old) old.remove();
    const cur = ZRF.current;
    if (!options || !isPromotion(options) || cur.review !== null) return false;
    const key = ZRF.moves.keyMovement(options[0]);
    const view = cur.view;
    const owner = options[0].player;
    const panel = document.createElement('div');
    panel.id = 'promo';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = 'Promote to';
    panel.appendChild(title);
    const row = document.createElement('div');
    row.className = 'row';
    options.forEach((m, i) => {
      const type = resultType(m);
      const piece = cur.model.pieces.get(type);
      const label = piece ? piece.name.replace(/-/g, ' ') : type;
      const b = document.createElement('button');
      b.title = label + ' (' + (i + 1) + ')';
      b.appendChild(view.pieceIcon(owner, type, 44));
      const name = document.createElement('span');
      name.textContent = type === m.pieceType ? 'Keep ' + label : label;
      b.appendChild(name);
      b.onclick = (e) => { e.stopPropagation(); playMove(m); };
      row.appendChild(b);
    });
    panel.appendChild(row);
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = 'Keys 1–' + options.length + ' · Esc cancels';
    panel.appendChild(hint);
    panel.onclick = (e) => e.stopPropagation();
    const container = $('board');
    container.appendChild(panel);
    // Over the target square, kept inside the board area
    const c = view.centre(key.to);
    const rect = view.canvas.getBoundingClientRect(), box = container.getBoundingClientRect();
    const [w, h] = view.worldSize();
    const x = rect.left - box.left + (c ? c[0] / w * rect.width : rect.width / 2);
    const y = rect.top - box.top + (c ? c[1] / h * rect.height : rect.height / 2);
    const pw = panel.offsetWidth, ph = panel.offsetHeight;
    panel.style.left = Math.max(6, Math.min(box.width - pw - 6, x - pw / 2)) + 'px';
    panel.style.top = Math.max(6, Math.min(box.height - ph - 6, y - ph / 2)) + 'px';
    return true;
  }

  function showChoices(options) {
    const box = $('choices');
    box.innerHTML = '';
    if (showPromotion(options)) {
      box.textContent = 'Choose the new piece on the board.';
      box.style.fontSize = '13px';
      return;
    }
    if (!options) return;
    const cur = ZRF.current;
    const label = document.createElement('div');
    label.textContent = 'Choose:';
    label.style.fontSize = '13px';
    box.appendChild(label);
    // Short labels, or the detailed ones when two options would look the same
    // (a swap and a push in Pompeii); options that still look the same are numbered.
    let labels = options.map((m) => cur.engine.describe(m, cur.state));
    const dup = (list) => list.some((l, i) => list.indexOf(l) !== i);
    if (dup(labels)) labels = options.map((m, i) => (labels.filter((l) => l === labels[i]).length > 1 ? cur.engine.describeFull(m, cur.state) : labels[i]));
    if (dup(labels)) {
      const seen = {};
      labels = labels.map((l) => (labels.filter((x) => x === l).length > 1 ? l + ' (option ' + (seen[l] = (seen[l] || 0) + 1) + ')' : l));
    }
    options.forEach((m, i) => {
      const b = document.createElement('button');
      b.textContent = labels[i];
      b.onclick = () => playMove(m);
      box.appendChild(b);
    });
  }

  function snapshot() {
    const cur = ZRF.current;
    chargeClock();
    return { state: cur.state, log: cur.moveLog.slice(), keys: cur.keys.slice(), start: cur.start, plies: cur.plies.slice(),
      left: cur.clock ? Object.assign({}, cur.clock.left) : null };
  }

  function restore(snap) {
    const cur = ZRF.current;
    cur.state = snap.state;
    cur.moveLog = snap.log;
    if (cur.clock) cur.clock.since = Date.now();
    cur.keys = snap.keys;
    cur.start = snap.start;
    cur.plies = snap.plies;
    if (cur.clock && snap.left) cur.clock.left = Object.assign({}, snap.left);
    cur.flag = null;
    cur.hint = null;
    cur.selected = cur.state.partial ? cur.state.partial.pos : -1;
    cur.choices = null;
  }

  // Each line of the move list keeps the position after it, for reviewing.
  function playMove(move, byComputer, quiet) {
    const cur = ZRF.current;
    if (!byComputer && !quiet) { stopThinking(); cur.review = null; }
    const desc = cur.engine.describe(move, cur.state);
    const who = cur.engine.currentTurn(cur.state).player;
    const plyText = ZRF.record.moveText(cur.engine, cur.state, move, cur.legal && cur.legalFor === cur.state ? cur.legal : null);
    cur.history.push(snapshot());
    cur.redo = [];
    cur.plies.push({ player: who, text: plyText });
    cur.hint = null;
    const continuing = cur.state.partial && cur.moveLog.length;
    const after = ZRF.game.play(cur.engine, cur.state, move);
    const log = cur.moveLog;
    const last = log.length - 1;
    // Helper players' moves are bookkeeping, so they are left out of the list.
    // Each line keeps the index of its last ply, where its comment is saved.
    const ply = cur.plies.length - 1;
    if (isHelper(cur.model, who)) {
      if (log.length) log[last] = { text: log[last].text, after, ply, comment: log[last].comment, remote: log[last].remote };
      else cur.start = after;
    } else if (continuing) {
      // A chain of partial moves (e.g. a multiple jump) is one line in the move list.
      log[last] = { text: log[last].text + ', ' + desc.replace(/^\S+ /, ''), after, ply, comment: log[last].comment, remote: log[last].remote };
    } else {
      log.push({ text: who + ': ' + desc, after, ply });
    }
    cur.state = after;
    if (!cur.state.partial) cur.keys.push(ZRF.game.positionKey(cur.state));
    // The clock's increment, once the side's turn is over
    if (cur.clock && cur.clock.inc && !after.partial && cur.clock.left[who] !== undefined && !quiet) cur.clock.left[who] += cur.clock.inc;
    // Online: a move made here goes to the other page
    if (cur.net && cur.net.ready && !quiet && !cur.net.applying && cur.roles[who] !== 'remote') {
      cur.net.peer.send({ type: 'move', ply: cur.plies.length - 1, player: who, text: plyText, key: netKey(after),
        left: cur.clock && cur.clock.left[who] !== undefined ? Math.round(cur.clock.left[who]) : null });
    }
    cur.selected = cur.state.partial ? cur.state.partial.pos : -1;
    cur.choices = null;
    if (!quiet) refresh();
  }

  // Undo goes back to the last position where a human was to move, so the
  // computer does not immediately replay what was just taken back.
  function undo() {
    const cur = ZRF.current;
    clearTimeout(cur.autoTimer);
    stopThinking();
    cur.review = null;
    if (!cur.history.length) return;
    do {
      cur.redo.push(snapshot());
      restore(cur.history.pop());
    } while (cur.history.length && !humanToMove());
    refresh();
  }

  function redo() {
    const cur = ZRF.current;
    clearTimeout(cur.autoTimer);
    stopThinking();
    cur.review = null;
    if (!cur.redo.length) return;
    do {
      cur.history.push(snapshot());
      restore(cur.redo.pop());
    } while (cur.redo.length && !humanToMove());
    refresh();
  }

  function humanToMove() {
    const cur = ZRF.current;
    return cur.roles[cur.engine.currentTurn(cur.state).player] === 'human' && !cur.state.partial;
  }

  // ---------------------------------------------------------------------------
  // Reviewing earlier positions (← → Home End, or a click in the move list).
  // The game itself goes on underneath: the computer still moves.
  // ---------------------------------------------------------------------------

  function reviewAt(i) {
    const cur = ZRF.current;
    const n = cur.moveLog.length;
    i = Math.max(-1, Math.min(n - 1, i));
    cur.review = i === n - 1 ? null : i;
    render();
  }

  function reviewStep(d) {
    const cur = ZRF.current;
    const now = cur.review === null ? cur.moveLog.length - 1 : cur.review;
    reviewAt(now + d);
  }

  function shownState() {
    const cur = ZRF.current;
    if (cur.review === null) return cur.state;
    return cur.review < 0 ? cur.start : cur.moveLog[cur.review].after;
  }

  function redraw() {
    const cur = ZRF.current;
    const { view, board, selected } = cur;
    if (!view) return;
    if (cur.preview) { view.draw(cur.preview.state, cur.preview.marks); return; }
    const state = shownState();
    const info = $('posinfo');
    if (cur.review !== null) {
      info.textContent = '';
      view.draw(state, lastMoveMarks(state));
      return;
    }
    const real = (cur.legal || []).filter((m) => !m.pass);
    const marks = { selected };
    const turn = cur.engine.currentTurn(state);
    const human = cur.roles[turn.player] === 'human';
    if (selected >= 0) {
      const mine = real.filter((m) => keyOf(m).from === selected);
      if (human) marks.highlights = [...new Set(mine.map((m) => keyOf(m).to))];
      const cell = state.cells[selected];
      info.textContent = board.name(selected) + ': ' + (cell ? cell.owner + ' ' + cell.type : 'empty') + (mine.length ? ' – ' + mine.length + ' move(s)' : '');
    } else {
      if (human) marks.highlights = [...new Set(real.filter((m) => keyOf(m).from < 0).map((m) => keyOf(m).to))];
      info.textContent = human && real.length ? 'Click a piece' + (marks.highlights.length ? ' or a marked position' : '') + ' to move.' : '';
    }
    if (!$('highlights').checked) marks.highlights = [];
    // A suggested move
    if (cur.hint && cur.hint.state === state) {
      if (cur.hint.waiting) info.textContent = 'Thinking of a hint…';
      else if (cur.hint.move.pass) info.textContent = 'Hint: pass';
      else {
        const k = keyOf(cur.hint.move);
        if (k.from >= 0 && k.from !== k.to) marks.arrows = [{ from: k.from, to: k.to }];
        else marks.highlights = (marks.highlights || []).concat([k.to]);
        info.textContent = 'Hint: ' + cur.engine.describe(cur.hint.move, state);
      }
    }
    // The last move, while Highlights is on
    if (selected < 0) Object.assign(marks, lastMoveMarks(state));
    view.draw(state, marks);
  }

  // Plain-text summary of a model, for the "Game model" panel.
  function summarize(m, board, warnings) {
    const T = P.toText;
    const lines = [];
    const turns = m.turnOrder.turns.map((t, i) => (i === m.turnOrder.repeatFrom && i > 0 ? '| ' : '') +
      t.player + (t.movesFor !== t.player ? ' (moves ' + t.movesFor + ')' : '') + (t.moveType ? ' [' + t.moveType + ']' : ''));
    lines.push('Players: ' + m.players.map((p) => p.name).join(', '));
    lines.push('Turns: ' + turns.join(' → ') + (m.turnOrder.repeatFrom > 0 ? '  (repeats from |)' : ''));
    if (m.board) {
      const b = m.board;
      lines.push('Board: ' + b.grids.map((gr) => gr.dimensions.map((d) => d.names.length).join('×') + ' grid').join('; ') +
        (b.positions.length ? '; ' + b.positions.length + ' extra positions' : '') +
        (b.killPositions.length ? '; ' + b.killPositions.length + ' removed' : ''));
      if (b.zones.length) lines.push('Zones: ' + [...new Set(b.zones.map((z) => z.name))].join(', '));
    }
    if (board) lines.push('Positions: ' + board.size + ', directions: ' + board.directions.join(' '));
    lines.push('Pieces:');
    for (const p of m.pieces.values()) {
      const types = [...new Set(p.moves.concat(p.drops).map((x) => x.moveType).filter(Boolean))];
      lines.push('  ' + p.name + (p.notation !== p.name ? ' (' + p.notation + ')' : '') + ': ' +
        (p.moves.length ? p.moves.length + ' move rule(s)' : '') + (p.moves.length && p.drops.length ? ', ' : '') +
        (p.drops.length ? p.drops.length + ' drop rule(s)' : '') + (types.length ? ' [' + types.join(', ') + ']' : '') +
        (p.dummy ? ' dummy' : '') + (p.attributes.length ? ' attrs ' + p.attributes.map((a) => a.name).join(' ') : ''));
    }
    for (const [kind, list] of Object.entries(m.conditions)) {
      for (const c of list) lines.push(kind[0].toUpperCase() + kind.slice(1) + ' (' + (c.implicit ? 'side that moved' : c.players.join(', ')) + '): ' + T(c.goal).replace(/\s+/g, ' '));
    }
    if (m.noEndCondition) lines.push('End: no condition in the file; the game ends when nobody can move or everyone passes in a row');
    if (m.movePriorities.length) lines.push('Move priorities: ' + m.movePriorities.join(' > '));
    const changed = Object.entries(m.options).filter(([k, v]) => ZRF.model.OPTION_DEFAULTS[k] !== v);
    if (changed.length) lines.push('Options: ' + changed.map(([k, v]) => k + ' = ' + v).join('; '));
    if (warnings && warnings.length) lines.push('Warnings:\n  ' + warnings.join('\n  '));
    return lines.join('\n');
  }


  // ---------------------------------------------------------------------------
  // Clocks: the same time for each side, plus an increment after each move.
  // Random players and helpers have no clock. A side whose time runs out loses.
  // ---------------------------------------------------------------------------

  function clockedSides() {
    const cur = ZRF.current;
    return Object.keys(cur.roles).filter((p) => cur.roles[p] !== 'random' && !isHelper(cur.model, p));
  }

  function resetClock() {
    const cur = ZRF.current;
    const c = ZRF.record.parseClock($('clock').value);
    cur.flag = null;
    cur.clock = c ? { base: c.base, inc: c.inc, left: {}, running: null, since: Date.now() } : null;
    if (cur.clock) for (const p of clockedSides()) cur.clock.left[p] = c.base;
  }

  // Takes the time used so far off the side whose clock is running
  function chargeClock() {
    const c = ZRF.current && ZRF.current.clock;
    if (!c) return;
    const now = Date.now();
    if (c.running && c.left[c.running] !== undefined) c.left[c.running] -= now - c.since;
    c.since = now;
  }

  function startClock() {
    const cur = ZRF.current;
    const c = cur.clock;
    if (!c) return;
    chargeClock();
    const p = cur.engine.currentTurn(cur.state).player;
    c.running = !cur.result && c.left[p] !== undefined ? p : null;
  }

  function timeLeft(p) {
    const c = ZRF.current.clock;
    if (!c || c.left[p] === undefined) return null;
    return c.left[p] - (c.running === p ? Date.now() - c.since : 0);
  }

  function renderClocks() {
    const cur = ZRF.current;
    if (!cur || !cur.clock && !document.querySelector('#roles .clock:not(:empty)')) return;
    for (const el of document.querySelectorAll('#roles .clock')) {
      const p = el.dataset.player, left = cur.clock ? timeLeft(p) : null;
      el.textContent = left === null ? '' : ZRF.record.timeText(left);
      el.classList.toggle('running', !!cur.clock && cur.clock.running === p);
      el.classList.toggle('low', left !== null && left < Math.min(20000, cur.clock.base / 10));
    }
  }

  setInterval(() => {
    const cur = ZRF.current;
    if (!cur || !cur.clock || !cur.clock.running || !cur.engine) return;
    const p = cur.clock.running;
    if (timeLeft(p) <= 0) {
      chargeClock();
      cur.clock.left[p] = 0;
      cur.clock.running = null;
      cur.flag = p;
      clearTimeout(cur.autoTimer);
      stopThinking();
      cur.resultFor = null;
      refresh();
    }
    renderClocks();
  }, 200);

  // How long the computer thinks: its level's time, or the time chosen under
  // "Computer time", and less when its clock runs low
  function thinkTime(role, player) {
    const cur = ZRF.current;
    const chosen = Number($('cputime').value) || 0;
    let ms = chosen || (ZRF.ai.LEVELS[role] || {}).timeMs || 0;
    const left = cur.clock ? timeLeft(player) : null;
    if (left !== null) ms = Math.min(ms, Math.max(120, left / 25 + cur.clock.inc * 0.8));
    return chosen || left !== null ? Math.round(ms) : 0;
  }

  // ---------------------------------------------------------------------------
  // Hints and who is ahead
  // ---------------------------------------------------------------------------

  // While a person is to move, and "Who is ahead" is on, the computer looks at
  // the position for a second; its best move is then also the hint.
  function analyse() {
    const cur = ZRF.current;
    if (!$('showeval').checked || cur.result || !cur.legal.length) return;
    const state = cur.state;
    const turn = cur.engine.currentTurn(state);
    if (cur.roles[turn.player] !== 'human' || cur.thinkingFor || cur.analysisFor === state) return;
    if (cur.analysis && cur.analysis.state === state) return;
    lookAt(state, { level: 'medium', timeMs: 1000 });
  }

  function lookAt(state, options) {
    const cur = ZRF.current, game = cur.gameId;
    const turn = cur.engine.currentTurn(state);
    cur.analysisFor = state;
    return cur.ai.think(state, options).then((r) => {
      if (ZRF.current !== cur || cur.gameId !== game || cur.state !== state || !r) return;
      cur.analysisFor = null;
      cur.analysis = { state, player: turn.player, score: r.score, rate: r.method === 'mcts' ? r.rate : null, move: r.move };
      if (cur.hint && cur.hint.waiting && cur.hint.state === state) cur.hint = { state, move: r.move };
      render();
    }).catch((err) => { console.error(err); cur.analysisFor = null; });
  }

  function hint() {
    const cur = ZRF.current;
    if ($('hint').disabled) return;
    const state = cur.state;
    if (cur.analysis && cur.analysis.state === state && cur.analysis.move) cur.hint = { state, move: cur.analysis.move };
    else {
      cur.hint = { state, waiting: true };
      lookAt(state, { level: 'hard', timeMs: Number($('cputime').value) || 2000 });
    }
    render();
  }

  function renderEval() {
    const cur = ZRF.current;
    const box = $('evalbox');
    box.hidden = !$('showeval').checked;
    if (box.hidden) return;
    const a = cur.analysis;
    const sides = clockedSides();
    if (cur.result) { $('evaltext').textContent = 'Game over'; return; }
    if (!a) { $('evaltext').textContent = cur.roles[cur.engine.currentTurn(cur.state).player] === 'human' ? 'Looking at the position…' : ''; $('evalfill').style.width = '50%'; return; }
    const first = sides[0], second = sides[1];
    const mine = (v) => (a.player === first ? v : -v);
    let share, text;
    if (Math.abs(a.score) > 500000) {
      const winner = mine(a.score) > 0 ? first : second;
      share = mine(a.score) > 0 ? 1 : 0;
      text = (winner || a.player) + ' can force a win';
    } else if (a.rate !== null && a.rate !== undefined) {
      share = a.player === first ? a.rate : 1 - a.rate;
      text = (share >= 0.5 ? first : second) + ' ahead: wins ' + Math.round(Math.max(share, 1 - share) * 100) + '% of the computer’s trial games';
    } else {
      const v = mine(a.score);
      share = 1 / (1 + Math.exp(-v / 300));
      text = Math.abs(v) < 20 ? 'About even' : (v > 0 ? first : second) + ' ahead (' + (Math.abs(v) / 100).toFixed(1) + ')';
    }
    if (sides.length !== 2) text = a.player + ': ' + (a.score > 0 ? '+' : '') + (a.score / 100).toFixed(1);
    $('evalfill').style.width = (sides.length === 2 ? share * 100 : 50) + '%';
    $('evalbar').title = sides.length === 2 ? first + ' (light part) against ' + second : '';
    $('evaltext').textContent = text + (a.state !== cur.state ? ' · as of the last look' : '');
  }

  // ---------------------------------------------------------------------------
  // Game records: save, load, paste (src/record.js)
  // ---------------------------------------------------------------------------

  const roleText = (r) => (r in ZRF.ai.LEVELS ? 'computer (' + r + ')' : r);
  const roleOf = (s) => { const m = /^computer \((\w+)\)$/.exec(s || ''); return m && m[1] in ZRF.ai.LEVELS ? m[1] : s === 'human' ? 'human' : null; };

  function recordText() {
    const cur = ZRF.current;
    chargeClock();
    const roles = {};
    for (const p of Object.keys(cur.roles)) if (cur.roles[p] !== 'random' && !isHelper(cur.model, p)) roles[p] = roleText(cur.roles[p]);
    const d = new Date(), pad = (x) => String(x).padStart(2, '0');
    return ZRF.record.write({
      game: cur.title, file: cur.zrfPath, zip: cur.file,
      saved: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()),
      roles,
      clock: cur.clock ? ZRF.record.clockText(cur.clock) : '',
      timeLeft: cur.clock ? Object.keys(cur.clock.left).map((p) => p + ' ' + ZRF.record.timeText(timeLeft(p))).join(', ') : '',
      result: cur.result ? resultText(cur.result) + ' (' + cur.result.reason + ')' : '',
      setup: cur.setup || null,
      comment: [cur.startComment && cur.startRemote && cur.startRemote.text ? youLabel().replace(/^You \((.*)\)$/, '$1') + ': ' + cur.startComment : cur.startComment, cur.startRemote && cur.startRemote.text ? cur.startRemote.who + ': ' + cur.startRemote.text : ''].filter(Boolean).join('\n'),
      moves: pliesWithComments(),
    });
  }

  function pliesWithComments() {
    const cur = ZRF.current;
    const at = new Map();
    const both = (own, remote) => [own && remote ? youLabel().replace(/^You \((.*)\)$/, '$1') + ': ' + own : own, remote && remote.text ? remote.who + ': ' + remote.text : ''].filter(Boolean).join('\n');
    for (const e of cur.moveLog) { const c = both(e.comment, e.remote); if (c) at.set(e.ply, c); }
    return cur.plies.map((p, i) => (at.has(i) ? Object.assign({}, p, { comment: at.get(i) }) : p));
  }

  function saveGame() {
    const cur = ZRF.current;
    const blob = new Blob([recordText()], { type: 'text/plain' });
    const a = document.createElement('a');
    const d = new Date(), pad = (x) => String(x).padStart(2, '0');
    a.download = (cur.title.replace(/[^\w\- ]+/g, '').trim() || 'game') + ' ' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + pad(d.getMinutes()) + '.txt';
    a.href = URL.createObjectURL(blob);
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    status('Saved the game (' + cur.plies.length + ' moves) as ' + a.download);
  }

  function recordMessage(text, bad) {
    $('recordmsg').textContent = text;
    $('recordmsg').className = bad ? 'bad' : '';
  }

  // Plays a record's moves into the current game, without the computer
  // joining in. Returns null, or where and why a move did not fit.
  function replayMoves(moves) {
    const cur = ZRF.current;
    clearTimeout(cur.autoTimer);
    stopThinking();
    for (let i = 0; i < moves.length; i++) {
      const e = moves[i];
      const state = cur.state;
      const key = cur.keys[cur.keys.length - 1];
      const r = ZRF.game.result(cur.engine, state, state.partial ? 0 : cur.keys.filter((k) => k === key).length);
      const turn = cur.engine.currentTurn(state);
      const fail = (why) => ({ index: i, entry: e, message: why });
      if (r) return fail('the game was already over');
      if (turn.player !== e.player) return fail(turn.player + ' is to move, not ' + e.player);
      cur.legal = cur.engine.legalMoves(state);
      cur.legalFor = state;
      const m = ZRF.record.findMove(cur.engine, state, e, cur.legal);
      if (!m) return fail('no legal move reads “' + e.text + '”');
      playMove(m, true, true);
      if (e.comment) { if (cur.moveLog.length) cur.moveLog[cur.moveLog.length - 1].comment = e.comment; else cur.startComment = e.comment; }
    }
    return null;
  }

  // Loads a record: switches to its variant if needed, sets the players and
  // the clock, and replays the moves. Stops at the first move that does not
  // fit, keeping the game up to there.
  async function loadRecord(text) {
    let cur = ZRF.current;
    const { headers, moves } = ZRF.record.parse(text);
    const game = headers.Game;
    if (game && game !== cur.title) {
      const opt = [...$('variant').options].find((o) => o.text === game && !o.disabled);
      if (!opt) { recordMessage('This record is for “' + game + '”' + (headers.Zip ? ' (' + headers.Zip + ')' : '') + ', which is not in the open zip. Open its zip first.', true); return false; }
      $('variant').value = opt.value;
      clearProblem();
      await showGame(opt.value);
      cur = ZRF.current;
    }
    for (const p of Object.keys(cur.roles)) {
      const r = roleOf(headers[p]);
      if (r && cur.roles[p] !== 'random') cur.roles[p] = r;
    }
    for (const sel of document.querySelectorAll('#roles select')) {
      const p = sel.previousSibling && sel.previousSibling.textContent;
      if (p in cur.roles && !sel.disabled) sel.value = cur.roles[p];
    }
    const clock = ZRF.record.parseClock(headers.Clock);
    const ct = clock ? ZRF.record.clockText(clock) : '';
    if (ct && ![...$('clock').options].some((o) => o.value === ct)) $('clock').add(new Option(ct, ct));
    $('clock').value = ct;
    const set = setupFromHeaders(headers);
    if (set.error) { recordMessage(set.error, true); return false; }
    newGame(set.state, set.setup);
    cur.startComment = headers.Comment || null;
    clearTimeout(cur.autoTimer);
    stopThinking();
    const error = replayMoves(moves);
    // Clocks as they were
    if (cur.clock && headers['Time left']) {
      for (const part of headers['Time left'].split(',')) {
        const m = /^\s*(.+?)\s+([\d:.]+)\s*$/.exec(part);
        if (m && cur.clock.left[m[1]] !== undefined) { const ms = ZRF.record.parseTime(m[2]); if (ms !== null) cur.clock.left[m[1]] = ms; }
      }
      cur.clock.since = Date.now();
    }
    cur.resultFor = null;
    refresh();
    if (error) {
      recordMessage('Stopped at move ' + (error.index + 1) + ' (' + error.entry.player + ': ' + error.entry.text + '): ' + error.message +
        '. The game is shown up to there, ' + error.index + ' of ' + moves.length + ' moves.', true);
      return false;
    }
    recordMessage('Loaded ' + moves.length + ' move' + (moves.length === 1 ? '' : 's') + '.', false);
    return true;
  }


  // ---------------------------------------------------------------------------
  // The Rules section: the game's help and description, and its pieces. Pointing
  // at a piece shows how it moves: its moves in the game when the side to move
  // has some, otherwise on an empty board.
  // ---------------------------------------------------------------------------

  function buildRules() {
    const cur = ZRF.current;
    const { model } = cur;
    const box = $('rulestext');
    box.innerHTML = '';
    const para = (text, cls) => { if (!text) return; const p = document.createElement('p'); p.textContent = text.replace(/\\/g, '\n'); if (cls) p.className = cls; box.appendChild(p); };
    para(model.help, 'help');
    para(model.description);
    if (!model.help && !model.description) para('The game file has no description.');
    const list = $('piecelist');
    list.innerHTML = '';
    $('piecehelp').textContent = '';
    const pieces = [...model.pieces.values()].filter((p) => !p.dummy && Object.values(p.images).some((x) => x && x.length));
    $('piecelisthead').hidden = !pieces.length;
    for (const p of pieces) {
      const li = document.createElement('li');
      const owner = pieceOwner(p.name);
      if (owner && cur.view) li.appendChild(cur.view.pieceIcon(owner, p.name, 28));
      const text = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'pname';
      name.textContent = p.name;
      text.appendChild(name);
      if (p.help) { const h = document.createElement('div'); h.className = 'phelp'; h.textContent = p.help; text.appendChild(h); }
      li.appendChild(text);
      li.onmouseenter = () => showPieceMoves(p.name, li);
      li.onmouseleave = () => hidePieceMoves(li);
      li.onclick = () => (li.classList.contains('on') ? hidePieceMoves(li) : showPieceMoves(p.name, li));   // for touch screens
      list.appendChild(li);
    }
  }

  // The side whose picture stands for a piece type: the side to move, if it
  // has one, else the first side that does.
  function pieceOwner(type) {
    const cur = ZRF.current;
    const piece = cur.model.pieces.get(type);
    const turn = cur.engine && cur.state ? cur.engine.currentTurn(cur.state) : null;
    const has = (pl) => piece.images[pl] && piece.images[pl].length;
    if (turn && has(turn.player)) return turn.player;
    const p = cur.model.players.find((x) => has(x.name));
    return p ? p.name : null;
  }

  // Where `type` can go: { state, marks, text } to draw, or null
  function pieceMoves(type) {
    const cur = ZRF.current;
    const { engine, board, model } = cur;
    if (!setupAllowed() || cur.setupMode) return null;
    const piece = model.pieces.get(type);
    const state = shownState();
    const turn = engine.currentTurn(state);
    const name = (n) => n + ' move' + (n === 1 ? '' : 's');
    // 1. In the game: pieces of this type that the side to move can move now
    if (!cur.result) {
      let legal = cur.review === null && cur.legalFor === state ? cur.legal : null;
      try { legal = legal || engine.legalMoves(state); } catch (err) { legal = []; }
      const mine = legal.filter((m) => !m.pass && keyOf(m).from >= 0 && state.cells[keyOf(m).from] && state.cells[keyOf(m).from].type === type);
      if (mine.length) {
        const from = [...new Set(mine.map((m) => keyOf(m).from))];
        return { state, marks: { chosen: from, highlights: [...new Set(mine.map((m) => keyOf(m).to))] },
          text: 'Shown: ' + turn.player + '’s ' + type + (from.length > 1 ? 's' : '') + ' in this position – ' + name(mine.length) + '.' };
      }
    }
    // 2. On an empty board, near the middle (or dropped from the hand)
    const owner = pieceOwner(type);
    if (!owner) return null;
    // Every turn of that side is tried (Arimaa begins with placing turns)
    // (one turn of each move type)
    const seenTypes = new Set();
    const turnList = model.turnOrder.turns.map((x, i) => (x.player === owner && !seenTypes.has(x.moveType || '') && seenTypes.add(x.moveType || '') ? i : -1)).filter((i) => i >= 0).slice(0, 6);
    if (!turnList.length) return null;
    let turnIndex = turnList[0];
    const empty = (extraOff) => {
      const off = {};
      for (const p of model.players) off[p.name] = {};
      if (extraOff) off[owner][type] = 1;
      // Invisible marker pieces (Arimaa's counters) stay: the rules may need them
      const start = ZRF.game.initialState(model, board, engine);
      const cells = start.cells.map((c) => (c && !(cur.view && cur.view.hasPicture(c.owner, c.type)) ? c : null));
      return { cells, off, turn: turnIndex, partial: null, lastFrom: -1, lastTo: -1, lastMover: null, lastPass: false, passRun: 0, turnRemoved: [], ply: 0 };
    };
    const attrs = {};
    for (const a of piece.attributes) attrs[a.name] = a.initial;
    if (piece.moves.length) {
      const spots = board.positions.filter((p) => p.rect && !p.dummy);
      if (spots.length) {
        const xs = spots.map((p) => (p.rect[0] + p.rect[2]) / 2), ys = spots.map((p) => (p.rect[1] + p.rect[3]) / 2);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
        const near = spots.map((p, i) => ({ i: p.index, d: Math.hypot(xs[i] - cx, ys[i] - cy) })).sort((a, b) => a.d - b.d).slice(0, 12);
        let best = null;
        for (const ti of turnList) for (const { i } of near.filter((x) => !empty(false).cells[x.i])) {
          turnIndex = ti;
          const s = empty(false);
          s.cells[i] = { type, owner, attrs: Object.assign({}, attrs) };
          let moves = [];
          try { moves = engine.legalMoves(s).filter((m) => !m.pass && keyOf(m).from === i); } catch (err) { moves = []; }
          if (!best || moves.length > best.moves.length) best = { i, s, moves };
        }
        if (best && best.moves.length) {
          return { state: best.s, marks: { chosen: [best.i], highlights: [...new Set(best.moves.map((m) => keyOf(m).to))] },
            text: 'Shown on an empty board: ' + owner + '’s ' + type + ' on ' + board.name(best.i) + ' – ' + name(best.moves.length) + '.' };
        }
        if (best && !piece.drops.length) return { state: best.s, marks: { chosen: [best.i] }, text: 'No moves to show on an empty board: this piece’s moves need other pieces (to capture or to push), dice, or a later stage of the game.' };
      }
    }
    if (piece.drops.length) {
      let s = null, drops = [];
      for (const ti of turnList) {
        turnIndex = ti;
        const e = empty(true);
        let d = [];
        try { d = engine.legalMoves(e).filter((m) => !m.pass && keyOf(m).from < 0); } catch (err) { d = []; }
        if (d.length > drops.length) { s = e; drops = d; }
      }
      if (drops.length) return { state: s, marks: { highlights: [...new Set(drops.map((m) => keyOf(m).to))] }, text: 'Shown on an empty board: where ' + owner + ' can put a ' + type + ' from the hand – ' + drops.length + ' place' + (drops.length === 1 ? '' : 's') + '.' };
    }
    return null;
  }

  function showPieceMoves(type, li) {
    const cur = ZRF.current;
    for (const x of $('piecelist').children) x.classList.toggle('on', x === li);
    const piece = cur.model.pieces.get(type);
    const help = $('piecehelp');
    help.textContent = piece.description ? piece.description.replace(/\\/g, '\n') : piece.help || '';
    let shown = null;
    try { shown = pieceMoves(type); } catch (err) { console.error(err); }
    const note = document.createElement('span');
    note.className = 'shown';
    note.textContent = shown ? shown.text : !setupAllowed() ? 'This game’s moves are worked out by its Axiom code, so they cannot be shown here.'
      : piece.moves.length || piece.drops.length ? 'No moves to show for it now.' : 'It has no moves of its own (other pieces’ moves, or the rules, place or change it).';
    help.appendChild(note);
    cur.preview = shown && !cur.setupMode ? { state: shown.state, marks: shown.marks } : null;
    redraw();
  }

  function hidePieceMoves(li) {
    const cur = ZRF.current;
    if (li) li.classList.remove('on');
    if (!cur.preview) return;
    cur.preview = null;
    redraw();
  }

  // ---------------------------------------------------------------------------
  // Replay and comments: play through the moves at a chosen speed, comment on
  // any move (kept in saved games as "; text" lines), and watch the computer
  // play every side.
  // ---------------------------------------------------------------------------

  const RP = { timer: 0 };

  // The move list line being looked at: -1 is the start, null none yet
  function shownLine() {
    const cur = ZRF.current;
    return cur.review !== null ? cur.review : cur.moveLog.length - 1;
  }

  function renderReplay() {
    const cur = ZRF.current;
    const n = cur.moveLog.length;
    const at = shownLine();
    const watching = !!cur.watching;
    $('rpfirst').disabled = !n || at < 0;
    $('rpback').disabled = !n || at < 0;
    $('rpfwd').disabled = !n || cur.review === null;
    $('rplast').disabled = cur.review === null;
    $('rpplay').disabled = watching ? !!cur.result && !cur.watching.paused : !n;
    $('rpplay').textContent = watching ? (cur.watching.paused ? '▶ Go on' : '⏸ Pause') : RP.timer ? '⏸ Pause' : '▶ Play';
    $('rpplay').classList.toggle('on', !!RP.timer || (watching && !cur.watching.paused));
    $('watch').textContent = watching ? 'Stop watching' : 'Watch computers';
    $('watch').classList.toggle('on', watching);
    $('watch').disabled = !!(cur.net && cur.net.peer) || !!cur.setupMode || !!cur.model.rulesInEngine;
    $('exportanim').disabled = !n || !!cur.setupMode || exporting;
    // The comment box follows the line shown
    const ta = $('comment');
    const e = at >= 0 ? cur.moveLog[at] : null;
    $('commentlabel').textContent = at >= 0 ? 'Comment on ' + (at + 1) + '. ' + e.text : 'Comment on the starting position';
    if (document.activeElement !== ta || ta.dataset.line !== String(at)) { ta.value = (at >= 0 ? e.comment : cur.startComment) || ''; ta.dataset.line = String(at); }
    $('commentbox').hidden = !!cur.setupMode || !!cur.model.rulesInEngine;
    const other = at >= 0 ? e.remote : cur.startRemote;
    $('remotecomment').hidden = !(other && other.text);
    if (other && other.text) { $('remotecomment').innerHTML = ''; const b = document.createElement('b'); b.textContent = other.who + ': '; $('remotecomment').append(b, document.createTextNode(other.text)); }
  }

  // The comments under a move list line: this page's own, then the other
  // page's while playing online ({ who, text }), shown with its sides' names.
  function lineComments(li, e) {
    for (const c of li.querySelectorAll('.comment')) c.remove();
    const add = (text, cls, who) => {
      if (!text) return;
      const c = document.createElement('span');
      c.className = 'comment' + (cls ? ' ' + cls : '');
      if (who) { const b = document.createElement('b'); b.textContent = who + ': '; c.appendChild(b); }
      c.appendChild(document.createTextNode(text));
      li.appendChild(c);
    };
    add(e.comment, '', e.remote && e.remote.text ? youLabel() : '');
    if (e.remote) add(e.remote.text, 'remote', e.remote.who);
  }

  // "You (White)" while online, for telling the comments apart
  function youLabel() {
    const cur = ZRF.current;
    const mine = Object.keys(cur.roles).filter((p) => cur.roles[p] !== 'remote' && !isHelper(cur.model, p));
    return 'You' + (mine.length ? ' (' + mine.join(', ') + ')' : '');
  }

  function setComment(text) {
    const cur = ZRF.current;
    const at = Number($('comment').dataset.line);
    const value = text.trim() ? text.replace(/\s+$/, '') : '';
    if (at >= 0 && cur.moveLog[at]) cur.moveLog[at].comment = value || undefined;
    else if (at < 0) cur.startComment = value || null;
    // the move list shows it; redraw only the list, keeping the box focused
    const li = $('movelist').children[at];
    if (li && cur.moveLog[at]) lineComments(li, cur.moveLog[at]);
    $('savegame').disabled = false;
    // Online, the other page sees it too (a moment after typing stops)
    if (cur.net && cur.net.ready) {
      clearTimeout(cur.net.commentTimer);
      cur.net.commentTimer = setTimeout(() => {
        if (cur.net && cur.net.ready) cur.net.peer.send({ type: 'comment', line: at, ply: at >= 0 && cur.moveLog[at] ? cur.moveLog[at].ply : -1, text: value });
      }, 400);
    }
  }

  // A comment from the other page
  function remoteComment(m) {
    const cur = ZRF.current;
    const who = Object.keys(cur.roles).filter((p) => cur.roles[p] === 'remote' && !isHelper(cur.model, p)).join(', ') || 'The other player';
    const line = Number(m.line);
    const remote = m.text ? { who, text: String(m.text).slice(0, 4000) } : undefined;
    if (line < 0) cur.startRemote = remote;
    else if (cur.moveLog[line]) cur.moveLog[line].remote = remote;
    else return;
    const li = $('movelist').children[line];
    if (li) { lineComments(li, cur.moveLog[line]); if (m.text) li.scrollIntoView({ block: 'nearest' }); }
    renderReplay();
    if (m.text) status(who + ' commented on ' + (line < 0 ? 'the starting position' : 'move ' + (line + 1)) + '.');
  }

  function stopReplay() {
    clearInterval(RP.timer);
    RP.timer = 0;
  }

  function playReplay() {
    const cur = ZRF.current;
    if (cur.watching) {                       // pause / go on with the computers
      cur.watching.paused = !cur.watching.paused;
      if (cur.watching.paused) stopThinking(); 
      refresh();
      return;
    }
    if (RP.timer) { stopReplay(); render(); return; }
    if (!cur.moveLog.length) return;
    if (cur.review === null) reviewAt(-1);      // from the start
    const step = () => {
      const c = ZRF.current;
      if (c !== cur || c.review === null) { stopReplay(); render(); return; }
      reviewStep(1);
      if (c.review === null) { stopReplay(); render(); }
    };
    RP.timer = setInterval(step, Number($('rpspeed').value) || 1000);
    render();
  }

  function watchComputers() {
    const cur = ZRF.current;
    stopReplay();
    if (cur.watching) {
      // back to the sides people played before
      for (const [p, r] of Object.entries(cur.watching.roles)) if (p in cur.roles) cur.roles[p] = r;
      cur.watching = null;
      stopThinking();
      syncRoleSelects();
      refresh();
      return;
    }
    const before = Object.assign({}, cur.roles);
    for (const p of Object.keys(cur.roles)) if (cur.roles[p] === 'human') cur.roles[p] = 'medium';
    cur.watching = { roles: before, paused: false };
    cur.review = null;
    syncRoleSelects();
    if (cur.result) newGame(); else refresh();
  }

  // ---------------------------------------------------------------------------
  // Pictures: Ctrl+P saves the position shown as a WebP picture; Export
  // animation saves the game so far as an animated WebP, one frame per line of
  // the move list, at the replay speed.
  // ---------------------------------------------------------------------------

  function download(blob, name) {
    const a = document.createElement('a');
    a.download = name;
    a.href = URL.createObjectURL(blob);
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function pictureName(what, ext) {
    const cur = ZRF.current;
    const d = new Date(), pad = (x) => String(x).padStart(2, '0');
    return (cur.title.replace(/[^\w\- ]+/g, '').trim() || 'game') + ' ' + what + ' ' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) + '.' + ext;
  }

  // The last move's start and end, marked only when Highlights is on
  function lastMoveMarks(s) {
    return s && s.lastTo >= 0 && $('highlights').checked ? { lastMove: { from: s.lastFrom, to: s.lastTo } } : {};
  }

  async function exportPicture() {
    const cur = ZRF.current;
    if (!cur || !cur.view) return;
    const state = cur.preview ? cur.preview.state : shownState();
    // Marks only while Highlights is on
    const marks = !$('highlights').checked ? {} : cur.preview ? cur.preview.marks : lastMoveMarks(state);
    const [w, h] = cur.view.worldSize();
    // as sharp as the board on screen, within 2000 pixels
    const scale = Math.min((cur.view.scale || 1) * (window.devicePixelRatio || 1), 2000 / Math.max(w, h));
    const canvas = cur.view.picture(state, marks, Math.max(0.1, scale));
    const webp = await ZRF.webp.still(canvas, 0.95);
    if (webp) {
      const name = pictureName('position', 'webp');
      download(webp, name);
      status('Saved a picture of the board as ' + name + '.');
    } else {
      const png = await new Promise((r) => canvas.toBlob(r, 'image/png'));
      const name = pictureName('position', 'png');
      download(png, name);
      status('This browser cannot make WebP pictures, so the board was saved as ' + name + ' (PNG).');
    }
  }

  let exporting = false;
  async function exportAnimation() {
    const cur = ZRF.current;
    if (!cur || !cur.view || exporting) return;
    if (!(await ZRF.webp.supported())) { status('This browser cannot make WebP pictures; Chrome, Edge and Firefox can.', true); return; }
    const states = [cur.start].concat(cur.moveLog.map((e) => e.after));
    if (states.length < 2) { status('There are no moves to animate yet.', true); return; }
    exporting = true;
    $('exportanim').disabled = true;
    try {
      const [w, h] = cur.view.worldSize();
      const scale = Math.min(640 / Math.max(w, h), 2);
      const ms = Number($('rpspeed').value) || 1000;
      const frames = states.map((s, i) => ({
        canvas: cur.view.picture(s, lastMoveMarks(s), scale),
        ms: i === 0 ? Math.max(ms, 1000) : i === states.length - 1 ? Math.max(3 * ms, 2500) : ms,
      }));
      const blob = await ZRF.webp.animate(frames, {
        quality: 0.85,
        background: getComputedStyle(document.body).backgroundColor || '#ffffff',
        onProgress: (done, total) => { if (done % 10 === 0 || done === total) status('Making the animation… ' + done + ' of ' + total + ' frames'); },
      });
      if (!blob) throw new Error('this browser cannot make WebP pictures');
      const name = pictureName('game', 'webp');
      download(blob, name);
      exporting = false;
      render();
      status('Saved the game as an animation, ' + states.length + ' frames (' + Math.round(blob.size / 1024) + ' KB): ' + name + '.');
    } catch (err) {
      console.error(err);
      exporting = false;
      render();
      status('Could not make the animation: ' + err.message, true);
    } finally {
      exporting = false;
    }
  }

  // ---------------------------------------------------------------------------
  // The position editor: place and take off pieces freely, choose who moves,
  // then play on from there. The position goes into saved games and rule
  // tests as "Setup:", "To move:" and "In hand:" lines.
  // ---------------------------------------------------------------------------

  const SU = { backup: null, player: null, type: null, erase: false, shift: false };
  document.addEventListener('pointerdown', (e) => { SU.shift = e.shiftKey; }, true);

  const countPieces = (state) => state.cells.reduce((n, c) => n + (c ? 1 : 0), 0);

  function setupAllowed() {
    const cur = ZRF.current;
    return !!(cur && cur.engine && !cur.model.axiom && !cur.model.rulesInEngine && !cur.engine.initialState);
  }

  // The state a record's set-up lines describe: { state, setup } or { error }
  function setupFromHeaders(headers) {
    const cur = ZRF.current;
    if (!headers.Setup) return {};
    if (!setupAllowed()) return { error: 'This record starts from a set-up position, which this game cannot use.' };
    try {
      const state = ZRF.record.setupState(cur.model, cur.board, headers);
      return { state, setup: { Setup: headers.Setup, 'To move': headers['To move'] || '', 'In hand': headers['In hand'] || '' } };
    } catch (err) {
      return { error: 'The set-up position does not fit this game: ' + err.message + '.' };
    }
  }

  const editableCopy = (s) => ({
    cells: s.cells.map((c) => (c ? { type: c.type, owner: c.owner, attrs: Object.assign({}, c.attrs) } : null)),
    off: Object.fromEntries(Object.entries(s.off || {}).map(([p, x]) => [p, Object.assign({}, x)])),
    turn: s.turn, partial: null, lastFrom: -1, lastTo: -1, lastMover: null, lastPass: false, passRun: 0, turnRemoved: [], ply: 0,
  });

  const setupPieces = () => [...ZRF.current.model.pieces.values()].filter((p) => !p.dummy);

  function openSetup() {
    const cur = ZRF.current;
    if (!setupAllowed()) return;
    clearTimeout(cur.autoTimer);
    stopThinking();
    const from = shownState();
    SU.backup = Object.assign(snapshot(), { history: cur.history, redo: cur.redo, setup: cur.setup, result: cur.result });
    cur.review = null;
    cur.selected = -1;
    cur.choices = null;
    cur.hint = null;
    cur.setupMode = true;
    cur.state = editableCopy(from);
    $('loadpanel').hidden = true;
    $('netpanel').hidden = true;
    $('setuppanel').hidden = false;
    $('setupmsg').textContent = '';
    const players = cur.model.players.map((p) => p.name).filter((p) => !isHelper(cur.model, p));
    const ps = $('setupplayer');
    ps.innerHTML = '';
    for (const p of players) ps.add(new Option(p, p));
    if (!players.includes(SU.player)) SU.player = players[0];
    ps.value = SU.player;
    const ts = $('setupturn');
    ts.innerHTML = '';
    const turns = cur.model.turnOrder.turns;
    const many = turns.length > new Set(turns.map((x) => x.player)).size;
    turns.forEach((x, i) => ts.add(new Option(x.player + (many ? ' (turn ' + (i + 1) + (x.moveType ? ', ' + x.moveType : '') + ')' : ''), String(i))));
    ts.value = String(cur.state.turn);
    fillSetupPieces();
    refresh();
  }

  function fillSetupPieces() {
    const cur = ZRF.current;
    const box = $('setuppieces');
    box.innerHTML = '';
    const pieces = setupPieces();
    if (!pieces.some((p) => p.name === SU.type)) SU.type = pieces.length ? pieces[0].name : null;
    for (const p of pieces) {
      const b = document.createElement('button');
      b.title = p.name;
      b.dataset.type = p.name;
      if (cur.view && cur.view.hasPicture(SU.player, p.name)) b.appendChild(cur.view.pieceIcon(SU.player, p.name, 30));
      const label = document.createElement('span');
      label.textContent = p.name.length > 9 ? p.name.slice(0, 8) + '…' : p.name;
      b.appendChild(label);
      b.onclick = () => { SU.type = p.name; SU.erase = false; markSetupPiece(); };
      box.appendChild(b);
    }
    const e = document.createElement('button');
    e.id = 'setuperase';
    e.title = 'Take pieces off';
    e.innerHTML = '<span style="font-size:18px;line-height:30px">✕</span><span>Eraser</span>';
    e.onclick = () => { SU.erase = true; markSetupPiece(); };
    box.appendChild(e);
    markSetupPiece();
    // Pieces in hand, for games that drop pieces
    const hand = $('setuphand');
    hand.innerHTML = '';
    const droppable = pieces.filter((p) => p.drops.length);
    if (droppable.length) {
      const title = document.createElement('span');
      title.textContent = 'In hand (' + SU.player + '):';
      hand.appendChild(title);
      for (const p of droppable) {
        const l = document.createElement('label');
        l.textContent = p.name + ' ';
        const inp = document.createElement('input');
        inp.type = 'number'; inp.min = '0'; inp.step = '1';
        inp.value = String(((cur.state.off[SU.player] || {})[p.name]) || 0);
        inp.oninput = () => {
          const st = editableCopy(cur.state);
          st.off[SU.player] = st.off[SU.player] || {};
          st.off[SU.player][p.name] = Math.max(0, Math.floor(Number(inp.value) || 0));
          cur.state = st;
          refresh();
        };
        l.appendChild(inp);
        hand.appendChild(l);
      }
    }
  }

  function markSetupPiece() {
    for (const b of $('setuppieces').children) b.classList.toggle('on', SU.erase ? b.id === 'setuperase' : b.dataset.type === SU.type);
  }

  function setupClick(pos) {
    const cur = ZRF.current;
    if (pos < 0 || pos >= cur.state.cells.length) return;
    const st = editableCopy(cur.state);
    const c = st.cells[pos];
    if (SU.erase || SU.shift || (c && c.type === SU.type && c.owner === SU.player)) st.cells[pos] = null;
    else if (SU.type) {
      const attrs = {};
      for (const a of cur.model.pieces.get(SU.type).attributes) attrs[a.name] = a.initial;
      st.cells[pos] = { type: SU.type, owner: SU.player, attrs };
    }
    cur.state = st;
    $('setupmsg').textContent = '';
    refresh();
  }

  function setupFill(state) {
    const cur = ZRF.current;
    cur.state = editableCopy(state);
    $('setupturn').value = String(cur.state.turn);
    fillSetupPieces();
    refresh();
  }

  function setupDone() {
    const cur = ZRF.current;
    const state = editableCopy(cur.state);
    const setup = ZRF.record.setupHeaders(cur.model, cur.board, state);
    newGame(state, setup);
    const legal = cur.result ? 0 : cur.legal.length;
    status(cur.result ? 'This position is already over: ' + resultText(cur.result) + '.'
      : !legal ? 'Playing from the set-up position; ' + cur.engine.currentTurn(cur.state).player + ' has no legal moves in it.'
      : 'Playing from the set-up position (' + legal + ' legal move' + (legal === 1 ? '' : 's') + '). New game goes back to the usual start.');
  }

  function setupCancel() {
    const cur = ZRF.current;
    const b = SU.backup;
    cur.setupMode = false;
    $('setuppanel').hidden = true;
    if (b) {
      restore(b);
      cur.history = b.history;
      cur.redo = b.redo;
      cur.setup = b.setup;
    }
    cur.resultFor = null;
    refresh();
  }

  // ---------------------------------------------------------------------------
  // Rule tests: games kept with the legal moves, result and last position
  // they led to, replayed on demand and after each change in the rules editor.
  // Kept in the browser for each zip, and saved to or loaded from a text file.
  // ---------------------------------------------------------------------------

  const RT = { tests: [], results: new Map(), file: null };

  const testsKey = () => 'zplayer.tests.' + (ZRF.current && ZRF.current.file);

  function loadStoredTests() {
    const cur = ZRF.current;
    if (RT.file === cur.file) return;
    RT.file = cur.file;
    RT.tests = [];
    RT.results = new Map();
    try {
      const text = localStorage.getItem(testsKey());
      if (text) RT.tests = ZRF.ruleTests.parseSuite(text).tests;
    } catch (err) { /* no storage here */ }
  }

  function storeTests() {
    try {
      if (RT.tests.length) localStorage.setItem(testsKey(), ZRF.ruleTests.writeSuite(RT.tests));
      else localStorage.removeItem(testsKey());
    } catch (err) { /* no storage here */ }
  }

  function openTests() {
    loadStoredTests();
    $('testpanel').hidden = false;
    $('testname').value = '';
    renderTests();
  }

  function testSummary(text, bad) {
    $('testsummary').textContent = text;
    $('testsummary').className = bad ? 'bad' : '';
  }

  function addTest() {
    const cur = ZRF.current;
    const rec = ZRF.record.parse(recordText());
    const same = RT.tests.filter((t) => t.game === cur.title).length;
    const name = $('testname').value.trim() || (cur.setup ? 'Position' : 'Game') + ' ' + (same + 1) + (rec.moves.length ? ', ' + rec.moves.length + ' moves' : '');
    const test = { name, game: cur.title, setup: cur.setup ? Object.assign({}, cur.setup) : {}, moves: rec.moves.map((m) => ({ player: m.player, text: m.text, full: m.full, rank: m.rank })), expect: null };
    const r = ZRF.ruleTests.run(cur.engine, test);
    if (!r.found || !r.found.position) { testSummary('Could not add the test: ' + r.message, true); return; }
    test.expect = { counts: r.found.counts, result: r.found.result, position: r.found.position };
    RT.tests.push(test);
    RT.results.set(test, Object.assign({}, r, { ok: true }));
    storeTests();
    $('testname').value = '';
    testSummary('Added “' + name + '”: ' + r.message + '.');
    renderTests();
  }

  function runTests() {
    const cur = ZRF.current;
    loadStoredTests();
    let pass = 0, fail = 0, other = 0;
    for (const t of RT.tests) {
      if (t.game !== cur.title) { other++; RT.results.delete(t); continue; }
      let r;
      try {
        r = ZRF.ruleTests.run(cur.engine, t);
        // Does the game still play through? Then its new outcome can be accepted.
        if (!r.ok) { const loose = ZRF.ruleTests.run(cur.engine, Object.assign({}, t, { expect: null })); r.now = loose.found && loose.found.position ? loose.found : null; }
      } catch (err) { r = { ok: false, message: 'the rules stopped with an error: ' + err.message, found: null }; }
      RT.results.set(t, r);
      if (r.ok) pass++; else fail++;
    }
    const edited = cur.edits && cur.edits.size ? ' (with the rules as edited)' : '';
    testSummary(!pass && !fail ? 'No tests for ' + cur.title + ' yet.' + (other ? ' ' + other + ' for other variants.' : '')
      : pass + ' passed, ' + fail + ' failed' + edited + (other ? '; ' + other + ' for other variants not run' : '') + '.', fail > 0);
    renderTests();
    return { pass, fail, other };
  }

  function renderTests() {
    const cur = ZRF.current;
    loadStoredTests();
    const ol = $('testlist');
    ol.innerHTML = '';
    if (!RT.tests.length && !$('testsummary').textContent) testSummary('No tests yet. Play some moves (or set up a position), then Add this game.');
    RT.tests.forEach((t, i) => {
      const li = document.createElement('li');
      const r = RT.results.get(t);
      const mine = t.game === cur.title;
      li.className = !mine ? 'other' : !r ? '' : r.ok ? 'pass' : 'fail';
      const head = document.createElement('span');
      head.textContent = (r ? (r.ok ? '✓ ' : '✗ ') : '') + t.name + (mine ? '' : ' (' + t.game + ')') + ' · ' + t.moves.length + (t.moves.length === 1 ? ' move' : ' moves');
      li.appendChild(head);
      const btn = (label, title, fn) => { const b = document.createElement('button'); b.textContent = label; b.title = title; b.onclick = fn; li.appendChild(b); };
      if (mine) btn('Show', 'Load this test’s game onto the board (both sides played by hand)', () => showTest(t));
      if (mine && r && !r.ok && r.now) btn('Accept', 'The rules changed on purpose: keep what the game leads to now', () => {
        t.expect = { counts: r.now.counts, result: r.now.result, position: r.now.position };
        storeTests();
        runTests();
      });
      btn('Remove', 'Delete this test', () => { RT.tests.splice(i, 1); RT.results.delete(t); storeTests(); renderTests(); });
      if (r && !r.ok) {
        const why = document.createElement('span');
        why.className = 'why';
        why.textContent = r.message.charAt(0).toUpperCase() + r.message.slice(1);
        li.appendChild(why);
      }
      ol.appendChild(li);
    });
  }

  async function showTest(t) {
    const cur = ZRF.current;
    const roles = {};
    for (const p of Object.keys(cur.roles)) if (cur.roles[p] !== 'random' && !isHelper(cur.model, p)) roles[p] = 'human';
    const text = ZRF.record.write({ game: t.game, roles, setup: t.setup, moves: t.moves.map((m) => ({ player: m.player, text: m.text + (m.full ? ' {' + m.full + '}' : '') + (m.rank ? ' #' + m.rank : '') })) });
    const ok = await loadRecord(text);
    const r = RT.results.get(t);
    status(ok ? 'Showing the test “' + t.name + '”.' : 'The test “' + t.name + '” stops early: ' + (r ? r.message : $('recordmsg').textContent));
  }

  function saveTests() {
    if (!RT.tests.length) { testSummary('No tests to save.', true); return; }
    const cur = ZRF.current;
    const blob = new Blob([ZRF.ruleTests.writeSuite(RT.tests)], { type: 'text/plain' });
    const a = document.createElement('a');
    a.download = (String(cur.file || cur.title).replace(/\.zip$/i, '').replace(/[^\w\- ]+/g, '').trim() || 'game') + ' rule tests.txt';
    a.href = URL.createObjectURL(blob);
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    testSummary('Saved ' + RT.tests.length + ' test' + (RT.tests.length === 1 ? '' : 's') + ' as ' + a.download + '.');
  }

  function loadTestsText(text) {
    loadStoredTests();
    const { tests } = ZRF.ruleTests.parseSuite(text);
    if (!tests.length) { testSummary('No tests in that file (each starts with a “Test:” line).', true); return 0; }
    let added = 0;
    for (const t of tests) {
      if (!t.game) t.game = ZRF.current.title;
      const same = RT.tests.findIndex((x) => x.name === t.name && x.game === t.game);
      if (same >= 0) RT.tests[same] = t; else RT.tests.push(t);
      added++;
    }
    storeTests();
    runTests();
    return added;
  }
  ZRF.pictures = { exportPicture, exportAnimation };
  ZRF.ruleTestsPage = { add: addTest, run: runTests, load: loadTestsText, list: () => RT.tests, results: () => RT.results, open: openTests, openSetup, setupClick, setupDone, setupCancel };

  // ---------------------------------------------------------------------------
  // The rules editor: edit the .zrf (its includes, or an Axiom game's .4th
  // files) beside the board. On Apply, or a moment after typing stops when
  // Live is on, the rules are read again, the game is set up afresh, and the
  // moves played so far are replayed for as long as they still fit.
  // ---------------------------------------------------------------------------

  const ED = { open: false, files: [], current: null, timer: 0, errorLine: 0, applying: false, again: false };

  // The editable files of the current variant: { key, label, kind, text, original }
  function editorFiles() {
    const cur = ZRF.current;
    const [ri] = String($('variant').value).split(':').map(Number);
    const r = cur.rules[ri];
    if (!cur.edits) cur.edits = new Map();
    if (!cur.originals) cur.originals = new Map();
    const files = [];
    const add = (key, label, kind, text) => {
      text = String(text).replace(/\r\n?/g, '\n');        // as a textarea keeps it
      if (!cur.originals.has(key)) cur.originals.set(key, text);
      files.push({ key, label, kind, text: cur.edits.has(key) ? cur.edits.get(key) : text });
    };
    add('zrf:' + r.zrf.path, r.zrf.path.split('/').pop(), 'zrf', cur.originals.get('zrf:' + r.zrf.path) ?? r.zrf.text);
    for (const [path, text] of Object.entries(r.includes)) add('inc:' + path, path.split(/[\\/]/).pop() + ' (included)', 'inc', cur.originals.get('inc:' + path) ?? text);
    if (cur.axiomSources) for (const [name, text] of cur.axiomSources) if (!name.startsWith('*/')) add('ax:' + name, name + ' (Axiom)', 'ax', cur.originals.get('ax:' + name) ?? text);
    return { ri, files };
  }

  function openEditor() {
    const cur = ZRF.current;
    if (!cur || !cur.engine) return;
    ED.open = true;
    $('editor').hidden = false;
    fillEditorFiles();
    $('edtext').focus();
  }

  function fillEditorFiles() {
    const { files } = editorFiles();
    ED.files = files;
    const sel = $('edfile');
    const keep = ED.current;
    sel.innerHTML = '';
    for (const f of files) sel.add(new Option(f.label + (ZRF.current.edits.has(f.key) ? ' •' : ''), f.key));
    ED.current = files.some((f) => f.key === keep) ? keep : files[0].key;
    sel.value = ED.current;
    showEditorFile();
  }

  function showEditorFile() {
    const f = ED.files.find((x) => x.key === ED.current);
    $('edtext').value = f ? f.text : '';
    $('edtext').scrollTop = 0;
    ED.errorLine = 0;
    drawGutter();
  }

  let gutterLines = -1, gutterBad = -1;
  function drawGutter() {
    const n = $('edtext').value.split('\n').length;
    if (n !== gutterLines || ED.errorLine !== gutterBad) {
      let html = '';
      for (let i = 1; i <= n; i++) html += i === ED.errorLine ? '<span class="bad">' + i + '</span>\n' : i + '\n';
      $('edgutter').innerHTML = html;
      gutterLines = n; gutterBad = ED.errorLine;
    }
    $('edgutter').scrollTop = $('edtext').scrollTop;
  }

  function goToLine(line) {
    const ta = $('edtext');
    const lines = ta.value.split('\n');
    let pos = 0;
    for (let i = 0; i < line - 1 && i < lines.length; i++) pos += lines[i].length + 1;
    ta.focus();
    ta.setSelectionRange(pos, pos + (lines[line - 1] || '').length);
    ta.scrollTop = Math.max(0, (line - 6) * 18);
    drawGutter();
  }

  function editorMessage(text, bad, line, fileKey) {
    const m = $('edmsg');
    m.className = bad ? 'bad' : '';
    m.textContent = text;
    if (line) {
      const a = document.createElement('a');
      a.textContent = ' (go to line ' + line + ')';
      a.onclick = () => {
        if (fileKey && fileKey !== ED.current) { ED.current = fileKey; $('edfile').value = fileKey; showEditorFile(); }
        ED.errorLine = line;
        goToLine(line);
      };
      m.appendChild(a);
    }
  }

  // Reads the edited rules and reloads the game
  async function applyEdits() {
    if (ED.applying) { ED.again = true; return; }
    ED.applying = true;
    try { await applyOnce(); } finally {
      ED.applying = false;
      if (ED.again) { ED.again = false; applyEdits(); }
    }
  }

  async function applyOnce() {
    let cur = ZRF.current;
    clearTimeout(ED.timer);
    const f = ED.files.find((x) => x.key === ED.current);
    if (f) {
      f.text = $('edtext').value;
      if (f.text === cur.originals.get(f.key)) cur.edits.delete(f.key); else cur.edits.set(f.key, f.text);
    }
    const { ri, files } = editorFiles();
    const old = cur.rules[ri];
    const zrfFile = files.find((x) => x.kind === 'zrf');
    const text = zrfFile.text;
    const includes = {};
    let parsed;
    const t0 = performance.now();
    try {
      parsed = await P.load(text, {
        file: old.zrf.path,
        loadInclude: async (path) => {
          if (cur.edits.has('inc:' + path)) return (includes[path] = cur.edits.get('inc:' + path));
          if (path in old.includes) return (includes[path] = cur.originals.get('inc:' + path) ?? old.includes[path]);
          const found = ZRF.zip.findEntry(cur.entries, path, old.zrf.path);
          if (!found) return null;
          return (includes[path] = new TextDecoder('windows-1252').decode(await found.entry.async('uint8array')));
        },
      });
    } catch (err) {
      ED.errorLine = err.line && (!err.file || err.file === old.zrf.path) ? err.line : 0;
      drawGutter();
      const inc = err.file && err.file !== old.zrf.path ? files.find((x) => x.kind === 'inc' && err.file.toLowerCase().endsWith(x.key.slice(4).toLowerCase().replace(/\\/g, '/').split('/').pop())) : null;
      editorMessage('Not applied: ' + err.message + (inc ? ' in ' + inc.label : ''), true, err.line, inc ? inc.key : zrfFile.key);
      return;
    }
    // Remember the game, set up the new rules, replay. Moves that stopped
    // fitting after an earlier edit are kept, and tried again each time.
    const record = ZRF.record.parse(recordText());
    if (ED.kept && ED.kept.length > record.moves.length &&
      record.moves.every((m, i) => m.player === ED.kept[i].player && m.text === ED.kept[i].text)) record.moves = ED.kept;
    const roles = Object.assign({}, cur.roles);
    const [, gi] = String($('variant').value).split(':').map(Number);
    const oldTitle = cur.title;
    cur.rules[ri] = { zrf: Object.assign({}, old.zrf, { text }), parsed, includes };
    fillPicker(cur.rules);
    let pick = parsed.games[gi] && !parsed.games[gi].isSeparator && parsed.games[gi].title === oldTitle ? ri + ':' + gi : null;
    if (!pick) { const g = parsed.games.find((x) => x.title === oldTitle) || parsed.games.find((x) => !x.isSeparator); pick = ri + ':' + g.index; }
    $('variant').value = pick;
    try {
      await showGame(pick);
    } catch (err) {
      console.error(err);
      cur.rules[ri] = old;
      fillPicker(cur.rules);
      $('variant').value = ri + ':' + gi;
      await showGame(ri + ':' + gi);
      editorMessage('Not applied: the game could not be set up: ' + err.message, true);
      replayMoves(record.moves);
      refresh();
      return;
    }
    cur = ZRF.current;
    for (const p of Object.keys(roles)) if (p in cur.roles && cur.roles[p] !== 'random') cur.roles[p] = roles[p];
    for (const sel of document.querySelectorAll('#roles select')) {
      const p = sel.previousSibling && sel.previousSibling.textContent;
      if (p in cur.roles && !sel.disabled) sel.value = cur.roles[p];
    }
    const set = setupFromHeaders(record.headers);
    if (set.state) newGame(set.state, set.setup);
    cur.startComment = record.headers.Comment || null;
    const error = set.error ? { index: 0 } : replayMoves(record.moves);
    ED.kept = error ? record.moves : null;
    cur.resultFor = null;
    refresh();
    if (set.error) editorMessage('Applied, but ' + set.error.charAt(0).toLowerCase() + set.error.slice(1), true);
    if (!$('testpanel').hidden && $('testauto').checked) runTests();
    ED.errorLine = 0;
    drawGutter();
    const sel = $('edfile');
    for (const o of sel.options) { const ff = ED.files.find((x) => x.key === o.value); if (ff) o.text = ff.label + (cur.edits.has(ff.key) ? ' •' : ''); }
    if (cur.model.axiomError) {
      // a ForthScript error: "... (square-peg-solitaire.4th, line 12)"
      const m = /\(([^,()]+\.4th), line (\d+)\)/i.exec(cur.model.axiomError);
      editorMessage('Applied, but the Axiom rules stop with: ' + cur.model.axiomError, true, m ? Number(m[2]) : 0, m ? 'ax:' + m[1].toLowerCase() : null);
      return;
    }
    const notes = (cur.setupWarnings || []).length + cur.engine.warnings.length;
    const ms = Math.round(performance.now() - t0);
    const moved = record.moves.length;
    editorMessage('Applied in ' + ms + ' ms' + (cur.title !== oldTitle ? ' (now “' + cur.title + '”)' : '') +
      (moved ? (error ? ' · the moves stop fitting at move ' + (error.index + 1) + ' (' + error.entry.player + ': ' + error.entry.text + '): ' + error.message
        : ' · ' + moved + ' move' + (moved === 1 ? '' : 's') + ' replayed') : '') +
      (notes ? ' · warnings: ' + [...new Set((cur.setupWarnings || []).concat(cur.engine.warnings))].slice(0, 3).join('; ') : ''), !!error);
  }

  function downloadEdited() {
    const f = ED.files.find((x) => x.key === ED.current);
    if (!f) return;
    f.text = $('edtext').value;
    const a = document.createElement('a');
    a.download = f.key.slice(f.key.indexOf(':') + 1).split(/[\\/]/).pop();
    a.href = URL.createObjectURL(new Blob([f.text.replace(/\r?\n/g, '\r\n')], { type: 'text/plain' }));
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }


  // ---------------------------------------------------------------------------
  // Playing online (src/net.js): two pages, one game. The host's page plays
  // the dice and helpers; each page plays its own sides (by a person or its
  // computer) and sends every move it makes; the other plays it too. Undo,
  // loading and editing are off while connected. The host starts (and
  // restarts) the game by sending its record, which the guest loads.
  // ---------------------------------------------------------------------------

  const netKey = (state) => ZRF.net.fingerprint(ZRF.game.positionKey(state));
  const rulesPrint = () => {
    const cur = ZRF.current;
    const [ri] = String($('variant').value).split(':').map(Number);
    return ZRF.net.fingerprint(cur.rules[ri].zrf.text + '|' + cur.title);
  };
  function netMessage(text, bad) { $('netmsg').textContent = text; $('netmsg').className = bad ? 'bad' : ''; }

  function openNetPanel() {
    const cur = ZRF.current;
    if (!cur || !cur.engine) return;
    $('netpanel').hidden = false;
    $('netstart').hidden = false;
    $('netinvitebox').hidden = true;
    $('netjoinbox').hidden = true;
    netMessage('');
    const sel = $('netside');
    sel.innerHTML = '';
    for (const p of clockedSides()) sel.add(new Option(p, p));
  }

  function netEvents() {
    return {
      open: () => {
        const cur = ZRF.current;
        if (!cur.net) return;
        $('netpanel').hidden = true;
        if (cur.net.role === 'host') sendStart();
        showNetBar('Connected · waiting for the other page…');
      },
      message: (m) => { onNetMessage(m).catch((err) => { console.error(err); netMessage(err.message, true); }); },
      close: (reason) => endOnline(reason),
    };
  }

  async function invite() {
    const cur = ZRF.current;
    closeOnline();
    cur.net = { role: 'host', mine: [$('netside').value], ready: false, peer: ZRF.net.host(netEvents()) };
    $('netstart').hidden = true;
    $('netinvitebox').hidden = false;
    $('netoffer').value = '';
    $('netreply').value = '';
    netMessage('Making the invitation (a few seconds)…');
    try {
      $('netoffer').value = await cur.net.peer.invite();
      netMessage('Waiting for the reply.');
    } catch (err) { netMessage('Could not make an invitation: ' + err.message, true); }
    render();
  }

  async function connectReply() {
    const cur = ZRF.current;
    if (!cur.net || cur.net.role !== 'host') return;
    try {
      await cur.net.peer.accept($('netreply').value);
      netMessage('Connecting…');
    } catch (err) { netMessage(err.message, true); }
  }

  function startJoin() {
    const cur = ZRF.current;
    closeOnline();
    $('netstart').hidden = true;
    $('netjoinbox').hidden = false;
    $('netinvitation').value = '';
    $('netanswerout').value = '';
    netMessage('');
    cur.netJoining = true;
  }

  async function makeAnswer() {
    const cur = ZRF.current;
    closeOnline();
    cur.net = { role: 'guest', mine: [], ready: false, peer: ZRF.net.guest(netEvents()) };
    netMessage('Making the reply (a few seconds)…');
    try {
      $('netanswerout').value = await cur.net.peer.answer($('netinvitation').value);
      netMessage('Send the reply; the game starts when the other page connects.');
    } catch (err) { netMessage(err.message, true); cur.net = null; }
    render();
  }

  function sendStart() {
    const cur = ZRF.current;
    cur.net.ready = false;
    cur.net.peer.send({ type: 'start', game: cur.title, zip: cur.file, rules: rulesPrint(), hostSides: cur.net.mine, record: recordText() });
  }

  // Who plays what here: the other page's sides are "remote"; on the guest's
  // page the dice and helpers are too (the host plays them)
  function setNetRoles(remoteSides) {
    const cur = ZRF.current;
    for (const p of Object.keys(cur.roles)) {
      const real = clockedSides().includes(p);
      if (remoteSides.includes(p) || (!real && cur.net.role === 'guest')) cur.roles[p] = 'remote';
      else if (cur.roles[p] === 'remote') cur.roles[p] = real ? 'human' : (cur.model.players.find((x) => x.name === p) || {}).random ? 'random' : 'medium';
    }
    syncRoleSelects();
  }

  function syncRoleSelects() {
    const cur = ZRF.current;
    for (const sel of document.querySelectorAll('#roles select')) {
      const p = sel.previousSibling && sel.previousSibling.textContent;
      if (!(p in cur.roles)) continue;
      const role = cur.roles[p];
      if (role === 'remote' && ![...sel.options].some((o) => o.value === 'remote')) sel.add(new Option('Remote player', 'remote'));
      if (role !== 'remote') for (const o of [...sel.options]) if (o.value === 'remote') o.remove();
      sel.value = role;
      sel.disabled = role === 'remote' || role === 'random';
    }
  }

  function showNetBar(text) {
    $('netbar').hidden = false;
    $('netstatus').textContent = text;
  }

  async function onNetMessage(m) {
    let cur = ZRF.current;
    const net = cur.net;
    if (!net) return;
    if (m.type === 'start' && net.role === 'guest') {
      // the host's game: same rules? then load it
      const opt = [...$('variant').options].find((o) => o.text === m.game && !o.disabled);
      if (!opt && m.game !== cur.title) {
        net.peer.send({ type: 'refuse', message: 'the other page has no game “' + m.game + '” (it opened ' + cur.file + ')' });
        showNetBar('The host plays “' + m.game + '” from ' + m.zip + ', which is not in the zip open here.');
        return;
      }
      net.applying = true;
      try { await loadRecord(m.record); } finally { net.applying = false; }
      cur = ZRF.current;
      if (rulesPrint() !== m.rules) {
        net.peer.send({ type: 'refuse', message: 'the rules of “' + m.game + '” differ between the two pages (a different version of ' + m.zip + '?)' });
        showNetBar('The host’s rules of “' + m.game + '” are not the same as here: open the same zip on both pages.');
        return;
      }
      net.mine = clockedSides().filter((p) => !m.hostSides.includes(p));
      setNetRoles(m.hostSides);
      net.ready = true;
      net.peer.send({ type: 'ready', sides: net.mine });
      showNetBar('Online · you play ' + (net.mine.join(' and ') || 'nobody') + ' · ' + m.hostSides.join(' and ') + ' on the other page');
      $('loadpanel').hidden = true;
      refresh();
    } else if (m.type === 'ready' && net.role === 'host') {
      setNetRoles(m.sides);
      net.ready = true;
      showNetBar('Online · you play ' + net.mine.join(' and ') + ' · ' + m.sides.join(' and ') + ' on the other page');
      refresh();
    } else if (m.type === 'refuse') {
      showNetBar('The other page could not join: ' + m.message);
    } else if (m.type === 'comment' && net.ready) {
      remoteComment(m);
    } else if (m.type === 'move' && net.ready) {
      if (m.ply !== cur.plies.length) { netOutOfStep('move ' + (m.ply + 1) + ' arrived, but this page is at move ' + (cur.plies.length + 1)); return; }
      const legal = cur.engine.legalMoves(cur.state);
      const move = ZRF.record.findMove(cur.engine, cur.state, { player: m.player, text: m.text.replace(/ \{.*\}( #\d+)?$/, ''), full: (/ \{(.*)\}/.exec(m.text) || [])[1] ?? null, rank: Number((/ #(\d+)$/.exec(m.text) || [])[1] || 0) }, legal);
      if (!move || cur.engine.currentTurn(cur.state).player !== m.player) { netOutOfStep('the other page played “' + m.player + ': ' + m.text + '”, which is not a legal move here'); return; }
      net.applying = true;
      try { playMove(move, true); } finally { net.applying = false; }
      if (m.left !== null && cur.clock && cur.clock.left[m.player] !== undefined) { cur.clock.left[m.player] = m.left; renderClocks(); }
      if (netKey(cur.state) !== m.key) netOutOfStep('after ' + m.player + ': ' + m.text + ' the two pages show different positions');
    } else if (m.type === 'bye') {
      endOnline('the other player left');
    }
  }

  function netOutOfStep(why) {
    showNetBar('Out of step with the other page: ' + why + '. Leave and start again.');
  }

  function closeOnline() {
    const cur = ZRF.current;
    if (cur && cur.net && cur.net.peer) {
      const p = cur.net.peer;
      cur.net = null;
      try { p.send({ type: 'bye' }); } catch (e) { /* closing anyway */ }
      p.close('left');
    }
  }

  // Stops an invitation or a reply being set up (not a game already
  // connected) and goes back to playing on this page.
  function cancelOnline() {
    const cur = ZRF.current;
    if (!cur) return;
    closeOnline();
    cur.net = null;
    cur.netJoining = false;
    $('netpanel').hidden = true;
    restoreLocalRoles();
    status('Online play cancelled.');
    render();
  }
  const onlinePending = () => { const cur = ZRF.current; return !!cur && (!$('netpanel').hidden || !!(cur.net && cur.net.peer && !cur.net.ready)); };

  function endOnline(reason) {
    const cur = ZRF.current;
    if (!cur || !cur.net) { if (cur) restoreLocalRoles(); return; }
    cur.net = null;
    restoreLocalRoles();
    showNetBar('Not connected: ' + reason + '. The game goes on here; the other sides are yours again.');
    render();
    refresh();
  }

  function restoreLocalRoles() {
    const cur = ZRF.current;
    if (!cur.roles) return;
    for (const p of Object.keys(cur.roles)) if (cur.roles[p] === 'remote') {
      const real = clockedSides().includes(p);
      cur.roles[p] = real ? 'human' : (cur.model.players.find((x) => x.name === p) || {}).random ? 'random' : 'medium';
    }
    syncRoleSelects();
  }

  // ---------------------------------------------------------------------------
  // Wiring
  // ---------------------------------------------------------------------------

  const withView = (fn) => (e) => { const cur = ZRF.current; if (cur && cur.view) fn(cur.view, e); };
  $('open').addEventListener('click', () => $('file').click());
  // Clicking the status line opens the Loading report, when there is one
  $('status').addEventListener('click', () => {
    const r = document.querySelector('#gameinfo .report');
    if (!r || r.hidden) return;
    $('infosec').open = true;
    r.open = true;
    r.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  $('file').addEventListener('change', (e) => {
    openZip(e.target.files[0]);
    e.target.value = '';
  });
  $('variant').addEventListener('change', async (e) => {
    e.target.blur();
    try {
      clearProblem();
      const cur = ZRF.current, net = cur.net;
      await showGame(e.target.value);
      if (net && net.peer && net.role === 'host') {
        // the other page follows: same sides by name, where they exist
        net.mine = net.mine.filter((p) => clockedSides().includes(p));
        if (!net.mine.length) net.mine = [clockedSides()[0]];
        setNetRoles(clockedSides().filter((p) => !net.mine.includes(p)));
        sendStart();
        refresh();
      }
    } catch (err) {
      console.error(err);
      showProblem({ title: 'This game could not be set up', message: err.message, hint: 'Other games or variants in the menu may still work.' });
    }
  });
  $('labels').addEventListener('change', withView((v, e) => { v.showLabels = e.target.checked; redraw(); }));
  $('showpos').addEventListener('change', withView((v, e) => { v.showPositions = e.target.checked; redraw(); }));
  $('highlights').addEventListener('change', withView(() => redraw()));
  $('zoom').addEventListener('change', withView((v, e) => { v.zoom = Number(e.target.value) || 1; e.target.blur(); redraw(); }));
  // "Modern pieces": remembered between visits (where the browser allows it)
  try { $('modern').checked = localStorage.getItem('zplayer.modern') === '1'; } catch (e) { /* storage unavailable */ }
  $('modern').addEventListener('change', async (e) => {
    try { localStorage.setItem('zplayer.modern', e.target.checked ? '1' : '0'); } catch (err) { /* ignore */ }
    await reloadPictures();
  });
  // Theme: light or dark, remembered between visits (where the browser allows it)
  $('theme').value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  $('theme').addEventListener('change', (e) => {
    document.documentElement.dataset.theme = e.target.value;
    try { localStorage.setItem('zplayer.theme', e.target.value); } catch (err) { /* ignore */ }
    e.target.blur();
  });
  $('pieceset').addEventListener('click', withView((v) => { v.pieceSet = (v.pieceSet + 1) % v.pieceSetCount; buildRules(); render(); }));
  $('newgame').addEventListener('click', () => {
    const cur = ZRF.current;
    if (onlinePending()) cancelOnline();      // a New game drops an invitation not yet answered
    newGame();
    if (cur && cur.net && cur.net.role === 'host' && cur.net.peer) { setNetRoles(Object.keys(cur.roles).filter((p) => cur.roles[p] === 'remote')); sendStart(); }
  });
  $('playonline').addEventListener('click', () => { if ($('netpanel').hidden) openNetPanel(); else cancelOnline(); });
  $('rpfirst').addEventListener('click', () => { stopReplay(); reviewAt(-1); });
  $('rpback').addEventListener('click', () => { stopReplay(); reviewStep(-1); });
  $('rpfwd').addEventListener('click', () => { stopReplay(); reviewStep(1); });
  $('rplast').addEventListener('click', () => { stopReplay(); reviewAt(Infinity); });
  $('rpplay').addEventListener('click', () => playReplay());
  $('rpspeed').addEventListener('change', (e) => {
    e.target.blur();
    if (RP.timer) { stopReplay(); playReplay(); }      // again, at the new speed
  });
  $('watch').addEventListener('click', () => watchComputers());
  $('exportanim').addEventListener('click', () => exportAnimation());
  // Ctrl+P: a picture of the board, wherever the focus is (instead of printing)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'p' || e.key === 'P') && ZRF.current && ZRF.current.view) {
      e.preventDefault();
      e.stopPropagation();
      exportPicture();
    }
  }, true);
  $('comment').addEventListener('input', (e) => setComment(e.target.value));
  $('comment').addEventListener('keydown', (e) => e.stopPropagation());
  $('setuppos').addEventListener('click', () => { if (ZRF.current.setupMode) setupCancel(); else openSetup(); });
  $('setupplayer').addEventListener('change', (e) => { SU.player = e.target.value; fillSetupPieces(); });
  $('setupturn').addEventListener('change', (e) => { const cur = ZRF.current; const st = editableCopy(cur.state); st.turn = Number(e.target.value); cur.state = st; refresh(); });
  $('setupclear').addEventListener('click', () => { const s = editableCopy(ZRF.current.state); s.cells.fill(null); for (const p of Object.keys(s.off)) s.off[p] = {}; setupFill(s); });
  $('setupstart').addEventListener('click', () => { const cur = ZRF.current; setupFill(ZRF.game.initialState(cur.model, cur.board, cur.engine)); });
  $('setupdone').addEventListener('click', () => setupDone());
  $('setupcancel').addEventListener('click', () => setupCancel());
  $('ruletests').addEventListener('click', () => { if ($('testpanel').hidden) openTests(); else $('testpanel').hidden = true; });
  $('testclose').addEventListener('click', () => { $('testpanel').hidden = true; });
  $('testadd').addEventListener('click', () => addTest());
  $('testname').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTest(); e.stopPropagation(); });
  $('testrun').addEventListener('click', () => runTests());
  $('testsave').addEventListener('click', () => saveTests());
  $('testload').addEventListener('click', () => $('testfile').click());
  $('testfile').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (f) loadTestsText(await f.text());
  });
  $('netcancel').addEventListener('click', () => cancelOnline());
  $('netinvitecancel').addEventListener('click', () => cancelOnline());
  $('netjoincancel').addEventListener('click', () => cancelOnline());
  $('netinvite').addEventListener('click', () => invite());
  $('netconnect').addEventListener('click', () => connectReply());
  $('netjoin').addEventListener('click', () => startJoin());
  $('netanswer').addEventListener('click', () => makeAnswer());
  const copy = (id) => { const ta = $(id); ta.select(); try { navigator.clipboard.writeText(ta.value); } catch (e) { document.execCommand('copy'); } netMessage('Copied.'); };
  $('netcopyoffer').addEventListener('click', () => copy('netoffer'));
  $('netcopyanswer').addEventListener('click', () => copy('netanswerout'));
  $('netleave').addEventListener('click', () => { closeOnline(); endOnline('you left'); });
  $('undo').addEventListener('click', () => undo());
  $('redo').addEventListener('click', () => redo());
  $('pass').addEventListener('click', () => { const cur = ZRF.current; const m = cur.legal.find((x) => x.pass); if (m) playMove(m); });
  $('hint').addEventListener('click', () => hint());
  $('editrules').addEventListener('click', () => { if (ED.open) { ED.open = false; $('editor').hidden = true; } else openEditor(); });
  $('edclose').addEventListener('click', () => { ED.open = false; $('editor').hidden = true; });
  $('edfile').addEventListener('change', (e) => {
    const f = ED.files.find((x) => x.key === ED.current);
    if (f) f.text = $('edtext').value;
    ED.current = e.target.value;
    showEditorFile();
  });
  $('edtext').addEventListener('input', () => {
    drawGutter();
    clearTimeout(ED.timer);
    if ($('edlive').checked) ED.timer = setTimeout(() => applyEdits(), 700);
  });
  $('edtext').addEventListener('scroll', () => drawGutter());
  $('edtext').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); applyEdits(); }
    else if (e.key === 'Tab' && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      const ta = e.target, s = ta.selectionStart;
      ta.setRangeText('	', s, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input'));
    }
  });
  $('edapply').addEventListener('click', () => applyEdits());
  $('edrevert').addEventListener('click', () => {
    const cur = ZRF.current;
    $('edtext').value = cur.originals.get(ED.current) ?? $('edtext').value;
    applyEdits();
  });
  $('eddownload').addEventListener('click', () => downloadEdited());
  $('clock').addEventListener('change', (e) => { e.target.blur(); const cur = ZRF.current; if (!cur || !cur.engine) return; resetClock(); refresh(); });
  $('cputime').addEventListener('change', (e) => e.target.blur());
  $('showeval').addEventListener('change', () => { const cur = ZRF.current; if (cur && cur.engine) { render(); analyse(); } });
  $('savegame').addEventListener('click', () => saveGame());
  $('loadgame').addEventListener('click', () => { $('loadpanel').hidden = !$('loadpanel').hidden; recordMessage(''); if (!$('loadpanel').hidden) $('recordtext').focus(); });
  $('recordcancel').addEventListener('click', () => { $('loadpanel').hidden = true; });
  $('recordchoose').addEventListener('click', () => $('recordfile').click());
  $('recordload').addEventListener('click', async () => {
    const ok = await loadRecord($('recordtext').value).catch((err) => { console.error(err); recordMessage(err.message, true); return false; });
    if (ok) setTimeout(() => { $('loadpanel').hidden = true; }, 1200);
  });
  $('recordfile').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    $('recordtext').value = await f.text();
    $('loadpanel').hidden = false;
    const ok = await loadRecord($('recordtext').value).catch((err) => { console.error(err); recordMessage(err.message, true); return false; });
    if (ok) setTimeout(() => { $('loadpanel').hidden = true; }, 1200);
  });

  // Keyboard: undo / redo, cancel a selection, step through the moves.
  document.addEventListener('keydown', (e) => {
    const cur = ZRF.current;
    if (!cur || !cur.view) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.key === ' ' && e.target.tagName === 'BUTTON') return;     // the button's own click
    if (cur.setupMode) { if (e.key === 'Escape') { setupCancel(); e.preventDefault(); } return; }
    const ctrl = e.ctrlKey || e.metaKey;
    const k = e.key;
    if (ctrl && !e.altKey && (k === 'z' || k === 'Z') && !e.shiftKey) undo();
    else if (ctrl && !e.altKey && (k === 'y' || k === 'Y' || ((k === 'z' || k === 'Z') && e.shiftKey))) redo();
    else if (ctrl || e.altKey) return;
    else if (k === 'Escape') { if (cur.review !== null) reviewAt(Infinity); else cancelSelection(); }
    else if (/^[1-9]$/.test(k) && cur.choices && isPromotion(cur.choices) && cur.choices[Number(k) - 1]) playMove(cur.choices[Number(k) - 1]);
    else if (k === 'h' || k === 'H') hint();
    else if (k === ' ') playReplay();
    else if (k === 'ArrowLeft') reviewStep(-1);
    else if (k === 'ArrowRight') reviewStep(1);
    else if (k === 'Home') reviewAt(-1);
    else if (k === 'End') reviewAt(Infinity);
    else return;
    e.preventDefault();
  });

  // A zip can be dropped anywhere on the page.
  let dragDepth = 0;
  const hasFiles = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  document.addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; dragDepth++; document.body.classList.add('dragging'); });
  document.addEventListener('dragleave', (e) => { if (!hasFiles(e)) return; if (--dragDepth <= 0) { dragDepth = 0; document.body.classList.remove('dragging'); } });
  document.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
  document.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    dragDepth = 0;
    document.body.classList.remove('dragging');
    openZip(e.dataTransfer.files[0]);
  });

  ZRF.openZip = openZip;
  ZRF.loadRecord = loadRecord;
  ZRF.recordText = () => recordText();
  // For the test pages: start from a given position.
  ZRF.page = {
    setPosition(state) {
      const cur = ZRF.current;
      clearTimeout(cur.autoTimer);
      stopThinking();
      Object.assign(cur, { state, start: state, history: [], redo: [], moveLog: [], plies: [], review: null, selected: -1, choices: null,
        keys: [ZRF.game.positionKey(state)], resultFor: null, hint: null, analysis: null, flag: null });
      refresh();
    },
  };
})(window.ZRF = window.ZRF || {});
