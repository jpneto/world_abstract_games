// towers2diag: Written by Joao Neto based on code by Hans Bodlaender (c) 2001, 2002
//
// Non-commercial use is permitted: `no fee - no guarantee'
// For commercial use, ask Hans at hans@chessvariants.com and Joao at jpn@di.fc.ul.pt
//
// 2026 graphics update: stacks are now drawn as 3D coins seen slightly from
// above (shaded tops and sides, contact shadow, marked pieces carry a small
// star), on a board drawn as one crisp, scalable SVG over the background
// picture. The public interface is unchanged: tower2diag(back,str),
// towergv2diag(back,str), tower2diagp(back,str,path), draw_tower(path,a..f),
// draw_empty(path), draw_empty_cell(path), draw_symbol(path,s) and isUpper(c)
// take the same arguments, and the board keeps its size (44 pixels per cell).

// ---------------------------------------------------------------------------
// Shared vector painter (stones, coins, symbols). All names are prefixed with
// __t2d_ so that several diagram scripts can be loaded on the same page.
// ---------------------------------------------------------------------------

var __t2d_pal = {   // light, mid, dark, rim, ink (glyph colour on top of it)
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

function __t2d_ctx(prefix) {
  if (!window.__t2d_count) window.__t2d_count = 0;
  window.__t2d_count++;
  return { id: prefix + window.__t2d_count + "_", defs: {} };
}

function __t2d_grad(ctx, key) {
  var id = ctx.id + "g" + key;
  if (!ctx.defs[id]) {
    var c = __t2d_pal[key] || __t2d_pal.q;
    var mid = (key == "x" || key == "k") ? ".35" : (key == "w" ? ".55" : ".45");
    ctx.defs[id] = "<radialGradient id=\"" + id + "\" cx=\".35\" cy=\".3\" r=\".8\">" +
      "<stop offset=\"0\" stop-color=\"" + c[0] + "\"/>" +
      "<stop offset=\"" + mid + "\" stop-color=\"" + c[1] + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + c[2] + "\"/></radialGradient>";
  }
  return "url(#" + id + ")";
}

function __t2d_sideGrad(ctx, key) {    // horizontal shading for the side of a coin
  var id = ctx.id + "h" + key;
  if (!ctx.defs[id]) {
    var c = __t2d_pal[key] || __t2d_pal.q;
    ctx.defs[id] = "<linearGradient id=\"" + id + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">" +
      "<stop offset=\"0\" stop-color=\"" + c[2] + "\"/>" +
      "<stop offset=\".3\" stop-color=\"" + c[0] + "\"/>" +
      "<stop offset=\".55\" stop-color=\"" + c[1] + "\"/>" +
      "<stop offset=\"1\" stop-color=\"" + c[2] + "\"/></linearGradient>";
  }
  return "url(#" + id + ")";
}

function __t2d_shadow(ctx) {
  var id = ctx.id + "sh";
  if (!ctx.defs[id])
    ctx.defs[id] = "<filter id=\"" + id + "\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"170%\">" +
      "<feDropShadow dx=\".9\" dy=\"1.3\" stdDeviation=\".9\" flood-color=\"#000\" flood-opacity=\".42\"/></filter>";
  return "url(#" + id + ")";
}

function __t2d_defs(ctx) {
  var s = "";
  for (var k in ctx.defs) s += ctx.defs[k];
  return s ? "<defs>" + s + "</defs>" : "";
}

function __t2d_ink(key) { return (__t2d_pal[key] || __t2d_pal.q)[4]; }

function __t2d_f(n) { return Math.round(n * 100) / 100; }

function __t2d_esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

// a glossy stone with a soft drop shadow
function __t2d_stone(ctx, cx, cy, r, key) {
  var c = __t2d_pal[key] || __t2d_pal.q, f = __t2d_f;
  return "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r) + "\" fill=\"" + __t2d_grad(ctx, key) +
         "\" stroke=\"" + c[3] + "\" stroke-width=\".5\" filter=\"" + __t2d_shadow(ctx) + "\"/>";
}

// glossy ring (hollow stone)
function __t2d_ring(ctx, cx, cy, r, key) {
  var c = __t2d_pal[key] || __t2d_pal.q, f = __t2d_f, w = r * .38;
  return "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r - w / 2) + "\" fill=\"none\" stroke=\"" +
         c[3] + "\" stroke-width=\"" + f(w + 1) + "\" filter=\"" + __t2d_shadow(ctx) + "\"/>" +
         "<circle cx=\"" + f(cx) + "\" cy=\"" + f(cy) + "\" r=\"" + f(r - w / 2) + "\" fill=\"none\" stroke=\"" +
         __t2d_grad(ctx, key) + "\" stroke-width=\"" + f(w) + "\"/>";
}

// text (digit or letter) on a stone
function __t2d_label(cx, cy, size, txt, ink) {
  return "<text x=\"" + __t2d_f(cx) + "\" y=\"" + __t2d_f(cy) + "\" dy=\".36em\" text-anchor=\"middle\" " +
         "font-family=\"Georgia,'Times New Roman',serif\" font-weight=\"bold\" font-size=\"" + size +
         "\" fill=\"" + ink + "\">" + __t2d_esc(txt) + "</text>";
}

// triangle outline marker
function __t2d_triangle(cx, cy, r, ink) {
  var f = __t2d_f, a = r * 0.866;
  return "<path d=\"M" + f(cx) + "," + f(cy - r) + " L" + f(cx + a) + "," + f(cy + r / 2) + " L" + f(cx - a) + "," +
         f(cy + r / 2) + "Z\" fill=\"none\" stroke=\"" + ink + "\" stroke-width=\"" + f(r * .26) +
         "\" stroke-linejoin=\"round\"/>";
}

// five pointed star
function __t2d_star(cx, cy, r, fill, stroke) {
  var d = "", i, a, rr;
  for (i = 0; i < 10; i++) {
    a = -Math.PI / 2 + i * Math.PI / 5;
    rr = (i % 2) ? r * .42 : r;
    d += (i ? "L" : "M") + __t2d_f(cx + rr * Math.cos(a)) + "," + __t2d_f(cy + rr * Math.sin(a));
  }
  return "<path d=\"" + d + "Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" +
         __t2d_f(r * .1) + "\" stroke-linejoin=\"round\"/>";
}

// crown
function __t2d_crown(cx, cy, r, fill, stroke) {
  var p = [[-.72, .5], [-.8, -.38], [-.38, .02], [0, -.6], [.38, .02], [.8, -.38], [.72, .5]], d = "", i;
  for (i = 0; i < p.length; i++)
    d += (i ? "L" : "M") + __t2d_f(cx + p[i][0] * r) + "," + __t2d_f(cy + p[i][1] * r);
  var s = "<path d=\"" + d + "Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" +
          __t2d_f(r * .09) + "\" stroke-linejoin=\"round\"/>";
  s += "<circle cx=\"" + __t2d_f(cx - .8 * r) + "\" cy=\"" + __t2d_f(cy - .46 * r) + "\" r=\"" + __t2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  s += "<circle cx=\"" + __t2d_f(cx) + "\" cy=\"" + __t2d_f(cy - .7 * r) + "\" r=\"" + __t2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  s += "<circle cx=\"" + __t2d_f(cx + .8 * r) + "\" cy=\"" + __t2d_f(cy - .46 * r) + "\" r=\"" + __t2d_f(r * .13) + "\" fill=\"" + fill + "\"/>";
  return s;
}

// arrow head (single) or double arrow, pointing at angle (degrees, 0 = east, counter-clockwise)
function __t2d_arrow(cx, cy, r, deg, dbl, ink) {
  var d = dbl ? "M-1,0 L-.38,-.52 L-.38,-.2 L.38,-.2 L.38,-.52 L1,0 L.38,.52 L.38,.2 L-.38,.2 L-.38,.52Z"
              : "M.75,0 L-.45,-.62 L-.22,0 L-.45,.62Z";
  return "<path d=\"" + d + "\" transform=\"translate(" + __t2d_f(cx) + "," + __t2d_f(cy) + ") rotate(" + (-deg) +
         ") scale(" + __t2d_f(r) + ")\" fill=\"" + ink + "\" stroke=\"" + ink + "\" stroke-width=\"" + __t2d_f(.08) +
         "\" stroke-linejoin=\"round\"/>";
}

// one coin of a stack, seen slightly from above. yb = centre of its bottom rim.
function __t2d_coin(ctx, cx, yb, w, ry, t, key, marked) {
  var f = __t2d_f, hw = w / 2, yt = yb - t, c = __t2d_pal[key] || __t2d_pal.q, s = "";
  if (key) {
    s += "<path d=\"M" + f(cx - hw) + "," + f(yt) + " L" + f(cx - hw) + "," + f(yb) + " A" + f(hw) + "," + f(ry) +
         " 0 0 0 " + f(cx + hw) + "," + f(yb) + " L" + f(cx + hw) + "," + f(yt) + "Z\" fill=\"" + __t2d_sideGrad(ctx, key) +
         "\" stroke=\"" + c[3] + "\" stroke-width=\".6\"/>";
    s += "<ellipse cx=\"" + f(cx) + "\" cy=\"" + f(yt) + "\" rx=\"" + f(hw) + "\" ry=\"" + f(ry) + "\" fill=\"" +
         __t2d_grad(ctx, key) + "\" stroke=\"" + c[3] + "\" stroke-width=\".6\"/>";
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
function __t2d_stack(ctx, cx, ybottom, w, ry, t, slots, marks) {
  var s = "", i, top = -1;
  for (i = 0; i < slots.length; i++) if (slots[i] || marks[i]) top = i;
  if (top < 0) return "";
  if (slots[0])   // contact shadow
    s += "<ellipse cx=\"" + __t2d_f(cx + .8) + "\" cy=\"" + __t2d_f(ybottom + 1.2) + "\" rx=\"" + __t2d_f(w / 2 + .8) +
         "\" ry=\"" + __t2d_f(ry + .8) + "\" fill=\"#000\" opacity=\".28\"/>";
  for (i = 0; i <= top; i++)
    s += __t2d_coin(ctx, cx, ybottom - i * t, w, ry, t, slots[i], marks[i]);
  return s;
}

// fallback for codes without a vector drawing: the original picture
function __t2d_image(src, x, y, w, h) {
  return "<image x=\"" + __t2d_f(x) + "\" y=\"" + __t2d_f(y) + "\" width=\"" + w + "\" height=\"" + h +
         "\" href=\"" + __t2d_esc(src) + "\" xlink:href=\"" + __t2d_esc(src) + "\" preserveAspectRatio=\"none\"/>";
}

// shared row-break hook (board2diag.js and hex2diag.js both define drawnewrow)
function drawnewrow() {
  if (typeof window.__diagRowHook == "function") window.__diagRowHook();
  else document.write("<BR>");
}
// ---------------------------------------------------------------------------


var _t2d_buf = null;      // when not null, the draw_* functions record cells here

// Called on their own (outside tower2diagp), the draw_* functions write one
// table cell, as they always did, now holding a 44x44 picture of the cell.
function _t2d_legacy(cell, bg) {
  var ctx = __t2d_ctx("t2d"), body = _t2d_cell(ctx, cell, 0, 0, 44);
  document.write("<td width=\"44\" height=\"1\"" + (bg ? " background=\"" + __t2d_esc(bg) + "\"" : "") + "><center>" +
    "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"44\" height=\"44\" style=\"display:block\">" +
    __t2d_defs(ctx) + body + "</svg></center></td>");
}

function _t2d_add(cell, bg) {
  if (_t2d_buf) _t2d_buf[_t2d_buf.length - 1].push(cell);
  else _t2d_legacy(cell, bg);
}

//*************************************************

function draw_empty(path) {
  _t2d_add({ t: "empty" });
}

//*************************************************

function draw_empty_cell(path) {
  _t2d_add({ t: "hole" }, document.body.background);
}

//*************************************************

function draw_tower(path,a,b,c,d,e,f) {
  _t2d_add({ t: "tower", s: [a,b,c,d,e,f] });
}

//*************************************************

function draw_symbol(path,s) {
  _t2d_add({ t: "symbol", s: s });
}

//*************************************************

function isUpper( c ) {
   return (("A"<=c) && (c<="Z"))
}

//*************************************************

function tower2diag(back,boardstr) {
 //  document.write(boardstr);
   tower2diagp(back,boardstr,"");
}

function towergv2diag(back,boardstr) {  //jpn note: to use in the WAG website
   tower2diagp(back, boardstr,"tower2diag/");
}

//*************************************************

function tower2diagp(background, boardstr, gifpath) {
  _t2d_buf = [[]];
  try {
    _t2d_parse(background, boardstr, gifpath);
  } finally {
    var rows = _t2d_buf;
    _t2d_buf = null;
    document.write(_t2d_render(rows, background));
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

var _t2d_coinKey = { x:"x", w:"w", r:"u", g:"t", b:"s", c:"q", m:"v", y:"p" };

// the contents of one cell (a stack or a symbol), in a C x C square at x0,y0
function _t2d_cell(ctx, c, x0, y0, C) {
  var cx = x0 + C / 2, k, n;
  if (c.t == "symbol")
    return "<text x=\"" + cx + "\" y=\"" + (y0 + C / 2) + "\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Georgia,'Times New Roman',serif\" " +
           "font-weight=\"bold\" font-size=\"26\" fill=\"#3b2810\" stroke=\"#fff3d6\" stroke-width=\".6\" paint-order=\"stroke\">" + __t2d_esc(c.s) + "</text>";
  if (c.t == "tower") {
    var slots = [], marks = [];
    for (k = 5; k >= 0; k--) {         // a..f = top..bottom; the stack is built from the bottom
      n = c.s[k] || "e";
      var mk = n.length == 2 && n.charAt(0) == "k", base = mk ? n.charAt(1) : n;
      slots.push(base == "e" ? "" : (_t2d_coinKey[base] || "q"));
      marks.push(mk);
    }
    return __t2d_stack(ctx, cx, y0 + C - 7.5, 30, 4.6, 4.9, slots, marks);
  }
  return "";
}

function _t2d_render(rows, background) {

  var C = 44, L = 1, F = 2;          // cell size, inner line, outer frame
  var ctx = __t2d_ctx("t2d"), f = __t2d_f, i, j;
  var nr = rows.length, nc = 0;
  while (nr > 0 && rows[nr - 1].length == 0) nr--;
  for (i = 0; i < nr; i++) if (rows[i].length > nc) nc = rows[i].length;
  if (nr == 0 || nc == 0) return "";

  var W = 2 * F + nc * C + (nc - 1) * L, H = 2 * F + nr * C + (nr - 1) * L;
  var cells = "", grid = "", holes = "";
  var hole = document.bgColor || "#ffffff";

  for (i = 0; i < nr; i++) for (j = 0; j < rows[i].length; j++) {
    var c = rows[i][j], x0 = F + j * (C + L), y0 = F + i * (C + L);
    if (c.t == "hole")
      holes += "<rect x=\"" + (x0 - .5) + "\" y=\"" + (y0 - .5) + "\" width=\"" + (C + 1) + "\" height=\"" + (C + 1) + "\" fill=\"" + hole + "\"/>";
    else
      cells += _t2d_cell(ctx, c, x0, y0, C);
  }

  // grid lines between the cells
  for (j = 1; j < nc; j++) grid += "M" + f(F + j * (C + L) - L / 2) + "," + F + "V" + (H - F);
  for (i = 1; i < nr; i++) grid += "M" + F + "," + f(F + i * (C + L) - L / 2) + "H" + (W - F);

  // tooltips, as on the other boards (columns a.., rows counted from the bottom)
  var tips = "";
  for (i = 0; i < nr; i++) for (j = 0; j < rows[i].length; j++)
    if (rows[i][j].t != "hole")
      tips += "<rect x=\"" + (F + j * (C + L)) + "\" y=\"" + (F + i * (C + L)) + "\" width=\"" + C + "\" height=\"" + C +
              "\" fill=\"#000\" fill-opacity=\"0\"><title>cell " + String.fromCharCode(97 + j) + (nr - i) + "</title></rect>";

  var svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"tower2diag\" width=\"" + W + "\" height=\"" + H +
            "\" viewBox=\"0 0 " + W + " " + H + "\" style=\"display:block\">" + "@@DEFS@@" +
            (background ? "" : "<rect x=\"0\" y=\"0\" width=\"" + W + "\" height=\"" + H + "\" fill=\"url(#" + ctx.id + "wood)\"/>") +
            "<rect x=\"0\" y=\"0\" width=\"" + W + "\" height=\"" + H + "\" fill=\"#fff3d6\" fill-opacity=\".12\"/>" +
            holes +
            "<path d=\"" + grid + "\" stroke=\"#4a3115\" stroke-width=\"" + L + "\" fill=\"none\" shape-rendering=\"crispEdges\"/>" +
            "<rect x=\"" + (F / 2) + "\" y=\"" + (F / 2) + "\" width=\"" + (W - F) + "\" height=\"" + (H - F) +
            "\" fill=\"none\" stroke=\"#3b2810\" stroke-width=\"" + F + "\"/>" +
            cells + tips + "</svg>";
  if (!background)   // no picture given: plain wood colours
    ctx.defs[ctx.id + "wood"] = "<linearGradient id=\"" + ctx.id + "wood\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">" +
      "<stop offset=\"0\" stop-color=\"#EDBE78\"/><stop offset=\".5\" stop-color=\"#E6B26A\"/><stop offset=\"1\" stop-color=\"#DDA65C\"/></linearGradient>";
  svg = svg.replace("@@DEFS@@", __t2d_defs(ctx));

  // the background picture is kept in a table around the picture, as before
  return "<table border=\"0\" cellspacing=\"0\" cellpadding=\"0\" bgcolor=\"#D5BD83\"" +
         (background ? " background=\"" + __t2d_esc(background) + "\"" : "") +
         " class=\"tower2diag\"><tr><td>" + svg + "</td></tr></table>";
}

// ---------------------------------------------------------------------------
// Parser (the original tower2diagp; it now calls _t2d_newrow() at each '/')
// ---------------------------------------------------------------------------

function _t2d_newrow() { if (_t2d_buf) _t2d_buf.push([]); }

function _t2d_parse(background, boardstr, gifpath) {
    color = "#D5BD83";

    // parse boardstr
    strlength = boardstr.length;
    strpos    = 0;
    curchar   = boardstr.charAt(strpos);

    // first, an integer that gives the number of rows
    nbrows = 0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
         nbrows = 10*nbrows + parseInt(curchar);
	 strpos++;
	 curchar = boardstr.charAt(strpos);
    }

    // skip the comma
    if (curchar == ",")	curchar = boardstr.charAt(++strpos);

    // now an integer follows that gives the number of columns
    nbcolumns = 0;
    while (strpos < strlength && ("0" <= curchar) && (curchar <= "9"))
    {
         nbcolumns = 10*nbcolumns + parseInt(curchar);
	 curchar = boardstr.charAt(++strpos);
    }

    // skip the comma
    if (curchar == ",")	curchar = boardstr.charAt(++strpos);

    //****************************************************
    // and now we get to the part that describes the board 
    // so, start table:

    width_table = 44*nbcolumns;

    // (the table is now written by _t2d_render)

    row = 1; column = 1;
    while (strpos < strlength) {

	curchar = boardstr.charAt(strpos);
        check = 0; // check tells: did we match this char?

	// options: what are we reading in the string
	// first case: a stack of black/white stones

        if (("0" <= curchar) && (curchar <= "9") ) {

            switch (parseInt(curchar)) {
               case 1 : draw_tower(gifpath,"e","e","e","e","e","x"); break;
               case 2 : draw_tower(gifpath,"e","e","e","e","x","x"); break;
               case 3 : draw_tower(gifpath,"e","e","e","x","x","x"); break;
               case 4 : draw_tower(gifpath,"e","e","x","x","x","x"); break;
               case 5 : draw_tower(gifpath,"e","x","x","x","x","x"); break;
               case 6 : draw_tower(gifpath,"e","e","e","e","e","w"); break;
               case 7 : draw_tower(gifpath,"e","e","e","e","w","w"); break;
               case 8 : draw_tower(gifpath,"e","e","e","w","w","w"); break;
               case 9 : draw_tower(gifpath,"e","e","w","w","w","w"); break;
               case 0 : draw_tower(gifpath,"e","w","w","w","w","w"); break;
            };

 	    column++;
            strpos++; 
 	    check = 1;
        }
	
        // second case: empty cell

        if ("." == curchar) {
          draw_empty(gifpath);
          column++;
          strpos++; 
          check = 1;
        }
	
       // third case: end of row marker: '/'

       if (curchar == "/") {
          _t2d_newrow();
          row = row + 1; 
          column = 1;
          strpos++; 
          check = 1;
       }

       // fourth case: arbitrary stack (it must have 6 chars)

       if (curchar == "[") {

  	    a1 = boardstr.charAt(++strpos);  if (isUpper(a1)) a1 = "k" + a1.toLowerCase();
  	    a2 = boardstr.charAt(++strpos);  if (isUpper(a2)) a2 = "k" + a2.toLowerCase();
  	    a3 = boardstr.charAt(++strpos);  if (isUpper(a3)) a3 = "k" + a3.toLowerCase();
  	    a4 = boardstr.charAt(++strpos);  if (isUpper(a4)) a4 = "k" + a4.toLowerCase();
  	    a5 = boardstr.charAt(++strpos);  if (isUpper(a5)) a5 = "k" + a5.toLowerCase();
    	    a6 = boardstr.charAt(++strpos);  if (isUpper(a6)) a6 = "k" + a6.toLowerCase();
            strpos++;  // skip the ]

            draw_tower(gifpath,a1,a2,a3,a4,a5,a6);

            row = row + 1; 
            strpos++; 
            check = 1;

       }

       //fifth case: other letters

       if (("a" <= curchar) && (curchar <= "z") ) {

          switch (curchar.charAt(0)) {
             case 'a' : draw_symbol(gifpath,"1"); break;
             case 'b' : draw_symbol(gifpath,"2"); break;
             case 'c' : draw_symbol(gifpath,"3"); break;
             case 'd' : draw_symbol(gifpath,"4"); break;
             case 'e' : draw_symbol(gifpath,"5"); break;
             case 'f' : draw_symbol(gifpath,"6"); break;
             case 'g' : draw_symbol(gifpath,"7"); break;
             case 'h' : draw_symbol(gifpath,"8"); break;
             case 'i' : draw_symbol(gifpath,"9"); break;
             case 'z' : draw_empty_cell(gifpath); break;
          };

            row = row + 1; 
            strpos++; 
            check = 1;
       }

       //sixth case: other background colors - not functioning...

       if (curchar == "{") {

          switch (curchar.charAt(0)) {
             case 'r' : color = "#FF0000"; break;
             case 'g' : color = "#00FF00"; break;
             case 'b' : color = "#0000FF"; break;
             case 'z' : color = "#D5BD83"; break;  // standard color
          };

          strpos++;  
          strpos++;   // skip the }
          check = 1;

       }

       // if character hasn't been matched, we just skip it this avoids infinite loops
       if (check == 0) strpos++;

   }  // end while()
}
