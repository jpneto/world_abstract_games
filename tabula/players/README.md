# Computer players

Each `.wasm` file is one player. `general.wasm` plays every game, `dedicated/` holds the players written for a single game, and `trained/` those that `tabulac` made and trained. In the IDE, choose **Open player…** and pick one. How players and the IDE talk is in `docs/players.md`.

| Player | Plays | How |
| --- | --- | --- |
| `dedicated/hex.wasm` | Hex on boards from 3x3 to 16x16, best on 11x11, with the swap rule or without | Monte Carlo tree search |
| `general.wasm` | every game, also your own: it reads the script | Monte Carlo tree search |
| `dedicated/breakthrough.wasm` | Breakthrough on 8x8 | alpha-beta search |
| `dedicated/spora.wasm` | Spora on square boards up to 25x25, best on 9x9 and 13x13 | Monte Carlo tree search |
| `dedicated/bluestone.wasm` | Bluestone with side lengths from 2 to 9, best with 5 | Monte Carlo tree search |
| `dedicated/sentinel.wasm` | Sentinel on 9x9 | alpha-beta search with a small neural network |

**Hex** shares statistics between moves (RAVE), leaves out cells that cannot matter any more, answers intrusions into bridges in its
random games, looks for connections that cannot be stopped, and starts each position from a learned guess of the good moves.

**Breakthrough** deepens its search until the time is over, remembers positions, recognises a piece that cannot be caught, and values
a position by the patterns in its blocks of 4x2 squares, with a table learned from its own games.

**Spora** takes a turn apart: where to drop, how many pieces, which stack to sow, and each step of its path. Patterns of the stones around a
point tell the search which of these to try first, and patterns of the whole board, with the safety of every group, tell it who is ahead.
There are no random games. It learned all of this on 9x9 with 48 pieces each, from its own games, and learned who is ahead a second time on 13x13 with
99 pieces each, which it uses on boards from 11x11 on. At 0.2 seconds a move it won 40-0 on 9x9 against the general player and 39-1 against a player that
`tabulac` made in 10 minutes; on 13x13 20-0 and 28-0. What it learned on 13x13 helps little: against the same player with only the knowledge from 9x9 it won 188 of
317 games at 0.015 seconds a move, but 62 of 117 at 0.12 seconds, and the finished file 20 of 40 against the version before at 0.2 seconds.

**Bluestone** plays quick random games from each position, about 250,000 a second in C. They answer cuts into bridges and prefer points that look good
from the six points around. The search shares statistics between moves (RAVE), and patterns, with the blue stones that the groups next to a point touch, tell it
what to try first. It learned these from its own games with side length 5. A learned value of whole positions, as in Spora, made it no stronger.
It passes only if it can place nothing, or if a second pass wins. At 0.2 seconds a move it won 40-0 against the general player and 39-1 against a player that `tabulac` made in 10 minutes.

**Sentinel** looks many moves ahead, less deeply at moves that look poor, and further where a player must act at once. A small neural network judges
the positions at the end, from the pieces on their squares and the lines from the centre. It learned from its own games in 9 minutes.
At 0.2 seconds a move it won 40-0 against the general player and 40-0 against a player that `tabulac` made in 10 minutes, and 12-0 against that one at 1 second.

**The general player** contains its own interpreter for Tabula (`src/general.c`), written for speed: a set of sites is a set of bits,
and what depends only on the board is worked out once. It plays random games from each position, shares statistics between moves, and
prefers picks that went well before. If random games would take very long, as in chess, it stops them early and compares the pieces.
What a piece is worth it finds out by itself, by counting the moves that it offers. It is a first opponent for any game; a player
made for one game is far stronger (Hex and Breakthrough: 24-0 each, 0.3 seconds a move). It is weak in games that random play hardly ever
finishes, such as Halma, Towers and TwixT, since it sees no progress there. It uses at most 300 MB of memory.

A script can also be **compiled** to a player of its own, which is about 2.5 times as fast as the general player and is trained by playing the game against itself:
see `compiler/README.md`.

## Build and compare

- `sh build.sh` compiles everything in `src/`. It needs clang and wasm-ld (LLVM 16 or later).
- `node match.js breakthrough dedicated/breakthrough.wasm older.wasm games=200 ms=50` plays a match, with the interpreter as the referee. Its first lines list the options.
- `node doctor.js hex-11 breakthrough games=20 ms=100` measures how good games are, as Examine does in the IDE. Its first lines list the options.
- `node src/hex_train.js` and `node src/breakthrough_train.js` learn the tables again; then build, and compare with the old player.
- `src/spora_train.c`, `src/bluestone_train.c` and `src/sentinel_train.c` do the same for Spora, Bluestone and Sentinel. They are C programs for Linux; their first lines say how to use them.
- `node ../tests/test_players.js` checks every player against the interpreter.

## Write another one

Copy `src/breakthrough.c`, or start from `src/player.h`, which has the parts every player needs: memory, text, random numbers and the
clock. Any language that compiles to WebAssembly will do, if the file imports nothing but the two functions of the API.
