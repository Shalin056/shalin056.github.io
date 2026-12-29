import { useEffect, useRef, useState, type ComponentType } from 'react';
import { projects } from '../data/projects.ts';
import { stories } from '../data/stories.ts';
import Quiz from './Quiz.tsx';
import Youtube from './Youtube.tsx';
import Earnings from './Earnings.tsx';
import Films from './Films.tsx';
import Trust from './Trust.tsx';
import Swarm from './Swarm.tsx';
import Laytime from './Laytime.tsx';

const demos: Record<string, ComponentType> = { autoirt: Quiz, youtube: Youtube, earnings: Earnings, memoirly: Films, datatrust: Trust, swarm: Swarm, laytime: Laytime };

export default function Library() {
  const [at, setAt] = useState(0);
  const [turns, setTurns] = useState(0); // 0 until the visitor picks a book, so nothing animates on load
  const [cover, setCover] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  const shown = useRef(0);
  const story = useRef<HTMLHeadingElement>(null);
  const books = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects[at], Demo = demos[p.id], s = stories[p.id];
  const readStory = () => { story.current?.scrollIntoView({ block: 'start' }); story.current?.focus({ preventScroll: true }); };

  const open = (i: number, record = true) => {
    if (record) history.pushState(null, '', `#${projects[i].id}`);
    if (i === shown.current) return;
    shown.current = i; setAt(i); setTurns((n) => n + 1); setCover(true);
  };
  useEffect(() => {
    const follow = () => {
      const i = projects.findIndex((q) => `#${q.id}` === location.hash);
      if (i >= 0) open(i, false);
    };
    // Back to the plain address means back to the first book.
    const back = () => (location.hash ? follow() : open(0, false));
    follow();
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);
  useEffect(() => {
    if (!turns || !page.current) return;
    // Bring the open book into view only when it would be mostly off screen.
    const top = page.current.getBoundingClientRect().top;
    if (top > innerHeight * 0.55 || top < 0) page.current.scrollIntoView({ block: 'start' });
  }, [turns]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: projects.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    books.current[(to + projects.length) % projects.length]?.focus();
  };
  const next = (at + 1) % projects.length;

  // Resting the mouse on the pencils glides down to the drawings. The short wait, and ignoring moves
  // caused by the page scrolling under a still mouse, stop it from happening by accident.
  const wait = useRef(0);
  const rest = (e: React.PointerEvent) => {
    if (wait.current || e.pointerType !== 'mouse' || !(e.movementX || e.movementY)) return;
    wait.current = window.setTimeout(() => document.getElementById('drawings')?.scrollIntoView(), 300);
  };
  const leave = () => { clearTimeout(wait.current); wait.current = 0; };

  return (
    <>
      <div className="wall band" id="projects">
        <p className="hint">Pick a book to see what it does and try it yourself.</p>
        <div className="shelf">
          <div className="row-of-books" role="tablist" aria-label="Projects">
            {projects.map((b, i) => (
              <div className="slot" key={b.id} role="presentation" style={{ '--i': i } as React.CSSProperties}>
                <button type="button" role="tab" id={`book-${b.id}`} aria-selected={i === at} aria-controls="open-book" tabIndex={i === at ? 0 : -1}
                  ref={(el) => { books.current[i] = el; }} className={`book ${b.cover}`} style={{ height: `${b.tall}%` }}
                  onClick={() => i !== at && open(i)} onKeyDown={(e) => onKey(e, i)}>
                  <i aria-hidden="true" />
                  <span>{b.spine}</span>
                </button>
              </div>
            ))}
          </div>
          <div className="slot">
            <a className="cup" href="#drawings" aria-label="See my drawings" onPointerMove={rest} onPointerLeave={leave}>
              <svg viewBox="0 0 90 150" aria-hidden="true">
                <g className="pencils">
                  <g transform="rotate(-9 34 90)"><path d="M28 24h11v86H28z" fill="var(--yellow)" /><path d="M28 24l5.5-15L39 24z" fill="#fff" /></g>
                  <g transform="rotate(4 46 90)"><path d="M41 14h11v96H41z" fill="var(--red)" /><path d="M41 14l5.5-13L52 14z" fill="#fff" /></g>
                  <g transform="rotate(15 58 90)"><path d="M53 34h10v76H53z" fill="var(--pale)" /><path d="M53 34l5-13 5 13z" fill="#fff" /></g>
                </g>
                <path d="M16 82h58l-5 68H21z" fill="var(--steel)" /><path d="M56 82h18l-5 68H54z" fill="#0003" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="band reading">
        <div className="open" id="open-book" role="tabpanel" aria-labelledby={`book-${p.id}`} ref={page} data-hue={p.hue} data-turned={turns > 0}>
          {cover && <div key={turns} className={`cover ${p.cover}`} aria-hidden="true" onAnimationEnd={() => setCover(false)}><span>{p.spine}</span></div>}
          <div className="info" key={`i${turns}`}>
            <div>
              <p className="kind">{p.kind}{p.status && <em>{p.status}</em>}</p>
              <h2>{p.name}</h2>
              <p>{p.text}</p>
              <p className="tech">Built with {p.tech.join(', ')}</p>
            </div>
            <div>
              <p className="fig"><strong>{p.figure}</strong>{p.means}</p>
              {p.compare && (
                <div className="scale">
                  {p.compare.map((c) => <div key={c.label} className={c.mine ? 'mine' : ''}><span>{c.label}</span><b>{c.show}</b><i><u style={{ width: `${c.value * 100}%` }} /></i></div>)}
                  <small>{p.compareNote}</small>
                </div>
              )}
              <button type="button" className="btn quiet" onClick={readStory}>Read the story</button>
              <p className="links">{p.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</p>
            </div>
          </div>
          <div className="demo">
            <h3 className="ask">{p.demo.title}</h3>
            <p className="intro">{p.demo.intro}</p>
            <Demo key={p.id} />
            <p className="note">{p.demo.note}</p>
          </div>
          <div className="story">
            <h3 ref={story} tabIndex={-1}>The story behind it</h3>
            <div>
              <section><h4>The problem</h4><p>{s.problem}</p></section>
              <section><h4>What I did</h4><ul>{s.did.map((d) => <li key={d}>{d}</li>)}</ul></section>
              <section><h4>What I learned</h4><p>{s.learned}</p><p className="limit"><b>Worth knowing:</b> {s.limit}</p></section>
            </div>
            <p className="nerd"><b>For engineers:</b> {p.engineers}</p>
          </div>
        </div>
        <div className="turn">
          <a href="#projects">Back to the shelf</a>
          <button type="button" className="btn quiet" onClick={() => open(next)}>Next book: {projects[next].spine}</button>
        </div>
      </div>
    </>
  );
}
