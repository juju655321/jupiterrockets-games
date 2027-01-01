import * as T from 'three'
import {deck} from './deck.js'

// A repeatable turbulence field, built once. Each puff advects two different
// layers through its silhouette to keep the trail from reading as a stamp.
function turbulence(){
 const n=128,bytes=new Uint8Array(n*n)
 let seed=2389
 const noise=Float32Array.from(bytes,()=>((seed=seed*16807%2147483647)/2147483647))
 const read=(x,y,mask)=>noise[(y&mask)*128+(x&mask)]
 const blend=(a,b,f)=>a+(b-a)*f*f*(3-2*f)
 for(let i=0;i<bytes.length;i++){
  let value=0
  for(let k=0;k<5;k++){
   const d=16>>k,x=(i%128)/d,y=(i>>7)/d,u=x|0,v=y|0
   const m=n/d-1
   value+=blend(blend(read(u,v,m),read(u+1,v,m),x-u),blend(read(u,v+1,m),read(u+1,v+1,m),x-u),y-v)*(.51/(2**k))
  }
  bytes[i]=255*value
 }
 const tex=new T.DataTexture(bytes,n,n,T.RedFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}
let field
let sharedMist
export function vents(){
 let points=deck().points
 const count=24,n=3*count
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 const center=new T.InstancedBufferAttribute(new Float32Array(3*n),3)
 const info=new T.InstancedBufferAttribute(new Float32Array(4*n),4)
 geo.setAttribute('centerPoint',center);geo.setAttribute('info',info)
 const mat=new T.ShaderMaterial({
  uniforms:{mist:{value:field??=turbulence()},hood:{value:0}},
  transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec3 centerPoint;
   attribute vec4 info;
   varying vec3 state;
   varying vec2 coord;
   uniform float hood;
   void main(){
    vec4 p=modelViewMatrix*vec4(centerPoint,1.);
    float t=info.y;
    state=vec3(t,info.z,info.w*smoothstep(.24,1.02,-p.z)*mix(1.,.9,hood));
    coord=uv-.5;
    p.xy+=position.xy*info.x;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   varying vec3 state;
   varying vec2 coord;
   uniform sampler2D mist;
   void main(){
    float age=state.x, a=state.y+age*1.15;
    vec2 u=mat2(cos(a),sin(a),-sin(a),cos(a))*coord;
    float n=texture2D(mist,u*.58+vec2(state.y,age*.26)).r;
    n+=.52*(texture2D(mist,u*1.36+vec2(.47*age,state.y*.39)).r-.5);
    float r=length(coord)+.30*(.5-n);
    float alpha=state.z*smoothstep(.0,.085,age)*(1.-smoothstep(.15,1.,age))*(1.-smoothstep(.05,.49,r));
    if(alpha<.004)discard;
    vec3 ink=mix(vec3(.017,.014,.012),vec3(.27,.235,.205),clamp(.18+.41*age+.78*(n-.5)-.55*state.z,0.,1.));
    gl_FragColor=vec4(ink,alpha);
    #include <colorspace_fragment>
   }`
 })
 const smoke=new T.Mesh(geo,mat)
 smoke.frustumCulled=false;smoke.renderOrder=5;smoke.name='Damage vent trails'
 const strength=[0,0,0]
 let previous=null
 function update(s,p,hood){
  const dt=previous===null?1:Math.max(0,s.clock-previous)
  previous=s.clock
  mat.uniforms.hood.value=Number(hood)
  let visible=0
  for(let i=0;i<3;i++){
   const [x,y,z]=points[i],side=i-1
   const level=Math.min(1,Math.max(0,(s.damage[i]-5)/19))
   strength[i]+=(level-strength[i])*(1-Math.exp(-dt*8))
   const heat=strength[i]
   if(heat<.015)continue
   for(let j=0;j<count;j++){
    const t=(s.clock*1.38+8+j/count+i*.34)%1
    const a=j*4.43+i*2.4
    const wobble=Math.sin(15*t+a)*.045+Math.cos(t*6+a)*.18*t
    const drift=t*(.55+Math.min(5.8,p.v*.114))*(.33+.67*Math.min(1,t*2.5))
    const dx=side*(.48*drift+.29*t)-p.steer*t*.6+wobble
    const rise=t*(1.21+heat*1.72+.28*Math.sin(a))+.065*Math.sin(a+t*9)*t
    center.setXYZ(visible,x+dx,y+.057+rise,z+.018+drift)
    info.setXYZW(visible,.14+.11*heat+t*(.60+1.2*heat),t,a,(.15+.56*heat)*Math.sqrt(heat))
    visible++
   }
  }
  smoke.visible=!!visible&&!p.out
  geo.instanceCount=visible
  center.needsUpdate=info.needsUpdate=true
 }
 return {
  attach(group,series,model){points=deck(series,model).points;previous=null;strength.fill(0);group.children[0].add(smoke)},
  detach(){smoke.removeFromParent()},update
 }
}
