// Joins tabulac.c with everything that it needs into one file: the sources that it includes, and as arrays of bytes the common part of all
// compiled players, the libraries and the games.   node one_file.js runtime.wasm ../tabulac.c
'use strict';
const fs = require('fs'), path = require('path'), { libs, games } = require('../../engine/library.js');
const array = (name, bytes) => { let s = `static const unsigned char ${name}[] = {`; bytes.forEach((b, i) => { s += (i % 40 ? '' : '\n') + b + ','; }); return s.slice(0, -1) + '};\n'; };
const library = libs.filter(l => !(l[1] in games)).map(l => l[0]).join('\n'), all = Object.values(games).join('\n');
const data = array('runtime', fs.readFileSync(process.argv[2])) + array('library', Buffer.from(library + '\0')) + array('all_games', Buffer.from(all + '\0'));
const src = path.join(__dirname, 'tabulac.c'), seen = new Set(), DATA = 'tabulac_data.h';
const joined = file => fs.readFileSync(file, 'utf8').replace(/#pragma once\n/g, '').replace(/^#include "([^"]+)".*\n/gm, (line, name) => {
  const from = path.join(path.dirname(file), name), title = name === DATA ? 'build.sh: players/src/general.c built with -DCOMPILED, and the scripts in lib/ and games/' : path.relative(path.join(__dirname, '../..'), from); if (seen.has(from)) return ''; seen.add(from);
  return `// ---- from ${title} ----\n${name === DATA ? data : joined(from)}// ---- end of ${title} ----\n`; });
fs.writeFileSync(process.argv[3], joined(src).replace('\n//\n// How it works.', '\n//\n// This one file is made by compiler/build.sh from compiler/src/tabulac.c; change it there.\n//\n// How it works.'));
