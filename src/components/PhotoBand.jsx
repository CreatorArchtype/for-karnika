import { Photo } from './Photo.jsx';
import { photos } from '../assets/photos/index.js';

export function PhotoBand() {
  return (
    <section className="us" aria-label="A photo of the two of us">
      <Photo photo={photos.p2} sizes="100vw" alt="The two of us sitting side by side at dinner" />
    </section>
  );
}
