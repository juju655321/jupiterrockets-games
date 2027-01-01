import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
import {Lobby} from './src/lobby.js'
import {syncArmor} from './src/service.js'

// Exercise real same-browser messages through the production Lobby code,
// without an external matchmaking service or a browser test dependency.
const nodes={driverName:{value:'Pilot'},copy:{},launchRoom:{}}
globalThis.document={getElementById:id=>nodes[id]}
const until=async check=>{
 const deadline=performance.now()+5000
 while(!check()&&performance.now()<deadline)await wait(4)
 assert.ok(check(),'message did not arrive')
}
for(const [series,royale,count] of [[1,false,2],[2,true,3],[0,true,10],[3,false,2]]){
 const code='T'+crypto.randomUUID().slice(0,5)
 const upgrades=[{speed:1.3},{armor:6,recharge:10}]
 const group=[]
 try{
  for(let i=0;i<count;i++){
   const room=new Lobby({model:()=>i%5,series:()=>i?0:series,kit42:()=>upgrades[i],
    show(){},notice(){},launch(sim,index){
     assert.equal(sim.series,series)
     assert.equal(sim.service,sim.services[index])
     assert.equal(sim.list.length,royale?10:count)
     assert.equal(sim.services.length,sim.list.length)
    }})
   room.display=room.network=()=>{}
   room.connect(i===0,code)
   clearInterval(room.session.timer)
   group.push(room)
   await until(()=>i===0||room.session.connected)
  }
  const [host,guest]=group,server=host.session
  server.royale=royale
  nodes.launchRoom.onclick()
  await until(()=>group.every(l=>l.session.sim))
  const state=server.sim,remote=guest.session.sim,view=remote.service
  const send=async(seconds=.05)=>{
   const before=state.t
   server.sendIn=0
   host.tick(state,0,seconds)
   await until(()=>group.slice(1).every(l=>l.session.frames.at(-1).t>before))
   for(const l of group.slice(1))l.tick(l.session.sim,0,seconds+.2)
  }
  assert.equal(remote.services[0].speed,1.3)
  assert.equal(state.services[1].armor,6)
  assert.equal(view.recharge,10)
  assert.match(guest.call42(),/start/)
  for(let n=0;n<4;n++)await send(.81)
  state.list[0].hp=74
  state.list[1].hp=68
  syncArmor(state.services[0],74,-1)
  syncArmor(state.services[1],68,1)
  await send()
  assert.deepEqual(view.damage,[0,0,32])
  assert.deepEqual(remote.services[0].damage,[26,0,0])
  assert.equal(guest.call42(),'')
  await until(()=>state.services[1].active)
  assert.equal(state.services[0].active,false)
  assert.equal(host.call42(),'')
  for(let n=0;n<5;n++)await send(.4)
  assert.equal(remote.service,view)
  assert.equal(view.panel,2)
  assert.equal(view.total,6)
  assert.equal(state.service.total,4)
  for(const l of group){
   const sim=l.session.sim
   assert.equal(sim.services[1].total,6)
   assert.equal(sim.list[1].hp,74)
   assert.equal(sim.list[0].hp,78)
   assert.equal(sim.services[0].active,true)
   assert.equal(sim.services[1].active,true)
   assert.deepEqual(sim.services[1].damage,[0,0,26])
  }
  // Reject a malformed packet rather than losing HP / component consistency.
  const queue=guest.session.frames,latest=queue.at(-1)
  const bad=structuredClone(latest)
  bad.t+=1;bad.crews[1][2]=100
  guest.receive(guest.session,guest.session.links.get('host'),bad)
  assert.equal(queue.at(-1),latest)
  assert.equal(guest.call42(),'')
  await until(()=>!state.services[1].active)
  await send()
  assert.equal(view.active,false)
  assert.equal(state.service.active,true)
  assert.match(guest.call42(),/recharging/)
  if(!royale){
   Object.assign(state.list[1],{hp:0,lives:2,reboot:.2,wreck:1})
   await send()
   assert.match(guest.call42(),/unavailable/)
   await send(.25)
   assert.equal(remote.list[1].hp,100)
   assert.deepEqual(view.damage,[0,0,0])
   state.list[1].hp=81
   await send()
   assert.equal(guest.call42(),'')
   await until(()=>state.services[1].active)
   await send()
   assert.equal(view.active,true)
   assert.equal(view.total,6)
  }
  upgrades[1].speed=1.3
  guest.tick(remote,0,.05)
  await until(()=>server.drivers[1].kit===7)
  assert.equal(state.services[1].speed,1)
  for(const p of state.list)p.done=state.t
  host.replay()
  await until(()=>guest.session.sim!==remote)
  assert.equal(guest.session.sim.service.speed,1.3)
  assert.equal(guest.session.sim.service.armor,6)
  assert.equal(guest.session.sim.service.recharge,10)
  assert.equal(guest.session.sim.service.total,0)
  assert.equal(server.sim.services[1].active,false)
  assert.equal(server.sim.list[1].hp,100)
  const link=[...server.links.values()][0]
  host.receive(server,link,{type:'crew',id:21,active:true,epoch:state.epoch})
  assert.equal(link.command,royale?2:3)
  // The host can give the entire grid a damaged start. The same packet
  // chooses the class, seats and condition before either client draws.
  for(const p of server.sim.list)p.done=1
  server.damaged=true
  const prior=guest.session.sim
  host.replay()
  await until(()=>guest.session.sim!==prior)
  for(const room of [host,guest]){
   assert.ok(room.session.sim.list.every(p=>p.hp===64))
   assert.ok(room.session.sim.services.every(s=>s.damage[0]===24&&!s.active))
  }
  guest.close()
  await until(()=>server.sim.list[1].bot)
  console.log('42 room passed',series,royale?'royale':'standard',count,'drivers')
 }finally{for(const room of group)room.close()}
}
