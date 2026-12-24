# Z-Player

A web page that loads a zip containing a Zillions-format game (`.zrf` plus images) and lets the user play it against a computer opponent.

Not an exact emulator: the goal is to play common ZRF games correctly, not to match the original program in every edge case.

## Layout

```
index.html          Page: the board on the left, a column on the right (game, working bench, moves, info)
imgs/               logo.png
src/
  module.js         Module registry: lets the engine files also run inside the worker
  lib/jszip.min.js  JSZip 3.10.1 (MIT/GPLv3 dual license, see jszip-LICENSE.md), bundled so no internet is needed
  main.js           Wires everything together: side column, move list and review, keyboard, drag and drop
  credits.js        Designer and programmer, picked out of the game's texts and header comments
  bmp.js            BMP decoder (1/4/8/16/24/32-bit, RLE4/RLE8); pure green (0,255,0) becomes transparent
  zip-loader.js     Reads the zip (JSZip), finds .zrf files, resolves image paths, loads images
  default-images.js What each of Zillions' default pictures means (792 names) and its size
  svg-pieces.js     Modern SVG pieces drawn for those meanings
  parser.js         S-expression parser, `include`, `define` macro expansion, game/variant list
  model.js          Game model for one game/variant: variant inheritance, players, turn order,
                    board description, pieces, setup, end conditions, options
  board.js          Board geometry: positions, links per direction, opposite, zones, symmetry, hit testing
  moves.js          Move engine: compiles move/drop rules to JavaScript (new Function), generates legal moves, plays them
  game.js           Game state, turn order, partial-move continuation, end of game (goals)
  render.js         Draws board and pieces (scaled to fit), highlights, click handling
  forth.js          ForthScript interpreter, for games written for the Axiom plug-in
  axiom.js          Axiom games: the words of the Axiom plug-in, moves, states and results
  connect-mcts.js   Hex-like games (each move only adds a stone): Monte Carlo tree search with RAVE,
                    bridge-saving playouts, proven wins and losses in the tree, virtual connections,
                    and a proof-number solver for forced sequences
  ai-worker.js      Computer player, run in a Web Worker: alpha-beta (PVS, late-move reductions,
                    killer/history ordering, Zobrist hash table), generic evaluation (material,
                    placement, mobility, race goals), plus resistance evaluation for connection
                    games (Hex, Alta, Apex, Twixt with its links; detected automatically) and a mobility/corner evaluation for flipping games such as Reversi;
                    up to 4 workers (one per core) share out the root moves
games/              Test corpus of game zips (not committed unless licenses allow)
tests/              index.html: unit tests; perft.html: move counts against published results
                    (choose game zips in the page). Both work when opened from disk.
docs/               zrf-notes.md: ZRF behaviour found by testing that the reference does not spell out
```

## Running

No server and no build step: open `index.html` directly in a browser (double-click it),
then click **Open game…** (in the working bench) or drop a zip anywhere on the page.
A .zrf file on its own also opens (with stand-in pictures). If something is
wrong with a zip, a panel on the board says what and where (file and line);
smaller problems (missing pictures or includes) are listed in Info › Loading
report, which the status line opens.

The board fills the left of the window. The right column shows the game, who
moves next, pieces in hand and the computer's last search, followed by three
sections that can be folded away:

- **Working bench:** open a game, choose a variant, Labels (position names),
  Positions (the clickable rectangles), Highlights (where the selected piece
  can go; the last move stays marked), Modern pieces, Board size, Piece set
  and Theme (light or dark; remembered, and the first time it follows the system).
- **Moves:** who plays each side (human or computer), New game, Undo, Redo,
  Pass, and the move list. Click a move to see the position after it.
- **Info:** the game's description, history and strategy, the game model and
  the expanded rules.

When a move can promote (chess, Shogi), a panel with a picture of each
choice opens over the square: click one, or press its number; Esc cancels.

Keys: ← and → step through the moves (Home and End jump to the start and back
to the game), Ctrl+Z undo, Ctrl+Y redo, Esc cancels a selection. While looking
at an earlier position the game goes on; a click on the board comes back to it.
On a narrow window or a phone, the column moves below the board.

## Rules that keep it working from disk (file://)

- **No ES modules.** Browsers refuse `<script type="module">` and `import` on `file://` pages.
  Every file in `src/` is a plain script wrapped in `(function (ZRF) { ... })(window.ZRF = window.ZRF || {});`
  and adds its part to the global `ZRF` namespace (`ZRF.zip`, `ZRF.parser`, ...). Script order in `index.html` matters.
- **No `fetch()` of local files.** Everything the game needs comes from the uploaded zip.
- **Web Worker from a Blob.** Chrome blocks `new Worker('src/x.js')` on `file://`, so the AI worker
  is created with `new Worker(URL.createObjectURL(new Blob([code])))`. The engine files register
  themselves with `ZRFModule('name', function (ZRF) {...})`, so their source can be put into that Blob.
- **No CDN dependencies.** Third-party code is copied into `src/lib/`.

## Plan

See `TASKS.md`. Milestones: tic-tac-toe → checkers → chess → the whole corpus.

## Zillions' default pictures

Many ZRF games use pictures from Zillions' own `images` folder (for example
`images\Chess\WQueen.bmp`, `images\Go-Moku\GoStoneB25.bmp`), which are not in
their zips. Z-Player knows what each of those 792 file names means and draws an
original modern SVG piece for it at the original size (`src/default-images.js`,
`src/svg-pieces.js`); a missing default board is drawn from the game's own
positions and links (squares, grid lines or the lines between points). No
Zillions picture data is included.

The **Modern pieces** switch uses these pieces even when a zip includes the old
pictures. `tests/pieces.html` shows all of them.
