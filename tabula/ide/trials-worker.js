// Plays whole games for the Simulate button, with a computer player on every side or with random moves. The page puts the interpreter (T) and
// engine/player.js (P) before this text and starts a few of these workers. Each one plays a game whenever it is asked to.
let session = null, bot = null, weaker = null, quick = null, count = 0, given = null;      // weaker: a second player of the same kind, for games in which the sides have different times
const LONGEST = 2000;                             // moves; a game that is still going then is given up
async function open(m) {
  session = new T.Session(m.source, m.libs, m.game.name); quick = null; given = m;
  if (m.bytes) { bot = await P.Player.open(m.bytes); bot.load(m.game); }
  else try { const p = await P.Player.open(m.quick); if (p.can.trial) { p.load(m.game); quick = p; } } catch { /* then the interpreter plays them */ }      // the default player can play random games much faster
  postMessage({ type: 'ready' });
}
const seed = () => Math.random() * 2 ** 31 | 0;
function play(m) {
  if (quick) try {
    const { plies, moves, result } = quick.trial(seed(), LONGEST), over = result !== null;
    return postMessage({ type: 'game', plies, choices: moves, why: over ? 'end' : plies >= LONGEST ? 'long' : 'stuck', won: over ? result.replace(/[{}]/g, '').split(' ') : [], text: String(++count) + Math.random() });
  } catch { quick = null; }
  if (session.g.setupFn) session.redraw(); else session.go(0);
  let choices = 0, told = performance.now();
  for (;;) {
    const { result } = session.now, plies = session.ply; session.think();
    const why = result !== null ? 'end' : !session.moves.length ? 'stuck' : plies >= LONGEST ? 'long' : null;
    if (why) return postMessage({ type: 'game', plies, choices, why, won: result === null ? [] : result instanceof T.VSet ? T.ordered(result).map(T.text) : [T.text(result)], text: JSON.stringify(session.record()) });
    choices += session.moves.length;
    if (bot) {
      const { draw, moves } = session.record(), move = bot.choose(draw, moves, m.ms, seed());
      if (!session.say(move)) throw new Error(`it answered ${move.slice(0, 60) || 'nothing'}, which is not a legal move`);
    } else session.random();
    if (performance.now() - told > 500) { told = performance.now(); postMessage({ type: 'alive' }); }
  }
}
async function examine(m) {                       // for the button Examine: a game with what the player thought about every move (engine/doctor.js)
  if (m.strong !== undefined && !weaker) { weaker = await P.Player.open(given.bytes); weaker.load(given.game); }
  let told = performance.now(); const game = P.examined(T, session, [bot, weaker], m.ms, m.strong, () => { if (performance.now() - told > 500) { told = performance.now(); postMessage({ type: 'alive' }); } }, LONGEST);
  postMessage({ type: 'game', ...game });
}
onmessage = async ({ data: m }) => { try { if (m.type === 'open') await open(m); else if (m.type === 'examine') await examine(m); else play(m); } catch (e) { postMessage({ type: 'failed', message: e.message }); } };
