// Board and piece rendering, click handling (T13; promotion UI T24 comes later).
//
//   const view = new ZRF.render.BoardView(container, { model, board, image });
//   view.draw(state, { selected, highlights, arrows });
//   view.onClick = (pos) => { ... };
//
// `image(file, { board, piece, player })` must return an already loaded canvas
// (see ZRF.render.loadImages). Positions use the board image's pixel
// coordinates, as in the ZRF file; the view scales everything to fit.
(function (ZRF) {
  'use strict';

  const PLAYER_COLOURS = ['#f4f4f4', '#222222', '#d33c3c', '#3c6fd3', '#3ca65a', '#d3a23c'];

  // Loads every image a model refers to. Returns image(file, opts) for BoardView.
  // Pictures from Zillions' own "images" folder (see default-images.js) are
  // drawn as modern SVG pieces when the zip lacks them, or always if
  // options.modern is set. A missing default board becomes a "drawn board":
  // { drawnBoard: style, width, height }, which BoardView draws from the
  // game's positions and links.
  async function loadImages(model, resolver, options) {
    options = options || {};
    const loaded = new Map();
    const players = model.players.map((p) => p.name);
    const svg = ZRF.svgPieces;
    const covered = new Set();     // missing files that a modern piece stands in for
    for (const ref of ZRF.model.imageRefs(model)) {
      const key = (ref.isBoard ? 'b:' : 'p:') + ref.file;
      const spec = svg ? svg.lookup(ref.file) : null;
      const useSpec = spec && (options.modern || !resolver.resolve(ref.file));
      if (useSpec) {
        covered.add(ref.file);
        if (spec.k === 'board') loaded.set(key, { drawnBoard: ref.isBoard ? spec.s : 'plain', width: spec.w, height: spec.h });
        else loaded.set(key, await svg.canvas(spec));
        continue;
      }
      const before = resolver.missing.length + resolver.broken.length;
      const c = await resolver.image(ref.file, { board: ref.isBoard, label: ref.piece, player: ref.playerIndex });
      // Missing files are left out, so another picture set can stand in.
      if (resolver.missing.length + resolver.broken.length === before) loaded.set(key, c);
    }
    // Not "missing" when a modern piece stands in
    for (let i = resolver.missing.length - 1; i >= 0; i--) if (covered.has(resolver.missing[i])) resolver.missing.splice(i, 1);
    const placeholders = new Map();
    const realTypes = [...model.pieces.values()].filter((p) => !p.dummy).length;
    // Only the files of a list that could be loaded (a game may offer picture
    // sets from Zillions' own folder that are not in the zip).
    image.available = (files, isBoard) => (files || []).filter((f) => loaded.has((isBoard ? 'b:' : 'p:') + f));
    return image;
    function image(file, opts) {
      opts = opts || {};
      if (file) {
        const c = loaded.get((opts.board ? 'b:' : 'p:') + file);
        if (c) return c;
      }
      if (opts.board) return null;
      const key = (opts.piece || '?') + '|' + opts.player;
      if (!placeholders.has(key)) {
        placeholders.set(key, ZRF.zip.placeholderImage(realTypes > 1 ? opts.piece : '', Math.max(0, players.indexOf(opts.player)), opts.size || 40));
      }
      return placeholders.get(key);
    }
  }

  class BoardView {
    constructor(container, { model, board, image }) {
      this.model = model;
      this.board = board;
      this.image = image;
      this.pieceSet = 0;
      this.showLabels = false;
      this.showPositions = false;
      this.zoom = 1;                  // fraction of the space the board may fill
      this.scale = 1;
      this.onClick = null;
      this.last = null;

      this.canvas = document.createElement('canvas');
      this.canvas.style.cssText = 'display:block;touch-action:manipulation;cursor:pointer';
      container.appendChild(this.canvas);
      this.container = container;

      this.canvas.addEventListener('click', (e) => {
        const pos = this.positionFromEvent(e);
        if (this.onClick) this.onClick(pos, e);
      });
      this.canvas.addEventListener('mousemove', (e) => {
        const pos = this.positionFromEvent(e);
        this.canvas.title = pos >= 0 ? this.board.name(pos) : '';
      });
      this.resizeObserver = new ResizeObserver(() => { if (this.last) this.draw(this.last.state, this.last.marks); });
      this.resizeObserver.observe(container);
    }

    destroy() {
      this.resizeObserver.disconnect();
      this.canvas.remove();
    }

    // Number of piece sets offered (Zillions' "Switch Piece Set").
    get pieceSetCount() {
      const avail = (files, b) => (this.image.available ? this.image.available(files, b) : files);
      let n = Math.max(1, avail(this.board.imageFiles, true).length);
      for (const p of this.model.pieces.values()) for (const files of Object.values(p.images)) n = Math.max(n, avail(files, false).length);
      return n;
    }

    boardImage() {
      const files = this.image.available ? this.image.available(this.board.imageFiles, true) : this.board.imageFiles;
      if (!files.length) return null;
      return this.image(files[this.pieceSet % files.length], { board: true });
    }

    // Size of the drawing in board pixels.
    worldSize() {
      const img = this.boardImage();
      if (img) return [img.logicalWidth || img.width, img.logicalHeight || img.height];
      const b = this.board.bounds() || [0, 0, 100, 100];
      return [b[2] + Math.max(0, b[0]), b[3] + Math.max(0, b[1])];
    }

    positionFromEvent(e) {
      const r = this.canvas.getBoundingClientRect();
      const [w, h] = this.worldSize();
      const x = ((e.clientX - r.left) / r.width) * w;
      const y = ((e.clientY - r.top) / r.height) * h;
      return this.board.positionAt(x, y);
    }

    // marks: { selected: pos, highlights: [pos], arrows: [{ from, to, label }], lastMove: { from, to } }
    draw(state, marks) {
      marks = marks || {};
      this.last = { state, marks };
      const [w, h] = this.worldSize();
      // The space inside the container's padding
      const cs = getComputedStyle(this.container);
      const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) || 0;
      const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) || 0;
      const cw = Math.max(50, (this.container.clientWidth || w) - padX), ch = Math.max(50, (this.container.clientHeight || h) - padY);
      const scale = Math.max(0.1, Math.min(cw / w, ch / h, 10) * (this.zoom || 1));
      this.scale = scale;
      const dpr = window.devicePixelRatio || 1;
      const c = this.canvas;
      c.width = Math.round(w * scale * dpr);
      c.height = Math.round(h * scale * dpr);
      c.style.width = Math.round(w * scale) + 'px';
      c.style.height = Math.round(h * scale) + 'px';
      const g = c.getContext('2d');
      g.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
      this.paint(g, w, h, state, marks);
    }

    // A picture of a position on a canvas of its own, `scale` canvas pixels
    // per board pixel (for exported pictures); the board on screen is untouched.
    picture(state, marks, scale) {
      const [w, h] = this.worldSize();
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * scale));
      c.height = Math.max(1, Math.round(h * scale));
      const g = c.getContext('2d');
      g.setTransform(scale, 0, 0, scale, 0, 0);
      const keep = this.scale;
      this.scale = scale;
      try { this.paint(g, w, h, state, marks || {}); } finally { this.scale = keep; }
      return c;
    }

    paint(g, w, h, state, marks) {
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = 'high';

      // Board
      const img = this.boardImage();
      if (img && img.drawnBoard) this.drawStyledBoard(g, img.drawnBoard, w, h);
      else if (img) g.drawImage(img, 0, 0);
      else this.drawPlainBoard(g, w, h);

      // Last move, selection and highlights under the pieces
      // Round marks, so they suit square and hexagonal cells alike
      if (marks.lastMove) {
        if (marks.lastMove.from >= 0) this.softDisc(g, marks.lastMove.from, 'rgba(80, 140, 255, 0.28)');
        this.softDisc(g, marks.lastMove.to, 'rgba(80, 140, 255, 0.45)');
      }
      if (marks.selected >= 0) this.softDisc(g, marks.selected, 'rgba(255, 215, 0, 0.6)');
      for (const pos of marks.chosen || []) this.softDisc(g, pos, 'rgba(255, 215, 0, 0.6)');

      // Pieces
      if (state) {
        state.cells.forEach((cell, pos) => { if (cell) this.drawPiece(g, cell, pos); });
      }

      // Targets and arrows on top
      for (const pos of marks.highlights || []) this.target(g, pos);
      if (marks.selected >= 0) this.ring(g, marks.selected);
      for (const pos of marks.chosen || []) this.ring(g, pos);
      // Position outlines over the pieces, so cells covered by a picture
      // (Lambchop's grass) still show theirs
      if (this.showPositions) for (const p of this.board.positions) this.outlineRect(g, p.index, 'rgba(255,0,255,0.85)');
      for (const a of marks.arrows || []) this.arrow(g, a.from, a.to, a.label);
      if (this.showLabels) for (const p of this.board.positions) this.label(g, p.index);
    }

    rect(pos) {
      const p = this.board.positions[pos];
      return p && p.rect && !p.dummy ? p.rect : null;
    }

    centre(pos) {
      const r = this.rect(pos);
      return r ? [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2] : null;
    }

    drawPiece(g, cell, pos) {
      const r = this.rect(pos);
      if (!r) return;                               // pieces on dummy positions are not drawn
      const piece = this.model.pieces.get(cell.type);
      const all = piece && piece.images[cell.owner];
      // A piece with no picture for its owner is not drawn: games use such
      // pieces as invisible markers (Atomic's "empty", Backgammon's "Starter").
      // A picture that is named but missing from the zip gets a stand-in disc.
      if (piece && (!all || !all.length)) return;
      const files = all && this.image.available ? this.image.available(all, false) : all;
      const file = files && files.length ? files[this.pieceSet % files.length] : null;
      const size = Math.max(12, Math.min(r[2] - r[0], r[3] - r[1]) - 4);
      const img = this.image(file, { piece: cell.type, player: cell.owner, size });
      const [cx, cy] = this.centre(pos);
      const iw = img.logicalWidth || img.width, ih = img.logicalHeight || img.height;
      g.drawImage(img, Math.round(cx - iw / 2), Math.round(cy - ih / 2), iw, ih);
    }

    // A picture of a piece for the side panel, `px` CSS pixels square.
    hasPicture(owner, type) {
      const piece = this.model.pieces.get(type);
      return !!(piece && piece.images[owner] && piece.images[owner].length);
    }

    // Is the piece's picture big enough to stand for a side? (Pasang's
    // markers are 3x1 pixels.)
    goodIcon(owner, type) {
      if (!this.hasPicture(owner, type)) return false;
      const piece = this.model.pieces.get(type);
      const all = piece.images[owner];
      const files = this.image.available ? this.image.available(all, false) : all;
      if (!files || !files.length) return false;
      const img = this.image(files[0], { piece: type, player: owner, size: 40 });
      const iw = img.logicalWidth || img.width, ih = img.logicalHeight || img.height;
      return Math.min(iw, ih) >= 8;
    }

    pieceIcon(owner, type, px) {
      const piece = this.model.pieces.get(type);
      const all = piece && piece.images[owner];
      const files = all && this.image.available ? this.image.available(all, false) : all;
      const file = files && files.length ? files[this.pieceSet % files.length] : null;
      const img = this.image(file, { piece: type, player: owner, size: 40 });
      const iw = img.logicalWidth || img.width, ih = img.logicalHeight || img.height;
      const dpr = window.devicePixelRatio || 1;
      const c = document.createElement('canvas');
      c.width = c.height = Math.round(px * dpr);
      c.style.cssText = 'width:' + px + 'px;height:' + px + 'px;vertical-align:middle';
      const g = c.getContext('2d');
      const k = (px * dpr) / Math.max(iw, ih, 1);
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, (c.width - iw * k) / 2, (c.height - ih * k) / 2, iw * k, ih * k);
      return c;
    }

    // A Zillions default board that is not in the zip, drawn from the game's
    // own positions and links in the style its file name implies.
    drawStyledBoard(g, style, w, h) {
      const S = {
        checker: { bg: '#8a6a45', light: '#efd9b4', dark: '#b48a60' },
        'checker-green': { bg: '#2f5f33', light: '#f1edd2', dark: '#4f8f50' },
        cells: { bg: '#e9dfc8', cell: '#fbf6ea', line: '#8a7650' },
        reversi: { bg: '#165c33', cell: '#2e9a58', line: '#14522d' },
        shogi: { bg: '#caa060', cell: '#e9c47c', line: '#5b4020' },
        go: { bg: '#dcb46e', line: '#3b2a14', dot: false },
        lines: { bg: '#efe3c6', line: '#6b5230', dot: true },
        xiangqi: { bg: '#f0d9a6', line: '#7a2e1e', dot: false },
        wood: { bg: '#d7a35f', cell: 'rgba(255,255,255,0.15)', line: 'rgba(80,40,10,0.5)' },
      }[style];
      if (!S) { this.drawPlainBoard(g, w, h); return; }
      g.fillStyle = S.bg;
      g.fillRect(0, 0, w, h);
      const b = this.board.bounds() || [0, 0, w, h];
      if (style === 'checker' || style === 'checker-green') {
        for (const p of this.board.positions) {
          const r = this.rect(p.index);
          if (!r) continue;
          const cw = Math.max(1, r[2] - r[0]), ch = Math.max(1, r[3] - r[1]);
          const odd = (Math.round((r[0] - b[0]) / cw) + Math.round((r[1] - b[1]) / ch)) % 2;
          g.fillStyle = odd ? S.dark : S.light;
          g.fillRect(r[0], r[1], cw, ch);
        }
        return;
      }
      if (S.cell) {
        for (const p of this.board.positions) {
          const r = this.rect(p.index);
          if (!r) continue;
          g.fillStyle = S.cell;
          g.fillRect(r[0] + 0.5, r[1] + 0.5, r[2] - r[0] - 1, r[3] - r[1] - 1);
          g.strokeStyle = S.line;
          g.lineWidth = 1;
          g.strokeRect(r[0] + 0.5, r[1] + 0.5, r[2] - r[0] - 1, r[3] - r[1] - 1);
        }
        return;
      }
      // Lines between linked points (geometric directions only: "next"-style
      // helper links are skipped), and holes at the points.
      const geometric = (d) => d.length <= 2 || /^(north|south|east|west|up|down|left|right)/i.test(d);
      g.strokeStyle = S.line;
      g.lineWidth = Math.max(1, Math.min(3, this.typicalSize() / 18));
      g.lineCap = 'round';
      const seen = new Set();
      this.board.directions.forEach((dir, d) => {
        if (!geometric(dir)) return;
        const links = this.board.links[d];
        for (let from = 0; from < links.length; from++) {
          const to = links[from];
          if (to < 0) continue;
          const key = Math.min(from, to) + '-' + Math.max(from, to);
          if (seen.has(key)) continue;
          seen.add(key);
          const a = this.centre(from), c = this.centre(to);
          if (!a || !c) continue;
          // A Go board has only straight lines (Connect6 also links diagonals)
          if (style === 'go' && Math.abs(a[0] - c[0]) > 1 && Math.abs(a[1] - c[1]) > 1) continue;
          g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.stroke();
        }
      });
      if (S.dot) {
        const rad = Math.max(2, this.typicalSize() * 0.16);
        for (const p of this.board.positions) {
          const c = this.centre(p.index);
          if (!c) continue;
          g.fillStyle = '#d9c497';
          g.strokeStyle = S.line;
          g.lineWidth = 1.5;
          g.beginPath(); g.arc(c[0], c[1], rad, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      }
    }

    // Typical size of a position's rectangle (for line widths and holes).
    typicalSize() {
      const sizes = this.board.positions.filter((p) => p.rect && !p.dummy).map((p) => Math.min(p.rect[2] - p.rect[0], p.rect[3] - p.rect[1]));
      sizes.sort((a, b) => a - b);
      return sizes.length ? sizes[sizes.length >> 1] : 20;
    }

    // Used when the board picture is missing (often Zillions' own pictures,
    // which are not in the zip): squares, checkered where they form a grid.
    drawPlainBoard(g, w, h) {
      g.fillStyle = '#e8d9b5';
      g.fillRect(0, 0, w, h);
      const b = this.board.bounds() || [0, 0, 1, 1];
      for (const p of this.board.positions) {
        const r = this.rect(p.index);
        if (!r) continue;
        const cw = Math.max(1, r[2] - r[0]), ch = Math.max(1, r[3] - r[1]);
        const odd = (Math.round((r[0] - b[0]) / cw) + Math.round((r[1] - b[1]) / ch)) % 2;
        g.fillStyle = odd ? '#c9ab7c' : '#f6edd6';
        g.strokeStyle = '#8a7650';
        g.lineWidth = 1;
        g.fillRect(r[0] + 1, r[1] + 1, r[2] - r[0] - 2, r[3] - r[1] - 2);
        g.strokeRect(r[0] + 1.5, r[1] + 1.5, r[2] - r[0] - 3, r[3] - r[1] - 3);
      }
    }

    fillRect(g, pos, colour) {
      const r = this.rect(pos);
      if (!r) return;
      g.fillStyle = colour;
      g.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
    }

    outlineRect(g, pos, colour) {
      const r = this.rect(pos);
      if (!r) return;
      g.strokeStyle = colour;
      g.lineWidth = 1;
      g.strokeRect(r[0] + 0.5, r[1] + 0.5, r[2] - r[0] - 1, r[3] - r[1] - 1);
    }

    // A soft disc filling most of a cell
    softDisc(g, pos, colour) {
      const c = this.centre(pos), r = this.rect(pos);
      if (!c) return;
      const rad = Math.min(r[2] - r[0], r[3] - r[1]) / 2 * 0.95;
      g.fillStyle = colour;
      g.beginPath();
      g.arc(c[0], c[1], rad, 0, Math.PI * 2);
      g.fill();
    }

    // Outline of the selected cell, drawn over its piece
    ring(g, pos) {
      const c = this.centre(pos), r = this.rect(pos);
      if (!c) return;
      const rad = Math.min(r[2] - r[0], r[3] - r[1]) / 2 * 0.95;
      const lw = Math.max(1.5, rad / 9);
      g.beginPath(); g.arc(c[0], c[1], rad, 0, Math.PI * 2);
      g.lineWidth = lw * 2; g.strokeStyle = 'rgba(20, 20, 20, 0.7)'; g.stroke();
      g.lineWidth = lw; g.strokeStyle = 'rgba(255, 210, 0, 0.95)'; g.stroke();
    }

    // Where the selected piece can go: a white dot in a dark ring, visible on
    // any board and not to be mistaken for part of a picture
    target(g, pos) {
      const c = this.centre(pos), r = this.rect(pos);
      if (!c) return;
      const rad = Math.max(3, Math.min(r[2] - r[0], r[3] - r[1]) / 6);
      g.beginPath(); g.arc(c[0], c[1], rad, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255, 255, 255, 0.92)'; g.fill();
      g.lineWidth = Math.max(1, rad / 3); g.strokeStyle = 'rgba(25, 30, 40, 0.85)'; g.stroke();
    }

    dot(g, pos, colour) {
      const c = this.centre(pos), r = this.rect(pos);
      if (!c) return;
      const rad = Math.max(3, Math.min(r[2] - r[0], r[3] - r[1]) / 6);
      g.fillStyle = colour;
      g.beginPath();
      g.arc(c[0], c[1], rad, 0, Math.PI * 2);
      g.fill();
    }

    arrow(g, from, to, label) {
      const a = this.centre(from), b = this.centre(to);
      if (!a || !b) return;
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const end = [b[0] - ux * 6, b[1] - uy * 6];
      g.strokeStyle = 'rgba(20, 90, 200, 0.9)';
      g.fillStyle = 'rgba(20, 90, 200, 0.9)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(end[0], end[1]); g.stroke();
      g.beginPath();
      g.moveTo(end[0] + ux * 6, end[1] + uy * 6);
      g.lineTo(end[0] - uy * 4, end[1] + ux * 4);
      g.lineTo(end[0] + uy * 4, end[1] - ux * 4);
      g.fill();
      if (label) {
        const m = [a[0] + dx * 0.55, a[1] + dy * 0.55];
        g.font = 'bold 10px system-ui, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        const tw = g.measureText(label).width + 4;
        g.fillStyle = 'rgba(255,255,255,0.9)';
        g.fillRect(m[0] - tw / 2, m[1] - 6, tw, 12);
        g.fillStyle = '#123';
        g.fillText(label, m[0], m[1]);
      }
    }

    label(g, pos) {
      const r = this.rect(pos);
      if (!r) return;
      const name = this.board.name(pos);
      // A small font of the same size on screen whatever the board's scale
      const px = 8 / this.scale, pad = 1 / this.scale;
      g.font = px + 'px system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'top';
      const tw = g.measureText(name).width + 2 * pad;
      g.fillStyle = 'rgba(255,255,255,0.7)';
      g.fillRect(r[0] + pad, r[1] + pad, tw, px + 2 * pad);
      g.fillStyle = '#000';
      g.fillText(name, r[0] + 2 * pad, r[1] + 2 * pad);
    }
  }

  ZRF.render = { BoardView, loadImages, PLAYER_COLOURS };
})(window.ZRF = window.ZRF || {});
