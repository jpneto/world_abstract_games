# Draws the boards of the guide as TikZ pictures in figures/, from positions that Ludii has worked out.
#   python3 tools/figures.py [part of a name]
import math, os, sys
from common import *
from positions import positions, F
COLOUR = {1: 'white', 2: 'black!88', 3: 'BrickRed', 4: 'RoyalBlue', 0: 'gray!55'}
CHESS = 'King Queen Rook Bishop Knight Pawn'.split()
n = lambda v: ('%.3f' % v).rstrip('0').rstrip('.') if abs(v) > .0005 else '0'

def draw(name, o, r, shades):
    board, use = r['board'], r['board']['use']; items = board[use]; V = board['Vertex']; out = []; put = lambda s: out.append('  ' + s)
    raw = [e['xy'] for e in items]; dots = o.get('look') == 'dots'
    near = min(math.dist(raw[i], raw[j]) for i in range(len(raw)) for j in range(i) if math.dist(raw[i], raw[j]) > 1e-6)
    if dots: near = min(math.dist(V[0]['xy'], v['xy']) for v in V[1:]) / 2
    k = o.get('unit', 1) / near; P = lambda e: (e['xy'][0] * k, e['xy'][1] * k); at = lambda p: f'({n(p[0])},{n(p[1])})'
    names = {e['label']: i for i, e in enumerate(items)}
    if dots: names = {e['label']: i for i, e in enumerate(board['Cell'])}
    find = lambda s: names[s]
    colour = {}
    for c, l in shades.items():
        for s in l: colour[find(s)] = c
    corners = lambda e: ' -- '.join(at(P(V[v])) for v in e['vs']) + ' -- cycle'
    if use == 'Cell':
        dark = {e['phase'] for e in items[:1]} if o.get('checks') else set()
        for i, e in enumerate(items): put(f"\\fill[{colour.get(i) or ('boarddark' if e['phase'] in dark else 'boardfill')},draw=boardline,line width=.4pt] {corners(e)};")
    else:
        if not dots:
            if o.get('ground', True):
                if board['Cell'] and o.get('cells'):
                    for e in board['Cell']: put(f'\\fill[boardfill] {corners(e)};')
                else:
                    xs, ys = [P(v)[0] for v in V], [P(v)[1] for v in V]; put(f'\\fill[boardfill] ({n(min(xs)-.6)},{n(min(ys)-.6)}) rectangle ({n(max(xs)+.6)},{n(max(ys)+.6)});')
        on = {int(q[1:] if q[0] == 'E' else q): s for q, s in r['position'].items() if q[0] == 'E' or use == 'Edge' and q[0] not in 'VC'}
        if dots:
            for q, s in r['position'].items():
                if q[0] == 'C': x, y = P(board['Cell'][int(q[1:])]); w = s[0]['who']; put(f"\\fill[{'black!10' if w == 1 else 'black!45'}] ({n(x-.9)},{n(y-.9)}) rectangle ({n(x+.9)},{n(y+.9)}); \\node at {at((x, y))} {{\\sffamily P{w}}};")
        for i, e in enumerate(board['Edge']):
            a, b = P(V[e['vs'][0]]), P(V[e['vs'][1]]); style = 'boardline,line width=.5pt' if not dots else 'line width=2.2pt,black!80' if i in on else 'markred,line width=2.2pt,dash pattern=on 4pt off 2pt' if i == o.get('mark') else 'dotted,black!45'
            put(f'\\draw[{style}] {at(a)} -- {at(b)};')
        if dots:
            for v in V: put(f'\\fill {at(P(v))} circle (0.13);')
        for i in range(len(items)):
            if i in colour and not dots: put(f'\\fill[{colour[i]}] {at(P(items[i]))} circle (0.3);')
    for c, l in o.get('sides', {}).items():                                    # a thick line along the sides that a player must join
        cx = sum(P(e)[0] for e in items) / len(items); cy = sum(P(e)[1] for e in items) / len(items)
        owner = {}
        for e in items:
            for a, b in zip(e['vs'], e['vs'][1:] + e['vs'][:1]): owner.setdefault(frozenset((a, b)), []).append(e)
        for s in shades_of[name][c]:
            e = items[find(s)]; x, y = P(e)
            for a, b in zip(e['vs'], e['vs'][1:] + e['vs'][:1]):
                if len(owner[frozenset((a, b))]) > 1: continue
                p, q = P(V[a]), P(V[b]); mx, my = (p[0] + q[0]) / 2 - x, (p[1] + q[1]) / 2 - y; w = o['way'][c][0 if s in o['first'][c] else 1]; ang = math.degrees(math.atan2(my, mx)) % 360
                if min(abs(ang - w), 360 - abs(ang - w)) > 31: continue
                pre = ',preaction={draw=black!60,line width=3.4pt}' if c == 1 else ''
                put(f"\\draw[line width=2.4pt,line cap=round,{'white' if c == 1 else 'black'}{pre}] {at(p)} -- {at(q)};")
    if not dots and not o.get('bare'):
        for q, stack in r['position'].items():
            if q[0] in 'EVC': continue
            x, y = P(items[int(q)]); top = stack[-1]; size = o.get('piece', .38); what = top['what']
            if o.get('count'):
                put(f"\\fill[white,draw=boardline] {at((x, y))} circle (.3);"); put(f"\\node at {at((x, y))} {{\\sffamily {top['count']}}};")
                continue
            if what in CHESS and o.get('chess'): put(f"\\node at {at((x, y))} {{\\{'White' if top['who'] == 1 else 'Black'}{what}Piece}};"); continue
            if what == 'Cross': put(f"\\draw[black!88,line width=2.6pt,line cap=round] ({n(x-.25)},{n(y-.25)}) -- ({n(x+.25)},{n(y+.25)}) ({n(x-.25)},{n(y+.25)}) -- ({n(x+.25)},{n(y-.25)});"); continue
            if o.get('towers'):
                for l, s in enumerate(stack): put(f"\\fill[{COLOUR[s['who']]},draw=black,line width=.5pt,rounded corners=1pt] ({n(x-.32)},{n(y-.36+l*.15)}) rectangle ({n(x+.32)},{n(y-.22+l*.15)});")
                continue
            if what == 'Dot': size = .2
            put(f"\\fill[{COLOUR[top['who']]},draw=black,line width=.5pt] {at((x, y))} circle ({size});")
            ink = 'white' if top['who'] in (2, 3, 4) else 'black'
            if what in ('Queen', 'King', 'DoubleCounter', 'Fox') : put(f"\\node[text={ink}] at {at((x, y))} {{\\small\\sffamily\\bfseries {dict(Queen='Q', King='K', DoubleCounter='K', Fox='F')[what]}}};")
            elif len(stack) > 1 and o.get('heights', True): put(f"\\node[text={ink}] at {at((x, y))} {{\\small\\sffamily\\bfseries {len(stack)}}};")
    full = {int(q): s[-1] for q, s in r['position'].items() if q[0] not in 'EVC' and not o.get('bare')}
    if o.get('coords') or o.get('index'):
        size = o.get('coords') or o.get('index')
        for i, e in enumerate(items):
            if i in full and full[i]['what'] in CHESS + ['DoubleCounter']: continue
            ink = 'white' if i in full and full[i]['who'] == 2 else 'ink!80'; put(f"\\node[text={ink}] at {at(P(e))} {{\\fontsize{{{size}}}{{{size}}}\\selectfont\\sffamily {i if o.get('index') else e['label']}}};")
    pos = lambda s: P(items[find(s)])
    for s, t in o.get('text', {}).items(): put(f"\\node[text={o.get('ink', 'ink')}] at {at(pos(s))} {{\\sffamily {t}}};")
    for s in o.get('ring', '').split(): put(f'\\draw[markred,line width=1.3pt] {at(pos(s))} circle (0.44);')
    for s in o.get('dot', '').split(): put(f'\\fill[markred] {at(pos(s))} circle (0.1);')
    for m in o.get('arrows', '').split(): a, b = m.split('-'); put(f'\\draw[-{{Stealth[length=2.4mm]}},accent,line width=1.3pt,shorten <=2.5mm,shorten >=1mm] {at(pos(a))} -- {at(pos(b))};')
    with open(os.path.join(GUIDE, 'figures', name + '.tex'), 'w') as f: f.write(f"% made by tools/figures.py\n\\begin{{tikzpicture}}[scale={o.get('scale', .7)},line join=round]\n" + '\n'.join(out) + '\n\\end{tikzpicture}%\n')

