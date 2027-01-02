import assert from 'node:assert/strict'
import {Scene} from 'three'
import {Controller} from './src/controller.js'
import {menuPad} from './src/menu-pad.js'
import {crosswind} from './src/crosswind.js'
import {wind} from './src/wind.js'
import {path} from './src/physics.js'
import {swash} from './src/tide.js'

let selected,clicks=0
const items=['Resume','Disabled','Hidden','Soundtrack','Controls'].map((name,i)=>({
 name,disabled:i===1,closest:()=>i===2,focus(){selected=name},click(){clicks++},classList:{add(){},remove(){}}
}))
const menu=menuPad({addEventListener(){},querySelectorAll:()=>items})
const pad=new Controller(),g={id:'8BitDo Pro 2',index:0,axes:[0,0],buttons:Array.from({length:17},()=>({value:0}))}
function tick(now){pad.poll([g]);menu.navigate(pad,now)}
g.axes[1]=1
pad.poll([g])
menu.focus(items[0])
tick(0);tick(850)
assert.equal(selected,'Resume') // tilted before pause
g.axes[1]=0;tick(900)
g.buttons[13].value=1
tick(1000);tick(1389)
assert.equal(selected,'Soundtrack')
tick(1390);tick(1534)
assert.equal(selected,'Controls')
tick(1535)
assert.equal(selected,'Resume')
g.buttons[13].value=0;tick(1600)
g.axes[1]=-1;tick(1610)
assert.equal(selected,'Controls')
g.axes[1]=0;g.buttons[0].value=1
tick(1620);tick(1700)
assert.equal(clicks,1)
for(const [key,mask] of [[0,8],[1,4]]){
 g.buttons[key].value=1;pad.poll([g])
 pad.consumeFace(key);assert.equal(pad.mask&mask,0)
 pad.poll([g]);assert.equal(pad.mask&mask,0)
 g.buttons[key].value=0;pad.poll([g])
 g.buttons[key].value=1;pad.poll([g]);assert.equal(pad.mask&mask,mask)
 g.buttons[key].value=0;pad.poll([g])
}
const scene=new Scene(),draw=wind(scene,null)
const sample=(s,t,beach)=>{const result=[];crosswind(s,t,beach,(...v)=>result.push(v));return result}
const seen=new Set()
for(const beach of [false,true])for(let s=0;s<12000;s+=71){
 const t=s/38,fx=sample(s,t,beach)
 assert.deepEqual(fx,sample(s,t,beach))
 assert.notDeepEqual(fx,sample(s,t+.2,beach))
 for(const [kind,x,y,z,a,...rest] of fx){
  seen.add(kind)
  assert([x,y,z,a,...rest].every(Number.isFinite))
  assert(a>0&&a<=1)
  if(beach)assert(x-path(z)<swash(z,t))
 }
 draw(s,t,beach)
 for(const m of scene.children){
  if(m.isInstancedMesh)assert(m.count<=m.instanceMatrix.count)
  if(m.geometry.isInstancedBufferGeometry)assert(m.geometry.instanceCount<=m.geometry.attributes.center.count)
 }
}
assert.deepEqual([...seen].sort(),['brush','can','dust','tape'])
console.log('Pause menu input, held buttons and crosswind checks passed')

import {dustStorm,stormField} from './src/storm.js'
for(const t of [-3,0,21.9,29.61,67,141.2,240]){
 assert.equal(dustStorm({t}),null)
}
for(const mode of ['test','beach'])assert.equal(dustStorm({t:26,[mode]:true}),null)
assert.equal(dustStorm({t:26}).direction,1)
assert.equal(dustStorm({t:80}).direction,-1)
assert.equal(dustStorm({t:26}).strength,1)
assert.equal(dustStorm({t:22}).strength,0)
assert.deepEqual(dustStorm({t:25.4,list:[{s:90}]}),dustStorm({t:25.4,list:[{s:210}]}))
let peak=0
for(let t=20;t<31;t+=.01){
 const b=dustStorm({t})
 if(!b)continue
 assert(b.strength>=0&&b.strength<=1&&b.wind>=0&&b.wind<=1)
 if(b.strength===1)peak++
}
assert(peak>=260&&peak<=280)
assert.equal(stormField().length,65536)
assert.equal(stormField(),stormField())
console.log('Storm synchrony, timing, density and stage rules passed')

import {Group,PerspectiveCamera} from 'three'
import {lampAnchor,stormLamps} from './src/storm-lamps.js'
const lens=new Scene(),cam=new PerspectiveCamera(55,16/9,.14,1500)
const lamps=stormLamps(lens,null),pair=lens.children[0]
const subject={i:0},rival={i:1,model:0},race={list:[subject,rival],series:0}
const fleet=[0,1].map(()=>({group:new Group(),shell:new Group()}))
const rear=fleet[1].shell
cam.position.set(0,2,15);cam.updateMatrixWorld()
function lights(weather=dustStorm({t:26})){
 rear.updateMatrixWorld()
 lamps(cam,weather,race,subject,fleet,1280,720)
 return pair.visible?pair.geometry.instanceCount:0
}
assert.equal(lights(null),0)
for(let s=0;s<4;s++)for(let j=0;j<5;j++){
 race.series=s;rival.model=j
 assert(lampAnchor(s,j).every(Number.isFinite))
 assert.equal(lights(),2)
 const sources=pair.geometry.attributes.lamp
 assert(sources.getX(0)<0&&sources.getX(1)>0)
 const y=sources.getY(0)
 rear.position.y=.2;lights();assert(sources.getY(0)>y)
 rear.position.y=0
}
rear.rotation.y=Math.PI;assert.equal(lights(),0)
rear.rotation.y=0;rival.out=true;assert.equal(lights(),0)
rival.out=false;rival.reboot=1;assert.equal(lights(),0)
rival.reboot=0;rear.position.z=-80;assert.equal(lights(),0)
console.log('Rear lamps tested on all 20 vehicles, motion, culling and storm exit passed')

