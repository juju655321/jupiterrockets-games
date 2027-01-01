import {clamp} from './physics.js'
const {sin,cos,hypot,abs,min,max}=Math
export const points=[[-.448,-1.48,'Left intake'],[0,-1.759,'Nose plate'],[.448,-1.48,'Right intake']]
// Height along the Atlas, sampled in the moving body frame.
const profile=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.20]]
function deck(x,z){
 const i=profile.findIndex(a=>a[0]>=z)
 const [a,b]=profile[i-1],[c,d]=profile[i]
 const scoop=clamp((.39-abs(x))*10,0,1)*clamp(min(-.42-z,z+1.24)*6,0,1)
 return b+(z-a)/(c-a)*(d-b)+.102*scoop+.1*max(0,1-abs(z-.11)*6)
}
export function rover(s,p,sound){
 let age=1,queued=0
 function center(){s.yaw=0;s.pitch=.724}
 function init(){
  center()
  Object.assign(s,{x:-.486,z:-1.12,feedback:'',notice:0,target:0})
 }
 function stop(){age=1;queued=0;s.hit=0;s.busy=false}
 function strike(){if(!s.done)queued=min(2,queued+1)}
 function walk(dt,input,time,bot){
  s.yaw+=(input.pan||0)*dt*2.55
  s.pitch=clamp(s.pitch+(input.tilt||0)*dt*1.76,-.26,1.36)
  const a=sin(s.yaw),b=cos(s.yaw),u=input.dx||0,v=input.dy||0
  const step=.78*dt/max(1,hypot(u,v))
  const z=clamp(s.z+step*(a*u+b*v),-1.66,1.52)
  const width=.58-.16*clamp(min(z+.44,1.53-z)*3,0,1)
  const x=clamp(s.x+step*(b*u-a*v),-width,width)
  const stride=min(1,hypot(x-s.x,z-s.z)/step)
  s.x=x;s.z=z;s.moving=stride>.03;s.notice-=dt
  const hx=x+a*.364+b*.038,hz=z-b*.364+a*.038
  let dist=Infinity
  for(const [i,[tx,tz]] of points.entries()){
   const d=hypot(tx-hx,tz-hz)
   if(s.fix[i]<3&&d<dist){dist=d;s.idx=i}
  }
  s.target=dist<=.198&&s.pitch>.32?s.idx:-1
  s.label=points[s.idx][2]
  s.range=dist
  if(age>=.33&&queued){age=0;queued--}
  if(age<.12&&age+dt>=.12){
   sound.hammer()
   s.notice=.48
   if(s.target>=0){
    p.hp=min(100,p.hp+9)
    s.fix[s.idx]++;s.done=p.hp===100
    s.feedback='+9 armor'
    if(s.fix[s.idx]===3){sound.success();s.feedback=s.label+' repaired'}
    if(s.done)queued=0
   }else s.feedback=s.pitch<=.32?'Look down':'Miss • move closer'
  }
  age+=dt
  s.hit=age<.12?age/.12:max(0,1-(age-.12)/.21)
  s.busy=age<.33||queued>0
  s.bob=.011*stride*sin(24*time)+.003*sin(time*19)
  bot.group.position.set(x,deck(x,z)+s.bob,z)
  bot.group.rotation.y=-s.yaw
  bot.group.scale.setScalar(1);bot.group.visible=true
  bot.update(time,s.hit,true,stride)
  return stride
 }
 return {init,stop,center,strike,walk}
}
