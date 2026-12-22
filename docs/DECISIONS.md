# Decisions

One row per decision. **Proposed** means the text is a starting point for the group: object in a pull request that edits the row. **Settled** needs a yes from each track and carries the date.

| # | Question | Proposal | Status |
| --- | --- | --- | --- |
| D1 | What goes into `modelCommitment`? | ERC-8551's recommended commitment, built for ZisK | Proposed |
| D2 | How does the contract tie the evidence to the model's input? | Post evidence as token IDs; the contract builds the request | Proposed |
| D3 | Which model? | Sekisho's pinned Llama 4 Maverick commitment | Proposed |
| D4 | How does a market choose its verifier? | One ZisK verifier, fixed at creation | Proposed |
| D5 | How to stop junk evidence bundles? | Open | Open |
| D6 | Which chain? | Ethereum Sepolia | Proposed |
| D7 | Which licence? | Apache-2.0 | Proposed |
| D8 | Which ZisK version? | v1.5.0-alpha, labelled as an alpha | Proposed |

## D1. `modelCommitment`

ERC-8551 [recommends](https://github.com/ethereum/erc-8551/blob/main/docs/EXTENDING_PROOF_SYSTEMS.md#model-commitments-routes-and-proving-systems) a model commitment that covers the inner verifier as built for one proving system. This project has one proving system, so it follows the recommendation: the FlashProve verifier's ZisK program key and the FlashProve build enter the commitment.

Cost: a ZisK upgrade that changes that key changes the commitment. An open market keeps the one it was created with; a new market takes the new one.

To define before M2: the exact preimage, including how a split request stage, which may have several programs, enters it.

## D2. Evidence as token IDs

The model reads tokens, and the scope commits to a hash of text. Something must prove that the tokens are that text in that template, or a prover could feed the model a different prompt.

| Option | For | Against |
| --- | --- | --- |
| **Token IDs on chain (proposed)** | Sekisho's `PromptCodec` already works this way; the contract recomputes the whole request; no tokenizer in the guest | Readers need the pinned tokenizer to see the text; the same text has several tokenisations; calldata grows with the evidence |
| Tokenise in the guest | Evidence stays readable text | A tokenizer in the guest, more steps, and one more program to trust |
| Trust the poster's tokenisation | Nothing to build | Not bound: rules out the point of the project |

With token IDs, the contract refuses IDs outside the plain-text range, so evidence cannot add control tokens. The app shows the decoded text beside the IDs. The size limit is real: Sekisho's request holds 1,024 tokens, and its template uses 679 of them. A larger request needs another FlashProve configuration and new measurements.

## D3. Model

Sekisho has a reproduced commitment, configuration files and real proofs for Llama 4 Maverick, so the ZisK guest can be tested on them from the start. The Llama 4 Community Licence applies to anything we ship from the model: before the first such file, add the licence text, the notice and "Built with Llama". The verdict words must each be one token in the pinned tokenizer, checked before the template is frozen.

## D4. Verifier

ERC-8551's gate settles an action through one verifier. Each market fixes one ZisK verifier at creation, with no router and no owner who can change it. A ZisK upgrade means a new verifier and new markets.

## D5. Junk bundles

The scope sends a market to refund when bundles lead to different verdicts, and lets anyone post a bundle. So anyone can force a refund by posting a misleading one, and each bundle costs a full proof. Candidates: a bond lost when the bundle's verdict ends in the minority, a fixed list of sources per market, or a cap on bundles. None is chosen. The MVP can ship without an answer only if the limit is stated on the page.

## D6. Chain

Sepolia has the EIP-2537 precompiles ZisK's verifier needs, and ERC-8551's reference deployments. A second testnet is a later option.

## D7. Licence

Apache-2.0 matches Sekisho and FlashProve, and carries a patent grant. Contributions come in under the same licence.

## D8. ZisK version

[v1.5.0-alpha](https://github.com/0xPolygonHermez/zisk/releases/tag/v1.5.0-alpha) (21 December 2026) is the first with the BLS12-381 final SNARK, and proofs from earlier versions do not verify against its contracts. Its release notes say it is under security and correctness audits. Every page that shows a ZisK result says so, and a version change means a new adapter and a new verifier.
