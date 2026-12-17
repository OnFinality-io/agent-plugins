import {writeFileSync,existsSync,readFileSync} from 'node:fs'
import catalog from '../catalog/networks.json' with {type:'json'}
import methods from '../catalog/methods.json' with {type:'json'}
import sources from '../catalog/sources.json' with {type:'json'}
import pkg from '../package.json' with {type:'json'}
const name='onfinality-web3', path='./plugins/'+name
const plugin={name,author:{name:'OnFinality'},version:pkg.version,description:'Configure OnFinality RPC, read EVM and Solana data and troubleshoot requests.'}
function output(file,text){
  if(existsSync(file) && readFileSync(file,'utf8')===text) return
  if(process.argv.includes('--check')) throw Error('Regenerate '+file)
  writeFileSync(file,text)
}
const save=(file,data)=>output(file,JSON.stringify(data,null,2)+'\n')
save(path+'/.claude-plugin/plugin.json',plugin)
save(path+'/.codex-plugin/plugin.json',{...plugin,skills:'./skills/'})
save('.claude-plugin/marketplace.json',{name:'onfinality',description:plugin.description,owner:{name:'OnFinality'},plugins:[{name,source:path}]})
for(const [skill,family] of Object.entries({'build-web3':null,'evm-rpc':'evm','solana-rpc':'solana','rpc-troubleshooting':null})){
  const rows=catalog.networks.filter(n=>!family||family===n.chain_family)
  const lines=['# Public documentation snapshot • '+sources.verified_at,'',
    'Recheck the linked network page after 30 days. Flag older data as stale. Live availability, authenticated URL templates, plan limits and archive coverage are unknown. WS denotes advertised transport only. Get the exact URL from the console.','',
    '| Network | Environment | Family | Chain ID | Transport | Public HTTPS | Documented reads |',
    '|---|---|---|---|---|---|---|']
  for(const n of rows) lines.push('| ['+n.network_key+']('+n.docs_url+') | '+[n.environment,n.chain_family,n.chain_id??'n/a',n.protocols.join(', '),n.public_endpoint,n.documented_methods.join(', ')].join(' | ')+' |')
  lines.push('','## Read parameter examples','','Use these restricted parameter shapes with the corresponding network above.','')
  for(const m of new Set(rows.flatMap(n=>n.documented_methods))){
    const url=m.startsWith('eth_')?sources.evm:sources.solana+'/'+m.toLowerCase()
    lines.push('- ['+m+']('+url+') `'+JSON.stringify(methods[m].params)+'` → '+methods[m].result)
  }
  lines.push('','[Connect]('+sources.connect+') · [Response units]('+sources.ru+') · [Pricing]('+sources.pricing+')','')
  output(path+'/skills/'+skill+'/references/catalog.md',lines.join('\n'))
}
save('.agents/plugins/marketplace.json',{name:'onfinality',plugins:[{name,source:{source:'local',path},policy:{installation:'AVAILABLE',authentication:'ON_INSTALL'},category:'Developer Tools'}]})
