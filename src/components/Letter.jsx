import { Photo } from './Photo.jsx';
import { photos } from '../assets/photos/index.js';
import { letter } from '../content.js';

export function Letter() {
  return (
    <section className="band letter" id="letter" aria-labelledby="letterTitle">
      <div className="wrap">
        <h2 id="letterTitle" className="sr">The letter</h2>
        <article className="sheet">
          <p className="to">Karnika,</p>
          {letter.map((para) => <p key={para}>{para}</p>)}
          <p className="sign">Amaan<small>I mean every word of this.</small></p>
        </article>
        <Photo
          photo={photos.p3}
          eager
          sizes="(max-width: 860px) min(520px, 92vw), 440px"
          alt="You, standing in a gallery looking at the paintings on the wall"
        />
      </div>
    </section>
  );
}
