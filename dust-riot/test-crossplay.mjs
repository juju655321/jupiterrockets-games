// Simulate phone sensors, thumb movement and a desktop Pro 2 in one race.
// Production Lobby, HTTPS payloads, SQLite queries and race physics run in
// process. This does not measure physical phone sensors or WAN latency.
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {setTimeout as sleep} from 'node:timers/promises'
import {Controller} from './src/controller.js'
import {phoneInput} from './src/phone-input.js'
import {Lobby} from './src/lobby.js'
import worker from './worker/index.js'

const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync(new URL('./drizzle/0000_link.sql',import.meta.url),'utf8'))
const DB={
 prepare(statement){
  const query=sql.prepare(statement)
  return {bind:(...args)=>({run:()=>({
   results:query.all(...args),
   meta:{changes:sql.prepare('SELECT changes() AS n').get().n}
  })})}
 },
 batch(queries){
  sql.exec('BEGIN')
  try{
   const results=queries.map(q=>q.run())
   sql.exec('COMMIT')
   return results
  }catch(e){sql.exec('ROLLBACK');throw e}
 }
}
const nodes={driverName:{},copy:{},launchRoom:{}}
globalThis.document={getElementById:id=>nodes[id]}
globalThis.BroadcastChannel=undefined
let posts=0
globalThis.fetch=(url,options)=>{
 assert.equal(url,'/api/room')
 posts++
 return worker.fetch(new Request('https://game.test'+url,options),{DB})
}
async function until(ready,label){
 const expires=performance.now()+8000
 while(!ready()){
  assert.ok(performance.now()<expires,label)
  await sleep(15)
 }
}

function desktop(){
 const pad=new Controller()
 const g={index:0,id:'8BitDo Pro 2',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({value:0}))}
 pad.poll([g])
 return braking=>{
  g.axes[0]=braking?0:-.56
  for(const i of [0,2,7])g.buttons[i].value=braking?0:1 // Nitro, fire, throttle
  g.buttons[6].value=braking?1:0
  pad.poll([g])
  return pad.combine(0)
 }
}
async function phone(tilt){
 const win=new EventTarget()
 win.DeviceOrientationEvent=class extends Event{}
 win.screen={orientation:Object.assign(new EventTarget(),{angle:0})}
 const stick={getBoundingClientRect:()=>({left:0,width:160,height:160,top:0}),setPointerCapture(){}}
 const wheel=phoneInput({stick,knob:{style:{}},win,onChange(){}})
 const sensor=gamma=>win.dispatchEvent(Object.assign(new Event('deviceorientation'),{beta:20,gamma,alpha:0}))
 if(tilt){
  await wheel.setMode('tilt')
  sensor(0)
  sensor(-12)
 }else stick.onpointerdown({pointerId:5,clientX:116,clientY:80,preventDefault(){}})
 return braking=>{
  if(braking){
   if(tilt)sensor(0)
   else stick.onpointerup({pointerId:5})
  }
  let steer
  for(let i=0;i<35;i++)steer=wheel.read(1/60)
  if(braking){
   assert.ok(Math.abs(steer)<.01)
   void wheel.setMode('stick') // Remove the synthetic motion listener and its timeout.
  }
  else assert.ok((tilt?-steer:steer)>.05&&Math.abs(steer)<.99,'expected partial phone steering')
  return [braking?2:1|8|64,{steer,gas:+!braking,brake:+braking}]
 }
}

