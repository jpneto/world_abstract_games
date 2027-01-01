// The game doctor: measures of how good a game is, from games that a computer player played against itself. No dependencies.
// The IDE uses it for the button Examine, and players/doctor.js on the command line.
//
// A game is { players, won, why, turns, draw, moves, strong }:
//   players   their names, the first to move first
//   won       the names of the winners, or [':draw']; empty if the game did not end
//   turns     one for each move: { who, legal, move, chances, games, settled, choices, value, early }
//               who      the index in players of the one who moved
//               legal    how many legal moves there were
//               chances  how likely each player is to win, in the order of players, by the search for this move; null if it said nothing
//               the rest is what the player's estimate() tells about its search (docs/players.md), and may be missing
//               hits, nears, free, worse, clarity: see examined() in engine/player.js
//   draw, moves  the game as text, to play it again
//   strong    in games that test depth: the index of the player who had four times as much time as the others; otherwise undefined
//
// To add a measure, add an entry to MEASURES. of(game) gives its number for one game, or null if it has none there; the doctor takes the mean.
'use strict';

const AHEAD = .1;                                 // a player leads if ahead of all others by this much: with two players, from 55% to 45% on
const NEARLY = .9, FAR_BEHIND = .7, TRAP = .1;    // nearly certain to win; far behind: with less than this part of an even chance (35% with two players); how much worse a trap is than the move played

// Who is ahead before every move. A search of a tenth of a second is noisy, and so are its chances; each is averaged with its neighbours, which
// removes most false lead changes: 1/4, 1/2, 1/4. At both ends the only neighbour counts twice. Where a player said nothing, because only one move was possible, the last chances stay.
function curve(game) {
  if (game.curve) return game.curve; const raw = []; let last = null;
  for (const t of game.turns) raw.push(last = t.chances || last);
  const first = raw.findIndex(x => x); if (first < 0) return game.curve = null;
  for (let i = 0; i < first; i++) raw[i] = raw[first];
  return game.curve = raw.map((x, i) => { const a = raw[i - 1] || raw[i + 1] || x, b = raw[i + 1] || a; return x.map((v, k) => (a[k] + 2 * v + b[k]) / 4); });
}
function leaders(game) {                          // for every position: the player who is clearly ahead or was so last; null before that
  let now = null;
  return (curve(game) || []).map(x => { const top = Math.max(...x), k = x.indexOf(top); if (x.every((v, i) => i === k || top - v >= AHEAD)) now = k; return now; });
}
// The places where the lead goes from one player to another
const changes = game => leaders(game).flatMap((k, i, all) => i && all[i - 1] !== null && k !== all[i - 1] ? [i] : []);
const winner = game => game.won.length === 1 ? game.players.indexOf(game.won[0]) : -1;
const ofWinner = game => { const w = winner(game), c = curve(game); return w < 0 || !c ? null : c.map(x => x[w]); };
const since = (list, ok) => { let i = list.length; while (i > 0 && ok(list[i - 1])) i--; return list.length ? i / list.length : null; };      // from which part of the game on is it always so?
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const every = (game, f) => mean(game.turns.map(f).filter(x => x !== null && x !== undefined && isFinite(x)));
const floorOf = game => { const w = winner(game), c = curve(game); return w < 0 || !c ? null : since(c, x => x.every((v, k) => k === w || x[w] - v >= AHEAD)); };
const THOUGHT = 200;                               // with fewer quick games than this for a move, what the search did is mostly luck
const over = (game, f) => mean(game.turns.filter(t => t.games >= THOUGHT).map(f).filter(x => x !== null && x !== undefined && isFinite(x)));

