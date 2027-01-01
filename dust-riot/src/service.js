// Per-driver service bays, in the same order as the vents on the hood.
// HP is the sum of remaining plating. Impacts fill one bay's damage first,
// then carry through the nose to the other side when a panel is gone.
const capacity=[32,36,32]
const spill=[[0,1,2],[1,0,2],[2,1,0]]
const WINDUP=.127, LIFT=.276, BETWEEN=.62+WINDUP, BRACE=.24, SETTLE=.52
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const stowed=()=>({active:false,elapsed:0,cooldown:0,hits:0,hit:0,panel:0,from:-1,travel:0,returnAt:0,last:-Infinity})
// wreck is a lifetime counter, not a flag. It must only interrupt the
// current deployment, or a driver could never call 42 after a respawn.
const unavailable=(p,s)=>p.done||p.out||p.reboot||p.wreck!==s.wreck||!p.lives||p.hp<=0

function serviceFor(p,clock,{speed=1,armor=4,recharge=15}={},damaged=false){
 if(damaged)p.hp=64
 const s={...stowed(),total:0,earned:[],clock,damage:damaged?[24,8,4]:[0,0,0],speed,armor,recharge,wreck:p.wreck}
 syncArmor(s,p.hp)
 return s
}
export function initService(sim,kit){
 sim.service=serviceFor(sim.list[0],sim.t,kit,true)
}
export function initFleet(sim,kits=[],localIndex=0,damaged=false){
 sim.services=sim.list.map((p,i)=>serviceFor(p,sim.t,kits[i],damaged==='grid'||(damaged&&i===localIndex)))
 sim.localIndex=localIndex
 sim.service=sim.services[localIndex]
}
export function serviceAt(sim,index){
 return sim.services?sim.services[index]:index===0?sim.service:null
}
export function updateFleet(sim,dt){
 for(const p of sim.list){
  const s=sim.services[p.i]
  updateService(sim,dt,p.i)
  // Stagger rival repairs, leaving time to finish a badly damaged car.
  if(p.bot&&p.hp<=48+p.i%4*4&&!s.active&&!s.cooldown&&sim.t>0&&!unavailable(p,s)){
   toggleService(sim,p.i)
  }
 }
}
function worst(d){return d.indexOf(Math.max(...d))}

// Resolve each impact or crate separately, even when both land in one tick.
// Also reconcile direct HP changes at deployment and before servicing.
export function syncArmor(s,hp,offset=0){
 const d=s.damage
 let delta=100-hp-d[0]-d[1]-d[2]
 if(delta>0){
  for(const i of spill[offset<-.4?0:offset>.4?2:1]){
   const loss=Math.min(delta,capacity[i]-d[i])
   d[i]+=loss
   delta-=loss
   if(!delta)break
  }
 }else while(delta<0){
  const i=worst(d),gain=Math.min(-delta,d[i])
  if(!gain)break
  d[i]-=gain
  delta+=gain
 }
}

function recall(s){
 s.active=false
 s.hit=0
 s.cooldown=s.hits?s.recharge:5
}

function approach(s,t){
 s.from=s.active?s.panel:-1
 s.active=true
 s.panel=worst(s.damage)
 s.depart=t
 s.walk=s.from<0?1.52:Math.abs(s.from-s.panel)===2?1.52:1.06
 s.travel=0
 s.next=t+s.walk+BRACE+WINDUP
}

// A nonempty message explains a refused button press to the driver.
export function toggleService(sim,index=sim.localIndex??0){
 const s=serviceAt(sim,index),p=sim.list[index]
 if(!s||!p||unavailable(p,s))return '42 unavailable'
 if(sim.t<0)return 'Deploy 42 after the start'
 syncArmor(s,p.hp)
 if(s.active)recall(s)
 else{
  if(p.hp>=100)return 'Armor full'
  if(s.cooldown>0)return '42 recharging · '+Math.ceil(s.cooldown)+'s'
  Object.assign(s,stowed())
  approach(s,0)
 }
 return ''
}

// Combat resolves first. A wreck or cutoff on the impact tick always
// takes priority. Servo time advances independently of the race clock.
export function updateService(sim,dt,index=sim.localIndex??0){
 const s=serviceAt(sim,index)
 if(!s)return
 s.clock=sim.t
 const p=sim.list[index]
 if(s.wreck!==p.wreck&&(p.reboot||p.out||p.hp===100)){
  Object.assign(s,stowed(),{wreck:p.wreck})
 }
 syncArmor(s,p.hp)
 if(sim.t<0)return
 if(!s.active){
  s.cooldown=Math.max(0,s.cooldown-dt)
  if(s.cooldown<1e-8)s.cooldown=0
  return
 }
 if(unavailable(p,s)){recall(s);return}
 s.elapsed+=dt
 const t=s.elapsed*s.speed
 if(!s.returnAt&&p.hp>=100){recall(s);return}
 s.travel=Math.min(1,(t-s.depart)/s.walk)
 if(!s.returnAt){
  if(!s.damage[s.panel]){
   // A pickup may finish this bay mid-stride. Plant the feet before
   // changing course and never spend a hammer stroke on intact plating.
   s.next=Math.max(s.next,t+WINDUP)
   if(s.travel===1&&t-s.last>=SETTLE)approach(s,t)
  }else if(t>=s.next){
   const gain=Math.min(s.armor,s.damage[s.panel])
   s.damage[s.panel]-=gain
   p.hp+=gain
   s.total+=gain
   s.hits++
   s.last=s.next
   s.next+=BETWEEN
   if(p.hp===100||s.hits===9)s.returnAt=(s.last+SETTLE)/s.speed
  }
 }
 const since=t-s.last
 s.hit=since<LIFT?1-ease(since/LIFT):s.returnAt||!s.damage[s.panel]?0:.88*ease(1-(s.next-t)/WINDUP)
 if(s.returnAt&&s.elapsed>=s.returnAt)recall(s)
}
