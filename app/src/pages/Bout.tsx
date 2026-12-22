import { type FormEvent, useState } from 'react';
import { Icon } from '../brand/Icon';
import { type Market, type Side, back, payout } from '../demo/markets';
import { SCENARIOS, type Scenario } from '../demo/resolution';
import { Stage } from '../Stage';
import { useResolution } from '../useResolution';

const short = (hex: string) => `${hex.slice(0, 8)}…${hex.slice(-6)}`;

interface Props {
  market: Market;
  update: (m: Market) => void;
  /** Opens with a tampered submission selected. */
  cheat?: boolean;
}

export function Bout({ market, update, cheat }: Props) {
  const { run, start } = useResolution(market, update);
  const [picked, setPicked] = useState<Side | undefined>(market.stake?.side);
  const [amount, setAmount] = useState('50');
  const [scenario, setScenario] = useState<Scenario>(cheat ? 'evidence' : 'valid');
  const settled = market.phase === 'settled';
  const passed = settled ? 6 : run.passed;
  const stake = Number(amount);
  const valid = Number.isInteger(stake) && stake >= 1 && stake <= 1000;

  const play = () => {
    start(scenario);
    document.querySelector('.stage')?.scrollIntoView({ block: 'center' });
  };
  const submitLabel = run.status === 'running' ? 'Checking the proof' : scenario === 'timeout' ? 'Let the deadline pass' : 'Submit the proof';

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (picked && valid) update(back(market, picked, stake));
  };
  const pick = (side: Side) => {
    setPicked(side);
    document.getElementById('stake')?.focus({ preventScroll: false });
  };

  return (
    <main>
      <header className="question">
        <a className="back" href="#/"><Icon name="back" /> All bouts</a>
        <h1>{market.question}</h1>
        <p>{market.when}. {(market.pool.YES + market.pool.NO).toLocaleString('en-GB')} test tokens in the pool.</p>
      </header>
      <Stage market={market} run={run} onPick={pick} picked={picked}>
        {market.phase === 'proving' && (
          <button className="button primary" disabled={run.status === 'running'} onClick={play}>
            {submitLabel}
          </button>
        )}
        {market.phase === 'open' && (
          <button className="button" onClick={() => update({ ...market, phase: 'evidence', when: 'Evidence closes tomorrow' })}>
            Demo: move to evidence
          </button>
        )}
        {market.phase === 'evidence' && (
          <button className="button" onClick={() => update({ ...market, phase: 'proving', when: 'Proof due in two days' })}>
            Demo: move to proving
          </button>
        )}
      </Stage>

      <div className="paper">
        <div className="wrap bout-body">
          <div>
            {market.phase === 'proving' && (
              <section id="choose">
                <h2>Choose what to submit</h2>
                <p>See which submissions settle the bout and which are refused. Pick one, then submit it.</p>
                <fieldset className="scenarios" disabled={run.status === 'running'}>
                  <legend className="sr-only">What to submit</legend>
                  {(Object.keys(SCENARIOS) as Scenario[]).map((key) => (
                    <label key={key}>
                      <input type="radio" name="scenario" value={key} checked={scenario === key} onChange={() => setScenario(key)} />
                      <span><strong>{SCENARIOS[key].label}</strong>{SCENARIOS[key].detail}</span>
                    </label>
                  ))}
                </fieldset>
                <button className="button solid" disabled={run.status === 'running'} onClick={play}>{submitLabel}</button>
              </section>
            )}
            <section>
              <h2>Six checks light the fan</h2>
              <p>
                Each check compares what the proof commits to with what this market expects. In this demo the values are
                computed in your browser and the proof itself is simulated.
              </p>
              <ol className="checks">
                {run.checks.map((check, i) => {
                  const state = i < passed ? 'passed' : run.failed === check ? 'refused' : 'waiting';
                  return (
                    <li key={check.name} data-state={state}>
                      <span className="lamp">{state === 'passed' ? <Icon name="check" /> : state === 'refused' ? <Icon name="cross" /> : i + 1}</span>
                      <div>
                        <strong>{check.name}</strong>
                        <p>{check.detail}</p>
                      </div>
                      {state === 'waiting' ? (
                        <span className="check-wait">Waiting</span>
                      ) : (
                        <dl>
                          <div><dt>Proof</dt><dd title={check.proof}>{short(check.proof)}</dd></div>
                          <div><dt>Market</dt><dd title={check.market}>{short(check.market)}</dd></div>
                        </dl>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
            <section>
              <h2>Evidence</h2>
              <p>
                Anyone can post evidence, so it can also carry instructions aimed at the judge. The template keeps the two
                apart, but no prompt stops this reliably.
              </p>
              {market.phase === 'open' ? (
                <p className="empty">Evidence can be posted once the bout closes to stakes.</p>
              ) : (
                <ul className="bundles">
                  {market.bundles.map((bundle) => (
                    <li key={bundle.title}>
                      <h3>{bundle.title}</h3>
                      <blockquote>{bundle.text}</blockquote>
                    </li>
                  ))}
                </ul>
              )}
              <p className="fine">Each bundle needs its own proof. This demo plays the first one.</p>
            </section>
          </div>

          <aside>
            {market.phase === 'open' && (
              <form className="panel" onSubmit={submit}>
                <h2>Back a side</h2>
                <fieldset className="sides">
                  <legend className="sr-only">Side</legend>
                  {(['YES', 'NO'] as const).map((side) => (
                    <label key={side} data-side={side}>
                      <input
                        type="radio" name="side" checked={picked === side} onChange={() => setPicked(side)}
                        disabled={market.stake && market.stake.side !== side}
                      />
                      {side}
                    </label>
                  ))}
                </fieldset>
                <label className="field-label" htmlFor="stake">Stake, in test tokens</label>
                <input
                  id="stake" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)}
                  aria-invalid={!valid} aria-describedby="stake-help"
                />
                <p id="stake-help" className="help">
                  {!valid
                    ? 'Enter a whole number from 1 to 1,000.'
                    : picked
                      ? `If ${picked} wins at these odds you take ${payout(back(market, picked, stake), picked, stake).toLocaleString('en-GB')}.`
                      : 'Pick a side to see what it would pay.'}
                </p>
                <button className="button solid" disabled={!picked || !valid}>
                  {picked ? `Back ${picked} with ${valid ? stake : 0}` : 'Pick a side first'}
                </button>
              </form>
            )}
            {market.stake ? (
              <div className="panel stake" data-side={market.stake.side}>
                <h2>Your stake</h2>
                <p className="stake-amount">{market.stake.amount} on {market.stake.side}</p>
                <p>
                  {settled && market.answer === market.stake.side
                    ? `Your side won. The fan carries ${payout(market, market.stake.side, market.stake.amount).toLocaleString('en-GB')} test tokens to you.`
                    : settled && market.answer !== 'INVALID'
                      ? 'Your side lost this bout.'
                      : settled || market.phase === 'refunded'
                        ? `${market.stake.amount} test tokens went back to you.`
                        : 'Held until the fan points, or the bout is called off.'}
                </p>
              </div>
            ) : (
              market.phase !== 'open' && (
                <div className="panel">
                  <h2>No stake here</h2>
                  <p>You did not back a side in this bout. <a href="#/">Find one that is open</a>.</p>
                </div>
              )
            )}
            <div className="panel plain">
              <h2>How this bout is judged</h2>
              <p>{market.criteria}</p>
            </div>
            <div className="panel plain">
              <h2>What the light does not mean</h2>
              <p>A lit fan shows which verdict the pinned model gave on this evidence. It does not show that:</p>
              <ul>
                <li>the verdict is true;</li>
                <li>the evidence is complete or honest;</li>
                <li>the model is a good judge.</li>
              </ul>
              <p>Anyone can force a refund by posting a misleading bundle. That problem is still open.</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
