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
  record.js         Game records: write, read and replay the saved-game text
  ruletests.js      Rule tests: replay kept games and compare legal moves, result and last position
  webp.js           WebP pictures: still frames joined into an animated WebP
  net.js            Playing online: a WebRTC data channel set up with two copied codes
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

The board fills the left of the window. The right column shows the game,
who moves next, pieces in hand and the computer's last search, followed by
four sections that can be folded away: Working bench, Moves, Rules and Info. Every
option is described in the next section.

## Options

### Top of the column

- **Game title and credits:** the game's name, designer and programmer.
- **Who moves next:** a picture of that side's pieces and its name; "computer
  thinking…" while the computer searches, "no legal moves" when stuck, and
  "Game over" with the result and its reason at the end. Below it: the move
  type, a piece that must go on moving (a partial move), and pieces in hand.
- **Computer's last search:** depth and positions searched (or random games
  played, for Hex-like games), time, cores used, and whether it sees a win.
- **Who is ahead bar:** shown when the Who is ahead box is ticked (see Moves).

### Working bench

- **Open game…** opens a zip (or a lone .zrf). A zip can also be dropped
  anywhere on the page.
- **Variant:** the games and variants in the zip; changing it starts that game.
- **Labels:** writes each position's name on the board.
- **Positions:** outlines the clickable rectangle of each position (useful when
  a board picture and the rules do not line up).
- **Highlights:** marks where the selected piece can go, and the start and end
  of the last move (blue). Turned off, neither is shown, on the board or in
  exported pictures.
- **Modern pieces:** draws Zillions' standard pictures as modern SVG pieces,
  even when the zip includes the old BMPs.
- **Board size:** Fit (100%), 90%, 75%, 60% or 50% of the space.
- **Piece set:** switches between the picture sets a game offers (some games
  name several pictures for a piece).
- **Edit rules:** opens the rules editor beside the board (see below).
- **Theme:** Light or Dark; remembered, and the first time it follows the
  system setting.
- **Status line:** the zip and the number of positions; when there is a
  loading report, a click on it opens Info › Loading report.

### Rules editor (Edit rules)

- **File:** the variant's .zrf, its included files, or an Axiom game's .4th
  files; edited files are marked •.
- **Live:** reads the rules again a moment after typing stops. Without it,
  **Apply** (or Ctrl+Enter) does it. The game is set up afresh and the moves
  played so far are replayed while they still fit, so the position stays.
- **Revert** goes back to the zip's text; **Download** saves the edited file;
  **Close** hides the editor (the edits stay until another zip is opened).
- Errors are shown with their line, marked in the margin and one click away;
  the game goes on with the last rules that worked.

### Moves

- **Players:** for each side, Human, Computer – easy, Computer – medium or
  Computer – hard. Dice and other random players show "Random (dice)"; while
  online, the other page's sides show "Remote player". Each side's clock is
  shown beside it.
- **Clock:** none, or a time for each side, some with seconds added after each
  move (1 min, 3 min + 2 s, 5 min, 5 min + 3 s, 10 min + 5 s, 15 min + 10 s,
  30 min, 60 min). A side whose time runs out loses.
- **Computer time:** how long the computer may think about a move: by level
  (easy about 0.3 s, medium 1.5 s, hard 6 s), or a fixed 0.25 s to 30 s, which
  also works as a handicap. Under a clock it hurries when its time runs low.
- **New game** starts again from the usual start. It also cancels an online
  invitation or reply that is still being set up.
- **Undo** (Ctrl+Z) and **Redo** (Ctrl+Y): against the computer, Undo takes
  back the computer's move too.
- **Pass:** when the rules allow passing.
- **Hint** (H): the computer suggests a move, drawn as an arrow.
- **Save game:** a small text file with the game, players, clock, time left,
  set-up position (if any) and every move.
- **Load game…:** go on with a saved game, from a file or pasted text (even a
  plain list such as `White: Pawn e2-e4`). It switches to the record's
  variant; a move that does not fit stops the replay there and says why.
- **Play online…:** play someone on another computer (see below).
- **Set up position…:** the position editor (see below).
- **Rule tests…:** keep games and replay them after rule changes (see below).
- **Who is ahead:** a bar above the moves with the computer's opinion, from a
  one-second look whenever a person is to move, or from the computer's own
  last move.
- **Replay bar:** ⏮ the start, ◀ one move back, ▶ Play (Space) plays through
  the moves from the start (or from the move shown) and ⏸ pauses, ▶ one move
  on, ⏭ back to the game. **Speed** (0.25 s to 4 s) is the time between moves,
  both here and while watching the computers.
- **Watch computers:** the computer plays every side (sides set to Human
  become Computer – medium; computer sides keep their level), at the chosen
  speed; ⏸ Pause stops it and ▶ Go on carries on. **Stop watching** gives the
  sides back to the people who played them. A finished game starts afresh.
- **Export animation:** saves the game so far as an animated WebP picture
  (up to 640 pixels across, looping), one frame per line of the move list with
  the last move marked (when Highlights is on), at the chosen speed; the first frame is held at least
  a second and the last a few. Only the part of the board that changed is
  stored for each frame, which keeps the file small. Chrome, Edge and Firefox
  can make WebP pictures; Safari cannot.
