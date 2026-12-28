import {dirname} from 'node:path'
import {mkdirSync,writeFileSync,existsSync,readFileSync} from 'node:fs'
import catalog from '../catalog/networks.json' with {type:'json'}
import methods from '../catalog/methods.json' with {type:'json'}
import sources from '../catalog/sources.json' with {type:'json'}
import pkg from '../package.json' with {type:'json'}
const name='onfinality-web3', path='./plugins/'+name
const networkNames={
  gnosis:'Gnosis', peaq:'peaq', dymension:'Dymension', polkadot:'Polkadot', 'bnb-testnet':'BSC Testnet',
  base:'Base', 'base-sepolia':'Base Sepolia', eth:'Ethereum', arbitrum:'Arbitrum',
  optimism:'Optimism', bnb:'BNB Smart Chain', polygon:'Polygon', 'polygon-amoy':'Polygon Amoy',
  'monad-mainnet':'Monad', 'monad-testnet':'Monad Testnet', 'bittensor-finney':'Bittensor', solana:'Solana'
}
const homepage='https://onfinality.io/en'
const repository='https://github.com/OnFinality-io/agent-plugins'
const plugin={
  name, author:{name:'OnFinality',url:homepage}, version:pkg.version,
  homepage, repository, license:pkg.license,
  description:'Configure OnFinality RPC and troubleshoot EVM, Solana, Substrate and Cosmos reads.'
}
function output(file,text){
  if(existsSync(file) && readFileSync(file,'utf8')===text) return
  if(process.argv.includes('--check')) throw Error('Regenerate '+file)
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,text)
}
const license=readFileSync('LICENSE','utf8')
output(path+'/LICENSE',license)
const save=(file,data)=>output(file,JSON.stringify(data,null,2)+'\n')
save(path+'/.claude-plugin/plugin.json',{...plugin,icon:'./assets/icon.png'})
save(path+'/.codex-plugin/plugin.json',{
  ...plugin, skills:'./skills/',
  interface:{
    displayName:'OnFinality Web3', developerName:'OnFinality',
    shortDescription:plugin.description, websiteURL:homepage, logo:'./assets/icon.png'
  }
})
save('.claude-plugin/marketplace.json',{name:'onfinality',description:plugin.description,owner:{name:'OnFinality'},plugins:[{name,source:path}]})
const selections={
  'build-web3':null, 'rpc-troubleshooting':null, 'evm-rpc':catalog.networks.filter(n=>n.chain_id!==null).map(n=>n.network_key),
  'solana-rpc':['solana'], 'bittensor-rpc':['bittensor-finney'], 'polygon-rpc':['polygon','polygon-amoy'],
  'bsc-rpc':['bnb','bnb-testnet'], 'gnosis-rpc':['gnosis'], 'peaq-rpc':['peaq'],
  'dymension-rpc':['dymension'], 'polkadot-rpc':['polkadot']
}
const collection='onfinality-rpc'
const bundle=path+'/skills/'+collection
for(const [skill,keys] of Object.entries({...selections,[collection]:null})){
  output(path+'/skills/'+skill+'/LICENSE',license)
  const rows=catalog.networks.filter(n=>!keys||keys.includes(n.network_key)).map(n=>
    skill==='evm-rpc' ? {...n,documented_methods:n.documented_methods.filter(m=>m.startsWith('eth_'))} : n)
  if(keys && rows.length!==keys.length) throw Error('Missing network for '+skill)
  const lines=['# Public documentation snapshot','',
    'Recheck the linked network page after 30 days. Flag older data as stale. Live availability, authenticated URL templates, plan limits and archive coverage are unknown. Use an explicit public WebSocket URL where listed. Otherwise confirm the exact URL in the console.','',
    '| Network | Environment | Family | EVM chain ID | Transport | Public HTTPS | Documented reads | Reviewed |',
    '|---|---|---|---|---|---|---|---|']
  for(const n of rows) {
    const label=sources.page_overrides[n.network_key]?.label ?? networkNames[n.network_key]
    if(!label) throw Error('Missing network name for '+n.network_key)
    const link='['+label+' RPC endpoint]('+n.docs_url+')'
    lines.push('| '+link+' (`'+n.network_key+'`) | '+[n.environment,n.chain_family,n.chain_id??'n/a',n.protocols.join(', '),n.public_endpoint,n.documented_methods.join(', '),n.verified_at].join(' | ')+' |')
  }
  for(const n of rows.filter(n=>n.public_ws)) lines.push('',n.network_key+' public WebSocket: `'+n.public_ws+'`')
  for(const n of rows.filter(n=>n.cometbft && skill!=='evm-rpc')){
    lines.push('', 'Hub ID `'+n.hub_id+'` · CometBFT `'+n.cometbft+'` · REST `'+n.rest+'`')
  }
  lines.push('','## Read parameter examples','','Use these restricted parameter shapes with the corresponding network above.','')
  for(const m of new Set(rows.flatMap(n=>n.documented_methods))){
    const family=m.startsWith('eth_')?'evm':m.startsWith('chain_')?'substrate':m.startsWith('system_')?'system':'solana'
    const url=family==='solana'?sources.solana+'/'+m.toLowerCase():sources[family]
    lines.push('- ['+m+']('+url+') `'+JSON.stringify(methods[m].params)+'` → '+methods[m].result)
  }
  lines.push('','[OnFinality]('+homepage+') · [Sign up](https://app.onfinality.io/) · [Connect]('+sources.connect+') · [Response units]('+sources.ru+') · [Pricing]('+sources.pricing+')','')
  output(path+'/skills/'+skill+'/references/catalog.md',lines.join('\n'))
}
save('.agents/plugins/marketplace.json',{name:'onfinality',plugins:[{name,source:{source:'local',path},policy:{installation:'AVAILABLE',authentication:'ON_INSTALL'},category:'Developer Tools'}]})

// Ship guides as plain Markdown so standalone installs expose only one skill.
for(const skill of Object.keys(selections)){
  const source=readFileSync(path+'/skills/'+skill+'/SKILL.md','utf8')
  const guide=source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'')
    .replaceAll('](references/','](')
    .replaceAll('](scripts/','](../scripts/')
  output(bundle+'/references/'+skill+'.md',guide)
}
for(const [skill,files] of Object.entries({
  'evm-rpc':['references/networks.md','scripts/logs.mjs'],
  'bittensor-rpc':['references/subtensor.md','scripts/finalized.mjs']
})){
  for(const file of files) output(bundle+'/'+file,readFileSync(path+'/skills/'+skill+'/'+file,'utf8'))
}
