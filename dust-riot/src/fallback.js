import {liteNight} from './lite-night.js'
import {liteHeadlights} from './lite-headlights.js'
import {dustStorm} from './storm.js'
import {liteStorm} from './lite-storm.js'
import {crosswind} from './crosswind.js'
import {liteWind} from './lite-wind.js'
import {liteSurf} from './lite-surf.js'
import {swash,waterY} from './tide.js'
import {roads} from './roadside.js'
import {throwPath} from './attack-path.js'
import {frameBudget} from './frame-budget.js'
import {weapon,tier,ROCKET_TIME} from './weapons.js'
import {factoryCoils} from './series.js'
import {damperColors} from './paint.js'
// Software-rendered chase and trackside cameras for devices without WebGL 2.
import {objects,ridges,cars, path, height, width, flat, clamp, LENGTH} from './physics.js'

const {abs,cos,sin,min,max,PI,random,floor}=Math
const black='#10171d',iron='#37404a',steel='#a6b0ac',ivory='#fff4d4',red='#ff4917'
const paint=cars.map(c=>'#'+c.color.toString(16).padStart(6,'0'))
const hash=n=>{let v=sin(n*834.127)*6173.54;return v-floor(v)}
const nums=['07','21','46','13','88']

export function fallback(node,armed=true){
 // Rendered from the same body meshes as WebGL. Tires and shocks remain
 // separate, so their movement follows steering and jump progress.
 const rigs=new Image()
 let series=0,ready=false
 rigs.onload=()=>{ready=true}
 rigs.src='rigs.webp'
 const coil=a=>'#'+(a.shockColor??damperColors[factoryCoils[series][a.model]]).toString(16).padStart(6,'0')
 function shell(a,side){
  const k=side?1.06:1.23
  c.drawImage(rigs,480*(series-1),280*(a.model+(side?5:0)),480,280,-2.4*k,-2.65*k,4.8*k,2.8*k)
 }
 const cv=document.createElement('canvas'),c=cv.getContext('2d',{alpha:false})
 let moon
 const blowing=liteWind(c,point),sunBank=liteStorm(c),shafts=liteHeadlights(c,point)
 const surf=liteSurf(c),roadArt=new Image()
 roadArt.src='road-art.png'
 let beach=false,night=false,clock=0,stormBank=sunBank,lighting=null
 node.replaceChildren(cv)
 let W,H,F,camX,camS,camY,horizon,turn=0,side=false,hero,sideScale,sideFloor
 const rect=(fill,x,y,w,h)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)}
 function shape(fill,...v){
  c.beginPath();c.moveTo(v[0],v[1])
  for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
  c.closePath();c.fillStyle=fill;c.fill()
 }
 function line(color,b,...v){
  c.beginPath();c.moveTo(v[0],v[1])
  for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
  c.lineWidth=b;c.strokeStyle=color;c.stroke()
 }
 function oval(fill,x,y,w,h=w){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill()}
 function label(text,x,y,size,ink){
  c.save();c.translate(x,y);c.scale(size/64,size/64);c.fillStyle=ink;c.font='italic 900 64px Arial';c.textAlign='center';c.fillText(text,0,0);c.restore()
 }
 function grad(y0,y1,...colors){
  let g=c.createLinearGradient(0,y0,0,y1)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
 }
 function plume(){
  let el=document.createElement('canvas');el.width=el.height=96
  let t=el.getContext('2d')
  for(let i=0;i<44;i++){
   let x=27+random()*42,y=27+random()*42,r=6+random()*21
   let g=t.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#ffedc048');g.addColorStop(.6,'#ffcf8a20');g.addColorStop(1,'#ee994400')
   t.fillStyle=g;t.fillRect(x-r,y-r,r*2,r*2)
  }
  return el
 }
 const smoke=plume(),panorama=new Image()
 panorama.src='sky.webp'
 const grain=new Image()
 const budget=frameBudget()
 let detail,lightGrain,scale=1
 grain.onload=()=>{
  const tile=document.createElement('canvas')
  tile.width=tile.height=512
  const t=tile.getContext('2d')
  t.drawImage(grain,0,0,512,512)
  const pix=t.getImageData(0,0,512,512)
  for(let i=0;i<pix.data.length;i+=4){
   const v=127+(pix.data[i+1]-174)*2
   pix.data[i]=pix.data[i+1]=pix.data[i+2]=v
  }
  t.putImageData(pix,0,0)
  detail=c.createPattern(tile,'repeat')
  // Precompute the light and dark grain on a second tile. This keeps sand
  // texture when an overlay blend per projected band would miss budget.
  const lite=document.createElement('canvas')
  lite.width=lite.height=512
  for(let i=0;i<pix.data.length;i+=4){
   const v=pix.data[i]-127
   pix.data[i]=pix.data[i+1]=pix.data[i+2]=v<0?0:255
   pix.data[i+3]=Math.min(120,Math.abs(v)*1.45)
  }
  lite.getContext('2d').putImageData(pix,0,0)
  lightGrain=c.createPattern(lite,'repeat')
 }
 grain.src='sand.webp'
 function coast(){
  rect(grad(-H*.1,horizon+H*.015,'#216da4','#6ab6d9','#cde8e7','#ffeac5'),0,0,W,H)
  const sunX=W*.73-F*turn*.26,sunY=horizon-.23*H
  const halo=c.createRadialGradient(sunX,sunY,0,sunX,sunY,H*.29)
  halo.addColorStop(0,'#ffffed');halo.addColorStop(.13,'#fff5c882');halo.addColorStop(1,'#ffeed000')
  rect(halo,0,0,W,H);oval('#fffde7',sunX,sunY,.034*H)
  rect(grad(horizon,horizon+.06*H,'#a1c9cf','#6ba1b1','#176687'),0,horizon,W,H)
  for(let j=0;j<3;j++){
   const end=W*(.61-j*.072)-F*turn*.57
   c.beginPath();c.moveTo(0,horizon)
   for(let x=0;x<end+8;x+=8){
    const r=(x-end)/H
    const z=r*11+hero.s*(.0008+j*.0005)+j*2.8
    const h=(.155-.03*j+.046*sin(z)+.021*sin(z*2.75)+.008*cos(z*8)+.004*sin(z*15))*clamp(-r*1.8,0,1)
    c.lineTo(x,horizon-H*h)
   }
   c.lineTo(end,horizon+H*.025);c.lineTo(0,horizon+H*.036)
   c.fillStyle=['#9daeb4','#827f87','#926c5b'][j];c.fill()
  }
  rect(grad(horizon-.1*H,horizon+.025*H,'#ffdfb500','#ffe5ba56'),0,horizon-.1*H,W,.125*H)
 }
 function sky(){
  if(night)return moon.sky(W,H,F,horizon,turn)
  if(beach&&!side)return coast()
  rect(grad(-H*.07,horizon+H*.02,'#194d74','#4989b1','#d6baa1','#ecc48c'),0,0,W,H)
  if(panorama.naturalWidth){
   const w=max(W*1.62,H*2.9),h=w*panorama.naturalHeight/panorama.naturalWidth
   const shift=side?.1+.04*sin(hero.s*.007):clamp(.08+turn*.32,-.46,.46)
   c.drawImage(panorama,(W-w)*(.5+shift),horizon-.844*h,w,h)
  }
  for(let j=0;j<3;j++){
   c.beginPath();c.moveTo(0,H)
   for(let a=0;a<W+32;a+=32){
    let z=a/H+turn*.83+(side?hero.s*.007:hero.x*.003)
    c.lineTo(a,horizon+H*(.024*j+.023+.023*sin(z*6+j*5)+.013*sin(z*17+1.3*j)))
   }
   c.lineTo(W,H);c.fillStyle=['#da985e','#c18149','#e6a35c'][j];c.fill()
  }
  rect(grad(horizon-.13*H,horizon+.1*H,'#ffcc8c00','#ffd19a38','#ffc67500'),0,horizon-.13*H,W,.23*H)
 }
 // A forward projection with an off-axis frustum keeps the course readable on hairpins.
 function point(x,y,s){
  if(side)return [W*.51+(s-hero.s)*sideScale,sideFloor+(hero.y-y)*sideScale,sideScale]
  let d=s-camS
  if(d<=.28)return null
  const k=F/d
  return [W*.5+(x-camX)*k-F*turn,horizon+(camY-y)*k,k]
 }
 function project(a){
  if(!hero||a.s<hero.s-2||a.s>hero.s+240)return null
  return point(a.x,a.y+2.91,a.s)?.slice(0,2)||null
 }
 function flags(s){
  let x=path(s),w=width(s)
  for(let d of beach?[-1]:[-1,1]){
   let xx=x+d*w,[u,v,k]=point(xx,height(xx,s),s)
   if(u<-k||u>W+k)continue
   rect(black,u-.072*k,v-1.8*k,.144*k,1.8*k)
   rect(ivory,u-.085*k,v-1.56*k,.17*k,.38*k);rect(red,u-.085*k,v-1.84*k,.17*k,.31*k)
   if(s%48===0){
    rect(black,u-.04*k,v-4.9*k,.08*k,3.46*k)
    shape(red,u,v-4.9*k,u+d*k,v-4.75*k,u+d*k,v-2.5*k,u,v-2.72*k)
    shape(ivory,u,v-4.26*k,u+d*k,v-4.11*k,u+d*k,v-3.46*k,u,v-3.61*k)
   }
  }
 }
 function gate(s){
  let x=path(s),w=width(s)+1,[u,v,k]=point(x,height(x,s),s)
  c.save();c.translate(u,v);c.scale(k,k)
  rect(black,-w-.48,-9.8,w*2+.96,2.19);rect(red,-w-.48,-7.76,w*2+.96,.18)
  for(let d of [-1,1]){
   rect(black,d*w-.48,-9.8,.96,11)
   for(let j=0;j<5;j++)rect(red,d*w-.48,-7+j*1.54,.96,.66)
   for(let j=0;j<7;j++)for(let i=0;i<4;i++)if((j+i)%2)rect(ivory,d*(w-.5*j)-.25,-9.8+i*.51,.51,.51)
  }
  label(s===46?'DUST  RIOT':s===LENGTH?'FINISH':s/1000+' KM',0,-8.12,1.71,ivory)
  c.restore()
 }
 const aft=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450]
 let detourView=false
 function row(s){
  let middle=path(s),w=width(s),a=[]
  // Keep the software terrain under the driver beyond the marked trail.
  // Preserve the indices used for grooves and the centre strip.
  const water=beach?waterY(s,clock):-Infinity
  const sample=xx=>point(xx,max(water,height(xx,s)),s)
  const detour=abs(hero.x-middle)
  for(const n of aft){
   const dx=abs(n)<=16?n*w/16:n+Math.sign(n)*(w-16)
   const xx=middle+(abs(n)===450?Math.sign(n)*max(450,detour+460):dx)
   a.push(sample(xx))
  }
  if(detourView){
   const edge=a[22],start=a[0]
   const bands=[]
   for(const side of [-1,1]){
    const r=[a[11+side*5]]
    for(let d=14;d<=246;d+=8){
     const xx=middle+side*d
     r.push(sample(xx))
    }
    r.push(side<0?start:edge)
    bands.push(r)
   }
   a.bands=bands
  }
  return a
 }
 function ribbon(a,b,index,off,span,col){
  let [x,y,k]=a[index],[xx,yy,l]=b[index]
  shape(col,x+k*off,y,x+k*(off+span),y,xx+l*(off+span),yy+.65,xx+l*off,yy+.65)
 }
 function groundBand(s,a,b,far){
  let salt=flat(s),mid=path(s),grade=height(mid,s+1)-height(mid,s)
  let fog=clamp((s-hero.s)/270,0,.79)
  for(const strip of a.bands?[-1,0,1]:[-1]){
   const u=strip<0?a:a.bands[strip],v=strip<0?b:b.bands[strip]
   for(let j=strip<0&&a.bands?6:0;j<(strip<0&&a.bands?16:u.length-1);j++){
    const [x,y]=u[j],[r,t]=u[j+1],[xx,yy]=v[j],[rr,tt]=v[j+1]
    if(max(x,r,xx,rr)<0||min(x,r,xx,rr)>W||min(y,t,yy,tt)>H)continue
    let road=strip<0&&j>=6&&j<16
    const lateral=r===x?0:(t-y)/(r-x)
    let light=clamp(grade*-.54+lateral*.31+(road?-.135:.003)+.032*sin(j*.83+s*.034)+.03*hash(s),-.3,.17)
    let col='rgb('+floor(236+light*121+salt*3)+','+floor(166+light*144+salt*51+fog*24)+','+floor(93+light*106+salt*84+fog*40)+')'
    if(night){
     const l=light*87+salt*15+fog*30
     col='rgb('+floor(56+l)+','+floor(74+l)+','+floor(99+l)+')'
    }else if(beach){
    const wet=clamp((j-6)/5,0,1)
    const l=light*70+fog*15
    col='rgb('+floor(242-57*wet+l)+','+floor(203-35*wet+l)+','+floor(148+3*wet+l)+')'
   }
   shape(col,x-.75,y-.35,r+.75,t-.35,rr+.75,tt+1,xx-.75,yy+1)
   }
  }
  if(detail&&s-hero.s<28&&a[11][1]<H&&b[11][1]>0){
   const k=(a[11][2]+b[11][2])*.5,dy=max(.2,b[11][1]-a[11][1])
   c.save();c.beginPath()
   for(let [x,y] of a)c.lineTo(x,y)
   for(let j=b.length-1;j>=0;j--)c.lineTo(b[j][0],b[j][1])
   c.clip()
   if(scale>.72)c.globalCompositeOperation='overlay'
   c.globalAlpha=.52*(1-clamp((s-hero.s)/28,0,1))
   const x=W*.5-F*turn-(camX%7)*k,y=b[11][1]+(s%7)*dy
   const sx=k*7/512,sy=dy*7/512
   c.translate(x,y);c.scale(sx,sy)
   rect(scale>.72?detail:lightGrain,-x/sx,-y/sy,W/sx,H/sy)
   c.restore()
  }
  if(s-hero.s<95){
   if(night)c.globalAlpha=.44
   for(let j of [8,11,14])for(let d of [-1,1]){
    let offset=1.02*d+sin(s*.023+j*.61)*.54
    ribbon(a,b,j,offset,.42,'#64371f37')
    ribbon(a,b,j,offset+.42,.081,'#ffe4a33f')
   }
   for(let i=0;i<(s-hero.s<25?18:2);i++){
    let k=7+floor(hash(s*3+i)*9),[x,y,f]=a[k],d=hash(s+11*i)*3-.6
    rect(i%2?'#793c2833':'#ffe1a659',x+d*f,y,.11*f+.1,.022*f+.35)
   }
  }
  if(beach)surf.band(s,far)
  const fade=clamp((280-s+hero.s)/92,0,1)
  c.globalAlpha=fade*(night?.57:1)
  if(s%5===0){
   let d=!beach&&hash(s+3)>.5?1:-1,x=mid+d*(width(s)+1+hash(s+2)*18)
   let [u,v,k]=point(x,height(x,s),s),r=k*(.22+hash(s)*1.25)
   if(u>-r&&u<W+r){
    oval('#9f542a8c',u-r*.5,v,r*1.29,r*.18)
    shape('#794736',u-r,v,u-.5*r,v-r*.71,u+r*.4,v-r*.82,u+r,v-.11*r,u+.47*r,v+r*.09)
    shape('#c77d4f',u-.5*r,v-r*.71,u+.41*r,v-r*.83,u+r,v-.1*r,u-.03*r,v-.29*r)
   }
  }
  if(s%16===0)flags(s)
  if(s===46||s>0&&s<=LENGTH&&s%1000===0)gate(s)
  c.globalAlpha=1
 }
 const seen=[],bursts=[]
 let spent=0
 // Track rounds separately from the reload clock. A weapon can be firing
 // every frame on the last tier, or still reloading long after a shot.
 function rounds(sim){
  for(const a of sim.list){
   const q=seen[a.i]??={}
   if(a.round>0&&q.round!==a.round)q.fired=sim.t
   q.round=a.round
   q.age=a.round&&!a.reboot&&!a.out?max(0,sim.t-q.fired):Infinity
  }
 }
 function mount(a,k,lean,roof){
  if(!armed||k<8)return
  const kind=weapon(a.model),rocket=kind==='rocket',pair=kind==='twin'
  const age=seen[a.i].age,level=tier(a),ink=!a.ammo?red:level===3?'#ffe955':level===2?'#ff9222':'#a2edff'
  const dest=!rocket&&age<.068?point(a.x+a.dx,a.y+1.91+a.dy,a.s+a.beam):null
  for(const d of pair&&!side?[-1,1]:[0]){
   const fired=!d||d===(a.round%2?1:-1)
   const recoil=fired?max(0,1-age/.103):0
   const u=side?1.04:lean*.76+d*.99,v=side?[-1.68,-1.56,-1.47,-1.48][series]:roof+(pair?.1:0)
   c.save();c.translate(u,v)
   if(side){
    line(black,.09,-.19,.32,.03,-.06,.49,.22)
    line(steel,.028,-.19,.31,.03,-.06,.49,.21)
    c.translate(-recoil*.12,0)
    if(rocket){
     rect(black,-.21,-.227,1.4,.455)
     rect(grad(-.21,.2,steel,iron,black),-.18,-.21,1.42,.42)
     for(let i of [-.19,.16,.83,1.16])rect(black,i,-.25,.11,.5)
     for(let i=0;i<3;i++)line('#ff9c22',.05,.39+i*.14,.081,.50+i*.14,-.081)
     rect(steel,1.2,-.24,.09,.48)
    }else{
     const h=pair?.12:.19
     rect(black,-.22,-h,.71,h*2)
     rect(steel,-.19,-h,.67,.036)
     rect(black,.46,-h*.42,.94,h*.84)
     rect(steel,.59,-h*.36,.8,.025)
     for(let i=0;i<5;i++)rect(iron,.52+.086*i,-h*.65,.05,h*1.3)
     rect(iron,1.29,-h*.6,.19,h*1.2)
     for(let i=0;i<4;i++)rect('#c7934e',-.15+i*.069,-h*.6,.042,h)
    }
    rect(ink,.19,-.054,.057,.07)
    c.translate(rocket?1.31:1.49,0)
   }else{
    // Sloping struts meet the cowl beneath the roofline, even on the
    // narrow Beetle and the Raid vehicles with elevated cargo racks.
    const base=pair?-.57*d:0
    for(let sign of [-1,1]){
     line(black,.074,sign*.063,0,base+sign*.086,.68)
     line(steel,.021,sign*.063,0,base+sign*.086,.68)
    }
    c.translate(0,recoil*.082)
    if(rocket){
     rect(black,-.32,-.28,.64,.42)
     oval(black,0,-.31,.24,.2);oval(steel,0,-.31,.203,.17)
     oval(black,0,-.31,.165,.136)
     oval(iron,0,-.11,.35,.31);oval(steel,0,-.11,.29,.265)
     oval(black,0,-.11,.26,.233);oval('#452621',0,-.11,.21,.179)
     for(let i=0;i<8;i++)oval('#f6bd60',cos(i*PI/4)*.309,-.11+sin(i*PI/4)*.273,.02)
     rect(ink,-.1,.071,.2,.039)
    }else{
     const r=pair?.124:.22
     rect(black,-.084,-.38,.168,.39)
     rect(iron,-.11,-.43,.22,.118)
     rect(steel,-.108,-.43,.216,.025)
     rect(black,-r,-.24,2*r,.41)
     rect(iron,-r+.02,-.215,2*r-.04,.33)
     rect(steel,-r+.03,-.195,2*r-.06,.03)
     rect(ink,-r*.54,-.098,r*1.08,.046)
     if(!pair)for(let j=0;j<4;j++)rect('#ddb45d',r+.01,-.15+j*.065,.101,.046)
    }
    c.translate(0,rocket?-.51:-.435)
   }
   if(fired&&age<.068){
    if(dest){
     // Draw in screen space from the animated muzzle, including pitch and lean.
     const m=c.getTransform(),dp=cv.width/W
     c.save();c.setTransform(dp,0,0,dp,0,0)
     line('#ff7829c2',pair?3:5,m.e/dp,m.f/dp,dest[0],dest[1])
     line('#fff9be',pair?1:2,m.e/dp,m.f/dp,dest[0],dest[1])
     c.restore()
    }
    const radius=(rocket?.44:pair?.19:.28)*(.66+recoil*.42)
    oval('#ff862886',0,0,radius*1.32);oval('#ffe05a',0,0,radius*.75);oval(ivory,0,0,radius*.46)
   }
   if(!rocket&&fired&&age<.28){
    const t=age,sign=d||1
    c.translate(sign*(.22+3*t)*(side?-1:1),.4-3*t+9*t*t)
    c.rotate(t*29);rect('#f1b954',-.069,-.027,.138,.054);rect(ivory,-.06,-.021,.1,.012)
   }
   c.restore()
  }
 }
 function missile(a,t){
  // Sample the same launch and impact coordinates as the host. Unlike a
  // tracer this trail stays in world space after the driver veers away.
  const at=f=>point(a.rx+(a.ex-a.rx)*f,a.ry+(a.ey-a.ry)*f,a.rs+(a.es-a.rs)*f)
  const tip=at(t),tail=at(max(0,t-.07))
  if(!tip||!tail)return
  const [x,y,k]=tip
  if(x<-3*k||x>W+3*k||y<-3*k||y>H+3*k)return
  c.save()
  for(let i=10;i>0;i--){
   if(t<i*.025)continue
   const p=at(t-i*.025)
   if(!p||p[2]>H*.32)continue
   const r=p[2]*(.21+i*.065)
   c.globalAlpha=(11-i)*.066
   c.drawImage(smoke,p[0]-r,p[1]-r,2*r,2*r)
  }
  c.globalAlpha=1
  line('#ff622baf',max(2,k*.18),tail[0],tail[1],x,y)
  line('#fff496',max(1,k*.077),tail[0],tail[1],x,y)
  c.translate(x,y);c.rotate(Math.atan2(y-tail[1],x-tail[0]))
  const size=max(k,10)
  c.scale(size,size)
  shape(black,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11)
  rect(steel,-.21,-.08,.33,.057)
  oval('#ff782195',-.2,0,.25);oval(ivory,-.2,0,.105)
  c.restore()
 }
 function effects(sim,dt){
  while(spent<sim.spent.length){
   const o=objects[sim.spent[spent++]]
   bursts.push({x:o.x,s:o.s,y:height(o.x,o.s),t:0})
  }
  for(const a of sim.list){
   const q=seen[a.i]??={}
   if(a.round&&a.rocketT>=0&&a.exploded!==a.round){
    const t=(sim.t-a.rocketT)/ROCKET_TIME
    if(t>=0&&t<=1)missile(a,t)
   }
   if(a.exploded&&a.exploded!==q.exploded)bursts.push({x:a.ex,y:a.ey,s:a.es,t:0})
   q.exploded=a.exploded
   if(a.wreck&&q.wreck!==a.wreck)bursts.push({x:a.x,s:a.s,y:a.y,t:0,driver:true})
   if(a.det&&q.det!==a.det)bursts.push({x:a.tx,s:a.ts,y:a.ty,t:0})
   if(a.use&&q.use!==a.use&&a.used!==1)bursts.push({x:a.ox,s:a.os,y:a.oy,t:0,kind:a.used})
   if(a.used===1&&sim.t-a.useT<.8){
    const t=clamp((sim.t-a.useT)/.8,0,1),b=point(a.ox+t*(a.tx-a.ox),a.oy+t*(a.ty-a.oy)+20*t*(1-t),a.os+t*(a.ts-a.os))
    if(b){oval(black,b[0],b[1],b[2]*.24);oval('#ff7821',b[0],b[1],b[2]*.17)}
   }
   q.wreck=a.wreck;q.det=a.det;q.use=a.use
  }
  for(let i=bursts.length-1;i>=0;i--){
   const b=bursts[i],t=b.t+=dt,life=b.kind===3?4:b.kind===2?.65:2.2
   if(t>life){bursts.splice(i,1);continue}
   const p=point(b.x,b.y,b.s)
   if(!p)continue
   const [x,y,k]=p
   if(x<-6*k||x>W+6*k||k>H*.5)continue
   c.save();c.translate(x,y);c.scale(k,k)
   c.globalAlpha=clamp((life-t)*1.7,0,1)
   if(b.kind===2){
    c.beginPath();c.ellipse(0,0,22*t,4*t,0,0,PI*2);c.lineWidth=.145;c.strokeStyle='#de92ff';c.stroke()
   }else{
    for(let j=0;j<16;j++){
     const r=(1+hash(23*j))*min(1,.2+4*t),u=cos(j*2.4)*r*1.2,v=-r*(1+.6*sin(j))-t*2
     const g=c.createRadialGradient(u,v,0,u,v,r*1.8)
     if(!b.kind&&t<.5+.18*hash(j)){g.addColorStop(0,'#fffadc');g.addColorStop(.38,'#ffb911');g.addColorStop(.72,'#fc4300bd')}
     else{g.addColorStop(0,'#26242bd9');g.addColorStop(.51,'#504b49b3')}
     g.addColorStop(1,'#52453700');oval(g,u,v,r*1.8)
    }
    if(b.driver){
     c.translate(6*t,-1.3-max(0,t*(10-6*t)));c.rotate(t*6)
     line(black,.36,0,-.3,0,.37);oval(steel,0,-.57,.22)
     for(let d of [-1,1]){line(black,.145,0,-.21,d*.52,-.36,d*.73,.06);line(iron,.18,0,.27,d*.32,.61,d*.46,1.02)}
    }
   }
   c.restore()
  }
 }
 // The software chase sprite hides the hood. Stage 42 on the visible
 // rear deck in shell coordinates so he follows body roll and landings.
 // The mallet reaches down and to screen left of the body. Its impact,
 // arc sparks and the center of each repair socket share one anchor.
 const sockets=[[-.66,-1.045],[0,-.962],[.66,-1.045]]
 const stations=[[0,-1.77],...sockets.map(([x,y])=>[x+.42,y-.101])]
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
 let exhaust
 function soot(){
  // A cached turbulent puff. Motion, spread and opacity are driven by
  // the local panel, independently of the sand and weapon effects.
  const tex=document.createElement('canvas')
  tex.width=tex.height=80
  const g=tex.getContext('2d')
  for(let i=0;i<23;i++){
   const x=19+hash(i+631)*42,y=19+hash(i+622)*42,r=9+hash(i+618)*10
   const f=g.createRadialGradient(x,y,0,x,y,r)
   f.addColorStop(0,y<35?'#534e47ae':'#151418d4');f.addColorStop(.58,'#27242675');f.addColorStop(1,'#211d1f00')
   g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)
  }
  return tex
 }
 function plating(stage){
  const cut=stage>1?.065:0
  const metal=grad(-.14,.145,...(stage>1?['#d6cab7','#84756a','#332f2d']:['#f8ffff','#b5ccdb','#4a5972']))
  shape(metal,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-cut,-.16,.126,-.237,.126,-.29,.067)
  line('#f7f9e9',.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08)
  for(let j=-1;j<=1;j++){
   const v=.066*j
   line(black,.043,-.159,v-.014,.141,v-.014)
   line(steel,.011,-.135,v+.01,.153,v+.01)
  }
  for(const d of [-1,1]){
   rect(stage>1?'#71351a':'#0a3583',.206*d-.024,-.101,.048,.202)
   for(const z of [-.075,.075])oval(ivory,.206*d,z,.015)
  }
  if(stage){
   oval('#20141180',-.127,.007,.074,.063)
   line('#26201f',.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124)
   line(ivory,.012,-.2,-.13,-.098,-.03,-.138,.025)
  }
 }
 // Fitted to the narrow Beetle engine cover, the Apex intake shelf,
 // and each Raid shell. Scale the mallet and strike coordinates together.
 const rearDeck=[
  [.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],
  [[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]
 ]
 const sill=[.72,.76,-.145]
 const serviceOf=(sim,a)=>sim.services?.[a.i]??(a===hero?sim.service:null)
 // Track transitions even for drivers behind the camera, or old damage
 // will throw a fresh panel across the screen when a rival overtakes.
 const damageFx=[]
 function trackDamage(sim){
  for(const a of sim.list){
   const job=serviceOf(sim,a)
   if(!job||a.out||a.reboot){damageFx[a.i]=null;continue}
   let effects=damageFx[a.i]
   if(!effects||effects.job!==job){
    effects=damageFx[a.i]={job,panels:job.damage.map(previous=>({previous,lost:-10,fixed:-10}))}
   }
   for(let i=0;i<3;i++){
    const fx=effects.panels[i],n=job.damage[i]
    if(n>=24&&fx.previous<24)fx.lost=job.clock
    if(n<fx.previous)fx.fixed=job.clock
    fx.previous=n
   }
  }
 }
 function repairDeck(service,a,k){
  const {clock,damage}=service
  const [sx,sy,dy]=side?sill:series===3?rearDeck[3][a.model]:rearDeck[series]
  const distant=a!==hero&&k*sx<17
  c.save()
  c.translate(0,dy);c.scale(sx,sy)
  for(let i=0;i<3;i++){
   const [x,y]=sockets[i],n=damage[i],fx=damageFx[a.i].panels[i],d=i===0?-1:1
   const stage=n>=24?4:n>=16?3:n>=8?2:n?1:0
   const since=clock-fx.fixed,age=clock-fx.lost
   c.save();c.translate(x,y)
   c.lineJoin='round'
   const target=service.active&&service.panel===i
   rect('#07101b',-.311,-.153,.622,.306)
   if(target||since<.29){
    const border=since<.29?'#78ffbf':'#ffbd40'
    for(const sign of [-1,1])line(border,.034,sign*.2,-.16,sign*.315,-.16,sign*.315,.16,sign*.2,.16)
   }
   if(distant){
    // At less than ten pixels per plate only draw the outer silhouette.
    if(stage<4)rect(stage>1?iron:steel,-.27,stage===3?-.26:-.11,.54,.22)
    if(stage>=2){
     exhaust??=soot()
     const t=(clock+5+i*.31+a.i*.17)%1
     c.globalAlpha=.30+.16*(stage-2)
     c.drawImage(exhaust,-.5+d*t*.3,-.85-t*.64,1,1)
    }
    c.restore();continue
   }
   if(stage>=2){
    for(let j=-2;j<=2;j++)rect(iron,.084*j-.024,-.126,.048,.248)
    line('#dc581d',.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05)
    line('#ffd069',.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07)
    oval('#ff5c1488',0,0,.126+.03*sin(clock*19),.084)
   }
   if(stage<4){
    c.save()
    const loose=stage===3
    c.translate(0,(loose?-.144:stage===2?-.042:0)-.09*max(0,1-since/.18)**2)
    c.rotate(d*(loose?.46+.082*sin(clock*27):stage===2?.108:0))
    plating(stage)
    c.restore()
   }
   if(stage>=2){
    exhaust??=soot()
    const rate=.64+min(1,a.v/67)*.52
    for(let j=0;j<9;j++){
     const age=(clock*rate+8+j/9+i*.31+a.i*.17)%1
     const size=.32+age*(.67+.21*stage),drift=(side?-.81-min(2,a.v*.037):i===1?-.33:d*.5)*age
     c.save()
     c.globalAlpha=(.176*(stage-1)+.08)*(1-age)**1.12
     c.translate(d*.196+drift+age*.13*sin(j*32+clock*6),-.055-age*(.91+stage*.32))
     c.rotate(j*5.1+age*.8)
     c.drawImage(exhaust,-size/2,-size/2,size,size)
     c.restore()
    }
   }
   if(age>=0&&age<.84){
    // A detached sheet tumbles towards the chase lens, plus four bolts.
    c.save()
    c.globalAlpha=min(1,(.84-age)*6)
    c.translate(d*age*(i===1?1.75:2.7),age*(6.3*age-3.8))
    c.rotate(age*12*d)
    const k=1+age*1.6
    c.scale(k,k*cos(age*16))
    plating(3)
    c.restore()
    for(let j=0;j<4;j++){
     const u=age*(j+1)*1.65
     oval(steel,d*u*.8,age*age*7-u,.028)
    }
   }
   c.restore()
  }
  if(service.active&&!a.done)mechanic(service)
  c.restore()
 }
 function mechanic({elapsed,travel,panel,hit,from}){
  const [x,y]=stations[from+1],[tx,ty]=stations[panel+1]
  const u=smooth(travel),dx=tx-x,dy=ty-y,cycles=from===-1?5:3,phase=travel*cycles
  const sway=sin(phase*2*PI)*.024,blue='#144dcc',white='#eff7ff'
  c.save();c.translate(x+dx*u,y+dy*u);c.scale(.85,1)
  c.lineJoin=c.lineCap='round'
  oval('#07102488',0,0,.44,.105)
  // Each diagonal pair keeps its last contact while the opposite pair steps.
  for(let f of [-1,1])for(let d of [-1,1]){
   const off=f*d>0?.5:0,n=floor(phase-off),t=(phase-off-n)/.43
   const from=n<=0?0:n===cycles?1:smooth((n+off-.29)/cycles)
   const to=n<0?0:n>=cycles-1?1:smooth((n+off+.71)/cycles)
   const advance=from+(to-from)*smooth(t)-u
   const lift=n>=0&&n<cycles&&t<1?.085*sin(PI*t)**2:0
   const fx=min(d*(.36+.061*f)+advance*dx,(1.31-x-dx*u)/.85),fy=.096*f+advance*dy-lift
   const knee=d*.386+advance*dx*.4,h=-.21+f*.069-lift*.55+hit*.029
   const limb=[sway,-.136,knee,h,fx,fy]
   line(black,.085,...limb);line(f<0?iron:steel,.044,...limb)
   line(f<0?steel:white,.042,knee,h,knee*.5+fx*.5,(h+fy)*.5)
   oval(iron,knee,h,.052);oval(white,knee,h,.027)
   oval(black,fx,fy,.068,.033);oval(steel,fx,fy-.018,.053,.02)
  }
  const dip=.048*hit+.008*sin(elapsed*12)
  const stem=.268+.042*sin(elapsed*16),pulse=elapsed%1.4
  line(black,.022,.117,-.2,stem,-.63+dip)
  const lit=pulse<.14||pulse>.24&&pulse<.35
  if(lit)oval('#ff520063',stem,-.63+dip,.094)
  oval(lit?'#ff4d08':'#611d11',stem,-.63+dip,.041)
  if(lit)oval('#fff6ad',stem,-.64+dip,.022)
  c.save();c.translate(sway,dip);c.rotate(sway*3)
  rect(black,-.142,-.27,.284,.208);rect(blue,-.116,-.246,.232,.153)
  label('42',0,-.112,.142,white)
  const shell=grad(-.467,-.23,white,'#b9d3ec','#44546b')
  line(black,.25,-.114,-.341,.114,-.341)
  line(shell,.21,-.114,-.35,.114,-.35)
  line(blue,.053,-.163,-.433,.163,-.433)
  for(const d of [-1,1]){
   const u=d*.098,v=-.323
   oval(black,u,v,.099);oval('#56f1ff',u,v,.066);oval('#041023',u,v,.042)
   oval(white,u-.022,v-.019,.017)
  }
  c.restore()
  line(black,.077,.13,-.18,.26,-.13,.172,.082)
  line(white,.041,.13,-.18,.26,-.13,.172,.082)
  oval(blue,.172,.082,.062,.047)
  // The wooden shaft swings around the blue gripper. The rubber head
  // touches down at the same instant as the repair tick in the simulation.
  c.save();c.translate(-.2,-.17+.055*hit);c.rotate(.97-1.24*hit)
  line('#663712',.06,.05,0,-.307,0);line('#ecbe7e',.038,.05,0,-.307,0)
  line('#10121a',.175,-.307,-.05,-.307,.05)
  line('#363b48',.139,-.307,-.051,-.307,.051)
  oval('#171822',-.307,-.091,.082,.041)
  oval(blue,0,0,.065);oval(white,0,-.023,.039,.023)
  c.restore()
  if(hit>.88){
   for(let i=0;i<7;i++){
    const a=i*.94,r=.11+.11*hash(i+floor(elapsed*24))
    line(i%2?ivory:'#ff9c19',.025,-.5,.1,-.5+r*cos(a),.1+r*sin(a))
   }
   oval('#fff6c0',-.5,.1,.066)
  }
  c.restore()
 }
 function buggy(a,service){
  const [x,y,k]=point(a.x,a.y,a.s),col=paint[a.model],z=height(a.x,a.s),g=point(a.x,z,a.s)
  if(x<-4*k||x>W+4*k||y<0||y>H+4*k)return
  c.save();c.translate(...g.slice(0,2));c.scale(k,k)
  c.globalAlpha=clamp(.71-(a.y-z)*.11,.1,.7);oval('#51291e',-.17,.015,1.87,.28);c.restore()
  c.save();c.translate(x,y);c.scale(k,k)
  const roll=clamp(a.roll,-.28,.28),tall=a.model===2?.21:a.model===1||a.model===3?-.12:0
  const lean=clamp((a.vx/max(8,a.v)-turn)*.58,-.33,.33)
  const sink=.27*a.land*sin(a.land*14)+.025*sin(a.s*1.9)-min(.13,a.air*.7)
  for(let d of [-1,1]){
   c.save();c.translate(d*1.24,-.53-roll*d);c.rotate(-roll*.55)
   rect(black,-.34,-.45,.68,.96)
   rect(iron,-.24,-.47,.49,.95)
   for(let i=0;i<10;i++){
    let yy=-.46+((a.s*.78+i*.1)%.98)
    shape('#1a1a1e',-.35,yy,0,yy+.06,.35,yy,.35,yy+.064,0,yy+.117,-.35,yy+.064)
    line('#5f554a',.012,-.3,yy,0,yy+.06,.3,yy)
   }
   rect('#c8995d6b',.26,-.41,.035,.82);c.restore()
   line(black,.083,d*.35,-.45,d*1.29,-.51-roll*d,d*.67,-1.05)
   line(steel,.033,d*.35,-.47,d*1.29,-.53-roll*d)
   line(black,.118,d*1.2,-.58-roll*d,d*.76,-1.25+sink)
   for(let i=0;i<7;i++){
    let t=i/7
    line(i%3?coil(a):steel,.044,d*(1.14-.44*t),-.58-roll*d*(1-t)-t*(.65-sink),d*(1.25-.44*t),-.65-roll*d*(1-t)-t*(.65-sink))
   }
  }
  c.translate(0,sink);c.rotate(-roll)
  if(series&&ready){
   // Sprite silhouettes differ by class and roof equipment.
   mount(a,k,lean,series===1?-2.49:series===2?-2.02:a.model===0?-2.67:-2.31)
   shell(a,false)
   if(service)repairDeck(service,a,k)
   for(let d of [-1,1]){
    const ex=d*(series===1?.46:series===2?.164:.68)
    if(a.boost){
     shape('#51e9ff',ex-.09,-.81,ex,.04+sin(a.s)*.08,ex+.09,-.81)
     shape(ivory,ex-.05,-.81,ex,-.32,ex+.05,-.81)
    }
    if(a.ram>1.34&&a.dir===d){
     const dist=d*(1+2.6*sin((1.8-a.ram)*6.82))
     rect(iron,0,-.89,dist,.16);rect(col,dist-.19,-1.1,.38,.62)
    }
   }
   c.restore();return
  }
  let roof=-1.88-tall
  mount(a,k,lean,roof-.07)
  rect(black,-.88,-1.17,1.76,.74)
  shape(col,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97)
  shape('#112934',-.83,-1.27,lean-.69,roof,lean+.69,roof,.83,-1.27)
  shape('#275063',lean-.67,roof,lean+.4,roof,-.78,-1.28)
  for(let d of [-1,1]){
   line(black,.1,.86*d,-1.13,lean+d*.68,roof)
   line(black,.065,-.66*d,-1.25,lean+d*.62,roof)
   line(steel,.019,.89*d,-1.21,lean+.71*d,roof)
   rect(black,d*.83-.2,-1.15,.4,.22);rect('#ff2312',d*.83-.16,-1.11,.32,.105)
   rect('#ffc477',d*.83-.14,-1.1,.25,.026)
   oval(steel,d*.6,-.71,.133);oval(black,d*.6,-.71,.097)
   if(a.boost){
    shape('#51e9ff',d*.69,-.7,d*.6,-.12+sin(a.s)*.08,d*.49,-.7)
    shape(ivory,d*.65,-.7,d*.6,-.32,d*.55,-.7)
   }
   if(a.ram>1.34&&a.dir===d){
    let dist=d*(1+2.6*sin((1.8-a.ram)*6.82))
    rect(iron,0,-.89,dist,.16);rect(col,dist-.19,-1.1,.38,.62)
   }
  }
  rect(black,-.54,-1.23,1.08,.39)
  for(let j=-4;j<=4;j++)rect(steel,j*.107-.014,-1.17,.029,.27)
  rect(iron,-.84,-.61,1.68,.102);rect(steel,-.84,-.62,1.68,.028)
  rect(black,lean-.82,roof-.12,1.64,.17);rect(col,lean-.8,roof-.099,1.6,.084)
  if([1,3,4].includes(a.model)){
   for(let d of [-1,1])rect(d===1?iron:black,d*.72,-1.64,.084,.33)
   rect(black,-1.18,-1.76,2.36,.17);rect(col,-1.16,-1.75,2.32,.064)
  }
  rect('#142535',-.28,-1.62,.56,.34);label(nums[a.model],0,-1.33,.33,ivory)
  line(steel,.018,-.86,-1.37,-.22,-1.37)
  line('#ffefb688',.015,.66,-1.34,1.12,-1.23)
  for(let d of [-1,1]){
   line(black,.032,d*.49,-.48,d*.79,-.78,d*1.11,-.78)
   line(steel,.025,d*.53,-.48,d*.83,-.78)
   rect('#e13a09',d*.84-.15,-1.04,.29,.032)
   rect(iron,lean+d*.72-.06,roof-.17,.12,.088)
   for(let i=0;i<4;i++)oval(steel,d*(.31+.08*i),-.53,.017)
  }
  line(black,.022,.82,-1.29,.97,-2.72)
  shape(red,.97,-2.72,1.51+sin(a.s*.54)*.07,-2.49,.94,-2.38)
  if(a.model===0||a.model===2){
   // Rear-mounted spare, clamped with two safety straps.
   c.save();c.translate(0,-1.03);c.scale(1,.67)
   let tire=grad(-.5,.46,'#4f4842','#18181c','#352f2b')
   oval(tire,0,0,.49)
   for(let n=0;n<24;n++){
    c.rotate(PI/12);rect(n%2?'#242429':'#393736',-.047,-.507,.093,.075)
   }
   oval(iron,0,0,.31);oval(black,0,0,.253)
   for(let n=0;n<8;n++){c.rotate(PI/4);line(steel,.023,0,0,0,.227)}
   oval('#676157',0,0,.112);oval(black,0,0,.059)
   for(let d of [-1,1])line('#a0804e',.04,-.42,d*.41,.42,-d*.41)
   c.restore()
  }
  if(a.hit>.29){c.globalAlpha=.3;rect('#ff5d0a',-.91,-1.26,1.82,.61)}
  if(service){c.globalAlpha=1;repairDeck(service,a,k)}
  c.restore()
 }
 function profile(a,service){
  let [x,y,k]=point(a.x,a.y,a.s),col=paint[a.model]
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(-a.pitch)
  let sink=.42*a.land*sin(a.land*14)
  for(let d of [-1,1]){
   let j=1.45*d
   line(black,.12,j,-.58,d*.62,-1.29+sink)
   for(let n=0;n<7;n++)line(n%3?coil(a):steel,.06,j-d*(n*.11),-.66-n*(.1-sink/7),j-d*(n*.11+.11),-.51-n*(.1-sink/7))
  }
  c.save();c.translate(0,sink)
  if(series&&ready)shell(a,true)
  else {
  shape(black,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64)
  shape('#245364',-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44)
  line(black,.07,-.59,-1.96,.24,-1.34)
  shape(col,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22)
  shape(black,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86)
  line(steel,.06,-.91,-.69,.83,-.69)
  rect(col,-.86,-2.09,1.38,.092)
  rect(ivory,1.93,-1.2,.209,.122);rect(red,-1.91,-1.28,.14,.12)
  line(black,.026,-1.41,-1.14,-1.55,-2.93);shape(red,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6)
  label(nums[a.model],-.21,-.94,.41,ivory)
  }
  if(night)moon.profileGlow()
  mount(a,k,0,0)
  if(service&&!a.out&&!a.reboot)repairDeck(service,a,k)
  c.restore()
  for(let d of [-1,1]){
   c.save();c.translate(d*1.45,-.56+min(.1,a.air));c.rotate(a.s*1.7)
   oval(black,0,0,.58);oval(iron,0,0,.47);oval(black,0,0,.41);oval(col,0,0,.32);oval(black,0,0,.27)
   for(let j=0;j<18;j++){
    c.rotate(PI/9);rect('#363338',-.079,-.61,.164,.08)
    if(j%2===0)line(steel,.028,0,0,0,.26)
   }
   oval(col,0,0,.088);c.restore()
  }
  c.restore()
 }
 let clouds=[],impacts=[]
 function emit(a,dt){
  let hit=a.land>.19&&a.land>(impacts[a.i]||0)+.035
  impacts[a.i]=a.land
  if(!dt||a.v<2||a.air>.06)return
  let near=abs(a.s-hero.s)<16,str=(1-flat(a.s)*.52)*(.23+a.v/43+abs(a.steer)*.6)
  let count=hit?(near?95:13):floor(random()+dt*(near?122:25)*str)
  for(let i=0;i<count;i++){
   let d=random()>.5?1:-1,grit=near&&random()<.69,v=(hit?8.8:4.2*str)*random()
   let x=a.x+d*1.23,s=a.s-1.38+random()*.39
   if(beach&&x-path(s)>swash(s,clock))continue
   clouds.push({x,s,y:height(x,s)+.15,vx:a.vx*.37+d*(1+v),vy:v*(grit?1:.38),vs:side?a.v*(hit?.54:.34)-random()*5:-random()*3,t:0,r:grit?.014+random()*.045:.72+random()*.66,grit})
  }
 }
 function particles(dt){
  const live=[]
  for(const a of clouds){
   a.t+=dt;if(a.t>1.24||a.s<hero.s-36||a.grit&&a.y<height(a.x,a.s))continue
   a.x+=a.vx*dt;a.y+=a.vy*dt;a.s+=a.vs*dt;a.vy-=dt*(a.grit?9.81:1.25)
   let pos=point(a.x,a.y,a.s)
   if(!pos||a.s>hero.s+164)continue
   live.push(a)
   let [x,y,k]=pos,r=k*(a.r+(a.grit?0:a.t*2.51))
   if(y-r>H||x+r<0||x-r>W)continue
   if(a.grit){c.globalAlpha=.8*(1-a.t/1.24);oval('#8a441e',x,y,min(2.2,r*.47),min(1.5,r*.3))}
   else{c.globalAlpha=(1-a.t/1.24)**2*(side?.57:.42);c.drawImage(smoke,x-r,y-r,2*r,2*r)}
  }
  clouds=live;c.globalAlpha=1
 }
 function trackside(a,service,storm){
  let gap=max(0,a.y-height(a.x,a.s))
  sideScale=min(W/10.6,H/(7.25+.8*gap));sideFloor=H*(.68-.36*clamp(gap/8,0,1))
  horizon=H*.49-gap*sideScale*.29
  sky()
  let d=W/sideScale
  if(night){
   const drums=[];moon.add(drums,a.s-d,a.s+d)
   for(const drum of drums)moon.drum(drum,clock,0,W,H)
  }
  for(let n=floor(a.s-d);n<=a.s+d;n++){
   let u=point(a.x,height(a.x,n),n),v=point(a.x,height(a.x,n+1),n+1)
   let grade=(u[1]-v[1])/sideScale
   let shade=clamp(grade*1.9,-.75,.75)
   shape(night?'#344965':'rgb('+floor(232+22*shade)+','+floor(156+38*shade)+','+floor(75+31*shade)+')',u[0]-.6,u[1],v[0]+.6,v[1],v[0]+.6,H,u[0]-.6,H)
   line(night?'#64819f':'#ffdb8d',2,u[0],u[1],v[0],v[1])
   for(let i=1;i<16;i++){
    const t=hash(n+i*2.16)
    rect(i%2?'#893d272c':'#ffcd7888',u[0]+t*sideScale,u[1]+(v[1]-u[1])*t+hash(n*i*.06)*H*.44,sideScale*.062,1.6)
   }
  }
  if(detail){
   c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.50
   const scale=sideScale*8/512,offset=(a.s%8)*sideScale
   c.translate(-offset,sideFloor);c.scale(scale,scale*.43)
   rect(detail,offset/scale,0,W/scale,(H-sideFloor)/(scale*.43))
   c.restore()
  }
  if(storm)stormBank(storm,W,H)
  if(lighting)shafts(a,series,lighting,true)
  oval('#59311d6e',W*.51,sideFloor+gap*sideScale,sideScale*2.4,sideScale*.092)
  profile(a,service)
 }
 function cargo(o){
  const pt=point(o.x,height(o.x,o.s),o.s)
  if(!pt)return
  const [x,y,k]=pt
  if(x<-k*3||x>W+k*3||y<-k*4)return
  const hue={bomb:'#ff982c',emp:'#bc71ff',smoke:'#b5c6d8',nitro:'#38e9ff',repair:'#74ffa2',shield:'#579aff',fury:'#ff7b22'}[o.kind]
  const far=clamp((o.s-hero.s)*.014,1,2.5)
  c.save();c.translate(x,y);c.scale(k,k)
  oval('#491c1088',0,.04,1.45,.22)
  if(hue){
   rect(hue+'33',-.49,-6,.98,5);rect(black,-.8,-1.35,1.6,1.35)
   for(let d of [-1,1]){rect(iron,d*.66-.07,-1.33,.14,1.28);rect(hue,d*.49-.035,-1.27,.07,1.16)}
   rect(hue,-.81,-1.3,1.62,.14)
   oval(black,0,-2.4*far,.75*far);oval(hue,0,-2.4*far,.68*far)
   label(({bomb:'B',emp:'E',smoke:'S',nitro:'N',repair:'+',shield:'S',fury:'F'})[o.kind],0,-2.09*far,.87*far,black)
  }else{
   if(o.kind==='tires')for(let i=0;i<3;i++){
    rect(i===1?'#38373a':black,-.85,-.36*(i+1),1.7,.33)
    oval(iron,0,-.36*(i+1),.85,.079)
   }
   else if(o.kind==='barrel'){
    rect('#a44129',-.56,-1.24,1.12,1.24);oval(iron,0,-1.24,.56,.1)
    for(let h of [.3,.93])rect(steel,-.58,-h,1.16,.09)
   }else{rect('#42342f',-1,-.94,2,.94);rect(iron,-.66,-1.22,1,.42);for(let j=-3;j<=3;j++)rect(steel,j*.19,-.87,.06,.74)}
   shape('#ffc756',0,-2.83*far,.73*far,-1.53*far,-.73*far,-1.53*far);label('!',0,-1.71*far,.91*far,black)
  }
  c.restore()
 }
 function launchSigns(o){
  for(let d of [-1,1]){
   const x=path(o.s)+d*width(o.s),pt=point(x,height(x,o.s),o.s)
   if(!pt)continue
   const [u,v,k]=pt
   rect(black,u-.12*k,v-4*k,.24*k,4*k);rect('#ffbb26',u-.65*k,v-4*k,1.3*k,2.3*k)
   for(let h of [3.8,3]){line(black,k*.24,u-.54*k,v-(h-.52)*k,u,v-h*k);line(black,k*.24,u,v-h*k,u+.54*k,v-(h-.52)*k)}
  }
 }
 function firebomb(sim,e){
  if(sim.t<e.at||sim.t-e.at>4.35||e.s<hero.s-10||e.s>hero.s+160)return
  const q=throwPath(sim,e),t=q.age-1.35
  const target=point(q.tx,q.ty,-q.tz)
  if(target){
   const [x,y,k]=target,r=2.6*k
   if(x+r>=0&&x-r<=W&&y< H+2*k&&y>=0){
    c.save();c.translate(x,y)
    if(t<0){
     const h=max(3,.25*r)
     oval('#ff2d144d',0,0,r,h)
     c.lineWidth=max(2,.07*k);c.strokeStyle='#ff3d15';c.stroke()
     oval('#ffe15d22',0,0,r*(1-q.u),h*(1-q.u))
     c.strokeStyle='#ffed96';c.stroke()
     const size=max(k,10)*(1+.12*sin(sim.t*22))
     shape('#fd3917',0,-2.6*size,-size,-.8*size,size,-.8*size)
     label('!',0,-1.02*size,1.3*size,ivory)
    }else{
     const heat=clamp((3-t)*2,0,1)
     c.globalAlpha=heat
     oval('#e92e0e93',0,0,r,.24*r)
     oval('#ffb30e9b',0,0,.8*r,.19*r)
     const light=c.createRadialGradient(0,-.2*r,0,0,-.2*r,1.35*r)
     light.addColorStop(0,'#ffdc47ed');light.addColorStop(.54,'#ff590698');light.addColorStop(1,'#ff440000')
     rect(light,-1.35*r,-1.55*r,2.7*r,2.7*r)
     for(let i=0;i<22;i++){
      const phase=sim.t*(1.39+hash(i))+i*.33,life=phase-floor(phase)
      const dx=(i/21-.5)*1.78*r,dy=.12*r*sin(i*8.91)
      const rad=r*(1-life)*(.21+.07*hash(i))
      const h=(.24+.68*sin(life*PI)+max(0,.31-t))*r
      const drift=sin(i*6.7+sim.t*14)*.16*r
      const tongue=(color,a,b)=>{
       c.beginPath();c.moveTo(dx-a,dy)
       c.quadraticCurveTo(dx-1.1*a,dy-.44*b,dx+drift,dy-b)
       c.quadraticCurveTo(dx-.2*drift+1.72*a,dy-.35*b,dx+a,dy)
       c.fillStyle=color;c.fill()
      }
      tongue('#ff570aca',rad,h)
      tongue('#ffce28e8',rad*.77,h*.65)
      tongue('#fff4cc',rad*.55,h*.36)
      oval('#ffe762',dx+drift,dy-h-life*r*.5,max(.6,.014*r))
     }
    }
    c.restore()
   }
  }
  if(t>=0)return
  const tip=point(q.x,q.y,-q.z)
  if(!tip)return
  const [x,y,k]=tip
  const size=max(16,k)
  for(let j=5;j>=1;j--){
   if(q.age<j*.032)continue
   const old=throwPath(sim,{...e,at:e.at+j*.032})
   const tail=point(old.x,old.y,-old.z)
   if(tail)oval('#ff782487',tail[0],tail[1],size*(6-j)*.046)
  }
  c.save();c.translate(x,y);c.scale(size,size)
  oval('#ff531950',0,0,.58);oval('#ffb52b',0,0,.33)
  c.rotate(q.age*15)
  rect(black,-.135,-.18,.27,.44);rect(black,-.06,-.34,.12,.18)
  rect('#fefae7',-.106,-.067,.212,.18)
  oval('#ff5212',0,-.39,.16,.27);oval('#fff9bf',0,-.4,.098,.18)
  c.restore()
 }
 function roadPiece(o,sim){
  const x=path(o.s)+o.d*(width(o.s)+o.q)
  const pt=point(x,height(x,o.s),o.s)
  if(!pt)return
  const [u,v,k]=pt
  if(u<-k*3||u>W+k*3||v<0||v>H+k*5)return
  c.save();c.translate(u,v);c.scale(-o.d*k,k)
  if(o.type===3){
   const color=o.hostile?'#f6421b':'#edb536'
   rect(black,-.061,-4.88,.122,5)
   shape(color,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35)
   line(black,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29)
   if(o.hostile)label('!',-.5,-2.67,.77,black)
   for(let i=0;i<3;i++){
    oval(black,0,-.24*i-.15,.54,.15)
    rect(iron,-.47,-.24*i-.24,.92,.055)
   }
  }else if(roadArt.naturalWidth){
   const size=224/(o.type?43:60)
   oval('#45241b88',-.25,.018,o.type?1.7:.63,o.type?.21:.093)
   c.drawImage(roadArt,224*(o.seed%8),224*o.type,224,224,-.5*size,-.76*size,size,size)
   if(o.hostile){
    const event=sim.throws?.find(e=>e.s===o.s+3)
    const t=event?clock-event.at:0
    if(t>0&&t<.68){
     const swing=Math.sin((t/.68)**.65*PI)*1.6
     line(black,.17,.18,-1.48,.18+.69*sin(swing),-1.48-.69*cos(swing))
     oval(iron,.18+.69*sin(swing),-1.48-.69*cos(swing),.11,.1)
    }
   }
  }
  c.restore()
 }
 // Repaint the two lenses in front of the dust layers, just before
 // the local buggy. Don't reveal a rival below a crest or behind a car.
 function tailGlow(a,storm,drivers){
  const range=a.s-camS
  const gain=clamp((65-range)/32,0,1)*min(1,storm.strength*1.35)
  if(!gain)return
  const [x,y,k]=point(a.x,a.y,a.s)
  const roll=clamp(a.roll,-.28,.28),sink=.27*a.land*sin(a.land*14)+.025*sin(a.s*1.9)-min(.13,a.air*.7)
  const dx=series&&ready?[0,.90,1.05,.77][series]:.84
  const low=series&&ready?-.84:-1.02
  c.save()
  c.globalAlpha=gain
  for(let side of [-1,1]){
   const u=x+(dx*side*cos(roll)+low*sin(roll))*k
   const v=y+(sink+low*cos(roll)-dx*side*sin(roll))*k
   let blocked=false
   for(let s=hero.s;s<a.s-1;s+=1.5){
    const x0=camX+((u-W*.5)/F+turn)*(s-camS)
    if(height(x0,s)>camY+(horizon-v)*(s-camS)/F){blocked=true;break}
   }
   if(blocked)continue
   for(const b of drivers){
    if(b===a||b.s>=a.s||b.s<=hero.s)continue
    const [bx,by,bk]=point(b.x,b.y,b.s)
    if(abs(bx-u)<1.15*bk&&v>by-2.05*bk&&v<by){blocked=true;break}
   }
   if(blocked)continue
   const r=max(9,k*.98)
   const glow=c.createRadialGradient(u,v,0,u,v,r)
   glow.addColorStop(0,'#ffad82');glow.addColorStop(.085,'#ff1506')
   glow.addColorStop(.23,'#ff0300cd');glow.addColorStop(.57,'#ff160543')
   glow.addColorStop(1,'#ff130000')
   rect(glow,u-r,v-r,r*2,r*2)
  }
  c.restore()
 }
 function chase(sim,p,mode,storm){
  let dist=mode===3?18:mode===1?13.8:mode===4?7.8:10.25,up=mode===3?2.68:mode===1?6.18:mode===4?3.13:4.15
  F=mode===3?min(W*1.66,H*2.18):min(W*.89,H*.93)*(1-p.v*.00155-p.boost*.041)
  camX=p.x-dist*turn;camS=p.s-dist
  let tilt=clamp(p.pitch,-.25,.24)*.56
  camY=max(p.y+up-tilt*dist,height(camX,camS)+1.6)
  horizon=H*(mode===3?.75:.787)-(camY-p.y)*F/dist
  sky()
  if(beach)surf.prepare(sim,p,point,W,H)
  const objs=sim.list.filter(a=>!a.out&&!a.reboot&&a.s>camS+2.4&&a.s<hero.s+278&&(!a.done||a===p)).sort((a,b)=>a.s-b.s)
  if(lighting){
   const drivers=objs.slice()
   for(const rival of drivers)if(rival.s>p.s+1.7&&rival.s-camS<65)
    objs.push({rival,drivers,s:p.s+1.2})
  }
  if(night)moon.add(objs,camS+2,p.s+156)
  crosswind(p.s,sim.t,beach,(kind,x,y,s,alpha,spin,w,h,base)=>{
   if(s>camS+2)objs.push({wind:true,kind,x,y,s,alpha,spin,w,h,base})
  })
  if(!sim.test){
   for(const o of roads[+beach].pieces){
    if(o.s>p.s+275)break
    if(o.s>camS+1)objs.push(o)
   }
   for(let i=p.cursor;i<objects.length&&objects[i].s-p.s<210;i++)if(!sim.spent.includes(i))objs.push(objects[i])
   if(!beach)for(const [r,,half] of ridges){
    let s=r-half*.57
    if(s>p.s-5&&s<p.s+212)objs.push({kind:'jump',s})
   }
  }
  if(storm)objs.push({bank:.70,s:p.s+8},{bank:.58,s:p.s+4},{bank:.43,s:p.s+1.5})
  objs.sort((a,b)=>a.s-b.s)
  detourView=abs(p.x-path(p.s))>12
  let far=floor(p.s+280),a=row(far)
  for(let s=far-1;s>camS+.29;s--){
   let dist=s-p.s
   let every=dist>130?8:dist>60?4:dist>24?2:1
   if(scale<.6&&dist>32)every*=2
   if(s%every&&s!==46&&s%1000&&s%16)continue
   let b=row(s);groundBand(s,a,b,far);a=b;far=s
   while(objs.length&&objs[objs.length-1].s>=s){
    const o=objs.pop()
    const range=o.kind?210:275
    c.globalAlpha=clamp((range-o.s+p.s)/72,0,1)
    if(o.bank){c.globalAlpha=o.bank;stormBank(storm,W,H)}
    else if(o.drum)moon.drum(o,clock,o.s-p.s,W,H)
    else if(o.rival)tailGlow(o.rival,lighting,o.drivers)
    else if(o.wind){if(night)c.globalAlpha*=.38;blowing(o)}
    else if(typeof o.type==='number')roadPiece(o,sim)
    else if(o.kind==='jump')launchSigns(o)
    else if(o.kind)cargo(o)
    else {
     if(lighting&&o.s>=p.s&&o.s-p.s<36)shafts(o,series,lighting,false)
     buggy(o,serviceOf(sim,o))
     if(night&&o===p)tailGlow(p,lighting,[])
    }
    c.globalAlpha=1
   }
  }
 }
 function draw(sim,p,dt,mode){
  series=sim.series||0;beach=!!sim.beach;clock=sim.t
  W=innerWidth;H=innerHeight
  scale=budget.sample(dt)
  let dpr=min(devicePixelRatio,1.6,2048/W)*scale
  if(cv.width!==floor(W*dpr)||cv.height!==floor(H*dpr)){cv.width=floor(W*dpr);cv.height=floor(H*dpr)}
  c.setTransform(dpr,0,0,dpr,0,0)
  hero=p;side=mode===2;turn+=(Math.tan(p.yaw*.89)-turn)*(1-Math.exp(-dt*11))
  F=H*.91
  c.save()
  if(armed)rounds(sim)
  if(sim.services||sim.service)trackDamage(sim)
  const storm=dustStorm(sim)
  night=!!sim.night&&!beach
  if(night&&!moon)moon=liteNight(c,point)
  stormBank=night?moon.bank:sunBank
  lighting=night?{strength:.68+.32*(storm?.strength||0)}:storm
  if(side)trackside(p,serviceOf(sim,p),storm)
  else chase(sim,p,mode,storm)
  for(let a of sim.list)if(!a.out&&!a.reboot&&(!side||a===p)&&abs(a.s-p.s)<125)emit(a,dt)
  particles(dt)
  if(beach&&!side)surf.spray(sim,p,dt)
  if(sim.throws)for(const event of sim.throws)firebomb(sim,event)
  if(armed)effects(sim,dt)
  if(storm){
   c.save()
   c.globalAlpha=.18
   stormBank(storm,W,H)
   c.restore()
  }
  let shade=c.createRadialGradient(W*.5,H*.48,H*.25,W*.5,H*.48,Math.hypot(W,H)*.55)
  shade.addColorStop(0,'#06101d00');shade.addColorStop(1,'#07101c55')
  rect(shade,0,0,W,H);c.restore()
 }
 function reset(){budget.reset();damageFx.length=0;seen.length=bursts.length=spent=0;turn=0;clouds=[];impacts=[];hero=null}
 return {draw,project,reset}
}
