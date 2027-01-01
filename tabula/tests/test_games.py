import os, random, sys, time, itertools
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'engine'))
from tabula import *
OTHER = {'Black': Kw('White'), 'White': Kw('Black')}
M, G = load()
def make(name, *extra): return Game(G[name], M)
def variant(name, old, new):          # same game text, different board
    src = text_of(next(iter(glob.glob(f'{ROOT}/games/*/{name}.tbl'))))
    ms, gs = dict(M), {}
    for f in read(src.replace(old, new)): add(f, ms, gs)
    return Game(gs[name], ms)
B, W = Kw('Black'), Kw('White')
def perft(g, S, me, d):
    if d == 0: return 1
    n = 0
    for _, s in g.moves(S, me):
        if d == 1 : n += 1; continue
        if g.result(s, me) is None: n += perft(g, g.commit(s), OTHER[me], d-1)
    return n
def check(label, got, want):
    print(f'{"ok  " if got == want else "FAIL"} {label}: {got}' + ('' if got == want else f' (expected {want})'), flush=True)
    if got != want: check.bad += 1
check.bad = 0
def playout(g, rnd, cap=400):
    S, me = g.start(), g.starts
    for i in range(cap):
        ms = g.moves(S, me)
        assert ms, 'player stuck but game not over'
        _, s = rnd.choice(ms); r = g.result(s, me)
        if r is not None: return r, s, i+1
        S = g.commit(s); me = S.turn
    return None, S, cap
def board(g, rows, legend):           # rows listed from the top (highest y) down
    S = g.start(); at = dict(S.f['at']); h = len(rows)
    for y, row in enumerate(rows):
        for x, c in enumerate(row.split()): at[((x, h-1-y),)] = legend[c]
    S = State({**S.f, 'at': at}); S.hist = (S,); return S
L = {'.': Kw('empty'), 'b': B, 'w': W}

# --- published counts
g = make('tic-tac-toe')
def games(S, me):
    n = 0
    for _, s in g.moves(S, me): n += 1 if g.result(s, me) is not None else games(g.commit(s), OTHER[me])
    return n
if 'full' in sys.argv: check('tic-tac-toe complete games', games(g.start(), B), 255168)
seen = set(); todo = [(g.start(), B)]; seen.add(todo[0][0])
while todo:
    S, me = todo.pop()
    for _, s in g.moves(S, me):
        if s not in seen:
            seen.add(s)
            if g.result(s, me) is None: todo.append((g.commit(s), OTHER[me]))
check('tic-tac-toe positions', len(seen), 5478)
D = 5 if 'full' in sys.argv else 4
g = make('reversi');  check('reversi perft', [perft(g, g.start(), B, d) for d in range(1, D+1)], [4, 12, 56, 244, 1396][:D])
g = make('checkers'); check('checkers perft', [perft(g, g.start(), B, d) for d in range(1, D+1)], [7, 49, 302, 1469, 7361][:D])
g = make('amazons');  check('amazons first moves', len(g.moves(g.start(), B)), 2176)
g = make('breakthrough'); check('breakthrough perft', [perft(g, g.start(), B, d) for d in (1, 2)], [22, 484])

# --- checkers: a chain of jumps must be finished, and crowning happens at the end
g = make('checkers'); S = g.start(); at = {k: Kw('empty') for k in S.f['at']}
bm, wm = Piece((B, Kw(':man'))), Piece((W, Kw(':man')))
at[((0, 2),)] = bm; at[((1, 3),)] = wm; at[((3, 5),)] = wm; at[((6, 2),)] = bm
S = State({**S.f, 'at': at}); S.hist = (S,)
ms = g.moves(S, B); check('checkers forced double jump', (len(ms), sum(v == wm for v in ms[0][1].f['at'].values()), ms[0][1].f['at'][((4, 6),)]), (1, 0, bm))

# --- go: every legal position is reachable, none that is illegal is
for w, h in [(1, 2), (2, 2), (2, 3)] + ([(3, 3)] if 'full' in sys.argv else []):
    g = variant('go-9', '(rect 9 9)', f'(rect {w} {h})')
    seen, todo = {g.start().image('at')}, [(g.start(), p) for p in (B, W)]; done = set()
    while todo:                       # forget history, so superko does not prune
        S, me = todo.pop()
        for _, s in g.moves(S, me):
            f = {**s.f, 'passes': {(): 0}}; T = State(f); T.hist = (T,)
            if T.image('at') not in seen:
                seen.add(T.image('at')); todo += [(T, B), (T, W)]
    check(f'go {w}x{h} legal positions', len(seen), {(1, 2): 5, (2, 2): 57, (2, 3): 489, (3, 3): 12675}[w, h])
g = variant('go-9', '(rect 9 9)', '(rect 5 4)')
S = board(g, ['. b w . .', 'b . b w .', '. b w . .', '. . . . .'], L)
S1 = [s for t, s in g.moves(S, W) if t == ((1, 2),)]
check('go ko capture allowed', len(S1), 1)
T = g.commit(S1[0]); check('go ko recapture forbidden', any(t == ((2, 2),) for t, _ in g.moves(T, B)), False)
g = variant('go-9', '(rect 9 9)', '(rect 3 3)')
S = board(g, ['. b .', '. b .', '. b .'], L); check('go area score', g.result(State({**S.f, 'passes': {(): 2}}, S.hist), B), B)

# --- hex and y: a full board has exactly one winner
rnd = random.Random(1)
def full(g, wins, n):
    c = []
    for _ in range(n):
        S = g.start(); S = State({**S.f, 'at': {k: rnd.choice([B, W]) for k in S.f['at']}}, S.hist)
        c.append(sum(g.result(S, p) == p for p in (B, W)))
    return set(c)
check('hex exactly one winner on 60 random full boards', full(make('hex-11'), None, 60), {1})
check('y exactly one winner on 60 random full boards', full(make('y'), None, 60), {1})
g = make('hex-11'); S = g.commit(g.moves(g.start(), B)[1][1]); sw = [(t, s) for t, s in g.moves(S, W) if t[0] == ':swap']
check('hex swap', (len(g.moves(S, W)), len(sw), sum(v == W for v in sw[0][1].f['at'].values()), sum(v == B for v in sw[0][1].f['at'].values())), (121, 1, 1, 0))
check('hex swap only on ply 1', any(t[0] == ':swap' for t, _ in g.moves(g.commit(g.moves(S, W)[0][1]), B)), False)

