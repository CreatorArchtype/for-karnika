// The big envelope seen from the back: flap, wax seal, and her name on the pocket.
export function Envelope({ opened, onOpen, withSound }) {
  return (
    <div className={`envwrap ${opened ? 'opened' : ''}`} aria-hidden={opened}>
      <div className={`env ${opened ? 'open' : ''}`}>
        <div className="back" />
        <div className="paper" aria-hidden="true">
          <b>Karnika,</b>
          <i>You were never an option.</i>
          <span />
          <span />
          <span />
        </div>
        <div className="front" />
        <div className="fold" />
        <p className="addr" aria-hidden="true"><b>For Karnika</b><span>from Amaan</span></p>
        <div className="flap" />
        <button
          className="seal"
          type="button"
          onClick={onOpen}
          tabIndex={opened ? -1 : 0}
          aria-label={withSound ? 'Open the letter. Music will start playing.' : 'Open the letter'}
          autoFocus
        >
          K
        </button>
      </div>
      <p className="hint">
        {withSound && (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </svg>
        )}
        {withSound ? 'Turn your sound on, then press the seal.' : 'Press the seal to open it.'}
      </p>
    </div>
  );
}
