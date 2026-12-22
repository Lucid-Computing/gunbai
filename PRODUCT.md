# Product

<!-- impeccable:product-schema 1 -->

Product context for design work. [docs/SPEC.md](docs/SPEC.md) and [docs/DECISIONS.md](docs/DECISIONS.md) win where they differ.

## Platform

web

## Users

**Primary:** partners and ecosystem teams evaluating the collaboration. They need to see credible, reproducible results quickly, and to tell what is proved from what is assumed.

**Others the mechanism serves:** people who take a position, post evidence, settle a market or trigger its fallback on a testnet. Settlement and fallback are open to anyone.

## Product Purpose

Gunbai is a testnet proof of concept: a prediction market that settles only on a verified proof that a pinned model gave a verdict on a committed evidence bundle.

gunbai.win is a working app first. The market application is the product, and explanation supports the tasks inside it. Partners judge the project by using or inspecting a real market, not by reading a pitch.

Success is one market resolved end to end on Sepolia with a real ZisK proof, where a changed bundle and a changed verdict are both refused (milestone M3), then a public demo in which every number carries its conditions (M4).

## Positioning

The market contract settles an outcome only after it checks a proof of which model gave which verdict, on which evidence, under which policy. Trust in the oracle moves to the evidence, so the evidence is public and open to challenge.

## Operating Context

- A market moves through Open, Evidence and Proving, then ends Settled or in Fallback. Verdicts are YES, NO or INVALID.
- Fallback refunds every position. It follows a missed deadline, no evidence, or bundles whose verdicts differ.
- FlashProve proves the inference. ZisK wraps that proof for Ethereum. The market sees an ERC-8551 verifier.
- Planned app surfaces: market page, evidence reader and claim inspector.

## Capabilities and Constraints

- Today the app is a design demo on made-up markets, labelled as not verified by proof. No market is deployed and none has been resolved.
- Stack: React, Vite, TypeScript and viem, deployed as static files on Cloudflare Workers.
- Testnet only. Collateral is a test token with no value. There is no audit.
- Evidence is hostile input. The app shows it as data and never follows or executes it.
- No mock result appears without the label "not verified by proof".
- A page that shows a verdict states that evidence can carry instructions to the judge, and that no prompt stops this reliably.
- A page that shows a ZisK result states the ZisK version and its audit status.
- Proposed, not settled: evidence as token IDs with the decoded text beside them (D2), the model (D3), one verifier fixed per market (D4), Sepolia (D6), the ZisK version (D8).
- Open: how to stop junk evidence bundles (D5). Anyone can force a refund by posting a misleading bundle. If the MVP ships without an answer, the page says so.

## Brand Commitments

- Gunbai has its own identity. Lucid is credited in text only, without its mark, colours or type.
- The name is Gunbai (軍配), the fan a sumo referee points at the winner of a bout. Ringside judges can dispute the call and order a rematch.
- Voice: plain, short sentences, active voice, British spelling, no em or en dashes.
- Say "verified", "bound", "proof-gated" and "verifiable resolution". Never say that the oracle is trust-free, that the verdict is true, or that anything is safe because it is proved.
- Naming a partner or using its logo in public text needs a maintainer's approval first.
- The mark, wordmark and files are in [app/public/brand/](app/public/brand/). The app shows how to use them on its brand kit page.

## Evidence on Hand

- [fixtures/claim-vector.json](fixtures/claim-vector.json): one claim digest that Solidity, Rust and TypeScript all reproduce.
- [docs/MEASUREMENTS.md](docs/MEASUREMENTS.md): the only source for numbers, each with its conditions and status. Never publish one marked reported.
- [docs/SPEC.md](docs/SPEC.md): what a settled market shows, and what it does not.
- Absent, and not to be invented: a resolved market, a ZisK proof of this project's claim, ZisK proving times, users, testimonials, partner endorsements and an audit.

## Product Principles

1. Show the mechanism working before describing it.
2. Put each limit beside the result it limits.
3. Let a visitor check a claim, not only read it.
4. Show the real state, including "nothing yet", and never a sample that looks real.
5. Treat refund and refusal as proper outcomes, explained as clearly as settlement.

## Accessibility & Inclusion

No product-specific standard is set yet.
