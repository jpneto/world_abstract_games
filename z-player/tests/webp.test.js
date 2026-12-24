// Tests for animated WebP pictures (src/webp.js)
(function () {
  ZRF.test('webp: frames join into an animated WebP that the browser can show', async (eq) => {
    if (!(await ZRF.webp.supported())) return;           // a browser without WebP encoding
    const frame = (colour) => {
      const c = document.createElement('canvas');
      c.width = 31; c.height = 20;
      const g = c.getContext('2d');
      g.fillStyle = colour; g.fillRect(0, 0, 31, 20);
      return c;
    };
    const blob = await ZRF.webp.animate([{ canvas: frame('red'), ms: 200 }, { canvas: frame('blue'), ms: 300 }, { canvas: frame('rgba(0,255,0,0.5)'), ms: 400 }]);
    const b = new Uint8Array(await blob.arrayBuffer());
    const s = (at) => String.fromCharCode(b[at], b[at + 1], b[at + 2], b[at + 3]);
    eq([s(0), s(8), s(12), s(30)], ['RIFF', 'WEBP', 'VP8X', 'ANIM']);
    eq(new DataView(b.buffer).getUint32(4, true), b.length - 8);
    eq(b[20] & 0x02, 2);                                    // animation flag
    eq([b[24] | (b[25] << 8), b[27] | (b[28] << 8)], [30, 19]);   // width-1, height-1
    let n = 0;
    for (let at = 12; at < b.length;) { const size = new DataView(b.buffer).getUint32(at + 4, true); if (s(at) === 'ANMF') n++; at += 8 + size + (size & 1); }
    eq(n, 3);
    const img = new Image();
    await new Promise((ok, bad) => { img.onload = ok; img.onerror = () => bad(new Error('the browser could not read it')); img.src = URL.createObjectURL(blob); });
    eq([img.naturalWidth, img.naturalHeight], [31, 20]);
  });
})();
