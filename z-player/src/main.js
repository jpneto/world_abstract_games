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
    if (ZRF.axiom && ZRF.axiom.isAxiom(model)) {
      // Rules written for the Axiom plug-in: run its ForthScript files
      const plugin = model.engine.find((x) => x && x.trim());
      try {
        const files = await ZRF.axiom.collectFiles(cur.entries, zrf.path, plugin);
        engine = ZRF.axiom.createEngine(model, board, files, g.title);
        axiom = { files: [...files], title: g.title };
        model.rulesInEngine = false;
        model.axiomFiles = engine.files;
      } catch (e) {
        model.axiomError = e.message;
        showProblem({ title: 'The Axiom rules of “' + g.title + '” could not be loaded', message: e.message,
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
    Object.assign(cur, { title: g.title, kind: g.kind, parsed, model, board, engine, view, roles: defaultRoles(model) });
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
  function newGame() {
    const cur = ZRF.current;
    clearTimeout(cur.autoTimer);
    stopThinking();
    cur.gameId = ++gameCounter;
    const state = ZRF.game.initialState(cur.model, cur.board, cur.engine);
    Object.assign(cur, {
      state, start: state, selected: -1, history: [], redo: [], moveLog: [], review: null,
      keys: [ZRF.game.positionKey(state)], choices: null, resultFor: null, resultHidden: null, lastThink: null,
    });
    refresh();
  }

  const isComputer = (role) => role in ZRF.ai.LEVELS;

  function stopThinking() {
    const cur = ZRF.current;
    if (cur.ai) cur.ai.cancel();
    cur.thinkingFor = null;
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
      roles.append(label, sel);
    }

    // Info: the game's own texts and the technical details
    const info = $('gameinfo');
    info.innerHTML = '';
    for (const t of [model.description, model.history, model.strategy]) {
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
    cur.legal = cur.result ? [] : engine.legalMoves(state);
    if (state.partial) cur.selected = state.partial.pos;
    render();
    if (!cur.result) scheduleAuto(engine.currentTurn(state));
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
    if (over) {
      ti.textContent = 'Game over: ' + resultText(cur.result);
    } else {
      const icon = sideIcon(turn.movesFor, state);
      if (icon) ti.appendChild(icon);
      const span = document.createElement('span');
      span.textContent = turn.player + (turn.movesFor !== turn.player ? ' (moving ' + turn.movesFor + ')' : '') + ' to move' +
        (isComputer(role) ? ' – computer thinking…' : role === 'random' ? ' – rolling…' : '') +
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
    $('undo').disabled = !cur.history.length;
    $('redo').disabled = !cur.redo.length;

    // Move list; while reviewing, the position shown is marked
    const ml = $('movelist');
    ml.innerHTML = '';
    cur.moveLog.forEach((e, i) => {
      const li = document.createElement('li');
      li.textContent = e.text;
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
    if (!cur.legal.length) return;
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
      later(() => pass, AUTO_DELAY);
    } else if (role === 'random') {
      later(() => ZRF.ai.randomMove(cur.engine, cur.state), AUTO_DELAY);
    } else if (isComputer(role) && cur.thinkingFor !== state) {
      cur.thinkingFor = state;
      const started = Date.now();
      // Recent positions, so the computer knows which moves would repeat one
      const history = cur.history.slice(-60).map((h) => h.state);
      cur.ai.think(state, { level: role, history }).then((r) => {
        if (stale() || cur.thinkingFor !== state || cur.state !== state || !r) return;
        cur.thinkingFor = null;
        if (!isHelper(cur.model, turn.player)) cur.lastThink = Object.assign({ player: turn.player }, r);
        // Keep a short pause so people can follow fast replies.
        later(() => r.move, Math.max(0, AUTO_DELAY - (Date.now() - started)));
      }).catch((err) => {
        if (stale()) return;
        console.error(err);
        cur.thinkingFor = null;
        status('The computer player failed: ' + err.message, true);
      });
    }
  }

  const keyOf = (m) => ZRF.moves.keyMovement(m);

  function onBoardClick(pos) {
    const cur = ZRF.current;
    // While looking at an earlier position, a click comes back to the game.
    if (cur.review !== null) { cur.review = null; render(); return; }
    const turn = cur.engine.currentTurn(cur.state);
    if (cur.result || cur.roles[turn.player] !== 'human') return;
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
    return { state: cur.state, log: cur.moveLog.slice(), keys: cur.keys.slice(), start: cur.start };
  }

  function restore(snap) {
    const cur = ZRF.current;
    cur.state = snap.state;
    cur.moveLog = snap.log;
    cur.keys = snap.keys;
    cur.start = snap.start;
    cur.selected = cur.state.partial ? cur.state.partial.pos : -1;
    cur.choices = null;
  }

  // Each line of the move list keeps the position after it, for reviewing.
  function playMove(move, byComputer) {
    const cur = ZRF.current;
    if (!byComputer) { stopThinking(); cur.review = null; }
    const desc = cur.engine.describe(move, cur.state);
    const who = cur.engine.currentTurn(cur.state).player;
    cur.history.push(snapshot());
    cur.redo = [];
    const continuing = cur.state.partial && cur.moveLog.length;
    const after = ZRF.game.play(cur.engine, cur.state, move);
    const log = cur.moveLog;
    const last = log.length - 1;
    // Helper players' moves are bookkeeping, so they are left out of the list.
    if (isHelper(cur.model, who)) {
      if (log.length) log[last] = { text: log[last].text, after };
      else cur.start = after;
    } else if (continuing) {
      // A chain of partial moves (e.g. a multiple jump) is one line in the move list.
      log[last] = { text: log[last].text + ', ' + desc.replace(/^\S+ /, ''), after };
    } else {
      log.push({ text: who + ': ' + desc, after });
    }
    cur.state = after;
    if (!cur.state.partial) cur.keys.push(ZRF.game.positionKey(cur.state));
    cur.selected = cur.state.partial ? cur.state.partial.pos : -1;
    cur.choices = null;
    refresh();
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
    const state = shownState();
    const info = $('posinfo');
    if (cur.review !== null) {
      info.textContent = '';
      view.draw(state, state.lastTo >= 0 ? { lastMove: { from: state.lastFrom, to: state.lastTo } } : {});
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
    // The last move stays marked whatever the Highlights switch says
    if (state.lastTo >= 0 && selected < 0) marks.lastMove = { from: state.lastFrom, to: state.lastTo };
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
    try { clearProblem(); await showGame(e.target.value); } catch (err) {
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
  $('pieceset').addEventListener('click', withView((v) => { v.pieceSet = (v.pieceSet + 1) % v.pieceSetCount; render(); }));
  $('newgame').addEventListener('click', () => newGame());
  $('undo').addEventListener('click', () => undo());
  $('redo').addEventListener('click', () => redo());
  $('pass').addEventListener('click', () => { const cur = ZRF.current; const m = cur.legal.find((x) => x.pass); if (m) playMove(m); });

  // Keyboard: undo / redo, cancel a selection, step through the moves.
  document.addEventListener('keydown', (e) => {
    const cur = ZRF.current;
    if (!cur || !cur.view) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const k = e.key;
    if (ctrl && !e.altKey && (k === 'z' || k === 'Z') && !e.shiftKey) undo();
    else if (ctrl && !e.altKey && (k === 'y' || k === 'Y' || ((k === 'z' || k === 'Z') && e.shiftKey))) redo();
    else if (ctrl || e.altKey) return;
    else if (k === 'Escape') { if (cur.review !== null) reviewAt(Infinity); else cancelSelection(); }
    else if (/^[1-9]$/.test(k) && cur.choices && isPromotion(cur.choices) && cur.choices[Number(k) - 1]) playMove(cur.choices[Number(k) - 1]);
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
  // For the test pages: start from a given position.
  ZRF.page = {
    setPosition(state) {
      const cur = ZRF.current;
      clearTimeout(cur.autoTimer);
      stopThinking();
      Object.assign(cur, { state, start: state, history: [], redo: [], moveLog: [], review: null, selected: -1, choices: null,
        keys: [ZRF.game.positionKey(state)], resultFor: null });
      refresh();
    },
  };
})(window.ZRF = window.ZRF || {});
