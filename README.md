<a href="https://onfinality.io/en"><img src="plugins/onfinality-web3/assets/icon.png" width="80" height="80" alt="OnFinality"></a>

# OnFinality Web3 skills

Give your coding assistant the network details and examples it needs to configure RPC endpoints, read EVM, Solana, Substrate and Cosmos data, and diagnose failed requests. The collection and all eleven individual skills work offline without an API key or MCP server.

[OnFinality](https://onfinality.io/en) · [Sign up for an API key](https://app.onfinality.io/) · [Blockchain RPC endpoints](https://onfinality.io/en/networks)

## Quick start

Install [onfinality-rpc](plugins/onfinality-web3/skills/onfinality-rpc/SKILL.md) for all 11 guides, the offline network catalog and both helper scripts in one skill.

```sh
npx skills add OnFinality-io/agent-plugins --skill onfinality-rpc
```

For just the network setup skill, run

```sh
npx skills add OnFinality-io/agent-plugins --skill build-web3
```

Start a new session and ask your assistant to “Set up Base Sepolia for my app. Show the expected chain ID and a curl check without making a live request.”

## Choose a skill

| Skill | Try asking |
| --- | --- |
| [build-web3](plugins/onfinality-web3/skills/build-web3/SKILL.md) | Configure Base Sepolia without MCP and check the chain ID. |
| [evm-rpc](plugins/onfinality-web3/skills/evm-rpc/SKILL.md) | Read ETH in wei with viem and page Transfer logs over blocks 100–305. |
| [bittensor-rpc](plugins/onfinality-web3/skills/bittensor-rpc/SKILL.md) | Find the finalized height on Finney and read a subnet metagraph at that block. |
| [polygon-rpc](plugins/onfinality-web3/skills/polygon-rpc/SKILL.md) | Check Polygon PoS versus Amoy before reading token events. |
| [bsc-rpc](plugins/onfinality-web3/skills/bsc-rpc/SKILL.md) | Compare BNB Smart Chain mainnet and testnet and read native BNB. |
| [gnosis-rpc](plugins/onfinality-web3/skills/gnosis-rpc/SKILL.md) | Read a Safe’s xDAI balance and distinguish it from GNO. |
| [peaq-rpc](plugins/onfinality-web3/skills/peaq-rpc/SKILL.md) | Verify peaq EVM identity and read a native Substrate block. |
| [dymension-rpc](plugins/onfinality-web3/skills/dymension-rpc/SKILL.md) | Compare the Hub EVM height with CometBFT status. |
| [polkadot-rpc](plugins/onfinality-web3/skills/polkadot-rpc/SKILL.md) | Check Polkadot Relay Chain health and resolve a finalized block. |
| [solana-rpc](plugins/onfinality-web3/skills/solana-rpc/SKILL.md) | Explain a null v0 transaction result at confirmed commitment. |
| [rpc-troubleshooting](plugins/onfinality-web3/skills/rpc-troubleshooting/SKILL.md) | Distinguish HTTP 429 from a JSON-RPC parameter error. |

For Polygon, Monad or Kaia, see the [viem network mapping](plugins/onfinality-web3/skills/evm-rpc/references/networks.md). For native Bittensor, see the [Subtensor SDK examples](plugins/onfinality-web3/skills/bittensor-rpc/references/subtensor.md).

To choose multiple skills, run `npx skills add OnFinality-io/agent-plugins` and select the ones you need.

## Install the full plugin

Choose the plugin installation below for the collection and all eleven individual skills together. Skip the standalone installation in that case.

### Codex

```sh
codex plugin marketplace add OnFinality-io/agent-plugins
codex plugin add onfinality-web3@onfinality
```

### Claude Code

```sh
claude plugin marketplace add OnFinality-io/agent-plugins
claude plugin install onfinality-web3@onfinality
```

In a new Claude Code session, try `/onfinality-web3:build-web3`. To remove the plugin, run `claude plugin uninstall onfinality-web3@onfinality` or `codex plugin remove onfinality-web3@onfinality` in the corresponding client.

## Use the hosted OnFinality MCP server

For live block heights and public RPC discovery, add **OnFinality Blockchain RPC** to a client that supports Streamable HTTP. No API key is required. The offline skills work independently.

```json
{
  "mcpServers": {
    "onfinality": {
      "type": "http",
      "url": "https://api.onfinality.io/api/v1/public/mcp"
    }
  }
}
```

Try “Find the public Polkadot RPC endpoint, check its latest block height and link to the network guide.”

Use `list_networks` to discover network keys, then pass a key such as `polkadot` to `get_network_info`, `get_rpc_endpoint`, `get_rpc_methods` or `get_latest_block`. Method lists are examples and live requests are subject to public rate limits. Use `get_pricing` to compare [RPC plans](https://onfinality.io/en/pricing).

[Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.OnFinality-io%2Fblockchain-rpc/versions/latest) · [Glama connector](https://glama.ai/mcp/connectors/io.github.OnFinality-io/blockchain-rpc)

## Connect an app

For a quick check, use a documented public endpoint. Live reads can consume quota. For production, [sign up or sign in](https://app.onfinality.io/), open **API Service → Create App**, and select your network. Store the authenticated endpoint as `ONFINALITY_RPC_URL` in your server’s secret manager. Keep it out of prompts, browser bundles and logs.

## Coverage and verification

The [snapshot](catalog/networks.json) covers Base, Base Sepolia, Ethereum, Arbitrum One, OP Mainnet, BNB Smart Chain mainnet and testnet, Gnosis, peaq, Dymension Hub, Polkadot Relay Chain, Polygon PoS, Polygon Amoy, Monad mainnet and testnet, Kaia (Klaytn), Solana mainnet and Bittensor Finney. [Thirteen JSON-RPC read shapes](catalog/methods.json) describe example parameters. Documented examples do not establish live availability, quotas, complete history or plan access. Review [network sources](catalog/sources.json) and [security boundaries](SECURITY.md) before use.

With Python 3 and Node 22.12+ run `npm ci --ignore-scripts`, `npm test` and `npm run eval`. See the [maintenance guide](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 OnFinality.
