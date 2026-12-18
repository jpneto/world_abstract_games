// Tests for T04 (path resolution). Run by opening tests/index.html.
ZRF.test('normalizePath', (eq) => {
  const n = ZRF.zip.normalizePath;
  eq(n('images\\Chess\\WKing.BMP'), 'images/chess/wking.bmp');
  eq(n('.\\images\\x.bmp'), 'images/x.bmp');
  eq(n('C:\\Zillions\\images\\x.bmp'), 'zillions/images/x.bmp');
  eq(n('images\\Chess\\..\\Shogi\\k.bmp'), 'images/shogi/k.bmp');
  eq(n('/images//x.bmp'), 'images/x.bmp');
});

function fakeEntries(paths) {
  const m = new Map();
  for (const p of paths) m.set(ZRF.zip.normalizePath(p), { name: p });
  return m;
}

ZRF.test('findEntry: exact, ignoring case and slashes', (eq) => {
  const e = fakeEntries(['Images/CHESS/WKing.BMP', 'Chess.zrf']);
  const r = ZRF.zip.findEntry(e, 'images\\Chess\\wking.bmp', 'Chess.zrf');
  eq(r.how, 'exact');
  eq(r.entry.name, 'Images/CHESS/WKing.BMP');
});

ZRF.test('findEntry: relative to the .zrf folder', (eq) => {
  const e = fakeEntries(['Games/Chess/Chess.zrf', 'Games/Chess/images/wking.bmp']);
  const r = ZRF.zip.findEntry(e, 'images\\wking.bmp', 'Games/Chess/Chess.zrf');
  eq(r.how, 'zrf-folder');
  eq(r.entry.name, 'Games/Chess/images/wking.bmp');
});

ZRF.test('findEntry: extra top-level folder', (eq) => {
  const e = fakeEntries(['MyChess/Chess.zrf', 'MyChess/images/Chess/wking.bmp']);
  const r = ZRF.zip.findEntry(e, 'images\\Chess\\wking.bmp');
  eq(r.how, 'suffix');
  eq(r.entry.name, 'MyChess/images/Chess/wking.bmp');
});

ZRF.test('findEntry: flattened zip, name only', (eq) => {
  const e = fakeEntries(['Chess.zrf', 'wking.bmp']);
  const r = ZRF.zip.findEntry(e, 'images\\Chess\\SHaag\\WKing.bmp', 'Chess.zrf');
  eq(r.how, 'name-only');
  eq(r.entry.name, 'wking.bmp');
});

ZRF.test('findEntry: two games in one zip pick their own images', (eq) => {
  const e = fakeEntries([
    'Chess/Chess.zrf', 'Chess/images/king.bmp',
    'Shogi/Shogi.zrf', 'Shogi/images/king.bmp',
  ]);
  eq(ZRF.zip.findEntry(e, 'images\\king.bmp', 'Shogi/Shogi.zrf').entry.name, 'Shogi/images/king.bmp');
  eq(ZRF.zip.findEntry(e, 'images\\king.bmp', 'Chess/Chess.zrf').entry.name, 'Chess/images/king.bmp');
  // Suffix rule with a deeper ref also prefers the right game:
  const e2 = fakeEntries(['A/x/images/p.bmp', 'B/x/images/p.bmp', 'B/game.zrf']);
  eq(ZRF.zip.findEntry(e2, 'images\\p.bmp', 'B/game.zrf').entry.name, 'B/x/images/p.bmp');
});

ZRF.test('findEntry: missing returns null', (eq) => {
  const e = fakeEntries(['Chess.zrf']);
  eq(ZRF.zip.findEntry(e, 'images\\nope.bmp', 'Chess.zrf'), null);
  eq(ZRF.zip.findEntry(e, '', 'Chess.zrf'), null);
});

ZRF.test('createResolver: caches and records missing and fuzzy matches', (eq) => {
  const e = fakeEntries(['Chess.zrf', 'images/a.bmp', 'b.bmp']);
  const r = ZRF.zip.createResolver(e, 'Chess.zrf');
  eq(r.resolve('images\\a.bmp').how, 'exact');
  eq(r.resolve('images\\b.bmp').how, 'name-only');
  eq(r.resolve('images\\c.bmp'), null);
  r.resolve('images\\c.bmp'); // cached: not recorded twice
  eq(r.missing, ['images\\c.bmp']);
  eq(r.fuzzy.length, 1);
});

ZRF.test('placeholderImage returns a canvas', (eq) => {
  const c = ZRF.zip.placeholderImage('King', 1, 40);
  eq(c.width, 40);
  eq(c.tagName, 'CANVAS');
});
