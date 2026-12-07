import { useState } from 'react';
import { Envelope } from './Envelope.jsx';
import { ArrowDown } from './icons.jsx';
import { scrollToId } from '../scroll.js';

export function Hero() {
  const [open, setOpen] = useState(false);

  const handleButton = () => {
    if (!open) setOpen(true);
    else scrollToId('letter');
  };

  return (
    <header className="band hero">
      <div className="wrap">
        <div>
          <h1>Karnika, I'm sorry.</h1>
          <p className="lede">It is nothing like that. There is something I need you to read.</p>
          <button className="btn" type="button" aria-controls="env" aria-expanded={open} onClick={handleButton}>
            <span>{open ? 'Read the letter' : 'Open the letter'}</span>
            <ArrowDown size={18} />
          </button>
          <p className="hint">Or press the seal.</p>
        </div>
        <Envelope open={open} onOpen={() => setOpen(true)} />
      </div>
    </header>
  );
}
