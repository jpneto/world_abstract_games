// Runs every piece of Tabula in the chapters. See the comment in preamble.tex for the kinds.
//   node tools/check.js            all chapters
//   node tools/check.js 05         only the files whose name contains 05
'use strict';
const fs = require('fs'), path = require('path'), { T, lib, root, guide, read, open } = require('./engine.js'), positions = require('./positions.js');
const kinds = ['script', 'shortscript', 'clauses', 'actions', 'evals', 'excerpt', 'broken'], count = {}; let bad = 0;
const squeeze = t => t.replace(/;[^\n]*/g, '').replace(/\s+/g, ' ').trim();
const DEMO = positions.demo.src;
function play(src, name) {
  const s = new T.Session(src, lib.libs, name); if (s.now.result === null && !s.view().count) throw new Error('no legal moves');
  for (let i = 0; i < 40; i++) if (!s.random()) break;
  return s;
}
function frame(body) {
  const has = c => body.includes('(' + c);
  return `(game t ${has('board ') || /use \(?(wheel|ring)/.test(body) ? '' : '(board square (rect 3 3))'} ${has('state (at') || has('state (lines') ? '' : '(state (at (s sites)) empty)'} ${body}\n ${has('move') ? '' : '(move (place me empties))'} ${has('end ') ? '' : '(end none)'})`;
}
for (const f of fs.readdirSync(path.join(guide, 'chapters')).filter(f => f.endsWith('.tex') && (!process.argv[2] || f.includes(process.argv[2]))).sort()) {
  const text = read(path.join(guide, 'chapters', f)), re = new RegExp(`\\\\begin\\{(${kinds.join('|')})\\}(?:\\[([^\\]]*)\\])?(?:\\{([^\\n]*)\\})?\\n([\\s\\S]*?)\\\\end\\{\\1\\}`, 'g'); let m;
  while ((m = re.exec(text))) {
    const [, kind, option, arg, body] = m, line = text.slice(0, m.index).split('\n').length; count[kind] = (count[kind] || 0) + 1;
    const fail = e => { bad++; console.log(`${f}:${line} ${kind}: ${e}`); };
    try {
      if (/[^\x00-\x7f]/.test(body)) fail('only ASCII in code');
      for (const l of body.split('\n')) if (l.length > 92) fail('long line: ' + l);
      if (kind.endsWith('script')) { const names = [...body.matchAll(/^\(game (\S+)/gm)].map(x => x[1]); if (!names.length) throw new Error('no game'); for (const n of names) play((option && option.startsWith('with=') ? positions[option.slice(5)].src : '') + body, n); }
      else if (kind === 'clauses') play(frame(body), 't');
      else if (kind === 'actions') play(frame(`(state (passes) 0) (state (at (s sites)) (cond ((in? s (set (tuple 0 0) (tuple 1 0))) Black) ((= s (tuple 1 1)) White) (true empty))) (move ${body})`), 't');
      else if (kind === 'evals') {
        const p = positions[option || 'demo']; if (!p) throw new Error('no position ' + option);
        const { g, S, me } = open(p); let expr = '';
        for (const l of body.split('\n')) if (l.startsWith('=> ')) { const got = T.text(g.value(expr, S, me)); if (got !== l.slice(3).trim()) fail(`${expr.trim()} gives ${got}, not ${l.slice(3)}`); expr = ''; } else expr += l + '\n';
        if (squeeze(expr)) throw new Error('no result for ' + expr);
      } else if (kind === 'excerpt') {
        const file = squeeze(read(path.join(root, arg))); for (const part of body.split(/^\s*\.\.\.\s*$/m)) if (!file.includes(squeeze(part))) fail(`not in ${arg}: ${squeeze(part).slice(0, 90)}`);
      } else if (kind === 'broken') { let e = null; try { play(/^\(game/m.test(body) ? body : frame(body)); } catch (x) { e = x; } const want = arg.replace(/\\(.)/g, '$1'); if (!e) fail('was accepted'); else if (e.message !== want) fail(`says: ${e.message}`); }
    } catch (e) { fail(e.message + (e.pos ? ` (line ${e.pos.line} of the script)` : '')); }
  }
}
console.log(Object.entries(count).map(([k, n]) => `${n} ${k}`).join(', ') + `; ${bad} wrong`); process.exit(bad ? 1 : 0);
