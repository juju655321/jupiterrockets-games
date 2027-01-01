import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {kit} from './vehicle.js'
import {deck} from './deck.js'
import {height,clamp} from './physics.js'

const {sin,cos,PI}=Math
const steel=0xc2c5c6,alloy=0x768798,ink=0x10151a,rubber=0x282a2e,cobalt=0x15489e
const grade=d=>d>=24?4:d>=16?3:d>=8?2:d>0?1:0

// Build once for the player. Each bolted cassette, its exposed core and
// its fasteners share a draw call per moving part, even in the close view.
function hardware(){
 const material=new T.MeshStandardMaterial({vertexColors:true,metalness:.56,roughness:.33})
 const core=kit(),cover=kit()
 // Rubber gaskets under the lips bridge the curved bonnet and bumper.
 core.box(rubber,0,-.037,0,.294,.073,.216)
 core.box(ink,0,-.084,0,.239,.052,.174)
 core.box(ink,0,.003,0,.314,.015,.235)
 for(const s of [-1,1]){
  core.box(alloy,s*.15,.014,0,.016,.014,.233)
  core.box(rubber,0,.014,s*.111,.292,.014,.016)
  core.bar(0xc7753f,.01,[s*.087,.014,-.097],[s*.087,.014,.097],10)
  for(let i=-1;i<=1;i++){
   core.box(steel,s*.087,.018,i*.07,.025,.014,.01)
   core.box(0x373536,s*.12,.014,i*.061,.021,.017,.044)
  }
 }
 for(let i=-4;i<=4;i++)core.box(0x5b5450,0,.014,i*.021,.134,.01,.009)
 core.bar(0xce501a,.007,[-.082,.021,-.064],[-.021,.021,.046])
 core.bar(0x411809,.005,[.084,.02,.081],[.043,.019,-.05])
 const coreMesh=core.finish(material)
 cover.put(new RoundedBoxGeometry(.304,.016,.225,1,.007),0xa4b4c2,0,.031,0)
 cover.box(ink,0,.04,0,.186,.002,.17)
 for(let i=-2;i<=2;i++){
  cover.box(0x3d4956,0,.046,i*.032,.174,.006,.027,.33)
  cover.box(steel,0,.05,i*.032-.012,.172,.003,.003)
 }
 for(const s of [-1,1]){
  cover.box(cobalt,s*.114,.04,0,.031,.003,.208)
  for(const z of [-.084,.084]){
   const x=s*.127
   cover.bar(rubber,.014,[x,.04,z],[x,.043,z],12)
   cover.bar(steel,.009,[x,.043,z],[x,.05,z],6)
   cover.bar(ink,.004,[x,.05,z],[x,.0505,z],6)
  }
  for(let i=-1;i<=1;i++)cover.box(0xfea231,s*.114,.043,.018*i,.028,.002,.008,0,-.36*s)
 }
 const lid=cover.finish(material)
 lid.castShadow=true
 // Crush the front corner and fold the opposite lip out of its frame.
 // Move fasteners and vents with the bent plate so they can't float.
 const skins=[lid]
 for(const severity of [.19,.52,1]){
  const skin=lid.clone()
  skin.geometry=lid.geometry.clone()
  const {position,color}=skin.geometry.attributes
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),z=position.getZ(i)
   const fold=clamp((x-z*.63-.015)/.19,0,1)
   const buckle=clamp((-.04-x-z*.37)/.12,0,1)
   const heat=1-severity*(.22+.47*fold+.2*buckle)
   position.setXYZ(i,x-severity*.045*fold,position.getY(i)+severity*(.132*fold-.016*buckle),z+.014*severity*fold)
   color.setXYZ(i,color.getX(i)*heat,color.getY(i)*heat*heat,color.getZ(i)*heat*heat)
  }
  skin.geometry.computeVertexNormals()
  skins.push(skin)
 }
 return {skins,coreMesh}
}

