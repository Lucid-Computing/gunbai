# ZisK route

Not started in this repository. The ZisK track reports that FlashProve's `cp_verify` stages and Sekisho's aggregation guest run in the ZisK emulator (22 December 2026). Bring that port here first, then build on it.

## What to put here

| Path | What |
| --- | --- |
| `guest/` | The stage guest and the aggregation guest, which commits `judge_claim::Claim::digest` |
| `host/` | Input packing, emulator runs, proving |
| `../../contracts/src/ZiskBackend.sol` | The `IProofBackend` adapter |

Pin FlashProve at `9e2bdd8ff5bf9c62f18263d7dac189b0400b260c`, the commit [Sekisho](https://github.com/Lucid-Computing/sekisho/tree/main/wrapper) uses, so its proofs and configuration files work as test inputs.

Keep the attribution when code moves here: Sekisho's `wrapper/NOTICE` names the files it derived from other projects.

## Facts the adapter depends on

Read from ZisK's source at `v1.5.0-alpha` on 22 December 2026. Check them again at the version you pin.

1. **Entry point.** `verifySnarkProof(bytes32 programVK, bytes32 rootCVadcopFinal, bytes publicValues, bytes proofBytes)` on [`ZiskVerifier`](https://github.com/0xPolygonHermez/zisk/blob/v1.5.0-alpha/zisk-contracts/blake3/ZiskVerifier.sol). It reverts on a bad proof. Do not call `verifyProof`: it checks a proof with no ZisK statement attached.
2. **Two keys to pin, not one.** `programVK` and `rootCVadcopFinal` must both be constants of our contracts. `programId` carries the first; make the second an immutable of the adapter. For a plain proof it is `getRootCVadcopFinal()`; for an aggregated proof it is the recurser's own key. Chained request pieces are likely to need the second form: confirm which with ZisK.
3. **Public values are 512 bytes, not 32.** The contract hashes all 64 public outputs, each as 8 little-endian bytes. `ZkVmWrappedVerifier` passes the 32-byte digest, so the adapter must expand it to ZisK's layout. `cargo-zisk-dev export-solidity-calldata` prints the real layout for a proof: write the expansion against that output, not from memory.
4. **Reduction.** ZisK takes SHA-256 of the exact bytes, then reduces the hash modulo the BLS12-381 scalar field. ERC-8551 forbids reducing the commitment itself unchecked; here only the hash is reduced. State this in the adapter's review.
5. **No version selector in the proof.** `VERSION()` returns a string. Pin the verifier address directly and check `VERSION()` at deployment.
6. **Gas.** The verifier forwards all remaining gas to the EIP-2537 precompiles, which burn it on a malformed point. The reference verifier caps this at the adapter's `maxVerifyGas`: measure a valid check, then add a margin.
7. **Licence.** `ZiskVerifier.sol` and `IZiskVerifier.sol` carry AGPL-3.0 headers; `PilfflonkVerifier.sol` is MIT or Apache-2.0. Declare the one function we call in our own file.

## Questions for the ZisK track

- Which route does ZisK recommend for four FlashProve stages plus a split request stage: proofs verified inside a guest, or the recurser?
- Which hardware should the published benchmark use?
- Will ZisK deploy a `ZiskVerifier` on Sepolia, or do we deploy the released source?
