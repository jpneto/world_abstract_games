// The page puts engine/player.js before this text and runs both in a Web Worker, one for each seat: the player thinks here,
// so the page stays free, and the page ends the worker if the player takes too long.
let player = null, note = '';
const ready = {};                                 // open: a promise that the player is there, or the reason why not
async function answer(m) {
  if (m.type === 'open') {
    ready.open = Player.open(m.bytes, { report: line => { note = line.slice(0, 200); postMessage({ type: 'note', turn: m.turn, note }); } }).then(p => { player = p; if (m.game) p.load(m.game); return p; });
    const p = await ready.open; return postMessage({ type: 'info', info: p.info });
  }
  await ready.open; note = '';
  const move = player.choose(m.draw, m.moves, m.ms, m.seed), said = note;
  postMessage({ type: 'move', turn: m.turn, move, note: said, legal: m.check && player.can.legal ? player.legal(m.draw, m.moves) : null });
}
onmessage = ({ data: m }) => answer(m).catch(e => postMessage({ type: 'failed', turn: m.turn, message: e.message, gaveUp: e instanceof PlayerError }));
