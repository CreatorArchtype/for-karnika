import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from './icons.jsx';
import { scrollBehavior } from '../scroll.js';

// Floating control: steps down one section at a time, and once the end is
// reached it turns around and takes her back to the top. The ring shows progress.
export function ScrollNav() {
  const [atEnd, setAtEnd] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const y = scrollY;
      if (bar.current) {
        const p = max > 0 ? Math.min(1, y / max) : 1;
        bar.current.style.strokeDashoffset = String(100 - p * 100);
      }
      setAtEnd(y >= max - 24);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    // Photos loading in change the page height.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    update();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = () => {
    const behavior = scrollBehavior();
    if (atEnd) { scrollTo({ top: 0, behavior }); return; }
    const parts = [...document.querySelectorAll('header.hero, main > section')];
    const next = parts.find((el) => el.getBoundingClientRect().top > 12);
    if (next) next.scrollIntoView({ behavior, block: 'start' });
    else scrollTo({ top: document.documentElement.scrollHeight, behavior });
  };

  return (
    <button
      className={`nav ${atEnd ? 'up' : ''}`}
      type="button"
      aria-label={atEnd ? 'Scroll back to the top' : 'Scroll down to the next part'}
      onClick={go}
    >
      <span className="ring" aria-hidden="true">
        <svg viewBox="0 0 36 36">
          <circle className="trk" cx="18" cy="18" r="16" />
          <circle className="bar" ref={bar} cx="18" cy="18" r="16" pathLength="100" />
        </svg>
        <ArrowDown className="arw" size={16} strokeWidth={2.4} />
      </span>
      <span className="txt">{atEnd ? 'Back to top' : 'See more'}</span>
    </button>
  );
}
