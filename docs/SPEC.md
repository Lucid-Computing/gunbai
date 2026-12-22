# Specification

Draft for the group, 22 December 2026. It turns the scope of 14 December into something to build against. Decisions marked D1 to D8 are proposed in [DECISIONS.md](DECISIONS.md), not settled.

## 1. What a settled market shows

It shows that the pinned FlashProve verifier accepted a verdict from the committed model, on the exact request the market built, under the committed policy, and that this proof was made for this market action on this chain.

It does not show that:

- the verdict is true, or the model is a good judge;
- the evidence is complete, honest or authentic;
- the committed weights are the ones someone calls by the model's name, or behave like their floating-point version (FlashProve proves a fixed-point integer model);
- the proof systems underneath (FlashProve, the zkVM, its final SNARK and trusted setup) are sound. Those are assumptions, and each backend publishes its own in a [soundness descriptor](https://github.com/ethereum/erc-8551/blob/main/docs/SOUNDNESS_DESCRIPTOR.md).

## 2. The claim

ERC-8551's `InferenceClaim`. Its digest is the only public value a guest commits.

| Field | Value in this project | Status |
| --- | --- | --- |
| `modelCommitment` | The model and proof-system configuration, without any zkVM program key | D1 |
| `inputCommitment` | `keccak256` of the exact FlashProve request bytes the market builds from its template, question and evidence | D2 |
| `outputCommitment` | `keccak256(output)`, where `output` is one byte: `0x01` YES, `0x02` NO, `0x03` INVALID | Implemented |
| `policyCommitment` | The decoding policy (exact match) and the prompt template hash | Preimage to define in M1 |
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

Invariants to test from M1: a market settles at most once; it never settles without a verified claim; money paid out never exceeds money paid in; after the deadline anyone can always reach fallback.

## 4. Backends

A backend is a guest, an [`IProofBackend`](https://github.com/ethereum/erc-8551/blob/main/src/reference/IProofBackend.sol) adapter for the vendor's on-chain verifier, and an instance of the reference `ZkVmWrappedVerifier` that pins the guest's program key. The market sees only `IInferenceVerifier`. The [`add-backend`](../.agents/skills/add-backend/SKILL.md) skill holds the checklist.

| | SP1 | ZisK |
| --- | --- | --- |
| Adapter | `Sp1Backend`, from ethereum/erc-8551 | To write |
| Notes | [prover/sp1](../prover/sp1/README.md) | [prover/zisk](../prover/zisk/README.md) |

Both guests run the same pinned FlashProve verifier, refuse everything but its exact-match acceptance, and commit `judge_claim::Claim::digest`. If a guest splits a FlashProve stage into several proofs, each piece commits the state it starts from and the state it ends in, and the final guest checks that the pieces chain with no gap and all belong to the same call.

**Same claim, two proofs.** M3 needs one digest that both verifiers accept. The digest includes the market address and action, so both proofs are made for the same action and the second verifier is checked with a static call (D4).

## 5. Threats to answer before M1 closes

| Threat | Answer today |
| --- | --- |
| Evidence that carries instructions to the judge | None in the mechanism. The template separates evidence from instructions, but no prompt stops this reliably. State it wherever a verdict is shown |
| Evidence that carries the model's control tokens | D2: the contract refuses any token ID outside the plain-text range |
| Junk bundles posted to force a refund, or to raise proving cost | Open: D5 |
| A proof replayed for another market, action or chain | `context`, with negative controls |
| A proof from another program or another verifier version | Pinned program key and adapter, with negative controls |
| Proving slower than the deadline | Fallback. Size the window from [MEASUREMENTS.md](MEASUREMENTS.md): one SP1 request stage has taken 60 to 87 minutes |
| A soundness bug in one backend | The market pins one verifier. Requiring both proofs would remove this single point, at twice the proving cost: noted in D4, not planned for the MVP |

## 6. Out of scope

Mainnet, real money, integration with an existing market, claims about the judge's accuracy, and proving the model inside a zkVM.
