import assert from 'node:assert/strict'
import {probe,validReport,reportText} from './src/race-check.js'
let t=0
const q=probe(()=>t)
q.record('stick',-.7)
const lost=q.stamp()
t=20
q.record('stick',.7,14)
const sent=q.stamp()
t=40
q.record('stick',.01,39)
t=50
q.confirm(sent)
q.confirm(lost)
q.confirm(sent)
assert.deepEqual(q.report(true),[['stick',1,30,30,50,20,7,6,2]])
const skip=q.stamp()
q.suspend()
assert.equal(q.stamp(),undefined)
t=2000
q.record('tilt',.2)
q.confirm(skip)
for(let i=1;i<=20;i++){
 const a=q.stamp()
 t+=i
 q.confirm(a)
}
const rows=q.report(true)
assert.ok(validReport(rows))
assert.deepEqual(rows[1].slice(1,4),[20,10,19])
assert.equal(rows[1][4],0)
assert.ok(!validReport([['<svg>',1,1,1,1,1,1,1,1]]))
assert.ok(!validReport([['tilt',1,1,1,1,1,1,1,Infinity]]))
assert.match(reportText({me:{name:'Host'},probe:q,host:true,links:new Map()},()=>''),/Host echo 10 \/ 19 ms/)
console.log('Steering check · timing, centering, missed samples, pause, mode changes and validation passed')

import {frameBudget} from './src/frame-budget.js'
const budget=frameBudget()
const run=(n,seconds)=>Array.from({length:n},()=>budget.sample(seconds)).at(-1)
assert.equal(run(1,.1),1)
assert.equal(run(7,.016),1,'one hitch should not drop resolution')
assert.equal(run(8,.08),.7)
assert.equal(run(8,.08),.53)
assert.equal(run(64,.016),.53,'avoid resize oscillation')
assert.equal(run(256,.016),.59)
budget.reset()
assert.equal(run(240,.03),1)
console.log('Adaptive render scale, sustained slow frames and recovery passed')
