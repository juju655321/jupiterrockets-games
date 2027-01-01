import assert from 'node:assert/strict'
import {step,start,cars,height,path,width,LENGTH,ridges,objects,slope,rank} from './src/physics.js'
const dt=1/120,driver={name:'Player',model:0}
assert.deepEqual(start([driver]).list.map(a=>a.model),[0,1])
assert.deepEqual(start([{name:'Player',model:1}]).list.map(a=>a.model),[1,0])
for(let n=2;n<=10;n++){
 const run=start(Array.from({length:n},(_,i)=>({name:'Driver '+i,model:i%5})))
 assert.equal(run.list.length,n)
 assert.ok(run.list.every(a=>!a.bot))
 for(let i=0;i<600;i++)step(run,Array(n).fill(1),dt)
 assert.ok(run.list.every(a=>Number.isFinite(a.y)&&a.v>0))
}
for(let model=0;model<5;model++){
 const run=start([{name:'Player',model}],true),p=run.list[0]
 let rise=0,impact=0
 assert.equal(run.list.length,1)
 for(let i=0;i<690;i++){
  const vy=p.vy,air=p.air
  step(run,[1],dt)
  if(air>.07&&p.air>.07)assert.ok(Math.abs((vy-p.vy)/dt-9.81)<1e-5)
  rise=Math.max(rise,p.y-height(p.x,p.s))
  impact=Math.max(impact,p.land)
 }
 assert.ok(impact>.2 && rise>2 && rise<4)
 console.log(cars[model].name, 'jump',rise.toFixed(1),'m, impact',impact.toFixed(2))
}
const r=start([driver,{name:'Friend',model:1}]);r.t=1
step(r,[32],dt);assert.ok(r.list[1].hp<100)
r.list[1].s=6;r.list[1].shield=0;r.list[1].x=r.list[0].x
let hp=r.list[1].hp;step(r,[64],dt);assert.ok(r.list[1].hp<hp)

// Simulate discrete keyboard corrections at 8 Hz. This is a test driver
// only. In the live game the human has sole control of the steering rack.
function race(active){
 const run=start([driver]),[p,rival]=run.list
 let mask=1,near=0,off=0,total=0,resets=0
 for(let i=0;i<120*540;i++){
  if(active && i%15===0){
   const d=Math.max(15,p.v*.84),err=Math.atan((path(p.s+d)-p.x)/d)-p.yaw
   mask=1|(err>.055?256:err<-.055?128:0)|(Math.abs(err)<.14&&p.charge>5?8:0)
  }
  step(run,[mask],dt)
  if(run.t>0&&!p.done){
   total++
   near+=Math.abs(rival.s-p.s)<70
   off+=Math.abs(p.x-path(p.s))>width(p.s)
   if(p.reset===3)resets++
  }
  if(p.done&&rival.done)break
 }
 for(let a of run.list)assert.ok(a.done&&a.s===LENGTH&&Number.isFinite(a.x+a.y))
 console.log(active?'Steering + nitro':'Throttle only',p.done.toFixed(1)+' s', (LENGTH*3.6/p.done).toFixed(1)+' km/h stage average',Math.round(near*100/total)+'% within 70 m',resets+' recoveries')
 return {time:p.done,rival:rival.done,near:near/total,off:off/total,resets}
}
let skilled=race(true),unattended=race(false)
assert.ok(skilled.time<260 && skilled.near>.6 && skilled.off<.12)
assert.equal(skilled.resets+unattended.resets,0)
assert.ok(unattended.time>skilled.time*1.4 && unattended.rival<unattended.time && unattended.off>.25)

