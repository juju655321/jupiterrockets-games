import {beachGrip} from './tide.js'
import {roads} from './roadside.js'
import {axis,turn} from './steering.js'
import {weapon,capacity,discharge,collectFury,gunDamage,tier,ROCKET_TIME} from './weapons.js'
import {syncArmor,serviceAt} from './service.js'
import {deck} from './deck.js'
import {makeGrid} from './series.js'
import {kits} from './suspension.js'
export const cars=[
 {name:'Outlaw',role:'All-rounder',color:0xff6712,top:60,acc:15.4,grip:6.1,mass:1},
 {name:'Viper',role:'Agility',color:0x03d6ea,top:58.5,acc:16.5,grip:8,mass:.84},
 {name:'Brute',role:'Heavy armor',color:0xc3cbd1,top:56.5,acc:14.5,grip:6.7,mass:1.6},
 {name:'Blaze',role:'Top speed',color:0xf82227,top:65,acc:14.1,grip:5.2,mass:.94},
 {name:'Specter',role:'Acceleration',color:0xb643f2,top:59,acc:18.5,grip:5.7,mass:.88}
]
export const grids=makeGrid(cars)
export const LENGTH=12000,zones=['Red Basin','Knife Ridge','Salt Flats','The Narrows','Star Dunes','Sunset Run']
export const {sin,cos,abs,atan,exp,max,min}=Math,clamp=(v,a,b)=>max(a,min(v,b)),zone=s=>clamp(Math.floor(s/2000),0,5)
function smooth(x){x=clamp(x,0,1);return x*x*(3-2*x)}
export const flat=s=>smooth(min((s-3920)/260,(6110-s)/260))
export const width=s=>9.64+.55*sin(s/131)+.32*sin(s/64)+flat(s)*1.2-.79*smooth(min((s-6000)/250,(8050-s)/240))

