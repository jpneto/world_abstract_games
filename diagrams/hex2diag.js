// hex2diag: Written by Joao Neto based on code by Hans Bodlaender (c) 2001, 2002
//
// Non-commercial use is permitted: `no fee - no guarantee'
// For commercial use, ask Hans at hans@chessvariants.com and Joao at jpn@di.fc.ul.pt
//
// 2026 graphics update: the board is now drawn as one crisp, scalable SVG
// (real hexagons with a thin wood-brown outline and a heavier rim, glossy
// shaded stones, 3D stacks). The public interface is unchanged: hex2diag(str),
// hexgv2diag(str), hex2diagp(str,path), drawhex(pict,path,row,col),
// drawhalfhex(pict,path) and drawnewrow() take the same arguments, the diagram
// keeps the same size (26x24 pixels per cell) and every cell keeps its
// "cell a1" tooltip. Codes without a vector drawing use the original .gif.

// ---------------------------------------------------------------------------
// Shared vector painter (stones, coins, symbols). All names are prefixed with
// __h2d_ so that several diagram scripts can be loaded on the same page.
// ---------------------------------------------------------------------------

var __h2d_pal = {   // light, mid, dark, rim, ink (glyph colour on top of it)
  w : ["#ffffff", "#eef0f4", "#b9bec8", "#8f949c", "#1b1b1b"],
  x : ["#6a6a6a", "#2a2a2a", "#0a0a0a", "#000000", "#f4f4f4"],
  s : ["#bcd4ff", "#3d6fe0", "#1a2f7a", "#14245c", "#f4f4f4"],   // blue
  t : ["#c9f5c0", "#45ad4c", "#1b5e22", "#144a19", "#111111"],   // green
  u : ["#ffc4b8", "#d9432f", "#7a170d", "#5c120a", "#f4f4f4"],   // red
  v : ["#ead2ff", "#9450dc", "#45197a", "#35125e", "#f4f4f4"],   // purple
  o : ["#f3e6da", "#b0937a", "#5e4634", "#4a3628", "#111111"],   // taupe
  p : ["#fff8cf", "#e8c535", "#8f700a", "#6e5608", "#111111"],   // yellow
  q : ["#ffffff", "#a8a8a8", "#555555", "#444444", "#111111"],   // grey
  n : ["#9aa3e0", "#3b4180", "#1c1f45", "#10132e", "#f4f4f4"],   // navy
  k : ["#c9cdd6", "#3a3d45", "#15171c", "#000000", "#f4f4f4"]    // slate (blocks, dice)
};

function __h2d_ctx(prefix) {
  if (!window.__h2d_count) window.__h2d_count = 0;
  window.__h2d_count++;
  return { id: prefix + window.__h2d_count + "_", defs: {} };
}

function __h2d_grad(ctx, key) {
  var id = ctx.id + "g" + key;
  if (!ctx.defs[id]) {
    var c = __h2d_pal[key] || __h2d_pal.q;
    var mid = (key == "x" || key == "k") ? ".35" : (key == "w" ? ".55" : ".45");
    ctx.defs[id] = "<radialGradient id=\"" + id + "\" cx=\".35\" cy=\".3\" r=\".8\">" +
      "<stop offset=\"0\" stop-color=\"" + c[0] + "\"/>" +
      "<stop offset=\"" + mid + "\" stop-color=\"" + c[1] + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + c[2] + "\"/></radialGradient>";
  }
  return "url(#" + id + ")";
}

function __h2d_sideGrad(ctx, key) {    // horizontal shading for the side of a coin
  var id = ctx.id + "h" + key;
  if (!ctx.defs[id]) {
    var c = __h2d_pal[key] || __h2d_pal.q;
    ctx.defs[id] = "<linearGradient id=\"" + id + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">" +
      "<stop offset=\"0\" stop-color=\"" + c[2] + "\"/>" +
      "<stop offset=\".3\" stop-color=\"" + c[0] + "\"/>" +
      "<stop offset=\".55\" stop-color=\"" + c[1] + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + c[2] + "\"/></linearGradient>";
  }
  return "url(#" + id + ")";
}

function __h2d_shadow(ctx) {
  var id = ctx.id + "sh";
  if (!ctx.defs[id])
    ctx.defs[id] = "<filter id=\"" + id + "\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"170%\">" +
      "<feDropShadow dx=\".9\" dy=\"1.3\" stdDeviation=\".9\" flood-color=\"#000\" flood-opacity=\".42\"/></filter>";
  return "url(#" + id + ")";
}

