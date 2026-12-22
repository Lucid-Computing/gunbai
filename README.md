# Gunbai

**A prediction market that settles only on a verified proof of an LLM judge's verdict, wrapped for Ethereum with [ZisK](https://github.com/0xPolygonHermez/zisk) and checked through [ERC-8551](https://github.com/ethereum/ERCs/pull/2340).**

> [!IMPORTANT]
> **Status: M0, scope not yet agreed.** Nothing is deployed and no market has been resolved. This is a testnet proof of concept with no real money and no audit.

The contract settles an outcome after it checks a proof that a pinned model, under a pinned prompt and decoding policy, gave that verdict on a committed evidence bundle. The proof does **not** show that the verdict is true, or that the evidence is complete or honest. Trust in the oracle moves to the evidence, so the evidence is public and open to challenge.

Gunbai (軍配) takes its name from the fan a sumo referee points at the winner of a bout. Ringside judges can dispute the call and order a rematch, and sponsors' prize money reaches the winner on the same fan.

## How it works

```mermaid
flowchart LR
    E["Public evidence<br/>bundle"] --> R["Request built from<br/>pinned template"]
    R --> F["FlashProve proves<br/>the model's verdict"]
    F --> Z["ZisK guest checks<br/>the FlashProve proof"]
    Z --> V["ZisK verifier<br/>on Ethereum"]
    V --> M["Market settles<br/>YES, NO or INVALID"]
    M -. "no proof in time,<br/>or bundles disagree" .-> B["Refund"]
```

The model is not proved inside the zkVM. FlashProve proves the inference; ZisK only runs FlashProve's verifier and turns its answer into a proof Ethereum can check.

## Quickstart

You need [Foundry](https://getfoundry.sh) v1.10.1, Rust 1.99.1 (rustup reads the pin), Node.js 22 or later with [pnpm](https://pnpm.io), and Python 3.10 or later.

```sh
make check
```

It runs everything CI runs. No ZisK toolchain, GPU, key or RPC endpoint is needed.

## What is here

| Path | What | State |
| --- | --- | --- |
| [`docs/`](docs/) | [Specification](docs/SPEC.md), [milestones](docs/MILESTONES.md), [decisions](docs/DECISIONS.md), [measurements](docs/MEASUREMENTS.md) | Draft for the group |
| [`fixtures/claim-vector.json`](fixtures/claim-vector.json) | One claim digest that Solidity, Rust and TypeScript must all reproduce | Working |
| [`contracts/`](contracts/) | Foundry project. Verdict encoding today; the market in M3 | Started |
| [`prover/claim/`](prover/claim/) | Rust crate the guest uses to compute the claim digest | Working |
| [`prover/zisk/`](prover/zisk/README.md) | ZisK guest and proving | Not started here; port in progress elsewhere |
| [`app/`](app/) | React web app | Placeholder page |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents start from [AGENTS.md](AGENTS.md). Report vulnerabilities as [SECURITY.md](SECURITY.md) describes.

## Related work

- [Sekisho](https://github.com/Lucid-Computing/sekisho): the same pipeline gating bridge withdrawals, with two real verdicts settled on Sepolia. This project reuses its design.
- [ethereum/erc-8551](https://github.com/ethereum/erc-8551): the interfaces and reference verifier used here.
- [FlashProve](https://github.com/anthropics/FlashProve): the inference proof system.
- [ZisK](https://github.com/0xPolygonHermez/zisk): the zkVM that wraps the proof for Ethereum.

## Licence

[Apache-2.0](LICENSE), proposed ([decision D7](docs/DECISIONS.md)).
