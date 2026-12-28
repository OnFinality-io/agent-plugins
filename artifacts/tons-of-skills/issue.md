# [Plugin] OnFinality Web3 – 12 read-only RPC skills for EVM, Solana, Substrate and Cosmos

### Plugin Name
onfinality-web3

### GitHub Repo URL
https://github.com/OnFinality-io/agent-plugins

### What does it do?
Please register the MIT-licensed plugin at `plugins/onfinality-web3` as an external source under Path B. It bundles 12 skills for endpoint setup, network verification, blockchain reads and troubleshooting. The collection works offline with a bundled catalog. Live probes require user permission.

### What problem does it solve?
A healthy endpoint can serve the wrong network. For example, a wallet on Base mainnet and a backend on Base Sepolia can show different balances for the same address. On Substrate, querying the latest block after reading the finalized hash can also pair a height with the wrong block. The skills show how to check network identity and pin the read context.

### Who is it for?
- Web3 developers configuring wallets and backend clients.
- Indexer maintainers paging event logs and recovering from rate limits.
- Agent developers comparing finality and transaction data across chains.

### Success criteria
1. All 12 skills pass marketplace validation with grade A.
2. The Finney reader uses the finalized hash for the block lookup and stops on failures.
3. Event log pagination covers both range boundaries and stops on network mismatch.
4. Both offline troubleshooting examples produce the expected decisions without a network request.

### Top functional requirements
FR-1. Select an endpoint and protocol for the requested network and environment.
FR-2. Verify network identity before interpreting chain state.
FR-3. Preserve raw amounts, block or slot context and finality.
FR-4. Distinguish HTTP errors, RPC failures and unavailable history.
FR-5. Exclude transaction signing, broadcasts and private key collection.

### Submission tier
pack / flagship (multi-skill pack, featured or paid-tier)

### Category
api-development

### Review notes
The plugin includes a README and MIT license. The 12 skills passed schema 4.1.0 marketplace validation with a mean of 99.3/100. The external mirror scan flagged the same public Ethereum read in two copies of logs.mjs. No waivers were used. AI assistance was used for the skill revisions, tests and submission materials.
