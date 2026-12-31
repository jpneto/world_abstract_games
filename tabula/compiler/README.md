# tabulac: from a script to a player

`tabulac.c` is a C program that reads the script of a game (`.tbl`) and writes a computer player for it (`.wasm`), which the IDE opens
with **Open player…**. It is one file, and gcc or clang is enough to build it. It doesn't call other programs. (On Windows use MinGW or clang, not Visual C++;
training runs on one processor there, so give it more time.)

    cc -O2 -o tabulac tabulac.c
    ./tabulac my-game.tbl            trains for 10 minutes and writes my-game.wasm
    ./tabulac my-game.tbl -t 60      trains for 60 minutes; -t 0 is without training, which takes a second
    ./tabulac my-game.tbl -p 2       trains on 2 processors (otherwise on all of them, up to 16)
    ./tabulac my-game.tbl -g name    if the file has several games (otherwise the first one is taken, as in the IDE)
    ./tabulac my-game.tbl more.tbl   more.tbl has your own modules or games that my-game.tbl uses
    ./tabulac hex-11                 a game that comes with the IDE; ./tabulac -l lists them

The libraries and the games of the IDE are inside the program, so `(use connection)` and `(misere checkers)` work without further files.

## What the player is

It differs from the default player (`players/general.wasm`) in three ways.

- **It is faster.** The default player walks through the rules as a tree again and again, while here every rule that gives a value has
  become a WebAssembly function. It plays about 2.5 times as many random games in the same time. That number differs from game to game.
- **It is trained.** Before the player is written, the program plays the game against itself, and the player keeps what was learned.
  The player itself does not learn any more: it is as strong in its first game as in its thousandth.

- **It has a second kind of search.** The default player always plays many games from the position and counts who wins (Monte Carlo tree search).
  Here the training can choose alpha-beta instead: it looks at all lines of play one move deeper each time, leaves out those that cannot
  change the result, and judges the positions at the end by what was learned. This is good where a game turns on exact sequences, such
  as captures.

Compile again after every change of the script: the rules are in the file. The IDE compares the board and the legal moves of a player
with the script that is running, and complains if they differ.

## How it works

1. It collects the modules and games that the script uses, without comments.
2. It reads them with `players/src/general_script.h`, the same code that the default player uses: modules, macros and mutators
   are gone after this step, and what remains is one tree for `move` and one for `end`, with the definitions they call.
3. For every definition, and for every value inside an action, it writes a WebAssembly function (`value()` and `truth()` in
   `src/tabulac.c`). It knows some common patterns: tests of what a site holds, floods over neighbors, unions that grow in a loop,
   loops that carry a tuple, and functions that depend only on the board, which are looked up in a table.
4. It adds these functions and the script to a common part, `players/src/general.c` built beforehand with `-DCOMPILED`. This has the
   sets, the positions and the search. What an action does (`pick`, `put`, `either`, `repeat`), and `after`, still goes through the tree there.

When the player starts, it reads its script again to work out the board and the first position, and checks that it finds the same
trees as the compiler did.

## How it trains

`src/train.h` plays the game with the same C code that runs in the players (`players/src/general.c`). Nothing about any particular game
is written there. The training has four parts:

1. **Quick games** (28% of the time). Each pick is drawn by chance, with chances that change after every game: what the player did who
   came out better than expected becomes more likely. A pick is described by its place, its neighbors, the pick before it and the
   opponent's last move. From the same games it learns who is ahead in a position, from what each site and its neighbors hold.
2. **Better games** (5%), played with the default search. They show how much the learned value and the number of pieces mean when the players think.
3. **Games with some thought** (28%), in which alpha-beta looks at 300 positions for each move. What the search finds out teaches the learned value,
   and so does the result of the game. The value then sees at once what took a search before, and the next searches see further.
