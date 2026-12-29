import { useState } from 'react';
import trust from '../data/trust.json';
import { DOTS, dotRank, litDots } from '../lib/demos.ts';

// Order matches the bit order in scripts/export_data.py.
const RULES = [
  { name: 'It is really a dataset', note: 'Not just stored files, or a copy of an AI program' },
  { name: 'It has a description', note: 'Someone wrote down what it is' },
  { name: 'It says who may use it', note: 'This permission is called a license' },
  { name: 'It says where the data came from', note: 'It names its sources' },
  { name: 'It admits its limits', note: 'It says what is missing or unfair in the data' },
];
const cols = 25, dots = Array.from({ length: DOTS }, (_, i) => i);

export default function Trust() {
  const [mask, setMask] = useState(0);
  const { n, top } = trust.combos[mask];
  const lit = litDots(n, trust.total);
  return (
    <div className="trust">
      <div className="rules">
        <p className="count" aria-live="polite"><strong>{n.toLocaleString('en-US')}</strong> of {trust.total.toLocaleString('en-US')} datasets {mask ? 'pass' : 'to choose from'}</p>
        <div role="group" aria-label="What must a dataset have?">
          {RULES.map((r, i) => (
            <button type="button" role="switch" key={r.name} aria-checked={!!(mask >> i & 1)} onClick={() => setMask(mask ^ (1 << i))}>
              <i aria-hidden="true" /><span><b>{r.name}</b><small>{r.note}</small></span>
            </button>
          ))}
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={() => setMask(31)} disabled={mask === 31}>Switch all on</button>
          <button type="button" className="btn quiet" onClick={() => setMask(0)} disabled={!mask}>Clear</button>
        </div>
      </div>
      <figure>
        <svg viewBox={`0 0 ${cols * 20} ${(DOTS / cols) * 20}`} role="img" aria-label={`${lit} of ${DOTS} dots lit. Each dot stands for 10 datasets.`}>
          {dots.map((i) => <circle key={i} cx={(i % cols) * 20 + 10} cy={Math.floor(i / cols) * 20 + 10} r={dotRank(i) < lit ? 7.5 : 3} className={dotRank(i) < lit ? 'on' : ''} />)}
        </svg>
        <figcaption>
          Each dot is 10 datasets. Most downloaded that {mask ? 'pass' : 'are on the list'}:{' '}
          {top.map((t, i) => <span key={t}>{i > 0 && ', '}<a href={`https://huggingface.co/datasets/${t}`}>{t}</a></span>)}.
        </figcaption>
      </figure>
    </div>
  );
}
