// Match the practice track. Each panel gets three swings, separated by
// the mallet's return stroke and a short pause before the next swing.
const WINDUP=.127, LIFT=.276, BETWEEN=.62+WINDUP, BRACE=.24, SETTLE=.52
const RECHARGE=15, ARMOR=4
const panels=[], impacts=[]
let start=0
for(const walk of [1.52,1.06,1.06]){
 panels.push({start,walk})
 for(let n=0;n<3;n++)impacts.push(start+walk+BRACE+WINDUP+n*BETWEEN)
 start=impacts.at(-1)+SETTLE
}
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const stowed=()=>({active:false,elapsed:0,cooldown:0,hits:0,hit:0,panel:0,travel:0,returnAt:0})
const unavailable=p=>p.done||p.out||p.reboot||p.wreck||!p.lives||p.hp<=0

export function initService(sim){
 sim.list[0].hp=64
 sim.service={...stowed(),total:0}
}

function recall(s){
 s.active=false
 s.hit=0
 s.cooldown=s.hits?RECHARGE:5
}

// A nonempty message explains a refused button press to the driver.
export function toggleService(sim){
 const s=sim.service,p=sim.list[0]
 if(!s||unavailable(p))return '42 unavailable'
 if(sim.t<0)return 'Deploy 42 after the start'
 if(s.active)recall(s)
 else{
  if(p.hp>=100)return 'Armor full'
  if(s.cooldown>0)return '42 recharging · '+Math.ceil(s.cooldown)+'s'
  Object.assign(s,stowed(),{active:true})
 }
 return ''
}

// Run after combat resolves, on the same fixed clock. A wreck or cutoff
// on the impact tick always takes priority over a repair.
export function updateService(sim,dt){
 const s=sim.service
 if(!s||sim.t<0)return
 if(!s.active){
  s.cooldown=Math.max(0,s.cooldown-dt)
  if(s.cooldown<1e-8)s.cooldown=0
  return
 }
 const p=sim.list[0]
 if(unavailable(p)){recall(s);return}
 s.elapsed+=dt
 const t=s.elapsed
 if(!s.returnAt&&p.hp>=100){recall(s);return}
 while(!s.returnAt&&s.hits<impacts.length&&t>=impacts[s.hits]){
  const gain=Math.min(ARMOR,100-p.hp)
  p.hp+=gain
  s.total+=gain
  s.hits++
  if(p.hp>=100||s.hits===impacts.length)s.returnAt=impacts[s.hits-1]+SETTLE
 }
 while(s.panel<panels.length-1&&t>=panels[s.panel+1].start)s.panel++
 const panel=panels[s.panel]
 s.travel=Math.min(1,(t-panel.start)/panel.walk)
 const since=s.hits?t-impacts[s.hits-1]:Infinity
 const until=s.returnAt?Infinity:impacts[s.hits]-t
 s.hit=since<LIFT?1-ease(since/LIFT):.88*ease(1-until/WINDUP)
 if(s.returnAt&&t>=s.returnAt)recall(s)
}