shades_of = {}
def main():
    chosen = [(k, o) for k, o in F.items() if len(sys.argv) < 2 or sys.argv[1] in k]; jobs = []
    for k, o in chosen:
        p = positions[o['position']] if isinstance(o['position'], str) else o['position']; jobs.append(dict(op='dump', **p))
        ask = [o.get('shade', ''), o.get('shade2', '')] + [e for l in o.get('sides', {}).values() for e in l]        # labels, or a region for Ludii
        jobs.append(dict(op='eval', exprs=[e for e in ask if e.startswith('(')] or ['0'], **p))
    answers = run(jobs); bad = 0
    for i, (k, o) in enumerate(chosen):
        r, v = answers[2 * i], answers[2 * i + 1]
        if 'error' in r or 'error' in v: print(k, r.get('error'), v.get('error'), r.get('noise', '')[:300]); bad += 1; continue
        values = iter(v['values']); region = lambda e: (lambda t: t.strip('{}').split() if not t.startswith('ERROR') else sys.exit(k + ': ' + t))(next(values)) if e.startswith('(') else e.split()
        shades = {'shadeA': region(o.get('shade', '')), 'shadeB': region(o.get('shade2', ''))}
        if 'sides' in o:
            two = {c: [region(e) for e in l] for c, l in o['sides'].items()}; o['first'] = {c: l[0] for c, l in two.items()}
            shades_of[k] = {c: l[0] + [s for s in l[1] if s not in l[0]] for c, l in two.items()}
        try: draw(k, o, r, shades)
        except Exception as e: bad += 1; print(k, repr(e)); raise
    print(len(chosen), 'figures;', bad, 'failed'); sys.exit(1 if bad else 0)
if __name__ == '__main__': main()
