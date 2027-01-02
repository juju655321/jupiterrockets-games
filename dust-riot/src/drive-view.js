// Local camera only. No camera input enters the physics or network masks.
const limit=(a,l,h)=>Math.max(l,Math.min(h,a))
const turn=2*Math.PI
export function driveView(){
 let angle=0,elev=.17,blend=0,spin=0,home=0,drag=null,left=false,right=false
 function reset(){angle=blend=spin=home=0;elev=.17;drag=null;left=right=false}
 function sweep(){
  if(spin){spin=0;return}
  spin=turn
 }
 function key(code,down){
  if(code==='KeyJ')left=down
  if(code==='KeyL')right=down
 }
 function begin(e){drag={id:e.pointerId,x:e.clientX,y:e.clientY};spin=0}
 function move(e,w,h){
  if(!drag||e.pointerId!==drag.id)return
  angle-=(e.clientX-drag.x)*turn/w
  elev=limit(elev+(e.clientY-drag.y)*1.2/h,-.11,.92)
  drag.x=e.clientX;drag.y=e.clientY
 }
 function end(e){if(drag?.id===e.pointerId)drag=null}
 function sample(dt,pad,aspect){
  // A remapped trigger on axis 2 must never swing the camera.
  const raw=Object.values(pad?.custom||{}).some(b=>b?.axis===2)?0:pad?.g?.axes?.[2]||0
  const stick=Math.sign(raw)*limit((Math.abs(raw)-.21)/.79,0,1)
  const input=Number(right)-Number(left)||stick
  if(input){angle+=input*dt*2.65;spin=0}
  const active=!!(input||drag||spin)
  if(spin){
   const delta=Math.min(spin,dt*turn/6.5)
   angle+=delta;spin-=delta
  }
  if(active)home=0
  else{
   // Take the shorter arc home even after multiple full rotations.
   if(!home){
    angle=Math.atan2(Math.sin(angle),Math.cos(angle))
    home=angle
   }
   const u=limit(blend-dt*2.8,0,1)
   angle=home*u*u*(3-2*u)
   elev+=(.17-elev)*(1-Math.exp(-dt*8))
  }
  blend=limit(blend+(active?3.5:-2.8)*dt,0,1)
  if(!blend&&!active){reset();return null}
  return {angle,elev,dist:6.5*limit(1.38/aspect,1,2.85),live:true,mix:blend*blend*(3-2*blend)}
 }
 return {reset,sweep,key,begin,move,end,sample}
}
