// Tests for T06/T07/T09 (parser, macros, game list).
(function () {
  const P = ZRF.parser;
  // Compact form of a tree for comparisons: strings as "\"...\"".
  const show = (nodes) => nodes.map((n) => P.toText(n)).join(' ');
  const expand = (text) => P.expandMacros(P.parse(text));

  ZRF.test('parse: atoms, numbers, strings, nesting, comments', (eq) => {
    const t = P.parse('; header\n(game (title "Hex") ; comment ( not code\n (dims ("a/b" (24 -12))))');
    eq(t.length, 1);
    eq(P.head(t[0]), 'game');
    eq(t[0][1][1] instanceof P.Str, true);
    eq(t[0][1][1].value, 'Hex');
    eq(t[0][2][1][0].value, 'a/b');
    eq(t[0][2][1][1], [24, -12]);
    eq(t[0][2].line, 3);
  });

  ZRF.test('parse: symbols with punctuation stay whole', (eq) => {
    eq(P.parse('(verify empty?) add-copy-partial a10 $1 not-in-zone? 1/2'),
      [['verify', 'empty?'], 'add-copy-partial', 'a10', '$1', 'not-in-zone?', '1/2']);
  });

  ZRF.test('parse: multi-line strings keep their text; ; inside a string is not a comment', (eq) => {
    const t = P.parse('(description "line 1\r\nline 2; not a comment\r\n\r\npara\\next `q`")');
    const s = t[0][1];
    eq(s.value.indexOf('; not a comment') > 0, true);
    eq(P.displayText(s), 'line 1 line 2; not a comment\npara\nnext "q"');
    eq(P.displayText(new P.Str('a.\\  b')), 'a.\nb');
  });

  ZRF.test('parse: errors give the line', (eq) => {
    const err = (text) => { try { P.parse(text, 'x.zrf'); return 'no error'; } catch (e) { return e.message; } };
    eq(err('(game\n (title "x")\n'), 'x.zrf:1: "(" opened here is never closed');
    eq(err('(a)\n)'), 'x.zrf:2: unexpected ")" with no matching "("');
    eq(err('(title\n "abc)'), 'x.zrf:2: string never closed (missing ")');
  });

  ZRF.test('macros: example from the reference (spliced, $1/$2)', (eq) => {
    const r = expand('(define blah n $1 n $1 $2) (moves ((blah sw se) add))');
    eq(show(r.nodes), '(moves (n sw n sw se add))');
  });

  ZRF.test('macros: splice into the enclosing list', (eq) => {
    const r = expand('(define blah n $1 n $1 $2) (x (blah sw se) add)');
    eq(show(r.nodes), '(x n sw n sw se add)');
  });

  ZRF.test('macros: slide example from the reference', (eq) => {
    const r = expand('(define slide (while (empty? $1) $1) ) (moves ( (slide n) add) ( (slide s) add))');
    eq(show(r.nodes), '(moves ((while (empty? n) n) add) ((while (empty? s) s) add))');
  });

  ZRF.test('macros: used before defined, nested calls, multi-item bodies', (eq) => {
    const r = expand(
      '(game (common-pieces) (large-board))\n' +
      '(define common-pieces (piece (name a) (moves (step n))) (piece (name b)))\n' +
      '(define step ($1 (verify empty?) add))\n' +
      '(define large-board (board (image "b.bmp")))');
    eq(show(r.nodes),
      '(game (piece (name a) (moves (n (verify empty?) add))) (piece (name b)) (board (image "b.bmp")))');
    eq(r.macros.size, 3);
  });

  ZRF.test('macros: argument can be a list or another macro call', (eq) => {
    const r = expand('(define twice $1 $1) (define go (to $1)) (m (twice (go e)))');
    eq(show(r.nodes), '(m (to e) (to e))');
  });

  ZRF.test('macros: argument used as a call head', (eq) => {
    const r = expand('(define call ($1 $2)) (define fwd (go $1)) (x (call fwd n))');
    eq(show(r.nodes), '(x (go n))');
  });

  ZRF.test('macros: $n in strings, missing args warn', (eq) => {
    const r = expand('(define img (image $1 "images/$2.bmp" $3)) (piece (img White king))');
    eq(show(r.nodes), '(piece (image White "images/king.bmp"))');
    eq(r.warnings.length, 1);
    eq(r.warnings[0].indexOf('$3') > 0, true);
  });

  ZRF.test('macros: missing arguments come from the enclosing call (Checker Games)', (eq) => {
    const r = expand('(define work $1 (go $2)) (define jump (x (work) $3)) (m (jump nw se ne))');
    eq(show(r.nodes), '(m (x nw (go se) ne))');
    eq(r.warnings, []);
    // a call's own arguments win over the enclosing ones
    const r2 = expand('(define work $1 $2) (define jump ((work e) $1)) (m (jump nw se))');
    eq(show(r2.nodes), '(m (e se nw))');
  });

  ZRF.test('macros: $n inside a longer name is replaced as text (Dama)', (eq) => {
    const r = expand('(define jump ($1$1 (verify (empty? $1$1)) $1-step 1$2)) (m (jump w 0))');
    eq(show(r.nodes), '(m (ww (verify (empty? ww)) w-step 10))');
    eq(typeof r.nodes[0][1][3], 'number');            // "1" + "0" becomes the number 10
  });

  ZRF.test('macros: recursion is stopped with a clear error', (eq) => {
    let msg = '';
    try { expand('(define loop (loop)) (x (loop))'); } catch (e) { msg = e.message; }
    eq(msg.indexOf('recursive macro') > 0, true);
  });

  ZRF.test('macros: defines nested inside a game are collected too', (eq) => {
    const r = expand('(game (define d (dir $1)) (title "t") (d n))');
    eq(show(r.nodes), '(game (title "t") (dir n))');
  });

  ZRF.test('include: inserted before macros', async (eq) => {
    const files = { 'lib.txt': '(define step ($1 add))' };
    const r = await P.load('(include "lib.txt") (moves (step n))', { loadInclude: async (p) => files[p] || null });
    eq(show(r.nodes), '(moves (n add))');
    const r2 = await P.load('(include "nope.txt") (x)', { loadInclude: async () => null });
    eq(r2.warnings, ['line 1: included file not found: nope.txt']);
  });

  ZRF.test('games: titles, default, separators', async (eq) => {
    const r = await P.load('(version "2.0") (game (title "A")) (variant (title "-")) (variant (title "B") (default))');
    eq(r.version, '2.0');
    eq(r.games.map((g) => [g.kind, g.title, g.isDefault, g.isSeparator]),
      [['game', 'A', false, false], ['variant', '-', false, true], ['variant', 'B', true, false]]);
    const r2 = await P.load('(game (title "A")) (variant (title "B"))');
    eq(r2.games[0].isDefault, true);
  });
})();
