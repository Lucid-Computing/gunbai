# Specification

Draft for the group, 22 December 2026. It turns the scope of 14 December into something to build against. Decisions marked D1 to D8 are proposed in [DECISIONS.md](DECISIONS.md), not settled.

## 1. What a settled market shows

It shows that the pinned FlashProve verifier accepted a verdict from the committed model, on the exact request the market built, under the committed policy, and that this proof was made for this market action on this chain.

It does not show that:

- the verdict is true, or the model is a good judge;
- the evidence is complete, honest or authentic;
- the committed weights are the ones someone calls by the model's name, or behave like their floating-point version (FlashProve proves a fixed-point integer model);
- the proof systems underneath (FlashProve, ZisK, its final SNARK and trusted setup) are sound. Those are assumptions, stated in a [soundness descriptor](https://github.com/ethereum/erc-8551/blob/main/docs/SOUNDNESS_DESCRIPTOR.md).

## 2. The claim

ERC-8551's `InferenceClaim`. Its digest is the only public value the guest commits.

| Field | Value in this project | Status |
| --- | --- | --- |
| `modelCommitment` | The model, the FlashProve configuration and the FlashProve verifier as built for ZisK | D1 |
| `inputCommitment` | `keccak256` of the exact FlashProve request bytes the market builds from its template, question and evidence | D2 |
| `outputCommitment` | `keccak256(output)`, where `output` is one byte: `0x01` YES, `0x02` NO, `0x03` INVALID | Implemented |
| `policyCommitment` | The decoding policy (exact match) and the prompt template hash | Preimage to define before M2 |
| `context` | `actionContext(market, actionId)`: chain ID, market contract and action | Implemented |

[`fixtures/claim-vector.json`](../fixtures/claim-vector.json) fixes the encoding. `contracts/`, `prover/claim` and `app/` each check it.

Any other output, including an empty or longer one, is refused. An INVALID verdict means the evidence does not decide the question; it refunds.

## 3. The market

One binary market fixes, at creation and for good: the question, the resolution criteria, the resolution time, the challenge window, the proof deadline, the template, `modelCommitment`, `policyCommitment` and the verifier.

```mermaid
stateDiagram-v2
    [*] --> Open
    Open --> Evidence: resolution time passes,<br/>first bundle posted
    Evidence --> Proving: challenge window closes
    Proving --> Settled: every bundle has a verified verdict,<br/>and all agree
    Proving --> Fallback: verdicts differ,<br/>or the deadline passes
    Open --> Fallback: no bundle by the deadline
    Settled --> [*]
    Fallback --> [*]
```

- Each posted bundle is one ERC-8551 action. `settleAction` records its verdict; the market resolves when all of them agree.
- `settleAction` and `triggerFallback` are open to anyone, as the ERC requires.
- Fallback refunds every position in the MVP.
- Collateral is a test token with no value. No mainnet.

Invariants to test from the first version of the market: a market settles at most once; it never settles without a verified claim; money paid out never exceeds money paid in; after the deadline anyone can always reach fallback.

## 4. The ZisK backend

It has three parts: the guest, an [`IProofBackend`](https://github.com/ethereum/erc-8551/blob/main/src/reference/IProofBackend.sol) adapter for ZisK's on-chain verifier, and an instance of the reference `ZkVmWrappedVerifier` that pins the guest's program key. The market sees only `IInferenceVerifier`. The adapter does not exist yet: [prover/zisk](../prover/zisk/README.md) holds what it depends on, and the [`zisk-backend`](../.agents/skills/zisk-backend/SKILL.md) skill holds the checklist.

The guest runs the pinned FlashProve verifier, refuses everything but its exact-match acceptance, and commits `judge_claim::Claim::digest`. Where a FlashProve stage is split into several proofs, each piece commits the state it starts from and the state it ends in, and the final guest checks that the pieces chain with no gap and all belong to the same call.

## 5. Threats to answer before M3 closes

| Threat | Answer today |
| --- | --- |
| Evidence that carries instructions to the judge | None in the mechanism. The template separates evidence from instructions, but no prompt stops this reliably. State it wherever a verdict is shown |
| Evidence that carries the model's control tokens | D2: the contract refuses any token ID outside the plain-text range |
| Junk bundles posted to force a refund, or to raise proving cost | Open: D5 |
| A proof replayed for another market, action or chain | `context`, with negative controls |
| A proof from another program or another verifier version | Pinned keys and adapter, with negative controls |
| Proving slower than the deadline | Fallback. Size the window from [MEASUREMENTS.md](MEASUREMENTS.md): no ZisK proving time is recorded yet |
| A soundness bug in ZisK or FlashProve | None: the market relies on one proof of each. ZisK v1.5.0-alpha is still under audit (D8). State it wherever a result is shown |

## 6. Out of scope

Mainnet, real money, integration with an existing market, claims about the judge's accuracy, proving the model inside a zkVM, and any zkVM other than ZisK.
