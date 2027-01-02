import {swash,waterY} from './tide.js'
import {wetWheels} from './wash.js'
import {path} from './physics.js'

const {sin,cos,min,max,floor}=Math
function noise(n){const a=sin(n*39.719)*24318.57;return a-floor(a)}
const mix=(a,b,k)=>a+(b-a)*k

// Draw in the terrain's back-to-front order so vehicles occlude the surf.
// Each cross-section is evaluated in course metres, never screen space.
export function liteSurf(c){
 let project,W,H,t,player,previous=null,contacts=[],bow=[]
 function prepare(sim,p,point,width,height){
  project=point;W=width;H=height;t=sim.t;player=p;previous=null
  contacts=wetWheels(sim,p).filter(w=>w.local||w.s>=p.s-1&&w.s<=p.s+47)
  // Queue the raised water against each front wheel just before the
  // sprite's own terrain row, letting the car hide the inboard face.
  bow=contacts.filter(w=>w.front)
  for(const w of bow)w.row=sim.list[w.i].s
  bow.sort((a,b)=>a.row-b.row)
 }
 function edge(s){
  const q=swash(s,t)
  return project(path(s)+q,waterY(s,t),s)
 }
 function band(s,far){
  waterBand(s,far)
  while(bow.length&&bow[bow.length-1].row>=s)ridge(bow.pop())
 }
 function waterBand(s,far){
  const f=previous?.s===far?previous.point:edge(far)
  const a=edge(s)
  previous={point:a,s}
  if(!a||!f)return
  const [x,y,k]=a,[u,v,r]=f
  if(min(x,u)>W+2*k||min(y,v)>H+3||max(y,v)<-3)return
  const d=s-player.s,ppm=(k+r)*.5,mid=(x+u)*.5
  // The broad shallows pick up warm sand, then transition into turquoise
  // breakers. Near the horizon the color converges on the sea haze.
  let water='#176687'
  if(d>162)water='#6ba1b1'
  else if(y-v>6&&k>r&&c.createConicGradient&&mid+45*ppm>0){
   // Project the depth contours from their local vanishing point to
   // avoid color steps between the large trapezoids near the camera.
   const vx=x-k*(x-u)/(k-r),vy=y-k*(y-v)/(k-r)
   const g=c.createConicGradient(0,vx,vy)
   const stop=(depth,color)=>g.addColorStop(Math.atan2(y-vy,x+depth*k-vx)/(2*Math.PI),color)
   stop(45,'#155e82');stop(22,'#157d9e');stop(13,'#1b9ba9')
   stop(8,'#20acae');stop(4,'#64bdb7');stop(2,'#7ec4bb');stop(0,'#c4cab1')
   water=g
  }else if(mid+45*ppm>0){
   const g=c.createLinearGradient(mid,0,mid+45*ppm,0)
   g.addColorStop(0,'#c4cab1')
   g.addColorStop(.046,'#7ec4bb')
   g.addColorStop(.18,'#20acae')
   g.addColorStop(.49,'#157d9e')
   g.addColorStop(1,'#155e82')
   water=g
  }
  c.beginPath();c.moveTo(x,y+1.2);c.lineTo(u,v-1.2);c.lineTo(W+1,v-1.2);c.lineTo(W+1,y+1.2)
  c.fillStyle=water;c.fill()
  if(d>32&&d<=162){
   c.fillStyle='rgba(138,185,192,'+((d-32)/130*.74)+')'
   c.fill()
  }
  // The leading lip and two sets of receding rollers use independent
  // phases. A broken second white line leaves pockets of aerated water.
  const overlap=min(.42,max(0,y-v)*.3),extend=overlap/max(.001,y-v)
  const lower=y+overlap,upper=v-overlap
  function ribbon(i,j,widthA,widthB,color){
   const ax=x+k*i,bx=u+r*j
   if(min(ax,bx)>W||max(ax+widthA*k,bx+widthB*r)<0)return
   const al=ax+(ax-bx)*extend,bl=bx-(ax-bx)*extend
   c.beginPath();c.moveTo(al,lower);c.lineTo(bl,upper)
   c.lineTo(bl+widthB*r+.5,upper);c.lineTo(al+widthA*k+.5,lower)
   c.fillStyle=color;c.fill()
  }
  const lip=q=>.082*sin(q*1.82+t*2.16)+.054*sin(q*3.83-t*1.28)
  const l=lip(s),m=lip(far)
  ribbon(l,m,.64+.25*sin(.9*s+t),.64+.25*sin(.9*far+t),'#e9fff9a1')
  ribbon(l-.07,m-.07,.13,.13,'#fcfffff2')
  if(d>150)return
  for(let j=0;j<2;j++){
   const phase=(t*.146+j*.5)%1
   const offset=(1-phase)*22
   const breaker=q=>offset+.42*sin(q*.44+t+j)+.95*cos(q*.19-t*.57+j)+.13*sin(q*1.37-t)
   const i=breaker(s),e=breaker(far)
   const strength=min(1,phase*6,(1-phase)*8)
   ribbon(i,e,1.04,1.04,'rgba(7,82,109,'+.46*strength+')')
   ribbon(i-.36,e-.36,.82,.82,'rgba(197,247,238,'+.62*strength+')')
   ribbon(i-.13,e-.13,.18+.22*noise(s),.18+.22*noise(far),'rgba(255,255,255,'+.87*strength+')')
  }
  if(d>62)return
  // Continuous scallops and glints. Limit the number of near-field flecks.
  c.beginPath()
  for(let i=0;i<(d<18?18:7);i++){
   const n=s*23+i,dist=noise(n+7)*1.67
   const z=noise(n-5),size=mix(k,r,z)
   const xx=mix(x,u,z)+size*(i%3?dist:.46+noise(n+2)*22)
   if(xx<0||xx>W)continue
   const yy=mix(y,v,z)+sin(n+3*t)*size*.035
   c.rect(xx,yy,.8+size*(.04+noise(n*.32)*.23),.55+size*.021)
  }
  c.fillStyle='#f8ffff9f';c.fill()
 }
 // A crescent curls up the forward side of the tire. Track the root
 // in world space, taper the outer lip, and let the wall break into foam.
 function ridge(w){
  const {x,y,s,side,power,dx,ds,local}=w
  const at=project(x,y,s)
  if(!at||at[0]<-4*at[2]||at[0]>W+4*at[2]||at[1]<0)return
  const steps=local?26:9,crest=[],under=[],foot=[],lip=[]
  for(let i=0;i<=steps;i++){
   const u=i/steps,bend=u*u
   const forward=.51-(1.07+power*.76)*bend
   const offset=side*(-.18+u*(1.16+1.41*power))
   const r=project(x+ds*offset+dx*forward,y,s-dx*offset+ds*forward)
   if(!r)return
   const [px,py,k]=r
   const shape=Math.pow(sin(u*Math.PI),.74)
   const curl=sin(21*u-t*11+w.k)*.029+sin(53*u-16*t)*.018
   const h=power*k*shape*(.82-.53*bend+curl)
   const reach=side*h*.35
   under.push([px+reach,py+h*.2])
   foot.push([px,py])
   crest.push([px+reach,py-h])
   lip.push([px+reach*.55,py-h*(.66+.12*cos(u*37-t*12))])
  }
  function fold(a,b,paint){
   c.beginPath();c.moveTo(...a[0])
   for(let i=1;i<=steps;i++)c.lineTo(...a[i])
   for(let i=steps;i>=0;i--)c.lineTo(...b[i])
   c.fillStyle=paint;c.fill()
  }
  fold(under,crest,'#0c596b8c')
  fold(foot,crest,'#69cccda8')
  fold(lip,crest,'#edffffba')
  if(!local)return
  c.beginPath()
  for(let j=1;j<steps;j++){
   const [px,py]=crest[j],k=at[2]
   for(let i=0;i<3;i++){
    const r=noise(i*steps+j),size=.5+k*.035*r
    const u=sin(t*14+r*16)*.6
    const x=px+side*k*u*.14,y=py+k*power*(i*.12-u*.24)
    c.moveTo(x+size,y);c.arc(x,y,size,0,2*Math.PI)
   }
  }
  c.fillStyle='#ffffff9f';c.fill()
 }
 function spray(sim,p,dt){
  if(!project||dt<=0)return
  for(const w of contacts){
   const {x,y,s,dx,ds,power,side,front,local,speed}=w
   const h=power*(front?1:.76)
   const count=local?(front?62:40):13
   const reach=min(front?3:4.2,.12*speed)
   const anchor=project(x,y,s)
   if(!anchor||anchor[0]<-5*anchor[2]||anchor[0]>W+5*anchor[2])continue
   // Draw a broken widening wake across the surface behind the tires.
   if(!front&&local){
    for(let j=0;j<3;j++){
     c.beginPath()
     for(let i=0;i<24;i++){
      const phase=s*.41+i*.38197
      const u=(phase-floor(phase)+j)*.333
      const salt=i+floor(phase)-j+w.k*46
      const off=side*(.08+h*(u*(1.33+noise(salt))+.47*noise(salt+2)))
      const r=project(x+ds*off-dx*u*reach,y+.05,s-dx*off-ds*u*reach)
      if(!r||r[1]>H+18)continue
      const radius=h*r[2]*(.023+.055*noise(salt+3))
      const angle=side*(.61+.28*noise(salt+11))
      c.moveTo(r[0]+radius*2*cos(angle),r[1]+radius*2*sin(angle))
      c.ellipse(r[0],r[1],radius*2,radius*.72,angle,0,2*Math.PI)
     }
     c.fillStyle=['#e0fffec9','#cbf8f68f','#e7fffe4d'][j];c.fill()
    }
   }
   // Scatter along ballistic fans in the wheel's heading. Fine tips fade
   // faster than the aerated water underneath them. Two fills per fan.
   for(let layer=0;layer<2;layer++){
    c.beginPath()
    for(let i=layer;i<count;i+=2){
     const phase=t*(2.6+noise(i)*1.42)+i*.618+w.k*.31
     const u=phase-floor(phase),salt=i*23+w.k*12+floor(phase)+w.i*41
     const offset=side*(.12+h*(.34+2.4*noise(salt))*u)
     const trail=(front?.41:.16)-reach*u*(.51+.49*noise(salt+1))
     const rise=h*(front?.4:.12)+h*(.37+noise(salt+6))*u*(2.7-2.9*u)
     const drop=project(x+ds*offset+dx*trail,y+rise,s-dx*offset+ds*trail)
     if(!drop)continue
     const [px,py,k]=drop
     if(px<0||px>W||py>H||py<0)continue
     const radius=max(.43,k*(1-u)*h*(layer?.031:.098)*(.48+.62*noise(salt+3)))
     c.moveTo(px+radius,py);c.arc(px,py,radius,0,Math.PI*2)
    }
    c.fillStyle=layer?'#ffffffcf':'#e5fafd70';c.fill()
   }
  }
 }
 return {prepare,band,spray}
}
