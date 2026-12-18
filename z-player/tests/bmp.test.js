// Tests for T05 (BMP decoding). Builds tiny BMPs in memory, so no files are needed.

// Builds a BMP: header + optional palette + pixel bytes.
function makeBmp({ width, height, bpp, compression = 0, palette = [], pixels }) {
  const palBytes = palette.length * 4;
  const offset = 14 + 40 + palBytes;
  const buf = new Uint8Array(offset + pixels.length);
  const v = new DataView(buf.buffer);
  buf[0] = 0x42; buf[1] = 0x4d;
  v.setUint32(2, buf.length, true);
  v.setUint32(10, offset, true);
  v.setUint32(14, 40, true);
  v.setInt32(18, width, true);
  v.setInt32(22, height, true);
  v.setUint16(26, 1, true);
  v.setUint16(28, bpp, true);
  v.setUint32(30, compression, true);
  v.setUint32(46, palette.length, true);
  palette.forEach(([r, g, b], i) => { buf[54 + i * 4] = b; buf[55 + i * 4] = g; buf[56 + i * 4] = r; });
  buf.set(pixels, offset);
  return buf;
}

// RGBA of pixel (x, y), y counted from the top of the picture.
function px(img, x, y) {
  const i = (y * img.width + x) * 4;
  return Array.from(img.data.slice(i, i + 4));
}

ZRF.test('bmp: 24-bit, bottom-up rows, row padding', (eq) => {
  // 2x2: bottom row red, green-key; top row blue, white. Rows padded to 8 bytes.
  const bmp = makeBmp({ width: 2, height: 2, bpp: 24, pixels: [
    0, 0, 255,  0, 255, 0,  0, 0,         // bottom row (stored first): red, pure green
    255, 0, 0,  255, 255, 255,  0, 0,     // top row: blue, white
  ] });
  const img = ZRF.bmp.decode(bmp);
  eq([img.width, img.height], [2, 2]);
  eq(px(img, 0, 0), [0, 0, 255, 255]);   // top-left blue
  eq(px(img, 1, 0), [255, 255, 255, 255]);
  eq(px(img, 0, 1), [255, 0, 0, 255]);   // bottom-left red
  eq(px(img, 1, 1)[3], 0);               // pure green is transparent
});

ZRF.test('bmp: transparency can be turned off', (eq) => {
  const bmp = makeBmp({ width: 1, height: 1, bpp: 24, pixels: [0, 255, 0, 0] });
  eq(px(ZRF.bmp.decode(bmp, { transparent: null }), 0, 0), [0, 255, 0, 255]);
});

ZRF.test('bmp: 4-bit palette', (eq) => {
  const bmp = makeBmp({ width: 3, height: 1, bpp: 4, palette: [[0, 0, 0], [255, 255, 255], [0, 255, 0]],
    pixels: [0x12, 0x00, 0, 0] });      // pixels 1, 2, 0
  const img = ZRF.bmp.decode(bmp);
  eq(px(img, 0, 0), [255, 255, 255, 255]);
  eq(px(img, 1, 0)[3], 0);
  eq(px(img, 2, 0), [0, 0, 0, 255]);
});

ZRF.test('bmp: 1-bit palette', (eq) => {
  const bmp = makeBmp({ width: 3, height: 1, bpp: 1, palette: [[0, 0, 0], [255, 0, 0]],
    pixels: [0b10100000, 0, 0, 0] });
  const img = ZRF.bmp.decode(bmp);
  eq([px(img, 0, 0)[0], px(img, 1, 0)[0], px(img, 2, 0)[0]], [255, 0, 255]);
});

ZRF.test('bmp: RLE8 with absolute run and end codes', (eq) => {
  const pal = [[0, 0, 0], [255, 0, 0], [0, 0, 255]];
  const bmp = makeBmp({ width: 4, height: 2, bpp: 8, compression: 1, palette: pal, pixels: [
    4, 1,            // bottom row: 4 x red
    0, 0,            // end of line
    0, 3, 2, 1, 2, 0, // top row: absolute run blue, red, blue (+1 pad byte)
    0, 1,            // end of bitmap
  ] });
  const img = ZRF.bmp.decode(bmp);
  eq(px(img, 0, 1), [255, 0, 0, 255]);
  eq(px(img, 3, 1), [255, 0, 0, 255]);
  eq(px(img, 0, 0), [0, 0, 255, 255]);
  eq(px(img, 1, 0), [255, 0, 0, 255]);
  eq(px(img, 3, 0)[3], 0);               // never painted: transparent
});

ZRF.test('bmp: RLE4 run alternates two colours', (eq) => {
  const pal = [[0, 0, 0], [255, 255, 255]];
  const bmp = makeBmp({ width: 4, height: 1, bpp: 4, compression: 2, palette: pal,
    pixels: [4, 0x10, 0, 1] });        // 4 pixels alternating 1, 0
  const img = ZRF.bmp.decode(bmp);
  eq([px(img, 0, 0)[0], px(img, 1, 0)[0], px(img, 2, 0)[0], px(img, 3, 0)[0]], [255, 0, 255, 0]);
});

ZRF.test('bmp: rejects non-BMP data', (eq) => {
  let msg = '';
  try { ZRF.bmp.decode(new Uint8Array(40)); } catch (e) { msg = e.message; }
  eq(msg, 'Not a BMP file');
});
