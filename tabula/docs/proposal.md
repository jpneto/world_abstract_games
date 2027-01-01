# Tabula: a small declarative language for board games

Dec 25, 2026 · @João Pedro Neto

Tabula is a proposed Lisp-like language with 14 built-in forms: eight that compute values and six that build moves. Boards, connection, territory, captures and the swap rule are all library code written in the language. More than 120 complete games run on it today, including chess, shogi and Go.

This is Hex, complete with the swap rule:

```lisp
(game hex-11
  (board hex (rhombus 11))
  (use connection)
  (def (mirror s) (tuple (nth s 1) (nth s 0)))
  (use (swap mirror))
  (state (at (s sites)) empty)
  (def (goals p) (if (= p Black)
                     (set (side 0) (side 2))
                     (set (side 1) (side 3))))
  (move (with-swap (place me empties)))
  (end (when (connects? me (goals me)) me)))
```

Three ideas carry the design:

1. **A game is four declarations:** a board, some state, a `move` and an `end`. Turns alternate automatically, unless a rule says who plays next.
2. **A move is a description of all legal moves, not a procedure.** `(pick (s empties) ...)` means “for any empty site”. The engine reads the same text to list moves, to play one, or to test whether one exists.
3. **Positions are values.** A rule can ask what positions a move leads to (`after`) or look at an earlier one (`past`). Ko, stalemate and forced captures need no special support.

