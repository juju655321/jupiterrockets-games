import {swash,waterY} from './tide.js'
import {path} from './physics.js'

const {sin,cos,min,max,floor}=Math
function noise(n){const a=sin(n*39.719)*24318.57;return a-floor(a)}
const mix=(a,b,k)=>a+(b-a)*k

// Draw in the terrain's back-to-front order so vehicles occlude the surf.
// Each cross-section is evaluated in course metres, never screen space.
export function liteSurf(c){
 let project,W,H,t,player,previous=null
 function prepare(sim,p,point,width,height){
  project=point;W=width;H=height;t=sim.t;player=p;previous=null
 }
 function edge(s){
  const q=swash(s,t)
  return project(path(s)+q,waterY(s,t),s)
 }
 function band(s,far){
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
 function spray(sim,p,dt){
  if(!project||dt<=0)return
  const time=sim.t
  for(const a of sim.list){
   if(a.out||a.done||a.reboot||a.v<3||a.air>.09||a.s<p.s-2||a.s>p.s+48)continue
   const speed=min(1,a.v/32)
   const sx=sin(a.yaw),cz=cos(a.yaw)
   for(const side of [-1,1]){
    const s=a.s-1.37*cz-1.18*side*sx,x=a.x-1.37*sx+1.18*side*cz
    const reach=min(1,(x-path(s)-swash(s,time)+.36)/1.28)
    if(reach<=0)continue
    const y=waterY(s,time)+.11,h=speed*reach
    const count=a===p?42:16
    for(let layer=0;layer<2;layer++){
     c.beginPath()
     for(let i=layer;i<count;i+=2){
      const phase=time*(2.1+noise(i)*1.25)+i*.618
      const u=phase-floor(phase),salt=i*23+side*12+floor(phase)
      const spread=h*(.25+1.67*noise(salt))*u
      const drop=project(x+side*spread,y+h*(.23+noise(salt+6))*u*(1.94-u*2),s-u*min(4.8,.138*a.v))
      if(!drop)continue
      const [px,py,k]=drop
      if(px<0||px>W||py>H)continue
      const radius=max(.47,k*(1-u)*h*(layer?.047:.165))
      c.moveTo(px+radius,py);c.arc(px,py,radius,0,Math.PI*2)
     }
     c.fillStyle=layer?'#ffffffec':'#c8f6fa8c';c.fill()
    }
   }
  }
 }
 return {prepare,band,spray}
}
