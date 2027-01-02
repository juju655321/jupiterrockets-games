import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {phoneControls} from './src/phone.js'
import {serviceControls} from './src/service-controls.js'
import {start} from './src/physics.js'
import {initFleet} from './src/service.js'
import {Controller} from './src/controller.js'
import {drawHud} from './src/hud.js'
const markup=readFileSync('dist/index.html','utf8')
const node=()=>({classList:{toggle(){},add(){},remove(){}},style:{setProperty(){}},dataset:{},blur(){},setPointerCapture(){}})
const nodes=Object.fromEntries([...markup.matchAll(/ id="([^"]+)"/g)].map(([_,id])=>[id,node()]))
const $=id=>nodes[id]
const keys={}
for(const [_,v] of markup.matchAll(/data-drive="(\d+)"/g)){
 keys[v]=node()
 keys[v].dataset.drive=v
}
$('touchRace').querySelectorAll=selector=>{assert.equal(selector,'button[data-drive]');return Object.values(keys)}
$('phoneStick').getBoundingClientRect=()=>({left:30,width:100})
const pad=new Controller()
Object.assign(globalThis,{document:{body:node()},location:{search:''},matchMedia:()=>({matches:true})})
const phone=phoneControls($,pad,()=>{})
const sim=start([{name:'You'},{name:'Guest'}])
sim.t=1
initFleet(sim,[],0,'grid')
const field=serviceControls($,pad,{},()=>{},{},phone)
field.draw(sim,false)
const event=(pointerId,clientX=0)=>({pointerId,clientX,preventDefault(){}})
const drive=()=>phone.combine(field.mask(),.016)
assert.equal($('touchRace').dataset.mode,'stick')
assert.deepEqual(drive(),[1,{steer:0,gas:1,brake:0}])
$('phoneStick').onpointerdown(event(1,94))
for(const k of [64,8,1024])keys[k].onpointerdown(event(k))
const [mask,analog]=drive()
assert.equal(mask,1|64|8|1024)
assert.ok(analog.steer>.2&&analog.steer<.7)
keys[2].onpointerdown(event(2))
assert.deepEqual(drive()[1],{steer:analog.steer,gas:0,brake:1})
field.clear()
assert.deepEqual(drive(),[1,{steer:0,gas:1,brake:0}])
keys[16].onpointerdown(event(16));keys[16].onpointerup(event(16))
assert.equal(drive()[0],17)
assert.equal(drive()[0],1)
field.call(sim);assert(sim.service.active)
field.call(sim);assert(!sim.service.active)
pad.g={};pad.name=()=>'';pad.analog={steer:.3,brake:0,gas:.7}
field.draw(sim,false)
assert.equal($('touchRace').hidden,true)
assert.deepEqual(drive(),[0,pad.analog])
pad.g=null;field.draw(sim,false)
assert.equal($('touchRace').hidden,false)
for(const id of ['driveSettings','steer-stick','steer-tilt','steer-buttons','response','wheelHint','motionStatus','calibration','zeroTilt','steerDone','gainText','phoneGain'])nodes[id]={...node(),setAttribute(){}}
phone.options(()=>{},()=>{},null,false,false)
await $('steer-buttons').onclick()
keys[256].onpointerdown(event(256))
assert.deepEqual(drive(),[257,null])
keys[256].onpointercancel(event(256))
await $('steer-tilt').onclick()
assert.equal($('touchRace').dataset.mode,'buttons')
assert.match($('motionStatus').textContent,/unavailable/)
await $('steer-stick').onclick()
const labels=[]
const context=new Proxy({createLinearGradient(){return {addColorStop(){}}},fillText(t,...args){assert.ok(args.every(Number.isFinite));labels.push(String(t))}},{get:(o,k)=>o[k]??(()=>{})})
const canvas={getContext:()=>context}
for(const [innerWidth,innerHeight] of [[320,568],[390,844],[844,390],[740,360],[1366,768]]){
 Object.assign(globalThis,{innerWidth,innerHeight,devicePixelRatio:3})
 labels.length=0
 drawHud(canvas,{project:()=>null},sim,sim.list[0],false,0,true,1,null,true)
 assert(labels.includes('MPH')&&labels.includes('NITRO'))
}
console.log('Full race touch controls, analog pedals, taps, fallback, HUD and gamepad handoff passed')
