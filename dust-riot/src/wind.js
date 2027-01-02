import * as T from 'three'
import {crosswind} from './crosswind.js'

// Open, many-forked thorn branches with pale tips. Spin about a world
// axis so that the lower twigs travel backwards at ground contact.
function bramble(){
 const pos=[],rgb=[]
 let seed=137
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>0)/4294967296
 const randomVec=()=>new T.Vector3(random()-.5,random()-.5,random()-.5).normalize()
 function fork(a,d,n,len){
  const b=a.clone().addScaledVector(d,len)
  pos.push(...a.toArray(),...b.toArray())
  const l=(1.05-n*.17)*(.54+random()*.58)
  rgb.push(.26*l,.104*l,.028*l,.51*l,.26*l,.072*l)
  if(n>0)for(let i=0;i<2;i++)fork(b,d.clone().addScaledVector(randomVec(),.84).normalize(),n-1,len*(.61+random()*.28))
 }
 for(let i=0;i<26;i++)fork(new T.Vector3(),randomVec(),4,.29+random()*.1)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 return g
}

function clouds(scene,map){
 const g=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry()
 g.setIndex(quad.index);g.setAttribute('position',quad.attributes.position)
 const field=()=>new T.InstancedBufferAttribute(new Float32Array(44*4),4).setUsage(T.DynamicDrawUsage)
 const center=field(),shape=field()
 g.setAttribute('center',center);g.setAttribute('shape',shape)
 const mat=new T.ShaderMaterial({
  uniforms:{mist:{value:map}},transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec4 center,shape;
   varying vec2 coord;
   varying vec2 tint;
   void main(){
    vec4 mv=viewMatrix*vec4(center.xyz,1.);
    coord=position.xy;
    tint=vec2(center.w*smoothstep(2.,7.,-mv.z),shape.w);
    mv.xy+=coord*shape.xy;
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform sampler2D mist;
   varying vec2 coord,tint;
   void main(){
    float c=cos(tint.y),s=sin(tint.y);
    vec2 uv=vec2(.5)+mat2(c,s,-s,c)*coord;
    vec4 p=texture2D(mist,clamp(uv,0.,1.));
    float fleck=texture2D(mist,.5+.46*sin(uv*5.+p.xy*.8)).b;
    vec3 sand=mix(vec3(.31,.121,.043),vec3(1.,.84,.63),clamp(.65+coord.y*1.6+.42*(p.r-.5),0.,1.));
    gl_FragColor=vec4(sand,tint.x*sqrt(p.a)*(.91+.18*fleck));
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=2;mesh.name='Windblown sand';scene.add(mesh)
 return {add(x,y,z,a,w,h,angle){
  const n=g.instanceCount++
  center.setXYZW(n,x,y,-z,a);shape.setXYZW(n,w,h,0,angle)
 },reset(){g.instanceCount=0},flush(){mesh.visible=!!g.instanceCount;center.needsUpdate=shape.needsUpdate=true}}
}

export function wind(scene,map){
 const haze=clouds(scene,map),wood=bramble(),brush=[]
 const dummy=new T.Object3D()
 function batch(shape,material,count,name){
  const mesh=new T.InstancedMesh(shape,material,count)
  mesh.name=name;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh);return mesh
 }
 const cans=batch(new T.CylinderGeometry(.94,.94,1,8),new T.MeshStandardMaterial({metalness:.57,roughness:.42}),8,'Rolling scrap')
 const tape=batch(new T.PlaneGeometry(),new T.MeshLambertMaterial({side:T.DoubleSide}),20,'Torn pennants')
 const shade=batch(new T.CircleGeometry(1,12).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x432314,transparent:true,opacity:.27,depthWrite:false}),16,'Brush shadows')
 const color=new T.Color()
 let n=0
 function put(mesh,x,y,z,rx,ry,rz,w,h,d){
  dummy.position.set(x,y,-z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d)
  dummy.updateMatrix();mesh.setMatrixAt(mesh.count++,dummy.matrix)
 }
 function emit(kind,x,y,z,a,spin,w,h,base){
  if(kind==='dust'){haze.add(x,y,z,a,w,h,base);return}
  if(kind==='brush'){
   if(n>=brush.length){
    const o=new T.LineSegments(wood,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}))
    o.name='Tumbleweed';scene.add(o);brush.push(o)
   }
   const o=brush[n++]
   o.visible=true;o.position.set(x,y,-z);o.material.opacity=a
   o.rotation.set(.18*Math.cos(spin),.33*Math.sin(spin*.34),spin,'ZXY')
   o.scale.set(w,w*.94,w)
  }else if(kind==='can'){
   cans.setColorAt(cans.count,color.set(cans.count%2?0xad4520:0xada595))
   put(cans,x,y,z,spin,.4,spin*.72,w*a,h*a,w*a)
  }else{
   tape.setColorAt(tape.count,color.set(tape.count%3?0x412f24:0xee7e21))
   put(tape,x,y,z,spin*1.5,Math.sin(spin),.55*Math.cos(spin),w*a,h*a,1)
   return
  }
  put(shade,x,base+.046,z,0,0,0,w*.86*a,1,w*.62*a)
 }
 return (s,t,beach)=>{
  n=shade.count=tape.count=cans.count=0;haze.reset()
  crosswind(s,t,beach,emit)
  for(let k=n;k<brush.length;k++)brush[k].visible=false
  for(const mesh of [shade,cans,tape]){
   mesh.visible=mesh.count>0;mesh.instanceMatrix.needsUpdate=true
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
  haze.flush()
 }
}
