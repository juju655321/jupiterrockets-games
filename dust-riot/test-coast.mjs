import assert from 'node:assert/strict'
import {Scene} from 'three'
import {start,setStage,step,path,height,width,objects} from './src/physics.js'
import {swash,waterY,beachGrip} from './src/tide.js'
import {roads} from './src/roadside.js'
import {throwPath} from './src/attack-path.js'
import {ambush} from './src/ambush.js'
import {spray} from './src/spray.js'

const dt=1/120
function race(beach=true){
 const sim=setStage(start([{name:'One'},{name:'Two'}]),beach)
 sim.t=0
 // Isolate the roadside hazards from unrelated barrels and pickups.
 for(const a of sim.list){
  a.cursor=objects.length
  assert.equal(a.y,height(a.x,a.s))
 }
 return sim
}
function place(a,s,x,v=0){
 Object.assign(a,{s,x,y:height(x,s),v,vx:0,vy:0,air:0})
}
function checkBuffers(scene){
 scene.traverse(o=>{
  if(o.geometry)for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 })
}

race()
for(let s=0;s<12000;s+=83){
 const t=s/36,q=swash(s,t)
 assert.ok(Math.abs(height(path(s)+q,s)-waterY(s,t))<1e-8)
 const dry=beachGrip(-7,s,t),packed=beachGrip(1,s,t),deep=beachGrip(q+8,s,t)
 assert.ok(packed.grip>dry.grip&&dry.grip>deep.grip&&deep.grip>0)
 assert.ok(deep.drag>dry.drag&&dry.drag>packed.drag)
 assert.ok(Math.abs(deep.depth-.44)<1e-8)
}
function drive(x,air=0){
 const sim=race(),a=sim.list[0]
 place(a,20,x,30)
 if(air){a.air=air;a.y+=1}
 step(sim,[257],dt)
 return a
}
assert.ok(drive(1).v>drive(-6).v&&drive(-6).v>drive(17).v)
const contact=drive(1),takeoff=drive(1,.02),flight=drive(1,.3)
assert.ok(contact.yaw>takeoff.yaw&&takeoff.yaw>flight.yaw&&flight.yaw>0)
assert.ok(takeoff.vx<contact.vx*.1,'steering grace must not restore wheel traction')

for(const beach of [false,true]){
 const sites=roads[+beach].ambushes
 assert.equal(sites.length,12)
 for(const c of sites)for(const o of objects)if(['tires','barrel','wreck'].includes(o.kind))
  assert.ok(Math.abs(o.s-c.s-3)>=20,'allow room to dodge')
 if(beach)assert.ok(roads[1].camps.every(c=>c.d===-1))
 const sim=race(beach),[a,b]=sim.list
 const camp=sites[0],s=camp.s-55
 place(a,s,path(s),40)
 step(sim,[],dt)
 assert.equal(sim.throws.length,1)
 const e=sim.throws[0],release=throwPath(sim,e)
 assert.equal(release.u,0)
 assert.equal(release.z,-camp.s)
 assert.ok((release.x-path(camp.s))*camp.d>width(camp.s))
 const scene=new Scene(),draw=ambush(scene),g=scene.children[0]
 sim.t=e.at+.675
 const apex=throwPath(sim,e)
 assert.ok(apex.y>Math.max(release.y,apex.ty))
 draw(sim,a,dt)
 assert.ok(g.visible)
 checkBuffers(scene)
 // A driver already at the target remains safe until the bottle lands.
 place(a,e.s,e.x)
 sim.t=e.at+1.33
 step(sim,[],dt)
 assert.equal(a.hp,100)
 step(sim,[],dt)
 step(sim,[],dt)
 const end=throwPath(sim,e)
 assert.equal(end.u,1)
 assert.ok(Math.hypot(end.x-e.x,end.z+e.s,end.y-height(e.x,e.s)-.06)<1e-8)
 assert.equal(a.hp,85)
 assert.equal(a.event,15)
 assert.equal(e.hit,1)
 draw(sim,a,dt)
 assert.ok(g.visible)
 checkBuffers(scene)
 // Hit bookkeeping is per driver. The second racer can still take damage.
 place(a,e.s,e.x)
 a.shield=0
 step(sim,[],dt)
 assert.equal(a.hp,85)
 place(a,e.s+20,e.x)
 place(b,e.s,e.x)
 step(sim,[],dt)
 assert.ok(b.hp<100)
 assert.equal(e.hit,3)
 sim.t=e.at+4.34
 step(sim,[],dt)
 assert.equal(sim.throws.length,1)
 step(sim,[],dt)
 draw(sim,b,dt)
 assert.ok(!g.visible)
 assert.equal(sim.throws.length,0)
 place(a,s,path(s),40)
 step(sim,[],dt)
 assert.equal(sim.throws.length,0,'a camp must not fire twice on recovery')
 setStage(sim,!beach)
 assert.equal(sim.launched,0)
}

for(const mode of ['shield','dodge','jump']){
 const sim=race(),a=sim.list[0],s=roads[1].ambushes[0].s-55
 place(a,s,path(s),40)
 step(sim,[],dt)
 const e=sim.throws[0],target=e.x
 place(a,e.s,target+(mode==='dodge'?2.65:0))
 if(mode==='shield')a.shield=1
 if(mode==='jump'){a.y+=1.2;a.air=.2}
 sim.t=e.at+1.36
 step(sim,[],dt)
 assert.equal(e.x,target)
 assert.equal(a.hp,100,mode)
 setStage(sim,false)
 assert.equal(sim.throws.length,0)
}

const sim=race(),[a,b]=sim.list,scene=new Scene(),emit=spray(scene)
function frame(active=true){
 sim.t+=dt
 emit(sim,a,dt,active)
 return scene.children.some(o=>o.visible)
}
place(a,20,-5,35)
assert.ok(!frame())
place(a,20,16,35)
a.air=.1
assert.ok(!frame())
a.air=0
assert.ok(frame())
checkBuffers(scene)
assert.ok(!frame(false))
place(a,20,-5,35)
place(b,40,16,35)
assert.ok(frame(),'nearby rivals must also kick up spray')
b.v=0
for(let i=0;i<140;i++)frame()
assert.ok(!frame())
console.log('Coast profile, wet grip, steering grace, roadside attacks, dodges, shields, expiry and tire spray passed')
