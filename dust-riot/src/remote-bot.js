import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// The animated mechanics on other cars each cost a single instanced draw.
// Their service clock, hammer and crawl follow the authoritative seat.
const plate=new RoundedBoxGeometry(1,1,1,1,.16)
const material=new T.MeshStandardMaterial({roughness:.46,metalness:.32})
const ivory=0xe8f2fc,blue=0x125dc8,steel=0x929fb1,black=0x101926
const up=new T.Vector3(0,1,0),sides=[-1,1]
export function remoteBot(){
 const group=new T.Group(),parts=new T.InstancedMesh(plate,material,38)
 group.name='42 · Rival'
 parts.frustumCulled=false
 parts.castShadow=true
 group.add(parts)
 const a=new T.Vector3(),b=new T.Vector3(),obj=new T.Object3D(),paint=new T.Color()
 let n=0
 function put(color){
  obj.updateMatrix()
  parts.setMatrixAt(n,obj.matrix)
  parts.setColorAt(n++,paint.setHex(color))
 }
 function box(color,x,y,z,w,h,d){
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.quaternion.identity()
  put(color)
 }
 function strut(color,x,y,z,u,v,w,r){
  a.set(x,y,z);b.set(u,v,w)
  obj.position.lerpVectors(a,b,.5)
  obj.scale.set(r,a.distanceTo(b),r)
  obj.quaternion.setFromUnitVectors(up,b.sub(a).normalize())
  put(color)
 }
 function update(t,hit,_,walk){
  n=0
  const sway=.013*Math.sin(t*23)*walk,y=.204+sway-.028*hit
  box(blue,0,y,0,.29,.135,.234)
  box(black,0,y,.098,.202,.117,.111)
  box(ivory,0,y+.11,-.019,.296,.127,.166)
  box(black,0,y+.11,-.105,.26,.088,.022)
  box(steel,0,y+.11,.066,.18,.042,.014)
  strut(black,-.11,y+.09,.035,-.168,y+.25,.095,.012)
  box(t%1.2<.46?0xff4411:0x612514,-.168,y+.25,.095,.036,.036,.036)
  for(const side of sides){
   box(0x74fcff,side*.061,y+.117,-.12,.063,.035,.014)
   for(const sign of sides){
    const step=Math.sin(18*t)*side*sign*walk
    const x=side*.25,z=sign*.183+.051*step,h=.025+.05*Math.max(0,step)
    strut(black,side*.093,y,sign*.057,x,y+.013,z,.051)
    box(blue,x,y,z,.08,.064,.075)
    strut(steel,x,y,z,x*1.22,h,z,.042)
    box(black,x*1.22,h,z,.083,.062,.09)
   }
  }
  const z=-.196-.16*hit,h=.396-.354*hit
  strut(blue,.136,y,0,.19,.174,-.105,.066)
  strut(0xd79955,.19,.174,-.105,.04,h,z,.032)
  box(black,.04,h,z,.137,.097,.099)
  parts.count=n;parts.instanceMatrix.needsUpdate=parts.instanceColor.needsUpdate=true
 }
 return {group,update}
}
