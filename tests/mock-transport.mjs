import {FetchRequest} from 'ethers'
import assert from 'node:assert/strict'
function reply(url,body){
  assert.equal(url,'https://eth.api.onfinality.io/public')
  const payload=JSON.parse(body)
  function respond({id,method,params}){
    const result={eth_chainId:'0x1',eth_blockNumber:'0x2a',eth_getBalance:'0x20000000000001'}[method]
    assert(result)
    if(method==='eth_getBalance') assert.equal(params[1],'0x2a')
    return {id,jsonrpc:'2.0',result}
  }
  return JSON.stringify(Array.isArray(payload)?payload.map(respond):respond(payload))
}
globalThis.fetch=async (url,init)=>new Response(reply(url,init.body),{headers:{'content-type':'application/json'}})
FetchRequest.registerGetUrl(async req=>({
  statusCode:200,statusMessage:'OK',headers:{'content-type':'application/json'},
  body:Buffer.from(reply(req.url,Buffer.from(req.body).toString()))
}))
