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
        <svg viewBox="0 0 400 300" role="img" aria-label={`${right} of 100 pairs right. Knowing only the topic gets ${base}.`}>
          {tiles.map((i) => (
            <g key={i} transform={`translate(${(i % 10) * 40 + 3} ${Math.floor(i / 10) * 30 + 3})`} className={i < base ? 'both' : i < right ? 'extra' : 'missed'} style={{ transitionDelay: `${Math.abs(i - base) * 6}ms` }}>
              <rect width="34" height="24" rx="5" /><path d="M14 7.5v9l7.5-4.5z" />
            </g>
          ))}
        </svg>
        <div className="read">
          <p className="huge" aria-live="polite"><strong>{right}</strong> times out of 100, it picks the hit</p>
          <ul className="legend">
            <li><i className="both" />{base} you would get from the topic alone, such as music or gaming</li>
            <li><i className="extra" />{right - base} more thanks to my model</li>
            <li><i className="missed" />{100 - right} it gets wrong</li>
          </ul>
          <p>{c.note} This uses {c.videos.toLocaleString('en-US')} videos. Pure guessing would get 50.</p>
        </div>
      </div>
    </div>
  );
}
