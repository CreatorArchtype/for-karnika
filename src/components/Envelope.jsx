export function Envelope({ open, onOpen }) {
  return (
    <div className="stage">
      <div
        className={`env ${open ? 'open' : ''}`}
        id="env"
        role="img"
        aria-label="A red envelope sealed with a wax seal marked K"
      >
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
        <div className="flap" />
        <button className="seal" type="button" aria-label="Break the seal and open the letter" onClick={onOpen}>
          K
        </button>
      </div>
    </div>
  );
}
