# How to write a program that turns `.tbl` games into players

This guide is for programmers, and for AIs that write programs. It explains how to build a **player compiler**: a program that reads a
game written in Tabula (`my-game.tbl`) and writes a computer player for it (`my-game.wasm`), which the IDE opens with **Open player…**.
`compiler/tabulac.c` is one such program. Yours can work quite differently, in any language, as long as the file that comes out follows the API.

Commands are run in the folder that holds `README.md`. The other documents you need:

| Read | For |
| --- | --- |
| [`players.md`](players.md) | the API between the IDE and a player. **It is the contract**; this guide only sums it up |
| [`reference.txt`](reference.txt) | every form and function of the language, with examples and their results |
| [`proposal.md`](proposal.md) | why the language is as it is, and which forms are the kernel |
| `engine/tabula.py` | the reference interpreter, about 500 lines. When any text leaves a question open, this file is the answer |
| `lib/*.tbl` | the prelude, the boards, the rule modules and the mutators, all written in Tabula |

Contents: [1 The job](#1-the-job) · [2 Choose a design](#2-choose-a-design) · [3 A complete small example](#3-a-complete-small-example) ·
[4 Reading a script](#4-reading-a-script) · [5 What the rules mean](#5-what-the-rules-mean) · [6 Details that are easy to get wrong](#6-details-that-are-easy-to-get-wrong) ·
[7 Making it fast](#7-making-it-fast) · [8 Writing the WebAssembly file](#8-writing-the-webassembly-file) · [9 Choosing moves](#9-choosing-moves) ·
[10 Testing](#10-testing) · [11 How tabulac does it](#11-how-tabulac-does-it) · [12 Checklist](#12-checklist)

## 1 The job

    my-game.tbl  ──►  your program  ──►  my-game.wasm  ──►  IDE, "Open player…"

The IDE sends a player the whole game so far and a time limit, and gets one move back. Everything is text:

    request                          answer
    (empty line: no random setup)
    (0 0)                            (1 1)
    (2 2)

The player exports `memory`, `buffer(size)`, `info()` and `choose(ms, seed)`, and should export `legal()` as well, because then the IDE
and the tests can compare its rules with those of the script. It may import two functions, `env.now` and `env.report`, and nothing else:
no WASI, no imported memory, no JavaScript glue. A file with other imports is refused.

Two things decide whether a player is good, in this order:

1. **It must know the rules exactly.** One illegal move and the match stops. This is most of the work.
2. **It must find good moves.** Any search will do for a start.

## 2 Choose a design

| Design | Your program does | Good for | Example here |
| --- | --- | --- | --- |
| **A. Table** | visits all positions with an existing interpreter and stores the answers | very small games; perfect play | `compiler/example/` |
| **B. Interpreter with the script inside** | puts the script into a ready-made player that interprets it | all games, little work, slow | `players/src/general.c` reads any script, though it gets it from the IDE through `load` |
| **C. Code for the rules** | translates every rule to C or WebAssembly and adds a common part with the search | all games, fast | `compiler/tabulac.c` |
| **D. Special player** | recognises a family of games and fills in the parameters (board size, line length) | one family, very strong | `players/src/hex.c` is such a player, without a compiler |

Advice:

- **Begin with B, or with C that writes C code**, and let `clang` do the rest. Writing WebAssembly directly saves the user from installing
  clang, but do that last.
- **Do not start with your own reader of Tabula if your program can be in Python or JavaScript.** `engine/tabula.py` and `engine/tabula.js`
  already read scripts, expand macros, apply mutators and list moves. Use them for all the work that is done once.
- **Refuse what you do not support**, with a clear message and before writing a file. A player that knows 95% of the rules is useless.

## 3 A complete small example

`compiler/example/small.py` (about 90 lines) and `small.c` (about 30) are a whole player compiler of design A. Try it first:

    python3 compiler/example/small.py games/lines/tic-tac-toe.tbl -o /tmp/ttt.wasm      needs clang and wasm-ld
    node tests/check_player.js /tmp/ttt.wasm games/lines/tic-tac-toe.tbl 5

The first command prints `4520 positions; with best play the result is :draw`. How it works:

1. `T.load(path)` reads the libraries, the games of the IDE and your script. `Game(games[name], modules)` makes the game.
2. `explore()` starts from `g.start()` and visits every position that can be reached, with `g.moves`, `g.result` and `g.commit`.
   If the rules use `past`, two positions are the same only if their histories are too.
3. `solve()` finds out who wins from each position, and `best()` picks a move for it.
4. `main()` writes these tables as a C header and compiles `small.c` with it.

`small.c` shows the least that a player needs: memory, the four functions, and reading the request. It never learns any rules, because
the texts of the moves are in the table. Replace the table by rules and a search, and you have design C.

## 4 Reading a script

Skip this section if you use one of the interpreters as a library.

**Text.** A script consists of `(`, `)` and words between white space. `;` starts a comment up to the end of the line. There are no
strings. A word is a whole number (`-?[0-9]+`), a decimal number (`-?[0-9]+\.[0-9]+`), a label (it starts with `:`) or a name. Names may contain
almost anything: `null?`, `turn-state`, `slant/groups`, `...`.

**Files.** Read them in this order; a later `(module ...)` or `(game ...)` replaces an earlier one with the same name:

1. `lib/prelude.tbl`, `boards.tbl`, `modules.tbl`, `mutators.tbl`
2. all games in `games/`, because a script may build on them: `(use hex-11)`, `(misere checkers)`
3. the user's script. If it has several games, the IDE starts with the first one

Your program should contain these files or find them; the user should not have to name them.

**From a script to definitions.** `Game.__init__`, `load`, `instantiate`, `finish` and `expand` in `engine/tabula.py` do this in about 130 lines:

1. Use the module `prelude`, then load the clauses of the game. They can come in any order.
2. `(use module)` inserts the clauses of a module with its arguments filled in. `:as prefix` renames everything the module defines to
   `prefix/name`. Using the same module twice with the same arguments does nothing; with others it is an error unless `:as` differs.
3. The name of another game brings in all its clauses. `(mutator args ... game)` loads the game and then uses the module `mutator` with a prefix of its own.
4. **Only at the end**, use the shape and the tiling of the last `(board tiling shape)`, and then apply all `(change name body)` in order.
   In the new body `old` means the version before. Everything that uses the name sees the new version, also code that was loaded earlier.
5. Macros expand where they are used. Patterns are tried in the order of their definition; `rest ...` stands for any number of items.
   Macros are hygienic: a name that the template itself introduces must not clash with one of the user. The interpreter renames it, and if the
   renamed name is not a local variable, it means the global one.
6. A definition cannot call itself. So you can always expand calls in place, and every loop goes over a finite set, except `close` and `repeat`.

What remains is small: state variables, `move`, `end`, perhaps `setup`, the definitions they use, and the kernel below.
Ignore definitions that no rule uses. Some exist only for the IDE, such as `outline`, `in-view` and `frames`, and often `score`.

**The kernel.** After macro expansion only these forms are left:

| Kind | Forms |
| --- | --- |
| Values | numbers, `true` `false` `none` `empty`, labels, players, sets, tuples, pieces, positions |
| Variables | names of `let`, `for`, `fold`, `close`, `pick`, `put` and of parameters; `me` `turn` `past` `players` |
| Control | `if` `let` `for` `fold` `close` `as` `under` `after` |
| Functions | `+ - * quot mod min max` `= != < > <= >=` `not` `set tuple piece` `union meet minus` `size null? in? the nth range` `owner kind` |
| State | `(name index ...)` reads one place; the bare name of a state is all its contents as one value, which can be compared |
| Actions | `put` `do` `pick` `either` `repeat` `turn-to` `if` `let` `none` |

## 5 What the rules mean

**A position** has a value for every place of every state, the player to move, and the list of all earlier positions (`past`). `past` holds
the positions at the start of each turn, with the present one last.

**An action is a search.** Given a position it yields any number of results, each with the picks made on the way and a new position:

    put      one result: the position with some places changed
    do       every way to do the first, then from there every way to do the second, and so on; (do) changes nothing
    pick     for every member of the set, in canonical order, all results of the body; the member comes first in the picks
    either   all results of the first action, then those of the second ...
    repeat   the position as it is; then every way to do the action once and repeat again, but never back to a position of this repeat
    turn-to  the same position, with a note who moves next
    none     no result

**A game** runs like this. `g` is the game, and the names are those of the Python interpreter:

    choices, S = g.draw()                      the setup, if there is one, and the first position
    loop:
        me    = S.turn
        moves = g.moves(S, me)                 pairs (picks, S2); S2 still has the old turn and the old past
        choose one pair; its picks, written as text, are the move
        r     = g.result(S2, me)               evaluates (end ...)
        if r is not none: the game is over, r is a player, :draw, another label, or a set of players who share the win
        S     = g.commit(S2)                   passes the turn and adds S to its own past

In that order, and with these details:

- The next player is the one named by `turn-to` (or `(again)`), otherwise the next in the order of `players`.
- When the turn passes to **another** player, every `turn-state` goes back to its starting value. That happens before `end` is evaluated.
- In `end`, `me` is the player who has just moved, `turn` is the one who moves next, and `past` does not contain the new position yet.
- A set of players as the result: one member means that player wins; none or all of them means `:draw`.

**The text of a move** is the list of its picks, separated by spaces:

| Value | Text |
| --- | --- |
| number | `3` `-1` `1.5` |
| label, player, constant | `:pass` `Black` `none` |
| tuple | `(3 1)` |
| piece | `Black :king`, without parentheses |
| set | `{(0 0) (0 1)}`, in canonical order |
| no picks at all | `()` |

If two moves have the same picks and lead to the same position, list one of them. If they lead to different positions, the first in the order of the interpreter
keeps the plain text and the next ones get ` #2`, ` #3`. The first line of a request holds the choices of the setup in the same way; there an `either` adds the number of its
branch, counted from 0.

**Canonical order** decides the order of `fold`, `pick` and printed sets: false, true, then numbers by size, then names and labels as text (by character codes, with the
colon), then tuples and pieces (shorter ones first, then member by member), then sets (likewise, with their members sorted).

## 6 Details that are easy to get wrong

All of these are taken from the interpreters, and most of them matter in some bundled game.

- **`none` spreads.** Arithmetic, `min`, `max`, `mod`, `quot` and `nth` give `none` if an argument is `none`. `<`, `>`, `<=` and `>=` with `none` are false, but `(= none none)` is true.
  `none` counts as an empty set. `for` and `set` leave it out; a `tuple` keeps it.
- **What is false:** `false`, `none`, `0` and the empty set. Everything else is true.
- **`empty` is a value, `none` is not one.** An empty square holds `empty`. Reading a place outside of the state gives `none`; writing there is an error in the script.
- **`mod` and `quot` round down**, also below zero: `(mod -1 8)` is 7, and in C `-1 % 8` is -1.
- **`+` and `-` work on tuples** part by part, and `<` compares tuples by the first members that differ.
- **`put` with a set changes all places at once:** the values are worked out in the old position.
- **`do` works step by step:** a `require` inside it sees what was already put.
- **`as` changes `me` only, `under` changes the position only.** `(under p turn)` is the player who was to move in `p`.
- **`after` ignores the turn:** it gives the positions right after the action, before the turn passes.
- **`(null? (after a))` and `(null? (for ...))` may stop at the first result.** This is more than a matter of speed: scripts rely on it, since the rest may be very large.
- **Superko and repetition** compare whole states: `(= (at) ...)` or a bare `at` under an earlier position. Sets are equal if their members are, whatever the order in which they were made.
- **`close` adds until nothing new appears.** The start set belongs to the result.
- **Three players** exist (`games/three-players/`). `opp` and `other` are errors there. If your player handles only two, say so.
- **A game may have several first positions** (`setup`), and the request says which one it is. The player must rebuild it, not draw another.
- **Sites need not be pairs of numbers.** They can be labels, triples or sets. Number them once, in canonical order, and use the numbers everywhere.

## 7 Making it fast

A plain interpreter plays about one random game of chess a second, and a search needs thousands. What helped most in this project, in this order:

1. **Work out once what depends only on the board.** A definition that uses no state, `me`, `turn` or `past` is a table: `adj`, `sides`, `step`, lines, distances.
   The interpreters find these definitions while they compile (`dyn`). Do it in your program, or when the player starts.
2. **Sets of sites as bits.** `union`, `meet`, `minus`, `size` and `in?` become a few instructions, and `(only (s S) (= (at s) v))` becomes one loop over the board.
3. **Remember results within one position.** `(groups me)` or `empties` is often asked for many times. Keep one value for each definition without parameters, player and position.
   For definitions with parameters, check that remembering pays.
4. **Give memory back.** Values of a random game can live in one block that is freed in one step. Keep only the positions if a game is long, or it fills the memory.
5. **Special code for common shapes:** floods over neighbours (`close`), loops that carry a tuple (`fold`), tests of what a site holds.
6. **Random moves without the list of all moves.** Picking at random step by step, and trying again after a dead end, is faster, but the moves are then not equally likely.
   A player can live with that. `trial` must list all moves.
7. **Incremental data** (groups as union-find, counts of lines, hashes of positions) is the largest step, and the hardest to derive from a script. Special players do it.

Measure with real games. In this project code for the rules plays about 2.5 times as many random games as the interpreter in C, which plays 5 to 17 times as many as the one in JavaScript.

## 8 Writing the WebAssembly file

**Through C.** No C library is needed:

    clang --target=wasm32 -O3 -nostdlib -ffreestanding -Wl,--no-entry -Wl,--strip-all -Wl,-z,stack-size=8388608 -o player.wasm player.c

- Mark each function with `__attribute__((export_name("choose")))`. The memory is exported by itself.
- `env.now` and `env.report` are declared with `__attribute__((import_module("env"), import_name("now"))) double now(void);`
- Free memory begins at `&__heap_base`. Get more with `__builtin_wasm_memory_grow`, and look at its result.
- The compiler may call `memcpy` and `memset`; define them yourself. `-msimd128`, `-mbulk-memory` work in current browsers.
- The stack is 64 KB unless you ask for more, and an overflow silently damages your data.

**Other languages** that compile to WebAssembly will do if they can work without their usual imports, such as Rust with `#![no_std]` or Zig (`wasm32-freestanding`).

**Without a compiler on the user's machine.** Build the common part once, keep the file inside your program, and add to it:

- *Data only* (designs A and B): append a data segment behind `__heap_base`, move the start of the heap behind it, raise the smallest memory size, and store the address in a
  variable that the common part exports. You must read the file section by section (each has a number, a length in LEB128, and its contents) and rewrite *memory* and *data*.
- *Code as well* (design C): also append to the sections *type*, *function*, *table*, *element* and *code*, and raise their counts. Append only at the end of the lists, so that
  no existing index changes. Your functions call the exported helpers of the common part, and it calls yours through the table. Drop the helpers from *export* at the end.

`compile_player()` in `compiler/src/tabulac.c` does all of this in about 40 lines. The wabt tools (`wasm-objdump -x`, `wasm-validate`) or `WebAssembly.validate(bytes)` in Node find mistakes.

**`info`** should give `game`, `players`, `sites` and `moves` (the number of legal first moves). The IDE then warns if the script was changed after the player was made. Leave out
`moves`, or write `*`, if the game has a random setup.

## 9 Choosing moves

- **Time.** `ms` is for the whole call, and the IDE ends a player that takes longer than `ms` plus 1 second (or plus 25%, if that is more). Read the request, then look at `now()` often;
  listing the moves of one crowded position can take longer than 100 ms. Always have some legal move ready. The simulation of the IDE calls players with as little as 50 ms.
- **No state between calls is needed.** Each request holds the whole game. If you keep the search tree, check that the new request continues the old one.
- **Never answer an illegal move.** If something goes wrong, answer `?` and the reason.
- **A search for any game:** Monte Carlo tree search needs only legal moves and results. Useful additions are sharing results between equal moves (RAVE), proving wins and losses in the tree,
  and playing a winning move at once. `players/src/general_search.h` has all of these in about 200 lines.
- **Games that random play does not finish** (Halma, Towers): stop random games early and judge the position. Counting pieces helps in games with captures. For races, measure
  how far the `end` rule is from being true (`progress()` in `compiler/src/train.h`).
- **Learning.** A player compiler can take minutes, because it runs once. It can play the game against itself and store what it learned. Always play the result against the version without learning; in this
  project learning helped much in Hex and Amazons, and not at all in Reversi.
- **`report`** one line a few times a second, such as `62% wins, 41 k games, (3 1) (3 2)`. The IDE shows it while the player thinks.

## 10 Testing

    node tests/check_player.js my-game.wasm my-game.tbl 30          the rules and the API, for 30 seconds
    node players/match.js hex-11 my-hex.wasm players/general.wasm games=40 ms=200     40 games at 200 ms a move, a bundled game only

`check_player.js` plays random games in the interpreter and compares the legal moves of **every** position. When it finds a difference it prints the moves that lead there, for example
`[] (0 0), (1 1), (2 0): it allows (0 1)`. Then:

1. Ask the interpreter for its moves in that position, and evaluate the definitions of the script there one by one, until one differs from yours.
2. Fix that form for all games, not for this one.

Test in this order, since each step finds other mistakes:

| Step | Games |
| --- | --- |
| Placing and lines | tic-tac-toe, gomoku, connect6 |
| Floods and captures | hex-11, reversi, go-9 (superko needs `past`) |
| Moving pieces | breakthrough, amazons (two picks and a shot), checkers (forced jumps, `turn-state`, `(again)`) |
| Everything | chess (`after` inside of rules, castling, `past`), twixt (sets as state), dvonn (stacks) |
| Setup, three players, sites of other kinds | chess960, strands, triad, zertz |
| Mutators | `(game m (misere breakthrough))` |

At the end run all games of `games/`. `tests/test_players.js` does this for `tabulac`, and is easy to adapt. The rules are right only when **all** games agree for
some thousands of positions: rare situations (a pass, a double capture, a full board) hide the last mistakes.

Compare results as well as moves: who wins, not only that the game is over. `trial` is made for this; the shares of wins must agree with random games of the interpreter.

For strength, play at least 100 games for each comparison, with both players beginning equally often. A result of 12 to 8 says nothing.

## 11 How tabulac does it

| File | Contents |
| --- | --- |
| `players/src/general_script.h` | the reader: words, modules, macros, `change`, and a tree for every definition; used by tabulac and by the player |
| `players/src/general.c` | the common part: values, sets as bits, positions, actions, memory |
| `players/src/general_search.h` | the search that plays many games (Monte Carlo tree search), and the functions of the API |
| `players/src/general_deep.h` | the other search, alpha-beta; the training chooses one of the two for each game |
| `players/src/general_learned.h` | what was learned: which weights belong to a pick and to a position |
| `players/src/general_groups.h` | connected groups, safe links and distances between sides, as more patterns for what is learned |
| `players/src/general_compiled.h` | the helpers that compiled code calls (`h_...`), and `attach()`, which puts the compiled functions into the trees |
| `compiler/src/tabulac.c` | writes a WebAssembly function for every definition (`value()`, `truth()`), then the file (`compile_player()`), and `main` |
| `compiler/src/train.h` | plays the game against itself and keeps what helps |
| `compiler/build.sh` | builds the common part with clang and puts everything into the single file `compiler/tabulac.c` |

The player reads its own script again when it starts, to work out the board and the first position. It checks that it finds the same trees as the compiler did, by their number and
a fingerprint. This costs a few milliseconds, and saves writing the whole start position and all tables into the file. Actions and `after` are not compiled; they still run through the trees.

If you only want another search or other training for all games, change `general_search.h`, `general_deep.h` or `train.h` and run `sh compiler/build.sh`. You don't need a new compiler for that.

## 12 Checklist

- [ ] The player imports nothing but `env.now` and `env.report`, and exports `memory`, `buffer`, `info`, `choose` and `legal`.
- [ ] `info` begins with `api 1` and has a `name`, `game`, `players`, `sites` and `moves`.
- [ ] `buffer` can be called with any size, and the memory may grow.
- [ ] The first line of the request (the setup) is read, also when it is empty.
- [ ] Moves are written exactly as the interpreter does, with ` #2` and `()` where needed.
- [ ] After the end of the game `choose` answers `?` with a reason, and `legal` answers with an empty text.
- [ ] `choose` keeps to 50 ms as well as to 10 seconds.
- [ ] The compiler finds the libraries and the bundled games by itself, takes the first game of the script, and stops with a clear message at a script it cannot handle.
- [ ] `tests/check_player.js` finds no difference for any bundled game you claim to support.
- [ ] The player beats random moves nearly always, and you have compared it with `players/general.wasm`.

### If you are an AI

Read `engine/tabula.py` completely before you write code; it is short, and it settles every question about the rules. Build and test
`compiler/example/` first, to see that your tools work. Do not guess the meaning of a form from its name, and do not special-case a game to make a test pass. Run
`tests/check_player.js` after every step, and report which games agree, which do not, and which you have not tried.