function __h2d_defs(ctx) {
  var s = "";
  for (var k in ctx.defs) s += ctx.defs[k];
  return s ? "<defs>" + s + "</defs>" : "";
}

function __h2d_ink(key) { return (__h2d_pal[key] || __h2d_pal.q)[4]; }

function __h2d_f(n) { return Math.round(n * 100) / 100; }

function __h2d_esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

// a glossy stone with a soft drop shadow
function __h2d_stone(ctx, cx, cy, r, key) {
  var c = __h2d_pal[key] || __h2d_pal.q, f = __h2d_f;
  return "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r) + "\" fill=\"" + __h2d_grad(ctx, key) +
         "\" stroke=\"" + c[3] + "\" stroke-width=\".5\" filter=\"" + __h2d_shadow(ctx) + "\"/>";
}

// glossy ring (hollow stone)
function __h2d_ring(ctx, cx, cy, r, key) {
  var c = __h2d_pal[key] || __h2d_pal.q, f = __h2d_f, w = r * .38;
  return "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r - w / 2) + "\" fill=\"none\" stroke=\"" +
         c[3] + "\" stroke-width=\"" + f(w + 1) + "\" filter=\"" + __h2d_shadow(ctx) + "\"/>" +
         "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r - w / 2) + "\" fill=\"none\" stroke=\"" +
         __h2d_grad(ctx, key) + "\" stroke-width=\"" + f(w) + "\"/>";
}

// text (digit or letter) on a stone
function __h2d_label(cx, cy, size, txt, ink) {
  return "<text x=\"" + __h2d_f(cx) + "\" y=\"" + __h2d_f(cy) + "\" dy=\".36em\" text-anchor=\"middle\" " +
         "font-family=\"Georgia,'Times New Roman',serif\" font-weight=\"bold\" font-size=\"" + size +
         "\" fill=\"" + ink + "\">" + __h2d_esc(txt) + "</text>";
}

// triangle outline marker
function __h2d_triangle(cx, cy, r, ink) {
  var f = __h2d_f, a = r * 0.866;
  return "<path d=\"M" + f(cx) + "," + f(cy - r) + " L" + f(cx + a) + "," + f(cy + r / 2) + " L" + f(cx - a) + "," +
         f(cy + r / 2) + "Z\" fill=\"none\" stroke=\"" + ink + "\" stroke-width=\"" + f(r * .26) +
         "\" stroke-linejoin=\"round\"/>";
}

// five pointed star
function __h2d_star(cx, cy, r, fill, stroke) {
  var d = "", i, a, rr;
  for (i = 0; i < 10; i++) {
    a = -Math.PI / 2 + i * Math.PI / 5;
    rr = (i % 2) ? r * .42 : r;
    d += (i ? "L" : "M") + __h2d_f(cx + rr * Math.cos(a)) + "," + __h2d_f(cy + rr * Math.sin(a));
  }
  return "<path d=\"" + d + "Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" +
         __h2d_f(r * .1) + "\" stroke-linejoin=\"round\"/>";
}

// crown
function __h2d_crown(cx, cy, r, fill, stroke) {
  var p = [[-.72, .5], [-.8, -.38], [-.38, .02], [0, -.6], [.38, .02], [.8, -.38], [.72, .5]], d = "", i;
  for (i = 0; i < p.length; i++)
    d += (i ? "L" : "M") + __h2d_f(cx + p[i][0] * r) + "," + __h2d_f(cy + p[i][1] * r);
  var s = "<path d=\"" + d + "Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" +
          __h2d_f(r * .09) + "\" stroke-linejoin=\"round\"/>";
  s += "<circle cx=\"" + __h2d_f(cx - .8 * r) + "\" cy=\"" + __h2d_f(cy - .46 * r) + "\" r=\"" + __h2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  s += "<circle cx=\"" + __h2d_f(cx) + "\" cy=\"" + __h2d_f(cy - .7 * r) + "\" r=\"" + __h2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  s += "<circle cx=\"" + __h2d_f(cx + .8 * r) + "\" cy=\"" + __h2d_f(cy - .46 * r) + "\" r=\"" + __h2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  return s;
}

