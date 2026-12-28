import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import Ajv from 'ajv'
import {parse} from 'yaml'
import {readPages} from '../plugins/onfinality-web3/skills/evm-rpc/scripts/logs.mjs'
const read=file=>readFileSync(file,'utf8')
const json=file=>JSON.parse(read('catalog/'+file+'.json'))
const {networks}=json('networks'), sources=json('sources'), methods=json('methods')
const root='plugins/onfinality-web3/skills/'
test('schema, provenance and restricted reads',()=>{
  const valid=new Ajv().compile(json('schema'))
  assert(valid(json('networks')),JSON.stringify(valid.errors))
  assert.deepEqual(networks.map(n=>n.network_key),Object.keys(sources.reviewed))
  for(const n of networks){
    assert.equal(n.docs_url,'https://onfinality.io/en/networks/'+n.network_key)
    assert.equal(n.public_endpoint,'https://'+n.network_key+'.api.onfinality.io/public')
    const page=sources.page_overrides[n.network_key] ?? {}
    assert.equal(n.verified_at,page.verified_at ?? sources.verified_at)
    assert.equal(n.public_ws,page.public_ws)
    if(n.public_ws) assert.equal(n.public_ws,'wss://'+n.network_key+'.api.onfinality.io/public-ws')
    assert.equal(n.chain_id!==null,n.documented_methods.some(m=>m.startsWith('eth_')))
    assert.deepEqual(n.documented_methods,sources.reviewed[n.network_key])
    for(const m of n.documented_methods){
      if(m.startsWith('eth_')) assert(['evm','cosmos'].includes(n.chain_family)||n.network_key==='peaq')
      else assert.equal(m.startsWith('get')?'solana':'substrate',n.chain_family)
      assert(Array.isArray(methods[m].params) && methods[m].result)
      assert.match(m,/^(eth_(chainId|blockNumber|getBalance|getLogs)|chain_get(FinalizedHead|Block|BlockHash)|system_(chain|health)|get(Health|Balance|AccountInfo|Transaction))$/)
    }
  }
  for(const bad of [{public_endpoint:'https://example.org'},{internal:'x'},{archive_capability:true}]){
    assert(!valid({schema_version:1,networks:[{...networks[0],...bad}]}))
  }
})
test('generated files are current',()=>execFileSync(process.execPath,['scripts/build.mjs','--check']))
test('standalone skills and examples',()=>{
  const names=readdirSync(root).filter(x=>!x.startsWith('.'))
  assert.equal(names.length,12)
  for(const name of names){
    const path=root+name+'/', md=read(path+'SKILL.md')
    const meta=parse(md.split('---')[1])
    assert.equal(meta.name,name)
    assert(meta.description.length>30)
    for(const key of ['allowed-tools','version','author','license','compatibility']){
      assert.equal(typeof meta[key],'string',name+' '+key)
      assert(meta[key].trim(),name+' '+key)
    }
    assert(Array.isArray(meta.tags) && meta.tags.length,name+' tags')
    const headings=new Set(md.match(/^## .+$/gm))
    for(const section of ['Overview','Prerequisites','Instructions','Output','Error Handling','Examples','Resources']){
      assert(headings.has('## '+section),name+' missing '+section)
    }
    for(const [,link] of md.matchAll(/\]\((?!https:)([^)]+)\)/g)) assert(existsSync(path+link))
    const examples=[...md.matchAll(/```(bash|js)\n([\s\S]*?)```/g)]
    assert(examples.length>=2)
    for(const [,lang,code] of examples){
      if(lang==='js') execFileSync(process.execPath,['--input-type=module','--check'],{input:code})
      else execFileSync('bash',['-n'],{input:code})
      if(code.startsWith('curl ')){
        if(!code.includes(" -d '")){
          const hub=networks.find(n=>n.network_key==='dymension')
          assert.equal(name,'dymension-rpc')
          assert.equal(code.trim(),'curl -fsS --max-time 10 '+hub.cometbft+'/status')
          continue
        }
        const n=networks.find(n=>code.includes(n.public_endpoint+' '))
        assert(read(path+'references/catalog.md').includes(n.public_endpoint))
        const body=JSON.parse(code.match(/-d '([^']+)'/)[1])
        assert(n.documented_methods.includes(body.method))
        assert.equal(body.params.length,methods[body.method].params.length)
      }
      if(code.startsWith('node -e ')){
        const result=execFileSync(process.execPath,['-e',code.trim().slice(9,-1)]).toString().trim()
        assert.equal(result,code.includes('429')?'defer':'fix params')
      }
    }
  }
})
test('pages include both ends and stop on failures',async()=>{
  const pages=[]
  const rpc=async (m,p)=>m==='eth_chainId'?'0x1':[p[0]]
  await readPages(rpc,100n,305n,(a,b,[filter])=>pages.push([filter.fromBlock,filter.toBlock]))
  assert.deepEqual(pages,[['0x64','0xc7'],['0xc8','0x12b'],['0x12c','0x131']])
  for(const [a,b] of [[0n,1000n],[-1n,1n],[5n,4n]]) await assert.rejects(readPages(rpc,a,b,assert.fail),/blocks/)
  await assert.rejects(readPages(async()=>2,1n,2n,assert.fail),/Wrong chain/)
  await assert.rejects(readPages(async m=>m==='eth_chainId'?'0x1':null,1n,2n,assert.fail),/Invalid log/)
  let count=0
  await assert.rejects(readPages(rpc,1n,500n,()=>{count++;throw Error('checkpoint')}),/checkpoint/)
  assert.equal(count,1)
})
test('run viem and ethers snippets against mocked transports',()=>{
  const examples=[...read(root+'evm-rpc/SKILL.md').matchAll(/```js\n([\s\S]*?)```/g)]
  const setup=read('tests/mock-transport.mjs')
  const expected=['42 9007199254740993','42']
  examples.forEach(([,code],i)=>{
    const result=execFileSync(process.execPath,['--input-type=module'],{input:setup+'\n'+code,timeout:5000})
    assert.equal(result.toString().trim(),expected[i])
  })
})

test('RPC collection includes every specialist and resolves links inside its own directory',()=>{
  const dir=root+'onfinality-rpc/'
  const index=read(dir+'SKILL.md')
  for(const name of readdirSync(root).filter(n=>!n.startsWith('.') && n!=='onfinality-rpc')){
    assert(index.includes('](references/'+name+'.md)'),name)
  }
  const catalog=read(dir+'references/catalog.md')
  const anchors=[...index.matchAll(/\[([^\]]+ RPC endpoint)\]\((https:\/\/onfinality\.io\/en\/networks\/[^)]+)\)/g)]
  assert.deepEqual(anchors.map(m=>m[2]).sort(),networks.map(n=>n.docs_url).sort())
  for(const network of networks) assert(catalog.includes(network.public_endpoint))
  const base=new URL('../'+dir,import.meta.url)
  const pending=new Set([new URL('SKILL.md',base).href])
  for(const file of pending){
    for(const [,link] of read(new URL(file)).matchAll(/\]\((?!https:)([^)]+)\)/g)){
      const target=new URL(link,file)
      assert(target.href.startsWith(base.href) && existsSync(target),target.href)
      if(target.pathname.endsWith('.md')) pending.add(target.href)
    }
  }
})
