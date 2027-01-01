import * as T from 'three'
import {start,path,slope,height,clamp} from './physics.js'
import {repairBot,hoodHeight} from './repairbot.js'
const {sin,cos,atan,hypot,exp,max,min}=Math
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const V=T.Vector3
import {rover,points} from './rover.js'
function plate(index){
 const part=new T.Group(),[x,z]=points[index]
 part.position.set(x,index===1?1.113:1.138,z);part.rotation.x=index===1?-.173:-.088
 function box(c,w,h,l,x,y,z){
  const m=new T.Mesh(new T.BoxGeometry(w,h,l),new T.MeshStandardMaterial({color:c,metalness:.62,roughness:.38}))
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;part.add(m);return m
 }
 box(0x202127,.271,.028,.222,0,.008,0)
 const lid=box(0x6f7068,.24,.018,.194,0,.032,0)
 const fins=[]
 for(let i=-2;i<=2;i++)fins.push(box(0x101216,.141,.011,.014,0,.047,i*.032))
 for(const x of [-.107,.107])for(const z of [-.079,.079])box(0xd2cbbc,.021,.014,.021,x,.048,z)
 const light=new T.MeshBasicMaterial({color:0xff7015,transparent:true,depthWrite:false})
 const ring=new T.Mesh(new T.RingGeometry(.185,.196,64,1,0,6.28),light)
 ring.rotation.x=-Math.PI/2;ring.position.y=.116;part.add(ring)
 const ember=box(0xffffff,.009,.014,.114,.09,.053,0)
 ember.material=light
 return {part,update(time,n,hot){
  ring.visible=hot&&n<3
  ring.scale.setScalar(1+.056*sin(time*7))
  light.color.setHex(n===3?0x56fddb:hot?0xffb216:0xff3802)
  light.opacity=hot?.88+.12*cos(time*6):.85
  lid.rotation.z=(3-n)*.093;lid.position.y=.032+.008*(3-n)
  lid.material.color.setHex(n===3?0x88b0bc:0x705044)
  fins.forEach((m,i)=>{m.rotation.y=sin(i*4)*(3-n)*.067;m.position.y=.047+.007*(3-n)})
 }}
}
// A bounded stand-alone driving segment. Workshop controls do not write
// race input, garage saves, rematches, clocks or multiplayer state.
export function repairStage(sound){
 const sim=start([{name:'Pilot',model:2},{name:'Ash',model:3},{name:'Juno',model:1},{name:'Mo',model:0}])
 sim.series=3
 const p=sim.list[0],bot=repairBot(),pads=points.map((_,i)=>plate(i)),local=new T.Group()
 local.add(bot.group,...pads.map(a=>a.part))
 const state={loop:0,demo:true,mode:'outside',idx:0,fix:[0,0,0],look:0,turn:0}
 let timer=0,last=-10,hammerTime=-10,deploy=0,walk=0,stepAt=0,stepFrom=0,stepZ=0,swing=-1,arrived=0,offset=0,autoLook=0,wasDone=false
 let finishAt=-1,depart=0
 let pending=0,px=0,pz=0,order=0
 const pilot=rover(state,p,sound)
 const sequence=[0,2,1]
 function reset(demo=true){
  pending=0;timer=sim.t=0;last=hammerTime=-10;swing=-1;deploy=walk=offset=arrived=order=autoLook=0;wasDone=false
  pilot.stop();bot.group.rotation.set(0,0,0)
  Object.assign(state,{crew:false,deployed:false,cheer:0,pilot:false,demo,mode:'outside',idx:0,fix:[0,0,0],look:0,turn:0,loop:state.loop+1,done:false})
  px=-.11;pz=-.675;p.s=38;p.hp=19;p.v=25
  select(0)
 }
 function select(i){
  if(i<0||i>2)return
  pending=0;swing=-1;state.idx=i;stepFrom=px;stepZ=pz;stepAt=timer
  walk=.32+hypot(points[i][0]-.11-px,points[i][1]+.36-pz)*.71
  arrived=timer+walk;state.turn=state.look=0
 }
 function act(key){
  if(key==='demo'){reset(true);return}
  if(key==='restart'){reset(false);return}
  if(key==='standby'){
   reset(false);state.crew=true;state.loop=1;deploy=0
   return
  }
  if(key==='deploy'){
   if(state.demo||state.done)act('standby')
   if(state.crew&&state.deployed){
    state.deployed=false;pending=0;swing=-1;deploy=0
    sound.call?.('home');return
   }
   if(state.pilot){pilot.stop();wasDone=false}
   state.crew=true;state.pilot=false;state.demo=false
   state.mode='outside';state.deployed=true;finishAt=-1
   state.look=state.turn=0;deploy=1
   px=-.13;pz=-.34;bot.group.rotation.y=0
   select(state.fix.findIndex(n=>n<3))
   walk=1.52;arrived=timer+walk;depart=timer
   sound.call?.('out');return
  }
  if(state.crew&&key!=='pilot'&&key!=='drive')return
  if(key==='pilot'){
   if(state.crew&&state.deployed){
    bot.group.rotation.x=0;pilot.init();state.x=px;state.z=pz;state.pilot=true
   }
   state.crew=false;state.deployed=false;bot.group.rotation.x=0
   if(state.demo)reset(false)
   if(!state.pilot)pilot.init()
   pending=0;swing=-1;deploy=1;pilot.stop()
   Object.assign(state,{pilot:true,demo:false,mode:'eyes',look:0,turn:0})
   return
  }
  if(state.pilot){
   if(key==='drive'){pilot.stop();state.mode='drive';bot.group.visible=false}
   else if(key==='camera')state.mode='eyes'
   else if(key==='center')pilot.center()
   else if(key==='strike'&&state.mode==='eyes')pilot.strike()
   return
  }
  // A click is a command, not the instantaneous state of a button.
  // Keep it while the bot is walking or recovering from the last hit.
  if(key==='strike'||key==='repair'){
   if(state.demo&&state.done)reset(false)
   if(state.demo||state.mode==='drive')state.mode='eyes'
   state.demo=false
   if(state.fix[state.idx]===3){
    const next=state.fix.findIndex(n=>n<3)
    if(next<0)return
    select(next)
   }
   pending=min(3-state.fix[state.idx],key==='repair'?3:pending+1)
   return
  }
  if(key==='drive'){if(state.crew){state.pilot=true;pilot.init();pilot.stop();deploy=1;bot.group.rotation.x=0;bot.group.visible=false}state.crew=false;state.deployed=false;pending=0;state.demo=false;state.mode='drive';state.look=state.turn=0;return}
  const wasDemo=state.demo
  state.demo=false
  if(state.mode==='drive'){state.mode='eyes';return}
  if(wasDemo&&key!=='camera')state.mode='eyes'
  if(key==='camera')state.mode=state.mode==='outside'?'eyes':'outside'
  if(key==='left'||key==='right')select((state.idx+(key==='left'?2:1))%3)
  if(typeof key==='number'&&state.idx!==key)select(key)
 }
 reset()
 function update(dt,input={}){
  timer+=dt;sim.t=timer
  if(p.s>=938){
   if(state.demo||state.done&&!state.pilot&&!state.crew)reset(state.demo)
   else {p.s=38;state.loop++}
   state.wrapped=true
  }else state.wrapped=false
  if(state.demo){
   state.mode=timer>15?'drive':timer>10.25?'outside':timer>4.1?'eyes':'outside'
   autoLook=ease((timer-4.15)/.6)*(1-ease((timer-5.25)/.6))
   if(order===0&&timer>5.72||order===1&&timer>8.64){order++;select(sequence[order])}
  }else autoLook=0
  const drive=state.mode==='drive'
  let stride=0
  if(state.pilot){
   if(!drive)stride=pilot.walk(dt,input,timer,bot)
  }else{
  const crew=state.crew&&state.deployed
  if(crew&&!state.done&&state.fix[state.idx]===3&&timer-last>.52){
   select(state.fix.findIndex(n=>n<3));walk=1.06;arrived=timer+walk
   sound.call?.('move')
  }
  state.look+=((state.crew?0:input.look||autoLook||0)-state.look)*(1-exp(-dt*9))
  state.turn+=((state.crew?0:input.turn||0)-state.turn)*(1-exp(-dt*8))
  deploy=clamp(deploy+(drive?-dt:dt)*1.38,0,1)
  const target=points[state.idx],progress=clamp((timer-stepAt)/walk,0,1),u=ease(progress)
  px=stepFrom+(target[0]-.038-stepFrom)*u
  pz=stepZ+(target[1]+.36-stepZ)*u
  const active=(!state.crew||crew)&&!drive&&u===1&&deploy>=1&&state.look<.38&&Math.abs(state.turn)<.55
  const hitting=crew?timer>arrived+.24:state.demo?timer>1.79&&timer>arrived+.24:input.hit||pending>0
  if(!active)swing=-1
  if(active&&hitting&&timer-last>(crew?.62:.354)&&state.fix[state.idx]<3&&swing<0)swing=timer
  if(swing>=0&&timer-swing>=.127){
   swing=-1
   hammerTime=last=timer;sound.hammer()
   pending=max(0,pending-1);state.fix[state.idx]++
   p.hp=min(100,p.hp+9)
   if(state.fix[state.idx]===3)sound.success()
   if(p.hp===100){wasDone=true;finishAt=timer}
  }
  const hit=swing>=0?.88*ease((timer-swing)/.127):1-ease((timer-hammerTime)/.276)
  state.busy=pending>0||swing>=0;state.hit=hit;state.done=wasDone;state.moving=u<1||deploy<1;state.label=target[2]
  stride=state.moving?1:0
  const d=ease(deploy)
  const z=-.31+(pz+.31)*d
  const eyes=state.mode==='eyes'&&deploy>.8
  // Preserve the calibrated visor height and the strike arc in first person.
  const scoop=.102*(1-ease((Math.abs(px)-.26)/.13))*(1-ease((-z-1.03)/.22))
  const y=eyes?1.133+.063*(z+1.5)+scoop+.012*stride*sin(24*timer):hoodHeight(px*d,z)
  bot.group.position.set(px*d,y,z)
  state.travel=progress
  state.cheer=crew&&state.done?ease((timer-finishAt-.28)*3)*(1-ease((timer-finishAt-1.72)*2)):0
  // Keep the chassis frame level. Only the sprung body sways over the feet.
  bot.group.rotation.set(0,0,0)
  if(state.crew&&!crew)stride=0
  bot.group.visible=deploy>.015&&(!state.crew||crew)
  bot.group.scale.setScalar(max(.01,d))
  bot.update(timer,hit,eyes,stride,state.cheer,{
   progress,dx:target[0]-.038-stepFrom,dz:target[1]+.36-stepZ
  })
  }
  pads.forEach((a,i)=>a.update(timer,state.fix[i],i===(state.pilot?state.target:state.idx)))
  state.speed=p.v;state.time=timer
  if(drive&&!state.demo){
   offset=clamp(offset+(input.steer||0)*dt*7,-6.3,6.3)
   p.v=clamp(p.v+(input.gas?10:input.brake?-14:0)*dt,12,39)
  }else{
   offset*=exp(-dt*1.5)
   p.v+=(25+2*sin(timer*.85)-p.v)*(1-exp(-dt*1.5))
  }
  p.s+=dt*p.v;state.distance=min(900,p.s-38)
  const lapTime=timer%36,lanes=[offset,-4.8,4.8,-4.4],leads=[0,-35+lapTime*6,46-lapTime*4,28+lapTime*2]
  for(const a of sim.list){
   const i=a.i
   a.s=p.s+leads[i]
   if(i)a.v=p.v+[0,6,-4,2][i]
   a.x=path(a.s)+lanes[i]+(i?.36*sin(timer+i):0)
   a.y=height(a.x,a.s);a.yaw=atan(slope(a.s))+(i||!drive?0:(input.steer||0)*.113)
   a.pitch=atan((height(a.x,a.s+1)-height(a.x,a.s-1))*.5)
   a.roll=atan((height(a.x+.9,a.s)-height(a.x-.9,a.s))*.556)
   a.vx=a.v*sin(a.yaw);a.steer=clamp(slope(a.s+6)-slope(a.s-6),-.5,.5)
  }
  sound.update(p.v,stride*(drive?0:1))
 }
 const pos=new V(),aim=new V(),probe=new V()
 function view(cam,to,group){
  const shell=group.children[0]
  if(local.parent!==shell)shell.add(local)
  shell.updateWorldMatrix(true,true)
  const eyes=state.mode==='eyes'&&deploy>.8
  if(eyes){
   const v=bot.group.position
   if(state.pilot){
    const a=sin(state.yaw),b=cos(state.yaw),c=cos(state.pitch)
    pos.set(v.x-.065*a,v.y+.51,v.z+.065*b)
    aim.set(pos.x+a*c,pos.y-sin(state.pitch),pos.z-b*c)
   }else{
   pos.set(v.x,v.y+.51+.004*sin(timer*19),v.z+.065)
   aim.set(v.x+.032+.6*state.turn,v.y+.113+.455*state.look,v.z-.382)
   }
   cam.fov=70;cam.near=.026
  }else if(state.crew){
   const focus=state.deployed?ease((timer-depart)/1.37):0
   const v=bot.group.position
   const away=max(0,.94-cam.aspect)*1.85
   const x=v.x*focus,z=-1.06+(v.z+1.1)*focus
   pos.set(x-1.43+.38*focus+.15*sin(timer*.71),2.39-.37*focus+away*.39,z-3.18+1.40*focus-away)
   aim.set(x*.89,1.43+focus*.023,z-.062)
   cam.fov=35+away*7;cam.near=.056
  }else if(state.mode==='drive'){
   pos.set(0,3.54,7.4);aim.set(0,1.16,-7.8);cam.fov=57;cam.near=.14
  }else{
   const wide=state.demo?1-ease((timer-.22)/2.04)+ease((timer-12.1)/2.6):.105
   const a=sin(timer*.43)*.27
   pos.set(-1.71-1.7*wide+a,2.03+.58*wide,-3.33-2.72*wide)
   aim.set(-.075,1.395-.32*wide,-1.03+.96*wide);cam.fov=37;cam.near=.074
  }
  cam.position.copy(shell.localToWorld(pos));to.copy(shell.localToWorld(aim))
  cam.lookAt(to);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  state.marks=pads.map(({part})=>{
   probe.set(0,.104,0);part.localToWorld(probe).project(cam)
   return [(1+probe.x)*50,(1-probe.y)*50,probe.z]
  })
 }
 return {sim,p,state,view,update,act,bot}
}
