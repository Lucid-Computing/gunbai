import { type CSSProperties, useState } from 'react';
import { FanMark } from '../brand/Gunbai';
import { type Market, type Phase, odds } from '../demo/markets';
import { Stage } from '../Stage';
import { useResolution } from '../useResolution';

export const PHASES: Record<Phase, string> = {
  open: 'Open',
  evidence: 'Evidence',
  proving: 'Proving',
  settled: 'Settled',
  refunded: 'Refunded',
};

const SORTS = {
  pool: { label: 'Largest pool', by: (a: Market, b: Market) => total(b) - total(a) },
  close: { label: 'Closest odds', by: (a: Market, b: Market) => Math.abs(50 - odds(a)) - Math.abs(50 - odds(b)) },
};
const total = ({ pool }: Market) => pool.YES + pool.NO;

/** Both sides on one rope. The fan stands on the seam: it leans with the odds and points once settled. */
export function OddsBar({ market }: { market: Market }) {
  const yes = odds(market);
  const settled = market.phase === 'settled';
  const winner = settled && market.answer !== 'INVALID' ? market.answer : undefined;
  const label = winner
    ? `${winner} won`
    : settled
      ? 'INVALID, stakes returned'
      : market.phase === 'refunded'
        ? 'Stakes returned'
        : `YES ${yes}%, NO ${100 - yes}%`;
  const angle = winner === 'YES' ? -72 : winner === 'NO' ? 72 : settled || market.phase === 'refunded' ? 0 : (50 - yes) * 0.5;
  return (
    <div
      className="odds"
      data-phase={market.phase}
      data-winner={winner}
      style={{ '--yes': `${Math.min(78, Math.max(22, yes))}%` } as CSSProperties}
      role="img"
      aria-label={label}
    >
      <span className="odds-yes">{winner === 'YES' ? 'YES' : winner ? '' : `${yes}%`}</span>
      <span className="odds-no">{winner === 'NO' ? 'NO' : winner ? '' : `${100 - yes}%`}</span>
      <FanMark lit={settled} angle={angle} />
    </div>
  );
}

export function Markets({ markets, update }: { markets: Market[]; update: (m: Market) => void }) {
  const [phase, setPhase] = useState<Phase | 'all'>('all');
  const [sort, setSort] = useState<keyof typeof SORTS>('pool');
  const featured = markets[0];
  const { run, start } = useResolution(featured, update);
  const shown = markets.filter((m) => phase === 'all' || m.phase === phase).sort(SORTS[sort].by);

  return (
    <main>
      <header className="question">
        <h1><a href={`#/bout/${featured.id}`}>{featured.question}</a></h1>
        <p>{featured.when}. {total(featured).toLocaleString('en-GB')} test tokens in the pool.</p>
      </header>
      <Stage market={featured} run={run}>
        {featured.phase === 'proving' && (
          <button className="button primary" disabled={run.status === 'running'} onClick={() => start('valid')}>
            {run.status === 'running' ? 'Checking the proof' : 'Submit the proof'}
          </button>
        )}
        <a className="button" href={`#/bout/${featured.id}${featured.phase === 'proving' ? '/cheat' : ''}`}>
          {featured.phase === 'proving' ? 'Try to cheat it' : 'See what was checked'}
        </a>
      </Stage>

      <section className="paper" aria-labelledby="bouts">
        <div className="wrap">
          <div className="list-head">
            <h2 id="bouts">Bouts</h2>
            <p className="sample">Demo data</p>
            <div className="filters" role="group" aria-label="Filter by phase">
              {(['all', ...Object.keys(PHASES)] as (Phase | 'all')[]).map((p) => (
                <button key={p} aria-pressed={phase === p} onClick={() => setPhase(p)}>
                  {p === 'all' ? 'All' : PHASES[p]}
                </button>
              ))}
            </div>
            <label className="sort">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}>
                {Object.entries(SORTS).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
          </div>
          <ul className="bouts">
            {shown.map((m) => (
              <li key={m.id}>
                <a href={`#/bout/${m.id}`}>
                  <span className="bout-question">{m.question}</span>
                  <OddsBar market={m} />
                  <span className="bout-state">
                    <span className="phase" data-phase={m.phase}>{PHASES[m.phase]}</span>
                    <span>{m.when}</span>
                  </span>
                  <span className="bout-pool">
                    <strong>{total(m).toLocaleString('en-GB')}</strong> test tokens
                    {m.stake && <em>You: {m.stake.amount} on {m.stake.side}</em>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="fine">
            A settled bout shows which verdict the judge gave, not that it is true. Evidence can carry instructions to the
            judge, and no prompt stops this reliably.
          </p>
          {shown.length === 0 && (
            <p className="empty">No bout is in this phase now. <button className="link" onClick={() => setPhase('all')}>Show all bouts</button></p>
          )}
        </div>
      </section>
    </main>
  );
}
