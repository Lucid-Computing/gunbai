import { useCallback, useEffect, useRef, useState } from 'react';
import type { Market } from './demo/markets';
import { type Check, REFUNDS, type Scenario, runChecks } from './demo/resolution';

const STEP_MS = 460;

export type Run = { status: 'idle' | 'running' | 'refused'; passed: number; checks: Check[]; failed?: Check };

/** Runs the six checks one at a time, then settles, refuses or refunds. */
export function useResolution(market: Market, update: (market: Market) => void) {
  const [run, setRun] = useState<Run>({ status: 'idle', passed: 0, checks: runChecks(market) });
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = useCallback(
    (scenario: Scenario) => {
      window.clearTimeout(timer.current);
      const checks = runChecks(market, scenario);
      const refund = REFUNDS[scenario];
      if (refund) {
        setRun({ status: 'idle', passed: 0, checks });
        update({ ...market, phase: 'refunded', when: 'Refunded just now', refund });
        return;
      }
      const step = (passed: number) => {
        if (passed === checks.length) {
          setRun({ status: 'idle', passed, checks });
          update({ ...market, phase: 'settled', when: 'Settled just now' });
        } else if (!checks[passed].ok) {
          setRun({ status: 'refused', passed, checks, failed: checks[passed] });
        } else {
          setRun({ status: 'running', passed: passed + 1, checks });
          timer.current = window.setTimeout(() => step(passed + 1), STEP_MS);
        }
      };
      setRun({ status: 'running', passed: 0, checks });
      timer.current = window.setTimeout(() => step(0), STEP_MS);
    },
    [market, update],
  );

  return { run, start };
}
