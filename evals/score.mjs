import assert from 'node:assert/strict'
import cases from './cases.json' with {type:'json'}
import review from './review.json' with {type:'json'}
const rows=Object.entries(cases).flatMap(([name,items])=>items.map(([prompt])=>({name,prompt})))
assert(rows.length>=30 && review.length===rows.length)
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
