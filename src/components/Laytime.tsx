import { useState } from 'react';
import { laytime } from '../lib/laytime.ts';

const START = { cargo: 50000, wait: 2, unload: 5.5, rain: 0.5, rainCounts: false };
const PRESETS = [
  { name: 'Late ship', v: START },
  { name: 'Quick turnaround', v: { cargo: 50000, wait: 0.5, unload: 3.5, rain: 0, rainCounts: false } },
  { name: 'Storm week', v: { cargo: 60000, wait: 1, unload: 6, rain: 3, rainCounts: true } },
];
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const days = (n: number) => { const r = Math.round(n * 100) / 100; return `${r} ${r === 1 ? 'day' : 'days'}`; };
const SPAN = 16; // widest total any slider setting can reach

function Slider({ id, label, value, max, min = 0, step = 0.5, show, onChange }: {
  id: string; label: string; value: number; max: number; min?: number; step?: number; show: string; onChange: (n: number) => void;
}) {
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{show}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
        onChange={(e) => onChange(+e.target.value)} />
    </div>
  );
}

export default function Laytime() {
  const [v, setV] = useState(START);
  const set = (p: Partial<typeof START>) => setV({ ...v, ...p });
  const r = laytime({
    cargo: v.cargo, ratePerDay: 10000, demurrage: 12000, despatch: 6000,
    stages: [
      { days: v.wait, percent: 50, counts: true },
      { days: v.unload, percent: 100, counts: true },
      { days: v.rain, percent: 100, counts: v.rainCounts },
    ],
  });
  const segs = [
    { k: 'wait', name: 'Waiting', d: v.wait / 2 },
    { k: 'unload', name: 'Unloading', d: v.unload },
    { k: 'rain', name: 'Rain', d: v.rainCounts ? v.rain : 0 },
  ];
  const load = v.cargo / 80000;
  const headline = r.kind === 'even' ? 'Exactly on time. Nobody pays.'
    : r.kind === 'demurrage' ? `The company pays ${money(r.amount)}` : `The company earns ${money(r.amount)}`;
  const detail = r.kind === 'even' ? 'Time used matches time allowed.'
    : r.kind === 'demurrage' ? `${days(r.days)} over, at $12,000 a day. This is called demurrage.`
    : `${days(r.days)} early, at $6,000 a day. This is called despatch.`;

  return (
    <div className="lay">
      <div className="scene">
        <svg viewBox="0 0 640 300" role="img" aria-label="A cargo ship at a dock beside a crane">
          {v.rain > 0 && (
            <g className="rain">
              <path d="M330 52a26 26 0 0 1 6-51 40 40 0 0 1 74 4 25 25 0 0 1 4 47Z" transform="translate(-120 34)" />
              {Array.from({ length: Math.round(v.rain * 5) + 3 }, (_, i) => (
                <path key={i} d={`M${206 + ((i * 37) % 96)} ${94 + ((i * 23) % 52)}l-6 15`} className="drop" />
              ))}
            </g>
          )}
          <path d="M552 300V196H640V300Z" className="ink" />
          <path d="M574 196V54M610 196V54M574 196L610 150L574 104L610 58M592 54L440 74M592 54V28L440 74M592 28L640 62" className="crane" />
          <path d="M470 71V118" className="crane" />
          <rect x="452" y="118" width="36" height="22" className="box red" />
          {Array.from({ length: 24 }, (_, i) => i).filter((i) => i < Math.round(load * 24)).map((i) => (
            <rect key={i} x={176 + (i % 8) * 39} y={174 - Math.floor(i / 8) * 25} width="36" height="22" className={`box c${(i * 5) % 3}`} />
          ))}
          <path d="M72 196V112H150V196Z" className="white" /><path d="M62 112H160V98H62Z" className="ink" />
          <path d="M84 130H98V144H84ZM106 130H120V144H106ZM128 130H142V144H128Z" className="blue" />
          <path d="M92 98V66H116V98Z" className="red" />
          <path d="M36 196H536L502 272H72Z" className="ink" /><path d="M58 244H514L502 272H72Z" className="red" />
          <path d="M0 256q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 32 0V300H0Z" className="sea" />
        </svg>
        <div className="verdict" data-kind={r.kind}>
          <p className="big" aria-live="polite">{headline}</p>
          <p>{detail}</p>
        </div>
        <div className="time" role="img" aria-label={`${days(r.used)} used of ${days(r.allowed)} allowed`}>
          <div className="bar">
            {segs.map((s) => <i key={s.k} className={s.k} style={{ width: `${(s.d / SPAN) * 100}%` }} />)}
            <b style={{ left: `${(r.allowed / SPAN) * 100}%` }}><span>{days(r.allowed)} allowed</span></b>
          </div>
          <p className="key">{segs.map((s) => <span key={s.k}><i className={s.k} />{s.name} {days(s.d)}</span>)}<strong>{days(r.used)} counted</strong></p>
        </div>
      </div>
      <div className="controls">
        <div className="presets" role="group" aria-label="Example ships">
          {PRESETS.map((p) => (
            <button type="button" key={p.name} aria-pressed={JSON.stringify(p.v) === JSON.stringify(v)} onClick={() => setV(p.v)}>{p.name}</button>
          ))}
        </div>
        <Slider id="cargo" label="Cargo on board" min={10000} max={80000} step={5000} value={v.cargo} show={`${v.cargo.toLocaleString('en-US')} t`} onChange={(cargo) => set({ cargo })} />
        <Slider id="wait" label="Waiting for a berth" max={6} value={v.wait} show={days(v.wait)} onChange={(wait) => set({ wait })} />
        <Slider id="unload" label="Unloading" max={9} value={v.unload} show={days(v.unload)} onChange={(unload) => set({ unload })} />
        <Slider id="rain" label="Rain delay" max={4} value={v.rain} show={days(v.rain)} onChange={(rain) => set({ rain })} />
        <label className="check"><input type="checkbox" checked={v.rainCounts} onChange={(e) => set({ rainCounts: e.target.checked })} /> The contract counts rain time</label>
        <p className="note">Allowed time is cargo ÷ 10,000 tonnes a day. Waiting counts at 50%. The formula is the real app’s; the ships and rates are made up.</p>
      </div>
    </div>
  );
}