# --- havannah
g = make('havannah')
def hav(cells): S = g.start(); return g.result(State({**S.f, 'at': {**S.f['at'], **{(c,): B for c in cells}}}, S.hist), B)
ring = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]
check('havannah ring, broken ring, solid ring', (hav(ring), hav(ring[:-1]), hav(ring + [(0, 0)])), (B, None, B))
check('havannah bridge', (hav([(4, -i) for i in range(5)]), hav([(4, -i) for i in range(4)])), (B, None))
check('havannah fork', (hav([(x, 0) for x in range(-3, 4)]), hav([(i, 0) for i in range(-4, 4)] )), (None, None))
fork = [(4,-1)]+[(3,-1),(2,-1),(1,-1),(0,-1),(0,0),(0,1),(0,2),(-1,3),(-1,4)]+[(-1,-1),(-2,-1),(-3,-1)]
check('havannah fork with three sides', hav(fork), B)

# --- boards
def degrees(tiling, shape):
    g = variant('tic-tac-toe', 'square (rect 3 3)', f'{tiling} {shape}'); S = g.start()
    f = g.expr(read('(adj q)')[0], frozenset({'q'})); st = g.expr(read('sites')[0], frozenset())(S, B, {})
    nb = {s: f(S, B, {'q': s}) for s in st}
    assert all(s in nb[t] for s in st for t in nb[s]), 'adjacency is not symmetric'
    c = {}
    for s in st: c[len(nb[s])] = c.get(len(nb[s]), 0) + 1
    return len(st), dict(sorted(c.items()))
check('hexagon of hexes, side 5', degrees('hex', '(hexagon 5)'), (61, {3: 6, 4: 18, 6: 37}))
check('triangle of hexes, side 9', degrees('hex', '(triangle 9)'), (45, {2: 3, 4: 21, 6: 21}))
check('hex-square 5x5', degrees('hex', '(brick 5 5)')[0], 25)
check('triangular cells 4x4', degrees('tri', '(rhombus 4)'), (32, {1: 2, 2: 12, 3: 18}))
check('torus 5x5', degrees('(torus 5 5)', '(rect 5 5)'), (25, {4: 25}))
check('octagon-square 4x4', degrees('octagon-square', '(rect 4 4)')[0], 25)
check('cairo 6x6', degrees('cairo', '(rect 6 6)'), (72, {2: 4, 3: 8, 4: 20, 5: 40}))
check('pentagon, side 7', degrees('pentagonal', '(pentagon 7)'), (106, {3: 5, 4: 25, 5: 1, 6: 75}))
for n in (2, 4, 7): check(f'odd-y side {n}: one winner on 60 full boards', full(variant('odd-y', 'side-length 7', f'side-length {n}'), None, 60), {1})
for t, s in [('octagon-square', '(rect 5 5)'), ('hex', '(brick 6 6)')]:
    g = variant('hex-11', '(board hex (rhombus 11))', f'(board {t} {s})')
    check(f'hex on {t} {s}: one winner on 60 full boards', full(g, None, 60), {1})

# --- things that must be rejected
def rejected(src):
    ms, gs = dict(M), {}
    try:
        for f in read(src): add(f, ms, gs)
        g = Game(next(iter(gs.values())), ms); g.moves(g.start(), B); return False
    except GameError as e: return str(e)
base = '(game t (board square (rect 3 3)) (state (at (s sites)) empty) %s (end none))'
check('recursion rejected', 'recursive' in rejected(base % '(def (f x) (f x)) (move (place me (f empties)))'), True)
check('value used as action rejected', 'not an action' in rejected(base % '(move (+ 1 2))'), True)
check('action used as value rejected', 'is an action' in rejected(base % '(move (place me (put (at 1) 2)))'), True)
check('module clash rejected', ':as' in rejected(base % '(def (kn s) (set)) (use connection) (use (connection kn)) (move (place me empties))'), True)
check(':as accepted', rejected(base % '(def (kn s) (set)) (use connection) (use (connection kn) :as k) (move (place me (union empties (joined (g (k/groups me)) g))))'), False)

check('state arity rejected', 'takes 1' in rejected(base % '(move (place me (set (at))))'), True)
g = make('tic-tac-toe'); neg = lambda t: g.expr(read(t)[0], frozenset())(g.start(), B, {})
check('unary minus', (neg('(- 3)'), neg('(- (tuple 1 -2))'), neg('(- 5 3)'), neg('(- none)')), (-3, (-1, 2), 2, None))

check('Black starts by default', make('tic-tac-toe').starts, B)
g = Game(read(base % '(first White) (move (place me empties))')[0][2:], M)
check('first White', (g.starts, [v for v in playout(g, random.Random(1), 1)[1].f['at'].values() if v != 'empty'] == [W]), (W, True))
check('bad first rejected', [bool(rejected(base % (c + ' (move (place me empties))'))) for c in ('(first Red)', '(first)', '(first White) (first Black)')], [True] * 3)

# --- change and mutators
def game(src, name=None):
    ms, gs = dict(M), {}
    for f in read(src): add(f, ms, gs)
    return Game(gs[name or next(iter(gs))], ms)
def line_of_play(g, seed, cap=60):    # a random game as (state, result) pairs
    S, me, out, rnd = g.start(), Kw(g.starts), [], random.Random(seed)
    for _ in range(cap):
        ms = g.moves(S, me)
        if not ms: break
        _, s = rnd.choice(ms); out.append((s.id(), g.result(s, me)))
        if out[-1][1] is not None: break
        S, me = g.commit(s), OTHER[me]
    return out
flip = {B: W, W: B}
for n in ('tic-tac-toe', 'breakthrough', 'checkers'):
    a, b, c = make(n), game(f'(game t (misere {n}))'), game(f'(game t (misere (misere {n})))'); ok = []
    for seed in range(4):
        x, y, z = (line_of_play(g, seed) for g in (a, b, c))
        ok.append([(s, flip.get(r, r)) for s, r in x] == y and x == z)
    check(f'misere {n} flips the winner, twice restores it', ok, [True] * 4)
g = game('(game t (with board-size 6 breakthrough))'); check('with: breakthrough on 6x6', (len(g.start().f['at']), perft(g, g.start(), B, 1)), (36, 16))
g = game('(game t (use breakthrough) (change board-size 6) (change (rows-of-pieces) 1))'); check('a variant is use plus change', sorted(map(str, g.start().f['at'].values())).count('Black'), 6)
g = game('(game t (on-board hex (hexagon 4) tic-tac-toe))'); check('on-board: another tiling', len(g.start().f['at']), 37)
g = game('(game t (also-wins (mine? (tuple 1 1)) tic-tac-toe))'); check('also-wins: the centre', [t[0] for t, s in g.moves(g.start(), B) if g.result(s, B) == B], [(1, 1)])
g = game('(game t (two-moves tic-tac-toe))'); S = g.start(); m1 = g.moves(S, B); S = g.commit(m1[0][1]); m2 = g.moves(S, W); check('two-moves: one move, then two', (len(m1), len(m2), {len(t) for t, _ in m2}), (9, 56, {2}))
S = g.start(); full9 = {k: (B if i % 2 else W) for i, k in enumerate(S.f['at'])}; full9[((0, 0),)] = Kw('empty'); S = State({**S.f, 'at': full9}); S.hist = (S, S)
check('two-moves: a turn may end early', [t for t, _ in g.moves(S, B)], [((0, 0),)])
g = game('(game t (pie tic-tac-toe))'); S = g.commit(g.moves(g.start(), B)[0][1]); check('pie: the stone changes hands where it is', [(t, s.f['at'][((0, 0),)]) for t, s in g.moves(S, W) if t[0] == ':swap'], [((':swap',), W)])
g, h = make('breakthrough'), game('(game t (must-capture breakthrough))'); S, me, ok, forced = g.start(), B, True, 0; rnd = random.Random(5)
for _ in range(60):
    allm, some = g.moves(S, me), h.moves(S, me); foe = lambda T: sum(v == OTHER[me] for v in T.f['at'].values()); caps = [t for t, s in allm if foe(s) < foe(S)]
    ok &= [t for t, _ in some] == (caps or [t for t, _ in allm]); forced += bool(caps); _, s = rnd.choice(some)
    if g.result(s, me): break
    S, me = g.commit(s), OTHER[me]
