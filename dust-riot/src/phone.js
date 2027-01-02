import {phoneInput} from './phone-input.js'

const names={stick:'Thumbstick',tilt:'Tilt',buttons:'Buttons'}
const how={
 stick:'Drag the stick left or right. Move farther for tighter turns. Release to straighten.',
 tilt:'Turn your phone like a steering wheel. Hold it level and tap Center to reset straight ahead.',
 buttons:'Hold a direction to steer. Tap for small corrections and release to straighten.'
}
const art={
 stick:'<circle cx="16" cy="16" r="13"/><path d="M9 17l7-7"/><circle cx="19" cy="13" r="6" fill="currentColor"/>',
 tilt:'<rect x="5" y="9" width="22" height="14" rx="3" transform="rotate(-20 16 16)"/><path d="M4 9a14 14 0 0 1 14-7M28 23a14 14 0 0 1-14 7"/>',
 buttons:'<rect x="1" y="9" width="13" height="14" rx="3"/><rect x="18" y="9" width="13" height="14" rx="3"/><path d="M9 13l-3 3 3 3m14-6 3 3-3 3"/>'
}
const limits=n=>Math.max(-1,Math.min(1,n))
export function phoneControls($,pad,notice,onInput){
 const tray=$('touchRace'),tool=$('steerTool'),needle=$('tiltNeedle')
 const enabled=new URLSearchParams(location.search).get('touch')==='1'||matchMedia('(pointer: coarse)').matches||
  (navigator.maxTouchPoints>0&&matchMedia('(any-pointer: coarse) and (max-width: 1200px)').matches)
 const active=()=>enabled&&!pad.g
 tool.hidden=!enabled
 document.body.classList.toggle('phoneUI',enabled)
 let gain=1,modeBefore='stick'
 const save=(k,v)=>{try{localStorage.setItem('dust.phone.'+k,String(v))}catch{}}
 try{
  const n=Number(localStorage.getItem('dust.phone.gain'))
  if(n>=.65&&n<=1.5)gain=n
  if(localStorage.getItem('dust.phone.layout')==='buttons')modeBefore='buttons'
 }catch{}
 function refresh(mode,status){
  tray.dataset.mode=mode
  tool.title='Steering · '+names[mode]
  if(mode!=='tilt')save('layout',mode)
  if(!$('driveSettings')){
   if(status&&status!=='Tilt ready'&&enabled)notice(status)
   return
  }
  for(const k in names)$('steer-'+k).setAttribute('aria-pressed',String(mode===k))
  $('steer-tilt').disabled=input.pending
  $('wheelHint').textContent=how[mode]
  $('motionStatus').textContent=status||'Auto gas · Hold Brake to slow down'
  $('calibration').hidden=mode!=='tilt'
  $('response').hidden=mode==='buttons'
 }
 const input=phoneInput({stick:$('phoneStick'),knob:$('phoneKnob'),onChange:refresh,onInput})
 if(enabled)input.setMode(modeBefore)
 $('centerTilt').onclick=()=>input.center()
 function sample(dt){
  const steer=limits(gain*input.read(dt))
  if(input.mode==='tilt')needle.style.left=(50+steer*45)+'%'
  return steer
 }
 function options(show,close,back,racing,online){
  show(`<div id="driveSettings">
   <h3><em></em>Steering</h3>
   <div id="steerChoice" role="group" aria-label="Steering mode">${Object.keys(names).map(k=>'<button id="steer-'+k+'"><svg viewBox="0 0 32 32" aria-hidden="true">'+art[k]+'</svg>'+names[k]+'</button>').join('')}</div>
   <p id="wheelHint"></p>
   <div id="calibration" hidden><div id="testWheel"><i></i><b id="tiltTest"></b></div><button id="zeroTilt">Center</button></div>
   <label id="response" for="phoneGain">Sensitivity <output id="gainText"></output><input type="range" min="65" max="150" step="5" id="phoneGain" value="${Math.round(gain*100)}"></label>
   <div id="motionStatus" role="status"></div>
   <button class="big primary" id="steerDone">${racing?'Back to race':'Done'}</button>
   <p class="steerNote">${online?'The race continues while you adjust steering.':pad.g?'Controller connected. Touch steering returns when you disconnect it.':'Tilt uses motion sensors on this device. Sensor readings stay on your phone.'}</p>
  </div>`,back)
  for(const k in names)$('steer-'+k).onclick=()=>input.setMode(k)
  $('zeroTilt').onclick=()=>input.center()
  $('steerDone').onclick=close
  $('gainText').textContent=Math.round(gain*100)+'%'
  $('phoneGain').oninput=e=>{
   gain=Number(e.target.value)/100
   $('gainText').textContent=e.target.value+'%'
   save('gain',gain)
  }
  refresh(input.mode,input.status)
 }
 function meter(){
  const t=$('tiltTest')
  if(t&&input.mode==='tilt')t.style.left=(50+sample(1/60)*46)+'%'
 }
 function combine(keys,dt){
  if(!active()||tray.hidden||input.mode==='buttons'||(keys&384))return pad.combine(keys)
  const brake=Number(!!(keys&2))
  return [keys,{steer:sample(dt),gas:1-brake,brake}]
 }
 return {active,enabled,get mode(){return input.mode},options,meter,combine,reset(){if(input.mode!=='tilt')input.reset()}}
}