4. **A tournament** (the rest). What was learned can be used in several ways: in random games that follow it, as a first guess for new
   moves, instead of random games, in alpha-beta, and so on. Which way is best differs from game to game, so ten of them and the untrained
   player meet each other. After each of five rounds the strength of all is estimated from all games so far, and the weakest leave.

### Connections

If the script uses groups of connected sites (the library modules `connection`, `enclosure` and `territory`, or `flood` itself), what is learned
can also build on them. `players/src/general_groups.h` asks the script's own rules which sites touch, and works out three things:

* **Groups and sides.** Which stones form a group, how large it is, and which sides of the board it touches. A pick is then also described
  by the groups it joins or cuts, and a position by the groups that reach two sides or more, their number, and the sizes of the largest two.
* **Safe links.** Two stones with two free sites between them, both of which join them (a bridge in Hex), count as linked: if the opponent takes one
  of the sites, the other is still there. The same goes for a stone and a side.
* **Distance.** How many more stones a player needs to join one side to another, where safe links cost nothing, and which sites are on such a shortest way.

All this only describes the position. Whether a large group or a short distance is good or bad is learned from the games, as with everything else.
Distances are left out in scripts that don't use sides, and all of it in scripts without groups and on boards of more than 400 sites.

Groups take time to work out, and in some games they don't help. So two learners begin, one that sees connections and one that does not. They
play a match after a quarter of the quick games, and the better one goes on. The output says how that went.

Results of 40 games for each script against the players of the version without this, at 0.1 seconds a move and with the same training time for both (4 minutes; Hex 8):

| Clearly better | Better, or a little | About the same |
| --- | --- | --- |
| Onyx 40-0, Hex 38-2, Havannah 37-3, Lines of Action 32-8 | Ayu 28-12, Unlur 27-13, Catchup 25-15 | Go 9x9 20-20, Bluestone 19-21, Y 18-22 |

In Ayu, Unlur and Go the training chose to do without, so those three results only show how much two trainings differ. The board of Y in `games/` is small, and most openings
decide the game. The dedicated `players/dedicated/hex.wasm` is still much stronger in Hex: it won 39 of 40 games.

In long games such as chess only a few hundred games with some thought fit into 10 minutes, and that can make the value worse instead of better. So
alpha-beta also takes part with the value from the quick games, and once with nothing but the worth of the pieces, which
is worked out from the moves that each kind of piece has. If chance has a part in the moves of a game, alpha-beta stays out.

Some games never end if the moves are random. There the program reads the `end` rule as a matter of degree: how nearly equal are the
two sets, how far do these pieces still have to go, how many of the opponent's pieces are left? Whoever has come further is taken to be
ahead (`progress()`). In Halma this makes the difference between learning nothing and playing games that end.

How much the last two parts and alpha-beta bring, in 24 games for each script against the players of the version before (which had neither), at 0.1 seconds a move and
with the same training time for both (4 minutes; Breakthrough and Hex 8):

| Clearly better | Better, or a little | About the same |
| --- | --- | --- |
| Breakthrough 24-0, Amazons 24-0, Oware 23-1, Shogi 23-1, Chess 22-1, Reversi 18-6, Gomoku 17-7, Checkers 9-0 with 7 draws | Lines of Action 15-9, Yavalath 15-9, Halma 3-0 with 8 draws | Dvonn 13-11, Connect6 12-12, Hex 10-14, Tak 8-10 with 6 draws, Focus 2-3 with 19 draws |

(Matches of long games were stopped after 4 minutes, so Checkers and Halma have fewer than 24 games.) In Hex, Connect6 and Dvonn the tournament chose the search that plays many games,
in Tak and Focus the untrained player.

Only games for two players are trained. The output of the program says how the tournament went. The matches in it are few and fast, so
two runs can choose different ways; more time gives a better choice and a better player.

`build.sh` makes `tabulac.c` again from the sources; only this step needs clang and node.
`node tests/test_players.js 1 compiled` compiles every game of the IDE and compares the players with the interpreter.