check('must-capture: legal moves match a direct count, some of them forced', (ok, forced > 0), (True, True))
g = game('(game t (no-repeats lines-of-action))'); S, me = g.start(), B; seen_ok = True
for i in range(25):
    past = {T.image('at') for T in S.hist}; ms = g.moves(S, me); seen_ok &= not any(s.image('at') in past for _, s in ms); S, me = g.commit(ms[i % len(ms)][1]), OTHER[me]
check('no-repeats: no earlier position', seen_ok, True)
g = game('(game t (misere (no-repeats go-9)))'); check('a mutator may use a module that the game uses too', len(g.moves(g.start(), B)), 82)
check('mutators keep (first White)', game('(game t (misere pente))').starts, W)
# the mutators that add rules, against direct counts
def walk_through(g, seed, cap, look):  # a random game; look(S, me, moves) at every position
    S, rnd = g.start(), random.Random(seed); me = S.turn
    for _ in range(cap):
        ms = g.moves(S, me); look(S, me, ms)
        if not ms: break
        _, s = rnd.choice(ms); r = g.result(s, me)
        if r is not None: return r, s
        S = g.commit(s); me = S.turn
    return None, S
cells = lambda S, v: {k[0] for k, w in S.f['at'].items() if w == v}
beside = lambda c: {(c[0]+1, c[1]), (c[0]-1, c[1]), (c[0], c[1]+1), (c[0], c[1]-1)}
def group_at(c, own):
    seen, todo = {c}, [c]
    while todo:
        for n in beside(todo.pop()) & own - seen: seen.add(n); todo.append(n)
    return seen
B5 = '(game b5 (board square (rect 5 5)) (state (at (s sites)) empty) (move (place me empties)) (end (when (null? empties) :draw)))'
free = {(x, y) for x in range(5) for y in range(5)}; ok = []
def go_moves(S, me, ms):               # captures and suicide, worked out here
    mine, theirs = cells(S, me), cells(S, OTHER[me]); want = {}
    for c in free - mine - theirs:
        own, foe = mine | {c}, set(theirs)
        for n in beside(c) & theirs:
            if n in foe and all((beside(q) & free) <= own | theirs for q in group_at(n, theirs)): foe -= group_at(n, theirs)
        if any((beside(q) & free) - own - foe for q in group_at(c, own)): want[c] = (own, foe)
    ok.append({t[0]: (cells(s, me), cells(s, OTHER[me])) for t, s in ms} == want)
g = game(f'{B5} (game t (go-captures b5))', 't'); ends = [walk_through(g, i, 90, go_moves)[0] for i in range(4)]
check('go-captures: captures and suicide as in Go', (all(ok), len(ok) > 60), (True, True))
g = game('(game b (board square (rect 2 1)) (state (at (s sites)) empty) (move (place me empties)) (end none)) (game t (go-captures b))', 't')
S = g.commit(g.moves(g.start(), B)[0][1]); s = g.moves(S, W)[0][1]; check('go-captures: capture on a tiny board', sorted(map(str, s.f['at'].values())), ['White', 'empty'])
g = game('(game b (board square (rect 1 1)) (state (at (s sites)) empty) (state (n) 0) (move (either (place me empties) (do (require (= (n) 0)) (put (n) 1)))) (end none)) (game t (go-captures b))', 't')
s = g.moves(g.start(), B)[0][1]; check('go-captures: without a legal move you lose', (len(g.moves(g.start(), B)), g.result(s, B)), (1, B))
taken = {B: 0, W: 0}; ok = []
def pair_moves(S, me, ms):
    mine, theirs = cells(S, me), cells(S, OTHER[me])
    for t, s in ms:
        c = t[0]; gone = set()
        for dx, dy in itertools.product((-1, 0, 1), repeat=2):
            a, b, d = [(c[0]+i*dx, c[1]+i*dy) for i in (1, 2, 3)]
            if (dx or dy) and a in theirs and b in theirs and d in mine: gone |= {a, b}
        ok.append(cells(s, OTHER[me]) == theirs - gone and s.f['first-to-capture/captured'][(me,)] == S.f['first-to-capture/captured'][(me,)] + len(gone) and (g.result(s, me) == me) == (s.f['first-to-capture/captured'][(me,)] >= 6))
g = game(f'{B5} (game t (first-to-capture 6 (pair-captures b5)))', 't'); ends = [walk_through(g, i, 60, pair_moves)[0] for i in range(12)]
check('pair-captures and first-to-capture', (all(ok), B in ends or W in ends), (True, True))
def turns(g, seed, cap):               # who moves, one letter per move, and the stones of each turn
    who, S, rnd = '', g.start(), random.Random(seed); me = S.turn; stones = [set()]
    for _ in range(cap):
        t, s = rnd.choice(g.moves(S, me)); who += me[0]; stones[-1] |= {t[0]} if t[0] != ':pass' else set()
        if g.result(s, me) is not None: break
        S = g.commit(s); 
        if S.turn != me: stones.append(set())
        me = S.turn
    return who, stones
check('progressive: 1, 2, 3, 3, 3', turns(game(f'{B5} (game t (progressive 3 b5))', 't'), 1, 12)[0], 'BWWBBBWWWBBB')
g = game('(game t (progressive 3 go-9))'); S = g.commit(g.moves(g.start(), B)[0][1]); T = g.commit(next(s for t, s in g.moves(S, W) if t[0] == ':pass')); check('progressive: a pass ends the turn', (S.turn, T.turn), (W, B))
g = game('(game t (progressive 2 (restrict-placement b))) (game b (board square (rect 2 2)) (state (at (s sites)) (if (= s (tuple 1 1)) White empty)) (move (place me empties)) (end none))', 't')
S = g.commit(g.moves(g.start(), B)[0][1]); T = g.commit(g.moves(S, W)[0][1]); check('progressive: the turn passes when nothing else fits', (S.turn, len(g.moves(S, W)), T.turn), (W, 2, B))
def apart(g, seed):
    who, S, rnd = [], g.start(), random.Random(seed); me = S.turn; new = set(); good = True
    for _ in range(24):
        ms = g.moves(S, me); mine = cells(S, me); want = {c for c in cells(S, 'empty') if all(q not in group_at(c, mine | {c}) for q in new)}
        good &= {t[0] for t, _ in ms} == want
        t, s = rnd.choice(ms); new.add(t[0])
        if g.result(s, me) is not None: break
        S = g.commit(s); new = new if S.turn == me else set(); me = S.turn
    return good
