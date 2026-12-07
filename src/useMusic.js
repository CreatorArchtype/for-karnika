import { useCallback, useEffect, useRef, useState } from 'react';

const TARGET_VOLUME = 0.85;
const FADE_SECONDS = 2.2;
const LOOKAHEAD = 20; // seconds of audio kept scheduled ahead

// Plays the lossless WAV pieces back to back through Web Audio, sample-accurate,
// so the joins are silent and the song loops without a gap. Pieces are fetched
// in order as soon as the page opens, so the first one is ready by the time she
// presses the seal. play() must run inside that click: browsers allow sound only then.
export function useMusic(parts) {
  const st = useRef({ raw: [], decoding: [], buffers: [], ctx: null, gain: null, next: 0, idx: 0, timer: 0 });
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const getRaw = useCallback((i) => {
    const s = st.current;
    if (!s.raw[i]) s.raw[i] = fetch(parts[i]).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
    return s.raw[i];
  }, [parts]);

  // Fetch every piece in order while she is looking at the envelope.
  useEffect(() => {
    let stop = false;
    (async () => {
      for (let i = 0; i < parts.length && !stop; i++) {
        try { await getRaw(i); } catch { return; }
      }
    })();
    const s = st.current;
    return () => {
      stop = true;
      clearInterval(s.timer);
      s.ctx?.close();
    };
  }, [parts, getRaw]);

  const tick = useCallback(() => {
    const s = st.current;
    const { ctx } = s;
    if (!ctx || !parts.length) return;
    while (s.next - ctx.currentTime < LOOKAHEAD) {
      const i = s.idx % parts.length;
      const buf = s.buffers[i];
      if (!buf) { decode(i); return; } // eslint-disable-line no-use-before-define
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(s.gain);
      const at = Math.max(s.next, ctx.currentTime + 0.05);
      src.start(at);
      s.next = at + buf.duration;
      s.idx += 1;
      decode((i + 1) % parts.length); // eslint-disable-line no-use-before-define
    }
  }, [parts]);

  const decode = useCallback((i) => {
    const s = st.current;
    if (s.buffers[i] || s.decoding[i]) return;
    s.decoding[i] = getRaw(i)
      .then((bytes) => s.ctx.decodeAudioData(bytes))
      .then((buf) => { s.buffers[i] = buf; tick(); })
      .catch(() => { s.decoding[i] = null; });
  }, [getRaw, tick]);

  const play = useCallback(() => {
    const s = st.current;
    if (!parts.length) return;
    if (s.ctx) { s.ctx.resume(); return; }
    // Let iPhones play through the silent switch, like a music app.
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* not supported */ }
    let ctx;
    try { ctx = new AudioContext({ sampleRate: 48000, latencyHint: 'playback' }); } catch { ctx = new AudioContext(); }
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(TARGET_VOLUME, ctx.currentTime + FADE_SECONDS);
    gain.connect(ctx.destination);
    Object.assign(s, { ctx, gain, next: 0, idx: 0 });
    ctx.onstatechange = () => setPlaying(ctx.state === 'running');
    ctx.resume().catch(() => {});
    setPlaying(ctx.state === 'running');
    setStarted(true);
    decode(0);
    s.timer = setInterval(tick, 1000);
  }, [parts, decode, tick]);

  const toggle = useCallback(() => {
    const { ctx } = st.current;
    if (!ctx) { play(); return; }
    if (ctx.state === 'running') ctx.suspend();
    else ctx.resume();
  }, [play]);

  return { available: parts.length > 0, started, playing, play, toggle };
}
