import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {height,clamp} from './physics.js'

const V=T.Vector3, tick=1/120
const suit=0x272d35,coal=0x101216,rubber=0x1c1b19,steel=0xb7b4ad,
      shell=0x505461,amber=0xff6510,ivory=0xffebc6,visor=0x051324
const pieces=[]
function add(g,c,x,y,z){
 const a=g.index?g.toNonIndexed():g
 a.deleteAttribute('uv')
 a.translate(x,y,z)
 const v=new T.Color(c),rgb=new Float32Array(a.attributes.position.count*3)
 for(let i=0;i<rgb.length;i+=3)v.toArray(rgb,i)
 a.setAttribute('color',new T.BufferAttribute(rgb,3))
 pieces.push(a)
}
function oval(c,x,y,z,a,b,d){add(new T.SphereGeometry(1,12,8).scale(a,b,d),c,x,y,z)}
function slab(c,x,y,z,w,h,d,spin=0){add(new T.BoxGeometry(w,h,d).rotateZ(spin),c,x,y,z)}
function tube(c,y,top,bot,h,w=1,d=1){add(new T.CylinderGeometry(top,bot,h,12).scale(w,1,d),c,0,y,0)}
function part(){return mergeGeometries(pieces.splice(0))}

// Each of the ten rigid parts has one material. Local Y runs toward the
// shoulder or hip. The helmet, cuffs, gloves and boots move with their bones.
function pilot(){
 tube(suit,.05,.221,.162,.48,1,.755)
 oval(suit,0,.211,0,.223,.139,.158)
 oval(coal,0,-.185,0,.192,.146,.139)
 tube(rubber,-.11,.187,.194,.088,1,.78)
 tube(shell,.276,.186,.219,.083,1,.75)
 tube(coal,.343,.116,.154,.105,1,.94)
 slab(rubber,0,.104,.15,.231,.273,.076)
 for(let k=0;k<5;k++)slab(shell,0,.012+.047*k,.193,.197,.031,.018)
 for(const d of [-1,1]){
  oval(amber,.202*d,.256,.006,.114,.101,.127)
  oval(coal,.208*d,.231,.012,.114,.085,.128)
  slab(amber,d*.105,.10,-.147,.056,.41,.031,-d*.257)
  slab(amber,d*.102,.117,.151,.053,.396,.036,-d*.275)
  slab(steel,d*.106,.067,-.17,.072,.055,.014)
  slab(steel,d*.145,.26,.168,.044,.038,.011)
  slab(coal,d*.169,-.131,0,.065,.12,.158)
 }
 slab(steel,0,-.107,-.145,.083,.075,.025)
 const torso=part()
 oval(ivory,0,.005,0,.156,.173,.17)
 oval(coal,0,-.112,0,.131,.056,.148)
 oval(amber,0,-.081,-.046,.156,.07,.167)
 oval(visor,0,.012,-.066,.164,.088,.147)
 oval(0x3e7595,0,.048,-.109,.138,.018,.101)
 oval(coal,0,.064,-.056,.171,.028,.163)
 slab(coal,0,-.077,-.21,.079,.028,.012)
 for(let d of [-1,1]){
  oval(coal,d*.151,.008,-.035,.025,.044,.041)
  oval(steel,d*.164,.008,-.035,.018,.025,.023)
  oval(amber,d*.069,.011,.071,.043,.16,.094)
 }
 const head=part()
 // Upper arm, elbow cap, gauntlet and stitched glove.
 tube(suit,0,.093,.074,.304)
 tube(amber,.082,.099,.096,.095)
 tube(ivory,.02,.089,.087,.021)
 oval(rubber,0,-.15,0,.087,.086,.085)
 const sleeve=part()
 tube(suit,0,.081,.058,.294)
 tube(shell,.038,.086,.076,.149)
 tube(amber,-.063,.076,.073,.038)
 tube(coal,-.105,.069,.071,.05)
 oval(coal,0,-.196,0,.071,.096,.067)
 oval(amber,0,-.178,.036,.063,.066,.036)
 oval(coal,0,-.197,-.053,.05,.049,.039)
 const glove=part()
 tube(suit,0,.119,.092,.43,1,1.055)
 tube(shell,.038,.12,.109,.143)
 tube(amber,-.063,.108,.105,.031)
 oval(rubber,0,-.206,0,.1,.108,.106)
 oval(shell,0,-.203,-.067,.096,.107,.065)
 const thigh=part()
 tube(suit,0,.093,.065,.42)
 tube(rubber,-.061,.096,.071,.302)
 tube(ivory,.081,.101,.099,.029)
 tube(amber,.042,.099,.098,.035)
 for(const y of [-.02,-.092])tube(shell,y,.092,.088,.023)
 oval(rubber,0,-.215,-.053,.087,.082,.155)
 slab(coal,0,-.265,-.053,.157,.046,.284)
 oval(shell,0,-.211,-.152,.082,.054,.069)
 const boot=part()
 return [torso,head,sleeve,glove,thigh,boot,sleeve,glove,thigh,boot]
}

