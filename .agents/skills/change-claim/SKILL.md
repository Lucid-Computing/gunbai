---
name: change-claim
description: Change anything that enters the ERC-8551 claim digest - a commitment, the verdict encoding, the action context, a type string - and keep Solidity, Rust and TypeScript in agreement. Use when editing fixtures/claim-vector.json, contracts/src/Verdict.sol, prover/claim or app/src/lib/claim.ts, when a digest test fails, or when asked to add a verdict or bind a new value.
---

# Change the claim

The guest's program key depends on this code. After a change, every existing proof stops verifying. Do it on purpose.

1. **Check that it is decided.** Read the row in `docs/DECISIONS.md`. If it is only proposed, stop and ask. If there is no row, add one and ask.
2. **Prefer no change.** `context` and `inputCommitment` can already bind most new values. A change to the ERC's own type strings is out of our hands: it goes to ERC-8551.
3. **Edit `docs/SPEC.md` § 2 first.**
4. **Compute the new expected values with `cast`**, never with the code under test:

   ```sh
   cast keccak "<type string>"
   cast keccak $(cast abi-encode "f(bytes32,bytes32,bytes32,bytes32,bytes32,bytes32)" <typehash> <model> <input> <output> <policy> <context>)
   ```

5. **Update all of these in one pull request:** `fixtures/claim-vector.json`, `contracts/src/Verdict.sol`, `prover/claim/src/lib.rs`, `app/src/lib/claim.ts`.
6. **Add a negative control** for a new binding: change the bound value and show that the digest differs, or that the contract refuses.
7. **Run `make check`.** Then break one implementation on purpose, confirm that its test fails, and put it back.
8. **Say in the pull request** which program keys and deployments the change retires, and ask for a reviewer from each track.
