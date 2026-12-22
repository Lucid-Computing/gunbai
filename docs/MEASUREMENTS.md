# Measurements

Every number this project quotes starts here. **Measured** was run from this repository, with the command. **Cited** comes from a public page we link. **Reported** was told to us and not reproduced: do not publish it.

Add rows with the [`record-measurement`](../.agents/skills/record-measurement/SKILL.md) skill.

## ZisK

| What | Value | Conditions | Status |
| --- | --- | --- | --- |
| Steps: key, leaf, request | 16.4 B, 13.3 B, 215.8 B | Full-size stages in the emulator; ZisK version, input and machine not stated | Reported by the ZisK track, 22 Dec 2026 |
| Step limit of one proof | 68,719,476,736 (2^36) | v1.5.0-alpha | Cited: [ZisK limits](https://github.com/0xPolygonHermez/zisk/blob/v1.5.0-alpha/book/developer/limits.md) |
| Pieces the request stage needs | At least 4 | 215.8 / 68.7 = 3.14, rounded up, with no overhead for chaining | Derived from the two rows above |
| Final proof | 7,360 bytes | v1.5.0-alpha, pilfflonk over BLS12-381 | Cited: [`ZiskVerifier.sol`](https://github.com/0xPolygonHermez/zisk/blob/v1.5.0-alpha/zisk-contracts/blake3/ZiskVerifier.sol) |

Not recorded yet: proving time, memory, hardware, cost and gas.
