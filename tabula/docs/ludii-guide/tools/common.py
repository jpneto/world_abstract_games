# Shared by check.py, figures.py and reference.py: runs Ludii (tools/Tool.java) and puts positions together.
import json, os, re, subprocess, tempfile
GUIDE = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
RUN = os.environ.get('LUDII_RUN', os.path.join(GUIDE, 'tools', 'run.sh'))      # sh run.sh jobs.json answers.json

def run(jobs):
    """Gives a list of jobs to one Java program and returns the list of answers."""
    if not jobs: return []
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, 'jobs.json'), os.path.join(d, 'answers.json')
        with open(a, 'w') as f: json.dump(jobs, f)
        subprocess.run(['sh', RUN, a, b], check=True)
        with open(b) as f: return json.load(f)

def game(name):
    with open(os.path.join(GUIDE, 'games', name + '.lud')) as f: return f.read()

def close(text, i):
    """The position after the bracket that closes the one at text[i]."""
    depth, string = 0, False
    while i < len(text):
        c = text[i]
        if string: string = c != '"'
        elif c == '"': string = True
        elif text.startswith('//', i): i = text.index('\n', i) if '\n' in text[i:] else len(text) - 1
        elif c in '({': depth += 1
        elif c in ')}':
            depth -= 1
            if depth == 0: return i + 1
        i += 1
    raise ValueError('a bracket is not closed: ' + text[:60])

def forms(text):
    """The lists at the top level of a text."""
    out, i = [], 0
    while i < len(text):
        if text.startswith('//', i): i = text.find('\n', i) if '\n' in text[i:] else len(text); continue
        if text[i] == '(': j = close(text, i); out.append(text[i:j]); i = j
        elif text[i].isspace(): i += 1
        else: raise ValueError('not a list: ' + text[i:i + 40])
    return out

def head(form): return re.match(r'\(\s*([^\s(){}]+)', form).group(1)

def defines(text): return '\n'.join(f for f in forms(text) if head(f) == 'define')

def start(text, places):
    """The game with another start: places is {'Disc1': 'A1 B2', ...}, or a text of start rules."""
    if isinstance(places, dict): places = '(start {' + ' '.join('(place "%s" {%s})' % (p, ' '.join('"%s"' % s for s in l.split())) for p, l in places.items() if l) + '})'
    i = text.find('(start ')
    if i >= 0: return text[:i] + places + text[close(text, i):]
    i = text.index('(rules') + 6
    m = re.compile(r'\s*\(meta ').match(text, i)
    if m: i = close(text, text.index('(', i))
    return text[:i] + ' ' + places + text[i:]

def small(board, p1='', p2='', p0='', piece='Disc', players=2, extra='', play='(play (move Add (to (sites Empty))))', end='(end (if (no Moves Next) (result Mover Win)))'):
    """A small game with these pieces on the board."""
    places = ' '.join('(place "%s%d" {%s})' % (piece, n, ' '.join('"%s"' % s for s in l.split())) for n, l in ((1, p1), (2, p2), (0, p0)) if l)
    neutral = '(piece "%s" Neutral)' % piece if p0 else ''
    return f'(game "Small" (players {players}) (equipment {{ (board {board}) (piece "{piece}" Each) {neutral} {extra} }}) (rules {f"(start {{ {places} }})" if places else ""} {play} {end}))'
