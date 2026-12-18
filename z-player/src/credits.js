// Designer and programmer of a game, picked out of its texts (T33).
// ZRF has no fields for them: they appear in the history or description text
// ("Invented by Walter Zamkauskas", "Implemented by Joao Pedro Neto in 2002")
// or in the comments at the top of the file ("; ZRF by Jens Markmann",
// "; *** Copyright (c) 2000, Jeffrey Roy"). Only clear wordings are used;
// anything else gives nothing rather than a guess.
(function (ZRF) {
  'use strict';

  // A person's name: capitalised words and initials ("R. Wayne Schmittberger",
  // "J.P. Grossman", "Luis Bolaños Mures"), and lists of them.
  const WORD = "(?:(?:[A-Z]\\.){2,3}|[A-Z\\u00C0-\\u00DE][\\w'\\u2019\\u00C0-\\u00FF-]*\\.?)";
  const LINK = "(?:de|da|das|do|dos|van|von|der|den|le|la|du|di)";
  const NAME = WORD + '(?:[ \\t]+(?:' + WORD + '|' + LINK + '(?=[ \\t]+[A-Z])))*';
  const NAMES = NAME + '(?:(?:,[ \\t]*|[ \\t]+(?:and|&)[ \\t]+|,[ \\t]+and[ \\t]+)' + NAME + ')*';

  const designerRe = new RegExp('\\b(?:invented|designed|devised)((?:[ \\t]+and[ \\t]+(?:coded|programmed|implemented)[^.,;\\n]{0,30}?)?)' +
    '(?:[ \\t]+in[ \\t]+[^.,;\\n]{1,25}?)?[ \\t]+by[ \\t]+(' + NAMES + ')', 'i');
  const programmerRe = new RegExp('\\b(?:implemented|programmed|coded|implementation|zrf|rules file|conversion|converted)' +
    '(?:[ \\t]+[^.;\\n]{0,40}?)?[ \\t]+by[ \\t]+(' + NAMES + ')', 'i');
  const createdForZillionsRe = new RegExp('for Zillions[ \\t]+(?:was[ \\t]+)?(?:created|made|written)[ \\t]+by[ \\t]+(' + NAMES + ')', 'i');
  const copyrightRe = new RegExp('copyright[ \\t]*(?:\\(c\\)|\\u00A9)?[ \\t]*(?:[\\d][\\d ,\\-]*[ \\t]*)?(?:by[ \\t]+)?(' + NAMES + ')', 'i');

  // Names must start with a capital letter: the case-insensitive flag above
  // also lets lowercase words through, so they are checked here.
  function tidy(name) {
    if (!name) return '';
    let words = name.trim().split(/\s+/);
    const ok = [];
    for (const w of words) {
      if (ok.length && /[a-z\u00E0-\u00FF]{2,}\.$/.test(ok[ok.length - 1])) break;   // the sentence ended
      if (/^(?:January|February|March|April|May|June|July|August|September|October|November|December|In|On|At|For|From)\b/.test(w)) break;
      if (/^[a-z]/.test(w) &&!/^(?:and|&|de|da|das|do|dos|van|von|der|den|le|la|du|di)$/.test(w)) break;
      ok.push(w);
    }
    while (ok.length && /^(?:and|&|de|da|das|do|dos|van|von|der|den|le|la|du|di)$/.test(ok[ok.length - 1])) ok.pop();
    let s = ok.join(' ').replace(/,+$/, '').trim();
    // A full stop after a whole word ends the sentence; after an initial it is part of the name.
    if (/[a-z\u00E0-\u00FF]{2,}\.$/.test(s)) s = s.slice(0, -1);
    return /^[A-Z\u00C0-\u00DE]/.test(s) && s.length > 2 ? s : '';
  }

  // Text of a game: description, history and strategy, with the "\" line breaks.
  function gameText(model) {
    return [model.history, model.description, model.strategy].filter(Boolean).join('\n').replace(/\\/g, '\n');
  }

  // Comment lines at the top of the rules file.
  function headerComments(source) {
    const lines = String(source || '').split(/\r?\n/).slice(0, 60);
    return lines.filter((l) => /^\s*;/.test(l)).map((l) => l.replace(/^\s*;+\s*(?:\*+\s*)?/, '').replace(/\s*\*+\s*$/, '')).join('\n');
  }

  function find(model, source) {
    const text = gameText(model);
    const header = headerComments(source);
    let designer = '', programmer = '';
    for (const t of [text, header]) {
      const m = designerRe.exec(t);
      if (m && !designer) {
        designer = tidy(m[2]);
        if (designer && m[1] && !programmer) programmer = designer;   // "invented and coded by"
      }
    }
    for (const t of [text, header]) {
      if (programmer) break;
      const m = programmerRe.exec(t) || createdForZillionsRe.exec(t);
      if (m) programmer = tidy(m[1]);
    }
    // A copyright line at the top of the file names who wrote the file,
    // unless it is about the rules ("Rules Copyright 2001 Joao Pedro Neto").
    if (!programmer) {
      for (const line of header.split('\n')) {
        if (/rules\s+copyright/i.test(line)) continue;
        const m = copyrightRe.exec(line);
        if (m) { programmer = tidy(m[1]); if (programmer) break; }
      }
    }
    if (!designer) {
      const m = /rules\s+copyright\s*(?:\(c\)|\u00A9)?[\s\d,-]*(?:by\s+)?/i.exec(text + '\n' + header);
      if (m) {
        const rest = (text + '\n' + header).slice(m.index + m[0].length);
        const n = new RegExp('^(' + NAMES + ')').exec(rest);
        if (n) designer = tidy(n[1]);
      }
    }
    return { designer, programmer };
  }

  ZRF.credits = { find, headerComments };
})(window.ZRF = window.ZRF || {});