// kind: 'number'; 'share' for a part of the games, moves or length, shown as a percentage. what: one sentence for people.
const MEASURES = [
  { id: 'drama', group: 'Who is ahead', name: 'Drama: lead changes in a game', kind: 'number', what: 'How often the lead goes from one player to another. It does when another player is clearly ahead, with two players at 55% or more.', of: g => curve(g) ? changes(g).length : null },
  { id: 'dramatic', group: 'Who is ahead', name: 'Games with a lead change', kind: 'share', what: 'The part of the games in which the lead changed at least once.', of: g => curve(g) ? +(changes(g).length > 0) : null },
  { id: 'behind', group: 'Who is ahead', name: 'How far the winner was behind', kind: 'share', what: 'Drama in the sense of Cameron Browne, measured as in Ludii: the gap between the later winner and the player who is ahead, on average over all moves. It is 0 where the winner is ahead.', of: g => { const w = winner(g), c = curve(g); return w < 0 || !c ? null : mean(c.map(x => Math.max(...x) - x[w])); } },
  { id: 'worst', group: 'Who is ahead', name: 'The winner’s worst moment', kind: 'share', what: 'The lowest chance that the later winner had during the game, on average. Low: games are won from bad positions.', of: g => { const c = ofWinner(g); return c && Math.min(...c); } },
  { id: 'comebacks', group: 'Who is ahead', name: 'Comebacks', kind: 'share', what: 'The part of the games won by a player who was once far behind: at 35% or less with two players.', of: g => { const c = ofWinner(g); return c && +(Math.min(...c) <= FAR_BEHIND / g.players.length); } },
  { id: 'floor', group: 'Who is ahead', name: 'Decisive Floor', kind: 'share', what: 'The last moment when the lead was still in doubt, as a part of the game. At 50% there is no more drama from the middle of the game on. A computer can rarely prove that a win is safe, so this is where the winner is clearly ahead and stays so.', of: g => floorOf(g) },
  { id: 'after', group: 'Who is ahead', name: 'Plies after the Decisive Floor', kind: 'number', what: 'Decisiveness: how long the game goes on when the lead is no longer in doubt.', of: g => { const f = floorOf(g); return f === null ? null : (1 - f) * g.turns.length; } },
  { id: 'certain', group: 'Who is ahead', name: 'Nearly certain after', kind: 'share', what: 'The part of the game that is over when the winner reaches 90% and stays there. If this is early, the rest of the game may be dull.', of: g => { const c = ofWinner(g); return c && since(c, x => x >= NEARLY); } },
  { id: 'interaction', group: 'On the board', name: 'Interaction', kind: 'share', what: 'The part of the moves that do something to a piece of another player or land next to one: the next two rows together.', of: g => every(g, t => t.hits === undefined ? null : +(t.hits || t.nears)) },
  { id: 'hits', group: 'On the board', name: 'Moves that capture or flip', kind: 'share', what: 'Also moves that push a piece of another player away or cover it.', of: g => every(g, t => t.hits === undefined ? null : +t.hits) },
  { id: 'nears', group: 'On the board', name: 'Moves that approach', kind: 'share', what: 'A piece lands next to a piece of another player, on a board of squares also diagonally. On a full board this can hardly be avoided.', of: g => every(g, t => t.nears === undefined ? null : +t.nears) },
  { id: 'mobility', group: 'On the board', name: 'Mobility', kind: 'number', digits: 2, what: 'Legal moves for each empty cell. It is 1 in a game like Hex, where a stone goes anywhere, and can be higher where pieces move.', of: g => every(g, t => t.free ? t.legal / t.free : null) },
  { id: 'sharpness', group: 'How good the moves are', name: 'Sharpness', kind: 'share', what: 'The part of the other legal moves that are much worse than the move played: they cost at least 10 points of the chance to win. High: most moves are mistakes.', of: g => every(g, t => t.worse) },
  { id: 'average', group: 'How good the moves are', name: 'Average Clarity', kind: 'share', what: 'By how much the chance to win is better after the best move than after the others, on average. The best move is the one that the player found.', of: g => every(g, t => t.clarity) },
  { id: 'settled', group: 'How good the moves are', name: 'Clarity: time to find the move', kind: 'share', what: 'The part of its thinking after which the player no longer changed its mind. Low: a clear game, where good moves are easy to see.', of: g => over(g, t => t.settled) },
  { id: 'choices', group: 'How good the moves are', name: 'Moves worth a thought', kind: 'number', what: 'Among how many moves the search divided its attention. If all moves look alike it is the number of legal moves; if one stands out, it is close to 1.', of: g => over(g, t => t.choices) },
  { id: 'traps', group: 'How good the moves are', name: 'Traps', kind: 'share', what: 'How often the move that looked best after a tenth of the thinking turned out to be clearly worse than the move played, by 10 points or more.', of: g => over(g, t => t.early && t.value ? +(t.early.move !== t.move && t.value.value - t.early.value >= Math.max(TRAP, 1 / Math.sqrt(t.value.games) + 1 / Math.sqrt(t.early.games))) : null) },
];

// The mean over the games and how far off it may be: { mean, error, n }, with 95% certainty. Null if no game has the measure.
function estimateOf(values) {
  const v = values.filter(x => x !== null && x !== undefined && isFinite(x)), n = v.length; if (!n) return null; const m = mean(v);
  return { mean: m, error: n > 1 ? 1.96 * Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / (n - 1) / n) : Infinity, n };
}
function shareOf(k, n) {                          // Wilson's interval for k of n: { share, low, high, n }; it is also right for 0 of n
  if (!n) return null; const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / 2 / n) / d, e = z / d * Math.sqrt(p * (1 - p) / n + z * z / 4 / n / n);
  return { share: p, low: Math.max(0, c - e), high: Math.min(1, c + e), n };
}