async function play(royale){
 const series=royale?2:1
 const names=royale?['Tilt','Stick','Desktop']:['Desktop','Stick','Tilt']
 const check=names[0]==='Desktop'
 const sessions=[]
 const connect=i=>{
  const room=new Lobby({check,night:()=>i===0?royale:!royale,model:()=>[0,1,3][i],series:()=>i===0?series:0,show(){},launch(){},notice(){}})
  sessions.push(room)
  room.display=()=>{}
  room.network=()=>assert.fail('unexpected peer connection')
  nodes.driverName.value=names[i]
  room.connect(!i,'1MOBI'+series)
  clearInterval(room.session.timer) // Only tick the authoritative clock in the phases below.
  return room
 }
 try{
  const host=connect(0)
  await until(()=>host.session.status.startsWith('HTTPS room'),'host registration')
  for(const i of [1,2]){
   const guest=connect(i)
   await until(()=>guest.session.connected,'guest registration')
   assert.equal(guest.routeFor(0),'HTTPS')
   assert.equal(host.routeFor(i),'HTTPS')
  }
  host.session.royale=royale
  host.session.damaged=true
  nodes.launchRoom.onclick()
  await until(()=>sessions.every(r=>r.session.sim),'race start')
  const world=host.session.sim
  const guests=sessions.slice(1)
  for(const [i,room] of sessions.entries()){
   const {sim,index}=room.session
   assert.equal(index,i)
   assert.equal(sim.series,series)
   assert.equal(sim.night,royale,'host should override both guest course preferences')
   assert.equal(sim.beach,false)
   assert.equal(sim.list.length,royale?10:3)
   assert.deepEqual(sim.list.slice(0,3).map(p=>p.name),names)
   assert.equal(sim.service,sim.services[i])
  }
  const tick=(room,[mask,analog],dt)=>{
   const s=room.session
   if(check&&!s.host)s.probe.record(names[s.index].toLowerCase(),analog?.steer??0)
   room.tick(s.sim,mask,dt,analog)
  }
  async function sample(inputs){
   await until(()=>guests.every(r=>r.session.frames.at(-1).t>=world.t-.001),'host broadcast')
   guests.forEach((r,j)=>tick(r,inputs[j+1],1))
  }
  async function send(inputs){
   guests.forEach((r,j)=>tick(r,inputs[j+1],.02))
   await until(()=>guests.every((r,j)=>{
    const [mask,analog]=inputs[j+1],actual=host.session.pedals[j+1]
    return host.session.keys[j+1]===mask&&['gas','brake','steer'].every(k=>actual?.[k]===analog[k])
   }),'guest controls did not reach host')
  }
  const idle=[0,null]
  for(let n=0;n<4;n++)tick(host,idle,.85)
  await sample([idle,idle,idle])
  // Capture both input phases before awaiting any asynchronous delivery.
  const drivers={Desktop:desktop(),Stick:await phone(false),Tilt:await phone(true)}
  const race=names.map(name=>drivers[name](false))
  const stop=names.map(name=>drivers[name](true))
  await send(race)
  tick(host,race[0],.23)
  await sample(race)
  for(const room of sessions){
   const cars=room.session.sim.list
   for(let i=0;i<3;i++){
    const p=cars[i],expected=world.list[i]
    assert.ok(p.boost&&p.charge<100&&p.round>0&&p.v>0,'fire and nitro should overlap while moving')
    assert.ok(p.steer*race[i][1].steer>0&&Math.abs(p.steer)<.99)
    for(const key of ['steer','v','s','charge','round','hp'])assert.ok(Math.abs(p[key]-expected[key])<.001,key)
   }
  }
  if(!royale)assert.ok(world.list[2].hp<64,'the rear driver should hit the car ahead')
  const before=world.list.slice(0,3).map(p=>({hp:p.hp,v:p.v}))
  await send(stop)
  for(const room of sessions)assert.equal(room.call42(),'')
  await until(()=>world.services.slice(0,3).every(s=>s.active),'deploy from both phones and desktop')
  tick(host,stop[0],.4)
  await sample(stop)
  for(const room of sessions){
   const sim=room.session.sim
   for(let i=0;i<3;i++){
    assert.ok(sim.list[i].v<before[i].v&&!sim.list[i].boost)
    const s=sim.services[i]
    assert.ok(s.active&&s.travel>0&&s.travel<1,'each 42 should be crawling')
   }
  }
  tick(host,stop[0],.8)
  tick(host,stop[0],.8)
  await sample(stop)
  for(const room of sessions){
   const sim=room.session.sim
   for(let i=0;i<3;i++){
    assert.ok(sim.list[i].hp>before[i].hp&&sim.services[i].hits>0)
    assert.equal(sim.list[i].hp,world.list[i].hp)
    assert.deepEqual(sim.services[i].damage,world.services[i].damage)
   }
  }
  if(check){
   // Continue ticking both guests while their steering samples travel to
   // the host, are echoed back, and return as per-device measurements.
   await until(()=>{
    sessions.forEach((r,i)=>tick(r,stop[i],.016))
    return guests.every(r=>{
     const link=host.session.links.get(r.session.id)
     const mode=names[r.session.index].toLowerCase()
     return link?.report?.some(row=>row[0]===mode&&Number.isInteger(row[1])&&row[1]>0)
    })
   },'desktop host did not receive both stick and tilt acknowledgments')
   console.log('Desktop received distinct thumbstick and tilt echo reports')
  }
  console.log(names[0]+' hosted '+(royale?'Apex royale':'Dune Beetles race')+' with two simulated phones and Pro 2 controls')
 }finally{sessions.reverse().forEach(room=>room.close())}
}
await play(false)
await play(true)
console.log('Crossplay inputs, combat, brake, 42 crawl and panel repairs matched across',posts,'local room requests')