// arrow head (single) or double arrow, pointing at angle (degrees, 0 = east, counter-clockwise)
function __h2d_arrow(cx, cy, r, deg, dbl, ink) {
  var d = dbl ? "M-1,0 L-.38,-.52 L-.38,-.2 L.38,-.2 L.38,-.52 L1,0 L.38,.52 L.38,.2 L-.38,.2 L-.38,.52Z"
              : "M.75,0 L-.45,-.62 L-.22,0 L-.45,.62Z";
  return "<path d=\"" + d + "\" transform=\"translate(" + __h2d_f(cx) + "," + __h2d_f(cy) + ") rotate(" + (-deg) +
         ") scale(" + __h2d_f(r) + ")\" fill=\"" + ink + "\" stroke=\"" + ink + "\" stroke-width=\"" + __h2d_f(.08) +
         "\" stroke-linejoin=\"round\"/>";
}

// one coin of a stack, seen slightly from above. yb = centre of its bottom rim.
function __h2d_coin(ctx, cx, yb, w, ry, t, key, marked) {
  var f = __h2d_f, hw = w / 2, yt = yb - t, c = __h2d_pal[key] || __h2d_pal.q, s = "";
  if (key) {
    s += "<path d=\"M" + f(cx - hw) + "," + f(yt) + " L" + f(cx - hw) + "," + f(yb) + " A" + f(hw) + "," + f(ry) +
         " 0 0 0 " + f(cx + hw) + "," + f(yb) + " L" + f(cx + hw) + "," + f(yt) + "Z\" fill=\"" + __h2d_sideGrad(ctx, key) +
         "\" stroke=\"" + c[3] + "\" stroke-width=\".6\"/>";
    s += "<ellipse cx=\"" + f(cx) + "\" cy=\"" + f(yt) + "\" rx=\"" + f(hw) + "\" ry=\"" + f(ry) + "\" fill=\"" +
         __h2d_grad(ctx, key) + "\" stroke=\"" + c[3] + "\" stroke-width=\".6\"/>";
  }
  if (marked) {   // marked piece: a contrasting pip on the side band (a cross on an empty slot)
    var my = yb - t / 2 + ry, pr = Math.max(Math.min(t * .42, 2.2), 1.6);
    if (key)
      s += "<circle cx=\"" + f(cx) + "\" cy=\"" + f(my) + "\" r=\"" + f(pr) + "\" fill=\"" + c[4] +
           "\" stroke=\"" + c[3] + "\" stroke-width=\".5\"/>";
    else
      s += "<path d=\"M" + f(cx - 3) + "," + f(my) + "h6M" + f(cx) + "," + f(my - 3) + "v6\" stroke=\"#3b2810\" stroke-width=\"1.6\"/>";
  }
  return s;
}

// stack of coins; slots[0] is the bottom slot, "" = empty slot, marks[i] = marked coin
function __h2d_stack(ctx, cx, ybottom, w, ry, t, slots, marks) {
  var s = "", i, top = -1;
  for (i = 0; i < slots.length; i++) if (slots[i] || marks[i]) top = i;
  if (top < 0) return "";
  if (slots[0])   // contact shadow
    s += "<ellipse cx=\"" + __h2d_f(cx + .8) + "\" cy=\"" + __h2d_f(ybottom + 1.2) + "\" rx=\"" + __h2d_f(w / 2 + .8) +
         "\" ry=\"" + __h2d_f(ry + .8) + "\" fill=\"#000\" opacity=\".28\"/>";
  for (i = 0; i <= top; i++)
    s += __h2d_coin(ctx, cx, ybottom - i * t, w, ry, t, slots[i], marks[i]);
  return s;
}

// fallback for codes without a vector drawing: the original picture
function __h2d_image(src, x, y, w, h) {
  return "<image x=\"" + __h2d_f(x) + "\" y=\"" + __h2d_f(y) + "\" width=\"" + w + "\" height=\"" + h +
         "\" href=\"" + __h2d_esc(src) + "\" xlink:href=\"" + __h2d_esc(src) + "\" preserveAspectRatio=\"none\"/>";
}

// shared row-break hook (board2diag.js and hex2diag.js both define drawnewrow)
function drawnewrow() {
  if (typeof window.__diagRowHook == "function") window.__diagRowHook();
  else document.write("<BR>");
}
// ---------------------------------------------------------------------------


var _h2d_buf = null;      // when not null, drawhex()/drawhalfhex() record tiles here

