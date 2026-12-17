# OnFinality Web3 skills

Local v0.1.0 candidate for configuring blockchain RPC and diagnosing read failures. Install the bundle or copy one skill into a project. Each skill includes an offline network reference. No MCP server, account, API key or background process is required to use the guidance. Running public probes can consume quota.

| Skill | Try asking |
| --- | --- |
| [build-web3](plugins/onfinality-web3/skills/build-web3/SKILL.md) | Configure Base Sepolia without MCP and check the chain ID. |
| [evm-rpc](plugins/onfinality-web3/skills/evm-rpc/SKILL.md) | Read ETH in wei with viem and page Transfer logs over blocks 100–305. |
| [solana-rpc](plugins/onfinality-web3/skills/solana-rpc/SKILL.md) | Explain a null v0 transaction result at confirmed commitment. |
| [rpc-troubleshooting](plugins/onfinality-web3/skills/rpc-troubleshooting/SKILL.md) | Distinguish HTTP 429 from a JSON-RPC parameter error. |

## Install locally

Choose one method. From this checkout, register the local marketplace with your client.

```sh
codex plugin marketplace add "$PWD"
codex plugin add onfinality-web3@onfinality
# Remove with codex plugin remove onfinality-web3@onfinality
```

```sh
claude plugin marketplace add "$PWD"
claude plugin install onfinality-web3@onfinality
# Remove with claude plugin uninstall onfinality-web3@onfinality
```

For just one skill, run this in the destination project with the absolute path to the checkout. Replace build-web3 with any name above. The CLI copies the references and scripts too.

```sh
npx skills@1.5.23 add /absolute/path/to/checkout/plugins/onfinality-web3 --skill build-web3 -a claude-code codex --copy
```

Start a new client session after installation. In Claude Code try `/onfinality-web3:build-web3` with the bundle. If using a standalone copy, ask for the skill by its folder name.

## Coverage and verification

The [snapshot](catalog/networks.json) covers Base, Base Sepolia, Ethereum, Arbitrum One, OP Mainnet, BNB Smart Chain and Solana mainnet. [Eight read shapes](catalog/methods.json) describe example parameters. Documented examples do not establish live availability, quotas, complete history or plan access. Review [network sources](catalog/sources.json) and [security boundaries](SECURITY.md) before use.

With Node 22.12+ run `npm ci --ignore-scripts`, `npm test` and `npm run eval`. See [review evidence](docs/review.md) and [maintenance](CONTRIBUTING.md). No public release or open-source license has been approved.
