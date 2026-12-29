// Same rules as the Laytime Calculator (Industrial-Training, README section 7).
export type Stage = { days: number; percent: number; counts: boolean };
export type Input = { cargo: number; ratePerDay: number; stages: Stage[]; demurrage: number; despatch: number };

export function laytime({ cargo, ratePerDay, stages, demurrage, despatch }: Input) {
  const allowed = cargo / ratePerDay;
  const used = stages.reduce((s, x) => s + (x.counts ? (x.days * x.percent) / 100 : 0), 0);
  const diff = used - allowed;
  const even = Math.abs(diff) < 1e-9;
  const kind = even ? 'even' : diff > 0 ? 'demurrage' : 'despatch';
  const amount = even ? 0 : Math.abs(diff) * (diff > 0 ? demurrage : despatch);
  return { allowed, used, days: even ? 0 : Math.abs(diff), kind, amount } as const;
}