// The whole examination. games: a list as above, with the games that test depth among them
function examine(games) {
  const even = games.filter(g => g.strong === undefined), uneven = games.filter(g => g.strong !== undefined), players = (games[0] || { players: [] }).players, count = players.length;
  const out = { n: even.length, players, balance: [], draws: null, depth: null, trust: null, measures: [], notes: [], best: -1 }; if (!games.length) return out;
  const won = even.filter(g => winner(g) >= 0);
  out.balance = players.map((_, k) => shareOf(won.filter(g => winner(g) === k).length, won.length));      // of the games that one player won
  out.draws = shareOf(even.filter(g => g.won.length !== 1 || winner(g) < 0).length, even.length);
  const tested = uneven.filter(g => winner(g) >= 0); out.depth = shareOf(tested.filter(g => winner(g) === g.strong).length, tested.length);
  // Do the estimates mean anything? The one who is ahead after three quarters of the game should mostly win.
  const late = won.map(g => { const l = leaders(g), k = l[Math.floor(l.length * .75)]; return k === null || k === undefined ? null : +(k === winner(g)); }).filter(x => x !== null);
  out.trust = shareOf(late.reduce((a, b) => a + b, 0), late.length); out.seen = even.filter(g => curve(g)).length;
  const searched = even.flatMap(g => g.turns).filter(t => t.games); out.thin = searched.length ? searched.filter(t => t.games < THOUGHT).length / searched.length : 0;
  out.measures = MEASURES.map(m => ({ ...m, ...(estimateOf(even.map(m.of)) || { mean: null }) }));
  const get = id => out.measures.find(m => m.id === id), pc = x => Math.round(100 * x) + '%', note = (tone, text) => out.notes.push({ tone, text }), fair = 1 / count;
  const enough = even.length >= 10;
  if (!enough) note('wait', 'Fewer than 10 games: too few to judge.');
  if (even.length && !out.seen) note('bad', 'This player does not say who is ahead, so only the results can be judged. The default player does.');
  if (enough) {
    out.balance.forEach((b, k) => { if (b && b.low > fair) note(b.share > fair + .15 ? 'bad' : 'look', `${players[k]}${k ? '' : ', who moves first,'} wins ${pc(b.share)} of the decided games: ${b.share > fair + .15 ? 'a large' : 'an'} advantage.`); });
    if (out.draws.low > .2) note('look', `${pc(out.draws.share)} of the games have no single winner.`);
    if (out.trust && out.trust.n >= 10 && out.trust.low <= fair && out.trust.share < fair + .15) note('bad', `The player ahead after three quarters of the game won only ${pc(out.trust.share)} of the time. Either the game turns suddenly, or this player cannot tell who is ahead. Try more time for each move before you trust the measures.`);
    if (out.thin > .5) note('look', 'There was little time to think, so some measures of the search are missing or rest on few moves. Give more time for each move.');
    const d = get('drama'), c = get('certain'); if (d.mean !== null && d.mean + d.error < .5) note('look', 'Low drama: the lead hardly ever changes.');
    if (c.mean !== null && c.n > 1 && c.mean + c.error < .65) note('look', `The winner is nearly certain after ${pc(c.mean)} of the game: the end may be dull.`);
  }
  if (out.depth && out.depth.n >= 10) { if (out.depth.n >= 20 && out.depth.low <= fair && out.depth.share < fair + .15) note('look', 'Four times as much thinking has not clearly helped. The game may depend on luck, or the player may not understand it.'); else if (out.depth.low > fair) note('good', 'More thinking clearly helps: the game rewards skill.'); }
  if (enough && !out.notes.some(n => n.tone !== 'good')) note('good', 'Nothing looks wrong.');
  // The game with the most lead changes; among equals, the one whose winner was in the deepest trouble
  const rank = g => { const c = ofWinner(g); return changes(g).length + (c ? 1 - Math.min(...c) : 0); }; let top = -1; games.forEach((g, i) => { if (g.strong === undefined && curve(g) && rank(g) > top) { top = rank(g); out.best = i; } });
  return out;
}
const strongIn = (k, players) => k % players;     // who has more time in the k-th game that tests depth: everybody in turn
if (typeof module !== 'undefined') module.exports = { MEASURES, examine, curve, leaders, changes, winner, estimateOf, shareOf, strongIn };
