import { expect, test } from 'vitest';
import { MARKETS, back, odds, payout } from './markets';
import { type Scenario, runChecks } from './resolution';

const market = MARKETS[0];

test('a matching proof passes all six checks, for every market', () => {
  for (const m of MARKETS) expect(runChecks(m).map((c) => c.ok)).toEqual(Array(6).fill(true));
});

test.each<[Scenario, string]>([
  ['evidence', 'Evidence'],
  ['verdict', 'Verdict'],
  ['replay', 'Bout'],
])('%s is refused by the %s check alone', (scenario, name) => {
  expect(runChecks(market, scenario).filter((c) => !c.ok).map((c) => c.name)).toEqual([name]);
});

test('backing a side moves the odds and never pays out more than the pool', () => {
  const backed = back(market, 'NO', 1000);
  expect(odds(backed)).toBeLessThan(odds(market));
  expect(backed.stake).toEqual({ side: 'NO', amount: 1000 });
  expect(payout(backed, 'NO', backed.pool.NO)).toBeLessThanOrEqual(backed.pool.YES + backed.pool.NO);
});