function drawhex(pict,pictpath,row,col) {

  if (_h2d_buf) {
    _h2d_buf[_h2d_buf.length - 1].push({ p: pict, path: pictpath, row: row, col: col, w: 26 });
    return;
  }
  // called on its own (outside hex2diagp): border tiles become blank space
  if (row == 0) document.write(_h2d_blank(26));
  else document.write(_h2d_render([[{ p: pict, path: pictpath, row: row, col: col, w: 26 }]], pictpath));
}

function drawhalfhex(pict,pictpath) {

  if (_h2d_buf) {
    _h2d_buf[_h2d_buf.length - 1].push({ p: pict, path: pictpath, row: 0, col: 0, w: 13 });
    return;
  }
  document.write(_h2d_blank(13));
}

function _h2d_blank(w) {
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"" + w + "\" height=\"24\" style=\"vertical-align:bottom\"></svg>";
}

function hex2diag(boardstr) {
	hex2diagp(boardstr,"");
}

function hexgv2diag(boardstr) {  //jpn note: to use in the WGA website
	hex2diagp(boardstr,"hex2diag/");
}

function hex2diagp(boardstr,gifpath) {

  var oldHook = window.__diagRowHook;
  _h2d_buf = [[]];
  window.__diagRowHook = function () { _h2d_buf.push([]); };
  try {
    _h2d_parse(boardstr,gifpath);
  } finally {
    window.__diagRowHook = oldHook;
    var rows = _h2d_buf;
    _h2d_buf = null;
    document.write(_h2d_render(rows, gifpath));
  }
  document.write("<br><br>");
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function _h2d_render(rows, gifpath) {

  var f = __h2d_f, ctx = __h2d_ctx("h2d");
  var W = 0, Hgt = rows.length * 24, cells = [], at = {}, i, j, k, x;

  // place the tiles exactly where the old pictures were
  for (i = 0; i < rows.length; i++) {
    x = 0;
    for (j = 0; j < rows[i].length; j++) {
      var t = rows[i][j];
      if (t.row != 0) {
        var c = { p: t.p, path: t.path, row: t.row, col: t.col, cx: x + 13, cy: i * 24 + 8 };
        cells.push(c);
        at[Math.round(c.cx * 2) + "," + Math.round(c.cy)] = c;
      }
      x += t.w;
    }
    if (x > W) W = x;
  }
  if (!cells.length) return "";

  // hexagon corners (pointy top), clockwise from the top; neighbour across each edge
  var V = [[0,-16],[13,-8],[13,8],[0,16],[-13,8],[-13,-8]];
  var N = [[13,-24],[26,0],[13,24],[-13,24],[-26,0],[-13,-24]];

  var faces = "", inner = "", rim = "", body = "", tips = "";
  for (k = 0; k < cells.length; k++) {
    var c = cells[k], d = "";
    for (j = 0; j < 6; j++) d += (j ? "L" : "M") + (c.cx + V[j][0]) + "," + (c.cy + V[j][1]);
    faces += d + "Z";
    for (j = 0; j < 6; j++) {
      var nb = at[Math.round((c.cx + N[j][0]) * 2) + "," + Math.round(c.cy + N[j][1])];
      var seg = "M" + (c.cx + V[j][0]) + "," + (c.cy + V[j][1]) + "L" + (c.cx + V[(j+1)%6][0]) + "," + (c.cy + V[(j+1)%6][1]);
      if (!nb) rim += seg;
      else if (nb.cx > c.cx || (nb.cx == c.cx && nb.cy > c.cy)) inner += seg;   // draw shared edges once
    }
    body += _h2d_piece(ctx, c);
    tips += "<path d=\"" + d + "Z\" fill=\"#000\" fill-opacity=\"0\"><title>cell " +
            String.fromCharCode(64 + c.col).toLowerCase() + c.row + "</title></path>";
  }

  var svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" class=\"hex2diag\" width=\"" +
            W + "\" height=\"" + Hgt + "\" viewBox=\"0 0 " + W + " " + Hgt + "\" style=\"vertical-align:bottom;overflow:visible\">";
  svg += "<path d=\"" + faces + "\" fill=\"#fff3d6\" fill-opacity=\".22\"/>";
  if (inner) svg += "<path d=\"" + inner + "\" stroke=\"#4a3115\" stroke-width=\"1.1\" stroke-linecap=\"round\" fill=\"none\"/>";
  if (rim)   svg += "<path d=\"" + rim + "\" stroke=\"#3b2810\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>";
  svg += body + tips + "</svg>";
  return svg.replace(">", ">" + __h2d_defs(ctx));     // defs right after <svg ...>
}

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

var _h2d_stones  = { o:"o", p:"p", q:"q", s:"s", t:"t", u:"u", v:"v", w:"w", x:"x" };
var _h2d_numbers = { a:"1", c:"2", d:"3", e:"4", f:"5" };
var _h2d_letters = { ka:"a", kc:"b", kd:"c", ke:"d", kf:"e" };
var _h2d_tri     = { ko:"o", kp:"p", kq:"q", ks:"s", kt:"t", ku:"u", kv:"v", kw:"w", kx:"x" };
var _h2d_arrows  = { e:0, o:60, n:90, m:120, w:180, r:240, s:270, t:300 };
var _h2d_coinKey = { r:"u", w:"w", x:"x" };
var _h2d_pips    = { 1:[[0,0]], 2:[[-1,-1],[1,1]], 3:[[-1,-1],[0,0],[1,1]], 4:[[-1,-1],[1,-1],[-1,1],[1,1]],
                     5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]], 6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]] };

