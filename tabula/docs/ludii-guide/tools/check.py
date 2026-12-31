# Runs every example of the guide through Ludii:  python3 tools/check.py [chapter ...]
#   script, shortscript   a complete game: compiled and played at random
#   clauses[board]        parts of a game: the rest is added
#   moves[board]          rules for play, the same way
#   evals[position]       expressions with their results
#   excerpt{file}         part of a file of the guide
#   broken{message}       must be refused, and the message must contain these words
import glob, os, re, sys
FILL = '--fill' in sys.argv; sys.argv = [a for a in sys.argv if a != '--fill']      # writes the answers where the guide has => ?
from common import *
from positions import positions
EQUIPMENT = 'board mancalaBoard boardless surakartaBoard piece hand dice regions map deck dominoes tile'.split()
BOARDS = 'board mancalaBoard boardless surakartaBoard'.split()
MOVES = 'move forEach if or and do priority append'.split()
STEP = '(piece "Disc" Each (move Step All (to if:(is Empty (to)))))'

def frame(text, option):
    """Adds what is missing around parts of a game. The option has parts that the text leaves out."""
    given = {}
    for f in forms(text): given.setdefault(head(f), []).append(f)
    if 'game' in given: return text
    more = {}
    for f in forms(option or ''): more.setdefault(head(f), []).append(f)
    for k, l in more.items(): given[k] = l + given[k] if k == 'define' and k in given else given.get(k, l)
    have = lambda k, other: '\n'.join(given.get(k, [other]))
    moves = [f for k in MOVES for f in given.get(k, [])]
    pieces = given.get('piece', [] if 'play' in given or moves else [STEP]) or ['(piece "Disc" Each)']
    walkers = [p for p in pieces if p.count('(') > 1 or p.count('"') > 2]
    if 'equipment' in given: equipment = given['equipment'][0]
    else:
        items = [] if any(k in given for k in BOARDS) else ['(board (square 8))']
        items += [f for k in EQUIPMENT if k != 'piece' for f in given.get(k, [])] + pieces
        equipment = '(equipment {' + '\n'.join(items) + '})'
    if 'start' in given: begin = given['start'][0]
    elif walkers and ' Each' in walkers[0]:
        n = re.search(r'"(.*?)"', walkers[0]).group(1); own = any(k in given for k in BOARDS)
        begin = f'(start {{(place "{n}1" {0 if own else "(sites Bottom)"}) (place "{n}2" {1 if own else "(sites Top)"})}})'
    else: begin = ''
    play = given['play'][0] if 'play' in given else '(play %s)' % moves[0] if moves else '(play (forEach Piece))' if walkers else '(play (move Add (to (sites Empty))))'
    if 'phase' in given: play = 'phases:{' + '\n'.join(given['phase']) + '}'
    rules = have('rules', f"(rules {have('meta', '')} {begin} {play} {have('end', '(end (if (no Moves Next) (result Mover Win)))')})")
    rest = '\n'.join(f for k in ('option', 'rulesets', 'metadata') for f in given.get(k, []))
    return have('define', '') + f"\n(game \"Frame\" {have('players', '(players 2)')} {have('mode', '')} {equipment} {rules})\n" + rest

BLOCK = re.compile(r'\\begin\{(script|shortscript|clauses|moves|evals|excerpt|broken)\}(?:\[(.*?)\])?(?:\{(.*?)\})?\n(.*?)\\end\{\1\}', re.S)
def flat(s): return re.sub(r'\s+', ' ', re.sub(r'//[^\n]*', '', s)).strip()

def main():
    jobs, count = [], {}
    for f in sorted(glob.glob(os.path.join(GUIDE, 'chapters', '*.tex'))):
        name = os.path.basename(f)[:-4]
        if len(sys.argv) > 1 and not any(name.startswith(a) for a in sys.argv[1:]): continue
        text = open(f).read()
        for m in BLOCK.finditer(text):
            kind, option, arg, body = m.groups(); where = f'{name}:{text[:m.start()].count(chr(10)) + 1} {kind}'; count[kind] = count.get(kind, 0) + 1
            try:
                if kind in ('script', 'shortscript'): jobs.append((where, dict(op='check', lud=body, games=5, max=120), None))
                elif kind in ('clauses', 'moves'): jobs.append((where, dict(op='check', lud=frame(body, option), games=4, max=80), None))
                elif kind == 'excerpt':
                    if flat(body) not in flat(open(os.path.join(GUIDE, arg)).read()): print(where, 'IS NOT IN', arg); sys.exitcode = 1
                elif kind == 'broken': 
                    try: whole = frame(body, option)
                    except ValueError: whole = body              # a bracket is missing
                    jobs.append((where, dict(op='check', lud=whole, games=3, max=60), ('broken', arg)))
                elif kind == 'evals':
                    p = positions[option or 'empty']; pairs = re.findall(r'(.*?)\n=> ?([^\n]*(?:\n   [^\n]*)*)\n', body, re.S)
                    jobs.append((where, dict(op='eval', exprs=[a.strip() for a, _ in pairs], **p), ('evals', [flat(b) for _, b in pairs])))
            except Exception as e: print(where, 'FAILED', e); sys.exitcode = 1
    if len(sys.argv) < 2:                                       # all files of games/, and every item of their options
        for f in sorted(glob.glob(os.path.join(GUIDE, 'games', '*.lud'))):
            text = open(f).read(); name = os.path.basename(f); jobs.append((name, dict(op='check', lud=text, games=5, max=100), None))
            for o in forms(text):
                if head(o) != 'option': continue
                for i in re.findall(r'\(item "([^"]*)"', o): jobs.append((name + ' ' + i, dict(op='check', lud=text, games=2, max=60, options=[re.search(r'"([^"]*)"', o).group(1) + '/' + i]), None))
    bad = 0; fill = {}
    for (where, job, want), r in zip(jobs, run([j for _, j, _ in jobs])):
        error = (r.get('error', '') + ' ' + r.get('noise', '')) if 'error' in r else None
        if want and want[0] == 'broken':
            if error is None or want[1] not in flat(error): bad += 1; print(where, 'WAS NOT REFUSED WITH', want[1], '\n   ', (error or 'accepted')[:600])
        elif error is not None: bad += 1; print(where, 'ERROR', error[:500], r.get('trace', '')[:200] if len(error) < 20 else '')
        elif want:
            for e, w, v in zip(job['exprs'], want[1], r['values']):
                if w == '?' and FILL: fill.setdefault(where.split(':')[0], []).append((e, v))
                elif w != v: bad += 1; print(where, e, '\n    guide:', w, '\n    ludii:', v)
        elif r.get('plies', 1) == 0: bad += 1; print(where, 'NO MOVE CAN BE PLAYED')
    for name, l in fill.items():
        f = os.path.join(GUIDE, 'chapters', name + '.tex'); text = open(f).read()
        for e, v in l: assert e + '\n=> ?' in text, e; text = text.replace(e + '\n=> ?', e + '\n=> ' + v, 1); print(e, '=>', v)
        open(f, 'w').write(text)
    print(count, 'examples;', bad, 'wrong'); sys.exit(1 if bad or getattr(sys, 'exitcode', 0) else 0)
if __name__ == '__main__': main()
