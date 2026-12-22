# Measurements

Every number this project quotes starts here. **Measured** was run from this repository, with the command. **Cited** comes from a public page we link. **Reported** was told to us and not reproduced: do not publish it.

Add rows with the [`record-measurement`](../.agents/skills/record-measurement/SKILL.md) skill.

## SP1

Full-size FlashProve call (Llama 4 Maverick shape, 1,024 tokens), wrapped to Groth16.

| What | Value | Conditions | Status |
| --- | --- | --- | --- |
| Cycles, all four stages | 280,086,366,011 | SP1 SDK 6.10.0, execute mode, Apple M3 Max, 4 Dec 2026, one run | Cited: [Sekisho wrapper](https://github.com/Lucid-Computing/sekisho/blob/main/wrapper/README.md#numbers) |
| Cycles: key, leaf, request, parent | 21.65 B, 18.45 B, 237.64 B, 2.35 B | Same run | Cited: same page |
| Request stage proving time | 60.4 and 87.4 min | Succinct prover network, 8 Dec 2026, two proofs | Cited: [Sekisho S1 results](https://github.com/Lucid-Computing/sekisho/blob/main/docs/spikes/S1-results.md#real-wraps-sepolia-d1-and-d2) |
| Cost per wrap | About 108.6 PROVE | Half of the 217.2 PROVE balance change over two wraps, 8 Dec 2026 | Cited: [same page](https://github.com/Lucid-Computing/sekisho/blob/main/docs/spikes/S1-results.md#cost) |
| Final proof | 356 bytes | SP1 circuit v6.1.0, Groth16 over BN254 | Cited: same page |
| Gas, one proof check | 237,595 | `NativeValuesZkVmVerifier` through `Sp1Backend`, Sepolia fork at block 12317755, forge 1.10.1 | Cited: [ERC-8551 guide](https://github.com/ethereum/erc-8551/blob/main/docs/EXTENDING_PROOF_SYSTEMS.md) |

## ZisK

| What | Value | Conditions | Status |
| --- | --- | --- | --- |
| Steps: key, leaf, request | 16.4 B, 13.3 B, 215.8 B | Full-size stages in the emulator; ZisK version, input and machine not stated | Reported by the ZisK track, 22 Dec 2026 |
| Step limit of one proof | 68,719,476,736 (2^36) | v1.5.0-alpha | Cited: [ZisK limits](https://github.com/0xPolygonHermez/zisk/blob/v1.5.0-alpha/book/developer/limits.md) |
| Pieces the request stage needs | At least 4 | 215.8 / 68.7 = 3.14, rounded up, with no overhead for chaining | Derived from the two rows above |
| Final proof | 7,360 bytes | v1.5.0-alpha, pilfflonk over BLS12-381 | Cited: [`ZiskVerifier.sol`](https://github.com/0xPolygonHermez/zisk/blob/v1.5.0-alpha/zisk-contracts/blake3/ZiskVerifier.sol) |

SP1 cycles and ZisK steps are different units on different instruction sets. Compare the backends on time, hardware, cost and gas, never on these counts.
