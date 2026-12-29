import { useState } from 'react';
import { drawings, gallery } from '../data/drawings.ts';

/** The page that opens from the pencil cup: one large drawing at a time, and the way to the art website. */
export default function Sketchbook() {
  const [at, setAt] = useState(0);
  const d = drawings[at];
  const turn = (by: number) => setAt((at + by + drawings.length) % drawings.length);
  return (
    <>
      <div className="info">
        <div>
          <p className="kind">Away from the computer</p>
          <h2>My sketchbook</h2>
          <p>I taught myself to draw, one page at a time. I draw with pencil, ink, marker and paint.</p>
        </div>
        <div>
          <a className="btn" href={gallery}>Visit my art website</a>
        </div>
      </div>
      <div className="demo sketches">
        <a className="leaf" href={`${gallery}/work/${d.slug}/`}>
          <img key={d.slug} src={`/art/${d.slug}.webp`} width={d.w} height={d.h} alt={d.alt} style={{ '--r': d.w / d.h } as React.CSSProperties} />
        </a>
        <p className="caption" aria-live="polite"><b>{d.title}</b><span>{d.medium}</span></p>
        <div className="flip">
          <button type="button" className="btn quiet" onClick={() => turn(-1)}>Previous<span className="sr"> drawing</span></button>
          <button type="button" className="btn quiet" onClick={() => turn(1)}>Next<span className="sr"> drawing</span></button>
        </div>
      </div>
    </>
  );
}
