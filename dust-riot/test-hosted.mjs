import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from './worker/index.js'

const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync(new URL('./drizzle/0000_link.sql',import.meta.url),'utf8'))
const DB={
 prepare(statement){
  return {bind(...args){return {run(){
   const results=sql.prepare(statement).all(...args)
   return {results,meta:{changes:sql.prepare('SELECT changes() AS n').get().n}}
  }}}}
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
import {setTimeout as wait} from 'node:timers/promises'
import {Lobby} from './src/lobby.js'
globalThis.BroadcastChannel=undefined
const nodes={driverName:{value:'Pilot'},copy:{},launchRoom:{}}
globalThis.document={getElementById:id=>nodes[id]}
let posts=0
globalThis.fetch=async (path,opts)=>{
 assert.equal(path,'/api/room')
 posts++
 return worker.fetch(new Request('https://game.test'+path,opts),{DB})
}
const until=async check=>{
 const deadline=performance.now()+6000
 while(!check()&&performance.now()<deadline)await wait(15)
 assert.ok(check(),'room update timed out')
}
for(const [series,royale] of [[1,false],[2,true]]){
 const group=[]
 function connect(host){
  const room=new Lobby({beach:()=>host&&royale,model:()=>+host,series:()=>series,show(){},launch(){},notice(){}})
  group.push(room)
  room.display=()=>{}
  room.network=()=>assert.fail('attempted WebRTC')
  room.connect(host,'1TEST'+series)
  clearInterval(room.session.timer) // The test controls the race clock, including deliberate stalls.
  return room
 }
 let tick
 try{
  const host=connect(true)
  await until(()=>host.session.status.startsWith('HTTPS room'))
  const guest=connect(false)
  await until(()=>guest.session.connected)
  assert.equal(host.routeFor(1),'HTTPS')
  assert.equal(guest.routeFor(0),'HTTPS')
  host.session.royale=royale
  host.session.damaged=true
  nodes.launchRoom.onclick()
  await until(()=>guest.session.sim)
  const a=host.session.sim,b=guest.session.sim
  assert.equal(a.series,b.series)
  assert.equal(a.beach,royale);assert.equal(b.beach,a.beach)
  if(royale)a.throws.push({id:0,s:347,x:2,at:0,hit:0})
  assert.equal(b.list.length,royale?10:2)
  assert.equal(b.list[0].hp,64)
  assert.equal(a.list[1].hp,64)
  // Throttle the guest renderer while host samples keep arriving.
  for(let n=0;n<4;n++)host.tick(a,0,.84)
  await until(()=>guest.session.frames.at(-1).t>0)
  guest.tick(b,0,.016)
  if(royale)assert.deepEqual(b.throws,[{id:0,s:347,x:2,at:0}])
  assert.ok(a.t-b.t<=.19,'guest held on to stale damage frames')
  if(!royale){
   guest.tick(b,16,.02)
   guest.tick(b,0,.02)
   await until(()=>host.session.keys[1]&16)
   host.tick(a,32,.05)
   assert.ok(a.list.every(p=>p.hp<64))
   await until(()=>guest.session.frames.at(-1).t>=a.t-.001)
   guest.tick(b,0,.4)
   for(let i=0;i<2;i++)assert.deepEqual(a.services[i].damage,b.services[i].damage)
  }
  const baseline=a.list.slice(0,2).map(p=>p.hp)
  tick=setInterval(()=>{host.tick(a,0,.09);guest.tick(b,0,.09)},24)
  await until(()=>b.t>=0)
  assert.equal(guest.call42(),'')
  assert.equal(host.call42(),'')
  await until(()=>a.services[1].active&&b.services[0].active)
  await until(()=>b.list[0].hp>baseline[0]&&a.list[1].hp>baseline[1])
  await until(()=>b.services[0].hits>0&&a.services[1].hits>0)
  clearInterval(tick)
  host.tick(a,0,.05)
  await until(()=>guest.session.frames.at(-1).t>=a.t-.001)
  guest.tick(b,0,1)
  for(const i of [0,1]){
   assert.deepEqual(b.services[i].damage,a.services[i].damage)
   assert.equal(b.list[i].hp,a.list[i].hp)
  }
 }finally{clearInterval(tick);group.reverse().forEach(l=>l.close())}
}
console.log('HTTPS room race and royale · two-way 42 and panel state verified across',posts,'requests')
