import { useEffect, useMemo, useState } from 'react';
import { searchFilms, type Film } from '../lib/demos.ts';

type Data = { films: Film[]; reasons: string[]; recs: [number, number][][][] };
const METHODS = [
  { name: 'Best picks', note: 'Mixes what fans loved with story and cast.' },
  { name: 'Similar story and cast', note: 'Compares plot, cast, crew and themes only.' },
  { name: 'Fans also liked', note: 'Uses ratings only. It never reads the plot.' },
];
const QUICK = ['Interstellar', 'The Godfather', 'Spirited Away', 'Titanic', 'Get Out'];

function Poster({ film }: { film: Film }) {
  const [bad, setBad] = useState(false);
  return bad || !film[2]
    ? <span className="noposter" aria-hidden="true">{film[0]}</span>
    : <img src={`https://image.tmdb.org/t/p/w342${film[2]}`} alt="" width="342" height="513" loading="lazy" decoding="async" onError={() => setBad(true)} />;
}

export default function Films() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [film, setFilm] = useState(0);
  const [method, setMethod] = useState(0);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const load = () => {
    setFailed(false);
    fetch('/data/films.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((d: Data) => { setFilm(Math.max(0, d.films.findIndex((f) => f[0] === QUICK[0]))); setData(d); })
      .catch(() => setFailed(true));
  };
  useEffect(load, []);

  const pickable = useMemo(() => data?.films.slice(0, data.recs.length) ?? [], [data]);
  const found = useMemo(() => searchFilms(pickable, query), [pickable, query]);
  const showing = open && query.trim() !== '';
  const choose = (i: number) => { setFilm(i); setQuery(''); setOpen(false); };

  if (failed) return <div className="films"><p>The film list did not load. Check your connection and try again.</p><button type="button" className="btn" onClick={load}>Try again</button></div>;
  if (!data) return <div className="films loading" role="status">Loading films…</div>;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (!found.length || !showing) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((active + 1) % found.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((active - 1 + found.length) % found.length); }
    if (e.key === 'Enter') { e.preventDefault(); choose(found[active]); }
  };

  return (
    <div className="films">
      <div className="pick">
        <div className="search">
          <label htmlFor="film">Name a film you love</label>
          <input id="film" type="text" role="combobox" autoComplete="off" spellCheck={false} placeholder="Try Inception or Shrek"
            aria-expanded={showing && found.length > 0} aria-controls="film-list" aria-autocomplete="list"
            aria-activedescendant={showing && found.length ? `film-${found[active]}` : undefined}
            value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
            onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKey} />
          <ul id="film-list" role="listbox" aria-label="Matching films" hidden={!showing || !found.length}>
            {found.map((i, n) => (
              <li key={i} id={`film-${i}`} role="option" aria-selected={n === active} onMouseDown={(e) => e.preventDefault()} onMouseMove={() => setActive(n)} onClick={() => choose(i)}>
                {data.films[i][0]} <span>{data.films[i][1]}</span>
              </li>
            ))}
          </ul>
          {showing && !found.length && <p className="none" role="status">Not in this demo, which holds {pickable.length} well-known films. The full app knows 10,287.</p>}
        </div>
        <div className="opts" role="group" aria-label="Popular choices">
          {QUICK.map((t) => pickable.findIndex((f) => f[0] === t)).filter((i) => i >= 0).map((i) => (
            <button type="button" key={i} aria-pressed={film === i} onClick={() => choose(i)}>{data.films[i][0]}</button>
          ))}
        </div>
      </div>
      <div className="chosen">
        <Poster key={film} film={data.films[film]} />
        <div>
          <h4 aria-live="polite">Because you love {data.films[film][0]}</h4>
          <div className="opts methods" role="group" aria-label="How to recommend">
            {METHODS.map((m, i) => <button type="button" key={m.name} aria-pressed={method === i} onClick={() => setMethod(i)}>{m.name}</button>)}
          </div>
          <p>{METHODS[method].note}</p>
        </div>
      </div>
      <ol className="recs">
        {data.recs[film][method].map(([i, w]) => (
          <li key={i}><Poster film={data.films[i]} /><strong>{data.films[i][0]}</strong><span>{data.films[i][1]}. {data.reasons[w]}</span></li>
        ))}
      </ol>
    </div>
  );
}