check('restrict-placement: only where the new stones stay apart', [apart(game(f'{B5} (game t (progressive 3 (restrict-placement b5)))', 't'), i) for i in range(6)], [True] * 6)
g = game(f'{B5} (game t (two-moves (restrict-placement b5)))', 't'); S = g.commit(g.moves(g.start(), B)[0][1])
check('restrict-placement: two stones in one move', all(b not in beside(a) for (a, b), _ in g.moves(S, W)) and len(g.moves(S, W)), 24 * 23 - 2 * (40 - 2))
def distant(rule):
    def look(S, me, ms):
        now = cells(S, 'empty'); last = look.last - now if look.last else set(); near = {n for c in last for n in beside(c)}
        ok.append({t[0] for t, _ in ms} == ((now - near) or now)); look.last = now
    look.last = None; return look
ok = []; [walk_through(game(f'{B5} (game t (keep-away b5))', 't'), i, 30, distant(None)) for i in range(5)]; check('keep-away: not beside the last stone, unless nothing else is left', (all(ok), len(ok)), (True, 125))
g = game(f'{B5} (game t (random-holes 6 b5))', 't'); starts = [g.draw(random.Random(i))[1] for i in range(30)]
check('random-holes', ({len(cells(S, ':hole')) for S in starts}, len({frozenset(cells(S, ':hole')) for S in starts}) > 20, len(g.moves(starts[0], B))), ({6}, True, 19))
def calm(seed, most=7):                # moves in a row without a capture, counted here
    h, S, rnd, quiet = game(f'(game t (quiet-limit {most} breakthrough))'), None, random.Random(seed), 0; S = h.start(); me = S.turn
    while True:
        _, s = rnd.choice(h.moves(S, me)); quiet = quiet + 1 if len(cells(s, OTHER[me])) == len(cells(S, OTHER[me])) else 0; r = h.result(s, me)
        if quiet >= most or r is not None: return r == ':draw' and quiet == most or r == me
        S = h.commit(s); me = S.turn
check('quiet-limit', [calm(i) for i in range(12)], [True] * 12)
g = game(f'{B5} (game t (group-tiebreak b5))', 't'); rnd = random.Random(3); ok = []
for i in range(60):
    S = g.start(); S = State({**S.f, 'at': {k: rnd.choice([B, W]) for k in S.f['at']}}, S.hist)
    size = {p: sorted((len(q) for q in {frozenset(group_at(c, cells(S, p))) for c in cells(S, p)}), reverse=True) for p in (B, W)}
    ok.append(g.result(S, B) == (B if size[B] > size[W] else W if size[W] > size[B] else ':draw'))
check('group-tiebreak on 60 full boards', all(ok), True)
around = lambda c: {(c[0]+dx, c[1]+dy) for dx, dy in itertools.product((-1, 0, 1), repeat=2) if dx or dy}
def pair(plain, mutated, seed, cap, look):   # a random game of the mutated one; look sees the moves of both from the same position
    S, rnd = mutated.start(), random.Random(seed); me = S.turn
    for i in range(cap):
        ms = mutated.moves(S, me); look(i, S, me, plain.moves(S, me), ms)
        if not ms: return None
        _, s = rnd.choice(ms); r = mutated.result(s, me)
        if r is not None: return r
        S = mutated.commit(s); me = S.turn
army = lambda S, p: {k[0] for k, w in S.f['at'].items() if w != 'empty' and (w == p or isinstance(w, tuple) and p in w or getattr(w, 'owner', None) == p or str(w).startswith(p))}
six = '(with board-size 6 breakthrough)'; plain = game(f'(game t {six})')
for name in ('atomic', 'nuclear'):
    ok = []; hits = [0]
    def blown(i, S, me, before, after):  # a capture by replacement on `to` clears its 8 neighbours, and with atomic to as well
        want = {}
        for t, s in before:
            to = t[1]; gone = (around(to) | ({to} if name == 'atomic' else set())) if to in army(S, OTHER[me]) else set(); hits[0] += bool(gone)
            want[t] = (army(s, me) - gone, army(s, OTHER[me]) - gone)
        ok.append({t: (army(s, me), army(s, OTHER[me])) for t, s in after} == want)
    for i in range(8): pair(plain, game(f'(game t ({name} {six}))'), i, 80, blown)
    check(f'{name}: a capture clears its neighbours', (all(ok), hits[0] > 100), (True, True))
check('atomic and nuclear on jumps', [sorted((army(s, B), army(s, W))[k] for k in (0, 1)) for m in ('atomic', 'nuclear') for g in [game(f'(game t ({m} j)) (game j (use checkers) (change (at s) (cond ((= s (tuple 0 0)) (piece Black :man)) ((in? s (set (tuple 1 1) (tuple 1 2) (tuple 3 1))) (piece White :man)) (true empty))))', 't')] for _, s in g.moves(g.start(), B)], [[set(), {(3, 1)}], [{(2, 2)}, {(3, 1)}]])
ok = []; early = [0]
def calm_start(i, S, me, before, after):
    quiet = {t for t, s in before if len(army(s, OTHER[me])) == len(army(S, OTHER[me]))}; early[0] += i < 25 and len(quiet) < len(before)
    ok.append({t for t, _ in after} == (quiet if i < 25 and quiet else {t for t, _ in before}))
for i in range(8): pair(plain, game(f'(game t (no-captures-before 25 {six}))'), i, 60, calm_start)
check('no-captures-before', (all(ok), early[0] > 5), (True, True))
ok = []; tired = {}
def rested(i, S, me, before, after):    # who has moved in this round, worked out here from the squares
    if i == 0: tired.update({B: set(), W: set(), 'last': None})
    if tired['last']:
        who, old, ms = tired['last']; now = army(S, who); a, b = next(iter(old - now)), next(iter(now - old)); tired[who] = (tired[who] | {b}) - {a} if a not in tired[who] else {b}
    mine = army(S, me); tired[me] &= mine; free_ = {t for t, _ in before if t[0] not in tired[me]}
    ok.append({t for t, _ in after} == (free_ or {t for t, _ in before})); tired['last'] = (me, mine, after)
