import { useCallback, useEffect, useRef, useState } from 'react';
import { reducedMotion } from './scroll.js';

const TARGET_VOLUME = 0.85;
const FADE_MS = 2200;

// Exactly one looping audio element for the whole page, so the song can never
// play twice or overlap itself. It streams the lossless WAV, starting as soon as
// the first bytes arrive. play() must run inside the seal's click: browsers only
// allow sound after the person interacts with the page.
export function useMusic(url) {
  const audio = useRef(null);
  const fade = useRef(0);
  const startedOnce = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!url) return undefined;
    const a = new Audio();
    a.src = url;
    a.loop = true;
    a.preload = 'auto';
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    a.addEventListener('playing', on);
    a.addEventListener('pause', off);
    audio.current = a;
    return () => {
      clearInterval(fade.current);
      a.removeEventListener('playing', on);
      a.removeEventListener('pause', off);
      a.pause();
      a.removeAttribute('src');
      a.load();
      audio.current = null;
    };
  }, [url]);

  // Fade in on the first start only, on a timer so it also finishes if the tab
  // goes to the background. iPhones ignore volume; the song starts at full level there.
  const fadeIn = (a) => {
    clearInterval(fade.current);
    if (reducedMotion()) { a.volume = TARGET_VOLUME; return; }
    const t0 = performance.now();
    fade.current = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / FADE_MS);
      a.volume = TARGET_VOLUME * k;
      if (k >= 1) clearInterval(fade.current);
    }, 50);
  };

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) { setStarted(true); return; } // already playing: never start a second copy
    const first = !startedOnce.current;
    startedOnce.current = true;
    setStarted(true);
    a.volume = first ? 0 : TARGET_VOLUME;
    a.play().then(() => { if (first) fadeIn(a); }).catch(() => {
      // Refused (e.g. low-power mode); the music button lets her start it.
      clearInterval(fade.current);
      a.volume = TARGET_VOLUME;
      startedOnce.current = false;
    });
  }, []);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) play();
    else { clearInterval(fade.current); a.volume = TARGET_VOLUME; a.pause(); }
  }, [play]);

  return { available: Boolean(url), started, playing, play, toggle };
}
