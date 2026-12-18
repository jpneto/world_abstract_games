// Modern SVG pieces for Zillions' default pictures.
//
// Many ZRF games use pictures from Zillions' own "images" folder, which are not
// in their zips. src/default-images.js says what each of those files means
// ("chess queen, white", "go stone, black", "shogi silver, promoted, upside
// down") and its original size. This file draws an original SVG piece for
// each meaning, at that size, so such games show proper pieces.
//
//   ZRF.svgPieces.lookup(path)        -> spec or null
//   ZRF.svgPieces.svg(spec)           -> SVG text
//   ZRF.svgPieces.canvas(spec)        -> Promise of a canvas (drawn at 4x, with
//                                        logicalWidth/logicalHeight = original size)
// Boards (spec.k === 'board') are not drawn here: the board view draws them
// from the game's own positions and links, in spec.s style, at spec.w x spec.h.
(function (ZRF) {
  'use strict';

  const SCALE = 4;
  const CJK = "'Noto Serif CJK JP','Noto Serif CJK SC','Hiragino Mincho ProN','Yu Mincho','MS Mincho','SimSun','Songti SC',serif";
  const SANS = 'system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif';

  // ---------------------------------------------------------------------------
  // Lookup
  // ---------------------------------------------------------------------------

  let bySuffix = null;
  function lookup(path) {
    const table = ZRF.defaultImages;
    if (!table || !path) return null;
    const k = ZRF.zip.normalizePath(path);
    if (table[k]) return table[k];
    if (table['images/' + k]) return table['images/' + k];
    if (!bySuffix) {
      bySuffix = new Map();
      for (const key of Object.keys(table)) {
        const parts = key.split('/');
        const s = parts.slice(-2).join('/');
        if (!bySuffix.has(s)) bySuffix.set(s, key);
      }
    }
    const parts = k.split('/');
    const key = bySuffix.get(parts.slice(-2).join('/'));
    return key ? table[key] : null;
  }

  // ---------------------------------------------------------------------------
  // Colour helpers
  // ---------------------------------------------------------------------------

  function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(hex, amount) {
    const [r, g, b] = rgb(hex);
    const f = (v) => Math.round(amount >= 0 ? v + (255 - v) * amount : v * (1 + amount));
    return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')';
  }
  function isDark(hex) { const [r, g, b] = rgb(hex); return r * 0.3 + g * 0.59 + b * 0.11 < 110; }
  let uid = 0;

  // ---------------------------------------------------------------------------
  // Drawing, in a 100 x 100 box fitted into the original w x h
  // ---------------------------------------------------------------------------

  const CHESS = {
    base: 'M22 93 H78 Q83 93 83 88 V85 Q83 80 77 79 H23 Q17 80 17 85 V88 Q17 93 22 93 Z',
    pawn: '<path d="M33 79 Q37 63 43 57 H57 Q63 63 67 79 Z"/><ellipse cx="50" cy="56" rx="14" ry="4.5"/><circle cx="50" cy="38" r="12.5"/>',
    rook: '<path d="M30 79 L33 46 H67 L70 79 Z"/><path d="M26 46 V22 H36 V30 H45 V22 H55 V30 H64 V22 H74 V46 Z"/>',
    bishop: '<path d="M34 79 Q40 67 42 61 H58 Q60 67 66 79 Z"/><ellipse cx="50" cy="60" rx="13" ry="4"/>' +
      '<path d="M50 19 C64 29 66 45 58 57 H42 C34 45 36 29 50 19 Z"/><circle cx="50" cy="14" r="5"/><path class="d" d="M55 31 L45 43"/>',
    queen: '<path d="M28 79 L19 39 L34 56 L35 31 L44 54 L50 27 L56 54 L65 31 L66 56 L81 39 L72 79 Z"/>' +
      '<circle cx="19" cy="35" r="4.5"/><circle cx="35" cy="27" r="4.5"/><circle cx="50" cy="22" r="4.5"/><circle cx="65" cy="27" r="4.5"/><circle cx="81" cy="35" r="4.5"/>' +
      '<path class="d" d="M31 70 H69"/>',
    king: '<path d="M30 79 Q25 53 34 46 Q42 40 50 49 Q58 40 66 46 Q75 53 70 79 Z"/><path class="d" d="M31 68 H69"/>' +
      '<path d="M46 13 H54 V20 H61 V27 H54 V43 H46 V27 H39 V20 H46 Z"/>',
    knight: '<path d="M30 79 C30 65 40 58 45 50 C39 52 31 55 26 51 C21 47 23 40 30 36 C38 31 41 23 47 19 L49 9 L55 16 ' +
      'C71 19 79 36 77 54 C76 66 72 72 72 79 Z"/><circle class="e" cx="44" cy="30" r="2.8"/><path class="d" d="M58 24 C66 32 68 44 66 58"/>',
  };

  function chess(spec) {
    const fill = spec.c || '#f2efe6';
    const dark = isDark(fill);
    const stroke = dark ? '#0c0c0c' : '#1d1d1d';
    const detail = dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)';
    const body = CHESS[spec.p] || CHESS.pawn;
    let s = '<g fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round">' +
      '<path d="' + CHESS.base + '"/>' + body + '</g>';
    s = s.replace(/class="d"/g, 'fill="none" stroke="' + detail + '" stroke-width="2.5" stroke-linecap="round"')
         .replace(/class="e"/g, 'fill="' + (dark ? '#eee' : '#111') + '" stroke="none"');
    if (spec.f) s = '<g transform="rotate(180 50 50)">' + s + '</g>';
    if (spec.b) s += badge(spec.b);
    return s;
  }

  function badge(text) {
    return '<circle cx="76" cy="76" r="15" fill="#c62828" stroke="#fff" stroke-width="2.5"/>' +
      '<text x="76" y="77" text-anchor="middle" dominant-baseline="central" font-family="' + SANS + '" font-weight="700" ' +
      'font-size="' + (text.length > 1 ? 15 : 19) + '" fill="#fff">' + esc(text) + '</text>';
  }

  function sphere(colour, light) {
    const id = 'g' + (++uid);
    return '<defs><radialGradient id="' + id + '" cx="35%" cy="32%" r="70%">' +
      '<stop offset="0" stop-color="' + mix(colour, light ? 0.75 : 0.55) + '"/>' +
      '<stop offset="0.45" stop-color="' + colour + '"/>' +
      '<stop offset="1" stop-color="' + mix(colour, -0.55) + '"/></radialGradient></defs>' +
      '<circle cx="50" cy="50" r="46" fill="url(#' + id + ')" stroke="' + mix(colour, -0.65) + '" stroke-width="2"/>';
  }

  function label(text, colour, size, font) {
    return '<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="' + (font || SANS) +
      '" font-weight="700" font-size="' + size + '" fill="' + colour + '">' + esc(text) + '</text>';
  }

  function checker(spec) {
    const c = spec.c;
    const dark = isDark(c);
    let s = '<circle cx="50" cy="50" r="46" fill="' + mix(c, -0.35) + '"/>' +
      '<circle cx="50" cy="47" r="44" fill="' + c + '" stroke="' + mix(c, -0.6) + '" stroke-width="2.5"/>' +
      '<circle cx="50" cy="47" r="31" fill="none" stroke="' + (dark ? mix(c, 0.35) : mix(c, -0.3)) + '" stroke-width="3"/>' +
      '<circle cx="50" cy="47" r="20" fill="none" stroke="' + (dark ? mix(c, 0.25) : mix(c, -0.2)) + '" stroke-width="2"/>';
    if (spec.K) {
      s += '<path d="M31 58 L28 36 L40 46 L50 30 L60 46 L72 36 L69 58 Z" fill="#f4c430" stroke="#7a5a00" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    if (spec.x) s += '<path d="M24 22 L76 74 M76 22 L24 74" stroke="#e01b1b" stroke-width="9" stroke-linecap="round"/>';
    return s;
  }

  function stone(spec) {
    const c = spec.c;
    const id = 'g' + (++uid);
    const white = !isDark(c) && rgb(c)[0] > 200 && rgb(c)[1] > 200;
    return '<defs><radialGradient id="' + id + '" cx="38%" cy="34%" r="68%">' +
      '<stop offset="0" stop-color="' + (white ? '#ffffff' : mix(c, 0.35)) + '"/>' +
      '<stop offset="1" stop-color="' + (white ? '#c9c6be' : mix(c, -0.5)) + '"/></radialGradient></defs>' +
      '<circle cx="50" cy="50" r="46" fill="url(#' + id + ')" stroke="' + (white ? '#8d8a82' : '#000') + '" stroke-width="2"/>';
  }

  function disc(spec) {
    const c = spec.c;
    return '<circle cx="50" cy="52" r="45" fill="' + mix(c, isDark(c) ? 0.25 : -0.3) + '"/>' +
      '<circle cx="50" cy="48" r="44" fill="' + c + '" stroke="' + mix(c, -0.55) + '" stroke-width="2"/>' +
      '<ellipse cx="40" cy="36" rx="16" ry="9" fill="#fff" opacity="' + (isDark(c) ? 0.15 : 0.45) + '"/>';
  }

  function shogi(spec) {
    const id = 'g' + (++uid);
    const western = /^[+A-Z]+$/.test(spec.t);
    let s = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f6dca6"/><stop offset="1" stop-color="#d9ab62"/></linearGradient></defs>' +
      '<path d="M50 4 L82 17 L93 96 H7 L18 17 Z" fill="url(#' + id + ')" stroke="#6b4a1e" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="50" y="60" text-anchor="middle" dominant-baseline="central" font-family="' + (western ? SANS : CJK) +
      '" font-weight="700" font-size="' + (western ? (spec.t.length > 1 ? 34 : 44) : 46) + '" fill="' + (spec.r ? '#c0261e' : '#1a1a1a') + '">' + esc(spec.t) + '</text>';
    if (spec.f) s = '<g transform="rotate(180 50 50)">' + s + '</g>';
    return s;
  }

  function xiangqi(spec) {
    const ink = spec.c;
    const outline = spec.s === 'octagon'
      ? '<path d="M31 5 H69 L95 31 V69 L69 95 H31 L5 69 V31 Z" fill="#f1dcae" stroke="#5c4320" stroke-width="3"/>' +
        '<path d="M34 13 H66 L87 34 V66 L66 87 H34 L13 66 V34 Z" fill="none" stroke="' + ink + '" stroke-width="2.5"/>'
      : '<circle cx="50" cy="50" r="46" fill="#f1dcae" stroke="#5c4320" stroke-width="3"/>' +
        '<circle cx="50" cy="50" r="37" fill="none" stroke="' + ink + '" stroke-width="2.5"/>';
    return outline + label(spec.t, ink, 44, CJK);
  }

  function token(spec) {
    return '<circle cx="50" cy="50" r="46" fill="#f3e3c2" stroke="' + spec.c + '" stroke-width="7"/>' +
      '<text x="50" y="54" text-anchor="middle" dominant-baseline="central" font-size="52">' + spec.t + '</text>';
  }

  function emoji(spec) {
    return '<text x="50" y="54" text-anchor="middle" dominant-baseline="central" font-size="78">' + spec.t + '</text>';
  }

  function mark(spec) {
    const c = spec.c || '#333';
    if (spec.t === 'X') return '<path d="M18 18 L82 82 M82 18 L18 82" stroke="' + c + '" stroke-width="14" stroke-linecap="round"/>';
    if (spec.t === 'O') return '<circle cx="50" cy="50" r="34" fill="none" stroke="' + c + '" stroke-width="13"/>';
    const glyph = spec.t === '+' ? 'M50 24 V76 M24 50 H76' : 'M31 31 L69 69 M69 31 L31 69';
    return '<circle cx="50" cy="50" r="45" fill="' + c + '" stroke="' + mix(c, -0.5) + '" stroke-width="2.5"/>' +
      '<path d="' + glyph + '" stroke="#fff" stroke-width="11" stroke-linecap="round"/>';
  }

  function tile(spec) {
    const c = spec.c;
    let s = '<rect x="3" y="3" width="94" height="94" rx="10" fill="' + c + '" stroke="' + mix(c, -0.5) + '" stroke-width="3"/>' +
      '<rect x="9" y="9" width="82" height="82" rx="7" fill="none" stroke="' + mix(c, 0.3) + '" stroke-width="2" opacity="0.7"/>';
    if (spec.t) s += label(spec.t, isDark(c) ? '#f4f1e8' : '#1d1d1d', spec.t.length > 1 ? 44 : 56);
    return s;
  }

  function die(spec) {
    const pips = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]],
      5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] }[spec.n] || [];
    return '<rect x="4" y="4" width="92" height="92" rx="16" fill="#c8302a" stroke="#6e1410" stroke-width="3"/>' +
      pips.map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#fbf6ea"/>').join('');
  }

  function ring(spec) {
    return sphere(spec.c, false) +
      '<circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-width="4" opacity="0.6"/>' +
      '<circle cx="50" cy="50" r="15" fill="none" stroke="#fff" stroke-width="4" opacity="0.6"/>' +
      (spec.t ? label(spec.t, '#fff', 44) : '');
  }

  function coin(spec) {
    return '<circle cx="50" cy="50" r="46" fill="#c9ccd1" stroke="#6d7076" stroke-width="3"/>' +
      '<circle cx="50" cy="50" r="38" fill="none" stroke="#8d9096" stroke-width="2"/>' + label(spec.t, '#4d5056', 46);
  }

  function blob(spec) {
    const pts = spec.n > 1 ? [[36, 38, 22], [64, 38, 22], [50, 64, 22]] : [[50, 50, 40]];
    return pts.map(([x, y, r]) => {
      const id = 'g' + (++uid);
      return '<defs><radialGradient id="' + id + '" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="' + mix(spec.c, 0.6) +
        '"/><stop offset="1" stop-color="' + mix(spec.c, -0.4) + '"/></radialGradient></defs>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')" stroke="' + mix(spec.c, -0.6) + '" stroke-width="2"/>';
    }).join('');
  }

  function car(spec) {
    const body = '<rect x="8" y="28" width="84" height="44" rx="14" fill="' + spec.c + '" stroke="' + mix(spec.c, -0.6) + '" stroke-width="3"/>' +
      '<rect x="56" y="34" width="22" height="32" rx="5" fill="#cfe6f5" stroke="' + mix(spec.c, -0.6) + '" stroke-width="2"/>' +
      '<rect x="14" y="20" width="16" height="10" rx="3" fill="#222"/><rect x="14" y="70" width="16" height="10" rx="3" fill="#222"/>' +
      '<rect x="66" y="20" width="16" height="10" rx="3" fill="#222"/><rect x="66" y="70" width="16" height="10" rx="3" fill="#222"/>';
    return spec.v ? '<g transform="rotate(90 50 50)">' + body + '</g>' : body;
  }

  function traffic(spec) {
    const on = spec.c;
    const lamp = (y, colour) => '<circle cx="50" cy="' + y + '" r="11" fill="' + (colour === on ? colour : mix(colour, -0.6)) + '" stroke="#111" stroke-width="2"/>';
    return '<rect x="32" y="4" width="36" height="92" rx="10" fill="#2b2b2b" stroke="#111" stroke-width="3"/>' +
      lamp(22, '#d0342c') + lamp(50, '#f2c81f') + lamp(78, '#2e9e4a');
  }

  function hanoi() {
    const id = 'g' + (++uid);
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a24a"/>' +
      '<stop offset="1" stop-color="#9c5418"/></linearGradient></defs>' +
      '<rect x="2" y="15" width="96" height="70" rx="30" fill="url(#' + id + ')" stroke="#6a3a10" stroke-width="3"/>';
  }

  function block(spec) {
    return '<rect x="3" y="3" width="94" height="94" rx="6" fill="' + spec.c + '" stroke="#000" stroke-width="3"/>' +
      '<rect x="14" y="14" width="72" height="72" rx="4" fill="' + mix(spec.c, 0.18) + '"/>';
  }

  function brick() {
    let s = '<rect x="0" y="0" width="100" height="100" fill="#d9d2c5"/>';
    const rows = [[0, 25], [25, 50], [50, 75], [75, 100]];
    rows.forEach(([y0], i) => {
      for (let x = i % 2 ? -25 : 0; x < 100; x += 50) s += '<rect x="' + (x + 2) + '" y="' + (y0 + 2) + '" width="46" height="21" rx="2" fill="#a8442e"/>';
    });
    return s;
  }

  function lamp(spec) {
    const glow = ['#3a3a2a', '#b89a30', '#ffe76a'][spec.n] || '#3a3a2a';
    return '<rect x="3" y="3" width="94" height="94" rx="12" fill="#c8741e" stroke="#6a3a08" stroke-width="3"/>' +
      '<circle cx="50" cy="50" r="30" fill="' + glow + '" stroke="#3a2a10" stroke-width="5"/>' +
      (spec.n === 2 ? '<circle cx="50" cy="50" r="40" fill="none" stroke="#fff6a8" stroke-width="3" opacity="0.6"/>' : '');
  }

  function triangle(spec) {
    return '<path d="M50 14 L92 86 H8 Z" fill="' + spec.c + '" stroke="' + mix(spec.c, -0.5) + '" stroke-width="3" stroke-linejoin="round"/>';
  }

  function yinyang() {
    return '<circle cx="50" cy="50" r="46" fill="#f4f2ea" stroke="#222" stroke-width="3"/>' +
      '<path d="M50 4 A46 46 0 0 1 50 96 A23 23 0 0 1 50 50 A23 23 0 0 0 50 4 Z" fill="#222"/>' +
      '<circle cx="50" cy="27" r="7" fill="#222"/><circle cx="50" cy="73" r="7" fill="#f4f2ea"/>';
  }

  const DRAW = {
    chess, checker, stone, disc, shogi, xiangqi, token, emoji, mark, tile, die, ring, coin, blob, car, traffic,
    hanoi, block, brick, lamp, triangle, yinyang,
    ball: (spec) => sphere(spec.c || '#888', true) + (spec.t ? label(spec.t, '#ffd84a', 50) : ''),
  };

  // Complete SVG document for a spec, at its original size.
  function svg(spec) {
    const draw = DRAW[spec.k] || DRAW.ball;
    const w = spec.w || 40, h = spec.h || 40;
    // Wide pieces (Hanoi disks) stretch; everything else keeps its proportions.
    // Chess pieces use a taller frame around the figure, like the originals (31x46).
    const ratio = spec.k === 'hanoi' ? 'none' : 'xMidYMid meet';
    const box = spec.k === 'chess' ? '14 4 72 92' : '0 0 100 100';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="' + box + '" preserveAspectRatio="' + ratio + '">' +
      draw(spec) + '</svg>';
  }

  // Draws a spec onto a canvas at SCALE times its size (so it stays sharp when
  // the board is enlarged); logicalWidth/Height are the original size.
  const cache = new Map();
  function canvas(spec) {
    const key = JSON.stringify(spec);
    if (cache.has(key)) return cache.get(key);
    const p = new Promise((resolve) => {
      const w = spec.w || 40, h = spec.h || 40;
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * SCALE));
      c.height = Math.max(1, Math.round(h * SCALE));
      c.logicalWidth = w;
      c.logicalHeight = h;
      const img = new Image();
      img.onload = () => { c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); resolve(c); };
      img.onerror = () => resolve(c);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(spec));
    });
    cache.set(key, p);
    return p;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch])); }

  ZRF.svgPieces = { lookup, svg, canvas };
})(window.ZRF = window.ZRF || {});
