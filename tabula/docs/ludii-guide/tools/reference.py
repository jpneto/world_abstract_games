# Writes the tables of the appendices from reference.txt and defines.txt, after running every example through Ludii.
import os, re, sys
from common import *
from check import frame
STACK = '(piece "Disc" Each) (piece "Disc" Neutral) '
def whole(kind, e, extra):
    """A game around an example."""
    if extra == 'TRACK': extra = '(board (square 5) (track "Track" "0,E,N1,W" loop:True))'
    if extra.startswith('(then'): return frame(f'(play (move Add (to (sites Empty)) {extra})) (end (if (= {e} 3) (result Mover Win)))', '')
    walk = '(piece "Disc" Each (move Step (to if:(is Empty (to)))))'
    begin = '(start {(place "Disc1" (sites Bottom)) (place "Disc2" (sites Top))})'
    if kind == 'setup': return frame('(start (place "X" 0))' + (extra or walk), '').replace('(start (place "X" 0))', e)
    if kind == 'board': return frame(e, '(piece "Disc" Each)').replace('(equipment {', '(equipment {' + e + ' ', 1).replace('(board (square 8))', '')
    if kind == 'top': return frame(e, '')
    if kind in ('end', 'phase', 'meta', 'start'): return frame(e + extra, '(piece "Disc" Each)' if kind != 'start' else '(piece "Disc" Each (move Step (to if:(is Empty (to)))))')
    if kind == 'item': return frame(e + ('' if e.startswith(('(piece "Disc"', '(tile')) else ' (piece "Disc" Each)'), '(board (square 4))' if 'pair' in e else '')
    if kind == 'srule': return frame(f'(start {{{e}}}) (piece "Disc" Each) (board (square 5)) (play (move Add (to (sites Empty))))' + (' (hand Each)' if 'Hand' in e else '') + (' (players 4)' if 'Team' in e else ''), '').replace('(board (square 5))', '(board (square 5) (track "Track" "0,E,N1,W" loop:True))' if 'Track' in e else '(board (square 5))')
    if kind == 'play': return frame(f'(play {e})' + begin + walk + '(board (square 5))' + ('(dice d:6 num:1)' if extra == 'DICE' else ''), '')
    if kind == 'eff': return frame(f'(play (move Add (piece (id "Disc" Mover)) (to (sites Empty)) (then {e})))' + STACK + '(board (square 5) (track "Track" "0,E,N1,W" loop:True))', '')
    test = {'q': f'{e}', 'n': f'(= {e} 3)', 'l': f'(> (size Array {e}) 50)', 'r': f'(> (count Sites in:{e}) 90)', 'd': f'(= (count Sites in:(sites Direction from:(last To) {e})) 90)'}[kind]
    board = '' if 'board' in extra or 'Side' not in e else '(board (hex 4))'
    return frame(f'(play (move Add (piece (id "Disc" Mover)) (to (sites Empty)))) (end (if {test} (result Mover Win))) (piece "Disc" Each (move Step (to if:(is Empty (to))))) {extra} {board}' + ('(hand Each)' if 'handSite' in e else ''), '(players {(player N) (player S)})')

def table(name):
    """Runs the examples of tools/name.txt and writes generated/name.tex. Returns how many were wrong."""
    out, jobs, where, bad = [], [], [], 0
    for line in open(os.path.join(GUIDE, 'tools', name + '.txt')):
        line = line.rstrip('\n')
        if not line or line[0] == '#': continue
        if line.startswith('== '): out.append(('head', line[3:])); continue
        kind, e, text = line.split(' | ', 2); text, _, extra = text.partition(' :: ')
        jobs.append(dict(op='check', lud=whole(kind, e, extra), games=2, max=30)); where.append(e); out.append((e, text))
    for e, r, j in zip(where, run(jobs), jobs):
        if 'error' in r: bad += 1; print(e, '\n   ', (r['error'] + ' ' + r.get('trace', ''))[:400], '\n', j['lud'] if '-v' in sys.argv else '')
    print(len(jobs), 'examples in', name + ';', bad, 'wrong')
    tex = ['% made by tools/reference.py']
    for e, text in out:
        if e == 'head': tex.append(('\\end{longtable}\n' if len(tex) > 1 else '') + f'\\Needspace{{9\\baselineskip}}\\section*{{{text}}}\n\\begin{{longtable}}{{@{{}}>{{\\raggedright\\arraybackslash}}p{{.54\\linewidth}}>{{\\raggedright\\arraybackslash}}p{{.42\\linewidth}}@{{}}}}')
        else:
            code = re.sub(r'([{}#%&_$])', r'\\\1', e).replace('^', '\\^{}').replace('"', '\\textquotedbl{}')
            tex.append(f'\\footnotesize\\ttfamily\\hangindent=1em\\hangafter=1 {code} & \\small {text}\\\\[2pt]')
    with open(os.path.join(GUIDE, 'generated', name + '.tex'), 'w') as f: f.write('\n'.join(tex + ['\\end{longtable}']) + '\n')
    return bad

if __name__ == '__main__': sys.exit(1 if table('reference') + table('defines') else 0)
