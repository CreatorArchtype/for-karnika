export function MusicButton({ playing, onToggle }) {
  return (
    <button className="music" type="button" onClick={onToggle} aria-pressed={playing}
      aria-label={playing ? 'Pause the music' : 'Play the music'}>
      <span className="ic" aria-hidden="true">
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
        )}
      </span>
      <span className="txt">{playing ? 'Pause music' : 'Play music'}</span>
    </button>
  );
}
