// Zip loading, image path resolution, BMP decoding (T03-T05)
(function (ZRF) {
  'use strict';

  // ---------------------------------------------------------------------------
  // T03: reading the zip
  // ---------------------------------------------------------------------------

  // Reads a zip File/Blob chosen by the user.
  // Returns { zrfFiles: [{ path, text }], entries: Map(normalized path -> JSZip entry) }
  async function loadZip(file) {
    const zip = await JSZip.loadAsync(file);
    const entries = new Map();
    zip.forEach((path, entry) => {
      if (!entry.dir) entries.set(normalizePath(path), entry);
    });

    const zrfFiles = [];
    for (const [path, entry] of entries) {
      if (path.endsWith('.zrf')) {
        // ZRF files are old Windows text files; windows-1252 avoids mangling accented characters.
        const bytes = await entry.async('uint8array');
        zrfFiles.push({ path: entry.name, text: new TextDecoder('windows-1252').decode(bytes) });
      }
    }
    zrfFiles.sort((a, b) => a.path.localeCompare(b.path));
    return { zrfFiles, entries };
  }

  // ---------------------------------------------------------------------------
  // T04: resolving Windows-style paths from a ZRF against the zip
  // ---------------------------------------------------------------------------

  // Turns any path into the form used as a key in `entries`:
  // forward slashes, lowercase, no drive letter, no leading "./" or "/",
  // "." and ".." segments collapsed.
  function normalizePath(p) {
    let s = String(p).trim().replace(/\\/g, '/').toLowerCase();
    s = s.replace(/^[a-z]:/, '');          // "C:\Zillions\..." -> "/zillions/..."
    const out = [];
    for (const part of s.split('/')) {
      if (part === '' || part === '.') continue;
      if (part === '..') { out.pop(); continue; }
      out.push(part);
    }
    return out.join('/');
  }

  function dirOf(normPath) {
    const i = normPath.lastIndexOf('/');
    return i < 0 ? '' : normPath.slice(0, i);
  }

  function baseName(normPath) {
    return normPath.slice(normPath.lastIndexOf('/') + 1);
  }

  // Number of leading folders two folder paths have in common.
  function sharedFolders(a, b) {
    const pa = a ? a.split('/') : [], pb = b ? b.split('/') : [];
    let n = 0;
    while (n < pa.length && n < pb.length && pa[n] === pb[n]) n++;
    return n;
  }

  // Of several matching entries, prefer the one in the same folder tree as the
  // .zrf file, then the one with the shortest path. Keeps two games in one zip
  // from picking up each other's images.
  function pickClosest(candidates, zrfDir) {
    return candidates.slice().sort((a, b) =>
      (sharedFolders(dirOf(b), zrfDir) - sharedFolders(dirOf(a), zrfDir)) ||
      (a.length - b.length) ||
      (a < b ? -1 : a > b ? 1 : 0)
    )[0];
  }

  // Finds the zip entry for a path written in a ZRF file.
  //   entries:  Map from loadZip
  //   refPath:  the path as written in the ZRF, e.g. "images\Chess\WKing.bmp"
  //   zrfPath:  the .zrf file's path inside the zip (optional, improves matching)
  // Returns { key, entry, how } or null. `how` says which rule matched:
  //   "exact"       path matches from the zip root
  //   "zrf-folder"  path matches relative to the .zrf file's folder
  //   "suffix"      zip has extra folders in front (e.g. "MyGame/images/...")
  //   "name-only"   only the file name matched (flattened zip)
  function findEntry(entries, refPath, zrfPath) {
    const want = normalizePath(refPath);
    if (!want) return null;
    const zrfDir = zrfPath ? dirOf(normalizePath(zrfPath)) : '';
    const hit = (key, how) => ({ key, entry: entries.get(key), how });

    // 1. Exact, from the zip root (how Zillions itself resolves paths).
    if (entries.has(want)) return hit(want, 'exact');

    // 2. Relative to the folder holding the .zrf file.
    if (zrfDir) {
      const rel = zrfDir + '/' + want;
      if (entries.has(rel)) return hit(rel, 'zrf-folder');
    }

    // 3. The zip has extra folders in front of the path.
    const suffix = [];
    for (const key of entries.keys()) {
      if (key.endsWith('/' + want)) suffix.push(key);
    }
    if (suffix.length) return hit(pickClosest(suffix, zrfDir), 'suffix');

    // 4. Last resort: same file name anywhere (zips that were flattened).
    const name = baseName(want);
    const byName = [];
    for (const key of entries.keys()) {
      if (baseName(key) === name) byName.push(key);
    }
    if (byName.length) return hit(pickClosest(byName, zrfDir), 'name-only');

    return null;
  }

  // A resolver bound to one game: caches lookups and records what's missing,
  // so the UI can show one warning listing every image that wasn't found.
  function createResolver(entries, zrfPath) {
    const cache = new Map();
    const missing = [];
    const fuzzy = [];   // matched only by the "name-only" rule: worth a console note

    function resolve(refPath) {
      if (cache.has(refPath)) return cache.get(refPath);
      const found = findEntry(entries, refPath, zrfPath);
      if (!found) missing.push(refPath);
      else if (found.how === 'name-only') fuzzy.push({ ref: refPath, used: found.entry ? found.entry.name : found.key });
      cache.set(refPath, found);
      return found;
    }

    // Loads an image referenced from the ZRF as a <canvas>, decoded and with
    // the transparent colour applied. Never throws: on any problem it returns
    // a placeholder and records the path in `missing` (or `broken`).
    //   info.label / info.player: used to draw the placeholder.
    //   info.board: true for board images, which keep pure green opaque
    //               (the reference makes green transparent for pieces only).
    const images = new Map();
    const broken = [];
    function image(refPath, info) {
      info = info || {};
      const key = (info.board ? 'board:' : 'piece:') + refPath;
      if (!images.has(key)) images.set(key, loadCanvas(refPath, !info.board));
      return images.get(key).then((c) => c || placeholderImage(info.label, info.player));
    }
    async function loadCanvas(refPath, transparent) {
      const found = resolve(refPath);
      if (!found) return null;
      try {
        const bytes = await found.entry.async('uint8array');
        if (found.key.endsWith('.bmp')) {
          return ZRF.bmp.toCanvas(ZRF.bmp.decode(bytes, { transparent: transparent ? ZRF.bmp.DEFAULT_KEY : null }));
        }
        // PNG, GIF, JPEG, WebP (for converted games): let the browser decode it.
        const bmp = await createImageBitmap(new Blob([bytes], { type: mimeOf(found.key) }));
        const c = document.createElement('canvas');
        c.width = bmp.width; c.height = bmp.height;
        c.getContext('2d').drawImage(bmp, 0, 0);
        return c;
      } catch (err) {
        console.warn('Could not decode image', refPath, err);
        broken.push({ ref: refPath, error: err.message });
        return null;
      }
    }

    return { resolve, image, missing, fuzzy, broken };
  }

  function mimeOf(path) {
    const ext = path.slice(path.lastIndexOf('.') + 1);
    return { png: 'image/png', gif: 'image/gif', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' }[ext] || 'application/octet-stream';
  }

  // Stand-in for a missing piece image: a coloured circle with a label,
  // so the game stays playable.
  const PLAYER_COLOURS = ['#f4f4f4', '#222222', '#d33c3c', '#3c6fd3', '#3ca65a', '#d3a23c'];

  function placeholderImage(label, playerIndex, size) {
    size = size || 48;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const fill = PLAYER_COLOURS[(playerIndex || 0) % PLAYER_COLOURS.length];
    const r = size / 2 - Math.max(1, size / 20);
    // A shaded disc, so a game without its piece pictures still looks tidy
    const grad = g.createRadialGradient(size * 0.38, size * 0.35, size * 0.05, size / 2, size / 2, r);
    grad.addColorStop(0, shade(fill, 60));
    grad.addColorStop(1, shade(fill, -40));
    g.fillStyle = grad;
    g.strokeStyle = 'rgba(0,0,0,0.55)';
    g.lineWidth = Math.max(1, size / 30);
    g.beginPath();
    g.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    if (label) {
      const dark = fill === '#222222' || fill === '#3c6fd3';
      g.fillStyle = dark ? '#fff' : '#000';
      g.font = 'bold ' + Math.round(size * 0.42) + 'px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(label).charAt(0).toUpperCase(), size / 2, size / 2 + 1);
    }
    return c;
  }

  function shade(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    const ch = (v) => Math.max(0, Math.min(255, v + amount));
    return 'rgb(' + ch(n >> 16) + ',' + ch((n >> 8) & 255) + ',' + ch(n & 255) + ')';
  }

  // TODO (T05): decode BMP to a canvas and make the key colour transparent.

  ZRF.zip = { loadZip, normalizePath, findEntry, createResolver, placeholderImage };
})(window.ZRF = window.ZRF || {});