// Position-based ragdoll. The four body corners form a rigid truss and
// each limb has two bones. Opposite-corner and end-stop limits prevent
// shoulder inversion, unnaturally folded knees and a detached helmet.
const origin=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]]
const limits=[]
function link(i,j,lo,hi=lo){limits.push([i,j,lo,hi])}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)link(i,j,new V(...origin[i]).distanceTo(new V(...origin[j])))
for(let i=0;i<2;i++){
 link(i,4,.312,.325)
 link(i+2,4,.681,.725)
 const d=2*i-1,k=5+i*4
 const limb=(a,dx,dy,dz,length)=>{
  const p=new V(dx,dy,dz).setLength(length).add(new V(...origin[a]))
  link(a,origin.length,length)
  origin.push(p.toArray())
 }
 limb(i,d*.89,i?.41:-.25,-.27,.309)
 limb(k,d*.56,.73,-.55,.285)
 limb(i+2,d*.41,-.69,-.84,.437)
 limb(k+2,d*.18,-.94,.39,.421)
 link(i,k+1,.235,.586)
 link(i+2,k+3,.33,.849)
 link(1-i,k,.398,.751)
 link(i,k+2,.537,.918)
 link(3-i,k+2,.36,.687)
 link(4,k+1,.219,2)
 link(4,k,.218,2)
}
link(7,11,.211,1.19)
link(8,12,.196,1.91)
const radius=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13]
const inverseMass=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751]
const temp=new V(),axis=new V(),normal=new V()
function advance(r){
 const {p,old}=r
 for(let i=0;i<p.length;i++){
  const v=p[i]
  temp.subVectors(v,old[i]).multiplyScalar(i>=5?.9969:.9979)
  old[i].copy(v)
  v.add(temp);v.y-=18.8*tick*tick
 }
 for(let pass=0;pass<6;pass++){
  for(const [i,j,lo,hi] of limits){
   const a=p[i],b=p[j],dist=temp.subVectors(a,b).length()
   if(dist<1e-8||dist>=lo&&dist<=hi)continue
   const correction=(clamp(dist,lo,hi)/dist-1)/(inverseMass[i]+inverseMass[j])
   a.addScaledVector(temp,correction*inverseMass[i])
   b.addScaledVector(temp,-correction*inverseMass[j])
  }
  if(pass%2===0)continue
  for(let i=0;i<p.length;i++){
   const pt=p[i],x=pt.x,s=-pt.z,g=height(x,s),gap=g+radius[i]-pt.y
   if(gap<=0)continue
   normal.set(g-height(x+.08,s),.08,g-height(x,s-.08)).normalize()
   temp.subVectors(pt,old[i])
   const inward=Math.min(0,temp.dot(normal))
   pt.addScaledVector(normal,Math.min(gap,.24)*normal.y)
   // Allow a short skid in the direction of travel before the sand catches.
   temp.addScaledVector(normal,-inward).multiplyScalar(Math.max(0,.986+inward*6.1))
   old[i].copy(pt).sub(temp).addScaledVector(normal,inward*.24)
  }
 }
}

