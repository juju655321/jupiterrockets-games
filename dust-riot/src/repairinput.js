// Gamepad API standard layout. Refer to positions, since Pro 2 legends
// and the logical button names differ across Bluetooth modes.
export function controller(){
 let previous=[],lastID
 const axis=x=>Math.sign(x||0)*Math.min(1,Math.max(0,(Math.abs(x||0)-.15)/.85))
 return (pads,s,command)=>{
  const live=Array.from(pads||[]).filter(p=>p?.connected)
  const pad=live.find(p=>/8bitdo|pro 2/i.test(p.id))||live[0]
  const id=pad&&pad.index+' '+pad.id
  if(lastID!==id)previous=[]
  lastID=id
  const b=Array.from(pad?.buttons||[],k=>k.pressed||k.value>.52)
  const pressed=i=>b[i]&&!previous[i]
  const x=axis(pad?.axes[0]),y=axis(pad?.axes[1]),pan=axis(pad?.axes[2]),tilt=axis(pad?.axes[3])
  const dx=b[14]?-1:b[15]?1:x,dy=b[12]?-1:b[13]?1:y
  if(pressed(4))command('deploy')
  else if(pressed(9))command('pilot')
  else if(s.crew){
   if(pressed(0))command(s.done?'standby':'deploy')
   if(pressed(1))command('cycle')
  }
  else if(pressed(1))command('cycle')
  else if(s.pilot){
   if(pressed(11)||pressed(3))command('center')
   if(s.mode==='eyes'&&(pressed(0)||pressed(7)))command('strike')
  }else{
   if(pressed(3))command('camera')
   if(pressed(0))command('strike')
   if(s.mode!=='drive'){
    b[17]=dx<-.65;b[18]=dx>.65
    if(pressed(17))command('left')
    if(pressed(18))command('right')
   }
  }
  previous=b
  return {connected:!!pad,dx,dy,pan,tilt,gas:b[7],brake:b[6],hit:b[0],up:b[12]}
 }
}

export function touchControls($,s,begin,params){
 const choices=['swipe','twin','lefty']
 const body=document.body
 let selected=params.get('layout'),swipe
 const enabled=params.has('layout')||navigator.maxTouchPoints>0||globalThis.matchMedia?.('(pointer:coarse)').matches
 if(!selected)try{selected=localStorage.getItem('dust.repair.layout')}catch{}
 if(!choices.includes(selected))selected='swipe'
 const axes={dx:0,dy:0,pan:0,tilt:0}
 const clear=[]
 function reset(){for(const fn of clear)fn();swipe=null}
 for(const [id,x,y] of [['walk','dx','dy'],['aim','pan','tilt']]){
  const el=$(id),nub=el.firstElementChild
  let pid
  function release(){
   pid=null;axes[x]=axes[y]=0;nub.style.transform=''
  }
  clear.push(release)
  function move(e){
   if(pid!==e.pointerId)return
   const r=el.getBoundingClientRect(),radius=r.width*.36
   const u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2
   const scale=radius/Math.max(radius,Math.hypot(u,v))
   axes[x]=u*scale/radius;axes[y]=v*scale/radius
   nub.style.transform='translate('+u*scale+'px,'+v*scale+'px)'
  }
  el.onpointerdown=e=>{
   if(pid!=null)return
   e.preventDefault();begin();pid=e.pointerId;el.setPointerCapture?.(pid);move(e)
  }
  el.onpointermove=move
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId===pid)release()}
 }
 const road=$('road')
 road.onpointerdown=e=>{
  if(!s.pilot||s.mode==='drive'||swipe||selected==='twin'&&enabled)return
  begin();swipe={id:e.pointerId,x:e.clientX,y:e.clientY}
  road.setPointerCapture?.(e.pointerId)
 }
 road.onpointermove=e=>{
  if(swipe?.id!==e.pointerId)return
  const k=2.65/Math.min(innerWidth,innerHeight)
  s.yaw+=(e.clientX-swipe.x)*k
  s.pitch=Math.min(1.36,Math.max(-.26,s.pitch+(e.clientY-swipe.y)*k))
  swipe.x=e.clientX;swipe.y=e.clientY
 }
 road.onpointerup=road.onpointercancel=road.onlostpointercapture=e=>{if(swipe?.id===e.pointerId)swipe=null}
 function setLayout(){
  reset()
  body.dataset.layout=selected
  $('layout').textContent='Layout · '+({swipe:'Swipe',twin:'Twin',lefty:'Lefty'})[selected]
 }
 $('layout').onclick=()=>{
  selected=choices[(choices.indexOf(selected)+1)%3];setLayout()
  try{localStorage.setItem('dust.repair.layout',selected)}catch{}
 }
 setLayout()
 let last=''
 function refresh(){
  const state=s.pilot?s.mode:'guided'
  if(last===state)return
  reset();last=state
  body.classList.toggle('manual',s.pilot)
  body.classList.toggle('driving',state==='drive')
  body.classList.toggle('phone',!!(enabled&&s.pilot))
  $('walk').lastElementChild.textContent=state==='drive'?'Steer / gas':'Move'
 }
 return {axes,refresh,reset,enabled,get layout(){return selected}}
}
