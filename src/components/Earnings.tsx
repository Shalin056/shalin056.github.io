import { useEffect, useRef, useState } from 'react';
import data from '../data/calls.json';
import { beat, modelSays, type Call } from '../lib/demos.ts';

const calls = data.calls as Call[];
const TOP = Math.max(...calls.map((c) => Math.abs(c.move)));
const signed = (n: number) => `${n > 0 ? '+' : '−'}${Math.abs(n)}%`;

export default function Earnings() {
  const [guesses, setGuesses] = useState<boolean[]>([]);
  const [at, setAt] = useState(0);
  const nextRef = useRef<HTMLButtonElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const over = at === calls.length;
  const c = calls[Math.min(at, calls.length - 1)];
  const revealed = guesses.length > at;
  const you = guesses.filter((g, i) => g === beat(calls[i])).length;
  const model = guesses.filter((_, i) => modelSays(calls[i]) === beat(calls[i])).length;

  useEffect(() => { if (revealed) nextRef.current?.focus({ preventScroll: true }); }, [revealed]);
  useEffect(() => { if (moved.current) headRef.current?.focus({ preventScroll: true }); moved.current = false; }, [at]);
  const go = (n: number) => { moved.current = true; setAt(n); };

  return (
    <div className="earn">
      <div className="call">
        {over ? (
          <>
            <h4 ref={headRef} tabIndex={-1}>You got {you} of {calls.length}. The model got {model}.</h4>
            <p>With only seven, luck decides most of it. Over all {data.total.toLocaleString('en-US')} calls I tested, the model was right {data.modelRight}% of the time. Always guessing “better” gets {data.alwaysUp}%.</p>
            <p>The edge is small but real, and I would rather tell you that than oversell it.</p>
            <div className="row">
              <button type="button" className="btn" onClick={() => { setGuesses([]); go(0); }}>Play again</button>
            </div>
          </>
        ) : (
          <>
            <p className="step">Company {at + 1} of {calls.length}, {new Date(c.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
            <h4 ref={headRef} tabIndex={-1}>{c.name}</h4>
            <p className="soft">{c.about}</p>
            <ul className="said">{c.said.map((s) => <li key={s}>{s}</li>)}</ul>
            {revealed ? (
              <div className="reveal">
                <p aria-live="polite">
                  <b>{c.name} did {beat(c) ? 'better' : 'worse'} than the market, by {Math.abs(c.move)}%.</b>{' '}
                  You were {guesses[at] === beat(c) ? 'right' : 'wrong'}. My model said “{modelSays(c) ? 'better' : 'worse'}”, was {Math.round(Math.max(c.p, 1 - c.p) * 100)}% sure, and was {modelSays(c) === beat(c) ? 'right' : 'wrong'}.
                </p>
                <button type="button" ref={nextRef} className="btn" onClick={() => go(at + 1)}>{at + 1 === calls.length ? 'See the score' : 'Next company'}</button>
              </div>
            ) : (
              <div className="reveal">
                <p aria-live="polite"><b>Over the next three days, did its stock do better or worse than the market?</b></p>
                <div className="row">
                  <button type="button" className="btn" onClick={() => setGuesses([...guesses, true])}>Better</button>
                  <button type="button" className="btn quiet" onClick={() => setGuesses([...guesses, false])}>Worse</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <figure className="moves">
        <figcaption>How each stock did against the market after three days, in %</figcaption>
        <div className="cols">
          {calls.map((k, i) => {
            const open = i < guesses.length, h = open ? (Math.abs(k.move) / TOP) * 100 : 0;
            return (
              <div key={k.ticker} className={i === at ? 'now' : ''}>
                <div className="up">{open && beat(k) && <span>{signed(k.move).slice(0, -1)}</span>}<i style={{ height: beat(k) ? `${h}%` : 0 }} />{!open && <b aria-hidden="true">?</b>}</div>
                <div className="down"><i style={{ height: beat(k) ? 0 : `${h}%` }} />{open && !beat(k) && <span>{signed(k.move).slice(0, -1)}</span>}</div>
                <strong>{k.ticker}</strong>
              </div>
            );
          })}
        </div>
        <table>
          <thead className="sr"><tr><th>Player</th>{calls.map((k) => <th key={k.ticker}>{k.ticker}</th>)}<th>Score</th></tr></thead>
          <tbody>
            {([['You', (i: number) => guesses[i], you], ['Model', (i: number) => modelSays(calls[i]), model]] as const).map(([who, said, score]) => (
              <tr key={who}><th scope="row">{who} <span>{score}</span></th>
                {calls.map((k, i) => <td key={k.ticker}>{i < guesses.length ? <em className={said(i) === beat(k) ? 'ok' : 'no'}>{said(i) === beat(k) ? 'Right' : 'Wrong'}</em> : ''}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </div>
  );
}
