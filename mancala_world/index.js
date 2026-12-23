{
  const $ = id => document.getElementById(id), body = document.querySelector('#dataTable tbody');
  const rows = [...body.rows], items = [...document.querySelectorAll('.grp li')], heads = [...document.querySelectorAll('#dataTable th')];
  rows.forEach(r => r.hay = [...r.cells].map(c => c.textContent).join(' ').toLowerCase());
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  rows.forEach(r => r.hay += ' ' + fold(r.hay)); items.forEach(l => l.hay = l.dataset.hay + ' ' + fold(l.dataset.hay));
  function filter() {
    const w = $('q').value.toLowerCase().split(/\s+/).filter(Boolean), cat = $('cat').value;
    const no = w.filter(t => t[0] === '!').map(t => t.slice(1)).filter(Boolean), yes = w.filter(t => !'!<>'.includes(t[0]));
    const gt = w.filter(t => t[0] === '>').map(t => parseInt(t.slice(1))).filter(n => !isNaN(n));
    const lt = w.filter(t => t[0] === '<').map(t => parseInt(t.slice(1))).filter(n => !isNaN(n));
    const ok = (e, y) => yes.every(t => e.hay.includes(t)) && !no.some(t => e.hay.includes(t)) &&
      gt.every(n => y > n) && lt.every(n => y < n) && (!cat || e.dataset.cat.split('|').includes(cat));
    let n = 0, m = 0;
    rows.forEach(r => { r.hidden = !ok(r, parseInt(r.dataset.y)); if (!r.hidden) n++; });
    items.forEach(l => { l.hidden = !ok(l, NaN); if (!l.hidden) m++; });
    document.querySelectorAll('.grp').forEach(g => g.hidden = !g.querySelector('li:not([hidden])'));
    $('others').hidden = !m; $('tw').hidden = !n; $('empty').hidden = n + m > 0;
    $('count').textContent = `${n} of ${rows.length} games, ${m} of ${items.length} other pages`;
    try {
      const u = new URL(location.href), v = $('q').value.trim();
      v ? u.searchParams.set('q', v) : u.searchParams.delete('q');
      cat ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat');
      history.replaceState(null, '', u);
    } catch (e) {}
  }
  let cur = 0, dir = 1;
  function sort(i) {
    dir = i === cur ? -dir : 1; cur = i;
    const v = r => r.cells[i].dataset.s;
    rows.sort((a, b) => !v(a) - !v(b) || dir * v(a).localeCompare(v(b), 'en', {numeric: true}) || a.cells[0].dataset.s.localeCompare(b.cells[0].dataset.s));
    body.append(...rows); mark();
  }
  function mark() { heads.forEach((h, j) => { h.className = j === cur ? (dir > 0 ? 'sorted-asc' : 'sorted-desc') : ''; }); }
  heads.forEach((h, i) => {
    h.addEventListener('click', () => sort(i));
    h.addEventListener('keydown', e => { if (e.key === 'Enter') sort(i); });
  });
  $('q').addEventListener('input', filter); $('cat').addEventListener('change', filter);
  $('clear').addEventListener('click', () => { $('q').value = ''; $('cat').value = ''; filter(); $('q').focus(); });
  const p = new URLSearchParams(location.search);
  $('q').value = p.get('q') || ''; $('cat').value = p.get('cat') || '';
  if ($('cat').selectedIndex < 0) $('cat').value = '';
  mark(); filter();
}
