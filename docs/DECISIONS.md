# Decisions

One row per decision. **Proposed** means the text is a starting point for the group: object in a pull request that edits the row. **Settled** needs a yes from each track and carries the date.

| # | Question | Proposal | Status |
| --- | --- | --- | --- |
| D1 | What goes into `modelCommitment`? | Leave every zkVM program key out | Proposed |
| D2 | How does the contract tie the evidence to the model's input? | Post evidence as token IDs; the contract builds the request | Proposed |
| D3 | Which model? | Sekisho's pinned Llama 4 Maverick commitment | Proposed |
| D4 | One verifier per market, or two? | One, plus a static call to the other in M3 | Proposed |
| D5 | How to stop junk evidence bundles? | Open | Open |
| D6 | Which chain? | Ethereum Sepolia | Proposed |
| D7 | Which licence? | Apache-2.0 | Proposed |
| D8 | Which ZisK version? | v1.5.0-alpha, labelled as an alpha | Proposed |

## D1. `modelCommitment` without a program key

The scope asks both backends to accept the same claim digest. ERC-8551's reference guidance works against that: its [recommended model commitment](https://github.com/ethereum/erc-8551/blob/main/docs/EXTENDING_PROOF_SYSTEMS.md#model-commitments-routes-and-proving-systems) covers the inner verifier as built for one zkVM, so the same model has a different commitment, and a different digest, on SP1 and on ZisK.

Proposal: `keccak256(abi.encode(keccak256(systemId), nativeModelCommitment, pinnedFilesHash))`, where `systemId` names FlashProve and its commit. The program key stays pinned in each verifier contract, so a proof from another program still fails.

Cost: the digest no longer says which build of the inner verifier ran. The verifier address does, and its soundness descriptor must record it. This is a finding about the standard, worth reporting to ERC-8551 whichever way the group decides.

## D2. Evidence as token IDs

The model reads tokens, and the scope commits to a hash of text. Something must prove that the tokens are that text in that template, or a prover could feed the model a different prompt.

| Option | For | Against |
| --- | --- | --- |
| **Token IDs on chain (proposed)** | Sekisho's `PromptCodec` already works this way; the contract recomputes the whole request; no tokenizer in a guest | Readers need the pinned tokenizer to see the text; the same text has several tokenisations; calldata grows with the evidence |
| Tokenise in the guest | Evidence stays readable text | A tokenizer in both guests, more cycles, and a new program to trust twice |
| Trust the poster's tokenisation | Nothing to build | Not bound: rules out the point of the project |

With token IDs, the contract refuses IDs outside the plain-text range, so evidence cannot add control tokens. The app shows the decoded text beside the IDs. The size limit is real: Sekisho's request holds 1,024 tokens, and its template uses 679 of them. A larger request needs another FlashProve configuration and new measurements.

## D3. Model

Sekisho has a reproduced commitment, configuration files and real proofs for Llama 4 Maverick, so M1 can reuse them. The Llama 4 Community Licence applies to anything we ship from the model: before the first such file, add the licence text, the notice and "Built with Llama". The verdict words must each be one token in the pinned tokenizer, checked before the template is frozen.

## D4. Verifiers per market

ERC-8551's gate settles an action through one verifier. The MVP pins one per market. M3 shows backend neutrality by calling `verifyInference` on the other verifier with the same digest and its own proof. A market that needs both proofs would survive a break in one zkVM, but it doubles proving cost and changes the gate: a later step.

## D5. Junk bundles

The scope sends a market to refund when bundles lead to different verdicts, and lets anyone post a bundle. So anyone can force a refund by posting a misleading one, and each bundle costs a full proof. Candidates: a bond lost when the bundle's verdict ends in the minority, a fixed list of sources per market, or a cap on bundles. None is chosen. The MVP can ship without an answer only if the limit is stated on the page.

## D6. Chain

Sepolia has SP1's verifier, the ERC-8551 deployments and the EIP-2537 precompiles ZisK's verifier needs. A second testnet is a later option.

## D7. Licence

Apache-2.0 matches Sekisho and FlashProve, and carries a patent grant. Contributions come in under the same licence.

## D8. ZisK version

[v1.5.0-alpha](https://github.com/0xPolygonHermez/zisk/releases/tag/v1.5.0-alpha) (21 December 2026) is the first with the BLS12-381 final SNARK, and proofs from earlier versions do not verify against its contracts. Its release notes say it is under security and correctness audits. Every page that shows a ZisK result says so, and a version change means a new adapter and a new verifier.
