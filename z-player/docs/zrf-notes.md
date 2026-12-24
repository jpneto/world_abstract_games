# ZRF behaviour not spelled out in the Language Reference

Found while testing real games. Each rule has a test in `tests/`.

## Macros (`define`)

- **Arguments are substituted as text**, also inside longer names: in Dama,
  `$1$1` with `$1 = w` becomes the direction `ww`.
- **A `$k` that a call does not supply takes the value of `$k` in the
  enclosing macro call.** Checker Games calls `(international-king-work)` with
  no arguments from inside `(international-king-jump1 nw se ne sw)` and expects
  `$1..$4` to be `nw se ne sw`.

## Variants

- Variants inherit from the file's single `(game ...)`, **wherever it is in
  the file** (Reversi puts it after the variants).
- Pieces are replaced **by name**; other pieces are kept (Extinction Chess
  redefines only King and Pawn).
- End conditions: if a variant has any, it uses only its own.
- Options merge; `(default)` is not inherited.

## Board

- **All positions are created first** (grids, `positions`, `dummy`); a file
  may link to positions defined further down (Nine Men's Morris, Akron's
  `(dummy end ...)`).
- **Grid directions, `links` and `unlink` are then processed in file order**:
  an unlink only removes links that exist at that point. Shogi unlinks its
  prison squares from the grid, then adds its `to-prison` links.
- `kill-positions` last (this one *is* in the reference).

## Moves

- **After an `add`, "from" goes back to where the last `cascade` left it**,
  not to the piece's starting square. Shogi's promoting capture relies on it
  to send the captured piece to the prison.
