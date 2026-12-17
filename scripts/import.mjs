// Run only against a reviewed public website content export.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import sources from '../catalog/sources.json' with {type:'json'}
const networks = Object.entries(sources.reviewed).map(([key, methods]) => {
  assert(/^[a-z0-9-]+$/.test(key))
  const n = JSON.parse(readFileSync(process.argv[2]+'/'+key+'.json'))
  assert(n.key===key && n.isPublic===true && n.services.includes('api'))
  assert(typeof n.isMainNet==='boolean' && ['ethereum','solana'].includes(n.protocolKey))
  const protocols = n.supportTransport.split(',')
  assert(protocols.includes('http') && protocols.every(p=>['http','ws'].includes(p)))
  const family = n.protocolKey==='ethereum'?'evm':'solana'
  if (family==='evm') assert(Number.isSafeInteger(n.chainInfo.chainId))
  return {
    network_key:key, chain_family:family, chain_id:family==='evm'?n.chainInfo.chainId:null,
    environment:n.isMainNet?'mainnet':'testnet', protocols,
    public_endpoint:'https://'+key+'.api.onfinality.io/public',
    authenticated_endpoint_template:'unknown', documented_methods:methods,
    supported_methods:'unknown', archive_capability:'unknown', method_constraints:'unknown',
    docs_url:'https://onfinality.io/en/networks/'+key,
    verified_at:sources.verified_at, source:'public network page'
  }
})
console.log(JSON.stringify({schema_version:1,networks},null,2))
