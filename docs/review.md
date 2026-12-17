# v0.2.0 local checks • 2026-12-17

The catalog now covers 13 networks. The reviewed public pages supply missing transports for Polygon Amoy, both Monad networks and Kaia. The [Monad Testnet page](https://onfinality.io/en/networks/monad-testnet) and viem agree on testnet 10143 despite the source mainnet flag. [Kaia](https://onfinality.io/en/networks/klaytn) uses the klaytn hostname. [Finney](https://onfinality.io/en/networks/bittensor-finney) uses native Substrate RPC.

Offline tests check the five EVM mappings against viem, the Kaia example, Finney finality and error handling, and Python calls against an SDK stub. Live RPC and installed SDK compatibility remain unverified. The recorded model evaluation below predates these additions.

## v0.1.0 review • 2026-12-17

## Source decisions

The marketing network service selects public networks including hidden entries. API service availability is evaluated independently of dedicated node visibility. The website detail export supplies key, protocol family, mainnet flag, chain ID and advertised transports. Its summary list can omit transport or chain information. The public network page linked from each row is the URL reference. This small curated subset uses the standard public HTTPS path only. Other protocols can have special paths.

RPC Assistant articles provide task and troubleshooting context. They cannot prove gateway access. The marketing list has no per-plan read-method authorization matrix. Catalog v1 separates documented examples from unknown live support, retention, limits and authenticated templates. No production systems were queried for verification.

## Evidence

- GitHub installation verified at [003d245](https://github.com/OnFinality-io/agent-plugins/commit/003d245). Codex and Claude Code installed the plugin in temporary profiles. Skills CLI discovered all four skills and installed build-web3 for both clients.
- Local Codex and Claude Code CLI marketplace add, plugin install and removal in temporary profiles. Skills CLI 1.5.23 copied all four standalone skills into both project layouts. No interactive client trigger, upgrade or public directory test.
- Four skill-creator validations. npm test checks schema, source alignment, generated files, snippets, RPC payloads, page boundaries and error stops. viem and ethers run on mocked transports including a balance above the safe integer limit. Curl examples get syntax and request checks only.
- [Cases](../evals/cases.json) contain prompts and grading requirements. Two independent agents answered the same ordered prompts offline in one batch each, with a 45-word limit. The control received only the prompts and OnFinality context. The guided run also read the package and selected a skill or none. The reviewer applied the listed criteria to both. [Recorded answers and misses](../evals/review.json) are summarized by npm run eval. An empty miss means pass and null means unscored. No fresh model calls occur in that command.
- 20/29 control and 28/29 guided answers met all requested rubric details. Some valid alternate approaches miss specific rubric requirements. Four exclusions count only for routing. Guided routing matched 33/33 in this ordered batch. This small, unblinded review cannot predict client auto-selection. The guided 429 answer omitted bounded jitter. Guidance was strengthened after scoring. Rerun with shuffled prompts before release.

## Release decisions

The package uses the [MIT License](../LICENSE). Confirm maintainer and support contact. Reconfirm network evidence with product and gateway owners. Rehearse upgrades, trigger checks and removal. Review the [listing draft](distribution.md) before submitting anything.

## Separate MCP milestone

Start with catalog-only tools against a frozen schema and mock upstreams. Review domain, owner, fixed egress, authorization, privacy, budget, monitoring and rollback before enabling any live reads. Default live reads off. No proposed remote endpoint is installed.