- **A cascade from a square to itself does nothing** and is not the move a
  player clicks (Abalone's push loop starts with one). It must also be left
  out when the move is played: since a move's steps happen at once, keeping
  it would leave a copy of the first stone behind.
- A piece pushed on by another step of the same move is not captured
  (Abalone), unless it changes side or is removed where it lands (Shogi sends
  captured pieces to its prison this way).
- A rule that walks off the board just stops; moves it already added stay.
- "Friend", zones and symmetry are judged from the side whose pieces are moved
  (the Hex Referee moves Black's pieces, so they are its friends).
- Zillions never allows leaving a `checkmated` piece attacked.
- **In a drop, "from" is where the drop started** (and, after a `cascade`,
  the position of that cascade), so `(go from)` returns there. The
  reference's own drop example does this, and Kalah needs it: its sowing
  walks into a store and comes back with `(go from)`. The dropped piece
  itself still comes from off the board.
- **`flip` gives a piece to the previous player** in the `(players ...)` list
  (the reference says "next"; with two players both are the same). The list
  is taken as written, duplicates included, leaving out players that never
  take a turn (Reversi's Neutral), except hidden `?` players: Arimaa's `flip flip` in `(players Gold ?neutral Silver ?Ref)` hands its step counter to the other side only when `?neutral` counts. Atomic needs this: on the random player
  `?dummy1`'s turn, `change-owner flip` must turn exploding neighbours red
  in `(players red ?dummy1 blue ?dummy2)`. Backgammon's `flip flip` hands a
  marker to the opponent in `(players Light ?Roller Dark ?Roller)`, which
  works either way. A flipped piece remembers which entry of a name listed
  twice it came from.

## End of game

- Goals are checked only after a complete move (not between partial moves).
- With forced passing (`pass-turn forced`), a player who can pass is not
  stalemated; the game ends only when passes go round the whole turn order
  (from `repeat`, if there is one) without a real move. In Reversi that is
  two passes in a row. In Backgammon, Light passes its unused third and
  fourth turns while Dark can still play, which is not a stalemate (its
  `(count-condition (Light Dark) stalemated)` is only there to guide
  Zillions' own computer player).
- A goal without a player list (`total-piece-count` only) is for the side that
  just moved.
- Defaults: third repetition is a draw; a side that cannot move draws
  (loses in a one-player game).
- No end condition at all is valid (Go, Go3D): the players count the
  territory themselves once both have passed.

- **Piece notation** is shown with runs of spaces collapsed (Ploy draws ASCII arrows in it).
- **End reasons** leave out conditions on dummy pieces (SanQi's turn marker) and say "made a pattern of six Xia" for shapes of one kind of piece.
- **Side icons** skip pictures smaller than 8 pixels (Pasang's 3x1 markers).

## Computer player and loopholes

- Some scripts have moves that change no piece, only flags, and make the
  opponent pass: Twixt's "manual mode" (click your own peg or link) is for
  fixing links by hand, but a computer could use it to skip the opponent's
  turn. Z-Player's computer does not choose moves that leave every piece as
  it was while it has other moves.

### Connection games

`detectConnection` (src/ai-worker.js) treats a game as a connection game when, at the start, at least 90% of each side's moves drop a stone on an empty cell, and each side's zone positions split into two groups of cells far apart (its two edges). A zone that holds both edges, as in Twixt, is split by geometry.

- Neighbours model (Hex, Alta, Apex): the board's links between stone cells, with bridges and edge templates added as extra conductance.
- Links model (Twixt): used when the board has `L…` directions. Only edges with an `L` direction count; each edge's link is the spot reached by `L<dir>` from the hole or from one of its tunnel spots. A link can be laid only when no link crosses it (checked from the hole centres).
- Evaluation: the board is an electrical circuit (own stone ≈ wire, empty cell = resistor, enemy stone = cut). The resistance between each side's edges is found by over-relaxation (SOR); the score is the log of the ratio of the two sides' resistances. The current through each empty cell orders the moves, and the search keeps the 16 best at the root and 10 deeper.
- Twixt's rules do not end the game when a side connects (a repetition is a win there), so the page shows a note instead and the computer scores a connection as won.
- Tree search (src/connect-mcts.js) is used only when a move adds one stone of the mover to an empty cell and changes nothing else, and when the game's real result agrees with `connected()`: checked on three random games played with the rules, and again on a few moves of each position. Hex qualifies; Alta (stones turn over) and Apex do not. The easy level keeps the alpha-beta search.
- Hex's Referee traces one chain per turn, so a side that has joined its edges may only be declared the winner a turn or two later; the check accepts that.
- Akron is not detected: balls move after being placed, it stacks in 3-D and a DLL drives it, so the generic engine plays it.

## Engine plug-ins

- `(engine "...")` names a plug-in. Usually it is only a stronger computer
  player (Reversi's `Jello.dll`), and the rules are in the .zrf as normal.
- Some games keep **all their rules in the plug-in** and declare only the
  board and pieces. A DLL other than Axiom cannot be run: Z-Player says so.
- **Axiom games** (`(engine "Axiom\...\axiom")`) are played (T37). Their
  rules are ForthScript files next to `axiom.dll`: `CORE.4TH` (the language's
  own words), `axiom.4th` (the Axiom library) and the variant's file, named
  after its title with spaces as dashes (`Network - Equalized` ->
  `Network---Equalized.4th`), plus anything it `LOAD`s.
  - `src/forth.js` is a ForthScript interpreter written from the public
    *ForthScript Language Reference*: indirect threading, 32-bit cells, the
    header layout that axiom.4th walks (name pointer, flags, link, code),
    `<BUILDS ... DOES>`, case-sensitive names (`drop` is Axiom's, `DROP`
    Forth's), TRUE = -1.
  - `src/axiom.js` supplies the words that the Axiom DLL itself provides,
    written from the *Axiom Developer's Guide*: `board[]`, move building
    (`move`, `drop`, `capture-at`, `create-...`, `change-...`, `add-move`,
    `$Exit` for `verify`), moves lists (`$GenerateMoves`, `$FirstMove` ...),
    `$CloneBoard`, repetition and ring buffers, `^"` end-of-game text. A
    generated move is compiled Forth code, as in Axiom; playing it runs it.
  - axiom.4th comes in several versions (100, 130, 140, 146, 147, 148, 151
    seen) and each game ships its own. Differences handled:
    - move records: from 151 `[next][type][-][code]` (`.moveCFA` at 3 cells);
      before, a move string pointer comes first (`.moveCFA` at 4 cells), and
      `^"` during generation writes into the move string (`partial 0`);
    - before 147, `OnGenerateMoves` and `OnMakeAMove` are hooks defined in
      axiom.4th: Axiom generated and applied moves around them;
    - before 141, `OnIsGameOver` gives its answer to `GameResult!` rather
      than on the stack, board edits go through `$EditAdd`, and the ring
      buffer words are `RB-AddItem`, `RB-RemoveItem`...;
    - `$scanPositions`, `$scanPieceCount`, `$lastPos`... may be missing.
  - A partial move keeps the turn while the same side has moves; `$partial`
    is cleared when the turn passes (Grabber, Dots and Boxes).
  - Hidden `?` players (setup, reapers, gem pickers) are played at random as
    in Zillions; a game that ends on such a turn is credited to the real
    side it is friends with (`OnFriends?`), else the next real side (Mozaic).
  - Games keep some state outside the board (Limit sets DEFERred words while
    generating its first moves), so the engine runs OnNewGame once when it
    is made, and the page sends its dictionary's variables to the workers
    with each request for a computer move.
  - A word may run up to 10^9 steps (Fractal Sampler's Mandelbrot 3 computes
    its whole picture when the game starts: about 3 seconds).
  - The ZRF still gives the board picture, positions (matched by name), piece
    pictures, the setup (sent through `OnEditAdd`) and the players. The end
    of the game is `OnIsGameOver`'s answer for the side to move; the computer
    uses `OnEvaluate` with Z-Player's own search (Axiom's search engines are
    not used).
  - The Axiom files are not part of Z-Player: they come in each game's zip.

## Pictures

- Pure green (0,255,0) is transparent **in piece pictures only**; boards keep it.
- Many games use pictures from Zillions' own `images` folder (for example
  `images\Chess\Chess8x8.bmp`, `images\Reversi\wdisk.bmp`), which are not in
  their zips. Z-Player draws modern pieces for those names (see the README);
  for any other missing picture, a plain (checkered) board and shaded discs.
- Alternative picture sets ("Switch Piece Set") may also point there; only
  sets whose files are present are offered.
- A piece is drawn only if it has a picture for its owner. Pieces without
  one are invisible markers: Camelot's dummy pieces, Atomic's `empty`
  squares, Backgammon's `Starter`. A picture that is named but missing from
  the zip gets a stand-in disc instead.