- **Move list:** click a move to see the position after it; the game goes on
  meanwhile, and a click on the board comes back to it. Comments show in
  italics under their moves.
- **Comment:** a note on the move shown (or on the starting position, before
  the first move). It is kept in the saved game as `; text` lines under the
  move (`Comment:` for the start), so a loaded game can be stepped through
  with its comments. While playing online each page's comments go to the
  other page as they are typed (a moment after typing stops): they show in its
  move list in colour, with the side's name ("Black: …"), and under its comment
  box when that move is shown, so the comments work as a chat. A saved game
  keeps both players' comments, each with its side's name.

### Play online

Two pages on different computers connect directly (WebRTC), with no server.
Both players need the same zip.

- **I play:** the side the inviting player takes.
- **Invite someone** makes an invitation code (Copy puts it on the
  clipboard). Send it by e-mail or chat, paste the reply that comes back,
  then click **Connect**. **Cancel** stops and goes back to playing on this
  page.
- **Join a game:** paste the invitation, click **Make a reply**, and send the
  reply code back (Copy); the game starts when the other page connects.
  **Cancel** stops.
- **Cancel** in the first step closes the panel. New game also cancels an
  invitation or reply not yet connected.
- **Leave** (in the bar shown while connected) ends the connection; the game
  goes on, and the other sides become yours again.

The inviting page's game (variant, moves so far, clock) goes to the other page,
which checks that its rules are the same. Each page plays its own sides, by a
person or its computer; the inviting page throws the dice and plays helper
sides. Undo, Load game, Edit rules, Set up position and the clock setting are
off while connected; only the inviting page can start a new game or change
variant, and the other page follows. A public STUN server (Google's) helps each
page find its internet address; networks that block direct connections (some
offices, some mobile networks) cannot connect this way.

### Set up position

- **Pieces of:** the side whose pieces are placed; below it, a button with a
  picture of each of the game's pieces, and an **Eraser**.
- Click a square to put the chosen piece there; click the same piece again,
  use the Eraser, or Shift+click to take a piece off.
- **To move:** the side (or, in games with several turns per round, the turn)
  that moves first.
- **In hand:** for games that drop pieces, how many of each the chosen side
  has.
- **Clear board** empties the board; **Starting position** puts back the
  usual start.
- **Play from here** starts a game from the position (Undo goes back to it;
  New game goes back to the usual start). **Cancel** (or Esc) returns to the
  game as it was.

A saved game keeps the position as `Setup:`, `To move:` and `In hand:` lines,
e.g. `Setup: White King e6; White Rook a1; Black King e8`. Not available for
Axiom games, whose positions live in the Forth code.

### Rule tests

- **Name** and **Add this game:** keeps the moves played so far (from the
  set-up position, if any) with what they led to: the number of legal moves
  before each move and at the end, the result, and a fingerprint of the last
  position.
- **Run all** replays the tests of the current variant and marks each ✓ or ✗,
  with the first difference: a move no longer legal, another number of legal
  moves, a game that ends sooner or differently, or another last position.
- **After each rules change:** runs them again every time the rules editor
  applies an edit.
- **Save tests** / **Load tests…:** a text file of `Test:` blocks with
  `Expect moves:`, `Expect result:` and `Expect position:` lines (a test with
  the same name is replaced). Tests are also kept in the browser for each zip.
- For each test: **Show** puts its game on the board (both sides human),
  **Accept** takes its new outcome when the rules changed on purpose (offered
  when its moves still play), **Remove** deletes it.

### Rules

- The game's help line and description, from its rules file.
- **Pieces:** each piece type with its picture and help line. Pointing at one
  (or tapping it) shows its full description and marks on the board how it
  moves: in the current position, where the side to move's pieces of that type
  can go (the pieces are ringed); if none can move, the piece alone near the
  middle of an empty board with every square it can reach, or, for pieces put
  on the board from the hand, every place one can go. Moving the pointer away
  shows the game again. (For Axiom games only the texts are shown.)

### Info

The game's history and strategy, the Loading report (rules files
skipped, missing includes or pictures, warnings), the game model and the
expanded rules.

### Promotions and keys

When a move can promote (chess, Shogi), a panel with a picture of each choice
opens over the square: click one, or press its number; Esc cancels.

- **← / →** step through the moves; **Home** / **End** jump to the start and
  back to the game.
- **Ctrl+P** saves a WebP picture of the position shown (the one being looked
  at, or a piece's moves while pointing at it in Rules), as sharp as the board
  on screen, instead of printing the page. Marks (the last move, a piece's
  moves) are in the picture only when Highlights is on. A browser that cannot
  make WebP saves a PNG instead.
- **Space** plays through the moves (or pauses the computers while watching).
- **Ctrl+Z** undo, **Ctrl+Y** (or Ctrl+Shift+Z) redo, **H** hint.
- **Esc** cancels a selection or a promotion, returns from looking at an
  earlier position, and leaves the position editor.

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