for i in range(8): pair(plain, game(f'(game t (exhaustion {six}))'), i, 80, rested)
check('exhaustion: tired pieces wait for the others', (all(ok), len(ok) > 150), (True, True))
g = game(f'(game t (handicap (set (tuple 0 0) (tuple 3 5)) {six}))'); check('handicap', (len(army(g.start(), B)), len(army(g.start(), W)), (0, 0) in army(g.start(), B) | army(g.start(), W)), (11, 11, False))
ok = []; pair(game('(game t (with board-size 7 gomoku))'), game('(game t (can-pass (with board-size 7 gomoku)))'), 1, 30, lambda i, S, me, a, b: ok.append({t for t, _ in b} == {t for t, _ in a} | {(':pass',)})); check('can-pass', (all(ok), len(ok)), (True, 30))
def play_tags(g, *want):               # plays the first move with each tag (or any stone), and tells who was to move
    S, who = g.start(), ''; me = S.turn
    for w in want:
        s = next(s for t, s in g.moves(S, me) if (t[0] == w if w else not isinstance(t[0], str))); who += me[0]; r = g.result(s, me)
        if r is not None: return who, r, s
        S = g.commit(s); me = S.turn
    return who + '>' + me[0], None, S
g = game(f'{B5} (game t (save-turns 2 b5))', 't'); tags = lambda S, me: {t[0] for t, _ in g.moves(S, me) if isinstance(t[0], str)}
a, b = play_tags(g, ':save', None, ':save', None), play_tags(g, ':save', None, ':save', None, ':double', None)
check('save-turns: two passes earn a double move', (tags(g.start(), B), a[0], tags(a[2], B), b[0], len(army(b[2], B)), tags(b[2], W)), ({':save'}, 'BWBW>B', {':double'}, 'BWBWBB>W', 2, {':save'}))
g = game(f'{B5} (game t (late-pie 3 b5))', 't'); offers = [tags(play_tags(g, *[None] * n)[2], (B, W)[n % 2]) for n in range(5)]; a, b = play_tags(g, None, None, None), play_tags(g, None, None, None, ':swap')
check('late-pie: offered after three turns only, and all stones change owner', (offers, b[0], army(b[2], B) == army(a[2], W), army(b[2], W) == army(a[2], B)), ([set(), set(), set(), {':swap'}, set()], 'BWBW>B', True, True))
g = game('(game t (board square (rect 3 3)) (state (at (s sites)) empty) (def (flip s) (tuple (nth s 1) (nth s 0))) (move (do (place me empties) (place :stone empties))) (use (pie flip)) (end none))')
S = g.commit(next(s for t, s in g.moves(g.start(), B) if t == ((0, 2), (2, 0)))); s = [s for t, s in g.moves(S, W) if t[0] == ':swap']; check('pie mirrors neutral stones, too', [{k[0]: str(v) for k, v in x.f['at'].items() if v != 'empty'} for x in s], [{(2, 0): 'White', (0, 2): ':stone'}])
g = game('(game t (late-pie 4 turned breakthrough) (def (turned s) (tuple (- 7 (nth s 0)) (- 7 (nth s 1)))))'); S = play_tags(g, None, None, None, None)[2]; s = next(s for t, s in g.moves(S, B) if t[0] == ':swap')
check('late-pie with a mirror site', army(s, B) == {(7 - x, 7 - y) for x, y in army(S, W)}, True)
g = game('(game b (board square (rect 3 1)) (state (at (s sites)) (if (= s (tuple 0 0)) White empty)) (move (pick (f (stones me)) (t (adj f)) (do (require (empty? t)) (shift f t)))) (end (when (stuck? opp) :draw))) (game t (stalemate-loses c)) (game c (use b) (change (at s) (cond ((= s (tuple 0 0)) White) ((= s (tuple 2 0)) Black) (true empty))))', 't')
s = g.moves(g.start(), B)[0][1]; check('stalemate-loses, also where it was a draw', g.result(s, B), B)
ok = []; r = [pair(plain, game(f'(game t (take-all {six}))'), i, 90, lambda *a: ok.append(1)) for i in range(4)]; g = game('(game t (take-all j)) (game j (use checkers) (change end none) (change (at s) (cond ((= s (tuple 0 0)) (piece Black :man)) ((= s (tuple 1 1)) (piece White :man)) (true empty))))', 't')
check('take-all, and not before the enemy has pieces', (g.result(g.moves(g.start(), B)[0][1], B), play_tags(game(f'{B5} (game t (take-all b5))', 't'), None)[1]), (B, None))
g = game('(game t (take-all (atomic j))) (game j (use checkers) (change end none) (change (at s) (cond ((= s (tuple 0 0)) (piece Black :man)) ((in? s (set (tuple 1 1) (tuple 5 5))) (piece White :man)) (true empty))))', 't')
check('take-all: you can also lose your own last piece', g.result(g.moves(g.start(), B)[0][1], B), W)
key = {(2, 2), (1, 2), (3, 2)}; ok = []
def hold(seed):
    h, S, rnd, pts = game(f'{B5} (game t (domination (set (tuple 2 2) (tuple 1 2) (tuple 3 2)) 9 b5))', 't'), None, random.Random(seed), {B: 0, W: 0}; S = h.start(); me = S.turn
    while True:
        _, s = rnd.choice(h.moves(S, me)); pts[me] += len(key & cells(s, me)); r = h.result(s, me)
        if r is not None or pts[me] >= 9: return r == (me if pts[me] >= 9 else ':draw')
        S = h.commit(s); me = S.turn
check('domination', [hold(i) for i in range(10)], [True] * 10)
def turned_once(seed):                 # whim may be used once, and then the winner of the plain game loses
    h, rnd, used = game(f'(game t (whim {six}))'), random.Random(seed), False; S = h.start(); me = S.turn
    while True:
        ms = h.moves(S, me); plays = len(plain.moves(S, me))
        if len(ms) != plays * (1 if used else 2): return False
        t, s = rnd.choice([m for m in ms if m[0][0] == ':whim'] if not used and rnd.random() < .05 else [m for m in ms if m[0][0] != ':whim']); used |= t[0] == ':whim'; p, r = plain.result(s, me), h.result(s, me)
        if p is not None or r is not None: return (r == (OTHER[p] if used else p)) and (1 + used)
        S = h.commit(s); me = S.turn
