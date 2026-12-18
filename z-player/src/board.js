// Board geometry: positions, links, zones, symmetry (T10-T12).
//
//   const { board, warnings } = ZRF.board.build(model);
//
// Positions are numbered 0..n-1. Links are stored per direction as arrays
// (links[dir][pos] = target or -1) so the move interpreter can step quickly.
ZRFModule('board', function (ZRF) {
  'use strict';

  class Board {
    constructor() {
      this.positions = [];        // { name, index, rect: [l,t,r,b] | null, dummy }
      this.byName = new Map();    // name -> index
      this.directions = [];       // direction names
      this.dirIndex = new Map();  // name -> index
      this.links = [];            // [dir][pos] -> pos | -1
      this.reverse = [];          // [dir][pos] -> pos that links here via dir | -1 (for "opposite")
      this.zones = new Map();     // zone name -> Map(player -> Set of positions)
      this.symmetry = new Map();  // player -> Map(dir name -> dir name)
      this.imageFiles = [];
    }

    get size() { return this.positions.length; }
    index(name) { const i = this.byName.get(String(name)); return i === undefined ? -1 : i; }
    name(i) { return i >= 0 && i < this.positions.length ? this.positions[i].name : null; }
    hasDirection(name) { return this.dirIndex.has(name); }

    // Direction as seen by `player` (symmetry: Black's "n" may really be "s").
    mapDirection(dir, player) {
      const m = player != null ? this.symmetry.get(player) : null;
      return m && m.has(dir) ? m.get(dir) : dir;
    }

    // Position reached from `pos` by one step in `dir` for `player`, or -1.
    step(pos, dir, player) {
      const d = this.dirIndex.get(this.mapDirection(dir, player));
      return d === undefined || pos < 0 ? -1 : this.links[d][pos];
    }

    // One step in the opposite direction: the position from which `dir` leads to `pos`.
    opposite(pos, dir, player) {
      const d = this.dirIndex.get(this.mapDirection(dir, player));
      return d === undefined || pos < 0 ? -1 : this.reverse[d][pos];
    }

    inZone(zone, player, pos) {
      const z = this.zones.get(zone);
      if (!z) return false;
      const s = z.get(player);
      return !!s && s.has(pos);
    }

    zonePositions(zone, player) {
      const z = this.zones.get(zone);
      const s = z && z.get(player);
      return s ? [...s] : [];
    }

    // All links out of a position: [{ dir, to }]
    neighbours(pos) {
      const out = [];
      this.directions.forEach((dir, d) => { const t = this.links[d][pos]; if (t >= 0) out.push({ dir, to: t }); });
      return out;
    }

    // Bounding box of all positions that have a rectangle.
    bounds() {
      let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
      for (const p of this.positions) {
        if (!p.rect || p.dummy) continue;
        l = Math.min(l, p.rect[0]); t = Math.min(t, p.rect[1]); r = Math.max(r, p.rect[2]); b = Math.max(b, p.rect[3]);
      }
      return l === Infinity ? null : [l, t, r, b];
    }

    // Position under the pixel (x, y) in board-image coordinates, or -1.
    // Where rectangles overlap, the smallest one wins.
    positionAt(x, y) {
      let best = -1, bestArea = Infinity;
      for (const p of this.positions) {
        if (!p.rect || p.dummy) continue;
        const [l, t, r, b] = p.rect;
        if (x >= l && x <= r && y >= t && y <= b) {
          const area = (r - l) * (b - t);
          if (area < bestArea) { best = p.index; bestArea = area; }
        }
      }
      return best;
    }
  }

  // Builds the board from model.board. Order follows the reference: grids,
  // positions and links first, then unlink, then kill-positions last.
  function build(model) {
    const warnings = [];
    const warn = (msg) => warnings.push(msg);
    const spec = model.board;
    const board = new Board();
    if (!spec) return { board, warnings: ['no board'] };
    board.imageFiles = spec.images.slice();

    const linkSets = new Map();   // dir -> Map(from -> to), filled before converting to arrays
    const addDir = (dir) => { if (!linkSets.has(dir)) linkSets.set(dir, new Map()); return linkSets.get(dir); };
    const addPos = (name, rect, dummy) => {
      if (board.byName.has(name)) {
        const p = board.positions[board.byName.get(name)];
        if (rect) p.rect = rect;
        if (dummy) p.dummy = true;
        return p.index;
      }
      const p = { name, index: board.positions.length, rect: rect || null, dummy: !!dummy };
      board.positions.push(p);
      board.byName.set(name, p.index);
      return p.index;
    };

    // Grids, positions, links, dummies and unlinks are processed in file order
    // (an unlink only removes links that exist at that point); kill-positions last.
    // Pass 1 makes every position (a file may link to positions defined further
    // down, e.g. Nine Men's Morris and Akron's dummy positions); pass 2 adds
    // grid directions, links and unlinks in file order (an unlink only removes
    // links made before it, e.g. Shogi's prison).
    const gridNames = new Map();   // grid -> Map(coords -> name)
    const makeGridPositions = (grid) => {
      // T10: grid -> positions (names are the dimension names concatenated)
      const dims = grid.dimensions;
      if (!dims.length || !grid.startRect) return;
      const [l0, t0, r0, b0] = grid.startRect;
      const coordsToName = new Map();
      const walk = (d, idx) => {
        if (d === dims.length) {
          let dx = 0, dy = 0, name = '';
          idx.forEach((k, i) => { dx += k * dims[i].dx; dy += k * dims[i].dy; name += dims[i].names[k]; });
          if (board.byName.has(name)) warn('grid creates position "' + name + '" twice');
          addPos(name, [l0 + dx, t0 + dy, r0 + dx, b0 + dy], false);
          coordsToName.set(idx.join(','), name);
          return;
        }
        for (let k = 0; k < dims[d].names.length; k++) walk(d + 1, idx.concat(k));
      };
      walk(0, []);
      gridNames.set(grid, coordsToName);
    };
    const addGrid = (grid) => {
      // T11: grid directions link positions inside this grid only
      const coordsToName = gridNames.get(grid);
      if (!coordsToName) return;
      for (const dirSpec of grid.directions) {
        const links = addDir(dirSpec.name);
        for (const [key, from] of coordsToName) {
          const idx = key.split(',').map(Number);
          const target = idx.map((k, i) => k + (dirSpec.offsets[i] || 0));
          const to = coordsToName.get(target.join(','));
          if (to !== undefined) links.set(from, to);
        }
      }
    };
    const addLinks = (l) => {
      const links = addDir(l.direction);
      for (const [from, to] of l.pairs) {
        if (!board.byName.has(from)) warn('links ' + l.direction + ': unknown position "' + from + '"');
        else if (!board.byName.has(to)) warn('links ' + l.direction + ': unknown position "' + to + '"');
        else links.set(from, to);
      }
    };
    // unlink: "pos" (all links in and out), (a b) (links between a and b), (a dir)
    const unlink = (u) => {
      if (u.length === 1) {
        const p = u[0];
        if (!board.byName.has(p)) { warn('unlink: unknown position "' + p + '"'); return; }
        for (const links of linkSets.values()) {
          links.delete(p);
          for (const [from, to] of [...links]) if (to === p) links.delete(from);
        }
      } else if (u.length === 2 && linkSets.has(u[1]) && !board.byName.has(u[1])) {
        linkSets.get(u[1]).delete(u[0]);
      } else if (u.length === 2) {
        const [a, b] = u;
        for (const links of linkSets.values()) {
          if (links.get(a) === b) links.delete(a);
          if (links.get(b) === a) links.delete(b);
        }
      }
    };
    const sequence = spec.sequence || [].concat(
      spec.grids.map((g) => ({ kind: 'grid', data: g })), spec.positions.map((p) => ({ kind: 'position', data: p })),
      spec.dummy.map((d) => ({ kind: 'dummy', data: d })), spec.links.map((l) => ({ kind: 'links', data: l })),
      spec.unlink.map((u) => ({ kind: 'unlink', data: u })));
    for (const step of sequence) {
      if (step.kind === 'grid') makeGridPositions(step.data);
      else if (step.kind === 'position') addPos(step.data.name, step.data.rect, false);
      else if (step.kind === 'dummy') addPos(step.data, null, true);
    }
    for (const step of sequence) {
      if (step.kind === 'grid') addGrid(step.data);
      else if (step.kind === 'links') addLinks(step.data);
      else if (step.kind === 'unlink') unlink(step.data);
    }

    // kill-positions: processed after everything else
    const killed = new Set(spec.killPositions);
    for (const k of killed) if (!board.byName.has(k)) warn('kill-positions: unknown position "' + k + '"');
    if (killed.size) {
      const kept = board.positions.filter((p) => !killed.has(p.name));
      board.positions = kept;
      board.byName = new Map();
      kept.forEach((p, i) => { p.index = i; board.byName.set(p.name, i); });
    }

    // Links -> arrays per direction (dropping links to or from killed positions)
    for (const [dir, links] of linkSets) {
      const d = board.directions.length;
      board.directions.push(dir);
      board.dirIndex.set(dir, d);
      const fwd = new Int32Array(board.size).fill(-1);
      const rev = new Int32Array(board.size).fill(-1);
      for (const [from, to] of links) {
        const a = board.byName.get(from), b = board.byName.get(to);
        if (a === undefined || b === undefined) continue;
        fwd[a] = b;
        if (rev[b] < 0) rev[b] = a;
      }
      board.links[d] = fwd;
      board.reverse[d] = rev;
    }

    // T12: zones, per player
    for (const z of spec.zones) {
      if (!z.name) continue;
      if (!board.zones.has(z.name)) board.zones.set(z.name, new Map());
      const byPlayer = board.zones.get(z.name);
      for (const player of z.players) {
        if (!byPlayer.has(player)) byPlayer.set(player, new Set());
        const set = byPlayer.get(player);
        for (const name of z.positions) {
          const i = board.byName.get(name);
          if (i === undefined) { if (!killed.has(name)) warn('zone ' + z.name + ': unknown position "' + name + '"'); continue; }
          set.add(i);
        }
      }
    }

    // Symmetry, per player
    for (const s of spec.symmetry) {
      if (!board.symmetry.has(s.player)) board.symmetry.set(s.player, new Map());
      const m = board.symmetry.get(s.player);
      for (const [from, to] of s.pairs) {
        if (!board.dirIndex.has(from) || !board.dirIndex.has(to)) warn('symmetry ' + s.player + ': unknown direction in (' + from + ' ' + to + ')');
        m.set(from, to);
      }
    }

    // Setup must name real positions
    for (const s of model.setup) {
      for (const name of s.positions) if (!board.byName.has(name)) warn('board-setup: ' + s.player + ' ' + s.piece + ' on unknown position "' + name + '"');
    }
    if (!board.size) warn('the board has no positions');
    return { board, warnings };
  }

  ZRF.board = { build, Board };
});
