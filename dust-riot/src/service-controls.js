import {toggleService,updateService} from './service.js'
import {repairAudio} from './repairaudio.js'

// The practice track owns H and L1. In combat they still toggle the HUD
// and ram left. Reuse the garage crew action (G / R3) for the live call.
export function serviceControls($,pad,motor,notice,garage){
 const audio=repairAudio(motor)
 const areas=['Left intake','Nose plate','Right intake']
 const zones=areas.map((_,i)=>$('zone'+i))
 let previousDamage=null
 const tray=$('fieldControls'),button=$('call42'),key=$('serviceKey')
 const touch=$('touchRace'),held=new Map()
 const coarse=()=>!!globalThis.matchMedia?.('(pointer: coarse)').matches&&!pad.g
 const release=id=>{
  const b=held.get(id)
  held.delete(id)
  if(b&&![...held.values()].includes(b))b.classList.remove('held')
 }
 const clear=()=>{for(const id of held.keys())release(id)}
 for(const b of touch.querySelectorAll('button')){
  b.onpointerdown=e=>{
   if(tray.hidden||touch.hidden)return
   e.preventDefault()
   b.setPointerCapture?.(e.pointerId)
   b.classList.add('held')
   held.set(e.pointerId,b)
  }
  b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>release(e.pointerId)
  b.oncontextmenu=e=>e.preventDefault()
 }
 function hide(){
  clear();tray.hidden=true;touch.hidden=true
 }
 function mask(){
  if(tray.hidden||touch.hidden)return 0
  let command=0
  for(const b of held.values())command|=Number(b.dataset.drive)
  // Auto-throttle only in the touch layout. Braking cuts the throttle.
  return command&2?command:command|1
 }
 function call(sim){
  if(!sim?.service)return
  const reason=toggleService(sim)
  if(reason){notice(reason);return}
  audio.start()
  audio.call(sim.service.active?'out':'home')
  button.blur()
 }
 function step(sim,dt){
  const s=sim.service
  if(!s)return
  const {hits,panel,active,total}=s
  updateService(sim,dt)
  if(previousDamage&&previousDamage.owner===s){
   for(let i=0;i<3;i++){
    if(previousDamage[i]<24&&s.damage[i]>=24&&!sim.list[0].out){
     audio.shear(i);notice(areas[i]+' · Armor torn off')
    }
    previousDamage[i]=s.damage[i]
   }
  }else previousDamage={owner:s,0:s.damage[0],1:s.damage[1],2:s.damage[2]}
  if(s.total>total){
   const earned=garage.credit(s.total-total)
   for(const m of earned){
    s.earned.push(m.name)
    notice(m.name+' unlocked · Fitted next race')
   }
  }
  if(!active||sim.list[0].out||sim.list[0].done)return
  if(s.hits>hits){
   audio.hammer()
   if(!s.damage[panel]&&!s.returnAt)audio.call('move')
  }
  if(s.panel!==panel)audio.call('move')
  if(!s.active)audio.success()
 }
 const write=(node,text)=>{if(node.textContent!==text)node.textContent=text}
 function draw(sim,clean){
  const s=sim.service,p=sim.list[0]
  if(!s||p.out||p.done){if(!tray.hidden)hide();return}
  const phone=coarse()
  if(clean&&!phone){hide();return}
  if(s.active)audio.update(p.v,s.travel<1?1:0)
  tray.hidden=false
  tray.classList.toggle('touch',phone)
  if(!phone&&!touch.hidden)clear()
  touch.hidden=!phone
  key.hidden=phone
  write(key,pad.g?pad.name('crew'):'G')
  const wait=sim.t<0||s.cooldown>0||p.hp===100
  const display=s.active?'working':wait?'waiting':'ready'
  if(button.dataset.state!==display)button.dataset.state=display
  const title=s.active?'Recall 42':sim.t<0?'42 on standby':s.cooldown?'42 · '+Math.ceil(s.cooldown)+'s':p.hp===100?'Armor full':'Deploy 42'
  const target=s.active?s.panel:s.damage.indexOf(Math.max(...s.damage))
  const zoneName=['LEFT','NOSE','RIGHT'][target]
  const status=s.active?s.hits+' / 9  ·  '+p.hp+' ARMOR':p.hp+' / 100 ARMOR'
  const hint=p.hp===100?'':s.active?' · '+zoneName:s.damage[target]>=24?' · '+zoneName+' LOST':''
  for(let i=0;i<3;i++){
   const zone=zones[i],loss=s.damage[i],capacity=i===1?36:32
   zone.classList.toggle('target',s.active&&target===i)
   if(zone.dataset.loss===String(loss))continue
   zone.dataset.loss=String(loss)
   zone.style.setProperty('--left',String(Math.max(.08,1-loss/capacity)))
   zone.style.setProperty('--condition',loss>=24?'#ff4926':loss>=8?'#ffb745':loss?'#ffe3a2':'#6df6d1')
   zone.title=areas[i]+' · '+(capacity-loss)+' / '+capacity
  }
  write($('serviceName'),title);write($('serviceStatus'),status+hint)
  const progress=s.active?s.hits/9:s.cooldown?1-s.cooldown/(s.hits?s.recharge:5):1
  $('serviceBar').style.transform='scaleX('+progress+')'
 }
 return {hide,mask,call,step,draw,coarse}
}