let parts
export function armor(parent){
 const {skins,coreMesh}=parts??=hardware(),sections=[]
 const pose=new T.Quaternion(),inverse=new T.Quaternion(),vehicle=new T.Vector3(),temp=new T.Vector3()
 const lamp=new T.BoxGeometry(.116,.006,.011)
 const ring=new T.RingGeometry(.193,.199,40).rotateX(-PI/2)
 const brace=new T.BoxGeometry(.026,.011,.187)
 const chips=new T.BoxGeometry(.056,.023,.103)
 const shavings=new T.MeshStandardMaterial({color:steel,metalness:.65,roughness:.31})
 for(let i=0;i<3;i++)for(const rear of [false,true]){
  const side=i-1
  const anchor=new T.Group(),lid=skins[0].clone()
  anchor.name=(rear?'Tail guard ':'Hood armor ')+i
  const signal=new T.MeshBasicMaterial({color:0x56fddb})
  const led=new T.Mesh(lamp,signal)
  led.position.set(0,.025,.111)
  const halo=rear?null:new T.Mesh(ring,signal)
  if(halo){halo.position.y=.088;anchor.add(halo)}
  anchor.add(coreMesh.clone(),lid,led)
  const clamps=[-1,1].map(sign=>{
   const bar=new T.Mesh(brace,shavings)
   bar.position.set(.11*sign,.032,0)
   bar.rotation.y=.22*sign
   anchor.add(bar)
   return bar
  })
  parent.add(anchor)
  // Fixed fragment pool, with trajectories measured in track space rather
  // than chassis space. Accelerating or steering leaves fragments behind.
  const debris=[]
  for(let n=0;n<4;n++){
   const mesh=n?new T.Mesh(chips,shavings):skins[3].clone()
   mesh.visible=false
   mesh.scale.copy(anchor.scale)
   parent.add(mesh)
   debris.push({mesh,velocity:new T.Vector3(),origin:new T.Vector3(),born:-10})
  }
  sections.push({i,rear,anchor,lid,led,halo,clamps,signal,debris,side:side||(rear?1:-1),prior:null,change:-10,repair:false})
 }
 function burst(section,p,t,loss){
  const {anchor,side,rear,debris}=section
  for(let n=loss?0:1;n<debris.length;n++){
   const bit=debris[n]
   bit.born=t
   bit.origin.copy(anchor.position).applyQuaternion(pose).add(vehicle)
   bit.velocity.set(side*(rear?1.74:3.14)*(1+.53*n),rear?5.2+n*.84:8.5+n*.76,(rear?5:3)+n*.7)
   bit.velocity.applyQuaternion(pose)
   bit.velocity.x+=p.vx+sin(p.yaw)*p.v*.69
   bit.velocity.y+=p.vy
   bit.velocity.z-=cos(p.yaw)*p.v*.69
  }
 }
 function update(s,p){
  const t=s.clock
  vehicle.set(p.x,p.y,-p.s)
  pose.setFromEuler(rotation.set(p.pitch,-p.yaw,p.roll,'YXZ'))
  inverse.copy(pose).invert()
  for(const part of sections){
   const {i,side,rear,anchor,lid,led,halo,signal,prior}=part
   const d=s.damage[i],level=grade(d)
   if(prior!==null&&d!==prior){
    part.change=t
    part.repair=d<prior
    if(d>prior&&grade(prior)<level&&level>=2)burst(part,p,t,level===4)
   }
   part.prior=d
   const age=t-part.change,flash=clamp(1-age/.21,0,1)
   const folded=level===3
   lid.visible=level!==4
   if(lid.visible){
    lid.geometry=skins[level].geometry
    const shake=folded?(.064+.044*Math.min(1,p.v/40))*sin(t*32+i):0
    lid.rotation.z=side*(shake+level*.014+flash*.081*cos(age*52))
    lid.rotation.x=folded?-.101+shake:0
    lid.position.y=(folded?.025:level*.003)+flash*.018
    lid.scale.x=side
   }
   // The worst impacts destroy the mounting brackets too. Early strikes
   // progressively seat these braces before the replacement cover latches.
   const fitted=clamp(1-(d-24)/(i===1?12:8),0,1)
   for(const bar of part.clamps){
    bar.visible=level===4&&fitted>0
    if(!bar.visible)continue
    bar.scale.z=fitted
    bar.position.z=.093*(1-fitted)
    bar.position.y=.032+flash*.016
   }
   const selected=s.active&&s.panel===i
   if(halo){halo.visible=selected;halo.scale.setScalar(1+flash*.075)}
   led.position.y=level===4?.025:.054
   signal.color.setHex(flash>.4?part.repair?0x8affaf:0xfff8ac:selected?0xffab19:level>1?0xff4015:level?0xffb448:0x55e4ff)
   if(level>1&&!selected)signal.color.multiplyScalar(.66+.34*sin(14*t))
   for(let n=0;n<part.debris.length;n++){
    const {mesh,origin,velocity,born}=part.debris[n],a=t-born
    mesh.visible=a>=0&&a<1.72
    if(!mesh.visible)continue
    temp.copy(origin).addScaledVector(velocity,a)
    temp.y-=7.2*a*a
    if(temp.y<height(temp.x,-temp.z)){mesh.visible=false;continue}
    mesh.position.copy(temp).sub(vehicle).applyQuaternion(inverse)
    mesh.rotation.set(anchor.rotation.x+a*(10+3*n),side*a*5,a*side*(8+n))
   }
  }
 }
 const rotation=new T.Euler()
 function reset(series=3,model=2){
  const {points,size,angle,tail}=deck(series,model)
  const [x,y,z,cy,cz,w,h]=tail
  for(const {i,rear,anchor,debris} of sections){
   const side=i-1
   if(rear){
    anchor.position.set(side*x,side?y:cy,side?z:cz)
    anchor.rotation.set(PI/2,side*.085,0,'YXZ')
    anchor.scale.set(side?w:w*1.116,1.3,side?h:h*1.19)
   }else{
    anchor.position.set(...points[i])
    anchor.rotation.x=(side?-.088:-.173)-angle
    anchor.scale.setScalar(size)
   }
   for(const bit of debris)bit.mesh.scale.copy(anchor.scale)
  }
  for(const part of sections){
   part.prior=null;part.change=-10
   for(const bit of part.debris){bit.mesh.visible=false;bit.born=-10}
  }
 }
 return {reset,update}
}
