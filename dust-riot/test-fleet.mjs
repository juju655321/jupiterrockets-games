import assert from 'node:assert/strict'
import {start,royale,step,grids} from './src/physics.js'
import {initFleet,updateFleet,toggleService,syncArmor} from './src/service.js'
import {raceBot} from './src/racebot.js'
import {remoteBot} from './src/remote-bot.js'
import {vents} from './src/vents.js'
import {deck} from './src/deck.js'
import {Group} from 'three'
const dt=1/120
const body=new Group()
body.add(new Group())
const crew=raceBot(remoteBot),trail=vents()
for(const [series,grid] of grids.entries()){
 for(const [model,car] of grid.entries()){
  const sim=royale(model,[{name:'Host',model},{name:'Guest',model}],23)
  sim.series=series
  sim.t=1
  const [host,guest,rival]=sim.list
  initFleet(sim,[{speed:1.3,armor:6,recharge:10}],1,true)
  const [home,away,ai]=sim.services
  assert.equal(sim.service,away)
  assert.equal(guest.hp,64)
  assert.equal(host.hp,100)
  assert.equal(toggleService(sim,0),'Armor full')
  assert.equal(toggleService(sim),'')
  if(model===2){
   const y=guest.y,s=guest.s
   step(sim,[0,64],dt)
   assert.equal(guest.ry,y+deck(series,model).roof)
   assert.equal(guest.rs,s+.4)
  }
  host.hp=68
  syncArmor(home,host.hp,1)
  assert.equal(toggleService(sim,0),'')
  rival.hp=40
  crew.attach(body,series,model)
  trail.attach(body,series,model)
  for(let i=0;i<240;i++){sim.t+=dt;updateFleet(sim,dt)}
  assert.equal(ai.active,true)
  assert.equal(away.total,4)
  assert.equal(home.total,6)
  assert.deepEqual(away.damage,[20,8,4])
  assert.deepEqual(home.damage,[0,0,26])
  crew.update(home,host);trail.update(home,host,false)
  const bot=body.getObjectByName('42 · Rival')
  assert.ok(bot.visible)
  assert.ok(bot.children[0].instanceMatrix.array.every(Number.isFinite))
  body.updateMatrixWorld()
  body.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite),car.name))
  assert.equal(toggleService(sim),'')
  assert.equal(home.active,true)
  for(let i=0;i<1200;i++){sim.t+=dt;updateFleet(sim,dt)}
  assert.equal(host.hp,100)
  assert.equal(guest.hp,68)
  assert.equal(home.total,32)
  assert.equal(away.total,4)
  crew.detach();trail.detach()
  assert.equal(body.children[0].children.length,0)
 }
}
const sim=start([{name:'One'},{name:'Two'}])
initFleet(sim)
sim.t=1
const [me,them]=sim.list
Object.assign(them,{x:me.x+4,s:me.s,y:me.y})
step(sim,[32,0],dt)
assert.ok(them.hp<100)
assert.deepEqual(sim.services[1].damage,[100-them.hp,0,0])
assert.equal(me.hp,100)
console.log('All 20 garage slots, guest rocket origins, independent cooldowns, rival crews and directional guest damage passed.')
