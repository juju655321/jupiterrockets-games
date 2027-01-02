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
