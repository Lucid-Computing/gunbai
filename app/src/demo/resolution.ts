/** Plays a settlement in the browser. The commitments are computed for real; the proof itself is simulated. */
import { type Hex, keccak256, toHex } from 'viem';
import { type ClaimInputs, VERDICT_OUTPUT, actionContext } from '../lib/claim';
import type { Market } from './markets';

export type Scenario = 'valid' | 'evidence' | 'verdict' | 'replay' | 'split' | 'timeout';

export const SCENARIOS: Record<Scenario, { label: string; detail: string }> = {
  valid: { label: 'A matching proof', detail: 'Made for this bout, on this evidence.' },
  evidence: { label: 'Change the evidence', detail: 'One word differs from what was posted.' },
  verdict: { label: 'Swap the verdict', detail: 'The proof says one side, the caller claims the other.' },
  replay: { label: 'Reuse another bout’s proof', detail: 'A real answer to a different question.' },
  split: { label: 'Let the bundles disagree', detail: 'Two bundles lead to different verdicts.' },
  timeout: { label: 'Miss the deadline', detail: 'Nobody submits a proof in time.' },
};

export const REFUNDS: Partial<Record<Scenario, string>> = {
  split: 'Two bundles led to different verdicts.',
  timeout: 'No proof arrived before the deadline.',
};

const SEPOLIA = 11155111;
const MARKET = '0x000000000000000000000000000000000000dEaD';
const PROGRAM = keccak256(toHex('gunbai demo: pinned program'));

function claimFor(market: Market, evidence = market.bundles[0].text): ClaimInputs {
  return {
    modelCommitment: keccak256(toHex('gunbai demo: pinned model')),
    inputCommitment: keccak256(toHex(JSON.stringify([market.question, market.criteria, evidence]))),
    policyCommitment: keccak256(toHex('gunbai demo: pinned policy')),
    context: actionContext(SEPOLIA, MARKET, keccak256(toHex(market.id))),
  };
}

export interface Check {
  name: string;
  detail: string;
  /** What the proof commits to, and what the market expects. */
  proof: Hex;
  market: Hex;
  ok: boolean;
}

/** The six checks, in the order the fan lights. */
export function runChecks(market: Market, scenario: Scenario = 'valid'): Check[] {
  const expected = claimFor(market);
  const proved = claimFor(market, scenario === 'evidence' ? `${market.bundles[0].text} not` : undefined);
  if (scenario === 'replay') proved.context = claimFor({ ...market, id: `${market.id}-other` }).context;
  const swapped = market.answer === 'YES' ? 'NO' : 'YES';
  const claimed = scenario === 'verdict' ? swapped : market.answer;

  const pairs: [string, string, Hex, Hex][] = [
    ['Program', 'The proof comes from the program this market pinned.', PROGRAM, PROGRAM],
    ['Model', 'The verdict comes from the model fixed at creation.', proved.modelCommitment, expected.modelCommitment],
    ['Evidence', 'The model read this question and this bundle, byte for byte.', proved.inputCommitment, expected.inputCommitment],
    ['Policy', 'The prompt template and decoding rule are the agreed ones.', proved.policyCommitment, expected.policyCommitment],
    ['Bout', 'The proof was made for this market, on this chain.', proved.context, expected.context],
    ['Verdict', 'The answer submitted is the answer proved.', keccak256(VERDICT_OUTPUT[market.answer]), keccak256(VERDICT_OUTPUT[claimed])],
  ];
  return pairs.map(([name, detail, proof, want]) => ({ name, detail, proof, market: want, ok: proof === want }));
}
