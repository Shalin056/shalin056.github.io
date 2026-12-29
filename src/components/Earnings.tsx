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
            <h3 ref={headRef} tabIndex={-1}>You got {you} of {calls.length}. The model got {model}.</h3>
            <p>Seven calls is mostly luck. Over all {data.total.toLocaleString('en-US')} calls it was tested on, the model was right {data.modelRight}% of the time. Always guessing “beat” gets {data.alwaysUp}%.</p>
            <p>That small edge is real, and it is what I report.</p>
            <div className="row">
              <button type="button" className="btn" onClick={() => { setGuesses([]); go(0); }}>Play again</button>
              <a className="btn quiet" href="#earnings">See the project</a>
            </div>
          </>
        ) : (
          <>
            <p className="step">Call {at + 1} of {calls.length}, {c.quarter}</p>
            <h3 ref={headRef} tabIndex={-1}>{c.name}</h3>
            <p className="soft">{c.about}</p>
            <ul className="said">{c.said.map((s) => <li key={s}>{s}</li>)}</ul>
            {revealed ? (
              <div className="reveal">
                <p aria-live="polite">
                  <b>{c.name} {beat(c) ? 'beat' : 'fell behind'} the market: {signed(c.move)}.</b>{' '}
                  You were {guesses[at] === beat(c) ? 'right' : 'wrong'}. The model said “{modelSays(c) ? 'beat' : 'fell behind'}” with {Math.round(Math.max(c.p, 1 - c.p) * 100)}% confidence and was {modelSays(c) === beat(c) ? 'right' : 'wrong'}.
                </p>
                <button type="button" ref={nextRef} className="btn" onClick={() => go(at + 1)}>{at + 1 === calls.length ? 'See the score' : 'Next call'}</button>
              </div>
            ) : (
              <div className="reveal">
                <p><b>Over the next three days, did the stock beat the S&amp;P 500?</b></p>
                <div className="row">
                  <button type="button" className="btn" onClick={() => setGuesses([...guesses, true])}>It beat it</button>
                  <button type="button" className="btn quiet" onClick={() => setGuesses([...guesses, false])}>It fell behind</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <figure className="moves">
        <figcaption>Stock move against the S&amp;P 500, in %, three days after each call</figcaption>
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
