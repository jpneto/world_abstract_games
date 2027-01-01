"""Puts the interpreter, the libraries, the games, the default computer player and the Reference into one page.

Run  python3 ide/build.py  after any change; it writes tabula-ide.html beside the folders.
Every .tbl file in games/<folder>/ and examples/ gets a place in the menu, under its folder.
Its title is the comment on its first line."""
import base64, json, os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
get = lambda *p: open(os.path.join(root, *p), encoding='utf-8').read()
scripts = lambda *p: sorted(f[:-4] for f in os.listdir(os.path.join(root, *p)) if f.endswith('.tbl'))

# The folders in the order of the menu. A new folder comes after these, under its own name.
menu = {'lines': 'Lines', 'connection': 'Connection', 'territory': 'Territory', 'movement': 'Movement and capture', 'stacks': 'Stacks', 'three-players': 'Three players'}
START = 'hex-11'                  # the game that is open at first

def title(name, text):
    first = re.match(r';+\s*(\S.*)', text)
    return first[1].strip() if first else name.replace('-', ' ').capitalize()

def group(label, *folder):        # library: may other scripts use this game by name?
    items = [{'group': label, 'name': n, 'title': title(n, get(*folder, n + '.tbl')), 'text': get(*folder, n + '.tbl'), 'library': folder[0] == 'games'} for n in scripts(*folder)]
    for i in items:
        if i['library'] and not re.search(r'^\(game ' + re.escape(i['name']) + r'\s', i['text'], re.M): print(f"warning: {'/'.join(folder)}/{i['name']}.tbl has no (game {i['name']} ...)")
    return sorted(items, key=lambda i: i['title'].lower())

folders = [d for d in sorted(os.listdir(os.path.join(root, 'games'))) if os.path.isdir(os.path.join(root, 'games', d)) and scripts('games', d)]
folders.sort(key=lambda d: list(menu).index(d) if d in menu else len(menu))
examples = [i for d in folders for i in group(menu.get(d, d.replace('-', ' ').capitalize()), 'games', d)] + group('Variations and boards', 'examples')
names = [i['name'] for i in examples]
twice = {n for n in names if names.count(n) > 1}
if twice: raise SystemExit(f'two files have the same name: {", ".join(sorted(twice))}')

def reference():                  # docs/reference.txt: "# section | intro", "@ syntax", text, and example lines marked > = ! + *
    out = []
    for line in get('docs', 'reference.txt').split('\n'):
        tag, rest = line[:2], line[2:]
        if tag == '# ': name, intro = rest.split(' | '); out.append({'name': name, 'intro': intro, 'items': []})
        elif tag == '@ ': out[-1]['items'].append({'syntax': rest, 'text': '', 'code': []})
        elif tag in ('> ', '! ', '+ ', '* '): out[-1]['items'][-1]['code'].append([rest])
        elif tag == '= ': out[-1]['items'][-1]['code'][-1].append(rest)
        elif line: out[-1]['items'][-1]['text'] += line
    return out
blank = '''(game my-game
  (def board-size 5)
  (board square (rect board-size board-size))
  (use lines)
  (state (at (square sites)) empty)
  (move (place me empties))
  (end (cond ((line? me 4) me)
             ((null? empties) :draw))))
'''
data = {'libs': [[get('lib', n + '.tbl'), n] for n in ('prelude', 'boards', 'modules', 'mutators')], 'examples': examples, 'start': START, 'reference': reference(), 'blank': blank}
with open(os.path.join(root, 'players', 'general.wasm'), 'rb') as f: data['player'] = base64.b64encode(f.read()).decode()      # plays any game
page = get('ide', 'index.html').replace('/*DATA*/', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')).replace('/*ENGINE*/', get('engine', 'tabula.js').replace('</script', '<\\/script')).replace('/*DOCTOR*/', get('engine', 'doctor.js').replace('</script', '<\\/script')).replace('/*TRIALS*/', get('ide', 'trials-worker.js')).replace('/*PLAYER*/', (get('engine', 'player.js') + get('ide', 'player-worker.js')).replace('</script', '<\\/script'))
with open(os.path.join(root, 'tabula-ide.html'), 'w', encoding='utf-8') as f: f.write(page)
print(f'tabula-ide.html: {len(page)} characters, {len(examples)} scripts in the menu')
