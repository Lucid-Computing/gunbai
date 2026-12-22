import type { CSSProperties, ReactNode } from 'react';
import { Frog, Hare, Tanuki } from './brand/Cast';
import { Clouds } from './brand/Clouds';
import { type FanPose, Gunbai } from './brand/Gunbai';
import { type Market, type Side, odds } from './demo/markets';
import type { Run } from './useResolution';

interface Props {
  market: Market;
  run: Run;
  /** Called with a side while the market is open. */
  onPick?: (side: Side) => void;
  picked?: Side;
  /** The one action that belongs under the fan. */
  children?: ReactNode;
}

const SIDES = [
  { side: 'YES', field: 'east', name: 'East', kanji: '東' },
  { side: 'NO', field: 'west', name: 'West', kanji: '西' },
] as const;

export function Stage({ market, run, onPick, picked, children }: Props) {
  const yes = odds(market);
  const settled = market.phase === 'settled';
  const refunded = market.phase === 'refunded';
  const winner = settled && market.answer !== 'INVALID' ? market.answer : undefined;

  const pose: FanPose =
    winner === 'YES' ? 'east' : winner === 'NO' ? 'west' : settled ? 'level' : run.status === 'refused' ? 'refused' : 'rest';
  const lit = settled ? 6 : run.status === 'refused' ? 0 : run.passed;
  // While checks run the fan stands upright: it favours nobody.
  const lean = run.status === 'running' ? 0 : (50 - yes) * 0.5;
  const seam = Math.min(54, Math.max(46, yes));
  const split = winner === 'YES' ? 100 : winner === 'NO' ? 0 : seam;

  const status = winner
    ? `The fan points to ${winner}.`
    : settled
      ? 'The verdict is INVALID. The fan is lit but points to nobody.'
      : refunded
        ? `Bout called off. ${market.refund} Every stake goes back.`
        : run.status === 'refused'
          ? `Proof refused at the ${run.failed?.name.toLowerCase()} check. The fan stays dark.`
          : run.status === 'running'
            ? `${run.passed} of 6 checks passed.`
            : 'The fan leans with the odds. It points only for a proof.';

  return (
    <section
      className="stage"
      data-phase={market.phase}
      data-winner={winner}
      data-run={run.status}
      style={{ '--split': `${split}%`, '--seam': `${seam}%` } as CSSProperties}
      aria-label="The bout"
    >
      <div className="arena">
        <div className="ring">
        <div className="field east"><Clouds /></div>
        <div className="field west"><Clouds /></div>
        {SIDES.map((s) => (
          <span key={s.side} className={`kanji ${s.field}`} lang="ja" aria-hidden="true">{s.kanji}</span>
        ))}
        <Hare />
        <Frog />
        </div>
        {refunded ? <Tanuki /> : <Gunbai pose={pose} lit={lit} lean={lean} />}
        <p className="demo-tag">Demo: not verified by proof</p>
      </div>
      <div className="corners">
        {SIDES.map(({ side, field, name }) => {
          const share = side === 'YES' ? yes : 100 - yes;
          const other = market.stake && market.stake.side !== side;
          return (
            <div key={side} className={`corner ${field}`} data-lost={winner && winner !== side ? '' : undefined}>
              <p className="corner-side">
                <strong>{side}</strong>
                <span>{name}</span>
              </p>
              <p className="corner-odds">{share}%</p>
              {market.phase === 'open' && onPick ? (
                <button className="button on-dye" aria-pressed={picked === side} disabled={other} onClick={() => onPick(side)}>
                  {picked === side ? `${side} picked` : `Pick ${side}`}
                </button>
              ) : (
                <p className="corner-note">
                  {winner === side ? 'Wins the bout' : winner ? 'Loses the bout' : settled || refunded ? 'Stakes returned' : 'Stakes locked'}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div className="call">
        <p role="status">{status}</p>
        {children}
        {settled && (
          <p className="limit">
            This shows which verdict the judge gave, not that it is true. Evidence can carry instructions to the judge,
            and no prompt stops this reliably.
          </p>
        )}
      </div>
    </section>
  );
}
