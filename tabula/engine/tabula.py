"""Reference interpreter for Tabula, a board game language. Slow on purpose: it exists to test the design."""
import itertools, os, random, re, sys, glob
sys.setrecursionlimit(20000)

class Sym(str):
    base = None                       # set on symbols introduced by a macro template
class Kw(str): pass                   # :keywords and the constants: empty, Black, White and the players' names
class Piece(tuple): pass
class GameError(Exception): pass

def read(text):
    toks = re.findall(r'[()]|[^\s()]+', re.sub(r';[^\n]*', '', text)); out = [[]]
    for t in toks:
        if t == '(': out.append([])
        elif t == ')':
            x = out.pop()
            if not out: raise GameError('unbalanced )')
            out[-1].append(x)
        elif re.fullmatch(r'-?\d+', t): out[-1].append(int(t))
        elif re.fullmatch(r'-?\d+\.\d+', t): out[-1].append(float(t))
        else: out[-1].append(Kw(t) if t[0] == ':' else Sym(t))
    if len(out) != 1: raise GameError('unbalanced (')
    return out[0]

def key(v):                           # canonical order, so that every run is repeatable
    if isinstance(v, bool): return (0, v)
    if isinstance(v, (int, float)): return (1, v)
    if isinstance(v, str): return (2, str(v))
    if isinstance(v, tuple): return (3, len(v), tuple(map(key, v)))
    if isinstance(v, frozenset): return (4, len(v), tuple(sorted(map(key, v))))
    return (5, 0)
def seq(v): return () if v is None else v
def ordered(v): return v if isinstance(v, tuple) else sorted(seq(v), key=key)

class State:
    __slots__ = ('f', 'hist', 'snap', 'turn', 'to')      # turn: the player due to move; to: who moves next, if set by (turn-to p)
    def __init__(s, f, hist=(), turn=None, to=None): s.f, s.hist, s.snap, s.turn, s.to = f, hist, {}, turn, to
    def but(s, turn, to=None): return State(s.f, s.hist, turn, to)
    def image(s, n):
        if n not in s.snap: s.snap[n] = frozenset(s.f[n].items())
        return s.snap[n]
    def id(s): return (s.turn, s.to) + tuple(s.image(n) for n in sorted(s.f))
    def __eq__(s, o): return isinstance(o, type(s)) and s.id() == o.id()
    def __hash__(s): return hash(s.id())

def strict(f): return lambda *a: None if any(x is None for x in a) else f(*a)
def cmp(f): return lambda a, b: a is not None and b is not None and f(a, b)
def vec(f, neg=False):
    def g(a, *bs):
        if neg and not bs: return tuple(-x for x in a) if isinstance(a, tuple) else -a
        for b in bs:
            a = tuple(f(x, y) for x, y in zip(a, b)) if isinstance(a, tuple) else f(a, b)
        return a
    return strict(g)
def the(a):
    if len(seq(a)) > 1: raise GameError(f'the: this set should have one member, but it has {", ".join(map(str, ordered(a)))}'
                                        ' (with three or more players, opp and other do not name one player)')
    return next(iter(seq(a)), None)