r = [turned_once(i) for i in range(16)]; check('whim', (all(r), set(r)), (True, {1, 2}))
g = game(f'{B5} (game t (no-repeats (can-pass b5)))', 't'); check('no-repeats still allows a pass', play_tags(g, None, ':pass', ':pass', ':pass')[0], 'BWBW>B')
g = game('(game t (board square (rect 5 5)) (use restrict-placement) (use (progressive 2)) (state (at (s sites)) empty) (move (either (place me empties) (named (if (null? (placed)) :pass :done)))) (end none))')
S = g.commit(g.moves(g.start(), B)[0][1]); T = g.commit(g.moves(S, W)[0][1]); check('a game can use mutators on itself', [[str(t[0]) for t, _ in g.moves(X, W) if isinstance(t[0], str)] for X in (S, T)], [[':pass'], [':done']])
g = game('(game t (use tic-tac-toe) (change (at site) (if (= site (tuple 1 1)) :hole (old site))))'); check('change a starting value', (len(g.moves(g.start(), B)), g.start().f['at'][((1, 1),)]), (8, ':hole'))
g = game('(game t (board square (rect 3 3)) (state (at (s sites)) empty) (def (near s) (for (d diag) (step d s))) (use (enclosure near) :as slant) (move (place me empties)) (end (when (null? (slant/liberties (set (tuple 0 0)))) me)))')
S = g.start(); check('a prefix also covers modules used inside', g.moves(S, B)[0][0] and g.expr(read('(slant/liberties (set (tuple 0 0)))')[0], frozenset())(S, B, {}), frozenset({(1, 1)}))
check('bad changes rejected', [w in str(rejected('(game t %s)' % c)) for w, c in [('no such', '(use tic-tac-toe) (change nothing 1)'), ('has 1 parameters', '(use breakthrough) (change targets (set))'), ('built from itself', '(misere t)'), ('no game', '(misere nothing)'), ('unknown clause', '(nonsense tic-tac-toe)'), ('given twice', '(use tic-tac-toe) (use breakthrough)'), ('recursive', '(use breakthrough) (change move (do old (require (not (stuck? opp)))))')]], [True] * 7)

# --- again: the same player moves next
g = game('(game t (board square (rect 2 2)) (state (at (s sites)) empty) (move (pick (s empties) (do (put (at s) me) (if (= (nth s 0) 0) (again) (do))))) (end (when (null? empties) turn)))')
S = g.start(); who = {}
for t, s in g.moves(S, B): who[t[0]] = g.commit(s).turn
check('again: who moves next', who, {(0, 0): B, (0, 1): B, (1, 0): W, (1, 1): W})
check('again lasts one turn', {g.commit(s).turn for t, s in g.moves(g.commit(g.moves(S, B)[0][1]), B) if t[0][0] == 1}, {W})
def last(cells):
    S, me = g.start(), B
    for c in cells: s = next(s for t, s in g.moves(S, me) if t[0] == c); r = g.result(s, me); S = g.commit(s); me = S.turn
    return r
check('turn in end is the next player', (last([(1, 0), (1, 1), (0, 0), (0, 1)]), last([(0, 0), (0, 1), (1, 0), (1, 1)])), (B, B))
check('again used as a value rejected', bool(rejected(base % '(move (place me (again)))')), True)
check('again tells positions apart', game('(game t (board square (rect 1 1)) (state (at (s sites)) empty) (move (place me empties)) (def n (size (after (either (do) (again))))) (end n))').result(g.start(), B), 2)
g = game('(game t (board square (rect 2 1)) (use repetition) (state (at (s sites)) empty) (state (n) 0) (move (do (put (n) (+ (n) 1)) (if (= (n) 1) (again) (do)))) (end earlier-times))')
S, me, seen_n = g.start(), B, []
for i in range(5): s = g.moves(S, me)[0][1]; seen_n.append(g.result(s, me)); S = g.commit(s); me = S.turn
check('earlier-times counts by player to move', seen_n, [1, 0, 2, 1, 3])
g = Game(G['dots-and-boxes'], M); t0 = time.time()
def dots(rnd):                       # an independent scorer for the same game
    S, me, lines, score, n = g.start(), B, set(), {B: 0, W: 0}, 0
    while True:
        ms = g.moves(S, me); assert len(ms) == 60 - n; t, s = rnd.choice(ms); r = g.result(s, me); x, y = t[0]; lines.add((x, y)); n += 1
        near = [(x-1, y), (x+1, y)] if x % 2 == 0 else [(x, y-1), (x, y+1)]
        won = sum(0 < a < 10 and 0 < b < 10 and all(e in lines for e in ((a-1, b), (a+1, b), (a, b-1), (a, b+1))) for a, b in near)
        score[me] += won; S = g.commit(s); assert S.turn == (me if won else OTHER[me]); me = S.turn
        if n == 60: return r == max(score, key=score.get)
        assert r is None
check('dots and boxes 5x5 matches an independent scorer', all(dots(random.Random(i)) for i in range(8)), True)
print(f'     8 whole 5x5 games in {time.time()-t0:.1f}s')
g = Game(G['seega'], M); S = g.start(); me = g.starts
for i in range(12): ms = g.moves(S, me); last_mover = me; S = g.commit(ms[0][1]); me = S.turn
check('seega: whoever places last moves first', (sum(S.f['in-hand'].values()), me == last_mover), (0, True))

def rejected_game(mod, src):
    ms, gs = dict(M), {}
    for f in read(mod + src): add(f, ms, gs)
    return Game(next(iter(gs.values())), ms)
# --- turn-state: starts afresh when the turn passes, not before
g = game('(game t (board square (rect 3 3)) (state (at (s sites)) empty) (turn-state (count (p players)) 5) (turn-state (note) none) (move (do (place me empties) (put (count me) (+ (count me) 1)) (put (note) 1) (if (< (count me) 7) (again) (do)))) (end (when (= (note) none) opp)))')
S = g.start(); s1 = g.moves(S, B)[0][1]; T = g.commit(s1); s2 = g.moves(T, B)[0][1]; U = g.commit(s2)
look = lambda s: (s.f['count'][(B,)], s.f['count'][(W,)], s.f['note'][()])
check('turn-state lasts through again', (look(s1), T.turn, g.result(s1, B)), ((6, 5, 1), B, None))
check('turn-state starts afresh when the turn passes', (look(s2), look(U), U.turn, g.result(s2, B)), ((5, 5, None), (5, 5, None), W, W))
g = game('(game t (board square (rect 1 1)) (state (at (s sites)) empty) (turn-state (n) 1) (change n 4) (move (pick (k (set (n))) (put (n) 9))) (end none))')
t, s = g.moves(g.start(), B)[0]; check('change works on turn-state', (t, s.f['n'][()]), ((4,), 4))
check('turn-state in a prefixed module', (lambda: (lambda g: g.moves(g.start(), B)[0][1].f['k/n'][()])(rejected_game('(module notes (turn-state (n) 0) (def bump (put (n) (+ (n) 1))))', base % '(use notes :as k) (move (do k/bump (place me empties)))')))(), 0)