const right=new V(),up=new V(),back=new V(),chest=new V(),hips=new V(),rot=new T.Matrix4()
function pose(r){
 const {p,group}=r,parts=group.children
 chest.lerpVectors(p[0],p[1],.5)
 hips.lerpVectors(p[2],p[3],.5)
 right.subVectors(p[1],p[0]).normalize()
 up.subVectors(chest,hips).normalize()
 back.crossVectors(right,up).normalize()
 right.crossVectors(up,back).normalize()
 parts[0].position.lerpVectors(chest,hips,.542)
 parts[0].quaternion.setFromRotationMatrix(rot.makeBasis(right,up,back))
 parts[1].position.copy(p[4])
 parts[1].quaternion.copy(parts[0].quaternion)
 function bone(index,a,b){
  up.subVectors(p[a],p[b]).normalize()
  axis.crossVectors(up,back)
  if(axis.lengthSq()<.01)axis.crossVectors(up,right)
  axis.normalize()
  temp.crossVectors(axis,up)
  parts[index].quaternion.setFromRotationMatrix(rot.makeBasis(axis,up,temp))
  parts[index].position.lerpVectors(p[a],p[b],.5)
 }
 for(let i=0;i<2;i++){
  let k=5+i*4,m=2+i*4
  bone(m,i,k);bone(m+1,k,k+1)
  bone(m+2,i+2,k+2);bone(m+3,k+2,k+3)
 }
}
export function ejections(scene){
 let meshes,active=[]
 function make(){
  meshes??=pilot()
  const group=new T.Group()
  group.name='Rally driver'
  const material=new T.MeshStandardMaterial({vertexColors:true,metalness:.12,roughness:.58,alphaHash:true})
  for(const geometry of meshes){
   const mesh=new T.Mesh(geometry,material)
   mesh.castShadow=mesh.receiveShadow=true
   group.add(mesh)
  }
  scene.add(group)
  return {group,material,p:origin.map(()=>new V()),old:origin.map(()=>new V())}
 }
 function reset(){for(const r of active)r.group.visible=false}
 function launch(x,y,s,speed,vx,seed,color){
  let r=active.find(d=>!d.group.visible)
  if(!r){
   if(active.length<10){r=make();active.push(r)}
   else r=active.reduce((a,b)=>a.age>b.age?a:b)
  }
  r.age=r.acc=0;r.group.visible=true
  r.material.opacity=1
  r.material.color.setHex(color??0xffffff).lerp(new T.Color(0xffffff),.81)
  const d=seed&1?1:-1
  const spin=new V((seed&4?-1:1)*(5.8+(seed%11)*.127),d*2.9,-d*4.71)
  const impulse=new V(d*9.4+clamp(vx,-12,12)*.23,12.45,-Math.max(4,speed*.637))
  for(let i=0;i<origin.length;i++){
   const v=r.p[i].fromArray(origin[i])
   temp.crossVectors(spin,v).add(impulse)
   if(i===6||i===10){temp.y+=3;temp.x+=(i===6?-1:1)*1.48}
   if(i===8||i===12){temp.y-=1.33;temp.z+=i===8?-2:2}
   v.x+=x+d*.426;v.y+=y+1.65;v.z-=s
   r.old[i].copy(v).addScaledVector(temp,-tick)
  }
  pose(r)
 }
 function update(dt){
  if(dt<=0)return
  for(const r of active)if(r.group.visible){
   r.age+=dt
   if(r.age>4.3){r.group.visible=false;continue}
   r.material.opacity=clamp((4.3-r.age)*2,0,1)
   r.acc+=Math.min(dt,.25)
   while(r.acc>=tick){advance(r);r.acc-=tick}
   pose(r)
  }
 }
 return {launch,update,reset}
}
