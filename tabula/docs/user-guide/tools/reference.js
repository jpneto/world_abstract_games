// Makes generated/reference.tex from docs/reference.txt, the text of the Reference in the IDE, and copies the library.
'use strict';
const fs = require('fs'), path = require('path'), { T, lib, root, guide, read } = require('./engine.js');
const tex = s => s.replace(/[\\{}$&#^_%~]/g, c => ({ '\\': '\\textbackslash{}', '^': '\\textasciicircum{}', '~': '\\textasciitilde{}' }[c] || '\\' + c)).replace(/×/g, '\\(\\times\\)').replace(/←/g, '\\(\\leftarrow\\)').replace(/→/g, '\\(\\rightarrow\\)');
const ascii = s => s.replace(/×/g, 'x').replace(/[^\x00-\x7f]/g, c => { throw new Error('character ' + c + ' in code'); });
const code = s => `\\code{${tex(s)}}`;
// the words of the language, to set them as code in the running text
const { g } = lib.openGame('hex-11'), words = new Set([...g.defs.keys(), ...g.macros.keys(), ...Object.keys(g.funs), 'if', 'let', 'for', 'fold', 'close', 'as', 'under', 'after', 'put', 'do', 'pick', 'either', 'repeat', 'turn-to', 'game', 'module', 'board', 'state', 'turn-state', 'use', 'change', 'move', 'end', 'def', 'macro', 'first', 'setup', 'at', 'score', 'eliminate', 'rect', 'cut-rect', 'rhombus']);
const always = new Set([...words].filter(w => /[-?]/.test(w)).concat(['rect', 'cut-rect', 'orth', 'diag', 'opp', 'opps', 'nth', 'def', 'komi']));
function prose(s) {             // set lists such as (place me empties), labels and unmistakable names as code
  let out = '', i = 0;
  while (i < s.length) {
    const rest = s.slice(i), before = i ? s[i - 1] : ' ';
    if (rest[0] === '(') {
      let d = 0, j = 0; do { if (rest[j] === '(') d++; if (rest[j] === ')') d--; j++; } while (d && j < rest.length);
      const l = rest.slice(0, j), head = l.slice(1).split(/[\s()]/)[0];
      if (!d && (words.has(head) || /^[a-z-]+\??$/.test(head) && /^\((\S+ )?[a-z-]+\)$/.test(l) && ['mutator', 'piece'].includes(head))) { out += code(l); i += j; continue; }
    }
    const m = /^(:[a-z][a-z-]*|[a-z][a-z-]*\??)/.exec(rest);
    if (m && /[\s(]/.test(before)) { out += m[0][0] === ':' || always.has(m[0]) ? code(m[0]) : tex(m[0]); i += m[0].length; continue; }
    out += tex(rest[0]); i++;
  }
  return out;
}
const index = syntax => {
  const names = new Set(); for (const f of syntax.split(/ {3,}/)) { const m = /^\(?(\S+?)\)?$/.exec(f.split(' ')[0]); if (m) names.add(m[1]);
    const u = /^\((?:use|def|change) \(?([^\s()]+)/.exec(f); if (u && u[1] !== 'module' && u[1] !== 'name' && u[1] !== 'state-name') names.add(u[1]); const t = /^[a-z-]+ {1,2}\(([a-z-]+)/.exec(f); if (t) names.add(t[1]); }
  return [...names].filter(n => /^[:a-z<>=!+*?-][^A-Z]*$/.test(n) && !/^\d/.test(n)).map(n => { const q = n.replace(/[!@|"]/g, '"$&'); return `\\ix{${q}}`; }).join('');
};
let text = read(path.join(root, 'docs', 'reference.txt')).split('\n'), out = [], entries = 0;
const lost = text.findIndex(l => l.startsWith('Hexagons in the shape of a Hex board'));
if (lost > 0 && !text[lost - 1].startsWith('@ ')) text.splice(lost, 0, '@ hex   (rhombus n)');      // its heading is missing in the source
let block = []; const flush = () => { if (block.length) { out.push('\\begin{refcode}', ...block, '\\end{refcode}'); block = []; } };
let kind = null, keys = false;
for (const l of text) {
  const tag = l.slice(0, 2), rest = l.slice(2);
  if ('>!+*='.includes(tag[0]) && tag[1] === ' ') { block.push((tag === '= ' ? '=> ' : '') + ascii(rest)); continue; }
  if (!l.trim()) { if (kind === 'code' && block.length) flush(); continue; }
  flush();
  if (tag === '# ') { const [name, intro] = rest.split(' | '); keys = name === 'Keys'; out.push('', `\\section{${tex(name)}}`, prose(intro)); }
  else if (tag === '@ ') { entries++; const forms = rest.split(/ {3,}/); out.push('', (keys || /^(your own|:any-word)/.test(rest) ? '' : index(rest)) + `\\refhead{${forms.map(tex).join('\\quad ')}}`); }
  else out.push(prose(l));
}
flush();
fs.mkdirSync(path.join(guide, 'generated'), { recursive: true });
fs.writeFileSync(path.join(guide, 'generated', 'reference.tex'), '% made by tools/reference.js from docs/reference.txt\n' + out.join('\n') + '\n');
for (const n of ['prelude', 'boards', 'modules', 'mutators']) fs.copyFileSync(path.join(root, 'lib', n + '.tbl'), path.join(guide, 'generated', n + '.tbl'));
// the games of Part II, whole
for (const n of ['territory/oust', 'territory/product', 'territory/trike', 'territory/tumbleweed', 'movement/epaminondas', 'connection/lines-of-action', 'territory/bluestone', 'movement/chess']) fs.copyFileSync(path.join(root, 'games', n + '.tbl'), path.join(guide, 'generated', path.basename(n) + '.tbl'));
for (const n of ['accumulation', 'outbound', 'agros']) fs.copyFileSync(path.join(guide, 'games', n + '.tbl'), path.join(guide, 'generated', n + '.tbl'));
// Is everything taught as well as listed? Names of the prelude, the modules and the Reference must appear in the chapters.
const chapters = fs.readdirSync(path.join(guide, 'chapters')).filter(f => /^\d/.test(f)).map(f => read(path.join(guide, 'chapters', f))).join('\n').replace(/\\([_&#%])/g, '$1');
const need = new Set(); for (const n of ['prelude', 'modules', 'mutators']) for (const f of T.read(read(path.join(root, 'lib', n + '.tbl')))) { const visit = b => { if (Array.isArray(b) && b[0] instanceof T.Tup === false && ['def', 'macro', 'module'].includes(b[0].name)) { need.add((Array.isArray(b[1]) ? b[1][0] : b[1]).name); b.slice(2).forEach(visit); } }; visit(f); }
for (const m of out.join('\n').matchAll(/\\ix\{([^}]*)\}/g)) need.add(m[1].replace(/"/g, ''));
const has = n => new RegExp(`(^|[^a-z0-9?:-])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9?-])`).test(chapters);
console.log(`${entries} entries of the Reference; not in the chapters: ${[...need].filter(n => !has(n)).join(' ') || 'none'}`);
