import assert from 'node:assert/strict'
import {phoneInput} from './src/phone-input.js'

function rig({request,angle=0,available=true}={}){
 const win=new EventTarget()
 win.document=new EventTarget()
 win.screen={orientation:{angle}}
 if(available)win.DeviceOrientationEvent=request?{requestPermission:request}:{}
 const send=(beta,gamma)=>win.dispatchEvent(Object.assign(new Event('deviceorientation'),{beta,gamma}))
 const knob={style:{}}
 const stick={getBoundingClientRect:()=>({left:30,width:100}),setPointerCapture(id){this.grab=id}}
 const changes=[]
 const input=phoneInput({stick,knob,win,onChange:(mode,status)=>changes.push({mode,status})})
 const event=(x,id=1)=>({pointerId:id,clientX:x+80,preventDefault(){}})
 return {win,send,knob,stick,input,event,changes}
}
{
 const {input,stick,knob,event,win}=rig()
 assert.equal(input.mode,'stick')
 stick.onpointerdown(event(2))
 assert.equal(input.read(),0)
 assert.equal(stick.grab,1)
 stick.onpointermove(event(-15))
 assert(input.read()<-.2&&input.read()>-.8)
 stick.onpointerdown(event(30,2))
 stick.onpointerup(event(30,2))
 assert(input.read()<0,'second thumb stole the steering pointer')
 stick.onpointermove(event(190))
 assert.equal(input.read(),1)
 assert.match(knob.style.translate,/27\.50px/)
 stick.onpointerup(event(0))
 assert.equal(input.read(),0)
 assert.equal(knob.style.translate,'')
 for(const end of ['onpointercancel','onlostpointercapture']){
  stick.onpointerdown(event(-90))
  assert.equal(input.read(),-1)
  stick[end](event(0))
  assert.equal(input.read(),0)
 }
 stick.onpointerdown(event(30))
 win.dispatchEvent(new Event('blur'))
 assert.equal(input.read(),0)
 await input.setMode('buttons')
 stick.onpointerdown(event(30))
 assert.equal(input.read(),0)
}
{
 let calls=0
 const {input,send,win}=rig({request:async()=>{calls++;return 'granted'}})
 assert.equal(calls,0)
 const enabling=input.setMode('tilt')
 assert.equal(calls,1,'request permission in the gesture handler')
 await enabling
 assert(input.pending)
 assert.equal(input.mode,'stick')
 send(null,null);send(0,NaN);send(240,0)
 assert(input.pending)
 send(25,5)
 assert(!input.pending)
 assert.equal(input.mode,'tilt')
 send(25,6)
 assert.equal(input.read(.01),0)
 send(25,25)
 const first=input.read(.01),next=input.read(.01)
 assert(first>0&&first<next&&next<1)
 input.center()
 assert.equal(input.read(.1),0)
 send(25,-10)
 assert(input.read(.15)<-.9)
 // Releasing the game or rotating the phone should never leave a held turn.
 input.reset()
 assert.equal(input.mode,'tilt')
 assert.equal(input.read(),0)
 send(0,0)
 for(const [angle,beta,gamma] of [[0,0,28],[90,28,60],[180,0,-28],[270,-28,-60]]){
  win.screen.orientation.angle=angle
  assert.equal(input.read(),0)
  send(0,0)
  send(beta,gamma)
  assert(input.read(.15)>.9,'right turn at screen rotation '+angle)
  send(-beta,-gamma)
  assert(input.read(.15)<-.8,'left turn at screen rotation '+angle)
 }
 win.document.hidden=true
 win.document.dispatchEvent(new Event('visibilitychange'))
 send(20,0)
 assert.equal(input.read(),0)
 win.document.hidden=false
 win.document.dispatchEvent(new Event('visibilitychange'))
 win.screen.orientation.angle=undefined
 win.orientation=-90
 send(0,0);send(-30,0)
 assert(input.read(.15)>.9)
 await input.setMode('stick')
 send(0,30)
 assert.equal(input.read(),0)
}
for(const config of [{available:false},{request:async()=>'denied'},{request:()=>{throw Error('blocked')}}]){
 const {input}=rig(config)
 await input.setMode('buttons')
 await input.setMode('tilt')
 assert.equal(input.mode,'buttons')
 assert.match(input.status,/unavailable|blocked|denied/)
 assert(!input.pending)
}
{
 let grant
 const {input,send}=rig({request:()=>new Promise(resolve=>{grant=resolve})})
 const prompt=input.setMode('tilt')
 await input.setMode('buttons')
 grant('granted')
 await prompt
 send(0,0)
 assert.equal(input.mode,'buttons','late permission replaced user selection')
}
{
 // Stub the activation timer without delaying the rest of the test suite.
 const {setTimeout,clearTimeout}=globalThis
 let expire
 try{
  globalThis.setTimeout=fn=>(expire=fn)
  globalThis.clearTimeout=id=>{if(id===expire)expire=null}
  const {input,send}=rig()
  await input.setMode('tilt')
  send(null,0)
  expire()
  assert.equal(input.mode,'stick')
  assert.match(input.status,/No tilt signal/)
  await input.setMode('tilt')
  send(10,0)
  assert.equal(expire,null,'stationary phone lost a valid tilt session')
  assert.equal(input.mode,'tilt')
 }finally{Object.assign(globalThis,{setTimeout,clearTimeout})}
}
console.log('Phone steering passed · analog stick, capture, permissions, fallback, calibration, smoothing, rotation and interruption')
