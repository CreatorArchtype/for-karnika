import { Cross, Heart } from './icons.jsx';
import { wrong, truth } from '../content.js';

function Column({ title, items, icon, className }) {
  return (
    <div className={`col ${className}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((t) => (
          <li key={t}>{icon}<span>{t}</span></li>
        ))}
      </ul>
    </div>
  );
}

export function Owned() {
  return (
    <section className="band" aria-labelledby="owned">
      <div className="wrap">
        <h2 id="owned">What I got wrong, and what is still true</h2>
        <div className="cols">
          <Column title="Where I went wrong" items={wrong} icon={<Cross />} className="wrongc" />
          <Column title="What has never changed" items={truth} icon={<Heart />} className="truec" />
        </div>
      </div>
    </section>
  );
}
