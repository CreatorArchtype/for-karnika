import { useEffect, useRef } from 'react';
import { Photo } from './Photo.jsx';
import { photos } from '../assets/photos/index.js';
import { letter } from '../content.js';

// Everything she needs to read is on this one sheet; the rest of the page follows below.
export function LetterSheet() {
  const heading = useRef(null);
  // Move focus to the letter once it appears, so keyboard and screen-reader users land on it.
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);

  return (
    <article className="letterbox" id="letter" aria-labelledby="letterTitle">
      <div className="body">
        <h1 id="letterTitle" ref={heading} tabIndex={-1}>Karnika, I'm sorry.</h1>
        {letter.map((para) => <p key={para}>{para}</p>)}
        <p className="sign">Amaan<small>I mean every word of this.</small></p>
      </div>
      <Photo
        photo={photos.p3}
        eager
        sizes="(max-width: 860px) min(420px, 86vw), 320px"
        alt="You, standing in a gallery looking at the paintings on the wall"
      />
    </article>
  );
}
