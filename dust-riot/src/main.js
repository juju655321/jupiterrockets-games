import {driveView} from './drive-view.js'
import {menuPad} from './menu-pad.js'
import {slowRenderer} from './frame-budget.js'
import {botGarage,garageMenu,modules42} from './botgarage.js'
import {initFleet,updateFleet} from './service.js'
import {phoneControls} from './phone.js'
import {serviceControls} from './service-controls.js'
import {weapon} from './weapons.js'
const weaponName=i=>({twin:'Twin MG',heavy:'Heavy MG',rocket:'Rocket launcher'})[weapon(i)]
import {factoryCoils,seriesNames,carKey,finishes} from './series.js'
import {damperColors,coilNames} from './paint.js'
import {kits,setup} from './suspension.js'
import {makeCheck} from './padcheck.js'
import {Controller,actions} from './controller.js'
import {splits,stagePB} from './splits.js'
import {setStage,grids,step,start,rank,clamp,height,royale} from './physics.js'
import {createWorld} from './world.js'
import {drawHud,time} from './hud.js'
import {Motor} from './audio.js'
import {fallback} from './fallback.js'
import {rivalView} from './rival.js'
import {reportText} from './race-check.js'
import {Lobby} from './lobby.js'
const $=id=>document.getElementById(id),bind=(id,f)=>$(id).onclick=f
const icons={
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M3 11h7m4 0h7m-9 3v7"/>',
 crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',
 pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',
 screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',
 keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',
 music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',
 flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',
 full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'}
const icon=k=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+icons[k]+'</svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
async function logo(){
 const c=$('title').getContext('2d');await document.fonts.load('400 400px Title')
 c.clearRect(0,0,850,850)
 for(let i=0;i<2;i++){
  c.save()
  c.font='400 425px Title, Impact, sans-serif'
  let text=i?'RIOT':'DUST',metrics=c.measureText(text),w=metrics.width,sy=365/(metrics.actualBoundingBoxAscent||365)
  c.translate(i?17:53,i?785:396);c.transform((i?694:733)/w,0,-.145*sy,sy,0,0)
  c.fillStyle=i?'#ff6219':'#fff1cf';c.fillText(text,0,0)
  c.restore()
 }
 c.globalCompositeOperation='destination-out'
 let seed=11,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<21000;i++){
  let x=rand()*850,y=rand()*850,r=rand()**6*3+.18
  c.fillStyle='rgba(0,0,0,'+(.25+rand()*.75)+')';c.fillRect(x,y,r*(rand()*2+1),r)
  if(i%270===0){c.beginPath();c.moveTo(x,y);c.lineTo(x-rand()*95,y+rand()*8);c.lineTo(x+20,y+rand()*3);c.fill()}
 }
 c.globalCompositeOperation='source-over'
}
logo()
let model=0,motor=new Motor(),muted=false,world=null,sim=null,idx=0,mask=0,acc=0,paused=false,slow=false,camera=0,online=false,finished=false,last=0,onClose=null,timer
const pop=$('pop'),music=new Audio(),tracks=['chase-a.mp3','chase-b.mp3',null,'sun-bleached-thrash.mp3'],names=['Chase Riffs  /  A','Chase Riffs  /  B',null,'Sun-Bleached Thrash']
let track=0,volume=.49,clean=false
const notice=t=>{clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2500)}
function playMusic(){if(!muted&&track>=0)music.play().catch(e=>{if(e.name!=='AbortError')notice('Audio paused. Open Soundtrack to play.')})}
function choose(n){
 music.pause();track=n;music.loop=n===3||n===2
 if(n>=0){music.src=tracks[n];music.currentTime=0}
 $('music').title=n<0?'Music off':names[n]
}
music.volume=volume;music.preload='metadata';choose(0)
music.onended=()=>{
 if(track<0)return
 choose(track>=2?track:1-track)
 if(!finished&&(!paused||$('preview')))playMusic()
 refreshMix()
}
music.onerror=()=>{if(track===2){choose(0);refreshMix();notice('Cannot play this file. Try an MP3 or WAV.')}else notice('Track unavailable. Press B to switch.')}
function audioToggle(){
 $('sound').innerHTML='<i>'+icon(muted?'mute':'volume')+'</i>';$('sound').title=muted?'Unmute':'Mute';music.muted=muted;motor.setMuted(muted)
 if(!muted&&sim&&!paused)playMusic()
}
audioToggle()
bind('sound',()=>{muted=!muted;audioToggle()})
const garages=grids.map((grid,group)=>grid.map((_,i)=>setup(carKey(group,i),factoryCoils[group][i])))
let beach=false,night=false
function nextTrack(){
 choose(track===0?1:track===1?3:0)
 playMusic()
 if(!clean)notice(names[track])
}
function selectCourse(course,persist=true){
 const isBeach=course==='beach'
 if(beach!==isBeach&&track>=0&&track!==2)choose(isBeach?3:0)
 beach=isBeach
 night=course==='night'
 $('beach').setAttribute('aria-pressed',String(beach))
 $('night').setAttribute('aria-pressed',String(night))
 $('dunes').setAttribute('aria-pressed',String(!beach&&!night))
 if(persist)try{localStorage.setItem('dr-stage',course)}catch{}
}
function nextCourse(){selectCourse(beach?'night':night?'sand':'beach')}
try{selectCourse(localStorage.getItem('dr-stage'),false)}catch{selectCourse('sand',false)}
bind('beach',()=>selectCourse('beach'));bind('dunes',()=>selectCourse('sand'));bind('night',()=>selectCourse('night'))
const recordSlot=n=>(beach?'beach-':night?'night-':'')+slot(n)
let series=1
try{
 const last=localStorage.getItem('dr-class')
 if(last!==null&&/^[0-3]$/.test(last))series=Number(last)
}catch{}
let cars=grids[series],garageKits=garages[series]
const slot=i=>carKey(series,i)
const km=m=>m%1000?(m/1000).toFixed(2):String(m/1000)
function suspension(){
 const g=garageKits[model]
 const progress=Math.min(100,g.meters/120)
 show(`<h3><em></em>Suspension</h3><div class="line">${cars[model].name}<span>${km(g.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${progress}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${coilNames[g.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${coilNames.map((name,i)=>`<button id="coat${i}" aria-label="${name}" title="${name}" style="--paint:#${damperColors[i].toString(16).padStart(6,'0')}" aria-pressed="${i===g.paint}"></button>`).join('')}</div>
 ${kits.map((kit,i)=>`<div class="shock"><div><h4>${kit.name}</h4><small>${i?kit.absorb*100+'% less landing damage · '+kit.loss*100+'% less deep sand drag':'Standard travel and damping'}</small></div>
 <button id="try${i}" title="Preview in Sand Test">Test</button>
 <button id="fit${i}" aria-pressed="${i===g.fitted}" ${i>g.unlocked?'disabled':''}>${i>g.unlocked?'At '+km(kit.meters)+' km':i===g.fitted?'Fitted':'Fit'}</button></div>`).join('')}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`)
 coilNames.forEach((name,i)=>bind('coat'+i,()=>{
  g.finish(i)
  $('coat').textContent=name
  coilNames.forEach((_,j)=>$('coat'+j).setAttribute('aria-pressed',String(j===i)))
 }))
 kits.forEach((kit,i)=>{
  bind('try'+i,()=>{solo(true,i);sim.trial=true})
  bind('fit'+i,()=>{if(g.fit(i)){select(model);suspension()}})
 })
 bind('doneKit',close)
}
bind('tune',suspension)
const careerKey='dr-royale-v1'
let saved
try{saved=JSON.parse(localStorage.getItem(careerKey))}catch{}
const allCareers=grids.flat().map((_,i)=>{
 const row=saved?.[i]
 return {wins:Number.isSafeInteger(row?.wins)&&row.wins>0?row.wins:0,best:Number.isInteger(row?.best)&&row.best>=1&&row.best<=10?row.best:11}
})
let career=allCareers.slice(slot(0),slot(0)+5)
function award(n,place,won){
 const row=career[n]
 row.best=Math.min(row.best,place)
 if(won)row.wins++
 try{localStorage.setItem(careerKey,JSON.stringify(allCareers))}catch{}
 select(n)
}
function select(n){
 model=(n+5)%5
 document.querySelectorAll('.pick').forEach((e,i)=>{e.classList.toggle('active',i===model);e.setAttribute('aria-pressed',i===model);e.querySelector('.trophy').hidden=!career[i].wins})
 let m=cars[model]
 $('tune').innerHTML='Suspension<strong> · '+kits[garageKits[model].fitted].name+'</strong>'
 $('stats').innerHTML=['Speed','Grip','Armor'].map((k,i)=>'<div class="measure">'+k+'<div class="bars">'+Array.from({length:7},(_,j)=>'<b class="'+(j<[Math.round((m.top-46)*.37),Math.round(m.grip*.87),Math.round(m.mass*4.4)][i]?'on':'')+'"></b>').join('')+'</div></div>').join('')
}
const offsets=[.86,25.75,50.4,75.3,99.35]
cars.forEach((car,i)=>{
 let e=document.createElement('button');e.className='pick';e.title=weaponName(i)+' • '+car.role+' • '+Math.round(car.top*2.23694)+' MPH';e.style.setProperty('--pos',offsets[i]+'%')
 e.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+icon('crown')+'</i><span>'+car.name+'</span><small class="mount">'+weaponName(i)+'</small>';e.onclick=()=>i===model?inspect(i):select(i);$('cars').append(e)
})
function chooseSeries(n,persist=true){
 series=n;cars=grids[series];garageKits=garages[series];career=allCareers.slice(slot(0),slot(0)+5)
 if(persist)try{localStorage.setItem('dr-class',String(n))}catch{}
 document.body.setAttribute('data-series',n)
 seriesNames.forEach((_,i)=>$('class'+i).setAttribute('aria-pressed',String(i===n)))
 document.querySelectorAll('.pick').forEach((e,i)=>{
  e.querySelector('span').textContent=cars[i].name
  e.title=cars[i].role+' • '+Math.round(cars[i].top*2.23694)+' MPH'
  e.style.setProperty('--pos',n?i*25+'%':offsets[i]+'%')
 })
 select(model)
}
seriesNames.forEach((_,i)=>bind('class'+i,()=>chooseSeries(i)))
chooseSeries(series,false)
const menu=menuPad($('content'))
const close=()=>{let cb=onClose;hide();cb?.()}
function hide(){menu.clear();onClose=null;if(pop.open)pop.close();$('content').replaceChildren()}
function show(html,cb){
 menu.clear()
 $('content').innerHTML=html;onClose=cb;mask=0
 if(!pop.open)pop.showModal()
 pop.scrollTop=0
}
$('close').onclick=e=>{e.preventDefault();close()}
pop.oncancel=e=>{e.preventDefault();if(pad.pending)pad.pending=null;else close()}
pop.onclick=e=>{if(e.target===pop){let r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
function inspect(n){
 n=(n+5)%5
 const m=cars[n],pb=stagePB(recordSlot(n))
 show('<h3><em></em>'+m.name+'</h3><div id="detail"><i class="pic" style="--pos:'+(series?25*n:offsets[n])+'%"></i></div><h4>'+finishes[series][n]+'</h4><div class="line">'+m.role+' · '+weaponName(n)+'<span>'+Math.round(m.top*2.23694)+' MPH</span></div>'+(career[n].best<=10?'<div class="line">Solo royale · Best #'+career[n].best+'<span>'+career[n].wins+' wins</span></div>':'')+(pb?'<div class="line">Solo best · 12 km<span>'+time(pb)+'</span></div>':'')+'<div class="browse"><button id="prev" aria-label="Previous buggy">‹</button><button id="take" class="primary">Select '+m.name+'</button><button id="next" aria-label="Next buggy">›</button></div><button class="big" id="look">View in 3D</button>')
 bind('look',()=>{select(n);solo(true);if(world.quality)photo(true);else notice('3D inspection needs WebGL 2 · Showing Sand Test')})
 bind('prev',()=>inspect(n-1));bind('next',()=>inspect(n+1));bind('take',()=>{select(n);hide()})
}
bind('inspect',()=>inspect(model))
const pad=new Controller()
const shop42=botGarage()
const checking=new URLSearchParams(location.search).get('check')==='1'
let inputAt=null,compact=true
try{compact=localStorage.getItem('dr-hud')!=='full'}catch{}
function setHUD(){
 $('play').classList.toggle('compact',compact)
 if($('hudMode'))$('hudMode').textContent=compact?'HUD · Minimal':'HUD · Full'
}
setHUD()
const phone=phoneControls($,pad,notice,checking?()=>{inputAt??=performance.now()}:undefined)
const field=serviceControls($,pad,motor,notice,shop42,phone)
function steeringSettings(){
 if((finished&&sim)||orbit)return
 const racing=!!sim
 if(racing){
  field.clear()
  if(!online){paused=true;motor.stop();music.pause()}
 }
 phone.options(show,close,racing?unpause:null,racing,racing&&online)
}
bind('steerTool',steeringSettings)
bind('phoneSettings',steeringSettings)
function deploy42(){
 if(sim?.service&&!finished&&!paused&&!pop.open&&!orbit)field.call(sim,online?lobby:null)
}
bind('call42',deploy42)
let quality=false,testing=false,slowCheck=slowRenderer(),parked=null
try{quality=localStorage.getItem('dr-4k')==='on'}catch{}
function graphics(){
 show(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="switchLite">${new URLSearchParams(location.search).get('lite')==='1'?'Load 3D garage':'Load Lite mode'}</button>
 <button class="big" id="auto" aria-pressed="${!quality}">Auto · Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${quality}">Ultra · 4K</button>
 <p>Auto adjusts resolution as you drive and switches to Lite if 3D stays below 10 FPS. Select Auto again to retry 3D. Ultra targets up to 3840 × 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`)
 if($('switchLite'))bind('switchLite',()=>{
  const url=new URL(location.href)
  if(url.searchParams.get('lite')==='1')url.searchParams.delete('lite')
  else url.searchParams.set('lite','1')
  url.hash=''
  location.href=url.href
 })
 for(const mode of ['auto','ultra'])bind(mode,()=>{
  quality=mode==='ultra'
  if(parked){world=parked;parked=null;$('viewport').replaceChildren(world.canvas)}
  try{localStorage.setItem('dr-4k',quality?'on':'off')}catch{}
  $('graphics').setAttribute('aria-pressed',quality);close()
  if(new URLSearchParams(location.search).get('lite')==='1'){
   const url=new URL(location.href);url.searchParams.delete('lite');url.hash='';location.href=url.href
  }
 })
}
$('graphics').setAttribute('aria-pressed',quality);bind('graphics',graphics)
const pct=n=>Math.round(n*100)+'%'
function padMeters(){
 const el=$('padStatus');if(!el)return
 let t=pad.g?pad.g.id+(pad.g.mapping==='standard'?'  •  Standard':'  •  Check mappings'):pad.unsupported?'Gamepad access unavailable. Open the HTTPS game in a desktop browser.':'Press a controller button with this window active.'
 if(el.textContent!==t)el.textContent=t
 el.classList.toggle('live',!!pad.g)
 const v=pad.state
 for(const id of ['gas','brake','steer']){
  const val=v[id]||0
  $('meter-'+id).style.width=pct(Math.abs(val)*(id==='steer'?.5:1))
  if(id==='steer')$('meter-steer').style.left=pct(.5+Math.min(0,val)*.5)
  $('read-'+id).textContent=pct(val)
 }
 for(let [id] of actions){
  const button=$('map-'+id),waiting=pad.pending?.key===id
  button.disabled=!pad.g
  button.classList.toggle('lit',(v[id]||0)>.12)
  const label=waiting?'Move input…':pad.name(id)
  if(button.textContent!==label)button.textContent=label
 }
 $('mapHint').textContent=pad.pending?'Press the new button or move the stick or trigger fully. Esc cancels.':'Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen.'
}
function help(back,tab='controls'){
 testing=false
 const controls=`<h4>Pause menu</h4><p>Press Start to pause or resume. Use the left stick or D-pad to move. Press the bottom face button to select or the right face button to go back. Use left and right to adjust volume. Online races keep running.</p><p>Choose Minimal or Full HUD in Pause. Minimal keeps speed, position, armor and nitro together. The thin line shows race progress. Tap 42 when damaged. Use Rival cam in Pause to watch a friend.</p><h4>Phone racing</h4>
 <p>Hold your phone sideways. Use Steering in the garage or during a race to choose Thumbstick, Tilt or Buttons. For tilt, allow motion access, hold the phone level and tap Center. Gas is automatic. Hold Brake to slow down. Tap a ram on the side you want to hit, hold Fire or Boost, and tap Item to use a pickup.</p>
 <p>Race across devices with Multiplayer. One driver creates an HTTPS room and copies the invite. Everyone else opens it, chooses a driver name and taps Join room. Keep the host’s game open during the race.</p>
 <div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[['steer','Steer'],['gas','Gas'],['brake','Brake']].map(([id,name])=>'<div>'+name+' <b id="read-'+id+'"></b><div class="gauge"><i id="meter-'+id+'"></i></div></div>').join('')}</div>
 <p id="mapHint"></p><div class="grid-map">${actions.map(([id,title,key])=>'<div><span>'+title+'</span><kbd>'+key+'</kbd><button id="map-'+id+'"></button></div>').join('')}</div>
 <div class="tune"><label>Dead zone <b id="dz">${pct(pad.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${pad.dead}"></label>
 <label>Steering <b id="sg">${pct(pad.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${pad.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <h4>42 · All classes</h4>
 <p>Every car carries 42 in solo and multiplayer. For a damaged start, select your car and press Y or click the left stick in the garage. After GO, press G, click the right stick or tap Deploy 42. Keep driving and firing while he repairs. Use the same control to recall him. 42 starts on the most damaged part. After nine swings he recharges for 15 seconds, or 5 if recalled before the first hit. Restore armor to unlock faster servos, a spare cell and a power wrist in Upgrade 42. On a phone your car accelerates automatically. Hold Brake to slow down.</p>
 <h4>Multiplayer · Rival cam</h4>
 <p>Tap Rival cam or press T to follow a friend for 12 seconds. Tap again to return. Drivers using 42 get priority. You still control your car and the race keeps going.</p>
 <h4>42 · Repair track</h4>
 <p>Press G or click the right stick in the garage to open the test track. 42 waits for you. On the track, press H or L1 to deploy or recall him. Press P or Start to pilot him yourself. The car drives itself during repairs.</p>
 <div class="line">Walk <span>WASD · Left stick</span></div>
 <div class="line">Look <span>Arrows · Right stick</span></div>
 <div class="line">Center view <span>F · Click right stick</span></div>
 <div class="line">Hammer once <span>Space · R2 or bottom face</span></div>
 <div class="line">Take the wheel <span>B · Right face</span></div>
 <h4>Race weapons</h4>
 <p>Hold Fire for the mounted gun or launcher shown on the selected car. Orange Fury pickups upgrade the machine guns automatically. The second pickup gives eight seconds of unlimited fire. L1 remains left ram during a race.</p>
 <p>8BitDo Pro 2 · With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Tap the left and right bumpers or Q and E in the garage to switch classes. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Cycle chase, wide and close cameras with C or the top face button in a race. In 3D races, move the right stick sideways, drag across the scene or hold J or L to look around while driving. Release to return. Tap V for a full 360° pass, tap again to cancel. Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`
 const rules=`<h4>Vehicle classes</h4><p>In the garage, switch classes with Q and E or the controller bumpers. Dune Beetles have extra grip. Apex trades grip for speed. Raid mixes expedition coupes and electric prototypes. Each vehicle has its own suspension, paint and records. Room hosts set the class for everyone.</p>
 <h4>Duel · Three lives · 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you’re out.</p>
 <h4>Battle Royale · V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension · U in the garage</h4><p>Pick a shock color for each buggy. Start on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Course select</h4><p>Tap a course in the garage or cycle with L or L2. The room host picks the course. On Breaker Beach, aim for dark wet sand. Dry sand costs speed and waves drag you sideways as grip drops. On Night Dunes, follow the burning barrels through the dust. The sand test stays on Empty Quarter.</p>
 <h4>Roadside ambush</h4><p>Watch the red flags. A rider may lob a firebomb at a lane. Dodge the glowing circle and avoid the flames for three seconds. Shields block the hit.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can’t clear them. Cut through the dunes to dodge a wreck or shorten a bend. Deep sand costs speed. Follow the off-track arrow to rejoin anywhere. Press R or your Recover button only if you want a tow back onto the trail.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[['#37eaff','Nitro','Full tank + 4 s auto boost'],['#73fb9f','Repair','Restore up to 50 armor'],['#69aaff','Shield','Block damage for 8 s'],['#ff8337','Fury','Upgrade MG or speed up launcher reload']].map(([color,n,e])=>'<div class="line"><strong style="color:'+color+'">'+n+'</strong><span>'+e+'</span></div>').join('')}
 <h4>Special weapons</h4><p>Drive through a marked crate to carry one item for seven seconds. Press X or click the left stick to use it. A bomb arcs toward a rival ahead and explodes on landing. EMP cuts power and weapons within 25 m for 1.65 seconds. Smoke breaks targeting behind you for four seconds.</p>
 <h4>Combat</h4><p>Hold Space or the left face button to fire your starting weapon. Twin MG fires fastest. Heavy MG hits harder from the hood. Rockets deal splash damage and reload in 3.2 seconds. Collect orange Fury twice to go from MG 1 to faster MG 2 and then unlimited MG 3 for eight seconds. You keep MG 2 after the boost. More Fury reactivates MG 3. Launchers reload in 2.2 seconds during Fury. Fury also powers up rams for eight seconds. Aim down the road at a rival or a red fuel drum. Each MG belt holds 36 rounds and reloads automatically. Keep clear of exploding drums. Ram alongside with Q or E. A wreck throws the driver clear when armor runs out. You can fire during Sand Test too.</p>`
 show('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(tab==='controls')+'">Controls</button><button id="surviveTab" aria-pressed="'+(tab==='race')+'">Survival rules</button></div>'+(tab==='controls'?controls:rules)+'</div>',()=>{pad.pending=null;back?.()})
 pop.scrollTop=0
 bind('driveTab',()=>help(back));bind('surviveTab',()=>{pad.pending=null;help(back,'race')})
 if(tab!=='controls')return
 for(let [id] of actions)bind('map-'+id,()=>pad.bind(id))
 for(const [id,b] of [['dead','dz'],['gain','sg']])$(id).oninput=e=>{pad[id]=Number(e.target.value);$(b).textContent=pct(pad[id]);if(pad.g)pad.save()}
 bind('tester',()=>{testing=!testing;pad.pending=null;$('tester').textContent=testing?'End test':'Test inputs';$('tester').setAttribute('aria-pressed',testing)})
 bind('defaultPad',()=>{pad.defaults();help(back)})
 padMeters()
}
bind('controls',()=>help())
function refreshMix(){
 if(!$('preview'))return
 for(const [i,id] of ['a','b','custom','surfSong'].entries()){
  const el=$(id)
  el.hidden=!names[i]
  el.textContent=(track===i?'▶  ':'')+(names[i]||'')+(['     ·   2:36','     ·   2:18','','     ·   2:07'][i])
  el.setAttribute('aria-pressed',track===i)
 }
 $('muteAll').textContent=muted?'Unmute game':'Mute game'
 $('off').setAttribute('aria-pressed',track<0)
 $('preview').textContent=music.paused?'Play':'Pause'
}
function mixer(back){
 show('<h3><em></em>Soundtrack</h3><p>Breaker Beach loops Sun-Bleached Thrash. The dunes rotate both Chase Riffs. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="surfSong"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+volume+'"></label><button class="big" id="muteAll"></button>',()=>{if(!online)music.pause();back?.()})
 function preview(n){muted=false;if(n!==track)choose(n);audioToggle();playMusic();refreshMix()}
 bind('a',()=>preview(0));bind('b',()=>preview(1));bind('custom',()=>preview(2));bind('surfSong',()=>preview(3));bind('load',()=>$('file').click())
 $('file').onchange=()=>{let file=$('file').files[0];if(!file)return;if(tracks[2])URL.revokeObjectURL(tracks[2]);tracks[2]=URL.createObjectURL(file);names[2]=file.name.slice(0,24);choose(2);preview(2)}
 bind('preview',()=>{if(music.paused)preview(track<0?(beach?3:0):track);else music.pause();refreshMix()})
 bind('off',()=>{choose(-1);refreshMix()});$('level').oninput=e=>music.volume=volume=Number(e.target.value)
 bind('muteAll',()=>{muted=!muted;audioToggle();refreshMix()});refreshMix()
 if(pad.g)menu.focus($(['a','b','custom','surfSong'][track]||'off'))
}
bind('music',()=>mixer())
bind('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('Use your browser’s full-screen shortcut.')}})
const lobby=new Lobby({beach:()=>beach,night:()=>night,check:checking,kit42:()=>shop42.config(),show:html=>show(html,()=>lobby.close()),launch:(state,i)=>launch(state,i,true),quit:msg=>{garage();if(msg)notice(msg)},model:()=>model,series:()=>series,notice})
const rivalCam=rivalView($,lobby,phone.active)
function watchFriend(){
 if(online&&sim&&!finished&&!pop.open&&!clean)rivalCam.switchView(sim,sim.list[idx])
}
bind('rivalCam',watchFriend)
bind('friends',()=>{motor.resume();motor.stop();lobby.open()})
const pan=driveView()
const canPan=()=>sim&&!orbit&&!sim.test&&!finished&&!paused&&!pop.open&&!document.hidden&&world?.quality
let orbit=null,drag=null
function photo(studio=false){
 if(online||!sim||finished||orbit)return
 if(!world.quality){notice('Photo mode requires WebGL 2');return}
 pan.reset();field.hide();hide();paused=true;motor.stop();music.pause();mask=0
 if(studio)Object.assign(sim.list[0],{s:83,y:height(0,83),v:0})
 orbit={angle:studio?2.26:1.02,elev:studio?.086:.18,dist:7.55*clamp(1.45*innerHeight/innerWidth,1,2.1),studio}
 $('viewport').classList.add('orbit')
 $('hud').hidden=$('pause').hidden=true
 $('subject').textContent=cars[sim.list[idx].model].name
 $('exitPhoto').textContent=studio?'Garage':'Resume'
 $('photo').hidden=false
}
function exitPhoto(){
 if(!orbit)return
 const studio=orbit.studio
 drag=orbit=null;$('viewport').classList.remove('orbit');$('photo').hidden=true
 $('hud').hidden=$('pause').hidden=clean
 if(studio)garage();else unpause()
}
bind('exitPhoto',exitPhoto)
const view=$('viewport')
view.addEventListener('pointerdown',e=>{
 if(!canPan()||e.button!==0)return
 pan.begin(e);view.setPointerCapture(e.pointerId)
})
view.addEventListener('pointermove',e=>pan.move(e,innerWidth,innerHeight))
for(const type of ['lostpointercapture','pointerup','pointercancel'])view.addEventListener(type,pan.end)
view.addEventListener('pointerdown',e=>{
 if(!orbit)return
 drag=[e.clientX,e.clientY];view.setPointerCapture(e.pointerId)
})
view.addEventListener('lostpointercapture',()=>drag=null)
view.addEventListener('pointermove',e=>{
 if(!orbit||!drag)return
 orbit.angle-=(e.clientX-drag[0])*.008
 orbit.elev=clamp(orbit.elev+(e.clientY-drag[1])*.006,-.54,1.4)
 drag=[e.clientX,e.clientY]
})
view.addEventListener('wheel',e=>{
 if(!orbit)return
 e.preventDefault()
 orbit.dist=clamp(orbit.dist*Math.exp(e.deltaY*(e.deltaMode?.05:.001)),3.35,20)
},{passive:false})
bind('shot',()=>{
 if(!orbit)return
 const title='Dust-Riot-'+cars[sim.list[idx].model].name
 world.draw(sim,sim.list[idx],0,camera,{...orbit,capture:true})
 const canvas=view.querySelector('canvas'),size=canvas.width+' × '+canvas.height
 canvas.toBlob(blob=>{
  if(!blob){notice('Image unavailable');return}
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download=title+'.jpg';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  notice('Photo · '+size)
 },'image/jpeg',.97)
})
function timingPanel(){
 const s=lobby.session
 if(!online||!s?.probe)return
 const panel=document.createElement('section')
 panel.id='timings'
 panel.innerHTML='<h4>Steering test</h4><pre></pre><button class="big">Copy results</button><p>Host echo is the time from sending controls to using the host’s response in the race. Values show the median and 95th percentile in milliseconds, with the sample count in parentheses. Input measures the wait from a stick or motion event to the game reading it. Frame measures time between frames. Neither includes screen latency.</p>'
 const pre=panel.querySelector('pre'),copy=panel.querySelector('button')
 function update(){
  if(!panel.isConnected||lobby.session!==s)return
  const report=reportText(s,i=>lobby.routeFor(i))
  if(pre.textContent!==report&&copy.textContent!=='Copy the selected text')pre.textContent=report
  setTimeout(update,1000)
 }
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText('Dust Riot · Steering test\n'+pre.textContent);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy results',1800)}
  catch{const range=document.createRange();range.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent='Copy the selected text'}
 }
 const anchor=$('resume')||$('content').querySelector('h3')
 anchor.after(panel)
 update()
}
function garage(){
 pan.reset();rivalCam.reset()
 field.hide();hide();sim=null;motor.stop();music.pause();mask=0;online=false;lobby.close();$('play').hidden=true;$('garage').hidden=false
}
function launch(state,i=0,network=false,kit=null){
 inputAt=null
 pan.reset();rivalCam.reset()
 field.hide();hide();document.activeElement?.blur();sim=state;idx=i;online=network;mask=onlineTap=0;paused=finished=slow=false;camera=state.test?2:0;acc=0
 if(network){chooseSeries(state.series??0,false);selectCourse(sim.beach?'beach':sim.night?'night':'sand',false)}
 else {setStage(sim,beach&&!sim.test);sim.night=night&&!sim.test}
 sim.series=series
 if(!network&&!sim.test)initFleet(sim,[shop42.config()],0,sim.damagedStart)
 const player=sim.list[idx]
 player.suspension=network?0:kit??garageKits[player.model].fitted
 player.shockColor=damperColors[garageKits[player.model].paint]
 sim.startAt=player.s
 clean=$('hud').hidden=$('pause').hidden=false
 $('garage').hidden=true;$('play').hidden=false
 if(!world){if(new URLSearchParams(location.search).get('lite')!=='1')try{world=createWorld($('viewport'))}catch{}if(!world)world=fallback($('viewport'))}
 if(!network&&!sim.test&&!sim.royale)sim.splits=splits(recordSlot(sim.list[idx].model))
 slowCheck=slowRenderer()
 world.reset(sim,idx,quality);if(quality&&!world.quality)notice('4K unavailable · Basic graphics active');motor.resume();music.currentTime=0;playMusic();last=performance.now()
}
function solo(test=false,kit=null){launch(start([{name:'You',model}],test),0,false,kit)}
function battle(){launch(royale(model))}
function run42(){
 const race=royale(model)
 race.damagedStart=true
 launch(race)
}
function workshop42(){
 garageMenu(shop42,$,show,brief42)
}
function brief42(){
 const config=shop42.config()
 const touch=field.coarse()
 const drive=touch?'Auto gas · Hold Brake to slow down':pad.g?'R2 gas · Left stick to steer':'W gas · A / D to steer'
 const call=touch?'Tap Deploy 42':pad.g?'Click '+pad.name('crew'):'G / Right stick click'
 show(`<div id="brief42"><i class="pic" style="--pos:${series?25*model:offsets[model]}%"></i><h3><small>${seriesNames[series]} &nbsp; / &nbsp; ${cars[model].name}</small><em></em>Race with 42</h3></div>
 <p>Battle royale · Nine rivals. One life. Start with 64 armor and a damaged left intake. Last place drops out every kilometer.</p>
 <div class="line">Drive<span>${drive}</span></div>
 <div class="line">${weaponName(model)}<span>${touch?'Hold Fire':pad.g?pad.name('fire')+' button':'Space / Left face'}</span></div>
 <div class="line">Deploy / recall<span id="crewHint"></span></div>
 <p>Call 42 after GO. He tackles the worst damage first. Keep driving and firing while he repairs.</p>
 <div id="rigStats"><span>${config.armor} armor / hit</span><span>${config.speed===1?'Stock':'Fast'} servos</span><span>${config.recharge}s recharge</span></div>
 <div id="raceActions"><button class="big primary" id="start42">Start race</button><button class="big" id="workshop42">Upgrade 42<small>${modules42.filter(shop42.active).length} / 3 fitted</small></button></div>`)
 $('crewHint').textContent=call
 bind('start42',run42);bind('workshop42',workshop42)
 $('start42').focus()
}
bind('ride42',brief42)
function rematch(){
 if(track===0||track===1)choose(1-track)
 if(sim.damagedStart)run42();else if(sim.royale)battle();else solo()
}
bind('royale',battle)
bind('go',()=>solo());bind('test',()=>solo(true))
function unpause(){hide();paused=false;mask=0;last=performance.now();motor.resume();playMusic()}
function pause(returnId){
 if(!sim||finished)return
 if(orbit){exitPhoto();return}
 if(sim.test){const trial=sim.trial;garage();if(trial)suspension();return}
 pan.reset();field.clear();paused=!online;if(paused){field.hide();motor.stop();music.pause()}
 show('<h3><em></em>'+(online?'Race menu':'Paused')+'</h3>'+(online?'<p>The race continues while this menu is open.</p>':'')+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(online||!world.quality?'':'<button class="big" id="freeze">Photo mode · P</button>')+(online?'':'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',unpause)
 timingPanel()
 const buttons=document.createElement('div')
 buttons.className='raceOptions'
 buttons.innerHTML='<button class="big" id="hudMode"></button>'+(online&&!$('rivalCam').hidden?'<button class="big" id="viewRival">Rival cam</button>':'')
 $('resume').after(buttons)
 setHUD()
 bind('hudMode',()=>{
  compact=!compact
  try{localStorage.setItem('dr-hud',compact?'minimal':'full')}catch{}
  setHUD()
 })
 if($('viewRival'))bind('viewRival',()=>{unpause();watchFriend()})
 if($('freeze'))bind('freeze',()=>photo())
 bind('resume',unpause);bind('mix',()=>mixer(()=>pause('mix')));bind('help',()=>help(()=>pause('help')));bind('quit',garage)
 if(!online)bind('restart',rematch)
 if(pad.g){
  const hint=document.createElement('p')
  hint.className='padHint';hint.textContent='Stick or D-pad · Move     Bottom · Select     Right · Back'
  $('resume').before(hint)
  menu.focus($(typeof returnId==='string'?returnId:'resume'))
 }
}
bind('pause',pause)
function results(p){
 field.hide();finished=true;motor.stop();music.pause()
 const key='dust-riot-survival-time'+(sim.beach?'-beach':sim.night?'-night':'')+(series?'-'+series:''),complete=!sim.royale&&p.done&&p.s>=12000
 const run=sim.splits,mark=run?.latest
 let report=''
 if(run&&mark){
  const pb=stagePB(recordSlot(p.model))
  const delta=mark.delta
  const desc=delta===null?'First time':Math.abs(delta)<.005?'Matched best':Math.abs(delta).toFixed(2)+' s '+(delta<0?'faster':'behind')
  report='<div class="line">'+mark.km+' km · '+cars[p.model].name+'<span>'+desc+'</span></div>'
  if(pb)report+='<div class="line">Solo best · '+cars[p.model].name+'<span>'+time(pb)+'</span></div>'
  if(run.improved)report+='<div class="line">Checkpoints improved<span>'+run.improved+' / 12</span></div>'
 }
 let best
 if(complete)try{best=Math.min(p.done,Number(localStorage.getItem(key))||Infinity);localStorage.setItem(key,best)}catch{}
 let place=rank(sim.list).indexOf(p)+1
 if(sim.royale&&!online){
  const win=!!p.done&&!p.out&&place===1
  award(p.model,place,win)
  const tally=career.filter(a=>a.wins>0).length
  const goal=win?(tally===5?'All five crowns secured':'Take a new buggy to victory'):p.cut?'Stay out of last place at the next cut':'Keep your armor up and look for green crates'
  report='<div class="line">Best finish · '+cars[p.model].name+'<span>#'+career[p.model].best+'</span></div><div class="line">Solo crowns<span>'+tally+' / 5</span></div><p>'+goal+'</p>'
 }
 if(sim.service){
  report+='<div class="line">Armor restored by 42<span>+'+sim.service.total+'</span></div>'
  if(sim.service.earned.length)report+='<h4>Fitted for next race</h4><p>'+sim.service.earned.join(' · ')+'</p>'
  else if(shop42.next)report+='<p>'+shop42.restored+' / '+shop42.next.at+' restored toward '+shop42.next.name+'</p>'
 }
 const g=garageKits[p.model],up=g.record(p.s-sim.startAt)
 select(p.model)
 const next=kits[g.unlocked+1]
 const status=up?kits[g.fitted].name+' fitted':next?km(Math.ceil((next.meters-g.meters)/10)*10)+' km to '+next.name:'All kits unlocked'
 report+='<div class="line">Suspension<span style="color:#72e6ec">'+status+'</span></div>'
 const title=sim.royale?(p.out?(p.cut?'Missed the cut':'Wrecked'):'Royale winner'):p.out?'Eliminated':!complete?'Last survivor':place===1?'Victory':'Stage complete'
 show('<h3><em></em>'+title+'</h3><h4>Place '+place+' / '+sim.list.length+'  ·  '+cars[p.model].name+'</h4><div class="line">Time <span>'+time(p.out||p.done)+'</span></div><div class="line">Distance <span>'+(p.s/1000).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+p.lives+'</span></div><div class="line">Knockouts <span>'+p.kos+'</span></div>'+report+(best?'<div class="line">Overall best <span>'+time(best)+'</span></div>':'')+(online?'<p>'+(lobby.session?.host?'When all players finish, start another round in this room. Leaving closes it.':'Stay for a rematch or leave for the garage.')+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+cars[(model+1)%cars.length].name+'</button>')+'<button class="big" id="quit">Garage</button>',garage)
 bind('quit',garage)
 timingPanel()
 if(online)bind('match',()=>lobby.replay())
 if(!online){
  bind('restart',rematch)
  if(sim.damagedStart){
   $('swap').textContent='Upgrade 42'
   bind('swap',()=>{garage();workshop42()})
  }
  else bind('swap',()=>{select(model+1);rematch()})
  $('restart').focus()
 }
}
let onlineTap=0
const keys={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512,KeyX:1024}
addEventListener('keydown',e=>{
 if(pad.pending&&e.code==='Escape'){e.preventDefault();pad.pending=null;return}
 if(pop.open&&$('detail')&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();$(e.code==='ArrowLeft'?'prev':'next').click();return}
 if(pop.open||e.ctrlKey||e.altKey||e.metaKey)return
 if(!sim){
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){select(model+(e.code==='ArrowLeft'?-1:1));document.activeElement?.blur()}
  else if((e.code==='KeyQ'||e.code==='KeyE')&&!e.repeat)chooseSeries((series+(e.code==='KeyQ'?3:1))%4)
  else if(e.code==='KeyL'&&!e.repeat)nextCourse()
  else if(e.code==='KeyV' &&!e.repeat)battle()
  else if(e.code==='KeyY'&&!e.repeat)brief42()
  else if(e.code==='KeyG'&&!e.repeat)location.href='repair?crew=1'
  else if(e.code==='KeyU'&&!e.repeat)suspension()
  else if(e.code==='Enter'&&document.activeElement===document.body)battle()
  return
 }
 if(orbit){
  if(!e.repeat&&(e.code==='KeyP'||e.code==='Escape'))exitPhoto()
  return
 }
 if(e.code==='KeyP'&&!e.repeat){photo();return}
 if(keys[e.code]){
  e.preventDefault()
  mask|=keys[e.code]
  if(online&&!e.repeat)onlineTap|=keys[e.code]&(16|32|64|512|1024)
 }
 if(e.repeat)return
 if(e.code==='Escape')pause()
 if(e.code==='KeyG')deploy42()
 if(canPan())pan.key(e.code,true)
 if(e.code==='KeyV'&&!sim.test){
  if(canPan())pan.sweep()
  else if(!world.quality)notice('360° camera requires 3D graphics')
 }
 if(e.code==='KeyC')cycleCamera()
 if(e.code==='KeyT'&&online)watchFriend()
 if(e.code==='KeyM'){muted=!muted;audioToggle();notice(muted?'Muted':'Sound on')}
 if(e.code==='KeyB'){nextTrack()}
 if(e.code==='KeyH'){clean=!clean;$('hud').hidden=$('pause').hidden=clean}
 if(sim?.test&&e.code==='KeyR')resetTest()
 if(sim?.test&&e.code==='KeyT')slow=!slow
})
addEventListener('keyup',e=>{pan.key(e.code,false);mask&=~(keys[e.code]||0)})
function clearDriver(){
 pan.reset()
 mask=onlineTap=0
 field.clear()
 if(online&&sim&&!finished&&!lobby.session?.host)lobby.tick(sim,0,0,null)
}
addEventListener('blur',clearDriver)
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearDriver()})
document.addEventListener('visibilitychange',()=>{if(!orbit&&document.hidden&&sim&&!online&&!sim.test&&!finished&&!pop.open)pause()})
function cycleCamera(){
 pan.reset()
 if(!sim)return
 if(sim.test){camera=(camera+1)%4;return}
 camera=camera===0?1:camera===1?4:0
 notice(camera===4?'Close chase':camera===1?'Wide chase':'Chase')
}
function resetTest(){const {trial,list}=sim;sim=start([{name:'You',model}],true);sim.series=series;sim.trial=trial;sim.list[0].suspension=list[0].suspension;sim.list[0].shockColor=list[0].shockColor;world.replay?world.replay():world.reset(sim,idx,quality);acc=0}
const check=makeCheck({pad,show,close,play:battle,remap:back=>help(back)})
bind('checkPad',check.open)
function checkLink(){
 if(sim)return
 const hash=globalThis.location?.hash||''
 const featured=hash.match(/^#42-(beetle|apex|raid|original)-(\d)$/i)
 if(featured&&Number(featured[2])<5){
  chooseSeries(['original','beetle','apex','raid'].indexOf(featured[1].toLowerCase()),false)
  select(Number(featured[2]));brief42()
 }else if(hash==='#42')brief42()
 if(hash==='#workshop42')workshop42()
 if(hash==='#controller')check.open()
 const invite=hash.match(/^#room=([a-z0-9]{6})$/i)
 if(invite)lobby.open('',invite[1].toUpperCase())
 else if(checking&&!hash)lobby.open()
}
addEventListener('hashchange',checkLink)
if(document.body.hasAttribute('data-controller'))check.open();else checkLink()
function padFrame(){
 const wasLearning=pad.pending
 pad.poll()
 if(pad.connected||pad.lost){
  menu.clear()
  if(pad.g&&pop.open&&$('resume'))menu.focus($('resume'))
  field.clear()
  $('controls').classList.toggle('paired',!!pad.g)
  $('checkPad').classList.toggle('paired',!!pad.g)
  $('checkPad').title=pad.g?'Controller check · '+pad.g.id:'Controller check'
  if(pad.lost&&sim&&!online&&!paused&&!finished&&!sim.test&&!pop.open)pause()
  if(!pop.open)notice(pad.g?'Controller ready  ·  Start to race':phone.enabled?'Controller disconnected · Touch active':'Controller disconnected  ·  Keyboard active')
  if($('dead')){$('dead').value=pad.dead;$('gain').value=pad.gain;$('dz').textContent=pct(pad.dead);$('sg').textContent=pct(pad.gain)}
 }
 if(check.tick())return
 padMeters()
 if(!pad.g||wasLearning||document.hidden)return
 const e=pad.edges
 if(orbit){
  if(e.back||e.menu||e.pause)exitPhoto()
  return
 }
 if(pop.open){
  if($('guide')&&testing)return
  if(e.back){pad.consumeFace(1);close();return}
  if(e.ok)pad.consumeFace(0)
  if($('detail')){
   if(e.prev||e.next)$(e.prev?'prev':'next').click()
   if(e.ok||e.menu)$('take').click()
   return
  }
  if(e.menu&&$('start42')){$('start42').click();return}
  if(e.menu&&finished&&online&&lobby.canReplay()){lobby.replay();return}
  if(e.menu&&finished&&$('restart')){rematch();return}
  if((e.menu||e.pause)&&($('resume')||sim&&!finished&&($('guide')||$('preview')))){unpause();return}
  if($('guide')){
   if(e.tabLeft||e.tabRight)$(e.tabLeft?'driveTab':'surviveTab').click()
   if(e.up||e.down)pop.scrollTop+=e.up?-128:128
   return
  }
  menu.navigate(pad,performance.now())
  return
 }
 if(!sim){
  if(e.brake){nextCourse();return}
  if(e.item){brief42();return}
  if(e.crew){location.href='repair?crew=1';return}
  if(e.reset){check.open();return}
  if(e.ramL||e.ramR){chooseSeries((series+(e.ramL?3:1))%4);return}
  if(e.next||e.prev)select(model+(e.prev?-1:1))
  if(e.menu||e.down)battle()
  else if(e.up)suspension()
  else if(e.ok)solo()
  else if(e.cam)inspect(model)
  else if(e.fire)solo(true)
  else if(e.back)help()
  return
 }
 if(finished)return
 if(e.pause){pause();return}
 if(e.crew)deploy42()
 if(e.cam)cycleCamera()
 if(e.reset&&sim.test)resetTest()
 if(e.slow&&sim.test)slow=!slow
 if(e.hud){clean=!clean;$('hud').hidden=$('pause').hidden=clean}
 if(e.mute){muted=!muted;audioToggle();notice(muted?'Muted':'Sound on')}
 if(e.song)nextTrack()
}

let standings=0
addEventListener('pointerdown',()=>{if(sim&&!paused&&!finished&&!pop.open){motor.resume();playMusic()}})
function frame(now){
 requestAnimationFrame(frame)
 padFrame()
 if(pop.open)phone.meter()
 if(orbit){
  if(!document.hidden){
   const key=[orbit.angle,orbit.elev,orbit.dist,innerWidth,innerHeight,devicePixelRatio].join()
   if(orbit.key!==key||!orbit.next||now>orbit.next){
    world.draw(sim,sim.list[idx],0,camera,orbit);orbit.key=key;orbit.next=now+300
   }
  }
  return
 }
 if(!sim||paused||finished&&!online)return
 if(slowCheck(now-last,world.quality&&!quality&&!document.hidden&&!pop.open&&!sim.test)){
  parked=world
  world=fallback($('viewport'))
  world.reset()
  notice('Auto switched to Lite · Graphics to retry 3D')
  slowCheck=slowRenderer()
 }
 let dt=clamp((now-last)*.001,0,.1)*(slow?.35:1);last=now
 const [controls,analog]=pop.open||document.hidden?[0,null]:phone.combine(mask|onlineTap|field.mask(),dt)
 if(checking&&online&&lobby.session?.probe){
  const probe=lobby.session.probe
  if(pop.open||document.hidden||finished)probe.suspend()
  else probe.record(phone.active()?phone.mode:pad.g?'pad':'keys',analog?.steer||0,inputAt)
  inputAt=null
 }
 onlineTap=0
 if(online)lobby.tick(sim,controls,dt,analog)
 else{
  acc+=dt
  while(acc>=1/120){
   step(sim,[controls],1/120,[analog])
   if(sim.services)updateFleet(sim,1/120)
   sim.splits?.update(sim.list[idx].s,sim.t)
   acc-=1/120
  }
  if(sim.test&&sim.t>5.8)resetTest()
 }
 if(!sim)return
 if(finished){
  if(now-standings>400&&$('ranks')){standings=now;$('match').hidden=!lobby.canReplay();$('ranks').innerHTML=rank(sim.list).filter(a=>sim.royale||!a.bot).map((a,i)=>'<div class="line">'+(sim.royale?(i+1)+' · ':'')+a.name+'<span>'+(a.out?'OUT':a.done?time(a.done):(a.s/1000).toFixed(2)+' km')+'</span></div>').join('')}
  return
 }
 let p=sim.list[idx]
 if(sim.service)field.observe(sim)
 const watching=online&&rivalCam.draw(sim,p,world,dt,clean)
 if(watching||!canPan()||p.reboot||p.out||p.done)pan.reset()
 if(!watching){
  const motion=canPan()&&!p.reboot&&!p.out&&!p.done?pan.sample(dt,pad,innerWidth/innerHeight):null
  const preview=online&&lobby.session?.preview
  if(preview&&!pop.open&&!document.hidden)preview.render(p,()=>world.draw(sim,p,dt,camera,motion))
  else world.draw(sim,p,dt,camera,motion)
 }
 $('hud').hidden=clean||watching
 motor.update(p,sim,dt)
 if(!clean&&!watching)drawHud($('hud'),world,sim,p,slow,camera,online,motor.ctx?motor.gear:undefined,pad.g?pad:null,!!sim.service&&field.coarse(),compact)
 if(sim.service)field.draw(sim,clean)
 // Let the last wreck play out before covering the track with results.
 if(p.done||p.out){
  if(sim.endDelay===undefined)sim.endDelay=(p.out&&p.wreck&&!p.cut||p.done&&sim.list.some(a=>a.wreck&&a.out&&!a.cut&&Math.abs(a.out-p.done)<.15))?2.18:0
  sim.endDelay-=dt
  if(sim.endDelay<=0)results(p)
 }
}
requestAnimationFrame(frame)
