// Tests for the modern pieces that stand in for Zillions' default pictures.
(function () {
  const S = ZRF.svgPieces;

  ZRF.test('pieces: lookup by the path a game writes', (eq) => {
    eq(S.lookup('images\\Chess\\WQueen.bmp').p, 'queen');
    eq(S.lookup('Images\\chess\\SHaag\\BKnight.bmp').c, '#2a2a2a');
    eq(S.lookup('images\\Go-Moku\\GoStoneW25.bmp').k, 'stone');
    eq(S.lookup('Chess\\wking.bmp').p, 'king');                     // without the images folder
    eq(S.lookup('images\\MyGame\\piece.bmp'), null);
  });

  ZRF.test('pieces: meanings of a few typical files', (eq) => {
    const pick = (p) => { const s = S.lookup(p); return [s.k, s.t || s.p || s.s || '', !!s.f, s.w + 'x' + s.h].join(' '); };
    eq(pick('images\\Shogi\\RookPFlip.bmp'), 'shogi 龍 true 39x42');
    eq(pick('images\\Chinese_Chess\\RGeneral.bmp'), 'xiangqi 帥 false 42x42');
    eq(pick('images\\Chess\\BDownKnight.bmp'), 'chess knight true 30x46');
    eq(pick('images\\Chess\\Chess8x8.bmp'), 'board checker false 402x402');
    eq(pick('images\\Morris\\9_Mens_Morris.bmp'), 'board lines false 434x434');
    eq(S.lookup('images\\Checkers\\CHKRRK.BMP').K, 1);
  });

  ZRF.test('pieces: every manifest entry draws as SVG', (eq) => {
    let bad = [];
    for (const [path, spec] of Object.entries(ZRF.defaultImages)) {
      if (spec.k === 'board') continue;
      const text = S.svg(spec);
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
      if (doc.querySelector('parsererror') || !text.startsWith('<svg')) bad.push(path);
    }
    eq(bad, []);
  });

  ZRF.test('pieces: drawn at 4x with the original size kept', async (eq) => {
    const c = await S.canvas(S.lookup('images\\Chess\\WQueen.bmp'));
    eq([c.width, c.height, c.logicalWidth, c.logicalHeight], [124, 184, 31, 46]);
  });
})();
