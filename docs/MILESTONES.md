# Milestones

Proposed. Owners are tracks until the group names people in the issues.

| # | Milestone | Done when | Track |
| --- | --- | --- | --- |
| M0 | Scope agreed | D1 to D4 settled in [DECISIONS.md](DECISIONS.md); an owner named for each track | All |
| M1 | ZisK guest | The FlashProve verifier runs and is proved in ZisK on the small and full-size examples, request stage included, with the same output as the native verifier; steps, time, memory and cost recorded | ZisK |
| M2 | ZisK proof on chain | A ZisK proof of this project's claim passes our verifier on Sepolia; a changed proof and a changed claim are refused; gas recorded; ZisK confirms this is its recommended route | ZisK, Lucid |
| M3 | Market on Sepolia | One market resolved end to end on a real ZisK proof; a changed bundle and a changed verdict are both refused | Lucid, ZisK |
| M4 | Public demo | Web app, write-up and video, each number with its conditions; every named partner has approved its name and the exact words | Lucid, all approve |

The market contract, the template and the app do not wait for M1 and M2: they are built against a mock verifier, in tests only.

**Stop rule.** ZisK is the only route. If the request stage cannot be split, or there is no Ethereum route at a reasonable cost, we publish the measurement and stop before M3. That is a result.

## Next steps

| Step | Track | Needs |
| --- | --- | --- |
| Settle D2 (evidence binding), then D1, D3 and D4 | All | Nothing |
| Prompt template: question, criteria, evidence slot, one-token verdicts; score it on the integer model | Lucid | D2, D3 |
| Market contract with the invariants in [SPEC § 3](SPEC.md#3-the-market), against a mock verifier in tests | Lucid | D1, D2, D4 |
| Move the ZisK port of the FlashProve verifier into `prover/zisk/` | ZisK | Nothing |
| Split the request stage under ZisK's step limit | ZisK | Nothing |
| Final guest that commits this project's digest | ZisK, Lucid | D1 |
| ZisK adapter, tests first | ZisK | One real v1.5.0-alpha proof as a fixture |
| App: market page, evidence reader, claim inspector | Lucid | Market contract ABI |
| Write-up and video outline | Lucid | M3 |
