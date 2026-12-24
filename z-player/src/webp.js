// WebP pictures of the board: a still picture, and an animated WebP put
// together from still frames. The browser encodes each frame (canvas.toBlob
// with "image/webp"); this file only joins them into one animated file:
//
//   RIFF <size> WEBP
//     VP8X  flags (animation, alpha), canvas width-1, height-1
//     ANIM  background colour, loop count (0 = for ever)
//     ANMF  x/2, y/2, width-1, height-1, duration ms, flags, then the frame's
//           own ALPH/VP8 or VP8L chunks       (one ANMF per frame)
//
// After the first frame only the rectangle that changed is stored (a move
// changes a few squares), placed over the frame before it. Frames are put on
// an opaque background first, so placing a rectangle needs no transparency
// (libwebp's own encoder writes such frames the same way).
//
// Browsers that cannot encode WebP (Safari) give PNG from toBlob instead;
// `supported()` says which.
ZRFModule('webp', function (ZRF) {
  'use strict';

  const toBlob = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

  let support = null;
  async function supported() {
    if (support === null) {
      const c = document.createElement('canvas');
      c.width = c.height = 2;
      const b = await toBlob(c, 'image/webp', 0.9);
      support = !!b && b.type === 'image/webp';
    }
    return support;
  }

  // A still WebP of a canvas, or null if this browser cannot make one
  async function still(canvas, quality) {
    const b = await toBlob(canvas, 'image/webp', quality === undefined ? 0.92 : quality);
    return b && b.type === 'image/webp' ? b : null;
  }

  const fourcc = (bytes, at) => String.fromCharCode(bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]);
  const u32 = (bytes, at) => (bytes[at] | (bytes[at + 1] << 8) | (bytes[at + 2] << 16) | (bytes[at + 3] << 24)) >>> 0;

  // The chunks of a still WebP that hold its picture (VP8X left out)
  function frameChunks(bytes) {
    if (fourcc(bytes, 0) !== 'RIFF' || fourcc(bytes, 8) !== 'WEBP') throw new Error('not a WebP picture');
    const parts = [];
    let alpha = false;
    for (let at = 12; at + 8 <= bytes.length;) {
      const id = fourcc(bytes, at), size = u32(bytes, at + 4);
      const end = at + 8 + size + (size & 1);
      if (id === 'ALPH' || id === 'VP8 ' || id === 'VP8L') parts.push(bytes.subarray(at, Math.min(end, bytes.length)));
      if (id === 'ALPH' || id === 'VP8L') alpha = true;     // VP8L may hold transparency
      at = end;
    }
    if (!parts.length) throw new Error('a frame had no picture data');
    return { parts, alpha };
  }

  function chunk(id, payload) {
    const pad = payload.length & 1;
    const out = new Uint8Array(8 + payload.length + pad);
    for (let i = 0; i < 4; i++) out[i] = id.charCodeAt(i);
    new DataView(out.buffer).setUint32(4, payload.length, true);
    out.set(payload, 8);
    return out;
  }
  const put24 = (a, at, v) => { a[at] = v & 255; a[at + 1] = (v >> 8) & 255; a[at + 2] = (v >> 16) & 255; };
  const concat = (list) => {
    const n = list.reduce((s, x) => s + x.length, 0);
    const out = new Uint8Array(n);
    let at = 0;
    for (const x of list) { out.set(x, at); at += x.length; }
    return out;
  };

  // frames: [{ canvas, ms }], all the same size. onProgress(done, total).
  // Resolves to a Blob, or null if this browser cannot encode WebP.
  async function animate(frames, opts) {
    opts = opts || {};
    if (!frames.length) throw new Error('no frames');
    const w = frames[0].canvas.width, h = frames[0].canvas.height;
    const anmf = [];
    let alpha = false;
    let prev = null;
    const flat = document.createElement('canvas');
    flat.width = w; flat.height = h;
    const fg = flat.getContext('2d', { willReadFrequently: true });
    for (let i = 0; i < frames.length; i++) {
      fg.globalCompositeOperation = 'copy';
      fg.fillStyle = opts.background || '#ffffff';
      fg.fillRect(0, 0, w, h);
      fg.globalCompositeOperation = 'source-over';
      fg.drawImage(frames[i].canvas, 0, 0);
      // The part that changed since the last frame (x and y even, as stored)
      const pixels = fg.getImageData(0, 0, w, h).data;
      let x0 = 0, y0 = 0, x1 = w, y1 = h;
      if (prev) {
        x0 = w; y0 = h; x1 = 0; y1 = 0;
        const a = new Uint32Array(pixels.buffer), p = new Uint32Array(prev.buffer);
        for (let y = 0; y < h; y++) {
          const row = y * w;
          for (let x = 0; x < w; x++) if (a[row + x] !== p[row + x]) {
            if (x < x0) x0 = x;
            if (x >= x1) x1 = x + 1;
            if (y < y0) y0 = y;
            y1 = y + 1;
          }
        }
        if (x1 <= x0) { x0 = 0; y0 = 0; x1 = Math.min(2, w); y1 = Math.min(2, h); }   // nothing changed
        // even corners and sizes (some decoders are strict about odd sizes)
        x0 &= ~1; y0 &= ~1;
        x1 = Math.min(w, x1 + ((x1 - x0) & 1)); y1 = Math.min(h, y1 + ((y1 - y0) & 1));
      }
      prev = pixels;
      const source = document.createElement('canvas');
      source.width = x1 - x0; source.height = y1 - y0;
      source.getContext('2d').drawImage(flat, -x0, -y0);
      const b = await still(source, opts.quality === undefined ? 0.85 : opts.quality);
      if (!b) return null;
      const f = frameChunks(new Uint8Array(await b.arrayBuffer()));
      alpha = alpha || f.alpha;
      const head = new Uint8Array(16);
      put24(head, 0, x0 / 2); put24(head, 3, y0 / 2);
      put24(head, 6, source.width - 1); put24(head, 9, source.height - 1);
      put24(head, 12, Math.max(1, Math.min(0xffffff, Math.round(frames[i].ms))));
      head[15] = 0x00;                                            // opaque, so blending just places it; keep
      anmf.push(chunk('ANMF', concat([head].concat(f.parts))));
      if (opts.onProgress) opts.onProgress(i + 1, frames.length);
    }
    const vp8x = new Uint8Array(10);
    vp8x[0] = 0x02 | (alpha ? 0x10 : 0);                          // animation, alpha
    put24(vp8x, 4, w - 1); put24(vp8x, 7, h - 1);
    const anim = new Uint8Array(6);                               // background 0 (transparent), loop for ever
    anim[4] = (opts.loops || 0) & 255; anim[5] = ((opts.loops || 0) >> 8) & 255;
    const body = concat([new TextEncoder().encode('WEBP'), chunk('VP8X', vp8x), chunk('ANIM', anim)].concat(anmf));
    const riff = new Uint8Array(8);
    riff.set(new TextEncoder().encode('RIFF'));
    new DataView(riff.buffer).setUint32(4, body.length, true);
    return new Blob([riff, body], { type: 'image/webp' });
  }

  ZRF.webp = { supported, still, animate, frameChunks };
});
