---
name: add-backend
description: Build, port or upgrade a proving backend behind ERC-8551 - the zkVM guest that runs the FlashProve verifier, the IProofBackend adapter, the pinned verifier contract and its tests. Use for work in prover/sp1 or prover/zisk, for a ZisK or SP1 version bump, for a new on-chain verifier or program key, or when a wrapped proof does not verify on chain.
---

# Add or upgrade a backend

Read first: the backend's `prover/<name>/README.md`, `docs/SPEC.md` § 4, and ERC-8551's [adapter guide](https://github.com/ethereum/erc-8551/blob/main/docs/EXTENDING_PROOF_SYSTEMS.md), which holds the full requirements. Read the vendor's code at the tag you pin. Do not rely on memory of its API.

## 1. Guest

- Run the pinned FlashProve commit, the same one as the other backend. Do not re-implement a check it already makes.
- Commit exactly 32 bytes: `judge_claim::Claim::digest`. Take `context` as an input.
- Any refusal must end in a run that cannot be proved. Test it: in some zkVMs an ordinary exit still gives a valid proof.
- Emulator or execute mode can skip checks, such as verifying inner proofs. List what it skips.
- If a stage is split, each piece commits its start and end state, and the last guest checks that they chain and belong to one call.
- Build reproducibly. Record the program key, the binary's SHA-256 and the build command.

**Gate:** output matches the native verifier on the small and full-size examples, and a changed proof, request, configuration and model ID are each refused.

## 2. Adapter

Write the tests first. The adapter calls one vendor verifier address directly, never a router or a proxy, and holds every extra key as an immutable.

| Case | Expected |
| --- | --- |
| Valid proof | `(true, WrappedValidityProof)` |
| One changed proof byte | Refused, within `maxVerifyGas` |
| Another program key | Refused |
| Changed public values | Refused |
| Public values equal modulo the scalar field | Refused |
| Another version, selector or recursion root | Refused |
| Vendor verifier of another version at deployment | Deployment reverts |
| Too little gas from the caller | `InsufficientProofGas` |

For each check in the adapter, remove it and confirm that a test fails.

**Gate:** all cases pass on a Sepolia fork against the vendor's deployed verifier, with a real proof.

## 3. Verifier and record

- Deploy the reference `ZkVmWrappedVerifier(adapter, programKey)` unchanged. A deployment is a public transaction: prepare the command and stop for a maintainer.
- Write the soundness descriptor to `deployments/<chainId>.json`, in ERC-8551's format: versions, keys, trusted setup, audits, stated soundness.
- Record steps, time, memory, cost and gas with the `record-measurement` skill.

**Gate:** both backends accept the same digest, each with its own proof.

## Report

Say which gates passed, on which commit, and what was not run. "Works in the emulator" is not "proved", and "proved" is not "verified on chain".
