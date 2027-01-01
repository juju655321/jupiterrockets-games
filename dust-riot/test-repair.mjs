import assert from 'node:assert/strict'
import {hoodHeight} from './src/repairbot.js'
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
// A tap may end before any animation frame. Queue it even while deploying.
act('restart');act('camera');act('strike');run(2)
assert.equal(p.hp,28)
act('repair');run(2)
assert.equal(p.hp,46)
act('repair');run(3)
assert.equal(p.hp,73)
act(2);act('repair');run(3)
assert.equal(p.hp,100)
act('restart');act('strike');run(38)
assert.equal(p.hp,28)
console.log('Queued tap, complete panel on click, next damaged panel and manual carryover passed')

import {controller,touchControls} from './src/repairinput.js'
const poll=controller()
const device={id:'8BitDo Pro 2',index:1,connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false}))}
const read=()=>poll([null,device],s,k=>act(k==='cycle'?(s.mode==='drive'?'camera':'drive'):k))
function press(key,seconds=.4){
 device.buttons[key].pressed=true;run(seconds,read())
 device.buttons[key].pressed=false;read()
}
act('demo');run(4);press(9)
assert.ok(s.pilot&&!s.demo&&s.mode==='eyes')
assert.equal(s.target,0)
const meter=p.s
press(7,1.6)
assert.ok(p.s>meter+30)
assert.equal(p.hp,28)
press(0);press(7);assert.equal(p.hp,46)
assert.equal(s.target,-1)
press(7);assert.equal(p.hp,46)
device.axes=[1,0,0,0];run(.57,read())
device.axes=[0,-1,0,0];run(.36,read())
device.axes=[0,0,0,-1];run(.55,read())
assert.equal(s.target,-1)
press(7);assert.equal(p.hp,46)
device.axes=[0,0,0,0];press(11)
assert.equal(s.target,1)
press(7);press(7);press(7);assert.equal(p.hp,73)
device.axes=[1,1,0,0];run(.68,read())
device.axes=[.08,-.04,0,0];run(.2,read())
assert.equal(s.target,2)
const pos=[s.x,s.z]
press(1);assert.equal(s.mode,'drive')
device.buttons[7].pressed=true;run(.6,read());press(1)
run(.8,read());assert.equal(s.mode,'eyes')
device.buttons[7].pressed=false;read()
assert.deepEqual([s.x,s.z],pos);assert.equal(p.hp,73)
press(7);press(0);press(7)
assert.equal(p.hp,100)
device.axes=[0,1,.67,.38];run(.55,read());assert.ok(s.yaw>.5&&s.z>pos[1])
device.connected=false
const stopped=[s.x,s.z,s.yaw,s.pitch]
run(38,read())
assert.deepEqual([s.x,s.z,s.yaw,s.pitch],stopped)
assert.ok(s.done&&s.pilot)
console.log('Manual 8BitDo simulation, 9 strikes, misses, view, handoff, disconnect and loop passed')

function touchTest(layout){
 const node=()=>({style:{},dataset:{},classList:{toggle(){}},firstElementChild:{style:{}},lastElementChild:{},getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})})
 const nodes={walk:node(),aim:node(),road:node(),layout:node()}
 const state={pilot:true,mode:'eyes',yaw:0,pitch:.724}
 const t=touchControls(id=>nodes[id],state,()=>{},new URLSearchParams({layout}))
 t.refresh()
 const ev=(pointerId,clientX,clientY)=>({pointerId,clientX,clientY,preventDefault(){}})
 nodes.walk.onpointerdown(ev(1,97,50))
 const look=layout==='twin'?nodes.aim:nodes.road
 look.onpointerdown(ev(2,50,50));look.onpointermove(ev(2,95,55))
 assert.ok(t.axes.dx>.95)
 assert.ok(layout==='twin'?t.axes.pan>.9:state.yaw>0)
 look.onpointercancel(ev(2));assert.equal(t.axes.pan,0)
 nodes.walk.onlostpointercapture(ev(1));assert.equal(t.axes.dx,0)
 nodes.layout.onclick();assert.notEqual(t.layout,layout)
}
Object.assign(globalThis,{document:{body:{dataset:{},classList:{toggle(){}}}},innerWidth:390,innerHeight:844})
for(const layout of ['swipe','lefty','twin'])touchTest(layout)
console.log('Three touch layouts, simultaneous thumb inputs, cancellation and switching passed')

act('standby');run(39,{hit:true})
assert.ok(s.crew&&!s.deployed&&!r.bot.group.visible)
assert.equal(p.hp,19)
device.connected=true;device.axes=[0,0,0,0]
press(4,.7)
assert.ok(s.crew&&s.deployed&&s.moving&&r.bot.group.visible)
run(1.4)
assert.equal(p.hp,28)
press(4);run(4)
assert.ok(!s.deployed&&!r.bot.group.visible)
assert.equal(p.hp,28)
press(4);run(10.7)
assert.equal(p.hp,100)
assert.deepEqual(s.fix,[3,3,3])
act('standby');act('deploy');run(2);press(9)
assert.equal(p.hp,28);assert.ok(s.pilot&&s.mode==='eyes')
run(2);assert.equal(p.hp,28)
act('deploy');run(14);assert.ok(s.done)
console.log('42 standby, bumper deploy, recall, redeploy, pilot handoff and full service passed')

// Measure contacts in the Atlas frame, independently of road pitch and roll.
act('standby');act('deploy')
const feet=[]
r.bot.group.traverse(part=>{if(part.name.startsWith('Grip '))feet.push(part)})
assert.equal(feet.length,4)
const lifted=feet.map(()=>0)
let previous=[]
for(let i=0;i<11*120;i++){
 r.update(1/120,{})
 const now=feet.map((foot,k)=>{
  const v=foot.position.clone().multiplyScalar(foot.parent.scale.x).add(r.bot.group.position)
  const clearance=v.y-hoodHeight(v.x,v.z)
  assert.ok(clearance>=-1e-6)
  if(clearance>.05)lifted[k]++
  return {v,planted:clearance<1e-6}
 })
 assert.ok(now.filter(pt=>pt.planted).length>=2)
 now.forEach(({v,planted},k)=>{
  if(planted&&previous[k]?.planted)assert.ok(v.distanceTo(previous[k].v)<1e-5)
 })
 if(s.hit>.2)assert.ok(now.every(pt=>pt.planted))
 previous=now
}
assert.ok(lifted.every(frames=>frames>35))
assert.ok(s.done)
console.log('42 crawl, planted contacts, lift clearance and four-foot hammer brace passed')
