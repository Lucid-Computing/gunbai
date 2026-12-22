import { expect, test } from 'vitest';
import type { Address, Hex } from 'viem';
import vector from '../../../fixtures/claim-vector.json';
import { type ClaimInputs, VERDICT_OUTPUT, type Verdict, actionContext, claimDigest } from './claim';

test('context matches the shared vector', () => {
  expect(actionContext(vector.chainId, vector.market as Address, vector.actionId as Hex)).toBe(vector.context);
});

test('the vector covers every verdict, in order', () => {
  expect(vector.verdicts.map((v) => v.verdict)).toEqual(Object.keys(VERDICT_OUTPUT));
});

test.each(vector.verdicts)('$verdict digest matches the shared vector', ({ verdict, output, claimDigest: want }) => {
  expect(VERDICT_OUTPUT[verdict as Verdict]).toBe(output);
  expect(claimDigest(vector as unknown as ClaimInputs, verdict as Verdict)).toBe(want);
});
