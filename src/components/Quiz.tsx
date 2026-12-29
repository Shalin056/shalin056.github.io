import { useEffect, useMemo, useRef, useState } from 'react';
import { GRID, nextItem, posterior, summary, type Answer } from '../lib/irt.ts';
import { questions } from '../data/questions.ts';

const TOTAL = 5;
const W = 640, H = 218, BASE = 206;
const x = (t: number) => 24 + ((t + 3) / 6) * (W - 48);
const y = (d: number) => BASE - Math.min(d / 0.8, 1) * 196;

type Given = { index: number; choice: number | null; correct: boolean };

const line = (d: number[], dx = 0, dy = 0, wobble = 0) =>
  d.map((v, i) => `${i ? 'L' : 'M'}${(x(GRID[i]) + dx).toFixed(1)} ${(y(v) + dy + Math.sin(i / 7 + dx) * wobble).toFixed(1)}`).join('');

/** Eases the drawn curve from its last shape to the new one. */
function useEased(target: number[]) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { from.current = target; setShown(target); return; }
    const start = from.current, t0 = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 550), e = 1 - (1 - k) ** 3;
      const mix = target.map((v, i) => start[i] + (v - start[i]) * e);
      from.current = mix; setShown(mix);
      if (k < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target]);
  return shown;
}

function reading(mean: number) {
  if (mean > 0.9) return { text: 'You have a sharp eye for data. See if you can beat my stock model.', href: '#earnings', label: 'Open Stock Moves' };
  if (mean > -0.4) return { text: 'You have a good eye for data. Next, see how AI spots a hit video.', href: '#youtube', label: 'Open YouTube Hits' };
  return { text: 'That is fine, these were tricky. Try the late ship next. It is just sliders.', href: '#laytime', label: 'Open Late Ships' };
}

export default function Quiz() {
  const [given, setGiven] = useState<Given[]>([]);
  const [asking, setAsking] = useState(() => nextItem(0, questions, []));
  const [done, setDone] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  const density = useMemo(
    () => posterior(given.map((g): Answer => ({ item: questions[g.index], correct: g.correct }))),
    [given],
  );
  const { mean, sd } = summary(density);
  const shown = useEased(density);
  const last = given.at(-1);
  const answered = last?.index === asking;
  const q = questions[asking];
  const ink = given.length / TOTAL;

  useEffect(() => { if (answered) nextRef.current?.focus({ preventScroll: true }); }, [answered]);
  useEffect(() => {
    if (moveFocus.current) { headRef.current?.focus({ preventScroll: true }); moveFocus.current = false; }
  }, [asking, done]);

  const answer = (choice: number | null) => {
    if (!answered) setGiven([...given, { index: asking, choice, correct: choice === q.answer }]);
  };
  const next = () => {
    moveFocus.current = true;
    if (given.length === TOTAL) setDone(true);
    else setAsking(nextItem(mean, questions, given.map((g) => g.index)));
  };
  const restart = () => { moveFocus.current = true; setGiven([]); setDone(false); setAsking(nextItem(0, questions, [])); };
  const result = reading(mean);

  return (
    <section className="quiz" aria-label="Five-question adaptive quiz">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Estimated eye for data ${mean.toFixed(1)}, give or take ${sd.toFixed(1)}, after ${given.length} answers`}>
        <defs>
          <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <path d="M0 0V7" stroke="var(--slate)" strokeWidth="1.6" opacity=".5" />
          </pattern>
        </defs>
        <path d={`${line(shown)}L${x(3)} ${BASE}L${x(-3)} ${BASE}Z`} fill="url(#hatch)" />
        {[[-5, 2, 2], [4, -3, 3], [-2, -5, 1.5], [6, 3, 2.4]].map(([dx, dy, w], i) => (
          <path key={i} d={line(shown, dx * (1.3 - ink), dy * (1.3 - ink), w * (1.2 - ink))} className="sketch" />
        ))}
        <path d={line(shown)} className="inked" style={{ opacity: ink }} />
        <path d={`M24 ${BASE}H${W - 24}`} className="axis" />
        {given.map((g) => (
          <circle key={g.index} cx={x(questions[g.index].b)} cy={BASE} r="6" className={g.correct ? 'hit' : 'miss'} />
        ))}
      </svg>
      <p className="ends"><span>New to this</span><span>Very sharp</span></p>

      {done ? (
        <div className="card">
          <h4 ref={headRef} tabIndex={-1}>{result.text}</h4>
          <p>
            Your score is about <b>{mean.toFixed(1)}</b>, where 0 is average and most people land between −2 and 2. It could be off by about {sd.toFixed(1)},
            because five answers only give a rough idea. That is why the curve is still wide.
          </p>
          <div className="row">
            <a className="btn" href={result.href}>{result.label}</a>
            <button type="button" className="btn quiet" onClick={restart}>Start again</button>
          </div>
        </div>
      ) : (
        <div className="card">
          <p className="step">Question {answered ? given.length : given.length + 1} of {TOTAL}</p>
          <h4 ref={headRef} tabIndex={-1}>{q.q}</h4>
          <div className="options">
            {q.options.map((o, i) => (
              <button
                type="button" key={o} onClick={() => answer(i)} aria-disabled={answered}
                className={!answered ? '' : i === q.answer ? 'right' : i === last?.choice ? 'wrong' : 'dim'}
              >
                {o}{answered && i === q.answer && <span className="tag">Correct</span>}
                {answered && i === last?.choice && i !== q.answer && <span className="tag">Your answer</span>}
              </button>
            ))}
          </div>
          <div className="after">
            <p aria-live="polite">{answered ? q.why : ''}</p>
            {answered
              ? <button type="button" ref={nextRef} className="btn" onClick={next}>{given.length === TOTAL ? 'See my score' : 'Next question'}</button>
              : <button type="button" className="btn quiet" onClick={() => answer(null)}>Not sure</button>}
          </div>
        </div>
      )}
    </section>
  );
}
