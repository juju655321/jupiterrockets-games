import {controller,touchControls} from './repairinput.js'
import {points} from './rover.js'
import * as T from 'three'
import {world} from './world.js'
import {repairLite} from './repairlite.js'
import {repairAudio} from './repairaudio.js'
import {repairStage} from './repairstage.js'
const $=id=>document.getElementById(id)
const labels=[...document.querySelectorAll('.mark')]
const panels=[...document.querySelectorAll('.panelButton')]
const keys=new Set(),held=k=>keys.has(k)
const sound=repairAudio()
const stage=repairStage(sound),s=stage.state
const names=['Left intake','Nose plate','Right intake']
let audible=false,activated=false,paused=false,hasPad=false,looking=false
const params=new URLSearchParams(location.search),padInput=controller()
const touch=touchControls($,s,begin,params)
let game,renderer,light=false,slow=0,last=0
const write=(id,text)=>{if($(id).textContent!==String(text))$(id).textContent=text}
function begin(){
 if(activated)return
 activated=true;audible=true
 try{sound.start()}catch{audible=false}
 write('sound',audible?'Sound on':'Sound off')
}
function useLite(){
 if(light)return
 light=true
 game=repairLite($('road'),stage)
 game.reset()
 renderer?.dispose()
 $('quality').hidden=true
 write('renderer','Lite')
}
function prepare(){
 if(new URLSearchParams(location.search).has('lite'))return useLite()
 try{
  const canvas=document.createElement('canvas')
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,failIfMajorPerformanceCaveat:true})
  if(!gl)return useLite()
  const info=gl.getExtension('WEBGL_debug_renderer_info')
  if(info&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))return useLite()
  canvas.addEventListener('webglcontextlost',useLite)
  renderer=new T.WebGLRenderer({canvas,context:gl,antialias:false,alpha:false})
  renderer.setSize(innerWidth,innerHeight,false)
  game=world($('road'),renderer,stage)
  game.reset(stage.sim)
 }catch{useLite()}
}
function command(name){
 begin()
 looking=false
 if(s.crew&&name==='reset')stage.act('standby')
 else if(s.crew&&name==='cycle')stage.act('drive')
 else if(s.pilot&&name==='reset'){
  stage.act('restart');stage.act('pilot')
 }else if(s.pilot&&typeof name==='number')stage.act('strike')
 else if(name==='try'||name==='reset'){
  stage.act('restart');stage.act('camera')
  if(name==='try')stage.act('repair')
 }else if(name==='cycle')stage.act(s.mode==='drive'?'camera':'drive')
 else if(typeof name==='number'){
  if(s.mode==='drive')stage.act('camera')
  stage.act(name);stage.act('repair')
 }else stage.act(name)
 write('status',name==='demo'?'Replaying demo':name==='cycle'&&s.mode==='drive'?'Drive engaged':
  name==='try'||name==='repair'||name==='strike'||typeof name==='number'?'Repair queued  /  '+names[s.idx]:'Switching view')
}
$('sound').onclick=()=>{
 if(!activated){begin();return}
 audible=!audible;sound.mute(!audible);write('sound',audible?'Sound on':'Sound off')
}
$('deploy').onclick=()=>command('deploy')
$('pilot').onclick=()=>command('pilot')
$('replay').onclick=()=>command('demo')
$('reset').onclick=()=>command('reset')
$('eye').onclick=()=>command('camera')
$('exit').onclick=()=>command('cycle')
$('look').onclick=()=>{if(s.pilot)return command('center');begin();looking=!looking}
// A second thumb may never generate a compatibility click. Strike on
// touch-down, then ignore the matching synthetic click on this button.
let touchStrike=-Infinity
$('primary').onpointerdown=e=>{
 if(e.pointerType!=='touch'||!s.pilot||s.mode!=='eyes'||s.done)return
 e.preventDefault();touchStrike=performance.now();command('strike')
}
$('primary').onclick=e=>{
 if(e.detail&&performance.now()-touchStrike<650)return
 if(s.crew)command(s.done?'standby':'deploy')
 else if(s.pilot)command(s.mode==='drive'?'pilot':s.done?'drive':'strike')
 else if(s.demo||s.mode==='drive'&&s.done)command('try')
 else if(s.mode==='drive')command('camera')
 else if(s.done)command('drive')
 else command('repair')
}
for(const list of [labels,panels])list.forEach((el,i)=>el.onclick=()=>command(i))
// Tapping the metal itself works, even if the user misses the label.
$('road').onclick=e=>{
 if(s.pilot||s.crew)return
 if(s.demo){command('try');return}
 if(s.mode==='drive'||s.done)return
 if(looking){looking=false;return}
 const x=e.clientX/innerWidth*100,y=e.clientY/innerHeight*100
 let best=Infinity,idx=s.idx
 for(const [i,[u,v,z]] of (s.marks||[]).entries()){
  const d=Math.hypot((x-u)*innerWidth/innerHeight,y-v)
  if(z<1&&d<best){best=d;idx=i}
 }
 if(best<21)command(idx)
 else command('strike')
}
const map={KeyG:'deploy',KeyH:'deploy',KeyF:'center',KeyP:'pilot',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyC:'camera',KeyB:'cycle',KeyR:'reset',KeyV:'demo',Space:'strike',Enter:'try'}
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.code
 if(!map[k]&&!['ArrowUp','ArrowDown','KeyW','KeyS'].includes(k))return
 if(k==='Enter'&&e.target?.matches?.('button:focus-visible,a:focus-visible'))return
 e.preventDefault();if(e.repeat)return
 keys.add(k);begin()
 if(s.crew){
  const action={KeyG:'deploy',KeyH:'deploy',Enter:'deploy',KeyP:'pilot',KeyB:'cycle',KeyR:'reset',KeyV:'demo'}[k]
  if(action)command(action)
  return
 }
 if(s.pilot){
  const action={KeyG:'deploy',KeyH:'deploy',Space:'strike',KeyB:'cycle',KeyC:'cycle',KeyF:'center',KeyR:'reset',KeyV:'demo',KeyP:'pilot',Enter:'pilot'}[k]
  if(action)command(action)
  return
 }
 if(s.mode==='drive'&&['left','right'].includes(map[k]))return
 if(map[k])command(map[k])
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>{keys.clear();touch.reset()})
document.addEventListener('visibilitychange',()=>{
 paused=document.hidden;sound.mute(paused||!audible);keys.clear();touch.reset();last=0
})
function controls(){
 let pads
 try{pads=navigator.getGamepads?.()}catch{}
 const pad=padInput(pads,s,command),t=touch.axes
 hasPad=pad.connected
 const pair=(a,b)=>Number(held(a))-Number(held(b))
 const dx=pair('KeyD','KeyA')||t.dx||pad.dx,dy=pair('KeyS','KeyW')||t.dy||pad.dy
 const pan=pair('ArrowRight','ArrowLeft')||t.pan||pad.pan,tilt=pair('ArrowDown','ArrowUp')||t.tilt||pad.tilt
 return {dx,dy,pan,tilt,hit:held('Space')||pad.hit,
  look:held('KeyW')||held('ArrowUp')||pad.up||looking?1:Math.max(0,-pad.tilt),
  turn:pad.pan,steer:dx||pair('ArrowRight','ArrowLeft'),
  gas:dy<-.23||held('ArrowUp')||pad.gas,brake:dy>.23||held('ArrowDown')||pad.brake}
}
function pilotHUD(onRoad){
 const phone=touch.enabled
 write('mode',onRoad?'Manual drive':'Autodrive  /  '+(hasPad?'Pad online':phone?'Touch':'Manual bot'))
 write('view',onRoad?'Atlas 09   /   Chase':'42   /   Manual optics')
 const ok=s.target>=0
 const status=onRoad?'You have the wheel':s.done?'Armor restored':s.notice>0?s.feedback:
  s.label+'  ·  '+(ok?s.fix[s.idx]+'/3  ·  In reach':s.pitch<=.32?'Look down':s.range<.45?'Step closer':'Follow the orange dots')
 write('status',status)
 write('help',onRoad?(phone?'Move stick up for gas, down to brake':hasPad?'Left stick steer  ·  RT gas  ·  LT brake  ·  Start deploy':'A / D steer  ·  W / S gas and brake  ·  B deploy'):
  s.done?'Take the wheel or reset to practice again':phone?
   (touch.layout==='twin'?'Left stick move  ·  Right stick look':'Stick to move  ·  Swipe to look')+'  ·  Tap per hit':
   hasPad?'Left stick move  ·  Right stick look  ·  RT or bottom button per hit  ·  R3 center  ·  L1 auto repair':
   'WASD move  ·  Arrows or drag to look  ·  Space per hit  ·  F center  ·  B drive  ·  H auto repair')
 write('primary',onRoad?'Pilot 42':s.done?'Drive':'Hammer')
 $('primary').disabled=false
 $('primary').classList.toggle('armed',ok&&!s.done&&!onRoad)
 $('primary').classList.toggle('swing',s.hit>.48)
 $('eye').hidden=$('stations').hidden=true
 $('look').hidden=onRoad
 $('exit').hidden=onRoad||s.done
 write('look','Center')
 const pointer=$('pointer').style
 pointer.left=(50+s.x*53)+'%';pointer.top=(50+s.z*23)+'%'
 pointer.transform='translate(-50%,-50%) rotate('+s.yaw+'rad)'
 points.forEach(([x,z],i)=>{
  const led=$('dot'+i)
  led.style.left=(50+x*53)+'%';led.style.top=(50+z*23)+'%'
  led.className=s.fix[i]===3?'fixed':i===s.target?'hot':''
 })
 $('scope').hidden=onRoad
}
function crewHUD(){
 $('scope').hidden=$('stations').hidden=$('eye').hidden=$('look').hidden=true
 $('exit').hidden=$('reset').hidden=false
 $('primary').disabled=false
 for(const el of labels)el.hidden=true
 write('primary',s.done?'Reset track':s.deployed?'Recall 42':'Deploy 42')
 write('exit','Drive')
 write('view','42   /   Exterior')
 write('mode','Autodrive  /  '+(s.deployed?s.done?'All clear':'Repairing':'Standby'))
 write('status',s.done?'42  /  Armor restored':!s.deployed?'42 ready  /  '+(3-s.fix.filter(n=>n===3).length)+' panels left':
  s.label+'  ·  '+(s.moving?'Crawling':s.fix[s.idx]===3?'Repaired':s.fix[s.idx]+' / 3 hits'))
 write('help',s.done?'Drive or reset the repair loop':(hasPad?'L1 deploy or recall   ·   Start to pilot':'H deploy or recall   ·   P to pilot'))
}
function hud(){
 const onRoad=s.mode==='drive',eyes=s.mode==='eyes',count=s.fix.filter(n=>n===3).length
 touch.refresh()
 document.body.classList.toggle('crew',s.crew)
 $('deploy').hidden=s.crew||s.done&&s.pilot
 write('pilot','Pilot 42')
 write('reset','Reset')
 $('pilot').hidden=s.pilot
 $('layout').hidden=!(s.pilot&&touch.enabled)
 $('quality').href=s.pilot?'?lite=1&pilot=1'+(touch.enabled?'&layout='+touch.layout:''):s.crew?'?lite=1&crew=1':'?lite=1'
 write('hp',stage.p.hp);write('repaired',count+' / 3 repaired')
 $('bar').firstElementChild.style.cssText='width:'+stage.p.hp+'%;background:'+(s.done?'var(--mint)':'var(--orange)')
 write('mph',Math.round(stage.p.v*2.237))
 write('lap','Loop '+String(s.loop).padStart(2,'0')+'  ·  '+Math.floor(s.distance)+' / 900 m')
 if(s.crew){crewHUD();return}
 if(s.pilot){
  $('reset').hidden=false
  write('exit','Drive')
  for(const el of labels)el.hidden=true
  pilotHUD(onRoad)
  return
 }
 $('scope').hidden=true
 const next=s.fix[s.idx]<3?s.idx:s.fix.findIndex(n=>n<3)
 write('mode',s.demo?'▶  Demo  /  Autodrive':onRoad?'Manual drive':'Autodrive active')
 write('view',eyes?'42   /   Optics':onRoad?'Atlas 09   /   Chase':'42   /   Exterior')
 write('status',s.done?'Armor restored':onRoad?'You have the wheel':s.look>.55?'Road ahead':s.label+'   /   '+(s.moving?'Moving':s.fix[s.idx]===3?'Repaired':s.fix[s.idx]+' of 3 strikes'))
 write('help',s.demo?'Click Start repair to fix the first panel.':onRoad?
  (hasPad?'Left stick to steer   ·   Triggers for gas and brake':'A / D to steer   ·   W / S for gas and brake'):
  s.done?'All panels repaired. Take the wheel or reset.':hasPad?'Left stick to move   ·   Hold bottom button to hammer':
  'Click a panel to repair it, or use A / D and hold Space.')
 write('primary',s.demo||onRoad&&s.done?'Start repair':onRoad?'Pilot 42':s.done?'Drive':s.busy?'Repairing…':'Repair '+names[next])
 $('primary').disabled=!!(s.busy&&!s.demo&&!onRoad&&!s.done)
 $('eye').hidden=onRoad||s.demo
 $('look').hidden=!eyes||s.demo
 $('exit').hidden=onRoad||s.done||s.demo
 $('reset').hidden=s.demo
 $('stations').hidden=s.demo||onRoad||s.done
 write('look',looking?'Look down':'Look up')
 write('eye',eyes?'Exterior':'Bot view')
 write('exit','Drive')
 $('primary').classList.remove('armed','swing')
 panels.forEach((el,i)=>{
  el.textContent=names[i]+'  '+(s.fix[i]===3?'✓':s.fix[i]+'/3')
  el.className='panelButton '+(s.fix[i]===3?'fixed':i===s.idx?'active':'')
  el.disabled=s.fix[i]===3
 })
 labels.forEach((el,i)=>{
  const [x,y,z]=s.marks?.[i]||[0,0,2]
  el.hidden=onRoad||s.look>.36||z<0||z>1||x<4||x>96||y<20||y>83||s.fix[i]===3||s.demo
  if(el.hidden)return
  el.style.left=x+'%';el.style.top=(y-3)+'%'
  el.className='mark '+(i===s.idx?'active':'')
  el.textContent='0'+(i+1)+'  /  '+s.fix[i]+'·3'
  el.setAttribute('aria-label','Repair '+names[i])
 })
}
function frame(t){
 const elapsed=last?(t-last)*.001:.016;last=t
 if(!paused){
  if(!light){
   slow=elapsed>.18?slow+1:0
   if(slow>=3||elapsed>1.5)useLite()
  }
  const input=controls()
  let remaining=Math.min(.24,Math.max(.001,elapsed))
  do{
   const dt=Math.min(.05,remaining);stage.update(dt,input);remaining-=dt
   if(s.wrapped||s.time<.07){looking=false;game.replay()}
  }while(remaining>.00001)
  try{game.draw(stage.sim,stage.p,Math.min(elapsed,.064),0)}
  catch(err){
   if(light)throw err
   useLite();game.draw(stage.sim,stage.p,.016,0)
  }
  hud();$('load').hidden=true
 }
 requestAnimationFrame(frame)
}
if(params.has('pilot')||params.has('layout'))stage.act('pilot')
else if(params.has('crew'))stage.act('standby')
$('load').querySelector('a').href=s.pilot?'?lite=1&pilot=1'+(touch.enabled?'&layout='+touch.layout:''):s.crew?'?lite=1&crew=1':'?lite=1'
prepare()
requestAnimationFrame(frame)
