// board2diag: Written by Joao Neto based on code by Hans Bodlaender (c) 2001, 2002
//
// Non-commercial use is permitted: `no fee - no guarantee'
// For commercial use, ask Hans at hans@chessvariants.com and Joao at jpn@di.fc.ul.pt
//
// 2026 graphics update: the board is now drawn as one crisp, scalable SVG
// (thin wood-brown grid, glossy shaded stones with soft shadows). The public
// interface is unchanged: board2diag(str), boardgv2diag(str), board2diagp(str,path),
// drawsquare(pict,path,row,col) and drawnewrow() take the same arguments, the
// diagram keeps the same size (22x22 pixels per point) and every point keeps
// its "cell a1" tooltip. Codes without a vector drawing use the original .gif.

// ---------------------------------------------------------------------------
// Shared vector painter (stones, coins, symbols). All names are prefixed with
// __b2d_ so that several diagram scripts can be loaded on the same page.
// ---------------------------------------------------------------------------

var __b2d_pal = {   // light, mid, dark, rim, ink (glyph colour on top of it)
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

function __b2d_ctx(prefix) {
  if (!window.__b2d_count) window.__b2d_count = 0;
  window.__b2d_count++;
  return { id: prefix + window.__b2d_count + "_", defs: {} };
}

function __b2d_grad(ctx, key) {
  var id = ctx.id + "g" + key;
  if (!ctx.defs[id]) {
    var c = __b2d_pal[key] || __b2d_pal.q;
    var mid = (key == "x" || key == "k") ? ".35" : (key == "w" ? ".55" : ".45");
    ctx.defs[id] = "<radialGradient id=\"" + id + "\" cx=\".35\" cy=\".3\" r=\".8\">" +
      "<stop offset=\"0\" stop-color=\"" + c[0] + "\"/>" +
      "<stop offset=\"" + mid + "\" stop-color=\"" + c[1] + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + c[2] + "\"/></radialGradient>";
  }
  return "url(#" + id + ")";
}

function __b2d_sideGrad(ctx, key) {    // horizontal shading for the side of a coin
  var id = ctx.id + "h" + key;
  if (!ctx.defs[id]) {
    var c = __b2d_pal[key] || __b2d_pal.q;
    ctx.defs[id] = "<linearGradient id=\"" + id + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">" +
      "<stop offset=\"0\" stop-color=\"" + c[2] + "\"/>" +
      "<stop offset=\".3\" stop-color=\"" + c[0] + "\"/>" +
      "<stop offset=\".55\" stop-color=\"" + c[1] + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + c[2] + "\"/></linearGradient>";
  }
  return "url(#" + id + ")";
}

function __b2d_shadow(ctx) {
  var id = ctx.id + "sh";
  if (!ctx.defs[id])
    ctx.defs[id] = "<filter id=\"" + id + "\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"170%\">" +
      "<feDropShadow dx=\".9\" dy=\"1.3\" stdDeviation=\".9\" flood-color=\"#000\" flood-opacity=\".42\"/></filter>";
  return "url(#" + id + ")";
}

function __b2d_defs(ctx) {
  var s = "";
  for (var k in ctx.defs) s += ctx.defs[k];
  return s ? "<defs>" + s + "</defs>" : "";
}

function __b2d_ink(key) { return (__b2d_pal[key] || __b2d_pal.q)[4]; }

function __b2d_f(n) { return Math.round(n * 100) / 100; }

function __b2d_esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

// a glossy stone with a soft drop shadow
function __b2d_stone(ctx, cx, cy, r, key) {
  var c = __b2d_pal[key] || __b2d_pal.q, f = __b2d_f;
  return "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r) + "\" fill=\"" + __b2d_grad(ctx, key) +
         "\" stroke=\"" + c[3] + "\" stroke-width=\".5\" filter=\"" + __b2d_shadow(ctx) + "\"/>";
}

// glossy ring (hollow stone)
function __b2d_ring(ctx, cx, cy, r, key) {
  var c = __b2d_pal[key] || __b2d_pal.q, f = __b2d_f, w = r * .38;
  return "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r - w / 2) + "\" fill=\"none\" stroke=\"" +
         c[3] + "\" stroke-width=\"" + f(w + 1) + "\" filter=\"" + __b2d_shadow(ctx) + "\"/>" +
         "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r - w / 2) + "\" fill=\"none\" stroke=\"" +
         __b2d_grad(ctx, key) + "\" stroke-width=\"" + f(w) + "\"/>";
}

// text (digit or letter) on a stone
function __b2d_label(cx, cy, size, txt, ink) {
  return "<text x=\"" + __b2d_f(cx) + "\" y=\"" + __b2d_f(cy) + "\" dy=\".36em\" text-anchor=\"middle\" " +
         "font-family=\"Georgia,'Times New Roman',serif\" font-weight=\"bold\" font-size=\"" + size +
         "\" fill=\"" + ink + "\">" + __b2d_esc(txt) + "</text>";
}

// triangle outline marker
function __b2d_triangle(cx, cy, r, ink) {
  var f = __b2d_f, a = r * 0.866;
  return "<path d=\"M" + f(cx) + "," + f(cy - r) + " L" + f(cx + a) + "," + f(cy + r / 2) + " L" + f(cx - a) + "," +
         f(cy + r / 2) + "Z\" fill=\"none\" stroke=\"" + ink + "\" stroke-width=\"" + f(r * .26) +
         "\" stroke-linejoin=\"round\"/>";
}

// five pointed star
function __b2d_star(cx, cy, r, fill, stroke) {
  var d = "", i, a, rr;
  for (i = 0; i < 10; i++) {
    a = -Math.PI / 2 + i * Math.PI / 5;
    rr = (i % 2) ? r * .42 : r;
    d += (i ? "L" : "M") + __b2d_f(cx + rr * Math.cos(a)) + "," + __b2d_f(cy + rr * Math.sin(a));
  }
  return "<path d=\"" + d + "Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" +
         __b2d_f(r * .1) + "\" stroke-linejoin=\"round\"/>";
}

// crown
function __b2d_crown(cx, cy, r, fill, stroke) {
  var p = [[-.72, .5], [-.8, -.38], [-.38, .02], [0, -.6], [.38, .02], [.8, -.38], [.72, .5]], d = "", i;
  for (i = 0; i < p.length; i++)
    d += (i ? "L" : "M") + __b2d_f(cx + p[i][0] * r) + "," + __b2d_f(cy + p[i][1] * r);
  var s = "<path d=\"" + d + "Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" +
          __b2d_f(r * .09) + "\" stroke-linejoin=\"round\"/>";
  s += "<circle cx=\"" + __b2d_f(cx - .8 * r) + "\" cy=\"" + __b2d_f(cy - .46 * r) + "\" r=\"" + __b2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  s += "<circle cx=\"" + __b2d_f(cx) + "\" cy=\"" + __b2d_f(cy - .7 * r) + "\" r=\"" + __b2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  s += "<circle cx=\"" + __b2d_f(cx + .8 * r) + "\" cy=\"" + __b2d_f(cy - .46 * r) + "\" r=\"" + __b2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  return s;
}

// arrow head (single) or double arrow, pointing at angle (degrees, 0 = east, counter-clockwise)
function __b2d_arrow(cx, cy, r, deg, dbl, ink) {
  var d = dbl ? "M-1,0 L-.38,-.52 L-.38,-.2 L.38,-.2 L.38,-.52 L1,0 L.38,.52 L.38,.2 L-.38,.2 L-.38,.52Z"
              : "M.75,0 L-.45,-.62 L-.22,0 L-.45,.62Z";
  return "<path d=\"" + d + "\" transform=\"translate(" + __b2d_f(cx) + "," + __b2d_f(cy) + ") rotate(" + (-deg) +
         ") scale(" + __b2d_f(r) + ")\" fill=\"" + ink + "\" stroke=\"" + ink + "\" stroke-width=\"" + __b2d_f(.08) +
         "\" stroke-linejoin=\"round\"/>";
}

// one coin of a stack, seen slightly from above. yb = centre of its bottom rim.
function __b2d_coin(ctx, cx, yb, w, ry, t, key, marked) {
  var f = __b2d_f, hw = w / 2, yt = yb - t, c = __b2d_pal[key] || __b2d_pal.q, s = "";
  if (key) {
    s += "<path d=\"M" + f(cx - hw) + "," + f(yt) + " L" + f(cx - hw) + "," + f(yb) + " A" + f(hw) + "," + f(ry) +
         " 0 0 0 " + f(cx + hw) + "," + f(yb) + " L" + f(cx + hw) + "," + f(yt) + "Z\" fill=\"" + __b2d_sideGrad(ctx, key) +
         "\" stroke=\"" + c[3] + "\" stroke-width=\".6\"/>";
    s += "<ellipse cx=\"" + f(cx) + "\" cy=\"" + f(yt) + "\" rx=\"" + f(hw) + "\" ry=\"" + f(ry) + "\" fill=\"" +
         __b2d_grad(ctx, key) + "\" stroke=\"" + c[3] + "\" stroke-width=\".6\"/>";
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
function __b2d_stack(ctx, cx, ybottom, w, ry, t, slots, marks) {
  var s = "", i, top = -1;
  for (i = 0; i < slots.length; i++) if (slots[i] || marks[i]) top = i;
  if (top < 0) return "";
  if (slots[0])   // contact shadow
    s += "<ellipse cx=\"" + __b2d_f(cx + .8) + "\" cy=\"" + __b2d_f(ybottom + 1.2) + "\" rx=\"" + __b2d_f(w / 2 + .8) +
         "\" ry=\"" + __b2d_f(ry + .8) + "\" fill=\"#000\" opacity=\".28\"/>";
  for (i = 0; i <= top; i++)
    s += __b2d_coin(ctx, cx, ybottom - i * t, w, ry, t, slots[i], marks[i]);
  return s;
}

// fallback for codes without a vector drawing: the original picture
function __b2d_image(src, x, y, w, h) {
  return "<image x=\"" + __b2d_f(x) + "\" y=\"" + __b2d_f(y) + "\" width=\"" + w + "\" height=\"" + h +
         "\" href=\"" + __b2d_esc(src) + "\" xlink:href=\"" + __b2d_esc(src) + "\" preserveAspectRatio=\"none\"/>";
}

// shared row-break hook (board2diag.js and hex2diag.js both define drawnewrow)
function drawnewrow() {
  if (typeof window.__diagRowHook == "function") window.__diagRowHook();
  else document.write("<BR>");
}
// ---------------------------------------------------------------------------


var _b2d_buf = null;      // when not null, drawsquare() records cells here

function drawsquare(pict,pictpath,row,col) {

  if (_b2d_buf) {
    _b2d_buf[_b2d_buf.length - 1].push({ p: pict, path: pictpath, row: row, col: col });
    return;
  }
  // called on its own (outside board2diagp): draw this single point
  document.write(_b2d_render([[{ p: pict, path: pictpath, row: row, col: col }]], pictpath));
}

function board2diag(boardstr) {
	board2diagp(boardstr,"");
}

function boardgv2diag(boardstr) {  //jpn note: to use in the WGA website
	board2diagp(boardstr,"board2diag/");
}

function board2diagp(boardstr,gifpath) {

  var oldHook = window.__diagRowHook;
  _b2d_buf = [[]];
  window.__diagRowHook = function () { _b2d_buf.push([]); };
  try {
    _b2d_parse(boardstr,gifpath);
  } finally {
    window.__diagRowHook = oldHook;
    var rows = _b2d_buf;
    _b2d_buf = null;
    document.write(_b2d_render(rows, gifpath));
  }
  document.write("<br>");
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

var _b2d_S = 22;   // pixels per point

function _b2d_kind(p) {
  if (p == "z") return "hole";
  if (p.indexOf("cell") == 0) return "empty";
  if (p.indexOf("pt_") == 0) return "dot";
  if (p.indexOf("ptg") == 0) return "green";
  if (p.indexOf("ptr") == 0) return "red";
  if (p.indexOf("star") == 0) return "star";
  return "piece";
}

function _b2d_render(rows, gifpath) {

  var S = _b2d_S, H = S / 2, f = __b2d_f;
  var ctx = __b2d_ctx("b2d");
  var nr = rows.length, nc = 0, i, j, k;
  while (nr > 0 && rows[nr - 1].length == 0) nr--;          // ignore a trailing empty row
  for (i = 0; i < nr; i++) if (rows[i].length > nc) nc = rows[i].length;
  if (nr == 0 || nc == 0) return "";

  function cell(r, c) { return (r >= 0 && r < nr && c >= 0 && c < rows[r].length) ? rows[r][c] : null; }
  function kindAt(r, c) { var x = cell(r, c); return x ? _b2d_kind(x.p) : "none"; }
  function solid(r, c) { var k = kindAt(r, c); return k != "none" && k != "hole"; }
  function open(r, c) {
    if (r < 0) return !bu;
    if (r >= nr) return !bd;
    if (c < 0) return !bl;
    if (c >= nc) return !br;
    return solid(r, c);
  }
  function hasStarNb(r, c) {
    return kindAt(r-1,c-1) == "star" || kindAt(r-1,c+1) == "star" || kindAt(r+1,c-1) == "star" || kindAt(r+1,c+1) == "star";
  }
  function starish(r, c) {
    var k = kindAt(r, c);
    return k == "star" || (k == "piece" && hasStarNb(r, c));
  }

  // board edges given by the "lurd" prefix (globals set by the parser)
  var bu = (typeof uborder != "undefined" && uborder == 1), bd = (typeof dborder != "undefined" && dborder == 1),
      bl = (typeof lborder != "undefined" && lborder == 1), br = (typeof rborder != "undefined" && rborder == 1);

  var thin = "", thick = "", diag = "", marks = "", pieces = "", tips = "";
  var lineW = 1.1, edgeW = 1.9;

  for (i = 0; i < nr; i++) for (j = 0; j < rows[i].length; j++) {
    var c = rows[i][j], kind = _b2d_kind(c.p), x = j * S + H, y = i * S + H;
    if (kind == "hole") continue;

    // which half-lines leave this point?
    var up    = i == 0 ? !bu : solid(i - 1, j);
    var down  = i == nr - 1 ? !bd : solid(i + 1, j);
    var left  = j == 0 ? !bl : solid(i, j - 1);
    var right = j == rows[i].length - 1 ? (j == nc - 1 ? !br : false) : solid(i, j + 1);

    // a line segment is drawn bold when it is not shared by two squares of the board
    // (outer edges, and the edges around holes and missing corners)
    function seg(cond, bold, d) { if (cond) { if (bold) thick += d; else thin += d; } }
    seg(left,  !(open(i-1,j-1) && open(i-1,j) && open(i+1,j-1) && open(i+1,j)), "M" + f(x - H) + "," + y + "H" + x);
    seg(right, !(open(i-1,j) && open(i-1,j+1) && open(i+1,j) && open(i+1,j+1)), "M" + x + "," + y + "H" + f(x + H));
    seg(up,    !(open(i-1,j-1) && open(i,j-1) && open(i-1,j+1) && open(i,j+1)), "M" + x + "," + f(y - H) + "V" + y);
    seg(down,  !(open(i,j-1) && open(i+1,j-1) && open(i,j+1) && open(i+1,j+1)), "M" + x + "," + y + "V" + f(y + H));

    if (starish(i, j)) {
      var dd = [[-1,-1],[-1,1],[1,-1],[1,1]];
      for (k = 0; k < 4; k++)
        if (starish(i + dd[k][0], j + dd[k][1]))
          diag += "M" + x + "," + y + "L" + f(x + dd[k][1] * H) + "," + f(y + dd[k][0] * H);
    }

    if (kind == "dot")   marks += "<circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"2.6\" fill=\"#3b2810\"/>";
    if (kind == "green") marks += __b2d_stone(ctx, x, y, 4.6, "t");
    if (kind == "red")   marks += __b2d_stone(ctx, x, y, 4.6, "u");
    if (kind == "piece") pieces += _b2d_piece(ctx, c.p, c.path, x, y);

    tips += "<rect x=\"" + (j * S) + "\" y=\"" + (i * S) + "\" width=\"" + S + "\" height=\"" + S +
            "\" fill=\"#000\" fill-opacity=\"0\"><title>cell " +
            String.fromCharCode(64 + c.col).toLowerCase() + c.row + "</title></rect>";
  }

  var body = "";
  if (diag)  body += "<path d=\"" + diag + "\" stroke=\"#4a3115\" stroke-width=\"" + lineW + "\" stroke-linecap=\"round\" fill=\"none\"/>";
  if (thin)  body += "<path d=\"" + thin + "\" stroke=\"#4a3115\" stroke-width=\"" + lineW + "\" stroke-linecap=\"square\" fill=\"none\"/>";
  if (thick) body += "<path d=\"" + thick + "\" stroke=\"#3b2810\" stroke-width=\"" + edgeW + "\" stroke-linecap=\"square\" fill=\"none\"/>";
  body += marks + pieces + tips;

  return "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" class=\"board2diag\" width=\"" +
         (nc * S) + "\" height=\"" + (nr * S) + "\" viewBox=\"0 0 " + (nc * S) + " " + (nr * S) +
         "\" style=\"vertical-align:bottom;overflow:visible\">" + __b2d_defs(ctx) + body + "</svg>";
}

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

var _b2d_stones  = { o:"o", p:"p", q:"q", s:"s", t:"t", u:"u", v:"v", w:"w", x:"x" };
var _b2d_numbers = { a:"1", c:"2", d:"3", e:"4", f:"5", i:"6", j:"7", k:"8", n:"9" };
var _b2d_letters = { ka:"a", kc:"b", kd:"c", ke:"d", kf:"e", ki:"f", kj:"x", kk:"y", kn:"z" };
var _b2d_stars   = { b:"q", g:"t", l:"s", m:"v", r:"u", y:"p" };     // star discs
var _b2d_crowns  = { kb:"q", kg:"t", kl:"s", km:"v", kr:"u", ky:"p" };
var _b2d_tri     = { ko:"o", kp:"p", kq:"q", ks:"s", kt:"t", ku:"u", kv:"v", kw:"w", kx:"x" };
var _b2d_chessC  = { p:"p", s:"s", t:"t", u:"u", v:"v", x:"x" };
var _b2d_rot     = { n:[90,0], s:[270,0], e:[0,0], w:[180,0], "1":[45,0], "2":[315,0], "3":[225,0], "4":[135,0],
                     h:[0,1], v:[90,1], "5":[45,1], "6":[135,1] };

// simple chess silhouettes in a 20x20 box
var _b2d_chess = {
  r: "M5 17h10v-2h-1.4l-.9-5.5h1.8V5h-2v1.6h-1.6V5H9.1v1.6H7.5V5h-2v4.5h1.8L6.4 15H5z",
  b: "M5 17.2h10v-1.9H5zM7.1 14.6h5.8c.6-2.4-.6-5.1-2.9-7.3-2.3 2.2-3.5 4.9-2.9 7.3zM10 3.4a1.3 1.3 0 1 0 0 2.6a1.3 1.3 0 1 0 0-2.6z",
  n: "M6.2 17.2h9.3v-1.5c0-3.5-.6-6.6-2.5-8.7-.9-1-2-1.6-3.2-1.8l-.7-1.6-1 1.8c-1.6.7-2.8 2-3.4 3.8l-.6 2.1c.3.7 1.1 1 1.8.6l1.4-.9 1.3.3c-.8 1.6-2.3 3-2.4 5.9z",
  q: "M5 17.2h10v-1.9H5zM6 14.6h8l1.4-7.2-3 3.1L10 5.2l-2.4 5.3-3-3.1zM4.6 6.6a1.1 1.1 0 1 0 0 .01zM10 3.6a1.1 1.1 0 1 0 0 .01zM15.4 6.6a1.1 1.1 0 1 0 0 .01z"
};

function _b2d_mark(x, y, size, txt) {
  return __b2d_label(x, y, size, txt, "#1b1b1b").replace("<text ", "<text stroke=\"#ffffff\" stroke-width=\"4\" " +
         "stroke-linejoin=\"round\" paint-order=\"stroke\" ");
}

function _b2d_piece(ctx, p, path, x, y) {
  var R = 10.3, s, key, m;

  if (_b2d_stones[p]) return __b2d_stone(ctx, x, y, R, p);

  // numbers and letters mark empty points: only the label, with a white halo over the lines
  if (_b2d_numbers[p]) return _b2d_mark(x, y, 14, _b2d_numbers[p]);
  if (_b2d_letters[p]) return _b2d_mark(x, y - .8, 15, _b2d_letters[p]);

  if (_b2d_stars[p]) {
    key = _b2d_stars[p];
    return __b2d_stone(ctx, x, y, R, key) + __b2d_star(x, y + .4, 6.8, __b2d_pal[key][0], __b2d_pal[key][3]);
  }
  if (_b2d_crowns[p]) {
    key = _b2d_crowns[p];
    return __b2d_stone(ctx, x, y, R, key) + __b2d_crown(x, y + .6, 6.6, __b2d_pal[key][0], __b2d_pal[key][3]);
  }
  if (_b2d_tri[p]) {
    key = _b2d_tri[p];
    return __b2d_stone(ctx, x, y, R, key) + __b2d_triangle(x, y + .8, 5.6, __b2d_ink(key));
  }
  if (p == "h" || p == "kh") return __b2d_stone(ctx, x, y, R, "n");
  if (p == "h1") return __b2d_ring(ctx, x, y, R, "n");

  // connecting pieces: connect_<color><0..15>; bits 8=ul 4=dl 2=dr 1=ur
  m = /^connect_([uxw])(\d*)$/.exec(p);
  if (m) {
    key = { u: "u", x: "x", w: "w" }[m[1]];
    var bits = m[2] == "" ? 0 : parseInt(m[2], 10), c = __b2d_pal[key], H = _b2d_S / 2;
    var dirs = [[8, -1, -1], [4, -1, 1], [2, 1, 1], [1, 1, -1]], br = "", k;
    for (k = 0; k < 4; k++) if (bits & dirs[k][0])
      br += "M" + x + "," + y + "L" + (x + dirs[k][1] * H) + "," + (y + dirs[k][2] * H);
    s = "";
    if (br) s += "<path d=\"" + br + "\" stroke=\"" + c[3] + "\" stroke-width=\"6.4\" fill=\"none\"/>" +
                 "<path d=\"" + br + "\" stroke=\"" + c[1] + "\" stroke-width=\"4.6\" fill=\"none\"/>";
    return s + __b2d_stone(ctx, x, y, R, key);
  }

  // rotating pieces: rotate_<t|u><direction>
  m = /^rotate_([tu])(.)$/.exec(p);
  if (m && _b2d_rot[m[2]]) {
    key = m[1];
    return __b2d_stone(ctx, x, y, R, key) + __b2d_arrow(x, y, 7, _b2d_rot[m[2]][0], _b2d_rot[m[2]][1], "#141414");
  }

  // chess pieces: chess_<color><b|n|q|r>
  m = /^chess_(.)(.)$/.exec(p);
  if (m && _b2d_chessC[m[1]] && _b2d_chess[m[2]]) {
    key = _b2d_chessC[m[1]];
    var ink = __b2d_ink(key), edge = (ink == "#111111" || ink == "#1b1b1b") ? "#ffffff" : "#000000";
    return __b2d_stone(ctx, x, y, R, key) +
           "<path d=\"" + _b2d_chess[m[2]] + "\" transform=\"translate(" + (x - 7.6) + "," + (y - 7.9) + ") scale(.76)\" fill=\"" +
           ink + "\" stroke=\"" + edge + "\" stroke-opacity=\".35\" stroke-width=\".6\" stroke-linejoin=\"round\"/>";
  }

  // anything else: the original picture
  return __b2d_image(path + p + ".gif", x - _b2d_S / 2, y - _b2d_S / 2, _b2d_S, _b2d_S);
}

// ---------------------------------------------------------------------------
// Parser (unchanged from the original board2diagp, except for its last line)
// ---------------------------------------------------------------------------

function _b2d_parse(boardstr,gifpath) {
	// parse boardstr
    strlength = boardstr.length;
    strpos = 0;
	// first, determine which sides are existent
	// this is done by having names u (upper), l (left), r(right), or d (down)
    curchar = boardstr.charAt(strpos);

    dborder=0;  lborder=0;  rborder=0;   uborder=0;
    strpos=0;

    while (("a" <= curchar) && (curchar <= "z"))
    {
	if (curchar == "d"){dborder=1;}
	if (curchar == "u"){uborder=1;}
	if (curchar == "l"){lborder=1;}
	if (curchar == "r"){rborder=1;}
	strpos ++;
	curchar = boardstr.charAt(strpos);
    }
    borderoption = parseInt(curchar);

	// skip a possible comma
    if (curchar == ",")
    {
	strpos ++;
	curchar = boardstr.charAt(strpos);
    }

	// now, an integer follows that gives the number of rows
    nbrows =0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
         nbrows = 10*nbrows + parseInt(curchar);
	 strpos++;
	 curchar = boardstr.charAt(strpos);
    }

	// skip the comma
    if (curchar == ",")
    {
	strpos ++;
	curchar = boardstr.charAt(strpos);
    }

	// now an integer follows that gives the number of columns
    nbcolumns =0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
         nbcolumns = 10*nbcolumns + parseInt(curchar);
	 strpos++;
	 curchar = boardstr.charAt(strpos);
    }

	// skip the comma
    if (curchar == ",")
    {
	strpos ++;
	curchar = boardstr.charAt(strpos);
    }

	// and now we get the part that describes the board description, hence:
	// make diagram

    row = 1; column = 1;
    while (strpos < strlength) {

	curchar = boardstr.charAt(strpos);
      check = 0; // check tells: did we match this char?

	// options: what are we reading in the string

  	  // first case: a lower case letter from the alphabet
        if (("a" <= curchar) && (curchar <= "z") ) {
          drawsquare(curchar,gifpath,nbrows-row+1,column);
 	    column++;
            strpos++; 
 	    check = 1;
        }
	
        // second case: upper case letter from alphabet
        if (("A" <= curchar) && (curchar <= "Z") ) {
          drawsquare("k" + curchar.toLowerCase(),gifpath,nbrows-row+1,column);
	  column ++;
          strpos++; 
          check = 1;
        }
	
        // third case: digit
        if (("0" <= curchar) && (curchar <= "9")) {
           nbskips = parseInt(curchar);
           strpos++; 
           check = 1;
           curchar = boardstr.charAt(strpos);

           while (strpos < strlength && ("0" <= curchar) && (curchar <= "9")) {
              nbskips = 10*nbskips + parseInt(curchar);
	        strpos++;
	        curchar = boardstr.charAt(strpos); //
           }

           for (i=1; i <= nbskips; i++) {
	      picture = "cell";

            if ((row==1)      && (uborder==1))           picture = picture + "u";
            if ((row==nbrows) && (dborder==1))           picture = picture + "d";
            if ((column==1)   && (lborder==1))	         picture = picture + "l";
            if ((column == nbcolumns) && (rborder == 1)) picture = picture + "r";

            drawsquare(picture,gifpath,nbrows-row+1,column);
            column++;
	      if (column > nbcolumns) {
		  column = 1;
		  row ++;
		  if (row<=nbrows) drawnewrow();  // if it's the last row, don't change line
	      }
          } //for(i)
       }

       // forth case: end of row marker: '/'
       if (curchar == "/") {     // sometimes we have already skipped them
	   if (column > 1) {
              drawnewrow();
              row = row+1; 
              column = 1;
              strpos++; 
              check = 1;
	   }
       }

       // fifth case: point: empty square
       if (  (curchar == ".")||(curchar == ",")||(curchar == ";")
           ||(curchar == ":")||(curchar == "*")) {

           hasU = hasD = hasL = hasR = hasStar = false;

           switch (curchar) {
             case ".": picture = "cell";   
                       break;
             case ",": picture = "pt_";   // handicap point
                       break;
             case ";": picture = "ptg";   // with green dot
                       break;
             case ":": picture = "ptr";   // with red dot
                       break;
             case "*": picture = "star";  // with diagonal lines
                       hasStar = true;
                       break;
           }

           if ((row==1)      && (uborder==1))           hasU = true;
           if ((row==nbrows) && (dborder==1))           hasD = true;
           if ((column==1)   && (lborder==1))	        hasL = true;
           if ((column == nbcolumns) && (rborder == 1)) hasR = true;

           if (row!=1 && boardstr.charAt(strpos-nbcolumns-1) == "z")      hasU = true;
           if (row!=nbrows && boardstr.charAt(strpos+nbcolumns+1) == "z") hasD = true;
           if (column!=1 && boardstr.charAt(strpos-1) == "z")             hasL = true;
           if (column!=nbcolumns && boardstr.charAt(strpos+1) == "z")     hasR = true;

           if (hasU) picture = picture + "u";
           if (hasD) picture = picture + "d";
           if (hasL) picture = picture + "l";
           if (hasR) picture = picture + "r";

           // now, if it is a central cell, with diagonals...
           if (!hasU && !hasD && !hasL && !hasR && hasStar) {

              // and there are some non star cells...
              if (boardstr.charAt(strpos-nbcolumns-2) != "*")
                 picture = picture + '_ul';
              if (boardstr.charAt(strpos-nbcolumns  ) != "*")
                 picture = picture + '_ur';
              if (boardstr.charAt(strpos+nbcolumns  ) != "*")
                 picture = picture + '_dl';
              if (boardstr.charAt(strpos+nbcolumns+2) != "*")
                 picture = picture + '_dr';
           }

           drawsquare(picture,gifpath,nbrows-row+1,column);
	   column++;
	   check = 1;
	   strpos++;
       }

       // sixth case: specific piece games
       if (curchar == "@") {

          strpos++; 
          curchar = boardstr.charAt(strpos);

          switch (curchar) {
             
             case "c" :  // CONNECTING PIECES
               color   = boardstr.charAt(++strpos);
               curchar = boardstr.charAt(++strpos);
               number  = 8*parseInt(curchar);

               curchar = boardstr.charAt(++strpos);
               number += 4*parseInt(curchar);

               curchar = boardstr.charAt(++strpos);
               number += 2*parseInt(curchar);

               curchar = boardstr.charAt(++strpos);
               number += parseInt(curchar);

               picture = "connect_" + color + number;   
               break;
             
             case "r" :  // ROTATING PIECES
               color     = boardstr.charAt(++strpos);
               direction = boardstr.charAt(++strpos);
               picture   = "rotate_" + color + direction;   
               break;

             case "x" :  // CHESS PIECES
               color   = boardstr.charAt(++strpos);
               piece   = boardstr.charAt(++strpos);
               picture = "chess_" + color + piece;   
               break;
          }

          drawsquare(picture,gifpath,nbrows-row+1,column);
 	  column++;
          strpos++; 
 	  check = 1;
        }

	// if character hasn't been matched, we just skip it this avoids infinite loops
       if (check == 0) strpos++;
    
   }
}
