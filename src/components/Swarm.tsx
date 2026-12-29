import { useEffect, useRef, useState } from 'react';
import { DECOY, SEARCHERS, STEPS, gridPoints, random, score, start, step, type Point, type Swarm as State } from '../lib/swarm.ts';

const W = 480, H = 360;
const grid = gridPoints();

export default function Swarm() {
  const [target, setTarget] = useState<Point>({ x: 0.72, y: 0.3 });
  const [method, setMethod] = useState<'swarm' | 'grid'>('swarm');
  const [run, setRun] = useState(1);
  const rnd = useRef(random(7));
  const [s, setS] = useState<State>(() => start({ x: 0.72, y: 0.3 }, random(3)));
  const [tried, setTried] = useState(0);

  useEffect(() => {
    rnd.current = random(run * 101 + Math.round(target.x * 1000));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let now = start(target, rnd.current), n = 0;
    if (method === 'swarm') setS(now); else setTried(0);
    const tick = () => {
      if (method === 'swarm') { now = step(now, target, rnd.current); if (!calm || now.steps === STEPS) setS(now); return now.steps < STEPS; }
      n = Math.min(grid.length, n + SEARCHERS); if (!calm || n === grid.length) setTried(n); return n < grid.length;
    };
    if (calm) { while (tick()); return; }
    const id = setInterval(() => { if (!tick()) clearInterval(id); }, 170);
    return () => clearInterval(id);
  }, [target, method, run]);

  const checks = method === 'swarm' ? s.steps * SEARCHERS : tried;
  const seen = grid.slice(0, tried);
  const best = method === 'swarm' ? s.score : Math.max(0, ...seen.map((p) => score(p, target)));
  const over = checks >= grid.length;
  const place = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), keep = (v: number) => Math.min(0.94, Math.max(0.06, v));
    setTarget({ x: keep((e.clientX - r.left) / r.width), y: keep((e.clientY - r.top) / r.height) });
  };

  return (
    <div className="swarm">
      <div className="opts" role="group" aria-label="Search method">
        <button type="button" aria-pressed={method === 'swarm'} onClick={() => setMethod('swarm')}>Like a flock</button>
        <button type="button" aria-pressed={method === 'grid'} onClick={() => setMethod('grid')}>One by one</button>
      </div>
      <div className="split">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A map with a best spot and a smaller, second-best area" onPointerDown={place}>
          <rect width={W} height={H} rx="10" className="map" />
          {[0.36, 0.25, 0.14].map((r) => <ellipse key={r} cx={DECOY.x * W} cy={DECOY.y * H} rx={r * W * 0.8} ry={r * H * 0.8} className="ring" />)}
          {[0.4, 0.28, 0.17, 0.08].map((r) => <ellipse key={r} cx={target.x * W} cy={target.y * H} rx={r * W} ry={r * H} className="ring warm" />)}
          <path d={`M${target.x * W - 9} ${target.y * H}h18M${target.x * W} ${target.y * H - 9}v18`} className="aim" />
          {method === 'grid'
            ? seen.map((p, i) => <circle key={i} cx={p.x * W} cy={p.y * H} r="3.5" className="probe" />)
            : s.particles.map((p, i) => <circle key={i} r="7" className="bird" style={{ transform: `translate(${p.x * W}px,${p.y * H}px)` }} />)}
        </svg>
        <div className="read">
          <p className="huge"><strong>{Math.floor(best)}</strong> out of 100 is the best score so far</p>
          <p>{checks} of {grid.length} spots checked.</p>
          <p aria-live="polite">{over ? (best > 99.5 ? 'It found the top.' : best > 90 ? 'Close, but not quite the top.' : 'It got stuck on the second-best area.') : 'Searching…'}</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => setRun(run + 1)}>Search again</button>
            <button type="button" className="btn quiet" onClick={() => setTarget({ x: 0.1 + Math.random() * 0.8, y: 0.1 + Math.random() * 0.8 })}>Move the best spot</button>
          </div>
        </div>
      </div>
    </div>
  );
}
