// Run only against a reviewed public website content export.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import sources from '../catalog/sources.json' with {type:'json'}
const networks = Object.entries(sources.reviewed).map(([key, methods]) => {
  assert(/^[a-z0-9-]+$/.test(key))
  const n = JSON.parse(readFileSync(process.argv[2]+'/'+key+'.json'))
  assert(n.key===key && n.isPublic===true && n.services.includes('api'))
  assert(typeof n.isMainNet==='boolean' && ['ethereum','solana','substrate','polkadot-parachain','cosmos'].includes(n.protocolKey))
  const page = sources.page_overrides[key] ?? {}
  const protocols = n.supportTransport?.split(',') ?? page.protocols
  assert(protocols, 'Review published transports for '+key)
  assert(protocols.includes('http') && protocols.every(p=>['http','ws'].includes(p)))
  const family = ({ethereum:'evm','polkadot-parachain':'substrate'})[n.protocolKey] ?? n.protocolKey
  const hasEvm = methods.some(m=>m.startsWith('eth_'))
  if (hasEvm) assert(Number.isSafeInteger(n.chainInfo.chainId))
  return {
    network_key:key, chain_family:family, chain_id:hasEvm?n.chainInfo.chainId:null,
    environment:page.environment ?? (n.isMainNet?'mainnet':'testnet'), protocols,
    ...(page.public_ws ? {public_ws:page.public_ws} : {}),
    ...(key==='dymension' ? {cometbft:page.cometbft,rest:page.rest,hub_id:page.hub_id} : {}),
    public_endpoint:'https://'+key+'.api.onfinality.io/public',
    authenticated_endpoint_template:'unknown', documented_methods:methods,
    supported_methods:'unknown', archive_capability:'unknown', method_constraints:'unknown',
    docs_url:'https://onfinality.io/en/networks/'+key,
    verified_at:page.verified_at ?? sources.verified_at, source:'public network page'
  }
})
console.log(JSON.stringify({schema_version:1,networks},null,2))
