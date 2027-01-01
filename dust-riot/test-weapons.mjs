import assert from 'node:assert/strict'
import {start,step,royale,height,objects} from './src/physics.js'
import {weapon,tier,capacity,reload,ROCKET_TIME} from './src/weapons.js'

const dt=1/120
const gates=objects.filter(o=>o.kind==='fury')
assert.ok(gates[0].s<100&&gates[1].s<300&&gates.length>=30)
assert.deepEqual([0,1,2,3,4].map(weapon),['twin','heavy','rocket','twin','heavy'])
for(const a of royale(0,[],246).list)assert.equal(a.ammo,capacity(a))
function fixture(model){
 const sim=start([{name:'Pilot',model},{name:'Target',model:0},{name:'Splash',model:0}])
 sim.t=1
 const [p,target,near]=sim.list
 for(const a of sim.list){
  a.cursor=objects.length;a.x=0;a.s=0
 }
 target.s=22;near.s=22;near.x=4
 for(const a of sim.list)a.y=height(a.x,a.s)
 return {sim,p,target,near}
}
function run(sim,n,keys=0){
 for(let i=0;i<n;i++)step(sim,[keys],dt)
}
function pickup(sim,i){
 const p=sim.list[0],o=gates[i]
 Object.assign(p,{cursor:o.id,x:o.x,s:o.s-.05,v:20,y:height(o.x,o.s-.05)})
 run(sim,1)
 assert.equal(p.fury,8)
 p.cursor=objects.length;p.v=0
}
for(const model of [0,1,3,4]){
 const {sim,p,target}=fixture(model)
 assert.equal(tier(p),1)
 run(sim,1,64)
 assert.equal(target.hp,weapon(model)==='heavy'?89:93)
 const slow=p.shot
 assert.equal(p.ammo,35)
 pickup(sim,0);run(sim,1000)
 assert.equal(tier(p),2)
 assert.equal(p.fury,0)
 run(sim,1,64)
 const fast=p.shot
 assert.ok(fast<slow)
 assert.equal(p.ammo,35)
 pickup(sim,1)
 const first=p.round
 run(sim,1,64)
 assert.ok(p.shot<fast)
 run(sim,950,64)
 assert.ok(p.round>first+100)
 assert.equal(tier(p),3)
 assert.equal(p.ammo,36)
 run(sim,40,64)
 assert.equal(tier(p),2)
 assert.ok(p.ammo<36)
 pickup(sim,2)
 assert.equal(tier(p),3)
 assert.equal(tier(fixture(model).p),1)
}
{
 const {sim,p,target,near}=fixture(2)
 assert.equal(p.ammo,1)
 Object.assign(p,{slot:1,ttl:7})
 run(sim,1,64|1024)
 assert.equal(p.ammo,0)
 assert.equal(p.shot,reload(p))
 assert.equal(p.used,1)
 assert.equal(p.round,1)
 assert.equal(p.rocketT,sim.t)
 assert.equal(p.exploded,0)
 assert.equal(p.det,0)
 assert.equal(p.target,target.i)
 run(sim,Math.floor(ROCKET_TIME/dt),64)
 assert.equal(target.hp,100)
 run(sim,1,64)
 assert.equal(p.exploded,1)
 assert.equal(p.det,0)
 assert.equal(p.hp,100)
 assert.ok(target.hp<60&&near.hp>target.hp&&near.hp<100)
 run(sim,320,64)
 assert.equal(p.det,1)
 assert.equal(p.round,1)
 run(sim,35)
 assert.equal(p.ammo,1)
 pickup(sim,0);run(sim,1,64)
 assert.equal(p.shot,2.2)
 assert.equal(p.round,2)
 pickup(sim,1);run(sim,48,64)
 assert.equal(p.round,2)
 assert.equal(p.exploded,2)
}
{
 const {sim,p,target}=fixture(2)
 target.shield=2
 run(sim,1,64);run(sim,48)
 assert.equal(target.hp,100)
 assert.equal(p.exploded,1)
}
{
 const {sim,p}=fixture(2)
 const o=objects.find(o=>o.kind==='barrel')
 Object.assign(p,{cursor:o.id,s:o.s-20,x:o.x,y:height(o.x,o.s-20)})
 run(sim,1,64)
 assert.equal(p.target,-2)
 assert.deepEqual(sim.spent,[])
 run(sim,42)
 assert.deepEqual(sim.spent,[o.id])
}
console.log('MG tiers, timed infinite ammunition, rocket travel, splash, reload, shields, bomb concurrency and fuel drums passed.')
