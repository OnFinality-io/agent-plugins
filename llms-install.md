# Install OnFinality Blockchain RPC in Cline

OnFinality hosts this read-only MCP server. No local server, API key, wallet, or
sign-in is required. Use one of the following options.

## Cline CLI

Run this command once with Cline CLI installed.

```sh
cline mcp add onfinality https://api.onfinality.io/api/v1/public/mcp --transport http --yes
```

## Cline extension

In MCP Servers, choose Remote Servers. Add `onfinality` with Streamable HTTP
and URL `https://api.onfinality.io/api/v1/public/mcp`. Leave headers empty.
Alternatively, merge the following entry into the existing `mcpServers` object
in `cline_mcp_settings.json`, preserving other servers.

```json
{
  "mcpServers": {
    "onfinality": {
      "type": "streamableHttp",
      "url": "https://api.onfinality.io/api/v1/public/mcp"
    }
  }
}
```

## Verify

Ask Cline to call `list_networks` and then `get_rpc_endpoint` with
`{"network":"eth"}`. Expect `https://eth.api.onfinality.io/public`.
The other tools are `get_network_info`, `get_rpc_methods`, `get_latest_block`
and `get_pricing`. Public RPC rate limits may temporarily affect block heights.
Never provide private keys, seed phrases or account credentials.
