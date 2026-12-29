import { useState } from 'react';
import { countries } from '../data/countries.ts';

const tiles = Array.from({ length: 100 }, (_, i) => i);

export default function Youtube() {
  const [at, setAt] = useState(0);
  const c = countries[at];
  const right = Math.round(c.model * 100), base = Math.round(c.base * 100);
  return (
    <div className="tube">
      <div className="opts" role="group" aria-label="Country">
        {countries.map((k, i) => <button type="button" key={k.name} aria-pressed={i === at} onClick={() => setAt(i)}>{k.name}</button>)}
      </div>
      <div className="split">
        <svg viewBox="0 0 400 300" role="img" aria-label={`${right} of 100 pairs right. Knowing only the category gets ${base}.`}>
          {tiles.map((i) => (
            <g key={i} transform={`translate(${(i % 10) * 40 + 3} ${Math.floor(i / 10) * 30 + 3})`} className={i < base ? 'both' : i < right ? 'extra' : 'missed'} style={{ transitionDelay: `${Math.abs(i - base) * 6}ms` }}>
              <rect width="34" height="24" rx="5" /><path d="M14 7.5v9l7.5-4.5z" />
            </g>
          ))}
        </svg>
        <div className="read">
          <p className="huge" aria-live="polite"><strong>{right}</strong> of 100 pairs right</p>
          <ul className="legend">
            <li><i className="both" />{base} from knowing the category alone</li>
            <li><i className="extra" />{right - base} more from my model</li>
            <li><i className="missed" />{100 - right} missed</li>
          </ul>
          <p>{c.note} Built from {c.videos.toLocaleString('en-US')} videos. Guessing would get 50.</p>
        </div>
      </div>
    </div>
  );
}
