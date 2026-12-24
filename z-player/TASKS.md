# Tasks

Estimates are in working days. Tick a box when a task is done.

## 0 Setup (1.5 d)
- [x] T01 Static page skeleton: plain scripts, bundled JSZip, upload button and drop zone, works from file:// (0.5)
- [x] T01b Choose a project name: Z-Player
- [x] T02 Collect 10–20 test game zips: tic-tac-toe, checkers, chess, a drop game, a hex game (1)

## 1 Zip loading (2 d)
- [x] T03 Load the zip with JSZip and find the .zrf file(s) (0.5)
- [x] T04 Resolve Windows-style image paths case-insensitively (0.5)
- [x] T05 Decode BMPs onto a canvas and remove the transparent colour (1)

## 2 Parser (5 d)
- [x] T06 S-expression tokenizer and parser (1)
- [x] T07 `define` macro expansion with $1..$n, plus `include` (1.5)
- [x] T08 Game model: players, turn-order, board, pieces, setup, conditions (2)
- [x] T09 Variant picker (0.5)

## 3 Board (5.5 d)
- [x] T10 Positions from grid / dimensions / start-rectangle (1.5)
- [x] T11 Directions, links, kill-positions, symmetry, opposite (1.5)
- [x] T12 Zones per player (0.5)
- [x] T13 Render board and pieces; click hit-testing; piece-set switching (2)

## 4 Moves (12.5 d)
- [x] T14 Core VM: cursor, from/to, steps, verify, empty?/friend?/enemy?/on-board?, add (3)
- [x] T15 if/else, while, and/or/not, mark/back (1.5)
- [x] T16 capture, flip, change-type, change-owner, cascade, create (2)
- [x] T17 Drops and off-board pieces (1)
- [x] T18 Flags and attributes (1)
- [x] T19 Partial moves: add-partial, move-type, chained captures (2.5)
- [x] T20 move-priorities, pass turns, repeat in turn-order, maximal captures, no moving into check (1.5)

## 5 Game & UI (6 d)
- [x] T21 Turn loop, legal move list, highlighting; Human/Computer per player (basic computer for now), forced passes and random players automatic (2)
- [x] T22 Win/loss/draw conditions: all goals, count-condition, default draws, repetition (2.5)
- [x] T23 Undo/redo, move list, new game, choose side (1)
- [x] T24 Promotion choice UI (0.5) — a panel of piece pictures over the target square (chess, Shogi promote-or-keep), keys 1–n, Esc

