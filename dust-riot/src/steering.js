// Same rack and turn rate for the host and the driver's short local preview.
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
export const axis=(mask,pad)=>pad?clamp(pad.steer||0,-1,1):Number(!!(mask&256))-Number(!!(mask&128))
export function turn(a,target,dt,drift,soft,contact,automatic=false){
 const speed=automatic?(target?9:13):(target&&target*a.steer>=0?22:30)
 a.steer+=(target-a.steer)*Math.min(1,dt*speed)
 const rate=clamp(a.v/10,0,1)*(1.22-.0065*a.v)*(drift?1.42:1)*(1-.22*soft)
 // Keep a brief steering grace on takeoff without restoring tire traction.
 const control=contact?1:automatic?.38:.38+.62*clamp(1-(a.air??.1)/.1,0,1)
 a.yaw=clamp(a.yaw+a.steer*dt*rate*control,-.94,.94)
}

// Only the local guest gets a steering preview. Integrate the unconfirmed
// steering commands over the host pose, bounded to 200 ms. Keep world position,
// velocity and contact on the host timeline, even while a packet is missing.
export function steeringPreview(){
 const history=[]
 let seq=0,confirmed=0,pose=null
 function clear(){history.length=0;pose=null}
 function input(mask,pad,dt){
  if(dt<=0)return seq
  history.push({id:++seq,dt:Math.min(.1,dt),target:axis(mask,pad),drift:!!(mask&4)})
  if(history.length>64)history.shift()
  return seq
 }
 function update(a,t,ack,dt,soft){
  if(Number.isSafeInteger(ack)&&ack>=confirmed&&ack<=seq)confirmed=ack
  if(t<0||a.reboot||a.out||a.done||a.reset>2.9||a.bot||!dt){clear();return}
  while(history.length&&history[0].id<=confirmed)history.shift()
  const p={steer:a.steer,yaw:a.yaw,v:a.v,air:a.air}
  let remaining=.2,first=history.length
  while(first&&remaining>0)remaining-=history[--first].dt
  for(let i=first;i<history.length;i++){
   const h=history[i],span=h.dt+(i===first?Math.min(remaining,0):0)
   const n=Math.max(1,Math.ceil(span*120))
   for(let j=0;j<n;j++)turn(p,h.target,span/n,h.drift,soft,a.air<.065)
  }
  // Ease small timing corrections as the host acknowledges batches of inputs.
  // Reset on hard hits and recoveries instead of dragging the old pose along.
  let yaw=p.yaw
  if(pose&&Math.abs(pose.yaw-yaw)<.27&&!a.hit){
   const next={...pose,v:a.v,air:a.air},h=history.at(-1)
   if(h&&remaining>1e-6)turn(next,h.target,Math.min(dt,.04),h.drift,soft,a.air<.065)
   yaw+=(next.yaw-yaw)*Math.exp(-dt*18)
  }
  pose={steer:p.steer,yaw,roll:a.roll+.06*(p.steer-a.steer)}
 }
 function render(a,draw){
  if(!pose||a.out||a.reboot||a.done)return draw()
  const {steer,yaw,roll}=a
  Object.assign(a,pose)
  try{return draw()}finally{Object.assign(a,{steer,yaw,roll})}
 }
 return {input,update,render,clear}
}
