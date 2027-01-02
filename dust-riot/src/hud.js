import {dustStorm} from './storm.js'
import {weapon,tier,reload as reloadTime,capacity} from './weapons.js'
import {kits} from './suspension.js'
import {objects,ridges,zones,zone,path,width,slope,rank,clamp,LENGTH,height} from './physics.js'
export const time=t=>Math.floor(Math.max(t,0)/60)+':'+(Math.max(t,0)%60).toFixed(2).padStart(5,'0')
// Compute navigation notes from the actual centerline so the signs and
// distances stay consistent even when the line is moved during tuning.
const notes=[]
for(let s=60;s<LENGTH-35;s+=4){
 const bend=Math.atan(slope(s+44))-Math.atan(slope(s-44))
 if(Math.abs(bend)<.27)continue
 const last=notes.at(-1)
 if(last&&s-last.s<96&&Math.sign(last.bend)===Math.sign(bend)){
  if(Math.abs(bend)>Math.abs(last.bend))Object.assign(last,{s,bend})
 }else notes.push({s,bend})
}
// Read layout only on a size change. Actual button bounds include browser
// safe areas and account for the portrait and compact steering arrangements.
let metrics
function touchBounds(canvas,w,h,small=false){
 if(metrics?.w===w&&metrics.h===h&&metrics.canvas===canvas&&metrics.small===small)return metrics
 const read=id=>canvas.ownerDocument?.querySelector(id)?.getBoundingClientRect()
 const helm=read('.phoneHelm'),pause=read('#pause'),repair=small?null:read('#call42')
 if(!helm?.width||!pause?.width||(!small&&!repair?.width))return {l:10,r:w-10,t:8,b:h-12,top:h-180,gap:0}
 if(small)return metrics={canvas,w,h,small,l:helm.left,t:pause.top}
 metrics={canvas,w,h,small,l:helm.left,r:pause.right,t:pause.top,b:helm.bottom,top:repair.top,space:(repair.left+helm.right)/2,gap:repair.left-helm.right}
 return metrics
}
const coastal=['Breaker Beach','Rust Pier','Razor Point','Black Cliffs','Foam Run','Last Light']
export function drawHud(canvas,world,sim,p,slow,camera,online,gear,pad,touch=false,compact=true){
 const mount=weapon(p.model),level=tier(p),infinite=level===3
 const gun=mount==='rocket'?'ROCKET':mount==='heavy'?'HEAVY':'TWIN'
 const ratio=Math.min(compact&&!sim.test?1.5:2,devicePixelRatio),w=innerWidth,h=innerHeight
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 let c=canvas.getContext('2d');c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h)
 const s=Math.min(w/1200,h/680,1.65),W=w/s,H=h/s,A='#ff721d',B='#fff4dc',D='#06131ce5',C='#43e2ee',F='#ff4331'
 const rect=(x,y,w,h,col=D)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const label=(text,x,y,n=18,col=B,align='left',font='Head',maxWidth=Infinity)=>{
  c.fillStyle=col;c.font=n+'px '+font;c.textAlign=align;c.textBaseline='middle'
  if(Number.isFinite(maxWidth))c.fillText(text,x,y,maxWidth)
  else c.fillText(text,x,y)
 }
 // Keep the center of the windshield clear. This path skips the full-screen
 // gradient, route map, target projection, labels and secondary instrument panels.
 if(compact&&!sim.test){
  const order=rank(sim.list),place=order.indexOf(p)+1
  const count=sim.royale?order.filter(a=>!a.out).length:order.length
  const cut=sim.royale&&count>1?Math.ceil(sim.nextCut-order[0].s):null
  const danger=cut!==null&&place>=count&&sim.t>0
  const edge=touch?touchBounds(canvas,w,h,true):{l:24,t:24}
  const scale=Math.min(touch?1:1.25,(w-edge.l-(touch?112:80))/210)
  c.save()
  c.setTransform(ratio,0,0,ratio,0,0)
  c.translate(edge.l,edge.t);c.scale(scale,scale)
  c.beginPath();c.moveTo(0,0);c.lineTo(210,0);c.lineTo(202,44);c.lineTo(0,44);c.fillStyle='#071520dc';c.fill()
  rect(0,0,3,44,danger?F:A)
  label(place+' / '+count,33,21,20,danger?F:B,'center','Head',46)
  rect(62,9,1,25,'#e5f4ff48')
  label(Math.round(p.v*2.2369363),104,21,24,p.boost?C:B,'right')
  label('MPH',109,23,11,B)
  for(const [i,title,n,ink] of [[0,'ARMOR',p.hp,p.hp<35?F:A],[1,'NITRO',p.charge,C]]){
   label(title,140,9+17*i,10,ink)
   rect(140,15+17*i,54,3,'#385164')
   rect(140,15+17*i,54*clamp(n/100,0,1),3,ink)
  }
  const progress=sim.royale?1-(cut||0)/1000:p.s/LENGTH
  rect(0,44,202,2,'#06121b66');rect(0,44,202*clamp(progress,0,1),2,danger?F:A)
  c.restore()
  c.save();c.setTransform(ratio,0,0,ratio,0,0)
  const lateral=p.x-path(p.s),off=Math.abs(lateral)-width(p.s)
  const warn=p.out?'OUT':p.reboot?'REPAIRING  '+p.reboot.toFixed(1):
    danger?'PASS NOW  ·  '+Math.max(0,cut)+' M':off>0?'TRAIL '+(lateral>0?'LEFT':'RIGHT')+'  '+Math.ceil(off)+' M':
    cut!==null&&cut<=180?'CUT  ·  '+Math.max(0,cut)+' M':''
  const item=p.jam?'EMP OFFLINE':p.slot?['','BOMB','EMP','SMOKE'][p.slot]+'  '+Math.ceil(p.ttl)+'s':
    !p.ammo?'RELOAD  '+p.shot.toFixed(1)+'s':infinite?'MG MAX':''
  if(sim.t<.7){
   c.shadowColor='#0009';c.shadowOffsetY=3
   label(sim.t>0?'GO!':Math.min(3,Math.ceil(-sim.t)),w/2,h*.33,clamp(h*.15,42,96),sim.t>0?A:B,'center')
  }else if(warn||item){
   const msg=warn||item,y=edge.t+scale*46+17
   rect(edge.l,y-12,134,24,'#061421cb')
   label(msg,edge.l+67,y,14,danger||p.jam?'#ff966e':'#ffdf86','center','Head',124)
  }
  c.restore()
  return
 }
 c.scale(s,s)
 c.save()
 const gradient=c.createLinearGradient(0,0,0,H)
 gradient.addColorStop(0,'#00102391');gradient.addColorStop(.22,'#00000000');gradient.addColorStop(.72,'#00000000');gradient.addColorStop(1,'#080e18bd')
 rect(0,0,W,H,gradient)
 if(p.hit>.05){let ring=c.createRadialGradient(W/2,H/2,H*.31,W/2,H/2,W*.52);ring.addColorStop(0,'#ff430000');ring.addColorStop(1,'rgba(255,40,0,'+p.hit*1.8+')');rect(0,0,W,H,ring)}
 if(!sim.test){
  const standings=rank(sim.list),place=standings.indexOf(p)+1
  const royale=sim.royale,remaining=royale?standings.filter(a=>!a.out).length:sim.list.length
  const last=royale&&remaining>1?standings[remaining-1]:null
  const danger=last===p&&sim.t>0&&!p.out
  const powerColors=['',F,F,F,C,'#68ff9c','#72acff','#ff8b42',F,F,C,'#ff912c','#d89cff','#d6e5ef',F,F]
  const powerNames=['','TIRE PILE','ENGINE WRECK','FUEL DRUM','NITRO  +  FULL TANK','ARMOR REPAIRED','SHIELD ONLINE',mount==='rocket'?'FAST ROCKET RELOAD':infinite?'MG 3  •  UNLIMITED':'MG 2  •  RAPID FIRE','HARD LANDING','COLLISION','CLEAN LANDING  •  NITRO','BOMB READY','EMP READY','SMOKE READY','BLAST DAMAGE','FIRE DAMAGE']
  const navColors={bomb:'#ffa53b',emp:'#da9aff',smoke:'#d9efff',nitro:C,repair:'#68ff9c',shield:'#72acff',fury:'#ff8b42'}
  function roadbook(x,y,lateral){
   const zoom=Math.min(.55,49/Math.max(1,Math.abs(lateral)))
   // Rolling roadbook
   c.save();c.beginPath();c.arc(x,y-52,71,0,Math.PI*2);c.clip();rect(x-72,y-125,144,145,'#081624ab')
   c.translate(x,y);c.rotate(-p.yaw)
   c.beginPath()
   for(let i=-22;i<=80;i++)c.lineTo((path(p.s+i*2.2/zoom)-p.x)*zoom,-i*2.2)
   c.strokeStyle='#d99758';c.lineWidth=11;c.stroke();c.strokeStyle='#fbe9c6';c.lineWidth=2;c.stroke()
   for(let i=p.cursor;i<objects.length&&objects[i].s-p.s<238;i++){
    const o=objects[i];if(sim.spent.includes(i))continue
    rect((o.x-p.x)*zoom-2,(p.s-o.s)*zoom-2,4,4,navColors[o.kind]||F)
   }
   for(let a of sim.list){if(a.out)continue;c.beginPath();c.fillStyle=a===p?C:'#152839';c.arc((a.x-p.x)*zoom,(p.s-a.s)*zoom,a===p?5:3,0,7);c.fill()}
   c.restore()
  }
  // In a crowded pack, give nearby targets first choice of screen space.
  const tags=[],haze=dustStorm(sim)?.strength||0
  const targets=sim.t<.7||camera===2?[]:standings.filter(a=>a!==p&&!a.out&&!a.done&&!a.reboot&&a.s>p.s+2&&a.s<p.s+65)
  const distance=a=>Math.hypot(a.x-p.x,a.s-p.s)
  targets.sort((a,b)=>distance(a)-distance(b))
  for(const a of targets){
   if(tags.length>=3)break
   let pt=world.project(a);if(!pt)continue
   let x=pt[0]/s,y=pt[1]/s
   if(touch&&((y*s<122&&Math.abs(x*s-w/2)>w/2-135)||y*s<96||y*s>h-184))continue
   if(y<138||y>H-127||x<54||x>W-54||x<285&&y<201||x>W-232&&y<340)continue
   if(Math.abs(x-W/2)<192&&y<Math.max(205,H*.23+48))continue
   if(x<305&&y>H-244)continue
   if(tags.some(t=>Math.abs(t.x-x)<102&&Math.abs(t.y-y)<31))continue
   tags.push({x,y})
   c.globalAlpha=clamp(1.5-(a.s-p.s)/50,.32,1)*(1-haze*clamp(distance(a)/9,0,1))
   if(a.i===p.target&&p.shot>.012&&p.ammo){
    rect(x-54,y-24,3,25,A);rect(x+51,y-24,3,25,A)
   }
   rect(x-48,y-24,96,22,'#09131bcc');label(a.name,x,y-13,touch?Math.max(13,9/s):13,a.bot?B:C,'center','Body',88)
   rect(x-48,y-2,96*a.hp/100,3,a.bot?A:C)
  }
  c.globalAlpha=1
  if(touch){
   // Use CSS pixels so phone text stays legible even in portrait. Leave the
   // corners clear for both thumbs, the repair button and the race menu.
   c.scale(1/s,1/s)
   const {l,r,t,b,top,gap,space}=touchBounds(canvas,w,h)
   const span=r-l,cx=(l+r)/2,gold='#ffda75'
   const mid=Math.min(228,span-201)
   const cut=royale?Math.max(0,Math.ceil(sim.nextCut-standings[0].s)):0
   const progress=royale?1-cut/1000:p.s/LENGTH
   const ink=danger?F:royale&&cut<=180?gold:A
   rect(l,t,94,44);rect(l,t,3,44,danger?F:A)
   label(place+' / '+(p.out?sim.list.length:remaining),l+10,t+15,20,B)
   label(p.kos+' KO',l+86,t+15,12,A,'right')
   label(royale?remaining+' LEFT':p.lives+' LIVES',l+10,t+33,12,B)
   rect(cx-mid/2,t,mid,44)
   rect(cx-mid/2,t+41,mid*clamp(progress,0,1),3,ink)
   label(royale?(last?'LAST DROPS IN '+cut+' M':'ROYALE OVER'):(sim.beach?coastal:zones)[zone(p.s)].toUpperCase(),cx,t+13,15,B,'center','Head',mid-10)
   let detail=royale?(danger?'LAST PLACE  /  PASS NOW':'ONE LIFE'):time(sim.t)+'    '+(p.s/1000).toFixed(2)+' KM'
   if(royale&&sim.lastCut&&sim.t-sim.lastCut.t<2.6)detail=sim.lastCut.name.toUpperCase()+' OUT'
   label(detail,cx,t+30,12,danger?gold:B,'center','Head',mid-10)
   const lateral=p.x-path(p.s),off=Math.abs(lateral)-width(p.s)
   const crest=!sim.beach&&ridges.find(([s])=>s>p.s),note=notes.find(n=>n.s>p.s+4)
   const jump=crest&&crest[0]-p.s<Math.max(150,p.v*3)&&p.air<.1
   const turn=note&&note.s-p.s<210
   const guide=off>0?'TRAIL '+(lateral>0?'LEFT':'RIGHT')+' '+Math.ceil(off)+' M':
    turn?(note.bend>0?'RIGHT':'LEFT')+' '+Math.round((note.s-p.s)/5)*5+' M':jump?'JUMP '+Math.ceil((crest[0]-p.s)/5)*5+' M':''
   if(guide){rect(l,t+48,94,26);label(guide,l+47,t+61,14,gold,'center','Head',86)}
   const size=Math.min(84,top-t-58)
   if(size>=42){
    c.save();c.translate(r-size/2,t+50+size/2);c.scale(size/142,size/142)
    roadbook(0,52,lateral);c.restore()
   }
   // Narrow phones put the instrument strip above the keys.
   const above=gap<230
   const y=above?top-48:b-41
   const center=above?cx:space
   const reload=!p.ammo
   const gunInfo=reload?'LOAD '+p.shot.toFixed(1):gun+(infinite?' MAX':mount==='rocket'?' RDY':' '+p.ammo)
   rect(center-106,y,212,41)
   label(Math.round(p.v*2.2369363),center-63,y+20,26,p.boost?C:B,'right')
   label('MPH',center-59,y+21,12,B)
   label('NITRO',center-4,y+12,11,C,'center')
   rect(center-30,y+23,52,5,'#405260');rect(center-30,y+23,52*clamp(p.charge/100,0,1),5,C)
   label(gunInfo,center+66,y+13,14,reload?gold:B,'center','Head',71)
   rect(center+33,y+23,66,5,'#405260')
   rect(center+33,y+23,66*clamp(reload?1-p.shot/reloadTime(p):p.ammo/capacity(p),0,1),5,reload?F:A)
   const item=p.jam?'EMP OFFLINE':p.slot?['','BOMB','EMP','SMOKE'][p.slot]+' '+p.ttl.toFixed(1)+'s':''
   const buff=p.shield>.96?'SHIELD '+p.shield.toFixed(1)+'s':p.fury?'FURY '+p.fury.toFixed(1)+'s':p.nitro?'NITRO '+p.nitro.toFixed(1)+'s':''
   const extra=sim.t<.7?'AUTO GAS   /   HOLD BRAKE TO SLOW DOWN':[item,buff].filter(Boolean).join('   /   ')
   if(extra){rect(center-106,y-23,212,21);label(extra,center,y-12,13,gold,'center','Head',202)}
   const banner=p.out&&!p.cut?'WRECKED':p.reboot?'REPAIRING  '+p.reboot.toFixed(1):p.flash>0?powerNames[p.event]:p.hit?'HIT!':p.air>.45?'AIR  +'+p.air.toFixed(1)+' s':''
   if(banner){rect(cx-mid/2,t+49,mid,25);label(banner,cx,t+62,14,p.flash&&!p.reboot?powerColors[p.event]:B,'center','Head',mid-6)}
   if(sim.t<.7){
    c.shadowColor='#0008';c.shadowOffsetY=3
    label(sim.t>0?'GO!':Math.min(3,Math.ceil(-sim.t)),cx,h*.36,clamp(h*.16,40,80),sim.t>0?A:B,'center')
   }
   c.restore()
   return
  }
  rect(32,28,201,70);rect(32,28,5,70,danger?F:A);label(place,92,64,46,B,'right');label('/ '+(p.out?sim.list.length:remaining),101,70,24,'#bfc5c2')
  label('PLACE',101,46,12,A,'left','Body');label('KOs',183,46,12,A,'left','Body');label(p.kos,187,71,26)
  if(royale){
   // The leader triggers each elimination, even if we're a long way behind.
   const toCut=Math.max(0,Math.ceil(sim.nextCut-standings[0].s))
   const urgent=toCut<=180,ink=danger?F:urgent?'#ffd761':A
   const panel=W/2-160
   rect(panel,28,320,70);rect(panel,63,320,4,'#39454a')
   rect(panel,63,320*clamp(1-toCut/1000,0,1),4,ink)
   label(last?'LAST DROPS IN':'ROYALE OVER',panel+15,46,19,B)
   if(last)label(toCut+' M',panel+305,46,24,urgent||danger?ink:B,'right')
   const cut=sim.lastCut
   let status=(sim.beach?coastal:zones)[zone(p.s)].toUpperCase()+'   /   '+(p.s/1000).toFixed(2)+' KM',color=B
   if(sim.t<=0)status='ONE LIFE   /   LAST DRIVER WINS'
   else if(danger){
    rect(panel,67,320,31,'#a5291a')
    status='LAST PLACE   /   PASS '+standings[remaining-2].name.toUpperCase()
   }else if(last&&place===remaining-1&&urgent){
    color='#ffd761'
    status='HOLD POSITION   /   '+Math.max(0,Math.round(p.s-last.s))+' M CLEAR'
   }else if(cut&&sim.t-cut.t<2.6){
    status=cut.name.toUpperCase()+' ELIMINATED'
    color='#ffd761'
   }
   label(status,W/2,83,16,color,'center')
  }else{
   label((sim.beach?coastal:zones)[zone(p.s)].toUpperCase(),W/2,39,25,B,'center')
   const len=340;rect(W/2-len/2,59,len,6,D);rect(W/2-len/2,59,len*p.s/LENGTH,6,A)
   for(let i=0;i<=6;i++)rect(W/2-len/2+i*len/6,56,2,12,B)
   label((p.s/1000).toFixed(2)+'  /  12 KM',W/2,85,15,B,'center','Body')
  }
  label(time(sim.t),W-102,51,31,B,'right')
  const split=!royale&&sim.splits?.latest
  if(split&&sim.t-split.at<4.2){
   const {delta,km,record}=split
   const ink=delta===null?B:record?'#72ffaf':'#ffc487'
   const text=delta===null?time(split.at):Math.abs(delta)<.005?'EVEN':(delta>0?'+':'−')+Math.abs(delta).toFixed(2)+' s'
   rect(W/2-107,103,214,35)
   label(km+' KM  /  '+(delta===null?'SPLIT':'VS BEST'),W/2-95,121,14,B)
   label(text,W/2+95,121,21,ink,'right')
  }
  rect(32,101,201,31,D)
  if(royale){
   label('ROYALE',49,117,16,A)
   label(remaining+' LEFT',215,117,18,B,'right')
  }else{
   label('LIVES',49,117,13,B,'left','Body')
   for(let j=0;j<3;j++)rect(111+j*35,112,30,9,p.lives>j?(p.lives===1?F:A):'#485057')
  }
  let lineNo=0
  for(const [name,col,n,max] of [['SHIELD',powerColors[6],p.shield,8],['NITRO',C,p.nitro,4],[infinite?'INFINITE AMMO':mount==='rocket'?'FAST RELOAD':'RAM FURY',powerColors[7],p.fury,8]]){
   if(!n||p.reboot||name==='SHIELD'&&n<=.96&&p.event!==6)continue
   let y=H-153-(lineNo++)*36-(touch?Math.ceil((clamp(h*.09,44,70)+8)/s):0)
   rect(32,y,218,33);rect(32,y+31,218*n/max,2,col)
   label(name,47,y+16,18,col);label(n.toFixed(1)+' s',230,y+16,17,B,'right')
  }
  const lateral=p.x-path(p.s),off=Math.abs(lateral)-width(p.s)
  const crest=!sim.beach&&ridges.find(([s])=>s>p.s)
  if(off<=0&&crest&&crest[0]-p.s<Math.max(150,p.v*3)&&p.air<.1){
   rect(32,140,201,34,D);label('JUMP',49,157,17,'#ffd761')
   label(Math.ceil((crest[0]-p.s)/5)*5+' M',215,157,20,B,'right')
  }
  // Use the nearest edge at this course distance. Keep both the bearing
  // and the mini-map readable even when a driver takes a wide detour.
  if(off>0){
   const dir=lateral>0?-1:1
   rect(32,140,201,58,D);rect(32,140,4,58,'#ffd761')
   c.save();c.translate(60,169);c.scale(dir,1)
   c.strokeStyle='#ffd761';c.lineWidth=3.5;c.lineJoin='round';c.lineCap='round'
   c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.lineTo(1,-9);c.moveTo(10,0);c.lineTo(1,9);c.stroke()
   c.restore()
   label('OFF TRACK',86,158,19,'#ffd761')
   label('TRAIL   '+Math.ceil(off)+' M',86,181,16,B)
  }
  const x=W-102
  roadbook(x,228,lateral)
  const note=notes.find(n=>n.s>p.s+4)
  if(off<=0&&note&&note.s-p.s<210){
   const d=note.s-p.s,urgent=d<Math.max(55,p.v*1.1)
   const ink=urgent?A:B
   rect(x-74,259,148,49,D)
   c.save();c.translate(x-48,285);c.scale(Math.sign(note.bend),1)
   c.strokeStyle=ink;c.lineWidth=3.5;c.lineCap='round';c.lineJoin='round'
   c.beginPath();c.moveTo(-9,11);c.lineTo(-9,3)
   c.quadraticCurveTo(-9,-7,1,-7);c.lineTo(11,-7)
   c.moveTo(5,-13);c.lineTo(11,-7);c.lineTo(5,-1);c.stroke()
   c.restore()
   label((Math.abs(note.bend)>.65?'HARD ':'')+(note.bend>0?'RIGHT':'LEFT'),x-22,274,14,ink)
   label(Math.round(d/5)*5+' M',x-22,293,19,B)
  }
  rect(32,H-115,218,83);rect(32,H-115,4,83,A)
  for(let [i,name,val,col] of [[0,'ARMOR',p.hp,p.hp<35?F:A],[1,'NITRO',p.charge,C]]){
   const y=H-90+i*32;if(!i||!p.boost)label(name,47,y,16);rect(108,y-4,124,9,'#33434b');rect(108,y-4,124*val/100,9,col)
  }
  if(p.boost){
   rect(32,H-115,4,83,C)
   rect(108,H-64,124*p.charge/100,2,'#eaffff')
   label('BOOST',47,H-58,16,C)
  }
  if(p.slot||p.jam){
   const ink=p.jam?F:powerColors[10+p.slot],cx=W/2,cy=H-117
   rect(cx-134,cy-18,268,37);rect(cx-134,cy+16,268*(p.jam?p.jam/1.65:p.ttl/7),3,ink)
   const button=touch?'ITEM':pad?pad.name('item').toUpperCase():'X'
   label(p.jam?'EMP   /   OFFLINE':button+'    '+['','BOMB','EMP','SMOKE'][p.slot],cx-121,cy,19,ink)
   label((p.jam||p.ttl).toFixed(1)+' s',cx+121,cy,17,B,'right')
  }
  if(sim.t>=.7)for(let [i,key,name,val] of [[-1,'Q','LEFT RAM',p.ram],[0,'SPACE','GUNS',p.shot],[1,'E','RIGHT RAM',p.ram]]){
   if(touch&&i)continue
   if(touch)key='FIRE'
   if(pad)key=pad.name(['ramL','fire','ramR'][i+1]).toUpperCase()
   const x=W/2+i*123,y=H-61
   if(!i){
    const reload=!p.ammo
    rect(x-60,y-27,120,57)
    const progress=reload?1-p.shot/reloadTime(p):p.ammo/capacity(p)
    rect(x-60,y+27,120*clamp(progress,0,1),3,reload?F:A)
    label(reload?'RELOADING':key+(mount==='rocket'?'   FIRE':'   MG '+level+'/3'),x,y-10,12,reload?F:A,'center','Body',113)
    label(reload?p.shot.toFixed(1)+' s':gun+(infinite?'   MAX':mount==='rocket'?'   RDY':'   '+String(p.ammo).padStart(2,'0')),x,y+10,18,infinite?A:B,'center','Head',112)
    continue
   }
   rect(x-57,y-27,114,57);rect(x-57,y+27,114*clamp(1-val/(p.fury?.72:1.8),0,1),3,val?F:A)
   label(val?val.toFixed(1)+' s':key,x,y-10,13,val?F:A,'center','Body');label(name,x,y+10,18,B,'center')
  }
  let banner=p.out&&!p.cut?'WRECKED':p.reboot?'REPAIRING  '+p.reboot.toFixed(1):p.flash>0?powerNames[p.event]:p.hit?'HIT!':p.air>.45?'AIR  +'+p.air.toFixed(1)+' s':''
  if(banner){rect(W/2-140,H*.23-20,280,40);label(banner,W/2,H*.23,21,p.flash&&!p.reboot?powerColors[p.event]:B,'center')}
  if(sim.t<.7){
   c.shadowColor='#0006';c.shadowOffsetY=4
   label(sim.t>0?'GO!':Math.min(3,Math.ceil(-sim.t)),W/2,H*.36,122,sim.t>0?A:B,'center')
   c.shadowOffsetY=0;rect(W/2-255,H-87,510,58)
   label(touch?'AUTO GAS     /     HOLD BRAKE TO SLOW DOWN':pad?(pad.name('gas')+'  GAS      STICK  STEER      '+pad.name('brake')+'  BRAKE      '+pad.name('nitro')+'  NITRO').toUpperCase():'W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO',W/2,H-58,17,B,'center')
  }
 }else{
  rect(32,28,278,85);rect(32,28,5,85,A);label('SAND TEST',52,56,30)
  label(['CHASE CAMERA','WIDE CAMERA','SIDE CAMERA','TELEPHOTO'][camera],52,91,14,A,'left','Body');label(slow?'0.35×':'1.0×',285,57,23,C,'right')
  rect(32,116,278,32)
  label((kits[p.suspension]||kits[0]).name.toUpperCase()+'  /  SUSPENSION',52,132,16,C)
  rect(32,151,278,32)
  label((pad?pad.name('fire').toUpperCase():'SPACE')+'   HOLD TO FIRE     /     '+(p.ammo?gun+(mount==='rocket'?' READY':' MG '+level+'  '+p.ammo+' RDS'):'RELOAD'),52,167,15,A,'left','Body')
  rect(32,H-105,637,73);label(pad?([['cam','CAMERA'],['slow','SLOW'],['reset','REPLAY'],['hud','HUD'],['pause','EXIT']].map(([id,text])=>pad.name(id).toUpperCase()+' '+text).join('    ')):'C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT',50,H-78,17)
  label('AUTO DRIVE     /     '+(p.land>.22?'IMPACT':p.air>.12?'AIRBORNE     '+Math.max(0,p.y-height(p.x,p.s)).toFixed(1)+' M':'ON SAND'),50,H-50,13,A,'left','Body')
 }
 rect(W-227,H-115,195,83);rect(W-227,H-115,5,83,p.boost?C:A)
 label(Math.round(p.v*2.2369363),W-125,H-74,54,p.boost?C:B,'right')
 label('MPH',W-115,H-86,17,B)
 label(Math.round(p.v*3.6)+' KM/H',W-115,H-59,14,'#cbdadd')
 const g=gear??[15,25,35,46,56].filter(v=>p.v>v).length
 label('G'+(g+1),W-49,H-86,18,p.boost?C:A,'right')
 c.restore()
}