# --- groups of one colour, and sets that hang together
g = game('(game t (board square (rect 4 1)) (use connection) (state (at (s sites)) (cond ((= (nth s 0) 2) (piece Black :blue)) ((= (nth s 0) 3) empty) (true (piece Black :red)))) (def (at-x x) (tuple x 0)) (move (do)) (end none))')
val = lambda t: g.expr(read(t)[0], frozenset())(g.start(), B, {})
check('groups-of: one colour of a player', (val('(groups Black)') == val('(set (set (at-x 0) (at-x 1) (at-x 2)))'), val('(groups-of (piece Black :red))') == val('(set (set (at-x 0) (at-x 1)))'), val('(groups-of (piece White :red))')), (True, True, frozenset()))
check('together?', [val(f'(together? {a})') for a in ('(set)', '(set (at-x 0))', '(stones Black)', '(set (at-x 0) (at-x 2))', '(minus (stones Black) (set (at-x 1)))')], [True, True, True, False, False])

# --- comparing in order, and stopping early
check('tuples compare in order', [val(f'({o} (tuple 2 1 0) (tuple {b}))') for o, b in (('>', '1 9 9'), ('>', '2 0 5'), ('<', '2 1 1'), ('>', '2 1 0'), ('>=', '2 1 0'))], [True, True, True, False, True])
check('higher with a tie-break', [val('(higher (tuple 3 1) (tuple 3 2))'), val('(higher (tuple 3 2) (tuple 3 2))')], [W, ':draw'])
t0 = time.time(); val('(null? (for (a (range 3000)) (b (range 3000)) true))'); check('null? of for stops at the first member', time.time() - t0 < 1, True)

# --- ply counts steps, turn-number counts turns
g = game('(game t (board square (rect 3 3)) (state (at (s sites)) empty) (state (log) none) (turn-state (n) 0) (move (do (place me empties) (put (n) (+ (n) 1)) (put (log) (tuple ply turn-number)) (if (< (n) (if (= me Black) 2 3)) (again) (do)))) (end none))')
S, me, log = g.start(), B, []
for i in range(7): s = g.moves(S, me)[0][1]; log.append(s.f['log'][()]); S = g.commit(s); me = S.turn
check('ply and turn-number', log, [(0, 0), (1, 0), (2, 1), (3, 1), (4, 1), (5, 2), (6, 2)])

# --- three players
def three(rest, clauses='(players Red Green Blue)', move='(place me empties)', end='none'):
    return game(f'(game t3 {clauses} (board square (rect 3 3)) (state (at (s sites)) empty) {rest} (move {move}) (end {end}))')
def play(g, *wanted):                 # plays these moves; gives who moved, and the last result
    S = g.start(); me, who, r = S.turn, [], None
    for w in wanted:
        s = next(s for t, s in g.moves(S, me) if t == w); who.append(me[0]); r = g.result(s, me); S = g.commit(s); me = S.turn
    return ''.join(who) + me[0], r, S
def fails(f):
    try: f(); return ''
    except GameError as e: return str(e)
cells = [((x, y),) for x in range(3) for y in range(3)]
check('order of play', (play(three(''), *cells[:4])[0], play(three('', '(players Red Green Blue) (first Blue)'), *cells[:4])[0]), ('RGBRG', 'BRGBR'))
g3 = three(''); look = lambda t, S=None, me='Red': g3.expr(read(t)[0], frozenset())(S or g3.start(), Kw(me), {})
check('next-player', [look(f'(next-player {p})') for p in ('Red', 'Green', 'Blue')], ['Green', 'Blue', 'Red'])
S3 = play(g3, *cells[:4])[2]
check('opps, theirs?, leaders', (look('opps'), look('(size (only (s sites) (theirs? s)))', S3), look('(leaders (p players) (size (stones p)))', S3), look('(leaders (p opps) (size (stones p)))', S3)), ({'Green', 'Blue'}, 2, {'Red'}, {'Green', 'Blue'}))
check('opp is refused', 'opp and other do not name one player' in fails(lambda: look('opp')), True)
check('turn-to', play(three('', move='(pick (s empties) (do (put (at s) me) (turn-to (next-player (next-player me)))))'), *cells[:4])[0], 'RBGRB')
check('again with three', play(three('(turn-state (n) 0)', move='(pick (s empties) (do (put (at s) me) (put (n) (+ (n) 1)) (if (< (n) 2) (again) (do))))'), *cells[:5])[0], 'RRGGBB')
out3 = three('(use elimination)', move='(pick (s empties) (do (put (at s) me) (if (= s (tuple 0 1)) (eliminate me) (do)) pass-on))', end='(if (= (size in-play) 1) in-play none)')
check('elimination', play(out3, *cells[:6])[:2], ('RGBRBRB', None))
check('shared win, all, one, nobody', [play(three('', end=e), cells[0])[1] for e in ('opps', 'players', '(set me)', '(set)', '(only (p players) true)')], [{'Green', 'Blue'}, ':draw', 'Red', ':draw', ':draw'])
check('last one in play wins', play(three('(use elimination)', move='(pick (s empties) (do (put (at s) me) (eliminate me) pass-on))', end='(if (= (size in-play) 1) in-play none)'), *cells[:2])[1], 'Blue')
check('wrong players', [bool(fails(lambda c=c: three('', c))) for c in ('(players Red)', '(players Red Red)', '(players Red Blue) (players Red Blue)', '(players Red Blue) (first Black)', '(players Red at)')], [True] * 5)
check('two players by other names', play(three('', '(players Red Blue)', end='(if (= ply 1) opp none)'), *cells[:2])[:2], ('RBR', 'Red'))

# --- leaders with several scores for each player
G2 = game('(game t (board square (rect 1 1)) (state (at (s sites)) empty) (def (list-of p) (if (= p Black) (set 3 1) (set 3 2))) (def (tiles p) (if (= p Black) (set (tuple 2 0) (tuple 2 1)) (set (tuple 2 0)))) (move (place me empties)) (end none))')
ask = lambda t: G2.expr(read(t)[0], frozenset())(G2.start(), B, {})
check('leaders with lists', [ask(t) for t in ('(leaders (p players) (n (list-of p)) n)', '(leaders (p players) (n (list-of p)) (- n))', '(leaders (p players) (t (tiles p)) (nth t 0))', '(leaders (p players) (n (list-of p)) (min n 2))', '(leaders (p players) (n (set 1 2)) n)', '(leaders (p players) (n (set)) n)', '(leaders (p (set White)) (n (list-of p)) n)')],
      [{W}, {B}, {B}, {W}, {B, W}, {B, W}, {W}])
g = three('(state (n (p players) (i (range 4))) 0)'); lead = g.expr(read('(leaders (p players) (i (only (i (range 4)) (> (n p i) 0))) (n p i))')[0], frozenset())
rnd = random.Random(9); right = []
for _ in range(500):
    S = g.start(); S.f['n'] = {k: rnd.randrange(3) for k in S.f['n']}
    lists = {p: sorted((v for (q, _), v in S.f['n'].items() if q == p and v), reverse=True) for p in g.players}
    right.append(lead(S, None, {}) == {p for p in lists if lists[p] == max(lists.values())})
