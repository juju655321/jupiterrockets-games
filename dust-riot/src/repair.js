import * as T from 'three'
import {world} from './world.js'
import {repairAudio} from './repairaudio.js'
import {repairStage} from './repairstage.js'
const $=id=>document.getElementById(id)
const labels=[...document.querySelectorAll('.mark')]
const keys=new Set(),held=k=>keys.has(k)
let audible=false,activated=false,prev=[],press=false,paused=false,stick=0,hasPad=false
const sound=repairAudio()
function begin(){
 if(activated)return
 activated=true;audible=true;sound.start()
 $('sound').textContent='Sound on'
}
function boot(){
 const renderer=new T.WebGLRenderer({antialias:false,alpha:false})
 renderer.setSize(innerWidth,innerHeight,false)
 const stage=repairStage(sound),s=stage.state,game=world($('road'),renderer,stage)
 game.reset(stage.sim)
 function command(name){
  begin()
  if(name==='try'){stage.act('restart');stage.act('camera');return}
  if(name==='cycle'){stage.act(s.mode==='drive'?'camera':'drive');return}
  if(name==='hammer'){
   if(s.demo||s.mode==='drive')stage.act('eyes')
   return
  }
  stage.act(name)
 }
 $('sound').onclick=()=>{
  if(!activated){begin();return}
  audible=!audible;sound.mute(!audible)
  $('sound').textContent=audible?'Sound on':'Sound off'
 }
 $('replay').onclick=()=>command('demo')
 $('reset').onclick=()=>command('try')
 $('eye').onclick=()=>command('camera')
 $('exit').onclick=()=>command('cycle')
 let strikePress=false
 $('primary').onpointerdown=e=>{
  strikePress=false
  if(s.demo||s.done||s.mode==='drive')return
  strikePress=true;press=true;e.currentTarget.setPointerCapture(e.pointerId);command('hammer')
 }
 $('primary').onclick=e=>{
  if(strikePress){strikePress=false;return}
  if(s.demo||s.done||s.mode==='drive')command(s.done&&!s.demo&&s.mode!=='drive'?'drive':s.mode==='drive'&&!s.done&&!s.demo?'camera':'try')
 }
 function release(){press=false}
 addEventListener('pointerup',release);addEventListener('pointercancel',release)
 labels.forEach((el,i)=>el.onclick=()=>command(i))
 const map={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyC:'camera',KeyB:'cycle',KeyR:'try',KeyV:'demo',Space:'hammer',Enter:'try'}
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.code
  if(!map[k]&&!['ArrowUp','ArrowDown','KeyW','KeyS'].includes(k))return
  e.preventDefault();if(e.repeat)return
  keys.add(k);begin()
  if(s.mode==='drive'&&['left','right'].includes(map[k]))return
  if(map[k])command(map[k])
 })
 addEventListener('keyup',e=>keys.delete(e.code))
 addEventListener('blur',()=>{keys.clear();release()})
 document.addEventListener('visibilitychange',()=>{
  paused=document.hidden;sound.mute(paused||!audible)
 })
 function controls(){
  const pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected)
  const buttons=pad?.buttons.map(b=>b.pressed)||[],x=pad?.axes[0]||0
  hasPad=!!pad
  const tilt=x<-.65?-1:x>.65?1:0
  if(tilt&&stick===0&&s.mode!=='drive')command(tilt<0?'left':'right')
  stick=tilt
  for(const [key,name] of [[0,'hammer'],[1,'cycle'],[3,'camera'],[9,'try'],[14,'left'],[15,'right']]){
   if(buttons[key]&&!prev[key]&&!(s.mode==='drive'&&key>=14))command(name)
  }
  prev=buttons
  const up=held('KeyW')||held('ArrowUp')||buttons[12]
  return {hit:held('Space')||press||buttons[0],look:up?1:Math.max(0,-(pad?.axes[3]||0)),
    turn:Math.abs(pad?.axes[2]||0)>.14?pad.axes[2]:0,
    steer:held('KeyA')||held('ArrowLeft')||buttons[14]?-1:held('KeyD')||held('ArrowRight')||buttons[15]?1:Math.abs(x)>.12?x:0,
    gas:up||buttons[7],brake:held('KeyS')||held('ArrowDown')||buttons[6]}
 }
 const write=(id,text)=>{if($(id).textContent!==text)$(id).textContent=text}
 function hud(){
  const onRoad=s.mode==='drive',eyes=s.mode==='eyes',count=s.fix.filter(n=>n===3).length
  write('mode',s.demo?'▶  Demo  /  Autodrive':onRoad?'Manual drive':'Autodrive active')
  write('view',eyes?'Unit 07   /   Optics':onRoad?'Atlas 09   /   Chase':'Unit 07   /   Exterior')
  write('hp',stage.p.hp);write('repaired',count+' / 3 repaired')
  $('bar').firstElementChild.style.cssText='width:'+stage.p.hp+'%;background:'+(s.done?'var(--mint)':'var(--orange)')
  write('mph',Math.round(stage.p.v*2.237))
  write('lap','Loop '+String(s.loop).padStart(2,'0')+'   ·   '+Math.floor(s.distance)+' / 900 m')
  write('status',s.done?'Armor restored':onRoad?'You have the wheel':s.look>.55?'Road ahead':s.label+'   /   '+(s.moving?'Moving':s.fix[s.idx]===3?'Sealed':s.fix[s.idx]+' of 3 strikes'))
  write('help',s.demo?'Watch the repair or take control of the bot.':onRoad?
    (hasPad?'Left stick to steer   ·   Triggers for gas and brake':'A / D to steer   ·   W / S for gas and brake'):
    s.done?'Return to the wheel or restart the test.':hasPad?'Left stick to move   ·   Right stick to look   ·   Hold bottom button to hammer':
    'A / D to move   ·   Hold W to look up   ·   Hold Space to hammer')
  write('primary',s.demo||onRoad&&s.done?(hasPad?'Try repair · Start':'Try repair · Enter'):onRoad?'Deploy bot':s.done?'Drive':hasPad?'Hammer · Hold':'Hammer · Space')
  $('eye').hidden=onRoad||s.demo
  $('exit').hidden=onRoad||s.done||s.demo
  $('reset').hidden=s.demo
  write('eye',(eyes?'Exterior':'Bot view')+(hasPad?' · Top':' · C'))
  write('exit',hasPad?'Drive · Right button':'Drive · B')
  write('reset',hasPad?'Reset · Start':'Reset · R')
  labels.forEach((el,i)=>{
   const [x,y,z]=s.marks[i]
   el.hidden=onRoad||s.look>.36||z<0||z>1||x<4||x>96||y<17||y>85||!eyes
   if(el.hidden)return
   el.style.left=x+'%';el.style.top=(y-(eyes?15:8))+'%'
   el.className='mark '+(s.fix[i]===3?'fixed':i===s.idx?'active':'')
   el.textContent=s.fix[i]===3?'✓':i===s.idx?'0'+(i+1)+'  /  '+s.fix[i]+'·3':'0'+(i+1)
  })
 }
 let prevTime=0
 function frame(t){
  const dt=Math.min(.064,Math.max(.001,(t-prevTime)*.001))
  prevTime=t
  if(!paused){
   stage.update(dt,controls())
   if(s.wrapped||s.time<.07)game.replay()
   game.draw(stage.sim,stage.p,dt,0)
   hud();$('load').hidden=true
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
try{boot()}catch(error){
 $('load').innerHTML=`<div>FIELD REPAIR   /   STILL PREVIEW</div>
 <img id="preview" src="bot-exterior.jpg" alt="Repair bot on the hood">
 <div><button data-view="exterior">Exterior</button> <button data-view="hammer">Hammer</button> <button data-view="look">Look up</button></div>
 <section>For the playable loop, open in a browser with WebGL 2 and hardware acceleration enabled.</section>
 <a href="./">Back to garage</a>`
 for(const button of $('load').querySelectorAll('button'))button.onclick=()=>{
  $('preview').src='bot-'+button.dataset.view+'.jpg';$('preview').alt=button.textContent
 }
 console.error(error)
}
