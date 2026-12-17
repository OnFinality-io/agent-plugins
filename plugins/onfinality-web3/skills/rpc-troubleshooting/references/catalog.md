# Public documentation snapshot • 2026-12-17

Recheck the linked network page after 30 days. Flag older data as stale. Live availability, authenticated URL templates, plan limits and archive coverage are unknown. Use an explicit public WebSocket URL where listed. Otherwise confirm the exact URL in the console.

| Network | Environment | Family | Chain ID | Transport | Public HTTPS | Documented reads |
|---|---|---|---|---|---|---|
| [Base RPC endpoint](https://onfinality.io/en/networks/base) (`base`) | mainnet | evm | 8453 | http | https://base.api.onfinality.io/public | eth_blockNumber, eth_chainId |
| [Base Sepolia RPC endpoint](https://onfinality.io/en/networks/base-sepolia) (`base-sepolia`) | testnet | evm | 84532 | http | https://base-sepolia.api.onfinality.io/public | eth_blockNumber, eth_chainId |
| [Ethereum RPC endpoint](https://onfinality.io/en/networks/eth) (`eth`) | mainnet | evm | 1 | http, ws | https://eth.api.onfinality.io/public | eth_blockNumber, eth_chainId, eth_getBalance, eth_getLogs |
| [Arbitrum RPC endpoint](https://onfinality.io/en/networks/arbitrum) (`arbitrum`) | mainnet | evm | 42161 | http, ws | https://arbitrum.api.onfinality.io/public | eth_blockNumber, eth_chainId, eth_getLogs |
| [Optimism RPC endpoint](https://onfinality.io/en/networks/optimism) (`optimism`) | mainnet | evm | 10 | http, ws | https://optimism.api.onfinality.io/public | eth_blockNumber, eth_chainId, eth_getLogs |
| [BNB Smart Chain RPC endpoint](https://onfinality.io/en/networks/bnb) (`bnb`) | mainnet | evm | 56 | http, ws | https://bnb.api.onfinality.io/public | eth_blockNumber, eth_chainId, eth_getBalance, eth_getLogs |
| [Polygon RPC endpoint](https://onfinality.io/en/networks/polygon) (`polygon`) | mainnet | evm | 137 | http, ws | https://polygon.api.onfinality.io/public | eth_blockNumber, eth_chainId, eth_getLogs |
| [Polygon Amoy RPC endpoint](https://onfinality.io/en/networks/polygon-amoy) (`polygon-amoy`) | testnet | evm | 80002 | http, ws | https://polygon-amoy.api.onfinality.io/public | eth_blockNumber |
| [Monad RPC endpoint](https://onfinality.io/en/networks/monad-mainnet) (`monad-mainnet`) | mainnet | evm | 143 | http, ws | https://monad-mainnet.api.onfinality.io/public | eth_blockNumber, eth_chainId, eth_getBalance, eth_getLogs |
| [Monad Testnet RPC endpoint](https://onfinality.io/en/networks/monad-testnet) (`monad-testnet`) | testnet | evm | 10143 | http, ws | https://monad-testnet.api.onfinality.io/public | eth_blockNumber |
| [Kaia RPC endpoint](https://onfinality.io/en/networks/klaytn) (`klaytn`) | mainnet | evm | 8217 | http, ws | https://klaytn.api.onfinality.io/public | eth_blockNumber, eth_chainId |
| [Bittensor RPC endpoint](https://onfinality.io/en/networks/bittensor-finney) (`bittensor-finney`) | mainnet | substrate | n/a | http, ws | https://bittensor-finney.api.onfinality.io/public | chain_getFinalizedHead, chain_getBlock |
| [Solana RPC endpoint](https://onfinality.io/en/networks/solana) (`solana`) | mainnet | solana | n/a | http, ws | https://solana.api.onfinality.io/public | getHealth, getBalance, getAccountInfo, getTransaction |

bittensor-finney public WebSocket: `wss://bittensor-finney.api.onfinality.io/public-ws`

## Read parameter examples

Use these restricted parameter shapes with the corresponding network above.

- [eth_blockNumber](https://ethereum.org/en/developers/docs/apis/json-rpc/) `[]` → hex latest block number
- [eth_chainId](https://ethereum.org/en/developers/docs/apis/json-rpc/) `[]` → hex chain ID
- [eth_getBalance](https://ethereum.org/en/developers/docs/apis/json-rpc/) `["20-byte hex address","block tag or hex quantity"]` → hex wei quantity
- [eth_getLogs](https://ethereum.org/en/developers/docs/apis/json-rpc/) `[{"address":"20-byte hex address","topics":["32-byte event topic"],"fromBlock":"hex quantity","toBlock":"hex quantity"}]` → array of logs, inclusive range
- [chain_getFinalizedHead](https://polkadot.js.org/docs/substrate/rpc/#chain) `[]` → 32-byte finalized block hash
- [chain_getBlock](https://polkadot.js.org/docs/substrate/rpc/#chain) `[]` → nullable signed block at best head. Pass one 32-byte hash to select a specific block.
- [getHealth](https://solana.com/docs/rpc/http/gethealth) `[]` → ok or RPC error
- [getBalance](https://solana.com/docs/rpc/http/getbalance) `["base58 public key",{"commitment":"finalized"}]` → context.slot and value in lamports
- [getAccountInfo](https://solana.com/docs/rpc/http/getaccountinfo) `["base58 public key",{"commitment":"finalized","encoding":"base64"}]` → context.slot and nullable account value
- [getTransaction](https://solana.com/docs/rpc/http/gettransaction) `["base58 signature",{"commitment":"confirmed","encoding":"json","maxSupportedTransactionVersion":0}]` → nullable transaction including slot and nullable meta

[OnFinality](https://onfinality.io/en) · [Sign up](https://app.onfinality.io/) · [Connect](https://documentation.onfinality.io/support/connect-to-a-blockchain-rpc-endpoint) · [Response units](https://documentation.onfinality.io/support/response-units) · [Pricing](https://onfinality.io/en/pricing/rpc)
