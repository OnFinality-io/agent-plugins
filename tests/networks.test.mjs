import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import * as chains from 'viem/chains'
import {finalizedHead} from '../plugins/onfinality-web3/skills/bittensor-rpc/scripts/finalized.mjs'
import catalog from '../catalog/networks.json' with {type:'json'}
const ref = (name,file) => readFileSync('plugins/onfinality-web3/skills/'+name+'/references/'+file+'.md','utf8')
const network = key => catalog.networks.find(n=>n.network_key===key)

test('EVM network mapping matches viem and the catalog',()=>{
  const doc=ref('evm-rpc','networks')
  const mappings=doc.split('\n').filter(line=>line.startsWith('| ['))
  assert.equal(mappings.length,5)
  for (const row of mappings) {
    const [link,key,alias,decimal,hex,symbol]=row.split('|').slice(1).map(x=>x.trim())
    const chain=chains[alias], n=network(key)
    assert(link.includes(n.docs_url))
    assert.equal(chain.id,n.chain_id)
    assert.equal(String(chain.id),decimal)
    assert.equal('0x'+chain.id.toString(16),hex)
    assert.equal(chain.nativeCurrency.symbol,symbol)
    assert.equal(chain.testnet?'testnet':'mainnet',n.environment)
    assert(ref('evm-rpc','catalog').includes(n.public_endpoint))
    assert(!ref('bittensor-rpc','catalog').includes(n.public_endpoint))
  }
  const code=doc.split('```js\n')[1].split('```')[0]
  const mock=readFileSync('tests/mock-transport.mjs','utf8')
    .replace(network('eth').public_endpoint,network('klaytn').public_endpoint)
    .replace("eth_chainId:'0x1'","eth_chainId:'0x2019'")
  const run=input=>execFileSync(process.execPath,['--input-type=module'],{input:input+'\n'+code,stdio:'pipe',timeout:5000})
  assert.equal(run(mock).toString().trim(),'42')
  assert.throws(()=>run(mock.replace('0x2019','0x89')),/Wrong chain/)
})

test('Finney reads use the exact finalized hash and preserve height precision',async()=>{
  const hash='0x'+'ab'.repeat(32)
  const calls=[]
  const result=await finalizedHead(async(url,init)=>{
    assert.equal(url,network('bittensor-finney').public_endpoint)
    assert.equal(init.redirect,'error')
    const {id,method,params}=JSON.parse(init.body)
    calls.push([method,params])
    return Response.json({id,jsonrpc:'2.0',result:id===1?hash:{block:{header:{number:'0x20000000000001'}}}})
  })
  assert.deepEqual(calls,[['chain_getFinalizedHead',[]],['chain_getBlock',[hash]]])
  assert.deepEqual(result,{hash,height:'9007199254740993'})
})
test('Finney stops on errors and never substitutes best head',async()=>{
  await assert.rejects(finalizedHead(async()=>new Response(null,{status:429})),/HTTP 429/)
  await assert.rejects(finalizedHead(async()=>Response.json({jsonrpc:'2.0',id:1,error:{code:-32601}})),/RPC failed/)
  await assert.rejects(finalizedHead(async()=>Response.json({jsonrpc:'2.0',id:1,result:'0xbad'})),/Invalid finalized hash/)
  let id=0
  await assert.rejects(finalizedHead(async()=>Response.json({jsonrpc:'2.0',id:++id,result:id===1?'0x'+'00'.repeat(32):null})),/unavailable/)
  assert.equal(id,2)
})
test('SDK examples bind the requested height and Finney endpoint',()=>{
  const snippets=[...ref('bittensor-rpc','subtensor').matchAll(/```python\n([\s\S]*?)```/g)]
  assert.equal(snippets.length,2)
  const mock=`
import sys, types
module = types.ModuleType("bittensor.core.subtensor")
class Subtensor:
    def __init__(self, network):
        assert network == "${network('bittensor-finney').public_ws}"
    def __enter__(self): return self
    def __exit__(self, *args): pass
    def get_balance(self, *, address, block):
        assert (address, block) == ("fixture", 123)
        return types.SimpleNamespace(rao=9007199254740993)
    def metagraph(self, *, netuid, block, lite):
        assert (netuid, block, lite) == (7, 123, True)
        return types.SimpleNamespace(hotkeys=["a","b"])
module.Subtensor = Subtensor
sys.modules[module.__name__] = module
`
  snippets.forEach(([,code],i)=>{
    const result=execFileSync('python3',['-I','-c',mock+code],{env:{PATH:process.env.PATH,PUBLIC_SS58:'fixture',BLOCK_HEIGHT:'123',NETUID:'7'}})
    assert.equal(result.toString().trim(),['123 9007199254740993','123 7 2'][i])
  })
})

test('network skills include only their own reviewed targets and anchors',()=>{
  const scopes={
    polygon:['polygon','polygon-amoy'], bsc:['bnb','bnb-testnet'], gnosis:['gnosis'],
    peaq:['peaq'], dymension:['dymension'], polkadot:['polkadot'], bittensor:['bittensor-finney']
  }
  for(const [name,keys] of Object.entries(scopes)){
    const page=readFileSync('plugins/onfinality-web3/skills/'+name+'-rpc/SKILL.md','utf8')
    const table=ref(name+'-rpc','catalog')
    for(const n of catalog.networks){
      assert.equal(table.includes(']('+n.docs_url+')'),keys.includes(n.network_key))
      if(keys.includes(n.network_key)){
        assert(page.includes(' RPC endpoint]('+n.docs_url+')'))
        for(const method of n.documented_methods) assert(table.includes('['+method+']('))
      }
    }
  }
})
test('EVM IDs, native interfaces and testnets remain distinct',()=>{
  for(const [key,alias] of Object.entries({peaq:'peaq',dymension:'dymension',gnosis:'gnosis',bnb:'bsc','bnb-testnet':'bscTestnet'})){
    const n=network(key)
    assert.equal(n.chain_id,chains[alias].id)
    assert.equal(n.environment,chains[alias].testnet?'testnet':'mainnet')
    assert(ref('evm-rpc','catalog').includes(n.public_endpoint))
  }
  assert(!ref('evm-rpc','catalog').includes('chain_getBlock'))
  assert.equal(network('polkadot').chain_id,null)
  const hub=network('dymension')
  for(const field of ['cometbft','rest','hub_id']) assert(ref('dymension-rpc','catalog').includes(hub[field]))
  assert.equal(hub.hub_id,'dymension_1100-1')
})