Existing systems show the gap. The [Regular Games paper](https://arxiv.org/html/2511.10593v1) says Ludii has grown to a few thousand keywords, GDL makes authors build everything from scratch, and RBG descriptions of complex games are long. [Zillions of Games](https://en.wikipedia.org/wiki/Zillions_of_Games) uses S-expressions but lacks arithmetic, functions and connection goals.

## Scope

Tabula is for games of two or more players who take turns and see everything. Two things are left out on purpose:

- **Chance during play:** there are no dice or shuffled cards, so Backgammon does not fit. A random starting position is a different matter: it is drawn before the first move and everyone sees it, so it is allowed.
- **Hidden information:** every rule sees the whole position, so Stratego does not fit. Simultaneous moves are left out for the same reason.

This keeps the central idea simple: a position has one list of legal moves, and each move leads to one known position.

## The kernel

A form is in the kernel only if the others cannot express it, or if a compiler must recognise it to be fast. Everything else is a macro or a definition.

### Declarations

| Form | Meaning |
| --- | --- |
| `(game name ...)` | A complete game |
| `(board tiling shape)` | Shorthand for using a tiling module and a shape module |
| `(state (name (x S)) init)` | A piece of changeable state: one value for every `x` in `S` |
| `(turn-state (name (x S)) init)` | The same, but it returns to `init` when the turn passes to another player |
| `(players Red Green Blue)` | Two or more players, in the order they play; optional, Black and White if left out |
| `(first White)` | Who moves first; optional, the first of the players if left out |
| `(setup action)` | Choices that chance makes once, before the first turn; optional |
| `(move action)` | All legal moves for `me`, the player to move |
| `(end value)` | Checked after each move: a winner, a set of players who share the win, `:draw`, or `none` to continue |
| `(def (name args) body)` | A named formula or action, with no recursion |
| `(macro (pattern) template)` | A new form |
| `(module (name params) ...)`, `(use ...)` | A reusable, parameterised set of definitions |
| `(change name body)` | Replace an earlier definition, which `old` still refers to |

The board contents are ordinary state, usually called `at`. Counters, pass flags and captured pieces are declared the same way.

### Forms that compute a value

| Form | Meaning |
| --- | --- |
| `(if c a b)` | Choice |
| `(let (x e) ... body)` | Local names |
| `(for (x S) ... e)` | The set of all `e`; a result of `none` is dropped, so this both maps and filters |
| `(fold (acc init) (x S) e)` | Accumulate over a set, in a fixed order |
| `(close (x seed) next)` | Start from `seed` and keep adding `next` of each member until nothing is new |
| `(as p e)` | Evaluate `e` as if `p` were to move |
| `(after action)` | The positions the action can lead to |
| `(under position e)` | Evaluate `e` in another position |

`close` does most of the work in board games. Groups, liberties, territory and sliding pieces are each one use of it.

### Forms that build a move

| Form | Meaning |
| --- | --- |
| `(put (at s) v)` | Change state; add `(x S)` to change many places at the same moment |
| `(do a b ...)` | One after another, each seeing the previous result; `(do)` does nothing |
| `(pick (x S) a)` | The player chooses `x` from `S` |
| `(either a b ...)` | The player may do any of these |
| `(repeat a)` | Zero or more times |
| `(turn-to p)` | Player `p` takes the next turn, whatever the usual order; the macro `(again)` is `(turn-to me)` |

The action `none` is impossible, so a branch that reaches it is not a legal move. That gives `require` for free, as a macro.

Three built-in names complete the kernel: `me`, the player making the move; `past`, the positions at the start of every turn so far; and `turn`, the player due to move in a position. In `end`, `turn` is whoever moves next. The usual functions on numbers, sets and tuples are also provided. Tuples of the same length compare in order, so a score with tie-breaks can be a tuple, such as points, then islands, then bridges.

`for` and `close` could be derived from `fold`. They stay because a compiler that sees them can use bitboards, flood fill or union-find.

## Macros and the prelude

Macros are pattern and template pairs, as in Scheme’s `syntax-rules`. Names introduced by a template cannot clash with the author’s names. Even `and` and `cond` are macros in the standard prelude:

```lisp
(macro (when c e) (if c e none))
(macro (and) true)
(macro (and a rest ...) (if a (and rest ...) false))
(macro (only (x S) c) (for (x S) (when c x)))              ; filter a set
(macro (some (x S) c) (not (null? (for (x S) (when c true)))))
(macro (joined (x S) e) (fold (acc (set)) (x S) (union acc e)))
```

The useful ones for games are short because positions are values:

```lisp
(macro (require c) (if c (do) none))
(macro (orelse a b) (either a (do (require (null? (after a))) b)))  ; b only if a is impossible
(macro (exhaust a) (do (repeat a) (require (null? (after a)))))     ; repeat until it can't go on
(def (stuck? p) (as p (null? (after move))))
```

`orelse` covers mandatory captures and passing only when blocked. `exhaust` covers jump chains that must be finished.

The prelude counts turns in two ways, both from 0. `turn-number` goes up only when play passes to another player, so `(= turn-number 1)` is always the second player’s first turn. `ply` also counts each step taken after `(again)`.

Use `def` for anything with values as arguments. Use `macro` when the argument is an action or a condition.

## Boards

A board is a tiling combined with a shape. Both are plain modules, so the kernel knows nothing about hexagons or squares.

| Board | Declaration |
| --- | --- |
| Square | `(board square (rect 8 8))` |
| Square with its corners cut off, as in Focus | `(board square (cut-rect 8 8 2))` |
| Alquerque: diagonals at every second point, as in Fanorona | `(board alquerque (rect 9 5))` |
| Hex, as in the game Hex | `(board hex (rhombus 11))` |
| Hexhex: a hexagon of hexagons | `(board hex (hexagon 5))` |
| Hexhex stretched sideways, as in Dvonn | `(board hex (wide-hexagon 9 3))` |
| Hex-square: hexagons in a square outline | `(board hex (brick 9 9))` |
| Triangle of hexagons, as in Y | `(board hex (triangle 9))` |
| Triangular cells | `(board tri (rhombus 4))` |
| Octagons and squares | `(board octagon-square (rect 5 5))` |
| Cairo tiling: pentagons in pairs, as in Cairo Corridor | `(board cairo (rect 6 6))` |
| Pentagon of points around a centre, as in Odd-Y and Bluestone | `(board pentagonal (pentagon 7))` |
| Torus | `(board (torus 9 9) (rect 9 9))` |

Games played on intersections, such as Go, use the same square tiling, because only the neighbour relation matters.

A tiling must define `sites`, `(side i)`, `(step d s)` and two sets of directions, `orth` and `diag`. A shape must define `shape`, `edge-count` and `(edge i)`. Here is the whole hex tiling:

```lisp
(module hex                              ; axial coordinates
  (def sites shape)
  (def (side i) (edge i))
  (def orth (set (tuple 1 0) (tuple 0 1) (tuple -1 1)
                 (tuple -1 0) (tuple 0 -1) (tuple 1 -1)))
  (def diag (set))
  (def (step d s) (let (t (+ s d)) (when (in? t sites) t))))
```

`step` returns `none` off the board, and `none` disappears from sets, so rules never need edge checks. To wrap the board into a torus, a user changes only `step`:

```lisp
(def (step d s) (let (t (+ s d)) (tuple (mod (nth t 0) w) (mod (nth t 1) h))))
```

Any finite graph works, including irregular ones, by listing `sites` and writing `step` by cases. Board definitions never depend on the position, so they can be computed once and stored as tables.

## Modules

A module can take parameters, including the neighbour function it should use. `(use connection)` means ordinary adjacency, and `(use (connection knight-near) :as knight)` gives a second copy whose names start with `knight/`. A module may also add its own state and macros.

The core of the connection module, with the simplest form of regions (the library uses a faster equivalent):

```lisp
(module (connection (near adj))
  (def (flood s A) (close (x (set s)) (meet (near x) A)))
  (def (regions A) (for (s A) (flood s A)))
  (def (groups p) (regions (stones p)))
  (def (touches? A B) (not (null? (meet A B))))
  (def (connects? p goals) (some (g (groups p)) (every (t goals) (touches? g t))))
  ...)
```

The territory module builds on it:

```lisp
(module (territory (near adj))
  (use (connection near))
  (def (borders r) (for (s r) (y (near s)) (owner (at y))))
  (def (territory p) (joined (r (regions empties)) (when (= (borders r) (set p)) r)))
  (def (area p) (+ (size (stones p)) (size (territory p)))))
```

| Module | Gives you | Used by |
| --- | --- | --- |
| `connection` | `group`, `groups`, `groups-of`, `connects?`, `together?`, `ring?`, `corners` | Hex, Y, Havannah, Blooms, Cubeo, Ayu |
| `enclosure` | `liberties`, `dead` | Go |
| `territory` | `territory`, `area` | Go |
| `lines` | `line?`, `row`, `axes` | Tic-tac-toe, Gomoku, Irensei |
| `repetition` | `repeated?`, `earlier-times` | Go, Emergo, Fanorona |
| `swap` | `with-swap` | Hex |
| `crossing` | `crosses?` | Twixt, Ponte del Diavolo |

`(groups-of (piece me :red))` gives the groups of one kind of piece, where `groups` goes by owner. `(together? A)` tests whether a set of sites is connected, so a rule can ask whether a formation holds without one of its pieces.

Many territory games compare the largest group, then the next largest, and so on. The prelude macro `leaders` does this for any number of players, and returns the set of players who are level at the top:

```lisp
(end (when (null? empties)
       (leaders (player players) (group (groups player)) (size group))))
```

Without the part in the middle, `(leaders (player players) (score player))` compares one score for each player. Several calls give tie-breaks: Carnac first finds who has the most dolmens, and then compares sizes among those players only.

The library contains these seven, and elimination for games with more than two players. Good next ones are chess-style movement, custodial capture, stacking, and patterns.

None of the later games needed a new built-in form, but some rules were awkward to write. The first two need only library code; the rest would need small changes to the language or its functions:

- **Capture the most:** Emergo writes this rule by hand, and a macro could provide it.
- **Stacks:** Emergo and Bashni each track the height and top of every stack themselves, which a stacking module would hide.
- **Private names:** every name in a module is visible to the game, so a helper such as `rim` can clash with one of the game’s own.
- **Boards that are not tilings:** these need their own `step`, and games without a board need a large fixed one.

## Mutators

A mutator is a module that turns one game into another. It uses `change` to replace a definition, and `old` stands for the previous version:

```lisp
(module misere
  (change end
    (let (winner old)
      (cond ((in? winner (set me (set me))) opp)       ; a set of one player also names the winner
            ((in? winner (set opp (set opp))) me)
            (true winner)))))
```

The game comes last, after any other arguments. Mutators can be nested, and the innermost one applies first.

| Mutator | Effect |
| --- | --- |
| `misere` | Whoever would win loses |
| `(with name value)` | Replaces a named constant or a starting value |
| `(on-board tiling shape)` | Moves the game to another board |
| `(also-wins goal)` | Adds another way to win |
| `must-capture` | Allows only captures when one is available |
| `no-repeats` | Forbids recreating an earlier position |
| `two-moves` | Gives two moves per turn, but one on the first turn |
| `pie` | Lets the second player change sides after the first move |
| `go-captures` | Adds the captures of Go |
| `pair-captures` | Adds the captures of Pente |
| `(first-to-capture n)` | Adds a win by taking `n` stones |
| `restrict-placement` | Keeps stones placed in the same turn in different groups |
| `keep-away` | Forbids placing next to the enemy's last stones |
| `(progressive n)` | Gives one move, then two and so on, up to `n` per turn |
| `(random-holes n)` | Starts with `n` blocked points, drawn at random |
| `(quiet-limit n)` | Makes `n` moves in a row without a capture a draw |
| `group-tiebreak` | Gives a draw to the player with the largest group |
| `can-pass` | Allows a pass at any time |
| `(save-turns n)` | Gives a double move for `n` saved turns |
| `exhaustion` | Makes a piece wait until the others have moved |
| `(no-captures-before n)` | Forbids captures in the first `n` turns |
| `atomic` | Makes a capture remove all pieces around it |
| `nuclear` | The same, but the capturing piece stays |
| `(handicap sites)` | Removes the pieces on these sites at the start |
| `(late-pie n)` | Offers a change of sides after `n` turns |
| `stalemate-loses` | Makes a player without a legal move lose |
| `take-all` | Adds a win by taking all enemy pieces |
| `(domination sites n)` | Adds a win by `n` points for holding key sites |
| `whim` | Lets a player reverse the goal, once in the game |

The last twelve come from the list of mutators at https://jpneto.github.io/chess_variants/mutators.htm.

A game can also use a mutator on itself, as in `(use (progressive 2))`. Pente, Connect6, Bluestone, Nex and twelve other games are written this way.

`change` also works on `move`, on the starting value of a `state` and on the `board`. A definition with arguments is changed with `(change (name args) body)`, where `(old args)` calls the previous version.

For a variant of a single game, `(use breakthrough)` followed by `change` clauses is enough. The board and all changes are applied after everything else has loaded, so the order of clauses does not matter.

A mutated game can run correctly and still not be a sensible game. Misère chess, for example, still forbids moving into check, so it is not the usual Losing Chess.

## More than two players

A game names its players in the order they play. This is Yavalath for three, where three in a row puts a player out:

```lisp
(players White Black Red)
(use elimination)
(move
  (pick (cell cells-allowed)
    (let (length (longest cell me))
      (do (put (at cell) me)
          (if (= length 3) (eliminate me) (do))
          pass-on))))
(end (cond ((line? me 4) me)
           ((= (size in-play) 1) in-play)
           ((null? empties) :draw)))
```

The number of built-in forms is still 14, because `turn-to` took the place of `again`. The rest is library code:

- **Order of play:** `(next-player p)` is the player after `p`, and `opps` is the set of all opponents. In Triad the move itself decides who plays next, with `(turn-to p)`.
- **Dropping out:** the `elimination` module gives `eliminate`, `in-play`, `next-in` and `pass-on`, which skips players who are out.
- **Scores:** `(leaders (p players) score)` gives everyone with the highest score, so players can share a win.

`opp` and `other` name the only opponent, so using them with three players is an error, not a guess. The mutators `misere`, `must-capture`, `pie`, `go-captures`, `first-to-capture`, `keep-away`, `no-captures-before`, `atomic`, `nuclear`, `late-pie`, `stalemate-loses`, `take-all` and `whim` rely on them and therefore work only with two players.

## Random starting positions

`(setup action)` is written like `move`, but chance makes the choices instead of a player, once, before the first turn. This is the setup of Chess960:

```lisp
(def (free taken) (minus (range 8) taken))
(def (both file kind)                    ; the same piece for White and Black
  (do (put (at (tuple file 0)) (piece White kind))
      (put (at (tuple file 7)) (piece Black kind))))
(setup
  (pick (b1 (set 0 2 4 6)) (b2 (set 1 3 5 7))       ; bishops on both colours
        (q (free (set b1 b2)))
        (n1 (free (set b1 b2 q))) (n2 (free (set b1 b2 q n1)))
        (r1 (free (set b1 b2 q n1 n2))) (r2 (free (set b1 b2 q n1 n2 r1)))
        (k (free (set b1 b2 q n1 n2 r1 r2)))
    (do (require (and (< n1 n2) (< r1 k) (< k r2))) ; the king between the rooks
        (both b1 :bishop) (both b2 :bishop) (both q :queen) (both n1 :knight)
        (both n2 :knight) (both r1 :rook) (both k :king) (both r2 :rook))))
```

- **Constraints** use `require`, as in a move.
- **Symmetry** comes from placing both sides with one choice.
- **Replay** needs only the choices made, saved as the first entry of the game record, like a move.
- **Fairness:** each choice is even among its options, and if a `require` fails, the whole setup is drawn again. All positions are then equally likely, as long as earlier choices do not change how many options come later. So a condition belongs in `require`, not in the set to pick from.
- **Large setups** use `repeat`, which chance continues until nothing more is possible. Strands fills its board this way, drawing one number for each cell.

This setup gives exactly the 960 known positions. In 9,600 draws every one of them appeared, about as evenly as chance allows. The full game is ordinary chess plus this setup and its own castling rule.

## Example games

These four stress different parts of the language. All 134 games are in the `games` folder, one file per game.

### Go, with positional superko and area scoring

```lisp
(game go-9
  (board square (rect 9 9))
  (use enclosure)
  (use territory)
  (use repetition)
  (state (at (s sites)) empty)
  (state (passes) 0)
  (move (either
          (do (place me empties)
              (clear (dead opp))
              (require (null? (dead me)))      ; no suicide
              (require (not repeated?))        ; positional superko
              (put (passes) 0))
          (named :pass (put (passes) (+ (passes) 1)))))
  (end (when (= (passes) 2)
         (higher (area Black) (+ (area White) 7.5)))))
```

The rules read in the order a player would state them. The superko test is one line of library code: `(some (s past) (= at (under s at)))`.

### Amazons, a move and a shot in one turn

```lisp
(move (pick (a (stones me)) (b (reach a))
        (do (shift a b)
            (place :arrow (reach b)))))
(end (when (stuck? opp) me))
```

The second `reach` sees the board after the queen has moved. `reach` is `(joined (d dirs) (slide s d))`.

### Checkers, with forced captures and multi-jumps

```lisp
(turn-state (here) none)                 ; the piece that is moving
(def jump
  (pick (d (only (d (ways (here)))
             (and (theirs? (step d (here))) (empty? (walk (here) d 2)))))
    (let (a (here)) (b (walk a d 2))
      (do (shift a b) (put (at (step d a)) empty) (put (here) b)))))
(def capture
  (pick (a (stones me)) (do (put (here) a) jump (exhaust jump))))
(move (do (orelse capture quiet) crown))
```

`(here)` remembers the moving piece and is cleared when the turn passes. Checkers is less declarative than the others here, because a jump chain is a sequence.

### Dots and Boxes, with extra turns

```lisp
(move
  (pick (line free-lines)
    (do (put (at line) me)
        (let (completed (completed-by line))
          (if (null? completed)
              (do)
              (do (put (at box) me (box completed)) (again)))))))
```

Completing a box gives another turn. The game’s `end` is checked after every turn, including between two turns by the same player.

## What was tested

All 134 games run in two interpreters, one in Python and one in JavaScript. The two agree on 7,544 positions from 316 scripted games, and every check below passed. The expected counts are the commonly published figures, quoted from memory.

| Game | Check | Result |
| --- | --- | --- |
| Tic-tac-toe | Complete games; distinct positions | 255,168; 5,478 |
| Reversi | Move sequences to depth 5 | 4, 12, 56, 244, 1,396 |
| Checkers | Move sequences to depth 5 | 7, 49, 302, 1,469, 7,361 |
| Amazons | First moves | 2,176 |
| Go | Legal positions on 2×2, 2×3, 3×3 | 57; 489; 12,675 |
| Hex, Y | Random full boards with exactly one winner | 60 of 60 each |
| Hex on octagon-square and hex-square boards | Same check | 60 of 60 each |
| Chess | Move sequences to depth 3 | 20, 400, 8,902 |
| Shogi | Move sequences to depth 3 | 30, 900, 25,470 |
| Lines of Action | First moves | 36 |

Havannah was checked on hand-made rings, bridges and forks. Breakthrough was checked on its first two moves and by random play. Pente, Epaminondas and Emergo were checked on hand-made positions for their special captures and endings. Four more well-known chess positions, covering castling, en passant and promotion, also gave the published counts. Misère was checked on three games, and the other mutators with one or two checks each. The eleven games that use mutators on themselves gave the same moves and results as their earlier scripts in random games.

Twenty games were also compared with separate rules code in João’s play pages: Rampart, Catchup, Veletas, Urbino, Ponte del Diavolo, Cannon, Nonaga, Twixt, Abalone, Focus, Irensei, Gomoku-Ninuki, Oware, Dvonn, Gipf, Yinsh, Zertz, Blokus Duo, Strands and Yavalath for three. In over 58,000 positions from random games, the possible turns were the same. Twixt was compared on a 12 by 12 board, and its swap was tested separately. Eleven later games, from Posit to Palanquée, also matched their pages. Shogi matched the python-shogi package in 6,191 positions, and Chess960 matched python-chess in 44,578. Triad matched a separate program written for the test. Triskelion did too, before its rule for a chain that serves several players was corrected.

Testing changed one part of the design. Shapes first supplied the board sides directly, which broke on the octagon-square tiling, so each tiling now translates them.

## Limits

- **Speed:** the interpreter is only for testing the design. A real engine should compile games, for example to bitboards. `after` inside a rule is the costliest feature.
- **Endless loops:** the ban on recursion removes most of them, but `close` over ever-growing numbers can still run forever. A compiler should require it to stay within a finite set.
- **Mistakes caught early:** recursion, name clashes and mixing up actions with values are rejected before play. There is no full type checker yet.
- **Chess:** the fifty-move rule is written but untested, and draws by insufficient material are left out.
- **Mutators:** `two-moves` checks for a win only at the end of the turn. `must-capture` does not work with stacks. `on-board` suits only games that do not hard-code coordinates. `quiet-limit`, `first-to-capture`, `atomic`, `nuclear`, `pie` and `late-pie` do not work with stacks, and `restrict-placement` has to come inside of the mutator that gives more placements.
- **Games without a board:** Cubeo runs on a 15 by 15 torus, large enough that its twelve dice cannot meet around the edge. It also needs its own repetition rule, because only the shape of the formation counts.
- **Display:** nothing describes how a board or piece looks. That should live in a separate file.

## Open decisions

| Decision | Current choice | Alternative |
| --- | --- | --- |
| Meaning of hex-square | Hexagons in a square outline | A mixed tiling, such as octagons and squares; this also works |
| Player with no legal move | The game must say what happens | Losing by default |
| Swap rule | The stone changes colour and is mirrored | The players exchange colours, which needs kernel support |
| Direction names | Vectors, such as `(tuple 1 0)` | Names, such as `:north-east`, for every tiling |
