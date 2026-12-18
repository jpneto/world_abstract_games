// ZRF parser: S-expressions, include, define-macro expansion, game/variant list (T06, T07, T09)
//
// Tree representation (kept deliberately plain):
//   list    -> JS Array of nodes, with .line (and .file) set on the array
//   symbol  -> JS string, e.g. 'piece', 'a1', 'n', '$1', 'empty?'
//   number  -> JS number, e.g. 24, -12
//   string  -> ZRF.parser.Str object { value, line }  (value is the raw text between the quotes)
ZRFModule('parser', function (ZRF) {
  'use strict';

  class Str {
    constructor(value, line) { this.value = value; this.line = line; }
  }

  class ZrfError extends Error {
    constructor(message, file, line) {
      super((file ? file + ':' : '') + (line ? line + ': ' : '') + message);
      this.file = file; this.line = line;
    }
  }

  const isList = Array.isArray;
  const isStr = (n) => n instanceof Str;
  const isSym = (n) => typeof n === 'string';
  const head = (n) => (isList(n) && isSym(n[0]) ? n[0] : null);

  // ---------------------------------------------------------------------------
  // T06: tokenizer + reader
  // ---------------------------------------------------------------------------

  // Parses ZRF text into an array of top-level nodes. Throws ZrfError on
  // unbalanced parentheses or an unterminated string.
  function parse(text, file) {
    const out = [];
    const stack = [];          // open lists
    let cur = out;
    let i = 0, line = 1;
    const n = text.length;

    while (i < n) {
      const c = text[i];
      if (c === '\n') { line++; i++; continue; }
      if (c === ' ' || c === '\t' || c === '\r' || c === '\f' || c === '\v') { i++; continue; }
      if (c === ';') {                                   // comment to end of line
        while (i < n && text[i] !== '\n') i++;
        continue;
      }
      if (c === '(') {
        const list = [];
        list.line = line;
        if (file) list.file = file;
        cur.push(list);
        stack.push(cur);
        cur = list;
        i++;
        continue;
      }
      if (c === ')') {
        if (!stack.length) throw new ZrfError('unexpected ")" with no matching "("', file, line);
        cur = stack.pop();
        i++;
        continue;
      }
      if (c === '"') {                                   // strings may span lines; no escapes
        const start = line;
        let j = i + 1;
        while (j < n && text[j] !== '"') { if (text[j] === '\n') line++; j++; }
        if (j >= n) throw new ZrfError('string never closed (missing ")', file, start);
        cur.push(new Str(text.slice(i + 1, j), start));
        i = j + 1;
        continue;
      }
      // atom: runs until whitespace, a parenthesis, a quote or a comment
      let j = i;
      while (j < n) {
        const d = text[j];
        if (d === '(' || d === ')' || d === '"' || d === ';' || d === ' ' || d === '\t' ||
            d === '\n' || d === '\r' || d === '\f' || d === '\v') break;
        j++;
      }
      const tok = text.slice(i, j);
      cur.push(/^[+-]?\d+$/.test(tok) ? parseInt(tok, 10) : tok);
      i = j;
    }
    if (stack.length) {
      throw new ZrfError('"(" opened here is never closed', file, cur.line);
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // include (runs before macros, like in Zillions)
  // ---------------------------------------------------------------------------

  // Replaces every (include "file") with the parsed contents of that file.
  // loadText(path) -> Promise<string|null>. Missing files become warnings.
  async function expandIncludes(nodes, loadText, warnings, depth) {
    depth = depth || 0;
    if (depth > 10) throw new ZrfError('include nested more than 10 levels deep (does a file include itself?)');
    const out = [];
    for (const node of nodes) {
      if (head(node) === 'include') {
        const arg = node[1];
        if (!isStr(arg)) { warnings.push(at(node, '(include ...) needs a file name in quotes')); continue; }
        const text = loadText ? await loadText(arg.value) : null;
        if (text == null) { warnings.push(at(node, 'included file not found: ' + arg.value)); continue; }
        const inner = parse(text, arg.value);
        out.push(...await expandIncludes(inner, loadText, warnings, depth + 1));
      } else if (isList(node)) {
        out.push(copyLoc(await expandIncludes(node, loadText, warnings, depth), node));
      } else {
        out.push(node);
      }
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // T07: define / macro expansion
  // ---------------------------------------------------------------------------

  const MAX_DEPTH = 200;

  // Collects (define name body...) anywhere in the tree, removes them, and
  // expands every (name arg...) call. A call is replaced by the macro body,
  // spliced into the enclosing list ("n $1 n" called as (m sw) gives "n sw n").
  // $1..$n are replaced by the arguments; a $k the call doesn't supply takes
  // the value from the enclosing macro call, if any. Macros may be used before
  // they are defined and may call other macros.
  // Returns { nodes, macros, warnings }.
  function expandMacros(nodes, warnings) {
    warnings = warnings || [];
    const macros = new Map();
    const withoutDefines = collectDefines(nodes, macros, warnings);

    const stats = { calls: 0 };
    const missingArgWarned = new Set();

    // `outer` holds the arguments of the macro call we are inside. Zillions
    // expands macros textually, so a $k that a call doesn't supply takes the
    // value of $k in the enclosing call. Checker Games relies on this:
    // (international-king-jump1 nw se ne sw) calls (international-king-work),
    // whose $1..$4 are nw se ne sw.
    function expandItems(items, depth, chain, outer) {
      const out = [];
      for (const item of items) {
        const name = head(item);
        if (name !== null && macros.has(name)) {
          if (depth > MAX_DEPTH) {
            throw new ZrfError('macro expansion too deep (recursive macro?): ' + chain.slice(-6).join(' > '), item.file, item.line);
          }
          stats.calls++;
          const m = macros.get(name);
          const own = item.slice(1);
          const args = own.slice();
          for (let k = own.length; k < outer.length; k++) args[k] = outer[k];
          const body = substitute(m.body, args, (k) => {
            const key = name + '$' + k;
            if (!missingArgWarned.has(key)) {
              missingArgWarned.add(key);
              warnings.push(at(item, 'macro "' + name + '" uses $' + k + ' but was called with ' + own.length + ' argument(s); $' + k + ' left empty'));
            }
          }, item);
          out.push(...expandItems(body, depth + 1, chain.concat(name), args));
        } else if (isList(item)) {
          out.push(copyLoc(expandItems(item, depth, chain, outer), item));
        } else {
          out.push(item);
        }
      }
      return out;
    }

    const expanded = expandItems(withoutDefines, 0, [], []);
    return { nodes: expanded, macros, warnings, macroCalls: stats.calls };
  }

  function collectDefines(items, macros, warnings) {
    const out = [];
    for (const item of items) {
      if (head(item) === 'define') {
        const name = item[1];
        if (!isSym(name)) { warnings.push(at(item, '(define ...) needs a macro name')); continue; }
        if (macros.has(name)) warnings.push(at(item, 'macro "' + name + '" defined twice; using the later one'));
        macros.set(name, { name, body: item.slice(2), line: item.line, file: item.file });
      } else if (isList(item)) {
        out.push(copyLoc(collectDefines(item, macros, warnings), item));
      } else {
        out.push(item);
      }
    }
    return out;
  }

  // Returns a copy of `body` (an array of nodes) with $k replaced by args[k-1].
  // A $k inside a string is replaced textually when the argument is a symbol,
  // number or string.
  function substitute(body, args, onMissing, callSite) {
    const out = [];
    for (const node of body) {
      if (isSym(node) && /^\$\d+$/.test(node)) {
        const k = parseInt(node.slice(1), 10);
        if (k >= 1 && k <= args.length && args[k - 1] !== undefined) out.push(clone(args[k - 1]));
        else onMissing(k);
      } else if (isSym(node) && /\$\d/.test(node)) {
        // $k inside a longer name is replaced as text, as Zillions does:
        // Dama's "$1$1" with $1 = w is the direction "ww".
        const text = node.replace(/\$(\d+)/g, (all, d) => {
          const k = parseInt(d, 10);
          const a = args[k - 1];
          if (a === undefined) { onMissing(k); return ''; }
          if (isList(a)) return P_toText(a);
          return isStr(a) ? a.value : String(a);
        });
        out.push(/^[+-]?\d+$/.test(text) ? parseInt(text, 10) : text);
      } else if (isList(node)) {
        const l = substitute(node, args, onMissing, callSite);
        l.line = callSite.line;                  // errors point at the call, which is what the author wrote
        if (callSite.file) l.file = callSite.file;
        out.push(l);
      } else if (isStr(node) && node.value.indexOf('$') >= 0) {
        out.push(new Str(node.value.replace(/\$(\d+)/g, (all, d) => {
          const a = args[parseInt(d, 10) - 1];
          if (a === undefined || isList(a)) return all;
          return isStr(a) ? a.value : String(a);
        }), node.line));
      } else {
        out.push(node);                         // symbols, numbers, strings are immutable here
      }
    }
    return out;
  }

  function P_toText(n) { return toText(n); }

  function clone(node) {
    if (!isList(node)) return node;
    return copyLoc(node.map(clone), node);
  }

  function copyLoc(arr, from) {
    if (from.line !== undefined) arr.line = from.line;
    if (from.file !== undefined) arr.file = from.file;
    return arr;
  }

  function at(node, msg) {
    return (node && node.line ? 'line ' + node.line + ': ' : '') + msg;
  }

  // ---------------------------------------------------------------------------
  // Whole pipeline
  // ---------------------------------------------------------------------------

  // Parses a ZRF file and expands includes and macros.
  //   options.file:        name used in error messages
  //   options.loadInclude: async (path) -> text|null, for (include "...")
  // Returns { nodes, games, version, macros, warnings, macroCalls }.
  async function load(text, options) {
    const opts = options || {};
    const warnings = [];
    let nodes = parse(text, opts.file);
    const version = findVersion(nodes);
    if (containsInclude(nodes)) nodes = await expandIncludes(nodes, opts.loadInclude, warnings);
    const res = expandMacros(nodes, warnings);
    return {
      nodes: res.nodes,
      games: listGames(res.nodes),
      version,
      macros: res.macros,
      warnings,
      macroCalls: res.macroCalls,
    };
  }

  function containsInclude(nodes) {
    for (const n of nodes) {
      if (head(n) === 'include') return true;
      if (isList(n) && containsInclude(n)) return true;
    }
    return false;
  }

  function findVersion(nodes) {
    for (const n of nodes) if (head(n) === 'version' && isStr(n[1])) return n[1].value;
    return null;
  }

  // Lists the (game ...) and (variant ...) sections in file order (T09).
  // Each entry: { index, kind, title, isDefault, isSeparator, node }.
  // If none is marked (default), the first one is the default.
  function listGames(nodes) {
    const games = [];
    for (const n of nodes) {
      const h = head(n);
      if (h !== 'game' && h !== 'variant') continue;
      const titleNode = find(n, 'title');
      const title = titleNode && isStr(titleNode[1]) ? titleNode[1].value.trim() : '(untitled ' + h + ')';
      games.push({
        index: games.length,
        kind: h,
        title,
        isDefault: !!find(n, 'default'),
        isSeparator: h === 'variant' && title === '-',
        node: n,
      });
    }
    if (games.length && !games.some((g) => g.isDefault)) {
      const first = games.find((g) => !g.isSeparator);
      if (first) first.isDefault = true;
    }
    return games;
  }

  // ---------------------------------------------------------------------------
  // Helpers for later stages
  // ---------------------------------------------------------------------------

  // First direct child list whose head is `key`, e.g. find(game, 'title').
  function find(list, key) {
    if (!isList(list)) return null;
    for (const n of list) if (head(n) === key) return n;
    return null;
  }

  // All direct child lists whose head is `key`, e.g. findAll(game, 'piece').
  function findAll(list, key) {
    return isList(list) ? list.filter((n) => head(n) === key) : [];
  }

  // Text of a string as Zillions displays it: line breaks inside the string
  // become spaces, a blank line or "\" becomes a line break, "`" becomes '"'.
  function displayText(s) {
    const raw = isStr(s) ? s.value : String(s);
    return raw
      .replace(/\r\n?/g, '\n')
      .split(/\n[ \t]*\n/)                       // blank line = paragraph break
      .map((p) => p.split('\n').map((l) => l.trim()).filter(Boolean).join(' '))
      .join('\n')
      .replace(/\\/g, '\n')
      .replace(/\n[ \t]+/g, '\n')
      .replace(/`/g, '"');
  }

  // Writes a tree back as ZRF text (for debugging and for converted games).
  function toText(node, indent) {
    indent = indent || '';
    if (isStr(node)) return '"' + node.value + '"';
    if (!isList(node)) return String(node);
    const parts = node.map((n) => toText(n, indent + '  '));
    const flat = '(' + parts.join(' ') + ')';
    if (flat.length + indent.length <= 100 && flat.indexOf('\n') < 0) return flat;
    return '(' + parts[0] + '\n' + parts.slice(1).map((p) => indent + '  ' + p).join('\n') + ')';
  }

  ZRF.parser = {
    Str, ZrfError,
    parse, expandIncludes, expandMacros, load, listGames,
    isList, isStr, isSym, head, find, findAll, displayText, toText,
  };
});
