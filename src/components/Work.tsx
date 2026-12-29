import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { projects, kinds, type Kind } from '../data/projects.ts';

export default function Work() {
  const [kind, setKind] = useState<Kind | 'All'>('All');
  // A link to a project must work even when a filter is hiding it.
  useEffect(() => {
    const show = (e: MouseEvent) => {
      const id = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href')?.slice(1);
      if (projects.some((p) => p.id === id)) flushSync(() => setKind('All'));
    };
    document.addEventListener('click', show, true);
    return () => document.removeEventListener('click', show, true);
  }, []);
  const list = projects.filter((p) => kind === 'All' || p.kinds.includes(kind));
  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects">
        {(['All', ...kinds] as const).map((k) => (
          <button type="button" key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k} <small>{k === 'All' ? projects.length : projects.filter((p) => p.kinds.includes(k)).length}</small>
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">{list.length} projects shown</p>
      <ul className="work">
        {list.map((p) => (
          <li key={p.id} id={p.id}>
            <div className="fig"><strong>{p.figure}</strong><span>{p.means}</span></div>
            <div className="what">
              <h3>{p.name}{p.status && <em>{p.status}</em>}</h3>
              <p>{p.text}</p>
              <p className="tech">{p.tech.join(', ')}</p>
            </div>
            <div className="scale">
              {p.compare?.map((c) => (
                <div key={c.label} className={c.mine ? 'mine' : ''}>
                  <span>{c.label}</span><b>{c.show}</b>
                  <i><u style={{ width: `${c.value * 100}%` }} /></i>
                </div>
              ))}
              {p.compareNote && <small>{p.compareNote}</small>}
            </div>
            <div className="links">
              {p.links.map((l) => <a key={l.href} href={l.href} aria-label={`${l.label}: ${p.name}`}>{l.label}</a>)}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
