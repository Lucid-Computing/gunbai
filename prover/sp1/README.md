# SP1 route

Not started in this repository. The route itself works: [Sekisho](https://github.com/Lucid-Computing/sekisho/tree/main/wrapper) runs the pinned FlashProve verifier in SP1 in four stages, aggregates them, and had two Groth16 proofs accepted on Sepolia on 9 December 2026.

What changes here is the last guest. Sekisho's commits its own claim format (`sekisho.claim.v1`). Ours checks the same stage journals and commits `judge_claim::Claim::digest`, with the market's `context` as an input. That gives a new program key.

| Pin | Value | Source |
| --- | --- | --- |
| FlashProve | `9e2bdd8ff5bf9c62f18263d7dac189b0400b260c` | Sekisho `wrapper/README.md` |
| Stage guest `cpv.elf` | SHA-256 `b61e2472261c3de6c944b4617627877cb0a343a3610d1046223e4f761003d30a` | Sekisho `wrapper/core/src/pins.rs` |
| SP1 SDK | 6.10.0 | Sekisho `wrapper/guest/Cargo.toml` |
| SP1 verifier on Sepolia | `0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2`, selector `0x4388a21c` | [ERC-8551 deployments](https://github.com/ethereum/erc-8551/blob/main/deployments/11155111.json) |

Keep the attribution when code moves here: Sekisho's `wrapper/NOTICE` names the files derived from flashprove-sp1-ethereum. Proving on Succinct's network spends money, so each run needs a maintainer's approval.
