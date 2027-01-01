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
let audible=false,activated=false,prev=[],paused=false,stick=0,hasPad=false,looking=false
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
 if(name==='try'||name==='reset'){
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
$('replay').onclick=()=>command('demo')
$('reset').onclick=()=>command('reset')
$('eye').onclick=()=>command('camera')
$('exit').onclick=()=>command('cycle')
$('look').onclick=()=>{begin();looking=!looking}
$('primary').onclick=()=>{
 if(s.demo||s.mode==='drive'&&s.done)command('try')
 else if(s.mode==='drive')command('camera')
 else if(s.done)command('drive')
 else command('repair')
}
for(const list of [labels,panels])list.forEach((el,i)=>el.onclick=()=>command(i))
// Tapping the metal itself works, even if the user misses the label.
$('road').onclick=e=>{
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
const map={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyC:'camera',KeyB:'cycle',KeyR:'reset',KeyV:'demo',Space:'strike',Enter:'try'}
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.code
 if(!map[k]&&!['ArrowUp','ArrowDown','KeyW','KeyS'].includes(k))return
 if(k==='Enter'&&e.target?.matches?.('button:focus-visible,a:focus-visible'))return
 e.preventDefault();if(e.repeat)return
 keys.add(k);begin()
 if(s.mode==='drive'&&['left','right'].includes(map[k]))return
 if(map[k])command(map[k])
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>keys.clear())
document.addEventListener('visibilitychange',()=>{
 paused=document.hidden;sound.mute(paused||!audible);keys.clear();last=0
})
function controls(){
 let pad
 try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected)}catch{}
 const buttons=pad?.buttons.map(b=>b.pressed)||[],x=pad?.axes[0]||0
 hasPad=!!pad
 const tilt=x<-.65?-1:x>.65?1:0
 if(tilt&&stick===0&&s.mode!=='drive')command(tilt<0?'left':'right')
 stick=tilt
 for(const [key,name] of [[0,'strike'],[1,'cycle'],[3,'camera'],[9,'try'],[14,'left'],[15,'right']]){
  if(buttons[key]&&!prev[key]&&!(s.mode==='drive'&&key>=14))command(name)
 }
 prev=buttons
 const up=held('KeyW')||held('ArrowUp')||buttons[12]
 return {hit:held('Space')||buttons[0],look:up||looking?1:Math.max(0,-(pad?.axes[3]||0)),
   turn:Math.abs(pad?.axes[2]||0)>.14?pad.axes[2]:0,
   steer:held('KeyA')||held('ArrowLeft')||buttons[14]?-1:held('KeyD')||held('ArrowRight')||buttons[15]?1:Math.abs(x)>.12?x:0,
   gas:up||buttons[7],brake:held('KeyS')||held('ArrowDown')||buttons[6]}
}
function hud(){
 const onRoad=s.mode==='drive',eyes=s.mode==='eyes',count=s.fix.filter(n=>n===3).length
 const next=s.fix[s.idx]<3?s.idx:s.fix.findIndex(n=>n<3)
 write('mode',s.demo?'▶  Demo  /  Autodrive':onRoad?'Manual drive':'Autodrive active')
 write('view',eyes?'Unit 07   /   Optics':onRoad?'Atlas 09   /   Chase':'Unit 07   /   Exterior')
 write('hp',stage.p.hp);write('repaired',count+' / 3 repaired')
 $('bar').firstElementChild.style.cssText='width:'+stage.p.hp+'%;background:'+(s.done?'var(--mint)':'var(--orange)')
 write('mph',Math.round(stage.p.v*2.237))
 write('lap','Loop '+String(s.loop).padStart(2,'0')+'  ·  '+Math.floor(s.distance)+' / 900 m')
 write('status',s.done?'Armor restored':onRoad?'You have the wheel':s.look>.55?'Road ahead':s.label+'   /   '+(s.moving?'Moving':s.fix[s.idx]===3?'Repaired':s.fix[s.idx]+' of 3 strikes'))
 write('help',s.demo?'Click Start repair to fix the first panel.':onRoad?
  (hasPad?'Left stick to steer   ·   Triggers for gas and brake':'A / D to steer   ·   W / S for gas and brake'):
  s.done?'All panels repaired. Take the wheel or reset.':hasPad?'Left stick to move   ·   Hold bottom button to hammer':
  'Click a panel to repair it, or use A / D and hold Space.')
 write('primary',s.demo||onRoad&&s.done?'Start repair':onRoad?'Deploy bot':s.done?'Drive':s.busy?'Repairing…':'Repair '+names[next])
 $('primary').disabled=!!(s.busy&&!s.demo&&!onRoad&&!s.done)
 $('eye').hidden=onRoad||s.demo
 $('look').hidden=!eyes||s.demo
 $('exit').hidden=onRoad||s.done||s.demo
 $('reset').hidden=s.demo
 $('stations').hidden=s.demo||onRoad||s.done
 write('look',looking?'Look down':'Look up')
 write('eye',eyes?'Exterior':'Bot view')
 write('exit','Drive')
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
prepare()
requestAnimationFrame(frame)
