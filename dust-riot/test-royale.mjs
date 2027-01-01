import assert from 'node:assert/strict'
import {royale,start,step,rank,path,height,cars,objects} from './src/physics.js'

const dt=1/120,players=Array.from({length:10},(_,i)=>({name:'R'+i,model:(4+i)%5}))
const alive=run=>run.list.filter(a=>!a.out)
const run=royale(3,[],39)
assert.equal(run.royale,true)
assert.equal(run.list.length,10)
assert.equal(run.list[0].model,3)
assert.equal(run.list.filter(a=>a.bot).length,9)
assert.equal(run.nextCut,1000)
assert.equal(run.lastCut,null)
assert.ok(run.list.every(a=>a.lives===1&&a.shield===5))
assert.equal(new Set(run.list.map(a=>[a.x,a.s].join())).size,10)
assert.deepEqual(run,royale(3,[],39))
assert.notDeepEqual(run.list.map(a=>a.pace),royale(3,[],58).list.map(a=>a.pace))

// Real driver slots remain stable, including across reconnects and
// when there are ten humans. Empty slots use seeded AI profiles.
for(let n=1;n<=10;n++){
 const people=players.slice(0,n)
 const a=royale(4,people,812),b=royale(4,people,812)
 assert.equal(a.list.length,10)
 assert.deepEqual(a.list.filter(p=>!p.bot).map(({name,model})=>({name,model})),people)
 for(let i=0;i<620;i++)for(let sim of [a,b])step(sim,Array(n).fill(1|64|32),dt)
 assert.deepEqual(a,b)
 assert.ok(a.list.every(p=>p.hp===100&&p.v>0&&Number.isFinite(p.y)))
}
// Off-course human drivers keep their line and can still survive a cut.
{
 const sim=royale(0,players,432)
 sim.t=2
 const a=sim.list[4],s=999.9,x=path(s)-46
 Object.assign(a,{s,x,y:height(x,s),v:38})
 step(sim,[],dt)
 assert.ok(!a.out&&sim.lastCut&&a.s>1000)
 assert.equal(a.x,x)
 assert.equal(a.reset,0)
}
// Simulate the nine cuts without waiting between gates. A shield protects
// against weapons, never against being last. No repeat cut on later ticks.
{
 const sim=royale(0,players,432)
 sim.t=2
 const leader=sim.list[0]
 for(let i=1;i<=9;i++){
  leader.s=i*1000;leader.x=path(leader.s);leader.y=height(leader.x,leader.s)
  leader.cursor=objects.length
  const last=rank(alive(sim)).at(-1)
  step(sim,[],dt)
  assert.equal(last.cut,true)
  assert.equal(last.lives,0);assert.equal(last.reboot,0)
  assert.deepEqual(sim.lastCut,{i:last.i,name:last.name,s:i*1000,t:sim.t})
  assert.equal(sim.nextCut,(i+1)*1000)
  step(sim,[],dt)
  assert.equal(alive(sim).length,10-i)
  assert.equal(leader.field.alive,10-i)
  assert.equal(!!leader.done,i===9)
 }
 assert.equal(rank(sim.list)[0],leader)
 assert.equal(leader.kos,0)
}
// A weapon KO removes its target outright and cannot cause a respawn.
{
 const sim=royale(0,players,26),[p,b]=sim.list
 sim.t=6;b.hp=1;b.shield=0
 step(sim,[32],dt)
 assert.equal(p.kos,1);assert.equal(b.lives,0);assert.ok(b.out&&!b.cut)
 for(let i=0;i<360;i++)step(sim,[],dt)
 assert.equal(b.hp,0);assert.equal(alive(sim).length,9)
 assert.equal(sim.nextCut,1000)
 assert.equal(rank(sim.list).at(-1),b)
 assert.ok(!p.done)
}
// The final pair can settle the match by combat before the next cut.
{
 const sim=royale(0,players,13)
 sim.t=12
 const p=sim.list[0]
 for(let i=1;i<=8;i++){
  p.s=i*1000;p.x=path(p.s);p.y=height(p.x,p.s);p.cursor=objects.length
  step(sim,[],dt)
 }
 const opponent=alive(sim).find(a=>a!==p)
 Object.assign(opponent,{s:p.s,x:p.x+4,y:p.y,hp:1,shield:0,cursor:objects.length})
 step(sim,[32],dt)
 assert.equal(p.done,sim.t)
 assert.equal(p.kos,1)
 assert.equal(rank(sim.list)[1],opponent)
 assert.equal(sim.nextCut,9000)
 assert.ok(opponent.out&&!opponent.cut)
}
// Discrete keyboard corrections at 10 Hz against the full AI field.
// Keep playability checks separate from the live player controls.
function attempt(model,drive){
 const sim=royale(model,[],model*388+2222),[p]=sim.list
 let mask=1
 for(let frame=0;frame<120*270&&!p.out&&!p.done;frame++){
  if(drive&&frame%12===0){
   const look=Math.max(15,p.v*.84)
   const err=Math.atan((path(p.s+look)-p.x)/look)-p.yaw
   mask=1|64|(err>.055?256:err<-.055?128:0)|(Math.abs(err)<.14&&p.charge>5?8:0)
  }
  step(sim,[mask],dt)
 }
 assert.ok(p.out||p.done)
 assert.equal(alive(sim).length,p.field.alive)
 if(p.done){
  assert.equal(alive(sim).length,1)
  assert.equal(rank(sim.list)[0],p)
 }
 console.log(cars[model].name,drive?'steering':'throttle only',p.done?'win':p.cut?'cut':'knockout',Math.round(p.s),'m')
 return p
}
assert.ok(attempt(0,false).cut)
const tries=cars.map((_,i)=>attempt(i,true))
assert.ok(tries.some(p=>p.done))
assert.ok(tries.every(a=>a.s>1000))
assert.equal(start(players).list[0].lives,3)
assert.equal(start([players[0]]).list.length,2)
console.log('Royale grid, combat, checkpoint, survival and simulated driving tests passed.')
