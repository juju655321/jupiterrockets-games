import assert from 'node:assert/strict'
import {repairStage} from './src/repairstage.js'
import {fragments} from './src/fragments.js'
import {Scene} from 'three'
let strikes=0,chimes=0
const r=repairStage({update(){},hammer(){strikes++},success(){chimes++}})
const {act,state:s,sim,p}=r
function run(t,input={}){
 for(let i=0;i<Math.round(t*60);i++)r.update(1/60,input)
}
run(1)
assert.equal(p.hp,19)
run(4)
assert.equal(s.mode,'eyes')
assert.ok(s.look>.8)
run(12)
assert.equal(p.hp,100)
assert.deepEqual([strikes,chimes],[9,3])
assert.equal(s.mode,'drive')
run(20)
assert.equal(s.loop,2)
assert.equal(p.hp,19)
act('restart');act('camera');run(2)
assert.equal(s.mode,'eyes')
run(1,{look:1})
run(1,{look:1,hit:true})
assert.equal(p.hp,19)
for(let i=0;i<3;i++){
 if(i)act('right')
 run(3,{hit:true})
 assert.equal(s.fix[i],3)
}
assert.equal(p.hp,100)
act('drive');run(1,{steer:1,gas:true})
assert.equal(s.mode,'drive')
assert.ok(p.v>25)
act('camera');run(1)
assert.equal(s.mode,'eyes')
assert.equal(p.hp,100)
assert.equal(sim.list.length,4)
console.log('Repair demo, repeat, 3 panels, eye view, drive handoff passed')
const scene=new Scene(),fx=fragments(scene)
for(let i=0;i<10;i++)fx.burst(i,4,-70,26,1,0x3377ff,i)
fx.update(.05)
assert.equal(scene.children.reduce((n,m)=>n+m.count,0),162)
for(let m of scene.children)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
for(let i=0;i<480;i++)fx.update(1/60)
assert.ok(scene.children.every(m=>!m.visible))
console.log('Simultaneous wrecks, debris transforms and expiry passed')
