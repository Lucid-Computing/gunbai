# Contributing

## Set up

Install [Foundry](https://getfoundry.sh) v1.10.1 (`foundryup --install v1.10.1`), [rustup](https://rustup.rs), Node.js 22 or later with [pnpm](https://pnpm.io), and Python 3.10 or later. Then:

```sh
make check
```

A zkVM toolchain is needed only to work on that zkVM's guest: see [prover/sp1](prover/sp1/README.md) and [prover/zisk](prover/zisk/README.md).

## Make a change

1. Open an issue first if it changes the specification, the claim or a decision.
2. Branch from `main`. Keep to one topic.
3. Add the test. A new binding needs a negative control; a bug fix needs a test that failed before it.
4. Run `make check`.
5. Open a pull request and fill in the template. One approval merges it; a change to `docs/SPEC.md`, `fixtures/` or `prover/claim/` needs one from each backend.

[AGENTS.md](AGENTS.md) holds the full rules. They apply to people as well as to agents.

## Agents

Agent-written changes are welcome, and the person who opens the pull request answers for them. Say what an agent wrote and what you checked yourself.

## Licence

You contribute under [Apache-2.0](LICENSE), and only code you have the right to submit. Keep the notices of any code you adapt.
