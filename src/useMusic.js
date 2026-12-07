import { useCallback, useEffect, useRef, useState } from 'react';
import { reducedMotion } from './scroll.js';

const TARGET_VOLUME = 0.85;

// Owns one looping audio element. play() must be called from a click,
// because browsers only allow sound after the person interacts with the page.
export function useMusic(url) {
  const audio = useRef(null);
  const fade = useRef(0);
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
      cancelAnimationFrame(fade.current);
      a.pause();
      a.removeEventListener('playing', on);
      a.removeEventListener('pause', off);
      audio.current = null;
    };
  }, [url]);

  const fadeIn = (a) => {
    cancelAnimationFrame(fade.current);
    if (reducedMotion()) { a.volume = TARGET_VOLUME; return; }
    const from = a.volume;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 2200);
      a.volume = from + (TARGET_VOLUME - from) * k;
      if (k < 1) fade.current = requestAnimationFrame(step);
    };
    fade.current = requestAnimationFrame(step);
  };

  const play = useCallback(async () => {
    const a = audio.current;
    if (!a) return;
    try {
      a.volume = 0;
      await a.play();
      fadeIn(a);
    } catch {
      // Playback refused (blocked frame, low-power mode): the button lets her try again.
    }
    setStarted(true);
  }, []);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) play();
    else { cancelAnimationFrame(fade.current); a.pause(); }
  }, [play]);

  return { available: Boolean(url), started, playing, play, toggle };
}
