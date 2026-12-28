"""A complete compiler from a Tabula script (.tbl) to a player (.wasm), for games small enough to be solved.

    python3 compiler/example/small.py my-game.tbl -o my-game.wasm        (needs clang and wasm-ld)

It lets the reference interpreter visit every position, works out who wins from each one, and writes the whole game as a table.
The player (small.c) only looks things up, so it plays perfectly and at once. docs/player-compilers.md explains it."""
import argparse, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', 'engine'))
import tabula as T

class Game(T.Game):                              # the interpreter's game; it also notes whether the rules look at the past
    past = False
    def expr(g, x, sc):
        if isinstance(x, T.Sym) and g.resolve(x, sc) == (False, 'past'): g.past = True
        return super().expr(x, sc)

def text(v):                                     # a value as the API wants it
    if v is None: return 'none'
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, T.Piece): return f'{v[0]} {text(v[1])}'
    if isinstance(v, tuple): return '(' + ' '.join(map(text, v)) + ')'
    if isinstance(v, frozenset): return '{' + ' '.join(map(text, T.ordered(v))) + '}'
    return str(int(v)) if isinstance(v, float) and v == int(v) else str(v)

def options(g, S):                               # {text of the move: position after it}, with #2, #3 for the same picks and another result
    out = {}
    for picks, S2 in g.moves(S, S.turn):
        t = name = ' '.join(map(text, picks)) or '()'; n = 1
        while name in out and out[name] != S2: n += 1; name = f'{t} #{n}'
        out.setdefault(name, S2)
    return out

def explore(g, most):                            # -> [(player to move, [(text, next position, or the result as a text)])]
    first = g.start(); options(g, first)         # compiles the move rule, so g.past is known
    key = lambda S: tuple(s.id() for s in S.hist) if g.past else S.id()
    number, todo, table = {key(first): 0}, [first], []
    for S in todo:                               # the list grows on the way
        row = []
        for t, S2 in options(g, S).items():
            r = g.result(S2, S.turn)
            if r is not None: row.append((t, text(r))); continue
            N = g.commit(S2); k = key(N)
            if k not in number:
                number[k] = len(todo); todo.append(N)
                if len(todo) > most: sys.exit(f'this game has more than {most} positions, too many for this method')
            row.append((t, number[k]))
        table.append((str(S.turn), row))
    return table

def solve(table):                                # -> {position: (winner, moves until then)}; what is not in it is a draw with best play
    won, depth = {}, 0
    while True:
        depth += 1; new = {}
        for i, (me, row) in enumerate(table):
            if i in won or not row: continue
            ends = [won.get(to, (None,))[0] if isinstance(to, int) else to for _, to in row]
            if me in ends: new[i] = (me, depth)
            elif len(set(ends)) == 1 and ends[0] not in (None, ':draw'): new[i] = (ends[0], depth)
        if not new: return won
        won.update(new)

def best(me, row, won):                          # win soon, or else draw, or else lose late
    def worth(option):
        winner, depth = won.get(option[1], (':draw', 0)) if isinstance(option[1], int) else (option[1], 0)
        return 1000000 - depth if winner == me else depth - 1000000 if winner != ':draw' else 0
    return max(range(len(row)), key=lambda i: worth(row[i]), default=0)

def main():
    a = argparse.ArgumentParser(); a.add_argument('script'); a.add_argument('-o'); a.add_argument('-g', help='the name of the game'); a.add_argument('-most', type=int, default=200000); a = a.parse_args()
    modules, games = T.load(a.script); name = a.g or next(iter(games)); g = Game(games[name], modules)
    if len(g.players) != 2 or 'setup' in g.defs: sys.exit('only for two players, without a random setup')
    table = explore(g, a.most); won = solve(table); sites = len(g.compile_def('sites', 'e')[0](g.start(), None, {}))
    print(f'{len(table)} positions; with best play the result is {won.get(0, (":draw",))[0]}')

    quote = lambda s: '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'
    info = f'api 1\\nname {name}, solved\\nabout Knows all {len(table)} positions.\\ngame {name}\\nplayers {" ".join(g.players)}\\nsites {sites}\\nmoves {len(table[0][1])}'
    first, moves = [0], []
    for me, row in table: moves += [(quote(t), to if isinstance(to, int) else -1) for t, to in row]; first.append(len(moves))
    with tempfile.TemporaryDirectory() as d:
        with open(d + '/table.h', 'w', encoding='utf-8') as f:
            f.write(f'static const char INFO[] = "{info}";\nstatic const int first[] = {{{",".join(map(str, first))}}};\n')
            f.write(f'static const unsigned short best[] = {{{",".join(str(best(me, row, won)) for me, row in table)}}};\n')
            f.write(f'static const struct {{ const char *text; int to; }} move[] = {{{",".join(f"{{{t},{to}}}" for t, to in moves)}}};\n')
        out = a.o or os.path.splitext(a.script)[0] + '.wasm'
        subprocess.run(['clang', '--target=wasm32', '-O2', '-nostdlib', '-ffreestanding', '-I', d, '-Wl,--no-entry', '-Wl,--strip-all', '-o', out, HERE + '/small.c'], check=True)
    print(f'{out}: {os.path.getsize(out)} bytes')
main()