assert.equal(ridges.length,36)
assert.ok(objects.every((o,i)=>o.id===i&&(!i||o.s>=objects[i-1].s)&&Math.abs(o.x-path(o.s))<width(o.s)-1))
const duel=()=>{
 const run=start([driver,{name:'Friend',model:1}])
 run.t=1
 return run
}
// Leave the course on either side, pass the old 27 m reset line, and
// drive back under steering input. Exercise every chassis and both seats.
for(const side of [-1,1])for(let model=0;model<cars.length;model++){
 const run=duel(),seat=side<0?0:1,p=run.list[seat],s=4100
 Object.assign(p,{model,s,x:path(s),y:height(path(s),s),v:47,yaw:Math.atan(slope(s))})
 const keys=[0,0]
 let returning=false
 for(let i=0;i<120*13;i++){
  const q=side*(p.x-path(p.s))
  if(q>38)returning=true
  if(returning&&q<width(p.s))break
  keys[seat]=1|((returning?-side:side)>0?256:128)
  const x=p.x,station=p.s
  step(run,keys,dt)
  assert.equal(p.reset,0)
  assert.ok(Math.abs(p.x-x)<.75&&p.s>station&&Number.isFinite(p.y+p.roll+p.pitch))
 }
 assert.ok(returning&&Math.abs(p.x-path(p.s))<width(p.s))
}
{
 const sim=duel(),[p]=sim.list
 Object.assign(p,{x:350,s:1100,y:0,yaw:.6,v:18})
 for(let i=0;i<120;i++)step(sim,[1],dt)
 assert.ok(p.x>350&&p.s>1100&&p.reset===0)
 assert.equal(p.yaw,.6)
 const station=p.s
 step(sim,[512],dt)
 assert.equal(p.reset,3)
 assert.ok(Math.abs(p.x-path(p.s))<.2&&p.s>=station)
}
console.log('Both shoulders, deep-sand cuts, unassisted steering and manual recovery passed.')
function crossing(kind,opts={}){
 const run=duel(),[p]=run.list
 const o=objects.find(o=>o.kind===kind)
 Object.assign(p,{cursor:o.id,x:o.x,s:o.s-.08,v:22,y:height(o.x,o.s-.08)},opts)
 step(run,[1,0],dt)
 assert.ok(p.cursor>o.id)
 assert.equal(run.list[1].cursor,0)
 return run
}
for(const kind of ['tires','wreck','barrel']){
 const [p]=crossing(kind).list
 assert.ok(p.hp<100&&p.hit>0&&p.v<20)
 assert.equal(crossing(kind,{shield:1}).list[0].hp,100)
 assert.equal(crossing(kind,{y:100}).list[0].hp,100)
}
const nitro=crossing('nitro',{charge:5})
assert.equal(nitro.list[0].charge,100);assert.equal(nitro.list[0].nitro,4)
step(nitro,[1],dt)
assert.equal(nitro.list[0].boost,1);assert.equal(nitro.list[0].charge,100)
assert.equal(crossing('repair',{hp:17}).list[0].hp,67)
assert.equal(crossing('repair',{hp:80}).list[0].hp,100)
assert.equal(crossing('shield').list[0].shield,8)
assert.equal(crossing('fury').list[0].fury,8)
const fury=duel()
fury.list[0].fury=5
step(fury,[32|64],dt)
assert.ok(fury.list[0].ram<1&&fury.list[0].shot<1&&fury.list[1].hp<65)
const down=crossing('wreck',{hp:1})
assert.equal(down.list[0].lives,2)
for(let i=0;i<275;i++)step(down,[0],dt)
assert.ok(down.list[0].hp===100&&!down.list[0].reboot)
const last=crossing('tires',{hp:1,lives:1})
assert.equal(last.list[0].lives,0)
assert.ok(last.list[0].out&&last.list[1].done)
assert.equal(rank(last.list)[0].i,1)
const mass=start([driver,{name:'Friend'},{name:'Third'}])
mass.t=1;mass.list[1].hp=1;mass.list[1].lives=1
step(mass,[32],dt)
assert.ok(mass.list[1].out&&!mass.list[0].done&&!mass.list[2].done)
assert.equal(mass.list[0].kos,1)
const pad=duel(),[a,b]=pad.list
for(let i=0;i<120;i++)step(pad,[1|128,1],dt,[{steer:-.32,gas:.5,brake:0}])
assert.ok(a.steer<-.31&&a.steer>-.33&&a.v<b.v*.6&&a.v>b.v*.4)
let v=a.v
for(let i=0;i<20;i++)step(pad,[2],dt,[{steer:0,gas:0,brake:.6}])
assert.ok(a.v<v-2)
for(const [s] of ridges){
 const sim=start([driver],true),p=sim.list[0]
 p.s=s-90;p.x=path(p.s);p.v=57;p.y=height(p.x,p.s);p.yaw=Math.atan(slope(p.s))
 p.vx=p.v*Math.sin(p.yaw);p.vy=p.v*(height(p.x,p.s+.5)-height(p.x,p.s-.5))
 while(p.s<s+25){p.v=57;step(sim,[1],dt)}
 assert.ok(p.y-height(p.x,p.s)>1.12,'Jump clearance at '+s)
 assert.ok(!p.cursor&&!p.flash&&p.hp===100)
}
console.log(ridges.length,'jump clearances,',objects.length,'objects. Pickups, survival, weapons, and analog tests passed.')

