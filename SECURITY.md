# Security

This is a testnet proof of concept. It has not been audited. Do not use it with real money.

## Report a vulnerability

Use [GitHub's private reporting form](https://github.com/Lucid-Computing/gunbai/security/advisories/new). Do not put details in an issue or a pull request. If the form is not available, open an issue that asks for a private contact and says nothing about the flaw.

If the flaw is in FlashProve, ZisK or the ERC-8551 reference code, report it to that project first.

## What counts

- A verifier, adapter or guest that accepts a forged, changed, replayed or mismatched proof or claim.
- A market that settles without a verified claim, settles twice, or pays out more than it took in.
- Two implementations that compute different digests for the same claim.
- A key, a token or code execution exposed by the scripts or by CI.

A wrong verdict from the model is a known limit and not a vulnerability: see [SPEC § 1](docs/SPEC.md#1-what-a-settled-market-shows).
