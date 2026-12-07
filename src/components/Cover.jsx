import { useEffect, useState } from 'react';
import { Envelope } from './Envelope.jsx';
import { LetterSheet } from './LetterSheet.jsx';
import { reducedMotion } from '../scroll.js';

// sealed -> opening (flap lifts, paper rises) -> open (envelope sinks away, letter comes up)
export function Cover({ onOpen, onRevealed, withSound }) {
  const [phase, setPhase] = useState('sealed');
  const [envelopeGone, setEnvelopeGone] = useState(false);

  const open = () => {
    if (phase !== 'sealed') return;
    onOpen(); // starts the music inside the click, which browsers require
    setPhase('opening');
  };

  useEffect(() => {
    if (phase === 'opening') {
      const t = setTimeout(() => setPhase('open'), reducedMotion() ? 200 : 1350);
      return () => clearTimeout(t);
    }
    if (phase === 'open') {
      onRevealed();
      const t = setTimeout(() => setEnvelopeGone(true), 900);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase, onRevealed]);

  return (
    <section className={`cover ${phase === 'open' ? 'is-open' : ''}`} aria-label="A letter for Karnika">
      {!envelopeGone && <Envelope opened={phase !== 'sealed'} onOpen={open} withSound={withSound} />}
      {phase === 'open' && <LetterSheet />}
    </section>
  );
}
