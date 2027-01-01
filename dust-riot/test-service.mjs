import assert from 'node:assert/strict'
import {royale,step} from './src/physics.js'
import {initService,toggleService,updateService} from './src/service.js'

const dt=1/120
const run=(sim,seconds)=>{
 for(let n=0;n<Math.round(seconds/dt);n++)updateService(sim,dt)
}
const sim=royale(2,[],20)
sim.series=3
const p=sim.list[0]
updateService(sim,dt)
assert.equal(p.hp,100)
initService(sim)
const s=sim.service
assert.equal(p.hp,64)
assert.ok(toggleService(sim))
assert.equal(s.active,false)
sim.t=0
assert.equal(toggleService(sim),'')
run(sim,1)
assert.equal(p.hp,64)
assert.ok(s.travel>0&&s.travel<1)
assert.equal(toggleService(sim),'')
assert.equal(s.cooldown,5)
assert.ok(toggleService(sim))
run(sim,5)
assert.equal(toggleService(sim),'')
let hits=0
for(let i=0;i<120*11;i++){
 updateService(sim,dt)
 assert.ok(s.travel>=0&&s.travel<=1&&s.hit>=0&&s.hit<=1)
 if(hits!==s.hits){
  assert.equal(s.panel,Math.floor(hits/3))
  assert.equal(s.travel,1)
  assert.ok(s.hit>.99)
  hits++
  assert.equal(p.hp,64+4*hits)
 }
}
assert.equal(hits,9)
assert.equal(s.total,36)
assert.equal(s.active,false)
assert.ok(s.cooldown>14)
run(sim,15)
assert.ok(toggleService(sim))
p.hp=99
assert.equal(toggleService(sim),'')
run(sim,3)
assert.equal(s.hits,1)
assert.equal(p.hp,100)
assert.equal(s.total,37)
assert.equal(s.active,false)
p.hp=40
assert.ok(toggleService(sim))
run(sim,15)
assert.equal(toggleService(sim),'')
run(sim,2)
p.hp-=23
run(sim,10)
assert.equal(p.hp,53)
assert.equal(s.total,73)
run(sim,15)
toggleService(sim)
run(sim,2)
toggleService(sim)
assert.equal(s.cooldown,15)
run(sim,20)
assert.equal(p.hp,57)
toggleService(sim)
p.hp=100 // track armor pickup
run(sim,.01)
assert.equal(s.active,false)
assert.equal(s.total,77)

// A lethal hit, finish, cutoff or reboot cannot be reversed by a strike.
for(const state of [{hp:0},{done:30},{wreck:1},{reboot:1},{out:30},{lives:0}]){
 const battle=royale(2,[],23)
 initService(battle)
 battle.t=1
 toggleService(battle)
 run(battle,1.88)
 const player=Object.assign(battle.list[0],state)
 const before=player.hp
 run(battle,.1)
 assert.equal(battle.service.active,false)
 assert.equal(player.hp,before)
 assert.ok(toggleService(battle))
}

// Compare identical live races while firing and accelerating through the
// initial shield. Only the player's armor should differ after the first hit.
const races=[royale(2,[],17),royale(2,[],17)]
for(const game of races){
 game.series=3
 game.t=0
 initService(game)
}
toggleService(races[0])
for(let i=0;i<240;i++)for(const game of races){
 step(game,[1|64],dt)
 updateService(game,dt)
}
assert.equal(races[0].service.total,4)
assert.ok(races[0].list[0].v>0)
races[0].list[0].hp-=4
assert.deepEqual(races[0].list,races[1].list)
console.log('42 combat service passed: travel, impact timing, cap, cooldown, recall, damage, pickup, elimination and live racing')

// Moving the launcher onto the roof must move the projectile as well.
for(const featured of [false,true]){
 const race=royale(2,[],17)
 race.t=0;race.series=3
 if(featured)initService(race)
 const a=race.list[0],{y,s}=a
 step(race,[64],dt)
 assert.equal(a.round,1)
 assert.equal(a.ry,y+(featured?2.1:1.7))
 assert.equal(a.rs,s+(featured?.4:2.3))
}
console.log('Atlas rocket origins passed with and without 42')