check('leaders with lists, three players', all(right), True)
ends = lambda e, m='': game(f'(game t (board square (rect 1 2)) (state (at (s sites)) empty) (move (place me empties)) (end {e}) {m})'); mis = lambda e: ends(e, '(use misere)')
check('misere with a set of winners', [str(mis(e).result(mis(e).start(), B)) for e in ('me', '(set me)', '(set opp)', 'players', ':draw', 'none')], ['White', 'White', 'Black', ':draw', ':draw', 'None'])

# --- random starting positions
def drawn(setup, rest='', move='(place me empties)'):
    return game(f'(game t (board square (rect 3 1)) (state (at (s sites)) empty) {rest} (setup {setup}) (move {move}) (end none))')
def tally(g, n=6000):
    rnd = random.Random(7); c = {}
    for _ in range(n): k = ''.join(str(v)[0] for _, v in sorted(g.draw(rnd)[1].f['at'].items())); c[k] = c.get(k, 0) + 1
    return {k: round(v * 12 / n) for k, v in sorted(c.items())}      # in twelfths
check('setup is fair', tally(drawn('(place Black empties)')), {'Bee': 4, 'eBe': 4, 'eeB': 4})
check('setup with require', tally(drawn('(pick (a sites) (b sites) (do (require (> a b)) (put (at a) Black) (put (at b) White)))')), {'WBe': 4, 'WeB': 4, 'eWB': 4})
check('setup with either', tally(drawn('(either (do) (place Black empties) (place White (set (tuple 0 0))))')), {'Bee': 1, 'Wee': 4, 'eBe': 1, 'eeB': 1, 'eee': 4})
full3 = {'BWW': 4, 'WBW': 4, 'WWB': 4}; fill = '(place (if (null? (stones Black)) Black White) empties)'
check('setup with repeat and exhaust', (tally(drawn(f'(repeat {fill})')), tally(drawn(f'(exhaust {fill})'))), (full3, full3))
check('repeat is not stopped by bad luck', tally(drawn('(repeat (pick (s sites) (do (require (empty? s)) (put (at s) Black))))'), 300), {'BBB': 12})
check('setup with orelse', tally(drawn('(orelse (place Black (set)) (place White (set (tuple 1 0))))')), {'eWe': 12})
g = drawn('(do (place Black empties) (pick (p players) (turn-to p)))'); starts = [g.draw(random.Random(i))[1] for i in range(200)]
check('setup can draw who starts', (80 < sum(S.turn == B for S in starts) < 120, {len(S.hist) for S in starts}, {S.to for S in starts}), (True, {1}, {None}))
c, S = g.draw(random.Random(3)); S2 = g.start(c)
check('the same draw again', (S2 == S, S2.turn == S.turn, len(c)), (True, True, 2))
check('wrong draws', [bool(fails(f)) for f in (lambda: g.start(c[:1]), lambda: g.start(c + c), lambda: g.start(('x',)), lambda: make('hex-11').start((1,)), lambda: drawn('none').start())], [True] * 5)
g = drawn('(do (put (at (tuple 0 0)) Black) (put (n) 5))', '(turn-state (n) 0) (change setup (do old (put (at (tuple 2 0)) White)))'); S = g.start(); T = g.commit(g.moves(S, B)[0][1])
check('setup, change and turn-state', (S.f['at'][((2, 0),)], S.f['n'][()], T.f['n'][()]), (W, 5, 0))

# --- rows, and some, every and joined with several variables
g = game('(game t (board square (rect 5 5)) (use lines) (state (at (s sites)) (cond ((in? s (set (tuple 0 1) (tuple 1 1) (tuple 3 1) (tuple 2 2))) Black) ((= s (tuple 4 1)) White) (true empty))) (move (do)) (end none))')
val = lambda t: g.expr(read(t)[0], frozenset())(g.start(), B, {})
check('row', [len(val(f'(row {a})')) for a in ('(tuple 0 1) (tuple 1 0) Black', '(tuple 2 1) (tuple 1 0) Black', '(tuple 2 1) (tuple -1 0) White', '(tuple 1 1) (tuple 1 1) Black')], [2, 4, 1, 2])
check('axes', val('axes'), frozenset({(0, 1), (1, 0), (1, 1), (1, -1)}))
check('several variables', [val(t) for t in ('(some (a (range 3)) (b (range a)) (= (+ a b) 3))', '(some (a (range 3)) (b (range a)) (= (+ a b) 4))', '(every (a (range 3)) (b (range a)) (c (range 2)) (< b a))', '(every (a (range 3)) (b (range 3)) (< b a))', '(size (joined (a (range 3)) (b (range 3)) (set (+ a b))))')], [True, False, True, False, 5])

# --- crossing lines, against exact arithmetic
from fractions import Fraction as F
g = game('(game t (board square (rect 4 4)) (use crossing) (state (at (s sites)) empty) (move (do)) (end none))')
f = g.expr(read('(crosses? a b c d)')[0], frozenset('abcd'))
def cross(a, b, c, d):               # do a-b and c-d meet strictly inside both?
    dx, dy, ex, ey = b[0]-a[0], b[1]-a[1], d[0]-c[0], d[1]-c[1]; det = dx*ey - dy*ex
    if det == 0: return False
    u, v = F((c[0]-a[0])*ey - (c[1]-a[1])*ex, det), F((c[0]-a[0])*dy - (c[1]-a[1])*dx, det)
    return 0 < u < 1 and 0 < v < 1
rnd = random.Random(5); pt = lambda: (rnd.randrange(5), rnd.randrange(5)); lines4 = [[pt() for _ in range(4)] for _ in range(3000)]
right = [f(g.start(), B, dict(zip('abcd', l))) == cross(*l) for l in lines4]
check('crosses? matches exact arithmetic', (all(right), 100 < sum(cross(*l) for l in lines4) < 2900), (True, True))

# --- random games run to the end
for n in ('tic-tac-toe', 'hex-11', 'y', 'havannah', 'go-9', 'amazons', 'breakthrough', 'reversi', 'checkers'):     # the other games are played by test.js agree
    t = time.time(); gg = variant(n, '(rect 9 9)', '(rect 5 5)') if n == 'go-9' else variant(n, '(rect 10 10)', '(rect 10 10)'); k = 1 if n == 'amazons' else 3
    rs = [playout(gg, random.Random(i)) for i in range(k)]
    print(f'     {n}: {k} random games, results {[str(r[0]) for r in rs]}, lengths {[r[2] for r in rs]}, {time.time()-t:.1f}s', flush=True)
    if n not in ('checkers', 'go-9') and any(r[0] is None for r in rs): check.bad += 1; print('FAIL no result')
print('FAILURES:', check.bad); sys.exit(bool(check.bad))
