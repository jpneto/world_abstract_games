# Computer players: the API

A computer player is one `.wasm` file. The IDE is the referee: it keeps the game, sends the player
everything it needs, checks the answer with the interpreter and plays the move. The player knows nothing
about the IDE, and the IDE knows nothing about how the player thinks. `engine/player.js` is the host's side of
this text; the IDE, the tests and the match runner all use it.

This is version 1.

## What a player exports

| Export | Must it? | What it does |
| --- | --- | --- |
| `memory` | yes | the player's memory; it may grow at any time, so take a fresh view after every call |
| `buffer(size) -> pointer` | yes | room for a text of `size` bytes, counting the 0 at its end. The next call may reuse it |
| `info() -> text` | yes | what this player is, see below |
| `choose(ms, seed) -> text` | yes | the move for the request in the buffer. `ms` is a 64-bit float, `seed` a 32-bit integer |
| `load() -> text` | no | reads the description of the game in the buffer; empty if the player can play it, or else the reason why not |
| `legal() -> text` | no | all legal moves for the request in the buffer, one per line, in any order; empty if the game is over |
| `trial(seed, most) -> text` | no | one whole game with random moves, see below; both are 32-bit integers |
| `estimate() -> text` | no | what the last `choose` found out, for programs, see below |
| `survey(ms, seed, least) -> text` | no | how good every legal move is, see below; `ms` as in `choose`, the others 32-bit integers |
| `_initialize()` | no | called once, before anything else |

Every text is UTF-8 and ends in a 0 byte. A text that the player returns stays valid until the next call.

## What a player may import

- `env.now() -> f64`: the time in milliseconds, from any starting point.
- `env.report(pointer, length)`: one line about the search so far, for people to read, such as
  `depth 9, +1.2, 4.1 M positions, (3 1) (3 2)`. Each line replaces the last one.

Both are optional, and nothing else is allowed. A file that asks for more is refused, so a player can
reach neither the network, nor the page, nor any file.

## A move

A move is the list of things picked, exactly as both interpreters print them, separated by one space:
`(5 5)` in Hex, `(3 1) (3 2)` in Breakthrough, `:pass`, `:swap (4 6)`, `(0 0) 1 (0 1)`.

- It is one item of `g.moves`. After `(again)` the same player is simply asked for another one.
- Sets are written in the canonical order of the interpreters: `{(0 0) (0 1)}`.
- A move that picks nothing is `()`.
- In a few games (Murus Gallicus) two moves with different results pick the same things. The first one in the
  order of the interpreter has the plain text, the next has ` #2` after it, then ` #3`. Moves with the same
  picks and the same result count as one.

## The request

`choose` and `legal` read this text from the buffer:

    line 1            the choices made by chance in (setup ...), written like a move; empty for a game without one
    line 2, 3 ...     the moves so far, one per line

The whole game is sent each time, because superko, repetition and castling depend on it. So a player needs no
memory of earlier calls, and one that was stopped can be started again. It may of course keep its search tree,
and use it if the new moves continue the old ones.

`choose` answers with one move. If it cannot, it answers `?` and a reason, such as `? the game is over`.

`ms` is the time for the whole call. The IDE stops a player that takes longer than `ms` plus 1 second, or plus
25% if that is more. A player may answer earlier, for example if only one move is possible.
With the same request and the same `seed`, a player may still answer differently, because the clock decides when it stops.

## info

Lines with a word and its value. Only `api` and `name` are required.

    api 1
    name Hex, Monte Carlo
    author ...
    about One sentence for people.
    game hex-11
    players Black White
    sites 121
    moves 121

`sites` is the size of the board and `moves` the number of legal first moves. The IDE compares `game`, `players`,
`sites` and `moves` with the running script, and warns if one differs. Leave out a line, or write `*`, if any value will do.
There is no hash of the script, because it would also complain about harmless edits.

If the player exports `legal`, the IDE can go further and compare its moves with those of the interpreter, at the start
or at every turn. That finds a changed rule at once.

## load

A player that exports `load` gets the game once, before the first request. For another script, or after a change, open the file again:

    line 1       the name of the game
    line 2       the players, in order of play, separated by spaces
    line 3       the number of sites
    line 4       the number of legal first moves
    line 5 ...   the source: the libraries, all games that come with the IDE, and the user's script last

The source is complete: a later `(module ...)` or `(game ...)` replaces an earlier one with the same name.
A player for one family of boards may read only the first lines (the Hex player finds the size of its board there).
A player for every game reads all of it, and writes `game *` in its `info`.

## Running one

The IDE runs each player in its own Web Worker and ends the worker to stop it. Two players of the same file
are two instances, which share nothing.

## trial

For counting, not for playing: how long is the game, how many moves are there to choose from, who wins? `trial` plays one game from the
start, with a new random setup if the game has one. In every position it lists all legal moves and takes one, each with the same chance.
It answers with one line, such as `61 5344 White`: the number of moves played, the legal moves of all positions together, and the result
as the interpreter writes it (`White`, `:draw`, `{Black White}`). The result is `-` if the game did not end within `most` moves, or if
nobody could move. Moves are counted as in `g.moves`, so two with the same picks and the same result count as two.
If something went wrong the answer is `?` and a reason, and the next call may still work. `load` comes first.

## estimate

For the game doctor (the button Examine), which has to know who is ahead. It is called right after `choose` and speaks about that search. The answer
has lines with a word and its values. It is empty if there was nothing to think about, for example because only one move was possible.

    chances 0.5312 0.4688       how likely each player is to win, in the order of `players`; together 1. A draw counts half for each
    sure White                  only if this player can force a win; the chances are then 0 and 1
    games 1450                  how many games, or positions, the search looked at
    choices 6.40                among how many moves it divided its attention: 1 / the sum of the squares of their shares
    settled 0.3100              the part of the search after which the final move stayed in front
    value 0.5520 610            for the player to move: the chance to win after the chosen move, and how many games say so
    early 0.4710 95 (3 1) (3 2)     the same for the move that was in front after a tenth of the search, and that move

Only `chances` is required. It should speak for both sides alike: the best move of a short search looks better than it is, so the general player takes the average
of all its games. A player for two that has no `estimate` can still be examined if its last `env.report` says `57% wins`, for the player to move.

## survey

`choose` soon leaves bad moves alone and learns little about them. `survey` reads the same request and looks at every legal move equally, with at least `least` games
for each, even if that takes longer than `ms`. It answers with one line for each move: the part of the games that the player to move won, the number of games, and the move, such as
`0.4375 16 (5 5)`. After an error the answer is `?` and a reason.

To write a program that makes players from scripts, see [`player-compilers.md`](player-compilers.md).
