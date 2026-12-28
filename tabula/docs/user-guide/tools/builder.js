// Cuts builder/builder.c into pieces for its chapter, at the lines "// == name": generated/builder-NAME.c.
'use strict';
const fs = require('fs'), path = require('path'), { guide, read } = require('./engine.js'), out = path.join(guide, 'generated');
const [head, ...rest] = read(path.join(guide, 'builder', 'builder.c')).split(/^\/\/ == /m), pieces = { head };
for (const r of rest) { const end = r.indexOf('\n'), name = r.slice(0, end).trim(); if (pieces[name]) throw new Error(`two pieces ${name}`); pieces[name] = r.slice(end + 1); }
for (const [name, text] of Object.entries(pieces)) fs.writeFileSync(path.join(out, `builder-${name}.c`), text.trim() + '\n');
// how much room each piece asks for on the page, so that short ones are not cut in two
fs.writeFileSync(path.join(out, 'builder-space.tex'), '\\newcommand{\\builderspace}[1]{\\csname space#1\\endcsname}\n' + Object.entries(pieces).map(([n, t]) => { const l = t.trim().split('\n').length; return `\\expandafter\\def\\csname space${n}\\endcsname{${l > 20 ? 9 : Math.ceil(l * .8) + 2}}`; }).join('\n') + '\n');
const chapters = fs.readdirSync(path.join(guide, 'chapters')).map(f => read(path.join(guide, 'chapters', f))).join('\n');
const shown = [...chapters.matchAll(/\\builder\{([^}]*)\}/g)].map(m => m[1]).filter(n => n !== '#1'), lost = Object.keys(pieces).filter(n => !shown.includes(n)), wrong = shown.filter(n => !pieces[n]);
console.log(`${shown.length} pieces of the builder; not shown: ${lost.join(' ') || 'none'}`); if (lost.length || wrong.length) { if (wrong.length) console.log('no such piece: ' + wrong); process.exitCode = 1; }
