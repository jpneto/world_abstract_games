// BMP decoding (T05)
// Browsers can show BMPs in <img>, but they can't make the "key" colour
// transparent and some can't handle the RLE-compressed BMPs that old ZRF
// games use, so we decode them ourselves into RGBA pixels.
//
// Supports: 1/4/8-bit palettes, 16/24/32-bit, RLE8, RLE4, BITFIELDS,
// bottom-up and top-down rows, Windows (40/52/56/108/124-byte) and OS/2 (12-byte) headers.
(function (ZRF) {
  'use strict';

  // Zillions draws pure green (0,255,0) as transparent in piece and board images.
  const DEFAULT_KEY = [0, 255, 0];

  // Decodes BMP bytes. Returns { width, height, data: Uint8ClampedArray (RGBA) }.
  // options.transparent: [r,g,b] key colour, or null to keep every pixel opaque.
  function decode(bytes, options) {
    const opts = options || {};
    const key = opts.transparent === undefined ? DEFAULT_KEY : opts.transparent;
    const buf = bytes instanceof ArrayBuffer ? bytes : bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    const v = new DataView(buf);
    const u8 = new Uint8Array(buf);

    if (v.byteLength < 26 || u8[0] !== 0x42 || u8[1] !== 0x4d) throw new Error('Not a BMP file');
    const dataOffset = v.getUint32(10, true);
    const headerSize = v.getUint32(14, true);

    let width, height, bpp, compression = 0, colorsUsed = 0, masks = null, paletteEntrySize = 4;
    if (headerSize === 12) {                       // OS/2 BITMAPCOREHEADER
      width = v.getUint16(18, true);
      height = v.getInt16(20, true);
      bpp = v.getUint16(24, true);
      paletteEntrySize = 3;
    } else if (headerSize >= 40) {                 // BITMAPINFOHEADER and later
      width = v.getInt32(18, true);
      height = v.getInt32(22, true);
      bpp = v.getUint16(28, true);
      compression = v.getUint32(30, true);
      colorsUsed = v.getUint32(46, true);
      if (compression === 3 || compression === 6) {  // BITFIELDS / ALPHABITFIELDS
        const mOff = headerSize >= 52 ? 54 : 14 + headerSize; // masks inside V2+ header, else right after it
        masks = [v.getUint32(mOff, true), v.getUint32(mOff + 4, true), v.getUint32(mOff + 8, true),
                 (headerSize >= 56 || compression === 6) ? v.getUint32(mOff + 12, true) : 0];
      }
    } else {
      throw new Error('Unsupported BMP header size ' + headerSize);
    }

    const topDown = height < 0;
    height = Math.abs(height);
    if (width <= 0 || height <= 0 || width > 16384 || height > 16384) throw new Error('Bad BMP size ' + width + 'x' + height);

    // Palette
    let palette = null;
    if (bpp <= 8) {
      const n = colorsUsed || (1 << bpp);
      let pOff = 14 + headerSize;
      if (headerSize === 40 && compression === 3) pOff += 12;
      palette = new Array(n);
      for (let i = 0; i < n; i++) {
        const o = pOff + i * paletteEntrySize;
        palette[i] = o + 2 < u8.length ? [u8[o + 2], u8[o + 1], u8[o]] : [0, 0, 0];
      }
    }

    const out = new Uint8ClampedArray(width * height * 4);
    const setPixel = (x, y, r, g, b, a) => {
      if (x < 0 || x >= width || y < 0 || y >= height) return;
      const row = topDown ? y : height - 1 - y;    // y counts rows as stored in the file
      const i = (row * width + x) * 4;
      out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = a;
    };
    const setIndex = (x, y, idx) => {
      const c = palette[idx] || [0, 0, 0];
      setPixel(x, y, c[0], c[1], c[2], 255);
    };

    if (compression === 1 || compression === 2) {
      decodeRLE(u8, dataOffset, width, height, compression === 2, setIndex, (x, y) => setPixel(x, y, 0, 0, 0, 0));
    } else if (compression === 0 || compression === 3 || compression === 6) {
      const stride = Math.floor((width * bpp + 31) / 32) * 4;
      const maskInfo = masks ? masks.map(maskShift) : (bpp === 16 ? [0x7c00, 0x03e0, 0x001f, 0].map(maskShift) : null);
      for (let y = 0; y < height; y++) {
        const rowStart = dataOffset + y * stride;
        if (rowStart >= u8.length) break;
        for (let x = 0; x < width; x++) {
          if (bpp === 24) {
            const o = rowStart + x * 3;
            setPixel(x, y, u8[o + 2], u8[o + 1], u8[o], 255);
          } else if (bpp === 32 && !maskInfo) {
            const o = rowStart + x * 4;
            setPixel(x, y, u8[o + 2], u8[o + 1], u8[o], 255); // 4th byte is usually junk in old BMPs
          } else if (bpp === 32 || bpp === 16) {
            const px = bpp === 32 ? v.getUint32(rowStart + x * 4, true) : v.getUint16(rowStart + x * 2, true);
            const [r, g, b, a] = maskInfo.map((m) => m.read(px));
            setPixel(x, y, r, g, b, maskInfo[3].mask ? a : 255);
          } else if (bpp === 8) {
            setIndex(x, y, u8[rowStart + x]);
          } else if (bpp === 4) {
            const byte = u8[rowStart + (x >> 1)];
            setIndex(x, y, x & 1 ? byte & 0x0f : byte >> 4);
          } else if (bpp === 1) {
            const byte = u8[rowStart + (x >> 3)];
            setIndex(x, y, (byte >> (7 - (x & 7))) & 1);
          } else {
            throw new Error('Unsupported BMP bit depth ' + bpp);
          }
        }
      }
    } else {
      throw new Error('Unsupported BMP compression ' + compression);
    }

    if (key) applyKey(out, key);
    return { width, height, data: out };
  }

  // Turns a bit mask (e.g. 0x7c00) into a reader that scales the field to 0..255.
  function maskShift(mask) {
    if (!mask) return { mask: 0, read: () => 0 };
    let shift = 0;
    while (!((mask >>> shift) & 1)) shift++;
    let bits = 0;
    while ((mask >>> (shift + bits)) & 1) bits++;
    const max = Math.pow(2, bits) - 1;
    return { mask, read: (px) => Math.round((((px & mask) >>> shift) * 255) / max) };
  }

  // RLE8 / RLE4. Pixels skipped by "delta" or "end of line/bitmap" codes stay transparent.
  function decodeRLE(u8, offset, width, height, is4, setIndex, setClear) {
    // Start fully transparent; runs paint over it.
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) setClear(x, y);
    let p = offset, x = 0, y = 0;
    while (p + 1 < u8.length && y < height) {
      const count = u8[p++], value = u8[p++];
      if (count > 0) {                         // encoded run
        for (let i = 0; i < count; i++) {
          const idx = is4 ? (i & 1 ? value & 0x0f : value >> 4) : value;
          setIndex(x++, y, idx);
        }
      } else if (value === 0) {                // end of line
        x = 0; y++;
      } else if (value === 1) {                // end of bitmap
        break;
      } else if (value === 2) {                // delta
        x += u8[p++]; y += u8[p++];
      } else {                                 // absolute run of `value` pixels
        const n = value;
        for (let i = 0; i < n; i++) {
          const idx = is4 ? (i & 1 ? u8[p + (i >> 1)] & 0x0f : u8[p + (i >> 1)] >> 4) : u8[p + i];
          setIndex(x++, y, idx);
        }
        const used = is4 ? Math.ceil(n / 2) : n;
        p += used + (used & 1);                // runs are padded to 16 bits
      }
    }
  }

  function applyKey(data, key) {
    const [kr, kg, kb] = key;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] === kr && data[i + 1] === kg && data[i + 2] === kb) data[i + 3] = 0;
    }
  }

  // Decoded pixels -> <canvas>, ready to draw with drawImage().
  function toCanvas(img) {
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    c.getContext('2d').putImageData(new ImageData(img.data, img.width, img.height), 0, 0);
    return c;
  }

  ZRF.bmp = { decode, toCanvas, DEFAULT_KEY };
})(window.ZRF = window.ZRF || {});
