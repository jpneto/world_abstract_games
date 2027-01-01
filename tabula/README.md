# Tabula

A language for board games, two interpreters for it, and an editor that runs in the browser.
Open `tabula-ide.html` to use it. It is one file that needs no installation and no server.

| Folder | Contents |
| --- | --- |
| `games/` | one `.tbl` file per game, in folders that match the menu of the IDE |
| `examples/` | games made with mutators, and one game on five boards |
| `lib/` | the prelude, boards, rule modules and mutators, all written in Tabula |
| `engine/` | the two interpreters: `tabula.py` (the reference) and `tabula.js` (used by the IDE) |
| `players/` | the computer players: `general.wasm` for every game, `dedicated/` for those written for one game, `trained/` for those made by `tabulac`; their source in C, a program that plays matches between them (`match.js`), and one that examines games (`doctor.js`) |
| `compiler/` | `tabulac.c`: a C program that compiles a `.tbl` script to a computer player (`.wasm`) for the IDE, and trains it by playing the game against itself |
| `docs/players.md` | how a computer player (a `.wasm` file) and the IDE talk to each other; `engine/player.js` is the IDE's side of it |
| `docs/player-compilers.md` | for programmers and AIs: how to write a program like `tabulac`, with a small complete example in `compiler/example/` |
| `docs/ludii-guide/` | a user guide to Ludii, as a PDF and in LaTeX |
| `docs/user-guide/` | the user guide, in LaTeX and as a PDF; `build.sh` runs its examples and makes the PDF again |
| `ide/` | the source of the page, and `build.py`, which puts everything together |
| `docs/` | `reference.txt`, the text of the Reference in the IDE, and `proposal.md`, the design of the language |
| `tests/` | checks of both interpreters and all games |

## Add a game

1. Save it in a folder of `games/`, in a file named after the game: `(game nine-holes ...)` goes in `nine-holes.tbl`.
2. Put its title on the first line, as a comment: `; Nine Holes`.
3. Run `python3 ide/build.py`. The game is now in the menu of `tabula-ide.html`, and other scripts can use it by name.

A new folder inside `games/` becomes a new group in the menu. To give it a longer name or another place, edit `menu` in `ide/build.py`.

## Examine a game

The button **Examine** lets a computer player play a game against itself and measures how good the game is: balance, drama, interaction, sharpness and more.
`node players/doctor.js hex-11 breakthrough games=20` does the same for one or more games on the command line. The measures are in `engine/doctor.js`; a new one is one entry in the list `MEASURES`.

## Checks

- `python3 tests/test_games.py` takes about 10 seconds; with `full` it plays through larger counts, in about 3 minutes.
- `node tests/test.js` takes a few minutes. Its parts can run alone: `counts`, `agree` (both interpreters play the same games), `ui`, `doctor`, `rules`, `reference`, `speed`. `reference --write` refreshes the results shown in the Reference.
- `node tests/test_players.js` compares the computer players with the interpreter, in about 10 minutes; `node tests/test_players.js 1 compiled` does so for the players that `compiler/tabulac.c` makes.
- `node tests/check_player.js my-game.wasm my-game.tbl` checks any player against the rules of any script.

Python 3.8 or later and Node.js are enough; nothing else needs to be installed.