import {headlamp,headlights,beamReach} from './src/headlights.js'
const shafts=new Scene(),shine=headlights(shafts,null,null),cones=shafts.children[0]
const lead=fleet[0].shell
function illuminate(weather=dustStorm({t:26})){
 lead.updateMatrixWorld()
 shine(cam,weather,race,fleet,1280,720)
 return cones.visible?cones.geometry.instanceCount:0
}
assert.equal(illuminate(null),0)
for(let s=0;s<4;s++)for(let j=0;j<5;j++){
 race.series=s;subject.model=j
 const [dx,dy,z]=headlamp(s,j)
 assert(dx>0&&dy>0&&z<0)
 lead.rotation.set(0,0,0)
 assert.equal(illuminate(),2)
 const mount=cones.geometry.attributes.origin,beam=cones.geometry.attributes.beam
 assert(mount.getX(0)<0&&mount.getX(1)>0)
 assert(beam.getX(0)<0&&beam.getX(1)>0)
 const before=beam.getY(0),at=mount.getY(0)
 lead.rotation.x=.15;illuminate()
 assert(beam.getY(0)>before&&mount.getY(0)>at)
 lead.rotation.x=-.14;illuminate()
 assert(beam.getY(0)<before&&mount.getY(0)<at)
 lead.rotation.set(0,0,.1);illuminate()
 assert(mount.getY(1)>mount.getY(0))
}
const source={x:1,y:1,z:-10},forward={x:0,y:0,z:-1}
assert.equal(beamReach(source,forward,()=>0),16)
assert(beamReach(source,forward,(x,s)=>s>14?2:0)<7)
subject.out=true;assert.equal(illuminate(),0)
subject.out=false;subject.reboot=1;assert.equal(illuminate(),0)
subject.reboot=0;assert.equal(illuminate(dustStorm({t:26,beach:true})),0)
const grid=Array.from({length:10},(_,i)=>({model:i%5,i}))
shine(cam,dustStorm({t:26}),{series:1,list:grid},grid.map(()=>fleet[0]),1280,720)
assert.equal(cones.geometry.instanceCount,20)
console.log('Headlight pitch, roll, ridge cutoff, four classes, ten drivers and storm exit passed')

import {nightMarkers} from './src/night.js'
import {nightUniforms,prepareNight} from './src/night-light.js'
import {driveView} from './src/drive-view.js'
const roadside=nightMarkers(12000)
assert.equal(new Set(roadside.map(([s,d])=>s+':'+d)).size,roadside.length)
for(let i=0;i<roadside.length;i++){
 let count=0
 for(let j=i;j<roadside.length&&roadside[j][0]-roadside[i][0]<=216;j++)count+=roadside[j][2]
 assert(count<=48)
 if(i)assert(roadside[i][0]>=roadside[i-1][0])
}
const lightState=nightUniforms()
prepareNight(lightState,cam,{night:true,t:12},[{x:0,y:0,s:1,power:1,seed:0},{x:0,y:0,s:60,power:1,seed:1}])
assert.equal(lightState.countFires.value,1)
assert(lightState.moonlit.value)
prepareNight(lightState,cam,{night:false},[])
assert(!lightState.moonlit.value)
lead.rotation.set(0,Math.PI,0);lead.updateMatrixWorld()
race.night=true
for(let s=0;s<4;s++)for(let j=0;j<5;j++){
 race.series=s;subject.model=j
 assert.equal(lights(),4)
}
lamps(cam,{strength:.68},{series:1,list:grid,night:true},subject,grid.map(()=>fleet[0]),1280,720)
assert.equal(pair.geometry.instanceCount,40)
console.log('Night barrel coverage, fire range and all four projectors across 20 models passed')

const live=driveView()
for(const fps of [24,60,120]){
 live.sweep()
 let angle
 for(let i=0;i<6.5*fps;i++)angle=live.sample(1/fps,null,16/9).angle
 assert(Math.abs(angle-2*Math.PI)<1e-6)
 for(let i=0;i<fps;i++)live.sample(1/fps,null,16/9)
 assert.equal(live.sample(.016,null,1),null)
}
const look={g:{axes:[0,0,.12,0]},custom:{}}
assert.equal(live.sample(.016,look,1),null)
look.g.axes[2]=1
assert(live.sample(.1,look,1).angle>0)
live.reset();look.custom.gas={axis:2}
assert.equal(live.sample(.016,look,1),null)
live.key('KeyJ',true)
assert(live.sample(.1,null,1).angle<0)
live.reset()
live.begin({pointerId:1,clientX:0,clientY:0})
live.move({pointerId:2,clientX:200,clientY:5},400,200)
assert.equal(live.sample(.1,null,1).angle,0)
live.move({pointerId:1,clientX:200,clientY:5},400,200)
assert.equal(live.sample(.1,null,1).angle,-Math.PI)
live.end({pointerId:1})
for(let i=0;i<5;i++)live.sample(.1,null,1)
assert.equal(live.sample(.1,null,1),null)
console.log('360° driving camera timing, stick dead zone, remapping, drag and return passed')
