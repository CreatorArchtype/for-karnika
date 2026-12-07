import { useEffect, useRef, useState } from 'react';

// Responsive photo: the browser picks the right WebP size from srcSet, a tiny
// blurred preview fills the box at once, and the real image fades in over it.
export function Photo({ photo, alt, sizes, eager = false, className = '' }) {
  const img = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // An image served from cache can finish before React attaches onLoad.
  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth) setLoaded(true);
  }, []);

  return (
    <figure
      className={`photo ph ${loaded ? 'is-loaded' : ''} ${className}`}
      style={{ backgroundImage: `url("${photo.lqip}")` }}
    >
      <img
        ref={img}
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </figure>
  );
}
