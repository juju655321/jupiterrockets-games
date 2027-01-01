import assert from 'node:assert/strict'
import {checkRoute,routeName} from './src/link-status.js'
import {rivalView} from './src/rival.js'
import {start} from './src/physics.js'
import {initFleet,toggleService,updateFleet} from './src/service.js'
const pair=(a,b)=>new Map([
 ['active',{type:'transport',selectedCandidatePairId:'path'}],
 ['other',{type:'candidate-pair',localCandidateId:'old',remoteCandidateId:'old',nominated:true,state:'succeeded'}],
 ['old',{candidateType:'relay'}],
 ['path',{type:'candidate-pair',localCandidateId:'a',remoteCandidateId:'b'}],
 ['a',{candidateType:a}],['b',{candidateType:b}]
])
assert.equal(routeName(pair('host','host')),'Direct · host pair')
assert.equal(routeName(pair('srflx','host')),'Direct · WebRTC')
for(const sides of [['relay','host'],['host','relay']])assert.equal(routeName(pair(...sides)),'TURN relay')
assert.equal(await checkRoute({conn:null}),'Local tab')
assert.equal(await checkRoute({conn:{}}),'WebRTC')
assert.equal(await checkRoute({conn:{peerConnection:{getStats:async()=>pair('relay','host')}}}),'TURN relay')
const nodes={}
Object.assign(globalThis,{innerHeight:720,innerWidth:1280})
const $=id=>nodes[id]??={setAttribute(){}}
const cam=rivalView($,{routeFor:i=>'Seat '+i})
const race=start([{name:'Host'},{name:'Guest'},{name:'Friend'}])
initFleet(race,[],1,'grid')
race.t=1
const p=race.list[1]
toggleService(race,2)
for(let i=0;i<240;i++)updateFleet(race,1/120)
cam.switchView(race,p)
let seen
const world={draw:(s,a)=>seen=a.i}
assert(cam.draw(race,p,world,.01,false))
assert.equal(seen,2)
assert.match($('rivalState').textContent,/68 ARMOR.*42.*Left intake/)
assert.equal(p.hp,64)
race.t=13
assert.equal(cam.draw(race,p,world,.01,false),false)
cam.switchView(race,p)
race.list[2].bot=true
assert.equal(cam.draw(race,p,world,.01,false),false)
assert($('rivalInfo').hidden)
console.log('Selected transport, local and relayed paths, guest rival view, repair strikes, return and disconnect passed')
