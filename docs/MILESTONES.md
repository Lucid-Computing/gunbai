# Milestones

Proposed. Owners are tracks until the group names people in the issues.

| # | Milestone | Done when | Track |
| --- | --- | --- | --- |
| M0 | Scope agreed | D1 to D4 settled in [DECISIONS.md](DECISIONS.md); an owner named for each track | All |
| M1 | SP1 market on Sepolia | One market resolved end to end on a real wrapped proof; a changed bundle and a changed verdict are both refused | Lucid |
| M2 | ZisK guest | The FlashProve verifier runs in ZisK on the small and full-size examples, with the same output as the native verifier; steps, time, memory and cost recorded | ZisK |
| M3 | ZisK on chain | A ZisK proof of a claim that SP1 also proves passes our ZisK verifier on Sepolia; gas recorded; ZisK confirms this is its recommended route | ZisK, Lucid |
| M4 | Public demo | Web app, write-up and video, each number with its conditions; every named partner has approved its name and the exact words | Lucid, all approve |

**Stop rule.** If ZisK has no Ethereum route at a reasonable cost, or wrapping costs far more than SP1's, we publish the measurement and ship with SP1 only. That is a result.

## Next steps

| Step | Track | Needs |
| --- | --- | --- |
| Settle D1 (commitment) and D2 (evidence binding) | All | Nothing |
| Prompt template: question, criteria, evidence slot, one-token verdicts; score it on the integer model | Lucid | D2, D3 |
| Market contract with the invariants in [SPEC § 3](SPEC.md#3-the-market), against a mock verifier in tests | Lucid | D1, D2, D4 |
| SP1 guest that commits this project's digest | Lucid | D1 |
| Move the ZisK port of the FlashProve verifier into `prover/zisk/` | ZisK | Nothing |
| Split the request stage under ZisK's step limit | ZisK | Nothing |
| ZisK adapter, tests first | ZisK | One real v1.5.0-alpha proof as a fixture |
| App: market page, evidence reader, claim inspector | Lucid | Market contract ABI |
| Write-up and video outline | Lucid | M1 |