// Simulate the standard Bluetooth gamepad layout, including half travel,
// empty slots, noisy centering, rebinding, and a lost wireless connection.
{
const {Controller}=await import('./src/controller.js')
const pad=new Controller(),dev={index:1,id:'Test Pro 2',connected:true,mapping:'standard',axes:[.07,0,0,0],buttons:Array.from({length:17},()=>({value:0}))}
const read=()=>pad.poll([null,dev])
read()
assert.equal(pad.connected,true);assert.equal(pad.analog.steer,0)
dev.buttons[7].value=.52;dev.axes[0]=.65;read()
assert.ok(Math.abs(pad.analog.gas-.5)<1e-6);assert.ok(pad.analog.steer>0&&pad.analog.steer<.65)
assert.equal(pad.combine(128)[1].steer,-1)
dev.buttons[7].value=0;dev.axes[0]=0
for(const [button,mask] of [[0,8],[1,4],[2,64],[4,16],[5,32],[6,2],[7,1],[8,512]]){
 dev.buttons[button].value=1;read();assert.equal(pad.mask,mask)
 dev.buttons[button].value=0;read();assert.equal(pad.mask,0)
}
dev.buttons[9].value=1;read();assert(pad.edges.pause);read();assert(!pad.edges.pause)
dev.buttons[9].value=0;read()
dev.axes[2]=-1;pad.bind('gas');dev.axes[2]=1;read();assert.equal(pad.analog.gas,1)
dev.axes[2]=0;read();assert.ok(Math.abs(pad.analog.gas-.48)<.01)
pad.poll([]);assert.ok(pad.lost);assert.deepEqual(pad.combine(1),[1,null])
console.log('Controller axes, pressure, racing controls, remap and wireless loss passed.')
}

{
 const {CheckRun}=await import('./src/padcheck.js')
 const run=new CheckRun()
 run.sample({gas:1,steer:0})
 run.sample({gas:0,steer:0})
 assert.equal(run.passed.size,0)
 run.sample({gas:.63,steer:-.68})
 assert.equal(run.passed.size,0)
 run.sample({gas:0,steer:0})
 assert(run.passed.has('gas')&&run.passed.has('left')&&!run.passed.has('right'))
 const {Controller}=await import('./src/controller.js')
 const pad=new Controller()
 const g={id:'Test gamepad',buttons:[],axes:[],index:0},pro={...g,id:'8BitDo Pro 2',index:1}
 pad.poll([g]);pad.poll([g,pro]);assert.equal(pad.g,pro)
 pad.select(0);pad.poll([g,pro]);assert.equal(pad.g,g)
 console.log('Guided check, neutral detection and controller selection passed.')
}

import {splits,stagePB} from './src/splits.js'
{
 const first=splits(1),again=splits(1)
 first.update(999,20);assert.equal(first.latest,null)
 first.update(1001,21);assert.equal(first.latest.delta,null)
 first.update(1020,22);assert.equal(first.latest.at,21)
 again.update(1000,20);assert.equal(again.latest.delta,-1)
 assert.equal(again.improved,1);assert.equal(stagePB(1),null)
 for(let i=2;i<=12;i++)again.update(i*1000,i*22)
 assert.equal(stagePB(1),264);assert.equal(stagePB(3),null)
 const third=splits(1);third.update(1000,25)
 assert.equal(third.latest.record,false);assert.equal(third.latest.delta,5)
 console.log('Solo records, partial races, repeat crossings and model separation passed.')
}

import {setup} from './src/suspension.js'
{
 const kit=setup(3)
 assert.equal(kit.fitted,0);assert.equal(kit.fit(2),false)
 assert.equal(kit.record(2999),false);assert.equal(kit.record(1),true)
 assert.equal(kit.fitted,1);assert.equal(kit.record(9000),true)
 assert.equal(kit.fitted,2);assert.ok(kit.fit(0))
 function drop(tier,vy){
  const sim=start([driver]),p=sim.list[0];sim.t=1
  Object.assign(p,{s:30,x:0,y:height(0,30)+.001,vy,air:.61,v:40,charge:10,suspension:tier})
  step(sim,[1],1/120)
  return p
 }
 const soft=drop(0,-6)
 assert.equal(soft.event,10);assert.ok(soft.charge>=22)
 const health=[0,1,2].map(i=>drop(i,-18).hp)
 assert.ok(health[0]<health[1]&&health[1]<health[2])
 console.log('Suspension unlock distances, landing protection and clean jump nitrous passed.')
}

// Exercise the visual rigs with an actual jump without needing a WebGL context.
import {Group} from 'three'
import {makeSuspension} from './src/articulation.js'
{
 const memory=new Map()
 globalThis.localStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}
 const rig=setup(0)
 rig.record(3100);rig.finish(5);rig.finish(6)
 assert.equal(setup(0).paint,5)
 assert.equal(setup(1).paint,1)
 assert.equal(setup(0).fitted,1)
 delete globalThis.localStorage
 for(const tier of [0,1,2]){
  const sim=start([driver],true),car=sim.list[0]
  car.suspension=tier
  const tires=[-1,1].flatMap(d=>[-1.327,1.327].map(z=>({
   d,z,w:new Group(),spring:new Group(),sleeve:new Group(),upper:new Group(),lower:new Group()
  })))
  const update=makeSuspension(new Group(),tires,.448)
  let air=false,landed=false,peak=0
  for(let i=0;i<650;i++){
   step(sim,[1],dt)
   if(i%2)continue
   update(car,dt*2)
   if(tires.every(t=>t.contact.gap>.05))air=true
   if(air&&tires.every(t=>t.contact.load>0))landed=true
   for(const t of tires){
    if(t.contact.gap>.02)assert.equal(t.contact.load,0)
    assert.ok(Number.isFinite(t.contact.x+t.contact.s+t.contact.y+t.stroke))
    peak=Math.max(peak,t.contact.load)
   }
  }
  assert.ok(air&&landed&&peak>1.4)
  const pos=tires.map(t=>t.w.position.toArray())
  update(car,0)
  assert.deepEqual(tires.map(t=>t.w.position.toArray()),pos)
 }
 console.log('Per-buggy paint storage, droop, landing loads and pause passed.')
}