## 6 AI (5 d)
- [x] T25 Web Worker created from a Blob (file:// safe), engine rebuilt in the worker; falls back to the page if no worker (1.5)
- [x] T26 Alpha-beta with iterative deepening, time limit, transposition table, capture search; partial chains, random players, more than two sides (2)
- [x] T27 Evaluation: material (values from mobility on an empty board), mobility, distance to goal squares (1)
- [x] T28 Difficulty levels: easy, medium, hard (0.5)
- [x] T28b Stronger computer player: faster interpreter (direction tables, cheaper moves), Zobrist hash, killer/history ordering, PVS with late-move reductions, repetition awareness, placement tables; connection games (Hex) by electrical resistance with bridges and edge links; flipping games (Reversi) by mobility, corners and a disc count that grows with the game. Self-play: chess 6-0, Shogi 4-0, 7x7 Hex 8-0, Reversi 8-0 against earlier versions
- [x] T28c Use several CPU cores: up to 4 workers, each searching a share of the root moves; results compared at the deepest depth all finished (about 2x the positions on 2 cores, about 4x on 4)
- [x] T28d Compile ZRF rules to JavaScript functions (new Function), with the closures kept for rare instructions; identical moves to the interpreter in 19,061 positions of 498 games; with the faster move bookkeeping, about 2x positions per second (chess 37k to 79k, Hnefatafl 6k to 37k)

## 7 Testing & milestones (10.5 d)
- [x] T29 Milestone 1: tic-tac-toe end to end vs AI (0.5) — tests/games/tictactoe.zip; medium/hard never lose, hard v hard always draws
- [x] T30 Milestone 2: checkers (1) — multi-jumps clicked step by step, kings, end of game
- [x] T31 Milestone 3: chess (2) — castling, en passant, pins, promotion panel, checkmate, stalemate, threefold repetition
- [x] T32 Run the corpus, fix the most common unsupported keywords (5) — done: 578 games/variants from 60 zips load and play with no errors and no unknown keywords, including dice (Backgammon, Ludo), 3-D boards (3D Chess, Go3D), chain reactions (Atomic), Tafl, 4-player games, sowing games (Kalah, Wari, Endodoi), step-counting turns (Arimaa), stacking (Emergo, Bushka) and phased games (Pasang); the 3 games whose rules live in the Axiom plug-in were added by T37
- [x] T37 Axiom plug-in games — done: a ForthScript interpreter (src/forth.js) and the Axiom plug-in's words (src/axiom.js), written from the Axiom Development Kit's manuals; the game's own CORE.4TH, axiom.4th and .4th files run unchanged. Square Peg Solitaire, Network (both variants) and the kit's six Axiomatic Tic-Tac-Toe variants play, with the computer using the game's OnEvaluate; then 20 more Axiom games (Adaptoid, Axiomatic Hex, QuadWrangle, Danish Quarto, Dots-n-Boxes, Ecalper, Fractal Sampler, Grabber, Libra, Mad Bishops, Malaika, Mozaic, Salt 'n' Pepper, Seedling, Splay, Jostle, Limit, Omega, Tanbo, Axiomatic Thrall) with axiom.4th versions 100 to 151
- [x] T33 Polish (2) — done: new layout (board on the left, side column with logo, credits, working bench, moves and info sections), narrow-window layout, result over the board, drag and drop anywhere, pieces in hand as pictures, keyboard (undo/redo, Esc, ← → review); clearer loading errors (problem panel with file, line and advice; Loading report in Info; a bare .zrf opens too)

## 8 Converted games, ".zrf2" (after the parser; ~4 d)
- [x] T38 Connection games — done: detected automatically (placement games with two pairs of opposite edges: Hex, Alta, Apex, every Twixt variant); evaluation by electrical resistance between each side's edges, Twixt links read from the rules, moves ordered by current, wider search at the root; a note when a side has joined its edges in games that do not stop there
- [x] T39 Stronger search for connection games — done: in games where a move only adds one stone (checked from the rules: Hex), medium and hard play by Monte Carlo tree search with RAVE, bridge-saving playouts, the resistance flow as a head start, proven wins/losses in the tree (MCTS-Solver), virtual connections through bridges and edge templates, and a proof-number solver with a transposition table; several cores add up their trees. Twixt, Alta and Apex keep the alpha-beta search
- [x] T40 Save and resume games (text records: save, load, paste; replays stop with a reason at a move that does not fit), Hint and Who is ahead, clocks with increment and loss on time, computer thinking time as a handicap
- [x] T41 Rules editor with live reload: the .zrf, its includes and Axiom .4th files beside the board; errors with their line; the game is rebuilt and its moves replayed while they fit
- [x] T42 Two people online, peer to peer (WebRTC), set up by copying an invitation and a reply: the host's game is sent, the rules compared, each page plays its sides and sends its moves; dice and helpers on the host's page; positions compared after each move
- [x] T43 Position editor: place and remove pieces, side to move, pieces in hand; play on from there; kept in saved games as Setup / To move / In hand lines
- [x] T44 Rule tests: keep games with their legal-move counts, result and last position; re-run on demand and after each rules edit; accept intended changes; save and load as text
- [x] T45 Rules panel: help and description; pieces with help lines; pointing at a piece type marks how it moves (in the position, or on an empty board)
- [x] T46 Replay and comments: replay bar with speed, comments on moves kept in saved games, watching the computer play every side with pause
- [x] T47 Pictures: Export animation (animated WebP of the game, changed rectangles only) and Ctrl+P (WebP of the position shown)
- [x] T48 Comments while playing online go to the other page and show in its move list (a chat on the moves)
- [ ] T34 Export a converted zip: board images as lossless WebP (or PNG), transparent colour turned into real transparency, paths rewritten (1.5)
- [x] T35 Built-in SVG pieces for all of Zillions' default pictures (chess and fairy chess, shogi, Chinese/Korean chess, checkers, stones, discs, balls, jungle, tiles, dice...); boards drawn from the game's positions (2)
- [ ] T36 Mapping from original images to SVG pieces (0.5) — done for Zillions' default picture names (src/default-images.js, "Modern pieces" switch); still to do: storing it in a converted zip

**Total: about 48 working days (roughly 10 weeks for one person).**
