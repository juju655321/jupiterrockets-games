import * as T from 'three'
import {points} from './rover.js'
const {sin,cos}=Math
export function plate(index){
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
