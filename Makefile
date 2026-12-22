# make check runs everything CI runs. Each target is one CI job.
ERC8551_REV := 64c07ac8c2ee331a0c347f0f9e8ca8577f9d32f5
FORGE_STD_REV := f3dae6e6ee381f25eb6a246f7da9b85c91a68219

.PHONY: check contracts prover app hygiene

check: contracts prover app hygiene

# Dependencies are pinned by commit and gitignored. The stamp names both pins, so a new pin reinstalls them.
CONTRACT_DEPS := contracts/lib/.installed-$(ERC8551_REV)-$(FORGE_STD_REV)
$(CONTRACT_DEPS):
	rm -rf contracts/lib
	cd contracts && forge install --no-git ethereum/erc-8551@$(ERC8551_REV) foundry-rs/forge-std@$(FORGE_STD_REV)
	touch $@

contracts: $(CONTRACT_DEPS)
	cd contracts && forge fmt --check src test
	cd contracts && forge build
	cd contracts && forge test

prover:
	cd prover && cargo fmt --check
	cd prover && cargo clippy --locked --all-targets -- -D warnings
	cd prover && cargo test --locked

app:
	cd app && pnpm install --frozen-lockfile
	cd app && pnpm lint && pnpm test && pnpm build

hygiene:
	python3 scripts/hygiene.py --self-test
	python3 scripts/hygiene.py
