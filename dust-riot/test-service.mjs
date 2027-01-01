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
  assert.equal(s.panel,hits<6?0:hits<8?1:2)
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

function fresh(damage=[24,8,4],config={}){
 const game=royale(2,[{name:'You',model:2},{name:'Rival',model:1}],19)
 game.series=3
 game.t=0
 initService(game,config)
 game.service.damage=[...damage]
 game.list[0].hp=100-damage.reduce((sum,x)=>sum+x,0)
 return game
}
function balanced(game){
 const [left,nose,right]=game.service.damage
 assert.ok(left>=0&&left<=32&&nose>=0&&nose<=36&&right>=0&&right<=32)
 assert.equal(game.list[0].hp+left+nose+right,100)
}
// A ram from the left tears the left intake. Excess damage transfers
// into the nose, and neither side can damage the other through a shield.
for(const dir of [-1,1]){
 const game=fresh([0,0,0]),[me,them]=game.list
 them.s=me.s;them.x=me.x+dir*4;them.y=me.y
 const attack=dir<0?32:16
 step(game,[0,attack],dt)
 assert.equal(me.hp,100)
 me.shield=0;them.ram=0
 step(game,[0,attack],dt)
 const primary=dir<0?0:2
 assert.ok(me.hp<100)
 assert.equal(game.service.damage[primary],100-me.hp)
 me.shield=0;them.ram=0;them.fury=2
 step(game,[0,attack],dt)
 assert.equal(game.service.damage[primary],32)
 assert.ok(game.service.damage[1]>0)
 assert.equal(game.service.damage[2-primary],0)
 balanced(game)
 toggleService(game)
 assert.equal(game.service.panel,primary)
 assert.equal(game.service.from,-1)
}
// A partial pickup clears the current panel just before contact.
// 42 travels to the next damaged bay without counting a phantom strike.
{
 const game=fresh([8,12,28]),s=game.service
 toggleService(game)
 assert.equal(s.panel,2)
 run(game,1.85)
 game.list[0].hp+=28
 run(game,.1)
 assert.deepEqual(s.damage,[8,12,0])
 assert.equal(s.from,2)
 assert.equal(s.panel,1)
 assert.equal(s.hits,0)
 run(game,1.5)
 assert.deepEqual(s.damage,[8,8,0])
 assert.equal(s.total,4)
 run(game,10)
 assert.equal(s.total,20)
 assert.equal(s.hits,5)
 balanced(game)
}
// Skip an intact nose. Stop reattaching a panel once missing HP is
// exhausted, even when a stronger tool has a larger nominal repair.
{
 const game=fresh([3,0,10],{speed:1.3,armor:6,recharge:10}),s=game.service
 toggleService(game)
 run(game,1.5)
 assert.equal(s.total,6)
 assert.deepEqual(s.damage,[3,0,4])
 run(game,1.1)
 assert.equal(s.total,10)
 assert.equal(s.from,2)
 assert.equal(s.panel,0)
 run(game,2)
 assert.deepEqual(s.damage,[0,0,0])
 assert.equal(s.total,13)
 assert.equal(s.hits,3)
 assert.equal(s.active,false)
 assert.ok(s.cooldown>9&&s.cooldown<=10)
 balanced(game)
}
// Re-damaging a closed panel before departure must not stall the bot.
{
 const game=fresh([0,4,4]),s=game.service
 toggleService(game)
 run(game,2)
 game.list[0].hp-=5
 run(game,2)
 assert.deepEqual(s.damage,[0,0,4])
 assert.equal(s.total,9)
 balanced(game)
}
console.log('Directional armor, overflow, retargeting, tool upgrades and partial repairs passed')

import {botGarage} from './src/botgarage.js'
{
 let saved
 const store={getItem:()=>saved,setItem:(key,data)=>{saved=data}}
 const shop=botGarage(store)
 assert.deepEqual(shop.config(),{speed:1,recharge:15,armor:4})
 assert.equal(shop.toggle('speed'),false)
 const award=n=>shop.credit(n).map(m=>m.id)
 assert.deepEqual(award(23),[])
 assert.deepEqual(award(-5),[])
 assert.deepEqual(award(1),['speed'])
 assert.equal(shop.toggle('speed'),true)
 assert.equal(botGarage(store).config().speed,1)
 assert.equal(shop.toggle('speed'),true)
 assert.deepEqual(award(36),['recharge'])
 assert.deepEqual(award(48),['armor'])
 assert.deepEqual(award(6),[])
 const fresh=botGarage(store)
 assert.equal(fresh.restored,114)
 assert.equal(fresh.next,undefined)
 assert.deepEqual(fresh.config(),{speed:1.3,recharge:10,armor:6})
 const blocked=botGarage({getItem(){throw Error()},setItem(){throw Error()}})
 blocked.credit(24)
 assert.equal(blocked.persistent,false)
 assert.equal(blocked.config().speed,1.3)
 console.log('42 workshop passed: unlocks, toggles, persistence and blocked storage')
}