import {factoryCoils,carKey} from './src/series.js'
import {grids} from './src/physics.js'
{
 const keys=new Set()
 for(const [series,grid] of grids.entries()){
  assert.equal(grid.length,5)
  for(const [model,m] of grid.entries()){
   const key=carKey(series,model)
   keys.add(key)
   assert.equal(setup(key,factoryCoils[series][model]).paint,factoryCoils[series][model])
   const sim=start([{model,name:m.name}],true)
   sim.series=series
   for(let i=0;i<500;i++)step(sim,[1],1/120)
   const p=sim.list[0]
   assert.ok(Number.isFinite(p.x+p.s+p.y+p.v)&&p.s>50&&m.top>0,m.name)
  }
 }
 assert.equal(keys.size,20)
 console.log('All 20 garage slots have independent keys, factory coils and working Sand Test physics.')
}

// Track the visual wheel and fender centres together on each Raid trim.
import {raidAxle} from './src/raid.js'
assert.deepEqual([0,1,2,3,4].map(i=>Math.round(2000*raidAxle(i))),[2446,2740,2654,2459,2654])

// Exercise the same triggers as a player. Crates expire, damage is
// authoritative, and holding the button never queues the next item.
{
 const fixture=()=>{const s=duel();for(const a of s.list)a.cursor=objects.length;return s}
 const tick=(s,n,k=0)=>{for(let i=0;i<n;i++)step(s,[k],dt)}
 for(const [i,name] of ['bomb','emp','smoke'].entries()){
  const s=crossing(name),[a]=s.list
  assert.equal(a.slot,i+1);assert.equal(a.ttl,7)
  a.cursor=objects.length
  tick(s,841)
  assert.equal(a.slot,0);assert.equal(a.use,0)
 }
 const s=fixture(),[a,b]=s.list
 Object.assign(a,{slot:1,ttl:7});Object.assign(b,{s:14,x:a.x,y:height(a.x,14)})
 tick(s,1,1024)
 assert.equal(a.slot,0);assert.equal(a.use,1);assert.equal(a.used,1)
 tick(s,94);assert.equal(b.hp,100)
 tick(s,4);assert.ok(b.hp<100);assert.equal(a.det,1)
 const hp=b.hp;tick(s,120);assert.equal(b.hp,hp)
 const shock=fixture(),[u,v]=shock.list
 Object.assign(u,{slot:2,ttl:7})
 step(shock,[1024,73],dt)
 assert(v.jam>1.6&&!v.round&&!v.boost);tick(shock,200);assert.equal(v.jam,0)
 const fog=fixture(),[f,g]=fog.list
 Object.assign(f,{s:18,y:height(f.x,18),slot:3,ttl:7});g.x=f.x
 step(fog,[1024,64],dt)
 assert.equal(g.target,-1);assert.equal(f.hp,100)
 tick(fog,481);step(fog,[0,64],dt);assert(f.hp<100)
 const gun=fixture(),[w]=gun.list
 while(w.ammo&&gun.t<7)tick(gun,1,64)
 assert.equal(w.round,36);assert.equal(w.ammo,0);assert(w.shot>1)
 tick(gun,100,64);assert.equal(w.round,36)
 tick(gun,103);assert.equal(w.ammo,36)
 const drums=duel(),[x]=drums.list,o=objects.find(o=>o.kind==='barrel')
 Object.assign(x,{s:o.s-18,x:o.x,y:height(o.x,o.s-18),cursor:o.id})
 tick(drums,30,64);assert.deepEqual(drums.spent,[o.id]);assert.deepEqual(duel().spent,[])
 const crashed=crossing('wreck',{v:77}),[c]=crashed.list
 assert.equal(c.wreck,1);assert(c.launchV>70&&c.reboot>2)
 tick(crashed,278);assert.equal(c.hp,100);assert.equal(c.wreck,1)
 console.log('Timed pickups, smoke, EMP, bomb blast, belt reload, spent drums and wreck recovery passed.')
}
