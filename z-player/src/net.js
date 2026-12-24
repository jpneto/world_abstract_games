// Two people, two browsers (T42): a direct WebRTC data channel between the
// pages, set up by copying two codes by hand, so no server is needed.
//
//   host:  const h = ZRF.net.host(events);  code = await h.invite();  ...  await h.accept(replyCode)
//   guest: const g = ZRF.net.guest(events); reply = await g.answer(code)
//   both:  .send(object)  .close()
//   events: { open(), message(object), close(reason) }
//
// A code is the WebRTC session description with its network candidates,
// compressed and written in URL-safe base64 after "ZP1.". Candidates are
// gathered in full before the code is shown (no trickling), so one code each
// way is enough. A public STUN server finds each side's address on the
// internet; on the same network the local candidates already work. Networks
// that block direct connections would need a relay (TURN), which is not used.
ZRFModule('net', function (ZRF) {
  'use strict';

  const PREFIX = 'ZP1.';
  const ICE = [{ urls: 'stun:stun.l.google.com:19302' }];
  const GATHER_MS = 4000;

  // --- codes
  const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  async function pipe(bytes, stream) {
    const out = new Blob([bytes]).stream().pipeThrough(stream);
    return new Uint8Array(await new Response(out).arrayBuffer());
  }
  async function encode(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'undefined') return PREFIX + 'j' + b64(raw);
    return PREFIX + 'z' + b64(await pipe(raw, new CompressionStream('deflate-raw')));
  }
  async function decode(code) {
    const s = String(code).replace(/\s+/g, '');
    const at = s.indexOf(PREFIX);
    if (at < 0) throw new Error('this is not a Z-Player connection code (they start with ' + PREFIX + ')');
    const kind = s[at + PREFIX.length], body = s.slice(at + PREFIX.length + 1);
    let bytes;
    try { bytes = unb64(body); } catch (e) { throw new Error('the code is damaged (was it copied whole?)'); }
    if (kind === 'z') {
      try { bytes = await pipe(bytes, new DecompressionStream('deflate-raw')); } catch (e) { throw new Error('the code is damaged (was it copied whole?)'); }
    }
    try { return JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { throw new Error('the code is damaged (was it copied whole?)'); }
  }

  function gathered(pc) {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === 'complete') return resolve();
      const done = () => { clearTimeout(timer); pc.removeEventListener('icegatheringstatechange', check); resolve(); };
      const check = () => { if (pc.iceGatheringState === 'complete') done(); };
      const timer = setTimeout(done, GATHER_MS);
      pc.addEventListener('icegatheringstatechange', check);
    });
  }

  function peer(events) {
    const pc = new RTCPeerConnection({ iceServers: ICE });
    let channel = null, closed = false;
    const api = {
      pc,
      get connected() { return !!channel && channel.readyState === 'open'; },
      send(obj) { if (channel && channel.readyState === 'open') channel.send(JSON.stringify(obj)); },
      close(reason) {
        if (closed) return;
        closed = true;
        try { if (channel) channel.close(); } catch (e) { /* closing anyway */ }
        try { pc.close(); } catch (e) { /* closing anyway */ }
        if (events.close) events.close(reason || 'closed');
      },
    };
    api.attach = (ch) => {
      channel = ch;
      ch.onopen = () => { if (events.open) events.open(); };
      ch.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (err) { return; } if (events.message) events.message(m); };
      ch.onclose = () => api.close('the other player left');
    };
    pc.addEventListener('connectionstatechange', () => {
      if (pc.connectionState === 'failed') api.close('the connection failed (a firewall may block direct connections)');
      if (pc.connectionState === 'disconnected') setTimeout(() => { if (pc.connectionState === 'disconnected') api.close('the connection was lost'); }, 5000);
    });
    return api;
  }

  function host(events) {
    const p = peer(events);
    p.attach(p.pc.createDataChannel('zplayer', { ordered: true }));
    p.invite = async () => {
      await p.pc.setLocalDescription(await p.pc.createOffer());
      await gathered(p.pc);
      return encode({ t: 'offer', sdp: p.pc.localDescription.sdp });
    };
    p.accept = async (code) => {
      const d = await decode(code);
      if (d.t !== 'answer') throw new Error(d.t === 'offer' ? 'this is an invitation; paste the reply that the other player sent back' : 'this is not a reply code');
      await p.pc.setRemoteDescription({ type: 'answer', sdp: d.sdp });
    };
    return p;
  }

  function guest(events) {
    const p = peer(events);
    p.pc.addEventListener('datachannel', (e) => p.attach(e.channel));
    p.answer = async (code) => {
      const d = await decode(code);
      if (d.t !== 'offer') throw new Error(d.t === 'answer' ? 'this is a reply; paste the invitation instead' : 'this is not an invitation code');
      await p.pc.setRemoteDescription({ type: 'offer', sdp: d.sdp });
      await p.pc.setLocalDescription(await p.pc.createAnswer());
      await gathered(p.pc);
      return encode({ t: 'answer', sdp: p.pc.localDescription.sdp });
    };
    return p;
  }

  // A short fingerprint of a text (FNV-1a), to check both have the same rules
  function fingerprint(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(16);
  }

  ZRF.net = { host, guest, encode, decode, fingerprint, PREFIX };
});
