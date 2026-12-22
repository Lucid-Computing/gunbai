import { type Address, type Hex, encodeAbiParameters, keccak256, parseAbiParameters, toHex } from 'viem';

/** The judge's answer, as the one-byte `output` of `settleAction` (contracts/src/Verdict.sol). */
export const VERDICT_OUTPUT = { YES: '0x01', NO: '0x02', INVALID: '0x03' } as const satisfies Record<string, Hex>;
export type Verdict = keyof typeof VERDICT_OUTPUT;

const CLAIM_TYPEHASH = keccak256(
  toHex(
    'InferenceClaim(bytes32 modelCommitment,bytes32 inputCommitment,bytes32 outputCommitment,bytes32 policyCommitment,bytes32 context)',
  ),
);
const CONTEXT_TYPEHASH = keccak256(
  toHex('InferenceActionContext(uint256 chainId,address consumer,bytes32 actionId)'),
);

/** ERC-8551 `InferenceClaims.actionContext`. */
export function actionContext(chainId: number, market: Address, actionId: Hex): Hex {
  return keccak256(
    encodeAbiParameters(parseAbiParameters('bytes32, uint256, address, bytes32'), [
      CONTEXT_TYPEHASH,
      BigInt(chainId),
      market,
      actionId,
    ]),
  );
}

export interface ClaimInputs {
  modelCommitment: Hex;
  inputCommitment: Hex;
  policyCommitment: Hex;
  context: Hex;
}

/** ERC-8551 `InferenceClaims.hashClaim` for a market verdict. */
export function claimDigest(claim: ClaimInputs, verdict: Verdict): Hex {
  return keccak256(
    encodeAbiParameters(parseAbiParameters('bytes32, bytes32, bytes32, bytes32, bytes32, bytes32'), [
      CLAIM_TYPEHASH,
      claim.modelCommitment,
      claim.inputCommitment,
      keccak256(VERDICT_OUTPUT[verdict]),
      claim.policyCommitment,
      claim.context,
    ]),
  );
}
