// Single steering axis for local physics and the existing multiplayer pedals.
const radians=Math.PI/180
const bound=x=>Math.max(-1,Math.min(1,x))
function axis(x,dead){
 const u=Math.max(0,(Math.abs(bound(x))-dead)/(1-dead))
 return u?Math.sign(x)*u*(.72+.28*u):0
}
function rotation(win){
 const angle=win.screen?.orientation?.angle
 const degrees=Number.isFinite(angle)?angle:Number.isFinite(win.orientation)?win.orientation:0
 return (degrees%360+360)%360
}
// Project gravity onto screen-right. Raw gamma alone fails in landscape,
// and raw beta can flip at the device's Euler angle discontinuity.
function lean(beta,gamma,angle){
 const x=Math.cos(beta*radians)*Math.sin(gamma*radians)
 const y=-Math.sin(beta*radians)
 return Math.asin(bound(x*Math.cos(angle*radians)-y*Math.sin(angle*radians)))/radians
}

export function phoneInput({stick,knob,onChange=()=>{},onInput,win=globalThis}){
 let mode='stick',fallback='stick',status='',pending=false
 let pointer=null,stickX=0,tilt=0,smoothed=0,baseline=null,latest=null,lastRotation=null
 let generation=0,watchdog,listening=false
 const publish=message=>{status=message;onChange(mode,status)}
 const release=()=>{
  if(pointer!==null)onInput?.()
  pointer=null;stickX=0;knob.style.translate=''
 }
 function drag(event){
  if(pointer!==event.pointerId||!Number.isFinite(event.clientX))return
  const {left,width}=stick.getBoundingClientRect()
  if(!(width>0)){release();return}
  const travel=width*.275
  const displacement=bound((event.clientX-left-width*.5)/travel)
  onInput?.()
  stickX=axis(displacement,.09)
  knob.style.translate=(displacement*travel).toFixed(2)+'px 0px'
 }
 stick.onpointerdown=e=>{
  if(pointer!==null||mode!=='stick')return
  e.preventDefault()
  pointer=e.pointerId
  stick.setPointerCapture?.(pointer)
  drag(e)
 }
 stick.onpointermove=drag
 stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
  if(pointer===e.pointerId)release()
 }
 stick.oncontextmenu=e=>e.preventDefault()

 function reset(){
  release()
  tilt=smoothed=0
  baseline=latest=lastRotation=null
 }
 function center(){
  tilt=smoothed=0
  baseline=latest
  if(mode==='tilt')publish(latest===null?'Hold steady to center':'Tilt centered')
 }
 function stop(){
  generation++
  clearTimeout(watchdog)
  if(listening)win.removeEventListener('deviceorientation',sample)
  pending=listening=false
  reset()
 }
 function fail(reason){
  stop()
  mode=fallback
  publish(reason+' · '+(mode==='stick'?'Stick':'Buttons')+' active')
 }
 function watch(){
  clearTimeout(watchdog)
  if(!pending||!listening||win.document?.hidden)return
  watchdog=setTimeout(()=>fail('No tilt signal'),3000)
 }
 function sample({beta,gamma}){
  if(!listening||win.document?.hidden)return
  if(!Number.isFinite(beta)||!Number.isFinite(gamma)||Math.abs(beta)>180||Math.abs(gamma)>90)return
  const angle=rotation(win)
  if(lastRotation!==angle){reset();lastRotation=angle}
  latest=lean(beta,gamma,angle)
  if(baseline===null)baseline=latest
  onInput?.()
  tilt=axis((latest-baseline)/25,.08)
  if(pending){
   // Some devices send events only when their orientation changes.
   // A still phone after calibration is a valid reading.
   clearTimeout(watchdog)
   pending=false;mode='tilt'
   publish('Tilt ready')
  }
 }
 // Invoke directly from the Tilt button. Never request motion permission at
 // page load. Stay in the previous steering mode until usable samples arrive.
 async function setMode(next){
  if(!['stick','buttons','tilt'].includes(next))return
  if(next==='tilt'&&mode==='tilt'){center();return}
  stop()
  if(next!=='tilt'){
   mode=fallback=next
   publish('')
   return
  }
  const Sensor=win.DeviceOrientationEvent
  if(win.isSecureContext===false)return fail('Tilt needs HTTPS')
  if(!Sensor)return fail('Tilt unavailable')
  const attempt=generation
  pending=true
  try{
   if(typeof Sensor.requestPermission==='function'){
    publish('Allow motion to steer')
    const result=await Sensor.requestPermission()
    if(attempt!==generation)return
    if(result!=='granted')return fail('Motion permission denied')
   }
   publish('Hold steady to center')
   win.addEventListener('deviceorientation',sample)
   listening=true
   watch()
  }catch{
   if(attempt===generation)fail('Motion access blocked')
  }
 }
 function read(dt=1/60){
  if(mode==='stick')return stickX
  if(mode!=='tilt'||win.document?.hidden)return 0
  if(lastRotation!==null&&rotation(win)!==lastRotation)reset()
  const seconds=Number.isFinite(dt)?Math.max(0,Math.min(dt,.15)):0
  smoothed+=(tilt-smoothed)*(1-Math.exp(-seconds*18))
  if(Math.abs(smoothed)<.001&&!tilt)smoothed=0
  return smoothed
 }
 const visibility=()=>{reset();watch()}
 win.addEventListener?.('blur',reset)
 win.document?.addEventListener?.('visibilitychange',visibility)
 return {setMode,center,reset,read,get mode(){return mode},get pending(){return pending},get status(){return status}}
}
