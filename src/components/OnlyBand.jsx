import { Photo } from './Photo.jsx';
import { photos } from '../assets/photos/index.js';

export function OnlyBand() {
  return (
    <section className="band only" aria-label="The one thing I need you to know">
      <div className="wrap">
        <Photo
          photo={photos.p1}
          sizes="(max-width: 860px) min(520px, 92vw), 440px"
          alt="Our hands, held tightly together"
        />
        <div>
          <p>You are not an option to me. You are the only one who mattered, at that point and now.</p>
          <p>Please don't ever say that about yourself again.</p>
        </div>
      </div>
    </section>
  );
}
