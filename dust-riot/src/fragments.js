import * as T from 'three'
import {height} from './physics.js'

const {sin,cos,max,min,exp}=Math

// The local XZ plane is the resting face. Thin folds and broken ribs
// catch the sun even when seen edge-on against a column of smoke.
function scrap(kind){
 const points=[],colors=[]
 function quad(a,b,c,d,shade){
  points.push(...a,...b,...c,...a,...c,...d)
  for(let i=0;i<6;i++)colors.push(shade,shade,shade)
 }
 if(kind===0){
  // Collapsed left end of an engine vent, with daylight through the slats.
  const pt=(x,z,y=0)=>[x,y+max(0,-x-.19)*.57+z*x*.24,z]
  for(const z of [-.23,.19])for(const [a,b] of [[-.55,-.19],[-.19,.55]]){
   quad(pt(a,z),pt(a,z+.04),pt(b,z+.04),pt(b,z),.65)
   quad(pt(a,z),pt(b,z),pt(b,z,-.037),pt(a,z,-.037),.34)
  }
  for(let i=0;i<13;i++){
   const x=(i-6)*.087
   if(i===2)continue
   const z=i===3?-.03:.21
   quad(pt(x,-.21),pt(x,z),pt(x+.044,z,.029),pt(x+.044,-.21,.029),1)
   quad(pt(x,-.21),pt(x,-.21,-.032),pt(x,z,-.032),pt(x,z),.29)
  }
 }else if(kind===1){
  const pt=(i,z,d=0)=>{const a=(i-6)*.178;return [.61*sin(a),.55*cos(a)-.36+d,z+(i===12?sin(z*22)*.032:0)]}
  for(let i=0;i<12;i++){
   for(const [a,b,h,j,c] of [[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])
    quad(pt(i,a,h),pt(i,b,j),pt(i+1,b,j),pt(i+1,a,h),c)
  }
 }else{
  const s=kind===2?1:-1
  const edge=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]]
  for(let i=0;i<edge.length;i++){
   const a=edge[i],b=edge[(i+1)%edge.length]
   const shade=.58+.35*sin(i*.92)
   points.push(...a,0,-.06*s,0,...b)
   for(let j=0;j<3;j++)colors.push(shade,shade,shade)
   quad(a,b,[b[0],b[1]-.02,b[2]],[a[0],a[1]-.02,a[2]],1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 return g
}

export function fragments(scene){
 const steel=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.65,roughness:.38})
 const parts=[1,2,10,14].map((count,kind)=>{
  const mesh=new T.InstancedMesh(scrap(kind),steel,count*6)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=false
  mesh.visible=false
  mesh.castShadow=kind<2
  scene.add(mesh)
  const pool=Array.from({length:mesh.count},()=>({life:0,axis:new T.Vector3(),quat:new T.Quaternion(),color:new T.Color()}))
  return {mesh,pool,count,kind}
 })
 const turn=new T.Quaternion(),up=new T.Vector3(0,1,0),normal=new T.Vector3(),face=new T.Vector3()
 const temp=new T.Object3D()
 let index=0
 function reset(){
  index=0
  for(const {mesh,pool} of parts){
   mesh.visible=false;mesh.count=0
   for(const p of pool)p.life=0
  }
 }
 function burst(x,y,z,v,size,color,seed){
  let state=seed|0,serial=0
  const rnd=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  const slot=index++%6,heading=rnd()*6.28
  for(const {kind,count,pool} of parts)for(let j=0;j<count;j++){
   const p=pool[slot*count+j],large=kind<2
   const a=heading+serial++*2.4+rnd()*.35,r=(large?7+4*rnd():6+17*rnd())*size
   p.x=x+cos(a)*.82*size;p.z=z+sin(a)*.82*size;p.y=y+rnd()*.57
   p.dx=r*cos(a);p.dz=r*sin(a)-v*(large?.58:.2+.57*rnd())
   p.dy=(large?7.5+rnd()*5:1.6+rnd()*17)*size
   p.span=size*(kind===0?1:kind===1?.79+.38*rnd():kind===2?.24+.28*rnd():.072+.17*rnd())
   p.drag=large?.49:.87+rnd()*.68
   p.spin=(large?6+rnd()*6:10+24*rnd())
   p.quat.setFromAxisAngle(up,a)
   p.axis.set(rnd()-.5,rnd()*.72-.36,rnd()-.5).normalize()
   p.age=0;p.life=(large?5:3)+rnd()*1.2;p.rest=false
   p.color.setHex(kind===0?0x635d56:serial%3===0?color:[0x363439,0x625a53,0x999692,0x261f1c][j%4])
  }
 }
 function update(dt){
  for(const {kind,mesh,pool} of parts){
   let n=0
   for(const p of pool){
    if(!p.life||(p.age+=dt)>=p.life)continue
    if(!p.rest&&dt>0){
     const damp=exp(-p.drag*dt),travel=(1-damp)/p.drag
     p.x+=p.dx*travel;p.z+=p.dz*travel;p.y+=p.dy*travel-4.905*dt*dt
     p.dx*=damp;p.dz*=damp;p.dy=p.dy*damp-9.81*dt
     p.quat.premultiply(turn.setFromAxisAngle(p.axis,p.spin*dt))
     const ground=height(p.x,-p.z)
     if(p.y<ground+.61*p.span){
      normal.set(height(p.x-.5,-p.z)-height(p.x+.5,-p.z),1,height(p.x,-p.z+.5)-height(p.x,-p.z-.5)).normalize()
      face.copy(up).applyQuaternion(p.quat)
      const dot=normal.dot(face),flat=kind===1?.205:kind===0?.049:.069
      const floor=ground+p.span*(flat+.38*Math.sqrt(max(0,1-dot*dot)))
      if(p.y<=floor){
       p.y=floor
       const impulse=p.dx*normal.x+p.dy*normal.y+p.dz*normal.z
       if(impulse<0){
        p.dx=(p.dx-1.39*impulse*normal.x)*.56
        p.dz=(p.dz-1.39*impulse*normal.z)*.56
        p.dy=(p.dy-1.39*impulse*normal.y)*.65
        p.spin*=-.52
        if(impulse> -1.55){
         if(dot<0)face.negate()
         p.quat.premultiply(turn.setFromUnitVectors(face,normal))
         p.y=ground+p.span*flat;p.rest=true
        }
       }
      }
     }
    }
    const span=p.span*min(1,3*(p.life-p.age))
    temp.position.set(p.x,p.y,p.z)
    temp.scale.setScalar(span);temp.quaternion.copy(p.quat);temp.updateMatrix()
    mesh.setMatrixAt(n,temp.matrix);mesh.setColorAt(n++,p.color)
   }
   mesh.count=n;mesh.visible=n>0
   if(n)mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
  }
 }
 return {burst,update,reset}
}