fs = lambda v: v if isinstance(v, frozenset) else frozenset(seq(v))
FUNS = {
 '+': vec(lambda a, b: a+b), '-': vec(lambda a, b: a-b, neg=True), '*': strict(lambda a, b: a*b),
 'min': strict(min), 'max': strict(max), 'mod': strict(lambda a, b: a % b), 'quot': strict(lambda a, b: a//b),
 '=': lambda a, b: a == b, '!=': lambda a, b: a != b, 'not': lambda a: not a,
 '<': cmp(lambda a, b: a < b), '>': cmp(lambda a, b: a > b), '<=': cmp(lambda a, b: a <= b), '>=': cmp(lambda a, b: a >= b),
 'set': lambda *a: frozenset(x for x in a if x is not None), 'tuple': lambda *a: tuple(a),
 'union': lambda *a: frozenset().union(*map(fs, a)), 'meet': lambda a, b: fs(a) & fs(b), 'minus': lambda a, b: fs(a) - fs(b),
 'size': lambda a: len(seq(a)), 'null?': lambda a: len(seq(a)) == 0, 'in?': lambda x, a: x in seq(a),
 'the': the, 'nth': strict(lambda t, i: t[i]), 'range': lambda *a: frozenset(range(*a)),
 'piece': lambda p, k: Piece((p, k)),
 'kind': lambda v: v[1] if isinstance(v, Piece) else None,
}
CONST = {'none': None, 'true': True, 'false': False, 'empty': Kw('empty'), 'Black': Kw('Black'), 'White': Kw('White')}
KERNEL = {'if', 'let', 'for', 'fold', 'close', 'as', 'under', 'after', 'put', 'do', 'pick', 'either', 'repeat', 'turn-to'}

def subst(x, m):
    if isinstance(x, list): return [subst(y, m) for y in x]
    return m.get(x, x) if isinstance(x, Sym) else x

def match(p, x, b):
    if isinstance(p, Sym): b[p] = x; return True
    if not isinstance(p, list) or not isinstance(x, list): return False
    if len(p) >= 2 and p[-1] == '...':
        n = len(p) - 2
        if len(x) < n: return False
        b[p[-2]] = ('...', x[n:])
        return all(match(q, y, b) for q, y in zip(p[:n], x))
    return len(p) == len(x) and all(match(q, y, b) for q, y in zip(p, x))

class Game:
    def __init__(g, body, modules):
        g.modules, g.defs, g.macros, g.fluents, g.used, g.code, g.busy = modules, {}, {}, {}, {}, {}, []
        g.brief, g.rest = set(), None # the names declared with turn-state, and their starting values
        g.starts = None               # set by (first White); otherwise the first of the players
        g.players = None              # set by (players Red Green Blue), in the order of play; Black and White otherwise
        g.deal = None                 # while a (setup ...) is drawn: the function that makes the choices
        g.chance = False              # while compiling: are these the choices of a setup?
        g.count, g.dyn = itertools.count(), [False]
        g.board, g.changes, g.loading, g.prefixes = None, [], [], set()
        g.instantiate(['use', Sym('prelude')]); g.load(body); g.finish()
        g.players = g.players or (CONST['Black'], CONST['White'])
        g.const = {**CONST, **{p: p for p in g.players}}
        for p in g.players:
            if p in g.defs or p in g.fluents: raise GameError(f'{p} is a player, so it cannot be defined')
        g.defs['players'] = ([], [Sym('tuple')] + [Sym(p) for p in g.players])
        g.funs = {**FUNS, 'owner': lambda v: v[0] if isinstance(v, Piece) else v if v in g.players else None}
        if g.starts and g.starts not in g.players: raise GameError(f'first must name one of the players: {g.starts}')
        g.starts = g.starts or g.players[0]
        for need in ('sites', 'orth', 'diag', 'step', 'side', 'edge-count', 'move', 'end'):
            if need not in g.defs: raise GameError(f'game does not define {need}')
        g.end = g.compile_def('end', 'e')[0]
        if 'setup' in g.defs: g.mode(True, 'compile_def', 'setup', 'a')
    # ---- modules
    def load(g, forms):
        for f in forms:
            h = f[0]
            if h == 'use': g.instantiate(f)
            elif h == 'board':
                if g.board: raise GameError('board is given twice; use (change board ...) to replace it')
                g.board = f
            elif h == 'change':
                if len(f) != (4 if f[1:2] == ['board'] else 3): raise GameError(f'change takes a name and a new body: {show(f)}')
                g.changes.append(f)
            elif h in ('def', 'move', 'end', 'setup'):
                sig, body = (f[1], f[2]) if h == 'def' else (h, f[1])
                name, params = (sig[0], sig[1:]) if isinstance(sig, list) else (sig, [])
                if name in g.defs or name in KERNEL or name in FUNS or name in ('me', 'past', 'turn', 'owner', 'players'): raise GameError(f'{name} is defined twice')
                g.defs[name] = (params, body)
            elif h == 'macro': g.macros.setdefault(f[1][0], []).append((f[1][1:], f[2]))
            elif h == 'first':
                if len(f) != 2 or not isinstance(f[1], Sym): raise GameError(f'first must name one player: {show(f)}')
                if g.starts: raise GameError('first is declared twice')
                g.starts = Kw(f[1])
            elif h == 'players':
                if len(f) < 3 or not all(isinstance(p, Sym) and p not in ('none', 'true', 'false', 'empty') for p in f[1:]) or len(set(f)) < len(f):
                    raise GameError(f'players must name two or more different players: {show(f)}')
                if g.players: raise GameError('players is declared twice')
                g.players = tuple(Kw(p) for p in f[1:])
            elif h in ('state', 'turn-state'):
                g.fluents[f[1][0]] = (f[1][1:], f[2])
                (g.brief.add if h == 'turn-state' else g.brief.discard)(f[1][0])
            elif h in g.modules: g.load_game(f)
            else: raise GameError(f'unknown clause {h}')
    def load_game(g, x):              # a game's name, or a mutator form (module args... game)
        if isinstance(x, list):
            if len(x) < 2 or x[0] not in g.modules: raise GameError(f'{show(x)} is not a mutator applied to a game')
            g.load_game(x[-1]); name, n = x[0], 1
            while f'{name}{n if n > 1 else ""}' in g.prefixes: n += 1
            prefix = Sym(f'{name}{n if n > 1 else ""}'); g.prefixes.add(prefix)
            g.instantiate(['use', x[:-1], Kw(':as'), prefix]); return      # own names, so nothing can clash with the game
        if f'game {x}' not in g.modules: raise GameError(f'no game {show(x)}')
        if x in g.loading: raise GameError(f'game {x} is built from itself')
        g.loading.append(x); g.load(g.modules[f'game {x}'][1]); g.loading.pop()
    def finish(g):                    # the board and all changes wait until everything is loaded, so clauses can be in any order
        for f in g.changes:
            if f[1] == 'board':
                if not g.board: raise GameError('there is no board to change')
                g.board = ['board'] + f[2:]
        if g.board: g.instantiate(['use', g.board[2]]); g.instantiate(['use', g.board[1]])
        for f in g.changes:
            if f[1] == 'board': continue
            name, params = (f[1][0], f[1][1:]) if isinstance(f[1], list) else (f[1], [])
            old = Sym(f'{name}~{next(g.count)}'); body = subst(f[2], {'old': old})
            if name in g.defs: had = g.defs[name][0]
            elif name in g.fluents: had = [b[0] for b in g.fluents[name][0]]
            else: raise GameError(f'cannot change {name}: there is no such definition or state')
            if len(had) != len(params): raise GameError(f'{name} has {len(had)} parameters, but change gives {len(params)}')
            if name in g.defs: g.defs[old] = g.defs[name]; g.defs[name] = (params, body)
            else:                     # for state, the change is to the starting value
                bs, init = g.fluents[name]; new = Sym(f'{name}~{next(g.count)}')
                g.defs[old] = (had, init); g.defs[new] = (params, body); g.fluents[name] = (bs, [new] + had)
    def params(g, name, args):
        if name not in g.modules: raise GameError(f'no module {name}')
        params = g.modules[name][0]; m, default = {}, {}
        if len(args) > len(params): raise GameError(f'module {name} takes {len(params)} arguments')
        for i, p in enumerate(params):
            if i < len(args): m[p if isinstance(p, Sym) else p[0]] = args[i]
            elif isinstance(p, list): default[p[0]] = p[1]
            else: raise GameError(f'module {name} needs {p}')
        return m, default
    def exports(g, name, args):       # every name a module defines, also through the modules it uses
        m, default = g.params(name, args); m = {**default, **m}; out = set()
        for b in g.modules[name][1]:
            if b[0] in ('def', 'macro', 'state', 'turn-state'): out.add(b[1][0] if isinstance(b[1], list) else b[1])
            elif b[0] == 'use':
                h = subst(b[1], m); h = h if isinstance(h, list) else [h]
                if h[0] in g.modules: out |= {Sym(f'{b[3]}/{n}') if len(b) > 3 else n for n in g.exports(h[0], h[1:])}
        return out
    def instantiate(g, f):
        head = f[1] if isinstance(f[1], list) else [f[1]]; name, args = head[0], head[1:]
        prefix = f[3] if len(f) > 3 and f[2] == ':as' else None
        if name not in g.modules and not args and not prefix and f'game {name}' in g.modules: g.load_game(name); return
        m, default = g.params(name, args); body = g.modules[name][1]
        rename = {n: Sym(f'{prefix}/{n}') for n in g.exports(name, args)} if prefix else {}
        m = {**{k: subst(v, rename) for k, v in default.items()}, **m}
        ident = (name, prefix); val = repr(m)
        if ident in g.used:
            if g.used[ident] == val: return
            raise GameError(f'module {name} used twice with different arguments; add :as')
        g.used[ident] = val; full = {**rename, **m}
        def nested(b):                # the module's name is not one of the renamed definitions
            h = b[1]; h = [subst(h[0], m)] + subst(h[1:], full) if isinstance(h, list) else subst(h, m)
            own = b[3] if len(b) > 3 else None
            return ['use', h] + ([Kw(':as'), Sym('/'.join(x for x in (prefix, own) if x))] if prefix or own else [])
        g.load([nested(b) if b[0] == 'use' else [b[0]] + subst(b[1:], full) for b in body])
    # ---- macros (hygienic: names introduced by a template are renamed)
    def expand(g, name, form):
        for pat, tmpl in g.macros[name]:
            b = {}
            if match(pat, form[1:], b):
                fresh = {}
                def fill(t):
                    if isinstance(t, list):
                        out = []
                        for x in t:
                            if x == '...': continue
                            if isinstance(x, Sym) and isinstance(b.get(x), tuple): out += b[x][1]
                            else: out.append(fill(x))
                        return out
                    if isinstance(t, Sym):
                        if t in b: return b[t]
                        if t not in fresh:
                            fresh[t] = Sym(f'{t}%{next(g.count)}'); fresh[t].base = t
                        return fresh[t]
                    return t
                return fill(tmpl)
        raise GameError(f'no pattern of macro {name} matches {show(form)}')
    def resolve(g, s, scope):         # -> (is_local, name)
        if s in scope: return True, s
        return False, s.base or s
    # ---- definitions
    def compile_def(g, name, kind):
        chance = g.chance and kind == 'a'; code = (name, kind, chance)
        if code in g.code:
            r = g.code[code]; g.dyn[-1] |= r[1]; return r
        if name in g.busy: raise GameError('recursive definition: ' + ' -> '.join(g.busy + [name]))
        g.busy.append(name); g.dyn.append(False)
        params, body = g.defs[name]
        fn = g.mode(chance, 'expr' if kind == 'e' else 'action', body, frozenset(params))
        dyn = g.dyn.pop(); g.busy.pop(); g.dyn[-1] |= dyn
        if kind == 'e' and not dyn:   # depends only on the board: becomes a table
            raw, memo = fn, {}
            ps = tuple(params)
            def fn(S, me, env):
                k = tuple(env[p] for p in ps)
                if k not in memo: memo[k] = raw(S, me, env)
                return memo[k]
        elif kind == 'e' and not params: # depends on the position and the player: work it out once for each
            each = fn
            def fn(S, me, env):
                k = (name, me)
                if k not in S.snap: S.snap[k] = each(S, me, env)
                return S.snap[k]
        g.code[code] = (fn, dyn); return g.code[code]
    def mode(g, chance, how, x, sc):  # compile x with a player choosing, or with chance choosing
        was, g.chance = g.chance, chance
        try: return getattr(g, how)(x, sc)
        finally: g.chance = was
    def call(g, name, args, kind, scope):
        params = g.defs[name][0]
        if len(params) != len(args): raise GameError(f'{name} takes {len(params)} arguments: {show([name]+args)}')
        fn = g.compile_def(name, kind)[0]; cs = [g.expr(a, scope) for a in args]
        return lambda S, me, env: fn(S, me, {p: c(S, me, env) for p, c in zip(params, cs)})
    # ---- binders shared by for, fold, pick, put
    def binders(g, bs, scope):
        out = []
        for v, e in bs: out.append((v, g.expr(e, scope))); scope = scope | {v}
        def run(S, me, env, order=seq, i=0):
            if i == len(out): yield env; return
            v, e = out[i]
            for x in order(e(S, me, env)): yield from run(S, me, {**env, v: x}, order, i+1)
        return run, scope
    def lets(g, bs, scope):
        cs = []
        for v, e in bs: cs.append((v, g.expr(e, scope))); scope = scope | {v}
        def run(S, me, env):
            env = dict(env)
            for v, c in cs: env[v] = c(S, me, env)
            return env
        return run, scope
    # ---- expressions: state -> value
    def expr(g, x, sc):
        if isinstance(x, Sym):
            loc, n = g.resolve(x, sc)
            if loc: return lambda S, me, env: env[n]
            if n in g.const: v = g.const[n]; return lambda S, me, env: v
            if n in g.defs: return g.call(n, [], 'e', sc)
            g.dyn[-1] = True
            if n == 'me': return lambda S, me, env: me
            if n == 'past': return lambda S, me, env: S.hist
            if n == 'turn': return lambda S, me, env: S.turn
            if n in g.fluents: return lambda S, me, env: S.image(n)
            raise GameError(f'unknown name {n}')
        if not isinstance(x, list): return lambda S, me, env: x
        h = g.resolve(x[0], sc)[1]; a = x[1:]
        if h in g.macros: return g.expr(g.expand(h, x), sc)
        if h in g.defs: return g.call(h, a, 'e', sc)
        if h in g.fluents:
            if len(a) != len(g.fluents[h][0]): raise GameError(f'{h} takes {len(g.fluents[h][0])} arguments: {show(x)}')
            g.dyn[-1] = True; cs = [g.expr(y, sc) for y in a]
            return lambda S, me, env: S.f[h].get(tuple(c(S, me, env) for c in cs))
        if h == 'null?' and isinstance(a[0], list) and g.resolve(a[0][0], sc)[1] == 'after':
            g.dyn[-1] = True; act = g.mode(False, 'action', a[0][1], sc)      # stop at the first option
            return lambda S, me, env: next(act(S, me, env), None) is None
        if h == 'null?' and isinstance(a[0], list) and g.resolve(a[0][0], sc)[1] == 'for':
            bind, sc2 = g.binders(a[0][1:-1], sc); b = g.expr(a[0][-1], sc2)       # so some and every stop early
            return lambda S, me, env: all(b(S, me, e) is None for e in bind(S, me, env))
        if h in g.funs:
            f, cs = g.funs[h], [g.expr(y, sc) for y in a]
            return lambda S, me, env: f(*[c(S, me, env) for c in cs])
        if h == 'if':
            c, t, e = (g.expr(y, sc) for y in a)
            return lambda S, me, env: t(S, me, env) if c(S, me, env) else e(S, me, env)
        if h == 'let':
            bind, sc2 = g.lets(a[:-1], sc); b = g.expr(a[-1], sc2)
            return lambda S, me, env: b(S, me, bind(S, me, env))
        if h == 'for':
            bind, sc2 = g.binders(a[:-1], sc); b = g.expr(a[-1], sc2)
            return lambda S, me, env: frozenset(v for e in bind(S, me, env) if (v := b(S, me, e)) is not None)
        if h == 'fold':
            (acc, init), rest = a[0], a[1:-1]; i = g.expr(init, sc)
            bind, sc2 = g.binders(rest, sc); b = g.expr(a[-1], sc2 | {acc})
            def fold(S, me, env):
                v = i(S, me, env)
                for e in bind(S, me, env, ordered): v = b(S, me, {**e, acc: v})
                return v
            return fold
        if h == 'close':
            (v, seed), nxt = a; s = g.expr(seed, sc); b = g.expr(nxt, sc | {v})
            def close(S, me, env):
                seen = set(seq(s(S, me, env))); todo = list(seen)
                while todo:
                    for y in seq(b(S, me, {**env, v: todo.pop()})):
                        if y not in seen: seen.add(y); todo.append(y)
                return frozenset(seen)
            return close
        if h == 'as':
            p, b = g.expr(a[0], sc), g.expr(a[1], sc)
            return lambda S, me, env: b(S, p(S, me, env), env)
        if h == 'under':
            g.dyn[-1] = True; s, b = g.expr(a[0], sc), g.expr(a[1], sc)
            return lambda S, me, env: b(s(S, me, env), me, env)
        if h == 'after':
            g.dyn[-1] = True; act = g.mode(False, 'action', a[0], sc)
            return lambda S, me, env: tuple(dict.fromkeys(s for _, s in act(S, me, env)))
        if h in KERNEL: raise GameError(f'{h} is an action, used where a value is needed')
        raise GameError(f'unknown form {show(x)}')
    # ---- actions: state -> stream of (choices made, new state)
    def action(g, x, sc):
        g.dyn[-1] = True
        if isinstance(x, Sym):
            n = g.resolve(x, sc)[1]
            if n == 'none': return lambda S, me, env: iter(())
            if n in g.defs: return g.call(n, [], 'a', sc)
            raise GameError(f'{n} is not an action')
        if not isinstance(x, list): raise GameError(f'{x} is not an action')
        h = g.resolve(x[0], sc)[1]; a = x[1:]
        if h in g.macros: return g.action(g.expand(h, x), sc)
        if h in g.defs: return g.call(h, a, 'a', sc)
        if h == 'if':
            c = g.expr(a[0], sc); t, e = g.action(a[1], sc), g.action(a[2], sc)
            return lambda S, me, env: t(S, me, env) if c(S, me, env) else e(S, me, env)
        if h == 'let':
            bind, sc2 = g.lets(a[:-1], sc); b = g.action(a[-1], sc2)
            return lambda S, me, env: b(S, me, bind(S, me, env))
        if h == 'put':
            f = g.resolve(a[0][0], sc)[1]
            if f not in g.fluents: raise GameError(f'cannot put {f}: it is not declared with state')
            bind, sc2 = g.binders(a[2:], sc); cs = [g.expr(y, sc2) for y in a[0][1:]]; v = g.expr(a[1], sc2)
            def put(S, me, env):
                new = {}
                for e in bind(S, me, env):
                    k, w = tuple(c(S, me, e) for c in cs), v(S, me, e)
                    if k not in S.f[f]: raise GameError(f'put outside the domain of {f}: {k}')
                    if new.setdefault(k, w) != w: raise GameError(f'conflicting puts to {f} {k}')
                yield (), State({**S.f, f: {**S.f[f], **new}}, S.hist, S.turn, S.to)
            return put
        if h == 'do':
            acts = [g.action(y, sc) for y in a]
            def do(S, me, env, i=0):
                if i == len(acts): yield (), S; return
                for t, s in acts[i](S, me, env):
                    for t2, s2 in do(s, me, env, i+1): yield t+t2, s2
            return do
        if h == 'either':
            acts = [g.action(y, sc) for y in a]
            if g.chance:
                def one_of(S, me, env):
                    if acts:
                        i = g.deal(list(range(len(acts))))
                        for t, s in acts[i](S, me, env): yield (i,)+t, s
                return one_of
            return lambda S, me, env: itertools.chain.from_iterable(b(S, me, env) for b in acts)
        if h == 'pick':
            names = [b[0] for b in a[:-1]]; bind, sc2 = g.binders(a[:-1], sc); b = g.action(a[-1], sc2)
            if g.chance:
                sets, sc3 = [], sc
                for v, e in a[:-1]: sets.append((v, g.expr(e, sc3))); sc3 = sc3 | {v}
                def drawn(S, me, env):
                    t = ()
                    for v, e in sets:
                        options = ordered(e(S, me, env))
                        if not options: return
                        env = {**env, v: g.deal(options)}; t += (env[v],)
                    for t2, s in b(S, me, env): yield t+t2, s
                return drawn
            def pick(S, me, env):
                for e in bind(S, me, env, ordered):
                    for t, s in b(S, me, e): yield tuple(e[n] for n in names)+t, s
            return pick
        if h == 'turn-to':
            if len(a) != 1: raise GameError(f'turn-to takes one player: {show(x)}')
            p = g.expr(a[0], sc)
            def turn_to(S, me, env):
                q = p(S, me, env)
                if q not in g.players: raise GameError(f'{show(x)}: {q} is not a player')
                yield (), S.but(S.turn, q)
            return turn_to
        if h == 'repeat':
            b = g.action(a[0], sc)
            if g.chance:              # chance never stops early: it goes on until nothing more is possible
                every = g.mode(False, 'action', a[0], sc)
                def on(S, me, env):
                    t, seen = (), {S}
                    while True:
                        got = next((x for x in b(S, me, env) if x[1] not in seen), None)
                        if not got:   # impossible, or only an unlucky draw? then the whole setup is drawn again
                            if all(s in seen for _, s in every(S, me, env)): yield t, S
                            return
                        t += got[0]; S = got[1]; seen.add(S)
                return on
            def rep(S, me, env, seen=()):
                yield (), S
                for t, s in b(S, me, env):
                    if s != S and s not in seen:
                        for t2, s2 in rep(s, me, env, seen+(S,)): yield t+t2, s2
            return rep
        raise GameError(f'{show(x)} is not an action')
    # ---- playing
    def start(g, choices=None):       # choices: replay this draw of the setup; otherwise a new one is drawn
        return g.draw(random, choices)[1]
    def draw(g, rnd=random, choices=None): # -> (the choices that chance made, the first position)
        S = g.blank()
        if 'setup' not in g.defs:
            if choices: raise GameError('this game has no setup, so there are no choices to replay')
            return (), S
        act = g.mode(True, 'compile_def', 'setup', 'a')[0]; left = list(choices or ())
        def replay(options):
            if not left or left[0] not in options: raise GameError('these choices do not fit the setup')
            return left.pop(0)
        for _ in range(1 if choices is not None else 100000):   # each choice is even; if a require fails, start again
            g.deal = replay if choices is not None else rnd.choice
            try: got = next(act(S, None, {}), None)
            finally: g.deal = None
            if got and not left:
                T = State(got[1].f, (), got[1].to or g.starts); T.hist = (T,); return got[0], T
        raise GameError('these choices do not fit the setup' if choices is not None else 'setup: no starting position was found in 100,000 draws')
    def blank(g):                     # the starting values, before any setup
        S = State({})
        for n, (bs, init) in g.fluents.items():
            bind, sc = g.binders(bs, frozenset()); i = g.expr(init, sc)
            S = State({**S.f, n: {tuple(e[b[0]] for b in bs): i(S, None, e) for e in bind(S, None, {})}})
        S.turn = g.starts; S.hist = (S,); return S
    def moves(g, S, me):
        ms = g.compile_def('move', 'a')[0](S if S.turn == me and not S.to else S.but(me), me, {})
        return [(t, g.settle(s, me)) for t, s in ms] if g.brief else list(ms)
    def settle(g, S2, me):            # when the turn passes to another player, every turn-state starts afresh
        if g.next(S2, me) == me: return S2
        if g.rest is None: g.rest = {n: v for n, v in g.blank().f.items() if n in g.brief}
        return State({**S2.f, **g.rest}, S2.hist, S2.turn, S2.to)
    def next(g, S2, me): return S2.to or g.players[(g.players.index(me) + 1) % len(g.players)]     # who moves after me
    def commit(g, S2):                # the position in which the next turn starts; its turn says whose
        T = State(S2.f, (), S2.turn and g.next(S2, S2.turn)); T.hist = S2.hist + (T,); return T
    def result(g, S2, me):            # none, a player, :draw, or a set of players who share the win
        r = g.end(S2.but(g.next(S2, me)), me, {})
        if type(r) not in (frozenset, tuple): return r
        return Kw(':draw') if not r or len(r) == len(g.players) else the(r) if len(r) == 1 else r

def show(x): return '(' + ' '.join(map(show, x)) + ')' if isinstance(x, list) else str(getattr(x, 'base', None) or x)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # the folder that holds lib and games
def text_of(path): return open(path, encoding='utf-8').read()
def load(*paths):                     # the games in these files, or else all games in the games folder
    library = sorted(glob.glob(ROOT + '/games/*/*.tbl')); modules, games = {}, {}
    for p in sorted(glob.glob(ROOT + '/lib/*.tbl')) + library:
        for f in read(text_of(p)): add(f, modules, {})
    for p in list(paths) or library:
        for f in read(text_of(p)): add(f, modules, games)
    return modules, games
def add(f, modules, games):
    if f[0] == 'module':
        n, ps = (f[1][0], f[1][1:]) if isinstance(f[1], list) else (f[1], [])
        modules[n] = (ps, f[2:])
    elif f[0] == 'game': games[f[1]] = f[2:]; modules[f'game {f[1]}'] = ([], f[2:])      # so that other games can build on it
    else: raise GameError(f'unexpected {f[0]} at top level')
