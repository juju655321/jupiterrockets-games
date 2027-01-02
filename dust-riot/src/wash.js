import {height,path,clamp} from './physics.js'
import {swash,waterY} from './tide.js'
import {raidAxle} from './raid.js'
const {sin,cos,max,min,abs}=Math
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x))
// The unperturbed height matches the nearshore wave shader in ocean.js.
export function surface(x,s,t,q,dist){
 const u=.382*q+1.87*t+.064*s+1.05*sin(.094*s-.36*t)
 const v=.64*q+2.46*t-.145*s+.5*sin(.053*s+.4*t)
 const h=.182*x+.053*s+1.32*t
 const swell=.29*(sin(u)+.32*sin(2*u-1.35))+.128*sin(v)+.23*sin(h)
 const base=waterY(s,t)
 return base+(-.38-base)*smooth((dist-.1)/25.9)+.024+
   smooth((dist-.05)/11.95)*max(swell,-dist*.041)
}
// WebGL uses the current suspension contact, even in a slide. Lite has no
// links or shocks to sample, so use the wheelbase of the selected chassis.
export function wetWheels(sim,p,fleet){
 const result=[]
 if(!sim.beach||sim.t<0)return result
 for(const a of sim.list){
  const i=a.i,local=p.i===i,speed=a.v
  if(a.out||a.done||a.reboot||speed<1.4||a.air>0||a.y-height(a.x,a.s)>.18||
     !local&&(abs(p.s-a.s)>72||abs(p.x-a.x)>56))continue
  const tires=fleet?.[i]?.tires
  const dx=sin(a.yaw),ds=cos(a.yaw)
  const axle=sim.series===3?raidAxle(a.model):a.model===1||a.model===3?1.37:1.327
  for(let k=0;k<4;k++){
   const front=k%2===0,side=k<2?-1:1,z=front?axle:-axle,c=tires?.[k]?.contact
   if(c&&c.gap>.12)continue
   const x=c?.x??(a.x+side*.93*ds+z*dx),s=c?.s??(a.s-side*.93*dx+z*ds)
   const q=x-path(s),reach=q-swash(s,sim.t)
   if(reach<=0)continue
   const y=surface(x,s,sim.t,q,reach)
   // Tire pressure grows as the submerged contact patch widens, with a
   // little extra lift on the wheel taking the brunt of a sideways slide.
   const slip=clamp((a.vx-speed*dx)*side*.025,-.17,.17)
   const speedFactor=min(1.15,speed/42)
   const power=min(1.25,speedFactor*(.18+.82*smooth(reach/3.1))*
     smooth(reach/.42)*(1+slip)*(1-smooth((c?.gap||0)/.12)))
   result.push({i,k,x,s,y,dx,ds,side,front,reach,power,speed,local})
  }
 }
 return result
}
