import assert from 'node:assert/strict'
import {start,step} from './src/physics.js'
import {steeringPreview} from './src/steering.js'
import {drawHud} from './src/hud.js'
const race=start([{name:'A'},{name:'B'}])
race.t=1
const car=race.list[0]
car.v=30
let ticks=0
while(car.steer<.9&&ticks++<120)step(race,[257,1],1/120)
assert.ok(ticks<=12)
console.log('90% steering in',Math.round(ticks*1000/120),'ms at 120 Hz')
for(let i=0;i<6;i++)step(race,[129,1],1/120)
assert.ok(car.steer<-.5)
const preview=steeringPreview()
Object.assign(car,{yaw:0,roll:0,steer:0,air:0})
const before={...car}
let seq
for(let i=0;i<120;i++){
 seq=preview.input(1,{steer:1},1/60)
 preview.update(car,2,null,1/60,0)
 preview.render(car,()=>{
  assert.ok(car.steer>0&&car.yaw>0&&car.yaw<=.21)
  assert.equal(car.x,before.x)
  assert.equal(car.s,before.s)
 })
 assert.deepEqual(car,before)
}
assert.throws(()=>preview.render(car,()=>{throw Error('draw')}))
assert.deepEqual(car,before)
preview.update(car,3,seq,1/60,0)
preview.render(car,()=>assert.equal(car.steer,0))
preview.input(128,null,1/60)
preview.update(car,3,seq,1/60,0)
preview.render(car,()=>assert.ok(car.steer<0))
car.reboot=1
preview.update(car,3,seq,1/60,0)
preview.render(car,()=>assert.equal(car.steer,0))
car.reboot=0
const labels=[]
const c=new Proxy({createLinearGradient:()=>({addColorStop(){}}),fillText:(s,x,y)=>{assert.ok(Number.isFinite(x+y));labels.push(s)}},{get:(o,k)=>o[k]||(()=>{})})
const cv={getContext:()=>c}
for(const [innerWidth,innerHeight] of [[320,568],[844,390],[1920,1080]]){
 Object.assign(globalThis,{innerWidth,innerHeight,devicePixelRatio:2})
 for(const small of [true,false]){
  labels.length=0
  drawHud(cv,{project:()=>null},race,car,false,0,false,null,null,innerWidth<900,small)
  assert.ok(labels.includes('MPH')&&labels.includes('NITRO'))
  if(small)assert.ok(labels.length<=6&&!labels.includes('KOs')&&!labels.includes('LIVES'))
  else assert.ok(labels.length>6)
 }
}
console.log('Guest turn preview, bounded motion, authoritative state, reset and both HUD layouts passed')

import {slowRenderer} from './src/frame-budget.js'
const detect=slowRenderer()
for(let i=0;i<90;i++)assert.equal(detect(500,false),false)
for(let i=0;i<50;i++)assert.equal(detect(i%4===0?700:30,true),false)
for(let i=0;i<4;i++)assert.equal(detect(420,true),i===3)
detect(8,true)
for(let i=0;i<22;i++)assert.equal(detect(138,true),i===21)
console.log('Auto Lite fallback checks passed for persistent stalls, isolated spikes and hidden tabs')