function _h2d_stack(ctx, cx, cy, slots) {
  var top = 0, i, marks = [];
  for (i = 0; i < slots.length; i++) { if (slots[i]) top = i + 1; marks.push(false); }
  var t = top > 4 ? 3.2 : 3.8, ry = 3.1, w = 17;
  return __h2d_stack(ctx, cx, cy + top * t / 2 + 1, w, ry, t, slots, marks);
}

function _h2d_mark(x, y, size, txt) {
  return __h2d_label(x, y, size, txt, "#1b1b1b").replace("<text ", "<text stroke=\"#ffffff\" stroke-width=\"4\" " +
         "stroke-linejoin=\"round\" paint-order=\"stroke\" ");
}

function _h2d_piece(ctx, c) {
  var p = c.p, x = c.cx, y = c.cy, R = 11.3, key, m, i, s;

  if (p == "hex") return "";
  if (p == "ptg") return __h2d_stone(ctx, x, y, 4.8, "t");
  if (p == "ptr") return __h2d_stone(ctx, x, y, 4.8, "u");
  if (p == "ptb") return __h2d_stone(ctx, x, y, 4.8, "s");

  if (_h2d_stones[p])  return __h2d_stone(ctx, x, y, R, p);
  // numbers and letters mark empty points: only the label, with a white halo over the lines
  if (_h2d_numbers[p]) return _h2d_mark(x, y, 16, _h2d_numbers[p]);
  if (_h2d_letters[p]) return _h2d_mark(x, y - .8, 17, _h2d_letters[p]);
  if (_h2d_tri[p])     { key = _h2d_tri[p]; return __h2d_stone(ctx, x, y, R, key) + __h2d_triangle(x, y + .8, 6.2, __h2d_ink(key)); }

  // blocked cells
  if (p == "h" || p == "h1" || p == "kh") {
    s = "<rect x=\"" + (x - 8) + "\" y=\"" + (y - 8) + "\" width=\"16\" height=\"16\" rx=\"2.5\" fill=\"" + __h2d_grad(ctx, "k") +
        "\" stroke=\"#000\" stroke-width=\".6\" filter=\"" + __h2d_shadow(ctx) + "\"/>";
    if (p != "h") s += "<rect x=\"" + (x - 3.5) + "\" y=\"" + (y - 3.5) + "\" width=\"7\" height=\"7\" rx=\"1\" fill=\"#b9bec8\"/>";
    return s;
  }

  // stacks: digits 1-5 = black stack of 1-5, 6-9,0 = white stack of 1-5
  if (/^[0-9]$/.test(p)) {
    var n = parseInt(p, 10), col = (n >= 1 && n <= 5) ? "x" : "w", h = (n >= 1 && n <= 5) ? n : (n == 0 ? 5 : n - 5), sl = [];
    for (i = 0; i < h; i++) sl.push(col);
    return _h2d_stack(ctx, x, y, sl);
  }
  if (p == "ww6" || p == "xx6") return _h2d_stack(ctx, x, y, [p.charAt(0),p.charAt(0),p.charAt(0),p.charAt(0),p.charAt(0),p.charAt(0)]);
  if (/^[rwxe]{3}$/.test(p)) {   // [abc]: first letter is the bottom piece, e = empty
    var sl3 = [];
    for (i = 0; i < 3; i++) sl3.push(_h2d_coinKey[p.charAt(i)] || "");
    return _h2d_stack(ctx, x, y, sl3);
  }

  m = /^a_(.)$/.exec(p);
  if (m && _h2d_arrows[m[1]] != null) {
    var a = _h2d_arrows[m[1]] * Math.PI / 180, ex = x + 8.5 * Math.cos(a), ey = y - 8.5 * Math.sin(a);
    return "<path d=\"M" + __h2d_f(x - 6 * Math.cos(a)) + "," + __h2d_f(y + 6 * Math.sin(a)) + "L" + __h2d_f(x + 3 * Math.cos(a)) + "," +
           __h2d_f(y - 3 * Math.sin(a)) + "\" stroke=\"#1a1208\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>" +
           __h2d_arrow(ex - 3.2 * Math.cos(a), ey + 3.2 * Math.sin(a), 6.5, _h2d_arrows[m[1]], 0, "#1a1208");
  }

  m = /^dice_([bw])([1-6])$/.exec(p);
  if (m) {
    var dk = m[1] == "b" ? "s" : "w", pip = m[1] == "b" ? "#e9f6ff" : "#1b1b1b", pp = _h2d_pips[m[2]];
    s = "<rect x=\"" + (x - 9) + "\" y=\"" + (y - 9) + "\" width=\"18\" height=\"18\" rx=\"4\" fill=\"" + __h2d_grad(ctx, dk) +
        "\" stroke=\"" + __h2d_pal[dk][3] + "\" stroke-width=\".6\" filter=\"" + __h2d_shadow(ctx) + "\"/>";
    for (i = 0; i < pp.length; i++)
      s += "<circle cx=\"" + (x + pp[i][0] * 4.6) + "\" cy=\"" + (y + pp[i][1] * 4.6) + "\" r=\"1.8\" fill=\"" + pip + "\"/>";
    return s;
  }

  // anything else: the original picture, in the old tile position
  return __h2d_image(c.path + p + ".gif", x - 13, y - 8, 26, 24);
}

