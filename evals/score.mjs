import assert from 'node:assert/strict'
import cases from './cases.json' with {type:'json'}
import {existsSync,readFileSync} from 'node:fs'
const rows=Object.entries(cases).flatMap(([name,items])=>items.map(([prompt])=>({name,prompt})))
assert(rows.length>=30)
assert.equal(new Set(rows.map(r=>r.prompt)).size,rows.length)
for (const [name,items] of Object.entries(cases)) {
  if (name!=='none') assert(existsSync(new URL('../plugins/onfinality-web3/skills/'+name+'/SKILL.md',import.meta.url)))
  for (const [prompt,criteria] of items) assert(prompt.trim() && criteria.trim())
}
const file=new URL('./review.json',import.meta.url)
if (!existsSync(file)) {
  console.log('Validated',rows.length,'evaluation cases. No local answers to score.')
  process.exit(0)
}
const review=JSON.parse(readFileSync(file,'utf8'))
assert.equal(review.length,rows.length)
let routed=0,positive=0,baseline=0,guided=0
for(const [i,{name,prompt}] of rows.entries()){
  const r=review[i]
  assert.equal(r.prompt,prompt)
  assert(r.answer && r.baseline && typeof r.skillMiss==='string')
  if(name===r.skill) routed++
  if(name==='none') continue
  positive++
  assert.equal(typeof r.baselineMiss,'string')
  if(!r.baselineMiss) baseline++
  if(!r.skillMiss && name===r.skill) guided++
}
console.log('Recorded single-pass review, no new model calls')
console.log('Routing',routed+'/'+rows.length,'Baseline',baseline+'/'+positive,'With skills',guided+'/'+positive)