// Survey stations [course distance, lateral offset], in metres.
// Hermite tangents share one heading at each join. The broad straights are
// deliberate opportunities to shoot and overtake between the S turns.
const stations=[
 [0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2000,25],
 [2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],
 [4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],
 [6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],
 [8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],
 [10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12000,0]
]
const route=new Float32Array(LENGTH+1)
function tangent(i){
 if(!i||i===stations.length-1)return 0
 const [s,x]=stations[i],[s0,x0]=stations[i-1],[s1,x1]=stations[i+1]
 const a=(x-x0)/(s-s0),b=(x1-x)/(s1-s)
 return a*b<=0?0:2*a*b/(a+b)
}
for(let i=1;i<stations.length;i++){
 const [lo,a]=stations[i-1],[hi,b]=stations[i],l=hi-lo,m0=tangent(i-1)*l,m1=tangent(i)*l
 for(let s=lo;s<=hi;s++){
  const t=(s-lo)/l
  route[s]=a+(b-a)*smooth(t)+t*(1-t)*(m0*(1-t)-m1*t)
 }
}
export function path(s){
 if(s<=0||s>=LENGTH)return 0
 let i=Math.floor(s);return route[i]+(s-i)*(route[i+1]-route[i])
}
export const slope=s=>(path(s+2)-path(s-2))*.25
export const ridges=[
 [130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],
 [2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],
 [4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],
 [6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],
 [8000,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],
 [10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]
]
// One approach choice per jump. The same object may be collected by
// different cars. The cursor records only an individual driver's progress.
const kinds=['tires','wreck','barrel','nitro','repair','shield','fury','bomb','emp','smoke']
export const objects=[]
function place(s,lane,kind){objects.push({s,x:path(s)+lane,kind})}
place(65,-2.65,'nitro')
place(65,2.65,'shield')
for(let i=0;i<ridges.length;i++){
 const [s]=ridges[i],side=i%2?1:-1
 const next=ridges[i+1]?.[0]??LENGTH
 const d=next-s
 // A driver without enough speed to clear the debris has an open shoulder.
 const launch=i===0?-2.65:i%4===2?0:side*2.45
 place(s+25,launch,kinds[i%3])
 if(i%4===2)place(s+25,-4.3*side,'tires')
 if(d>235){
  const m=s+Math.floor(d*.52)
  const lane=side*(i%3===0?3.1:1.8)
  place(m,-lane,kinds[(i+1)%3])
  place(m,lane,kinds[3+[2,3,1,0,1,3][i%6]])
 }
 if(i+1<ridges.length&&d>270){
  place(next-76,-side*(i%4===1?.25:2.8),kinds[3+[0,2,1,3,2,0][i%6]])
 }
}
// Shoulder drums leave the centre line open. Each race owns its spent set.
for(let i=0;i<62;i++){
 const s=94+191*i
 if(objects.every(o=>abs(o.s-s)>14)&&ridges.every(r=>abs(r[0]-s)>22))
  place(s,(i%2?1:-1)*(i?5.65:4.8),'barrel')
}
// Each driver gets one chance at each crate, including in friend rooms.
for(let i=0;i<70;i++){
 const s=42+i*171
 for(const offset of [0,23,-23,45,-45]){
  const n=s+offset
  if(objects.some(o=>abs(o.s-n)<14)||ridges.some(r=>n>=r[0]-13&&n<r[0]+48))continue
  place(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,['bomb','emp','smoke'][i%3])
  break
 }
}
// A pair of early Fury gates teaches the two upgrades. Fill the long gaps
// between existing orange crates without placing one in the landing zone.
place(87,-1.2,'fury')
place(245,0,'fury')
const gates=objects.filter(o=>o.kind==='fury').map(o=>o.s).sort((a,b)=>a-b)
for(let i=1;i<gates.length;i++){
 const mid=Math.round((gates[i]+gates[i-1])/2)
 if(gates[i]-gates[i-1]<500)continue
 for(const offset of [0,-40,40,-80,80,-120,120]){
  const s=mid+offset
  if(objects.some(o=>abs(o.s-s)<18)||ridges.some(r=>s>=r[0]-15&&s<r[0]+70))continue
  place(s,0,'fury')
  break
 }
}
objects.sort((a,b)=>a.s-b.s).forEach((o,i)=>{o.id=i})
const lips=new Float32Array(LENGTH+1)
for(let [s,h,w] of ridges)for(let j=-w;j<=w;j++)lips[s+j]=h*.5*(1+cos(j*Math.PI/w))
export function altitude(s){
 let i=Math.floor(s),lip=s>0&&s<LENGTH?lips[i]+(s-i)*(lips[i+1]-lips[i]):0
 return lip+(1-flat(s))*(3.5*sin(s*.011)+1.3*sin(s*.023)+.28*sin(s*.047))+.19*sin(s*.031)
}
// One height field for tires, roost, shadows and the rendered dunes. The
// shoulder rolls into the wind-carved ridges, then into open desert beyond
// the valley. The outer blend ends flat, without a wall or invisible fence.
let coast=false
// One active height field is shared between the course, wheels and camera.
export function setStage(sim,beach){
 coast=sim.beach=!!beach
 sim.throws=[];sim.launched=0
 for(const a of sim.list)a.y=height(a.x,a.s)
 return sim
}
export function height(x,s){
 const q=x-path(s),d=abs(q)
 if(coast){
  if(q>=0)return -min(.99,q*.055)
  const foothills=smooth((d-18)/66)
  return min(42,d)*.055+smooth(d/12)*(.07*sin(s*.29+x*.43)+.05*sin(s*.087-x*.63))+
   foothills*(14+5*sin(x*.103+s*.037)+7*cos(s*.057-x*.046)+1.8*sin(x*.53+s*.07))
 }
 if(d>=240)return 0
 const f=1-flat(s)
 let sand=0
 if(d<84){
  sand=altitude(s)+f*(q*.019*sin(s*.026)+.067*sin(s*.095+x*.22)+.028*cos(s*.159-x*.16))
  const k=smooth((d-width(s)+1.1)/51)
  if(k)sand+=k*(13+8*sin(s/48+x/26)+3*sin(x/11+s/17)+6*cos(s/77-x/25))*(.4+.6*f)
  if(d<=20)return sand
 }
 const a=.019*x+.012*s+.44*sin(.024*s-.013*x)+.15*sin(.038*x+.017*s)-1.22
 const b=.021*x-.028*s+.29*cos(s*.052+x*.017)
 const crossWind=.058*x-.019*s+.81*sin(.018*x+.027*s)
 const wave=sin(a+.24*cos(2*a)+.065*sin(crossWind))
 const ridge=1.17-1.155*Math.sqrt(wave*wave+.025)
 const flank=sin(crossWind*.73+sin(a)*1.23)
 const spur=1.1-1.09*Math.sqrt(flank*flank+.018)
 const far=1.7+(.09+.91*f)*(ridge*(16.8+6.5*cos(b))+5.2*sin(b*.73)+
   2.3*sin(.041*x+.023*s)+spur*(2.3+2.8*ridge))
 if(d<84)return sand+smooth((d-20)/64)*(far-sand)
 return far*(1-smooth((d-120)/120))
}
const names=['Rook','Indigo','Knox','Jett','Mako','Ember','Ash','Cruz','Echo','Rex']
export function racer(i,driver={},test=false){
 const model=driver.model??(i%5)
 const s=test?48:Math.floor(i/2)*7, x=test?0:(i%2?2.65:-2.65)
 return {i,name:driver.name||names[i],model,bot:!driver.name,x,s,y:height(x,s),v:test?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:capacity({model}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}
}
export function start(players=[],test=false){
 coast=false
 const count=test?1:clamp(players.length,2,10)
 let list=Array.from({length:count},(_,i)=>racer(i,players[i],test))
 if(count===2&&list[1].bot&&list[0].model===1)list[1].model=0
 return setStage({t:test?0:-3.2,test,list,spent:[]},false)
}
// Fill unoccupied grid slots with AI. An optional seed reproduces AI choices
// for testing. Gameplay after launch uses no external random state.
const CUT=1000
export function royale(model=0,players=[],seed){
 if(typeof players==='number'){seed=players;players=[]}
 seed??=Math.floor(Math.random()*4294967296)
 const humans=players.length?players.slice(0,10):[{name:'You',model}]
 const sim=start(Array.from({length:10},(_,i)=>humans[i]||{}))
 Object.assign(sim,{royale:true,seed:seed>>>0,nextCut:CUT,lastCut:null})
 let state=sim.seed
 function sample(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 const grid=[4,5,6,7,2,3,0,1,8,9]
 const models=sim.list.map(a=>a.model)
 for(let i=9;i>humans.length;i--){
  const j=humans.length+Math.floor(sample()*(i-humans.length+1))
  const swap=models[i];models[i]=models[j];models[j]=swap
 }
 const field={alive:10}
 for(let a of sim.list){
  const slot=grid[a.i]
  a.s=Math.floor(slot/2)*9
  a.y=height(a.x,a.s);a.lives=1;a.shield=5;a.field=field
  a.model=models[a.i];a.ammo=capacity(a)
  // Prepare a fallback AI profile for a disconnected human too.
  a.line=(slot%2?1:-1)*(1.6+sample()*3.8)
  a.pace=43+sample()*11
  a.phase=sample()*Math.PI*2
 }
 return sim
}
function retire(a,t){
 a.out=max(.001,t);a.hp=a.lives=a.v=a.vx=a.vy=a.boost=a.fury=a.nitro=a.shield=0
 a.field.alive--
}
function checkpoint(sim){
 let leader=null,last=null
 for(let a of sim.list)if(!a.out){
  if(!leader||a.s>leader.s)leader=a
  if(!last||a.s<=last.s)last=a
 }
 if(leader!==last&&leader.s>=sim.nextCut){
  sim.lastCut={name:last.name,i:last.i,t:sim.t,s:sim.nextCut}
  last.cut=true;retire(last,sim.t)
  sim.nextCut+=CUT
 }
}
function event(a,code){a.event=code;a.flash=1.3}
function damage(sim,a,b,amount,side,code=0,offset=-side){
 if(b.field?.alive===1||b.shield>0||(code===-1&&b.gunLock>0)||b.reboot>0||b.done||b.out)return
 const speed=b.v,lateral=b.vx
 const f=1/Math.sqrt(cars[b.model].mass)
 b.hp=max(0,b.hp-Math.round(amount*f));b.hit=.46;if(code!==-1)b.shield=b.field?1.8:.96
 const bay=serviceAt(sim,b.i)
 if(bay)syncArmor(bay,b.hp,offset)
 if(code===-1){
  b.hit=.17
  if(a.bot)b.shield=b.field?.78:1.35
  else b.gunLock=tier(a)===3?.18:.27
 }else if(code)event(b,code)
 if(code!==8&&code!==9&&code!==-1){
  b.vx+=side*7*f
  b.v*=1-(a ? .105 : .22)*f
 }
 if(!b.hp){
  b.wreck++;b.launchV=speed;b.launchX=lateral
  if(a&&a!==b)a.kos++
  b.slot=b.ttl=b.jam=0;b.lives--;b.v*=.38;b.shield=6;b.nitro=0;b.fury=0;b.boost=0
  if(b.lives)b.reboot=2.25
  else if(b.field)retire(b,b.raceTime)
  else{b.out=max(.001,b.raceTime);b.v=b.vx=b.vy=0}
 }
}
function ignite(sim,o,shooter){
 if(sim.spent.includes(o.id))return
 sim.spent.push(o.id)
 const y=height(o.x,o.s)
 for(const b of sim.list){
  const d=Math.hypot(b.x-o.x,b.s-o.s,(b.y-y)*1.6)
  if(d<7)damage(sim,shooter,b,d<2.2?23:17*(1-(d-2.2)/4.8)+3,b.x>=o.x?.55:-.55,3,o.x-b.x)
 }
}
function interact(a,sim){
 while(a.cursor<objects.length&&objects[a.cursor].s<=a.s){
  const o=objects[a.cursor++],code=kinds.indexOf(o.kind)+1
  if(a.reboot||a.out||abs(o.x-a.x)>(code<4?2.03:2.1))continue
  const gap=a.y-height(a.x,a.s)
  if(code===3){
   if(gap<1.12)ignite(sim,o,null)
  }else if(code<=2){
   if(gap<1.12){
    const direct=code===2&&abs(o.x-a.x)<1.12
    const impact=direct&&a.v>72?140:(code===2?18:11)+max(0,a.v-48)*(direct?.67:.21)
    damage(sim,null,a,impact,a.x>=o.x?.55:-.55,code,o.x-a.x)
   }
  }else if(gap<1.9){
   if(code>=8){
    if(a.slot||sim.t-a.useT<.81)continue
    a.slot=code-7;a.ttl=7;event(a,code+3);continue
   }
   event(a,code)
   if(code===4){a.charge=100;a.nitro=4}
   if(code===5){
    a.hp=min(100,a.hp+50)
    const bay=serviceAt(sim,a.i)
    if(bay)syncArmor(bay,a.hp)
   }
   if(code===6)a.shield=8
   if(code===7)collectFury(a)
  }
 }
}
// Smoke breaks assisted targeting on both sides without taking the wheel
// away from a blinded player. Only the host decides if the line is clear.
function screened(sim,a,b){
 for(const u of sim.list){
  if(sim.t-u.fogT>4||u.fs<a.s-3||u.fs>b.s+2)continue
  const f=clamp((u.fs-a.s)/(b.s-a.s),0,1)
  if(abs(a.x+(b.x-a.x)*f-u.fx)<5.2)return true
 }
 return false
}
function deploy(sim,a){
 a.use++;a.used=a.slot;a.slot=a.ttl=0;a.useT=sim.t
 a.ox=a.x;a.os=a.s;a.oy=a.y+1.74
 if(a.used===1){
  let lead=60,target=null
  for(const b of sim.list){
   const d=b.s-a.s
   if(d>2&&d<lead&&!b.out&&!b.reboot&&!b.done&&abs(b.x-a.x-d*Math.tan(a.yaw))<5+d*.22&&!screened(sim,a,b)){
    target=b;lead=d
   }
  }
  a.ts=target?target.s+.8*target.v*cos(target.yaw):a.s+max(32,20+.8*a.v*cos(a.yaw))
  a.tx=target?target.x+.8*target.vx:a.x+(a.ts-a.s)*Math.tan(a.yaw)
  a.ty=height(a.tx,a.ts)+.45
 }else if(a.used===2){
  for(const b of sim.list){
   if(b===a||b.out||b.reboot||b.done||b.shield>0||Math.hypot(b.x-a.x,b.s-a.s)>25)continue
   b.jam=1.65;b.v*=.8;b.boost=b.nitro=0
  }
 }else{
  a.fogT=sim.t;a.fx=a.x;a.fs=a.s-2
 }
}
function detonate(sim,a){
 a.det=a.use
 for(const b of sim.list){
  const d=Math.hypot(b.x-a.tx,b.s-a.ts,b.y+.45-a.ty)
  if(d<10)damage(sim,a,b,(a.bot?15:46)*(1-.78*d/10),b.x>=a.tx?.9:-.9,14,a.tx-b.x)
 }
 for(const o of objects)if(o.kind==='barrel'&&Math.hypot(o.x-a.tx,o.s-a.ts)<9)ignite(sim,o,a)
}
// Rockets have their own clock and endpoints. A driver can throw a bomb
// while firing the launcher, and clients interpolate both independently.
function launchRocket(sim,a,target,drum){
 a.rocketT=sim.t
 // The Atlas carries the launcher above the cabin to clear the repair deck.
 const roof=serviceAt(sim,a.i),forward=roof?.4:2.3
 a.rx=a.x+forward*sin(a.yaw);a.rs=a.s+forward*cos(a.yaw);a.ry=a.y+(roof?deck(sim.series,a.model).roof:1.7)
 a.ex=a.x+a.dx+(target?target.vx*ROCKET_TIME:0)
 a.es=a.s+a.beam+(target?target.v*cos(target.yaw)*ROCKET_TIME:0)
 a.ey=height(a.ex,a.es)+(target?1.1:drum?.6:.12)
 // A shot can't carry through the far side of a crest.
 const samples=Math.ceil(Math.hypot(a.ex-a.rx,a.es-a.rs))
 for(let i=1;i<samples;i++){
  const t=i/samples,x=a.rx+(a.ex-a.rx)*t,s=a.rs+(a.es-a.rs)*t,h=height(x,s)
  if(a.ry+(a.ey-a.ry)*t>h)continue
  a.ex=x;a.es=s;a.ey=h;a.target=-1
  break
 }
}
function explodeRocket(sim,a){
 a.exploded=a.round
 if(sim.test)return
 for(const b of sim.list){
  if(b===a)continue
  const d=Math.hypot(b.x-a.ex,b.s-a.es,b.y+1-a.ey)
  if(d<9)damage(sim,a,b,(a.bot?17:48)*(1-.85*d/9),b.x>=a.ex?.9:-.9,14,a.ex-b.x)
 }
 for(const o of objects)if(o.kind==='barrel'&&Math.hypot(o.x-a.ex,o.s-a.es)<8)ignite(sim,o,a)
}
function attack(a,sim,keys){
 const list=sim.list
 if((keys&48)&&a.ram<=0){
  a.dir=keys&16?-1:1;a.ram=a.fury?.72:1.8
  for(let b of list)if(b!==a&&abs(b.s-a.s)<5.3&&abs(b.y-a.y)<2&&(b.x-a.x)*a.dir>0&&abs(b.x-a.x)<6.5)damage(sim,a,b,a.bot?(a.fury?25:16):(a.fury?37:21),a.dir)
 }
 if(keys&64&&a.shot<=0){
  const aim=Math.tan(a.yaw)
  let best=76,target=null,drum=null
  for(const b of list){
   const d=b.s-a.s
   if(d>2.4&&d<best&&abs(b.x-a.x-d*aim)<1.85+d*.132&&!b.done&&!b.out&&!b.reboot&&!screened(sim,a,b)){best=d;target=b}
  }
  if(!sim.test)for(let i=a.cursor;i<objects.length;i++){
   const o=objects[i],d=o.s-a.s
   if(d>=best)break
   if(d>2.3&&o.kind==='barrel'&&!sim.spent.includes(i)&&abs(o.x-a.x-d*aim)<1.36+d*.082){
    drum=o;best=d;target=null;break
   }
  }
  discharge(a)
  const dest=target||drum
  a.dx=dest?dest.x-a.x:aim*best+sin(a.round*43)*1.23
  a.dy=target?target.y-a.y-.7:drum?height(drum.x,drum.s)-a.y-1.24:best*sin(a.pitch)-2.9
  // Stop the tracer on a dune instead of shooting through the crest.
  for(let t=3;t<best;t+=1.4){
   const k=t/best
   if(a.y+1.91+a.dy*k>height(a.x+a.dx*k,a.s+t))continue
   best=t;a.dx*=k;a.dy*=k;target=drum=null;break
  }
  a.beam=best;a.target=target?target.i:drum?-2:-1
  if(weapon(a.model)==='rocket')return launchRocket(sim,a,target,drum)
  if(drum)ignite(sim,drum,a)
  if(target)damage(sim,a,target,gunDamage(a),0,-1,a.x-target.x)
 }
}
function botKeys(a,sim){
 const curve=abs(slope(a.s+48)-slope(a.s+8))
 if(sim.royale){
  const gap=sim.front-a.s
  // Aim for a broad pack. The last few drivers push harder and fire
  // more often, without receiving extra damage resistance or torque.
  const pressure=clamp((10-a.field.alive)/8,0,1)
  const v=a.pace+pressure*3.4+2.7*sin(a.phase+sim.t*.47)+clamp(gap*.101,-8,13)-8*curve
  let k=a.v<v?1:0
  if(gap>25&&a.charge>(a.boost?1:16)&&curve<.32&&a.v<v+5)k|=9
  if(sim.t>13&&sin(a.phase+sim.t*.429)>.97-pressure*.09)for(const b of sim.list){
   if(a===b||b.out||b.done||b.shield)continue
   if(abs(b.s-a.s)<4&&abs(b.x-a.x)<6)k|=b.x<a.x?16:32
   else if(b.s>a.s&&b.s-a.s<39&&abs(b.x-a.x-(b.s-a.s)*Math.tan(a.yaw))<3)k|=64
  }
  return k
 }
 const human=sim.list.find(b=>!b.bot&&!b.out&&!b.done),gap=human?human.s-a.s:0
 const v=55+2.8*sin(a.i*29+sim.t*.55)+clamp(gap*.23,-16,17)-11*curve
 let k=(a.v<v?1:0)|(gap>16&&a.charge>(a.boost?1:18)&&curve<.29?8:0)
 if(sim.t>8&&sin(a.i*6.8+sim.t*.73)>.90)for(const b of sim.list){
  if(a===b||b.out||b.done)continue
  if(abs(b.s-a.s)<4&&abs(b.x-a.x)<6)k|=b.x<a.x?16:32
  else if(b.s>a.s&&b.s-a.s<34&&abs(b.x-a.x-(b.s-a.s)*Math.tan(a.yaw))<2.8)k|=64
 }
 return k
}
function racingLine(a,lane,spent){
 const lead=clamp(a.v*1.6,46,102)
 for(let i=a.cursor;i<objects.length;i++){
  const o=objects[i],d=o.s-a.s
  if(o.kind==='barrel'&&spent.includes(i))continue
  if(kinds.indexOf(o.kind)>=7&&(a.slot||abs(lane-o.x+path(o.s))>2.7))continue
  if(o.s===65&&o.x<0)continue
  if(d>lead)break
  const offset=o.x-path(o.s)
  let target=offset
  if(kinds.indexOf(o.kind)<3){
   // Take the opposing line unless we expect to clear the jump.
   if(a.shield>d/max(1,a.v)||abs(lane-offset)>2.3)continue
   if(a.v>43&&ridges.some(r=>o.s===r[0]+25))continue
   target=offset<0?2.8:-2.8
  }else if(o.kind==='repair'&&a.hp>86)continue
  else if(a.field&&abs(lane-offset)>3.8&&o.kind!=='repair')continue
  return lane+(target-lane)*smooth((lead-d)/(lead*.6))
 }
 return lane
}
function recover(a,s){
 a.x=path(s);a.v*=.47;a.y=height(a.x,s);a.vy=0;a.yaw=atan(slope(s));a.vx=sin(a.yaw)*a.v;a.steer=0;a.reset=3;a.air=0
 a.pitch=a.roll=a.land=0
}
// Input mask: throttle, brake, handbrake, boost, left ram, right ram, fire, left, right, recovery
export const softness=a=>smooth((abs(a.x-path(a.s))-width(a.s)+.8)/6)
export function step(sim,input,dt,analog=[]){
 coast=!!sim.beach
 sim.t+=dt;if(sim.t<0)return
 const list=sim.list
 if(sim.royale){
  sim.front=0
  for(let a of list)if(!a.bot&&!a.out)sim.front=max(sim.front,a.s)
  if(!sim.front)for(let a of list)if(!a.out)sim.front=max(sim.front,a.s)
 }
 for(let a of list)a.raceTime=sim.t
 for(const a of list)if(a.rocketT>=0&&a.exploded!==a.round&&sim.t-a.rocketT>=ROCKET_TIME)explodeRocket(sim,a)
 for(const a of list)if(a.used===1&&a.det!==a.use&&sim.t-a.useT>=.8)detonate(sim,a)
 for(let a of list){
  if(a.done||a.out)continue
  let k=sim.test?(1|(input[a.i]&64)):a.bot?botKeys(a,sim):input[a.i]||0
  const m=(grids[sim.series]||cars)[a.model],s=a.s,kit=kits[a.suspension]||kits[0]
  for(let n of ['gunLock','ttl','jam','hit','land','ram','shot','shield','reset','fury','nitro','flash'])a[n]=max(0,a[n]-dt)
  if(!a.fury&&a.mgLevel===3)a.mgLevel=2
  if(!a.ttl)a.slot=0
  const trigger=!!(k&1024)
  if(a.slot&&!a.jam&&!a.reboot&&((trigger&&!a.held)||(a.bot&&a.ttl<5.7-a.i*.17)))deploy(sim,a)
  a.held=trigger
  if(a.jam)k&=~120
  if(!a.ammo&&!a.shot)a.ammo=capacity(a)
  if(a.reboot>0){k=0;a.reboot=max(0,a.reboot-dt);if(!a.reboot){a.hp=100;a.ammo=capacity(a);a.shot=0}}
  // Only the driver's recovery control can put a buggy back on the road.
  if((k&512)&&!a.reset)recover(a,s)
  const q=a.x-path(s),edge=width(s),outside=abs(q)-edge,soft=smooth((outside+.8)/6)
  // Carry speed over a short cut. Sustained running in deep sand costs
  // more, but leaves enough traction and torque to climb back out.
  const sea=coast?beachGrip(q,s,sim.t):null
  const sink=.22*soft+.53*smooth((outside-4)/22)+(sea?.drag??0)
  const pad=(!sim.test&&!a.bot&&!a.reboot)?analog[a.i]:null
  const gas=pad?clamp(pad.gas||0,0,1):Number(!!(k&1))
  const brake=pad?clamp(pad.brake||0,0,1):Number(!!(k&2))
  const drift=k&4,boost=!a.jam&&(a.nitro>0||(k&8&&a.charge>.35&&gas>0))
  a.boost=boost?1:0
  const lag=(sim.royale?sim.front:list[0].s)-s
  const regen=a.bot?5+(sim.royale?12:24)*smooth((lag-18)/58):5
  a.charge=clamp(a.charge+dt*(a.nitro>0?0:boost?-29:k&8?0:regen),0,100)
  if(k&112)attack(a,sim,k)
  if(a.out)continue
  const ground=height(a.x,s),contact=a.y-ground<.045&&a.air<.065
  const grip=m.grip*(sea?.grip??1)*(drift?.46:1)*(contact?1:.075)*(1-(.27-kit.grip)*soft)
  // Keyboard input operates the rack. Letting go unwinds the front wheels
  // but preserves the driver's chosen heading, including on a bend.
  let steer=axis(k,pad)
  if(a.bot||sim.test){
   const lead=clamp(a.v*.74,12,50)
   const lane=sim.test?0:sim.royale?a.line+sin(s/44+a.phase)*.64:(2.8*(a.i%2?1:-1)+sin(a.s/44+a.i)*.47)*(1-.87*smooth((abs(list[0].s-s)-8)/20))
   const aim=atan((path(s+lead)+(sim.test?0:racingLine(a,lane,sim.spent))-a.x)/lead)
   steer=clamp((aim-a.yaw)*5,-1,1)
  }
  turn(a,steer,dt,drift,soft,contact,a.bot||sim.test)
  const sx=sin(a.yaw),cs=cos(a.yaw)
  const grade=clamp((height(a.x+sx,s+cs)-height(a.x-sx,s-cs))*.5,-.88,.88)
  const force=gas*m.acc*(sea?1+.16*sea.wet:1)*(a.jam?.28:1)+(boost?15+4*(1-clamp(a.v/45,0,1)):0)-brake*29-(drift?8:0)-grade*9.81
  a.v=clamp(a.v+dt*((contact?force:0)-m.acc*(a.v/m.top)**2-(gas?0:1.6)-(contact?sink*a.v*(1-kit.loss):0)-abs(a.steer)*a.v*.05),0,78)
  a.vx+=(a.v*sx-a.vx)*min(1,dt*grip)
  const vz=a.v*cs
  a.x+=dt*a.vx;a.s+=dt*vz
  const h=height(a.x,a.s)
  a.vy-=dt*9.81;a.y+=a.vy*dt
  if(a.y<=h){
   if(a.air>.14){
    const impact=abs(a.vy-(h-ground)/dt)
    a.land=clamp(impact*.052,.08,.56)
    if(!sim.test&&impact>11.8)damage(sim,null,a,min(12,4+(impact-11.8)*1.8)*(1-kit.absorb),0,8)
    // Reward a committed jump that lands on the line and points down-course.
    if(!sim.test&&a.air>=.48&&a.v>18&&impact<=11.8&&a.charge<99&&
       abs(a.x-path(a.s))<width(a.s)&&abs(a.yaw-atan(slope(a.s)))<.31&&!a.hit){
     a.charge=min(100,a.charge+12);event(a,10)
    }
   }
   a.vy=(h-ground)/dt;a.y=h;a.air=0
  }else a.air+=dt
  // Resolve the slope along each axle, including diagonal approaches.
  const p=atan((height(a.x+1.5*sx,a.s+1.5*cs)-height(a.x-1.5*sx,a.s-1.5*cs))/3)
  const bank=atan((height(a.x+cs,a.s-sx)-height(a.x-cs,a.s+sx))*.5)
  a.pitch+=((a.air>.065?atan(a.vy/max(vz,1))*.85:p)-a.pitch)*dt*10
  a.roll+=(bank+a.steer*.095-a.roll)*dt*8
  if(!sim.test)interact(a,sim)
  if(!a.out&&a.s>=LENGTH){a.done=sim.t;a.s=LENGTH;a.v=0}
 }
 for(let a of list)for(let b of list)if(a.i<b.i&&!a.done&&!a.out&&!b.done&&!b.out&&!a.reboot&&!b.reboot&&abs(a.s-b.s)<4&&abs(a.x-b.x)<2.42&&abs(a.y-b.y)<1.65){
  const dx=b.x-a.x,d=b.s-a.s,side=Math.sign(dx)||1
  const impact=abs(d)<2.92?(a.vx-b.vx)*side:(a.v-b.v)*Math.sign(d)
  if(impact>12)for(const car of [a,b])
   damage(sim,null,car,impact>=65?140:min(72,impact*.35+max(0,impact-24)*1.55),0,9,car===a?dx:-dx)
  if(a.out||b.out||a.reboot||b.reboot)continue
  if(abs(d)<2.92){
   let t=(2.42-abs(dx))*.52*side;a.x-=t;b.x+=t
   if((b.vx-a.vx)*side<0){a.vx-=side*2;b.vx+=side*2}
  }else{
   const ahead=d>0?b:a,back=d>0?a:b
   if(back.v>ahead.v){let v=(back.v-ahead.v)*.58;back.v-=v;ahead.v+=v*.8}
   back.s-=dt*2;back.vx+=(back.x>ahead.x?1:-1)*dt*18
  }
 }
 if(!sim.test&&sim.throws)ambushes(sim)
 if(sim.royale)checkpoint(sim)
 if(!sim.test&&list.length>1){
  let remaining=null,count=0
  for(let a of list)if(!a.out){remaining=a;count++}
  if(count===1&&!remaining.done){remaining.done=sim.t;remaining.v=0}
 }
}
export const rank=list=>list.slice().sort((a,b)=>a.out||b.out?(a.out&&b.out?b.out-a.out:a.out?1:-1):a.done||b.done?(a.done&&b.done?a.done-b.done:a.done?-1:1):b.s-a.s)

// Only the host launches hazards. Aim once at a lane, then let everyone dodge.
// Spectators get one bottle per marked camp, even across recoveries.
function ambushes(sim){
 const sites=roads[+!!sim.beach].ambushes
 for(let id=0;id<sites.length;id++){
  if(sim.launched&(1<<id))continue
  const s=sites[id].s+3
  let target
  for(const a of sim.list){
   const gap=s-a.s
   if(!a.done&&!a.out&&!a.reboot&&gap>0&&gap<=clamp(a.v*1.72,28,100)&&(!target||a.s>target.s))target=a
  }
  if(!target)continue
  sim.launched|=1<<id
  const x=path(s)+clamp(target.x-path(target.s),-6,sim.beach?.25:6)
  sim.throws.push({id,s,x,at:sim.t,hit:0})
 }
 for(let i=sim.throws.length-1;i>=0;i--){
  const e=sim.throws[i],age=sim.t-e.at
  if(age>=4.35){sim.throws.splice(i,1);continue}
  if(age<1.35)continue
  for(const a of sim.list){
   if(e.hit&(1<<a.i)||a.out||a.done||(a.s-e.s)**2+(a.x-e.x)**2>2.6**2||a.y-height(a.x,a.s)>.95)continue
   e.hit|=1<<a.i
   damage(sim,null,a,15,(a.x>e.x?1:-1)*.47,15)
  }
 }
}