// ---------------------------------------------------------------------------
// Parser (unchanged from the original hex2diagp, except for its last line)
// ---------------------------------------------------------------------------

function _h2d_parse(boardstr,gifpath) {
	// parse boardstr
    strlength = boardstr.length;
    strpos = 0;
    curchar = boardstr.charAt(strpos);

	// an integer follows that gives the initial number of coluns
    initCols =0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
       initCols = 10*initCols + parseInt(curchar);
	 strpos++;
	 curchar = boardstr.charAt(strpos);
    }

    if (curchar == ",") 	// skip the comma
	curchar = boardstr.charAt(++strpos);

	// now an integer follows that gives the number of columns in the middle of the Hex
    middleCols =0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
       middleCols = 10*middleCols + parseInt(curchar);
	 strpos++;
	 curchar = boardstr.charAt(strpos);
    }

    if (curchar == ",") 	// skip the comma
	curchar = boardstr.charAt(++strpos);

	// now an integer follows that gives the number of columns in the last row
    endCols =0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
       endCols = 10*endCols + parseInt(curchar);
	 strpos++;
	 curchar = boardstr.charAt(strpos);
    }

    if (curchar == ",")	// skip the comma
	curchar = boardstr.charAt(++strpos);

    // ***************************************************************************
    // and now we get the part that describes the board description, hence:

    nbrows     = (middleCols - initCols + 1) + (middleCols - endCols);
    nbcolumns  = initCols;
    middleRow  = middleCols - initCols + 1;
    row        = 1; 
    column     = 1;
    increasing = true;     // are the columns still increasing?

    // ** make hex top border

      //  First found out how many spaces are needed
      // this depends on how much rows are until the largest middle one
      //  If there are N rows until the middle one (including this one)
      // then there should be floor((N+1)/2) full spaces 
      // plus half one if the difference is even 

      nempties = Math.floor((middleRow-row+1)/2);

      if ((middleRow-row)%2 == 0)
        drawhalfhex("empty",gifpath);

      for (i=0;i<nempties;i++)
        drawhex("empty",gifpath,0,0);

      for (i=0;i<nbcolumns;i++)
        drawhex("hexu",gifpath,0,0);

      drawnewrow();

      if ((middleRow-row)%2 == 0)
        drawhalfhex("empty",gifpath);

      for (i=0;i<nempties-1;i++)
        drawhex("empty",gifpath,0,0);

      drawhex("hexl",gifpath,0,0);

     // ***********************

    while (strpos < strlength) {

      curchar = boardstr.charAt(strpos);
      check = 0; // check tells: did we match this char?

	// options: what are we reading in the string

  	  // first case: a lower case letter from the alphabet
        if ( (("a" <= curchar) && (curchar <= "z")) ||
             (("0" <= curchar) && (curchar <= "9")) ) {

          drawhex( curchar,gifpath, 
                   (row<=middleRow?middleRow-row:0)+column,    // give row
                   (row<=middleRow?0:row-middleRow)+column );  // give col
 	  column++;
          strpos++; 
 	  check = 1;
        }
	
        // second case: upper case letter from alphabet
        if (("A" <= curchar) && (curchar <= "Z") ) {

          drawhex( "k" + curchar.toLowerCase(), gifpath, 
                   (row<=middleRow?middleRow-row:0)+column,    // give row
                   (row<=middleRow?0:row-middleRow)+column );  // give col

          column++;
          strpos++; 
          check = 1;
        }
	
        // third case: end of row marker: '/'
       if (curchar == "/") {     // sometimes we have already skipped them

              row++; 
              column = 1;
              strpos++; 
              check = 1;

              if (increasing) {

                drawhex("hexrt",gifpath,0,0);
                nbcolumns++;
                nempties = Math.floor((middleRow-row+1)/2);
                if (((nbcolumns-1) == middleCols) && (middleCols <= endCols)) 
                  break;        // the board is a hexagonal trapezoid!
  	          drawnewrow();

                if ((middleRow-row)%2 == 0)
                  drawhalfhex("empty",gifpath);

                for (i=0;i<nempties-1;i++)
                  drawhex("empty",gifpath,0,0);

                if (nbcolumns == middleCols)
                   increasing = false; 
                else
                   drawhex("hexl",gifpath,0,0);
 
              } else {

                if (nbcolumns == middleCols)
                  drawhalfhex("hexrbhalf",gifpath); // both left/right margins should be equal
                else
                  drawhex("hexrb",gifpath,0,0);
                nbcolumns--;
                nempties = Math.floor((row-middleRow+1)/2);
  	          drawnewrow();

                if ((middleRow-row)%2 == 0)
                  drawhalfhex("empty",gifpath);

                for (i=0;i<nempties;i++)
                  drawhex("empty",gifpath,0,0);
              }
       }

       // forth case: point: empty square
       if (  (curchar == ".")||(curchar == ";")||(curchar == ":")||(curchar == ",")) {

           switch (curchar) {
             case ".": picture = "hex";  break;
             case ";": picture = "ptg";  break;   // with green dot
             case ":": picture = "ptr";  break;   // with red dot
             case ",": picture = "ptb";  break;   // with blue dot
           }

           drawhex( picture,gifpath, 
                   (row<=middleRow?middleRow-row:0)+column,    // give row
                   (row<=middleRow?0:row-middleRow)+column );  // give col
	   column++;
	   check = 1;
	   strpos++;
       }

       // fifh case: more stacks
       if (curchar == "[") {

           picture = boardstr.charAt(++strpos) + boardstr.charAt(++strpos) + boardstr.charAt(++strpos);

           strpos++ // skip the ']'

           drawhex( picture,gifpath, 
                   (row<=middleRow?middleRow-row:0)+column,    // give row
                   (row<=middleRow?0:row-middleRow)+column );  // give col
	   column++;
	   check = 1;
	   strpos++;
       }

       // sixth case: special symbols
       if (curchar == "@") {

          strpos++; 
          curchar = boardstr.charAt(strpos);

          switch (curchar) {
             
             case "a" :  // ARROWS
               picture = "a_" + boardstr.charAt(++strpos);
               break;

             case "d" :  // DICES
               picture = "dice_" + boardstr.charAt(++strpos) + boardstr.charAt(++strpos);
               break;

          }  // end switch


          drawhex( picture,gifpath, 
                   (row<=middleRow?middleRow-row:0)+column,    // give row
                   (row<=middleRow?0:row-middleRow)+column );  // give col
	  column++;
	  check = 1;
	  strpos++;
       }

       // if character hasn't been matched, we just skip it this avoids infinite loops
       if (check == 0) strpos++;
    
   }

  if (middleCols == endCols)
     drawhalfhex("hexrbhalf",gifpath); // both left/right margins should be equal
  else
     drawhex("hexrb",gifpath,0,0);
}
