import {rallyMount} from './rail.js'
import {scars} from './scars.js'
import {armament} from './armament.js'
import {beetle} from './beetle.js'
import {apex} from './apex.js'
import {raid,raidAxle} from './raid.js'
import {factoryCoils} from './series.js'
import {damperColors} from './paint.js'
import {makeSuspension} from './articulation.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {cars,clamp,height} from './physics.js'
const ink=0x20232b,black=0x10151b,chrome=0x9ca5ae,white=0xfff5cf,V=T.Vector3
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:.13}),bulb=new T.MeshBasicMaterial({vertexColors:true})
export function kit(){
 let pieces=[]
 function put(geo,c,x,y,z,rx=0,ry=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv')
  if(typeof rx==='object')geo.applyQuaternion(rx);else geo.rotateX(rx).rotateY(ry).rotateZ(rz)
  geo.translate(x,y,z)
  const color=new T.Color(c),cols=new Float32Array(geo.attributes.position.count*3)
  for(let i=0;i<cols.length;i+=3)color.toArray(cols,i)
  geo.setAttribute('color',new T.BufferAttribute(cols,3));pieces.push(geo)
 }
 function box(c,x,y,z,w,h,l,...r){put(new T.BoxGeometry(w,h,l),c,x,y,z,...r)}
 function bar(c,r,a,b,n=7,r2=r){
  let v=new V(...b).sub(new V(...a))
  put(new T.CylinderGeometry(r2,r,v.length(),n),c,...a.map((x,i)=>(x+b[i])/2),new T.Quaternion().setFromUnitVectors(new V(0,1,0),v.normalize()))
 }
 function finish(mat=paint){const o=new T.Mesh(mergeGeometries(pieces),mat);o.castShadow=mat===paint;o.receiveShadow=true;pieces=[];return o}
 return {put,box,bar,finish}
}
// Local coordinates in metres. Front points down -Z. The two chassis use
// separate nose, roof, side panel, trailing arm and rear rack profiles.
const wheels=new Map(),chassis=new Map(),numbers=['07','21','46','13','88']
const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.72,roughness:.243})
const lacquer=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.208,metalness:.28})
const rubber=new T.MeshStandardMaterial({vertexColors:true,roughness:.94})
const sandColor=0x86725e,carbon=0x24272a,iron=0x4b4949,dark=0x121317,al=0xb8b6af
const {PI,sin,cos}=Math
// One UV-projected atlas across the chassis. Grit accumulates near the
// floorpan and wheel wells. Exposed edges get fine bare-metal scoring.
// The high resolution map spans four metres of bodywork horizontally.
// All models share one texture and one uniform. Upgrade once on demand.
const abrasion={value:null}
function ensureWear(ultra){
 if(abrasion.value&&(!ultra||abrasion.value.image.width===4096))return
 let seed=721
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const grit=mapOf(ultra?4096:2048,ultra?1024:512,(ctx,w,h)=>{
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)
  ctx.globalCompositeOperation='lighter'
  // Pack baked dust masks, individual sand grains and scoring into RGB.
  for(let i=0;i<1850;i++){
   let x=rand()*w,y=rand()*h,r=(rand()*39+2)*h/512,g=ctx.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#9628008a');g.addColorStop(1,'#3c200000')
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  for(let i=0;i<42000;i++){
   const x=rand()*w,y=rand()*h,r=(.62+rand()**8*3.1)*h/512
   ctx.fillStyle=i%4===0?'#ec7e00b3':'#dbb00058'
   ctx.fillRect(x,y,r,r*.63)
  }
  for(let i=0;i<(ultra?1300:550);i++){
   let x=rand()*w,y=rand()*h
   ctx.strokeStyle=i%3===0?'#0012da':'#001080';ctx.lineWidth=rand()*1.37+.41
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()**3*84+4,y+rand()*13-6);ctx.stroke()
  }
 })
 grit.wrapS=grit.wrapT=T.MirroredRepeatWrapping
 grit.colorSpace=T.NoColorSpace
 abrasion.value?.dispose();abrasion.value=grit
}
// The sky texture lights the whole course. Small specular lobes recover
// the bright horizon, dark dune band and solar disc lost in the filtered
// environment. Shared by clearcoat, turned alloy and suspension hardware.
function reflectDesert(shader,strength){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 raidEye=normalize(vViewPosition);
   vec3 rayRaid=inverseTransformDirection(reflect(-raidEye,normal),viewMatrix);
   float raidEdge=pow(clamp(1.-dot(normal,raidEye),0.,1.),4.);
   float azRaid=rayRaid.x*7.+rayRaid.z*2.;
   float crestRaid=.046*sin(azRaid)+.018*cos(3.7*azRaid);
   float altitudeRaid=rayRaid.y-crestRaid;
   float widthRaid=.008+.28*roughnessFactor*roughnessFactor;
   vec3 bankRaid=mix(vec3(.11,.065,.045),vec3(.89,.54,.29),smoothstep(-1.,-.14,altitudeRaid));
   bankRaid*=1.-.87*exp(-abs(altitudeRaid+.052)*13.);
   vec3 vaultRaid=mix(vec3(1.2,1.13,1.),vec3(.085,.22,.39),smoothstep(.05,.81,altitudeRaid));
   vec3 skyRaid=mix(bankRaid,vaultRaid,smoothstep(-widthRaid,widthRaid,altitudeRaid));
   float sunRaid=max(0.,dot(rayRaid,normalize(vec3(42.,29.,-33.))));
   skyRaid+=vec3(1.5,1.29,1.)*pow(sunRaid,28.);
   vec3 F0Raid=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
   vec3 levelRaid=mix(F0Raid,vec3(.84),raidEdge);
   outgoingLight+=skyRaid*levelRaid*(1.-roughnessFactor*.79)*(${strength});
   #include <opaque_fragment>
 `)
}
metal.onBeforeCompile=shader=>reflectDesert(shader,'.95')
function weathered(base,wear){
 const m=base.clone()
 m.customProgramCacheKey=()=> 'raid-v4-'+wear
 m.onBeforeCompile=shader=>{
  shader.uniforms.raidWearMap=abrasion
  shader.vertexShader='varying vec3 vRaidPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vRaidPos=position;
  `)
  shader.fragmentShader='varying vec3 vRaidPos; uniform sampler2D raidWearMap;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 raidUV=vec2(vRaidPos.x+vRaidPos.z*.95,vRaidPos.y+vRaidPos.z*.146);
    vec3 grit=texture2D(raidWearMap,vec2(.23,.92)*raidUV+vec2(.5,0.)).rgb;
    vec3 fineGrit=texture2D(raidWearMap,raidUV.yx*vec2(.94,3.76)).rgb;
    grit.r=mix(grit.r,fineGrit.r,.14);
    grit.g+=fineGrit.g*.27;
    float patina=(.027+grit.r*.43+grit.g*.63)*${wear.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `)
  if(base===lacquer||base===metal||base===paint){
   // Limit clear-coat highlights to clean areas. Dust breaks the lobe
   // up into a satin response without lifting the dark seams between panels.
   reflectDesert(shader,(base===paint?'.39':base===metal?'.95':'1.13')+'*(1.-min(.95,patina*2.7))')
  }
 }
 return m
}
const dusty=weathered(paint,.76),roadMetal=weathered(metal,.58),dustyPaint=weathered(lacquer,.69),guard=weathered(metal,.93)
// Brushed nickel skin. The local sky and sand reflected in polished
// panels remain visible even when the common environment map is dim.
const nickel=weathered(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.83,roughness:.187}),.24)
const brushed=nickel.onBeforeCompile
nickel.onBeforeCompile=shader=>{
 brushed(shader)
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float sy=refl.y;
  vec3 dune=mix(vec3(.164,.113,.078),vec3(.76,.57,.372),smoothstep(-1.,.01,sy));
  vec3 atmosphere=mix(vec3(.954,.953,.97),vec3(.098,.175,.253),smoothstep(.02,.82,sy));
  vec3 silver=mix(dune,atmosphere,smoothstep(-.025,.024,sy));
  silver*=1.-.79*exp(-abs(sy+.046)*23.);
  silver+=vec3(.55,.54,.5)*pow(max(.0,dot(refl,normalize(vec3(.54,.43,-.63)))),11.);
  silver=mix(silver,vec3(dot(silver,vec3(.299,.587,.114))),.56);
  silver*=.93+.07*texture2D(raidWearMap,raidUV*vec2(.61,8.)).r;
  outgoingLight+=silver*diffuseColor.rgb*.95;
  #include <opaque_fragment>
 `)
}
// High chroma powder coat, contrasting with the satin nickel hardware.
// Retain a small amount of sky fill on painted surfaces inside the arches.
const springFinish=new T.MeshStandardMaterial({vertexColors:true,metalness:.21,roughness:.24})
springFinish.onBeforeCompile=shader=>{
 reflectDesert(shader,'.91')
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)
}
function attach(group,k,material){
 const o=k.finish(material);o.castShadow=material!==bulb;group.add(o);return o
}
function panel(k,c,...points){
 const list=[]
 for(let i=2;i<points.length;i++)list.push(...points[0],...points[i-1],...points[i])
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list,3));g.computeVertexNormals();k.put(g,c,0,0,0)
}
function mapOf(w,h,draw){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 draw(canvas.getContext('2d'),w,h)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
function placard(root,map,x,y,z,w,h,ry=0,rx=0){
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.332,metalness:.12}))
 m.material.onBeforeCompile=shader=>reflectDesert(shader,'.51')
 if(ry){
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-p.getX(i)*Math.sign(ry)*.087)
 }
 m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');m.receiveShadow=true;root.add(m)
}
function vinyl(j,c){
 const paint='#'+c.toString(16).padStart(6,'0')
 return mapOf(1024,512,(ctx,w,h)=>{
  let seed=221+j*211
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  // Slashed vinyl and raked scrutineering plate, cut around the lower
  // sill. Keep the race number readable from either side.
  const stripe=(color,x,y,l,b,thick,end=thick)=>{
   ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+l,y-b);ctx.lineTo(x+l+end,y-b);ctx.lineTo(x+thick,y);ctx.fill()
  }
  ctx.fillStyle=paint;ctx.fillRect(0,0,w,h)
  stripe('#19191c',-680,568,1320,604,710,774)
  stripe('#f4eadb',-225,484,569,285,160,0)
  stripe('#131518',-268,297,929,334,58,393)
  stripe('#f2e5c9',103,158,640,184,16,185)
  stripe('#14151a',96,538,829,323,95,203)
  stripe('#f4eadb',501,499,626,195,91,11)
  stripe('#1c1a19',658,525,632,491,43,94)
  stripe('#1b1915',791,488,537,471,41,54)
  ctx.save()
  ctx.translate(497,253);ctx.transform(1,-.09,-.19,1,0,0)
  ctx.fillStyle='#161819';ctx.fillRect(-247,-184,497,359)
  ctx.fillStyle='#fff0cb';ctx.fillRect(-234,-173,468,335)
  ctx.fillStyle='#141719';ctx.textAlign='center';ctx.font='1000 372px Head, sans-serif';ctx.fillText(numbers[j],0,128,432)
  ctx.restore()
  // Screen-printed service labels and a cut vinyl edge.
  ctx.fillStyle='#121415';ctx.fillRect(22,432,334,59)
  ctx.font='bold 37px sans-serif';ctx.fillStyle='#fff1dc';ctx.fillText(cars[j].name.toUpperCase()+'   /   SSV',36,475,304)
  ctx.fillStyle='#171717';ctx.fillRect(718,408,276,63)
  ctx.fillStyle='#fff3df';ctx.font='italic 900 50px Head, sans-serif';ctx.fillText('DUST RIOT',735,456,239)
  for(let x of [15,w-15])for(let y of [28,h-32]){
   ctx.fillStyle='#201e1c';ctx.beginPath();ctx.arc(x,y,11,0,2*PI);ctx.fill()
   ctx.fillStyle='#b8b5af';ctx.beginPath();ctx.arc(x-1,y-1,8,0,2*PI);ctx.fill()
  }
  let grad=ctx.createLinearGradient(0,245,0,h);grad.addColorStop(0,'rgba(53,35,26,0)');grad.addColorStop(1,'rgba(88,53,33,.6)');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  for(let i=0;i<370;i++){
   ctx.strokeStyle=i%3?'#e2b98f55':'#211a17aa';ctx.lineWidth=rand()**4*3+.6
   const x=rand()*w,y=rand()*h
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()**4*133,y-13*rand());ctx.stroke()
  }
  ctx.fillStyle='rgba(255,219,171,.48)'
  for(let i=0;i<9200;i++){let r=rand()**5*4+.5;ctx.fillRect(rand()*w,h-h*rand()**1.8,r,r*.6)}
 })
}
// Raised, dusty sidewall lettering follows wheel rotation. Both exterior
// faces use the same atlas and casing shader as the spare.
let lettering
const casing=rubber.clone()
casing.onBeforeCompile=shader=>{
 if(!lettering)lettering=mapOf(1024,1024,(ctx,n)=>{
  ctx.fillStyle='#000';ctx.fillRect(0,0,n,n)
  ctx.translate(512,512)
  ctx.fillStyle='#e5dbbf';ctx.textAlign='center';ctx.font='900 56px sans-serif'
  for(let text of ['DUNE  GRIP','35 × 10.5 R15']){
   ctx.save();ctx.rotate(-.064*(text.length-1))
   for(let letter of text){ctx.fillText(letter,0,-335);ctx.rotate(.128)}
   ctx.restore();ctx.rotate(PI)
  }
  for(let i=0;i<72;i++){
   ctx.fillStyle=i%6===0?'#75604e':'#362f29'
   ctx.fillRect(-4,-458,8,36);ctx.rotate(PI/36)
  }
 })
 shader.uniforms.tireArtwork={value:lettering}
 shader.uniforms.raidWearMap=abrasion
 shader.vertexShader='varying vec3 vTire;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  vTire=position;
 `)
 shader.fragmentShader='varying vec3 vTire;uniform sampler2D tireArtwork,raidWearMap;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec3 rubberInk=texture2D(tireArtwork,vec2(-vTire.z,vTire.y)*1.22+.5).rgb;
  float tyreR=length(vTire.yz);
  vec3 fines=texture2D(raidWearMap,vec2(vTire.x*.74+vTire.y*.34,vTire.z*2.1-vTire.y*.81)).rgb;
  float side=smoothstep(.13,.167,abs(vTire.x));
  float face=smoothstep(.414,.447,tyreR);
  float cavity=smoothstep(.208,.251,tyreR);
  float tint=(.057+fines.r*.41+fines.g*.76)*(.29+.46*side+.58*face)*cavity;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.212,.111),min(.46,tint));
  diffuseColor.rgb*=mix(.41,1.,max(side,face));
  diffuseColor.rgb+=rubberInk*vec3(.46,.41,.32)*smoothstep(.12,.15,vTire.x);
 `)
}
// Both series use the same rolling radius, but the forged coupé wheel
// trades some sidewall for a larger brake rotor and a concave alloy face.
// Positions in the rim profile are [distance along axle, radial distance].
function raceRim(rim,apex,pressed,detail){
 const outer=apex?.252:.21,lip=apex?.227:.17,n=detail?48:24
 const polished=0xe2dfd9,gunmetal=0x34363a,recess=0x111217
 const turn=(color,points)=>rim.put(new T.LatheGeometry(points.map(([x,r])=>new T.Vector2(r,x)),n),color,0,0,0,0,0,-PI/2)
 const boss=(color,r,x0,x1,a=0,offset=0,sides=8)=>{
  const y=offset*cos(a),z=offset*sin(a)
  rim.bar(color,r,[x0,y,z],[x1,y,z],sides)
 }
 boss(recess,outer-.006,-.128,.049,0,0,n)
 boss(0x77716b,lip*.88,.049,.061,0,0,n)
 boss(0x29272b,lip*.64,.061,.068,0,0,n)
 // Machined outer return, bright face and a dark recessed barrel.
 turn(gunmetal,[[.145,lip],[.115,lip-.006],[.046,lip-.004]])
 turn(polished,[[.126,outer-.007],[.144,outer],[.152,outer-.005],[.152,lip+.008],[.147,lip]])
 const count=apex?5:pressed?12:8
 const finish=apex?0xbbb8b0:pressed?0xa9a7a2:0x18191c
 // Each section describes the swept centreline and the width of the
 // forging. Chamfered side cuts catch the sun as the wheel rotates.
 const stations=apex?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:
  pressed?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:
  [[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]]
 for(let i=0;i<count;i++){
  const a=i*PI*2/count,cy=cos(a),sz=sin(a)
  const point=(r,x,t)=>[x,r*cy-t*sz,r*sz+t*cy]
  for(let j=1;j<stations.length;j++){
   const [l,x,w]=stations[j-1],[h,u,v]=stations[j]
   panel(rim,finish,point(l,x,-w),point(h,u,-v),point(h,u,v),point(l,x,w))
   if(!detail)continue
   for(const d of [-1,1]){
    const bevel=[point(l,x,w*d),point(h,u,v*d),point(h,u-.008,(v+.006)*d),point(l,x-.008,(w+.006)*d)]
    const wall=[bevel[3],bevel[2],point(h,u-.039,v*d),point(l,x-.039,w*d)]
    panel(rim,apex?polished:pressed?0xccc9c5:gunmetal,...(d>0?bevel:bevel.reverse()))
    panel(rim,gunmetal,...(d>0?wall:wall.reverse()))
   }
  }
  if(detail&&apex){
   // Tapered graphite pockets in the five arms.
   panel(rim,gunmetal,point(.094,.114,-.005),point(.18,.146,-.004),point(.219,.147,0),point(.18,.146,.004),point(.094,.114,.005))
  }
 }
 boss(finish,apex?.067:.085,.064,pressed?.127:.11,0,0,detail?24:12)
 boss(gunmetal,.039,.108,.141,0,0,detail?20:10)
 boss(pressed?polished:recess,.031,.14,.148,0,0,detail?20:10)
 if(detail){
  const nuts=apex?5:6
  for(let i=0;i<nuts;i++){
   const a=(i+.5)*2*PI/nuts
   boss(recess,.012,.108,.128,a,.053,8)
   boss(polished,.008,.128,.139,a,.053,6)
  }
  for(let i=0;i<24;i++){
   const a=i*PI/12
   boss(recess,.005,.061,.062,a,lip*.785,6)
  }
 }
 if(!apex){
  for(let i=0;i<(detail?24:12);i++){
   const a=i*2*PI/(detail?24:12)
   boss(gunmetal,.008,.151,.156,a,.19,6)
   if(detail)boss(polished,.0055,.156,.161,a,.19,6)
  }
 }
}
function tire(c,detail=true,series=0,j=0){
 const apex=series===2,pressed=series===1&&j===2
 const key=series?'race-'+series+'-'+pressed+'-'+detail:c+(detail?0x1000000:0)
 if(wheels.has(key))return wheels.get(key).clone()
 const root=new T.Group(),k=kit(),rim=kit(),tread=kit()
 // Staggered tread elements with tapered moulded sides and a rounded
 // crown. Build each lug in the tangent plane and roll it onto the tyre.
 const bead=apex?.244:.196
 const profile=[[bead,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[bead,.128],[bead,-.128]]
 k.put(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),detail?48:24),0x292729,0,0,0,0,0,-PI/2)
 const mould=(shape,cx,cz)=>{
  let v=[],N=shape.length
  for(let h of [0,1])for(let [x,z] of shape){
   const f=h?.87:1.04
   x=cx+(x-cx)*f;z=cz+(z-cz)*f
   let r=.448-.86*Math.max(0,Math.abs(x)-.027)**2-5*Math.max(0,x-.109)**2-.041*(1-h)
   v.push(x,r*cos(z/.44),r*sin(z/.44))
  }
  const g=new T.BufferGeometry(),index=[]
  for(let i=0;i<N;i++){
   let m=(i+1)%N
   index.push(i,m,N+m,i,N+m,N+i)
   if(i>1)index.push(N,N+i-1,N+i)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(index)
  const flat=g.toNonIndexed();flat.computeVertexNormals();return flat
 }
 const centre=mould(apex?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:
  [[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0)
 const shoulder=mould(series===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:
  [[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0)
 const edge=mould([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0)
 const count=apex?(detail?32:23):series===1?(detail?28:20):detail?30:21
 for(let i=0;i<count;i++){
  const a=i*2*PI/count
  for(let d of [-1,1]){
   let t=a+(d===1?0:PI/count)
   // Reverse the far bank without inverting triangle winding.
   const place=(g,col,angle)=>{
    let q=new T.Quaternion().setFromEuler(new T.Euler(angle,d<0?PI:0,0))
    tread.put(g.clone(),col,0,0,0,q)
   }
   place(centre,i%4===1?0x50463b:0x423c37,t)
   place(shoulder,0x403b36,t+.058*d)
   if(detail&&!(i%2))place(edge,0x37322d,t-.035*d)
   if(detail||!(i%3))tread.box(0x36332f,.153*d,.362*cos(t),.362*sin(t),.018,series===1?.092:.068,series===1?.046:.032,t)
  }
 }
 if(series)raceRim(rim,apex,pressed,detail)
 else{
 rim.bar(0x1d1d22,.205,[-.134,0,0],[.09,0,0],24)
 rim.bar(0x736b5e,.154,[.09,0,0],[.097,0,0],32)
 if(detail){
 rim.put(new T.TorusGeometry(.161,.009,6,36),0x181719,.122,0,0,0,PI/2)
 rim.put(new T.TorusGeometry(.183,.013,6,36),0x353232,.138,0,0,0,PI/2)
 rim.put(new T.TorusGeometry(.202,.006,6,44),al,.152,0,0,0,PI/2)
 rim.bar(0x1b1918,.032,[.16,0,0],[.171,0,0],16)
 rim.bar(0x9c8c71,.023,[.17,0,0],[.174,0,0],8)
 }
 rim.bar(dark,.094,[.096,0,0],[.125,0,0],16)
 rim.bar(al,.048,[.125,0,0],[.162,0,0],12)
 for(let i=0;i<10;i++){
  let a=i*PI/5
  rim.box(0x443e38,.124,.13*cos(a),.13*sin(a),.043,.134,.033,a)
  if(!detail)continue
  rim.box(0x998c79,.147,.12*cos(a),.12*sin(a),.007,.111,.009,a)
  rim.bar(dark,.01,[.097,.121*cos(a+.29),.121*sin(a+.29)],[.102,.121*cos(a+.29),.121*sin(a+.29)],7)
  for(let u of [0,.5]){
   let b=a+u*PI/5
   rim.bar(0xe3d7c7,.007,[.151,.196*cos(b),.196*sin(b)],[.164,.196*cos(b),.196*sin(b)],5)
  }
 }
 rim.put(new T.TorusGeometry(.191,.02,detail?6:4,detail?36:20),c,.14,0,0,0,PI/2)
 if(detail){
 k.put(new T.TorusGeometry(.26,.006,4,36),0x65584c,.149,0,0,0,PI/2)
 k.put(new T.TorusGeometry(.32,.005,4,36),0x5b5248,.155,0,0,0,PI/2)
 for(let i=0;i<6;i++){
  let a=i*PI/3
  rim.bar(0xddd5c9,.011,[.126,.071*cos(a),.071*sin(a)],[.151,.071*cos(a),.071*sin(a)],6)
 }
 }
 }
 // Merge tread and casing to keep each wheel down to two draw calls.
 const tyre=attach(root,k,casing),blocks=tread.finish(rubber)
 const original=tyre.geometry
 tyre.geometry=mergeGeometries([original,blocks.geometry])
 original.dispose();blocks.geometry.dispose()
 attach(root,rim,metal)
 wheels.set(key,root);return root.clone()
}
// Folded composite wheel arches. Section stations follow each wheel well,
// including the inner sill, painted shoulder, chamfer and rubber edge.
function overfender(panels,trim,k,led,d,c,j,low,rear){
 const nose=low?.882:1.002
 const shape=rear?[
  [.574,.74,1.204,.707,1.164,.91],
  [.786,.895,1.299,.601,1.16,1.022],
  [1.018,1.018,1.338,.56,1.199,1.153],
  [1.286,1.058,1.354,.499,1.226,1.192],
  [1.552,1.04,1.325,.477,1.18,1.16],
  [1.727,.987,low?1.288:1.277,.479,1.173,1.075]
 ]:[
  [-.753,.755,1.075,.64,1.05,.844],
  [-.933,.918,1.172,.609,1.152,1.032],
  [-1.116,1.043,1.211,.609,low?1.092:1.126,1.078],
  [-1.362,1.071,1.193,.622,low?1.001:1.088,1.104],
  [-1.585,1.004,1.125,.65,nose+.086,1.003],
  [-1.752,.801,nose+.081,.64,nose+.019,nose-.091]
 ]
 let prev
 for(let [z,x,y,ix,iy,b] of shape){
  const pt=(a,h)=>[a*d,h,z]
  // Creased top sheet, raised spine and a chamfered return into the
  // dark arch lip. The tapered stripe follows the same section curves.
  const sweep=rear?(z-.574)/1.153:(-z-.753)
  const at=(t,lift)=>pt(ix+(x-ix)*t,iy+(y-iy)*t+lift)
  const ridge=.27+.32*sweep, band=.11-.083*sweep
  const row=[pt(ix,iy),at(ridge-band,.023),at(ridge,.028),at(ridge+.036,.033),
   at(.721,.033),pt(x-.044,y+.008),pt(x-.016,y-.006),pt(x+.002,y-.033),
   pt(x+.006,b+.036),pt(x+.003,b),pt(x-.036,b-.012),pt(ix-.015,b-.014)]
  if(prev){
   const colors=[c,ink,j===2?iron:0xf9e9c9,c,c,c,c,carbon,black,ink,black,ink]
   for(let i=0;i<row.length;i++){
    const n=(i+1)%row.length
    panel(panels,colors[i],prev[i],row[i],row[n],prev[n])
   }
   trim.bar(iron,.011,prev[9],row[9],6)
   trim.bar(j===2?al:0xfaecd0,.005,prev[7],row[7],5)
   if(rear||sweep<.87)trim.bar(iron,.007,prev[4],row[4],6)
  }else panel(panels,carbon,...row)
  trim.bar(al,.01,pt(x-.006,b+.032),pt(x+.012,b+.032),6)
  if(sweep>.16&&sweep<.94){
   const [px,py,pz]=row[4]
   trim.bar(dark,.016,[px,py-.004,pz],[px,py+.003,pz],9)
   trim.bar(al,.009,[px,py+.002,pz],[px,py+.009,pz],6)
  }
  prev=row
 }
 panel(panels,c,...prev)
 if(!rear){
  panel(panels,black,[d*.68,nose+.051,-1.756],[d*.805,nose+.051,-1.756],[d*.73,.749,-1.763],[d*.48,.634,-1.779])
  return
 }
 // Dark lens pocket with segmented running lights and an amber corner.
 const z=1.754
 panel(panels,ink,[d*.462,1.209,z],[d*.77,1.253,z],[d*.961,1.231,z],[d*.922,1.092,z],[d*.682,1.029,z],[d*.46,1.107,z])
 k.box(black,.714*d,1.144,1.688,.467,.119,.13,0,0,d*.104)
 const line=(x,y,u,v,r=.014,color=0xff210a)=>led.bar(color,r,[x*d,y,z+.01],[u*d,v,z+.01],7)
 line(.542,1.169,.898,1.202,.019)
 line(.898,1.202,.881,1.129,.018)
 if(low)line(.881,1.128,.716,1.077)
 else for(let i=0;i<4;i++)line(.65+.054*i,1.106+.005*i,.69+.054*i,1.11+.005*i,.011)
 for(let i=0;i<9;i++)led.box(0xffad80,d*(.566+.038*i),1.171+.00355*i,z+.03,.028,.009,.006,0,0,d*.096)
 line(.929,1.203,.912,1.149,.009,0xff8c28)
 trim.bar(iron,.026,[d*.43,.837,1.742],[d*.581,1.109,1.723])
 trim.bar(iron,.022,[d*.728,1.026,1.701],[d*.563,1.107,1.725])
}
function body(j){
 if(chassis.has(j))return chassis.get(j).clone()
 const root=new T.Group(),k=kit(),trim=kit(),panels=kit(),led=kit()
 const c=j===2?0xf1f5fb:cars[j]?.color??0xf86512,low=j===1||j===3,h=low?1.697:j===2?1.894:1.783
 const mid=low?.69:.655,front=low?-.38:-.44,back=low?.64:.55,wide=low?.774:.752
 const brand=vinyl(j,c)
 // Main frame, bash plate, differential, skid rails and gearbox.
 k.box(black,0,.56,-.127,1.13,.25,2.64)
 k.box(iron,0,.424,-.12,.94,.04,2.74)
 k.box(carbon,0,.823,.14,1.39,.446,1.53)
 k.box(ink,0,.965,-.713,1.32,.22,.39)
 k.box(dark,0,.837,.985,.891,.498,.83)
 k.bar(iron,.167,[0,.569,1.178],[0,.569,1.702],12,.145)
 trim.bar(iron,.117,[-.415,.554,1.335],[.415,.554,1.335],12)
 trim.bar(iron,.033,[-.402,.611,1.842],[.402,.611,1.842],10)
 trim.box(iron,0,.579,1.447,.53,.367,.43)
 k.box(dark,0,.625,1.682,.471,.287,.063)
 trim.box(0x918b80,0,.554,-1.58,.772,.058,.495,.48)
 for(let d of [-1,1]){
  const u=d*wide,rail=d*mid
  overfender(panels,trim,k,led,d,c,j,low,false)
  if(j!==2)overfender(panels,trim,k,led,d,c,j,low,true)
  // Turned-up skid plate, countersunk studs and slotted cooler grille.
  panel(panels,0x989289,[0,.391,-1.327],[d*.46,.409,-1.344],[d*.367,.619,-1.879],[0,.618,-1.901])
  trim.bar(al,.014,[d*.371,.618,-1.882],[0,.618,-1.908],8)
  for(let n=0;n<3;n++){
   const x=d*(.056+.112*n)
   trim.bar(iron,.014,[x,.597,-1.85],[x,.59,-1.871],6)
   trim.bar(chrome,.01,[x,.59,-1.87],[x,.582,-1.879],6)
   k.bar(black,.02,[x,.568,-1.785],[x,.506,-1.642],7)
  }
  for(let n=0;n<7;n++)trim.box(0x777979,d*(.021+n*.045),.798,-1.794,.008,.226,.008)
  // Rear steel belly pan with turned up corners and captive shackles.
  panel(panels,iron,[0,.384,1.351],[d*.384,.414,1.26],[d*.273,.521,1.796],[0,.508,1.808])
  panel(panels,carbon,[0,.508,1.808],[d*.273,.521,1.796],[d*.406,.641,1.776],[0,.692,1.796])
  // Tapered tail skid and raised bolt heads.
  panel(panels,0x847c70,[0,.478,1.811],[d*.243,.497,1.81],[d*.34,.588,1.828],[0,.591,1.836])
  for(let i=0;i<3;i++){
   const x=d*(.047+i*.081)
   trim.bar(black,.024,[x,.541,1.811],[x,.548,1.832],8)
   trim.bar(0xddd7c2,.012,[x,.541,1.832],[x,.545,1.838],6)
  }
  trim.bar(iron,.033,[d*.396,.61,1.843],[d*.58,.785,1.716],10)
  trim.bar(iron,.033,[d*.578,.782,1.72],[d*.578,.877,1.407],10)
  k.box(dark,d*.217,.601,1.85,.089,.097,.072)
  trim.bar(al,.019,[d*.157,.604,1.895],[d*.281,.604,1.895],8)
  k.put(new T.TorusGeometry(.054,.013,6,16),j===2?0xf1940a:0xd9300c,d*.219,.551,1.892,.111)
  for(let i=0;i<3;i++)k.box(black,.111*d,.677+.021*i,1.809,.195,.012,.023)
  trim.bar(iron,.034,[.799*d,.502,-.714],[.799*d,.502,.718],8)
  for(let z of [-.737,.737])trim.bar(iron,.031,[.802*d,.503,z],[.613*d,.527,z*1.103],8)
  k.bar(ink,.045,[u*.77,.52,-.882],[u,.53,.869])
  k.bar(0x37363a,.036,[u,.537,-.96],[u,.538,.83])
  k.bar(ink,.035,[u,1.09,-.957],[rail,h,front])
  k.bar(ink,.033,[rail,h,front],[rail,h,back])
  k.bar(ink,.035,[rail,h,back],[u,.78,.76])
  k.bar(ink,.032,[rail,h,back],[u*.84,1.11,1.415])
  k.bar(ink,.026,[rail,h,back],[-rail,1.017,.582])
  k.bar(ink,.021,[u,1.017,-.76],[u,1.15,.602])
  k.bar(ink,.024,[u*.82,1.196,.66],[u*.68,1.13,1.542])
  // Wedge side pods with stepped rocker panels.
  panel(panels,c,[u,.583,-.711],[u,.58,.572],[u,1.204,.735],[u,1.051,-.843])
  panel(panels,0x2a2b2c,[u,.58,-.72],[u,.58,.592],[u*.71,.43,.73],[u*.71,.43,-.53])
  panel(panels,ink,[u,1.06,-.83],[u,1.211,.742],[u*.82,1.113,.642],[u*.82,1.025,-.794])
  panel(panels,carbon,[u,.59,.56],[u,1.206,.742],[u*.79,1.049,1.47])
  placard(root,brand,u+d*.004,.876,-.029,1.129,.469,d*PI/2)
  for(let i=0;i<4;i++)trim.bar(chrome,.012,[u,.623,i*.335-.58],[u+d*.018,.623,i*.335-.58],6)
  const net=(a,b)=>{
   const x=mid+(wide-mid)*b,z=front+(back-front)*a
   return [x*d,h-.006-(h-1.071-a*.123)*b,z+(a*.732+(1-a)*(-.915)-z)*b]
  }
  for(let i=1;i<8;i++)k.bar(0x262628,.01,net(i/8,0),net(i/8,1),5)
  for(let i=1;i<5;i++)k.bar(0x252427,.011,net(0,i/5),net(1,i/5),5)
  k.bar(ink,.025,[u,1.204,.713],[u*.896,h-.018,back])
  k.bar(ink,.032,[u,1.07,-.92],[u,1.084,-.756])
  k.bar(ink,.023,[u*.862,.869,1.152],[u,1.193,.591])
  // Recessed flank intake with louvers and airbox.
  panel(panels,carbon,[u,.673,.561],[d*.795,1.22,.691],[d*.886,1.18,.928],[d*.807,.94,.861])
  for(let i=0;i<4;i++)trim.bar(iron,.015,[d*(.776+i*.006),.919+i*.065,.638],[d*(.812+i*.021),.983+i*.065,.841],5)
  // Sloping bonnet, raised outer fender brows and contrasting insert.
  let nose=low?.882:1.002
  panel(panels,c,[0,1.113,-.894],[u*.85,1.152,-.898],[u*.91,nose+.036,-1.72],[0,nose,-1.79])
  panel(panels,c,[u*.85,1.152,-.898],[u*.91,nose+.036,-1.72],[.594*d,nose+.055,-1.709],[.595*d,1.17,-.911])
  panel(panels,ink,[0,1.124,-.903],[d*.235,1.143,-.9],[d*.163,nose+.033,-1.71],[0,nose+.022,-1.8])
  panel(panels,ink,[u*.91,nose+.036,-1.72],[0,nose,-1.79],[0,nose-.158,-1.783],[u*.91,nose-.121,-1.741])
  k.bar(ink,.023,[0,1.103,-.909],[u,1.132,-.9])
  panel(panels,carbon,[u*.845,1.152,-.898],[d,1.135,-1.084],[u,.599,-.691],[u,1.05,-.84])
  panel(panels,carbon,[u*.92,nose+.036,-1.72],[d*.36,nose,-1.795],[d*.31,.658,-1.789],[d*.685,.867,-1.747])
  // Recessed lamp trays: angular upper brow, lower clipped corner.
  const lens=(x,y)=>[x*d,nose+y,-1.855+.095*x]
  panel(panels,black,lens(.368,-.046),lens(.81,.069),lens(.761,-.038),lens(.484,-.154))
  trim.bar(iron,.015,lens(.368,-.046),lens(.81,.069),7)
  k.box(black,.591*d,nose-.043,-1.729,.39,.124,.113,0,.109*d,.27*d)
  trim.bar(iron,.018,[.396*d,nose-.139,-1.825],[.793*d,nose-.037,-1.786],9)
  for(let i=0;i<3;i++){
   const x=.555+i*.084
   k.bar(0x605956,.03,[d*x,nose-.073+i*.022,-1.764],[d*x,nose-.073+i*.022,-1.803+.009*i],10)
   led.bar(0xfff6da,.019,[d*x,nose-.072+i*.022,-1.803+.009*i],[d*x,nose-.072+i*.022,-1.812+.009*i],9)
  }
  const slope=Math.atan((1.113-nose)/.896)
  const hood=(x,t,rise)=>[d*x,1.112-(1.113-nose)*t+rise,-.896-.894*t]
  k.bar(iron,.014,hood(.572,.03,.042),hood(.591,.936,.037),7)
  for(let t of [.13,.802]){
   trim.bar(al,.028,hood(.498,t,.027),hood(.498,t,.037),12)
   k.bar(black,.017,hood(.498,t,.036),hood(.498,t,.042),10)
  }
  // Heat extraction louvers mounted to a recessed black surround.
  k.box(ink,...hood(.372,.456,.025),.184,.029,.319,-slope)
  for(let i=0;i<5;i++)trim.box(iron,...hood(.372,.323+.066*i,.048),.16,.012,.041,-slope-.358)

  led.bar(white,.011,lens(.41,-.05),lens(.758,.04),7)
  led.bar(white,.009,lens(.759,.04),lens(.724,-.027),7)
  led.bar(white,.009,lens(.424,-.056),lens(.489,-.124),7)
  // Rolled upper shoulder and narrow hood chevron on each side.
  panel(panels,ink,hood(.537,.1,.057),hood(.554,.83,.055),hood(.272,.96,.045))
  panel(panels,white,hood(.497,.742,.057),hood(.527,.794,.058),hood(.281,.96,.047))
  k.bar(iron,.037,[d*.529,.636,-1.816],[d*.39,.83,-1.863])
  if(j===0||j===2){
   trim.bar(j===2?white:iron,.043,[d*.62,.59,-1.79],[d*.44,.93,-1.95],9)
   trim.bar(j===2?white:iron,.043,[d*.44,.93,-1.95],[0,.93,-1.95],9)
   k.put(new T.TorusGeometry(.054,.014,6,13),0xe82e0d,d*.271,.59,-1.91,-.12)
  }
  if(j===1)for(let i=0;i<5;i++){
   let q=.425+.077*i
   trim.bar(iron,.014,[d*q,nose-.186+.027*i,-1.846],[d*(q+.05),nose+.012+.026*i,-1.838],5)
  }
  if(j===3){
   panel(panels,0xfff8df,[d*.04,1.138,-.903],[d*.17,1.153,-.9],[d*.129,nose+.049,-1.71],[d*.033,nose+.034,-1.791])
   trim.bar(al,.04,[u*1.11,.571,-.705],[u*1.11,.55,.753],8)
  }
  // Reinforced glazing flanges, wiper, and vented cowl.
  k.bar(black,.021,[0,1.148,-.913],[wide*d,1.148,-.913])
  trim.bar(iron,.012,[d*.54,1.15,-.938],[d*.33,1.224,-.887])
  k.bar(black,.013,[d*.063,1.172,-.915],[d*.64,1.273,-.845],6)
  // Door nets, buckets, mirror stalks and helmeted crew.
  k.bar(ink,.017,[u,1.22,-.638],[u*1.22,1.29,-.71])
  k.box(black,u*1.226,1.292,-.71,.161,.106,.09,0,-d*.214)
  trim.box(chrome,u*1.226,1.292,-.661,.125,.08,.01,0,-d*.214)
  k.box(0x161b1e,.361*d,1.12,.287,.46,.739,.163,-.15)
  k.box(c,.361*d,1.32,.384,.272,.456,.025,-.15)
  k.box(ink,.365*d,1.131,.047,.42,.423,.311)
  k.put(new T.SphereGeometry(.166,16,12),d>0?iron:carbon,.345*d,1.407,.031)
  k.put(new T.SphereGeometry(.168,16,3,0,PI*2,.89,.184),c,.345*d,1.407,.031)
  trim.put(new T.SphereGeometry(.169,16,3,0,PI*2,1.87,.087),al,.345*d,1.407,.031)
  k.box(carbon,.345*d,1.329,-.088,.179,.067,.114,.14)
  trim.put(new T.SphereGeometry(.17,16,5,-.16,PI+.32,1.12,.67),0x29323b,.345*d,1.407,.031,0,PI,0)
  for(let m of [-1,1])k.bar(m===1?c:carbon,.048,[d*.347+m*.16,1.274,.017],[d*.347+m*.137,1.141,-.382])
  // Half shafts, trailing arm mounts, brake harness, shock reservoirs.
  const fuelLine=new T.CatmullRomCurve3([
   new V(d*.321,.773,1.633),new V(d*.539,.811,1.691),
   new V(d*.62,1.16,1.412),new V(d*.568,1.321,1.104)
  ])
  k.put(new T.TubeGeometry(fuelLine,14,.017,5,false),0x282b2d,0,0,0)
  for(let i=0;i<3;i++){
   let p=fuelLine.getPoint(i*.27+.24),t=fuelLine.getTangent(i*.27+.24).multiplyScalar(.018)
   trim.bar(0xccc6bc,.021,p.clone().sub(t).toArray(),p.clone().add(t).toArray(),6)
  }
  // Window seal, fuel cell cap, reinforced window tabs and hinge bolts.
  k.bar(0x0e1114,.019,[u,1.046,-.826],[u,1.202,.737],8)
  for(let z of [-.64,.59]){
   trim.box(iron,u+d*.008,.813,z,.032,.171,.073)
   for(let y of [.762,.867])trim.bar(al,.011,[u,y,z],[u+.029*d,y,z],6)
  }
  trim.bar(0x8d8a83,.061,[u,1.121,.568],[u+.016*d,1.121,.568],14)
  k.bar(0x191c1c,.043,[u+.016*d,1.121,.568],[u+.022*d,1.121,.568],12)
  trim.box(0x858484,u+.026*d,1.121,.568,.018,.013,.058)
  // Ribbed couplings, twin stainless heat shields and drilled tips.
  for(let i=0;i<6;i++){
   let t=i*.052
   trim.bar(i%2?0xb2a391:0x705845,.083,[d*(.336+t*.1),.87+t*.155,1.445+t],[d*(.338+t*.1),.873+t*.155,1.464+t],12)
  }
  for(let i=0;i<4;i++){
   let q=i*PI/2+.785
   trim.bar(0xefe0c7,.007,[d*.375+.078*cos(q),.931+.077*sin(q),1.856],[d*.377+.078*cos(q),.934+.077*sin(q),1.883],5)
  }

  // Boxed pivots and shock towers. All bars between the chassis and
  // uprights are built separately so the tyres can move below the body.
  trim.bar(iron,.061,[d*.414,.497,.417],[d*.62,.497,.417],10)
  trim.bar(al,.024,[d*.616,.497,.417],[d*.65,.497,.417],6)
  for(const axle of [-1,1]){
   const gz=axle*(low?1.37:1.327),sz=gz+axle*.136
   const top=axle<0?1.043:1.167
   k.bar(ink,.053,[d*.424,.666,gz],[d*.538,top,sz],8)
   trim.bar(iron,.036,[d*.53,top,sz],[d*.675,top,sz],9)
   trim.bar(al,.022,[d*.676,top,sz],[d*.703,top,sz],6)
   for(const a of [-1,1])trim.bar(iron,.041,[d*.177,.462,gz+.173*a],[d*.378,.685,gz+.174*a],7)
  }
  trim.bar(0xc5b49a,.046,[d*.563,.907,1.146],[d*.555,1.403,1.083],10)
  for(let y of [.965,1.35])k.box(ink,.558*d,y,1.114,.122,.04,.13)
  k.bar(0x29292c,.03,[d*.53,.636,1.592],[d*.48,1.192,1.799])
  k.bar(0x29292c,.03,[d*.421,1.162,1.807],[d*.413,1.36,1.04])
  k.bar(ink,.026,[d*.45,1.156,1.397],[d*.48,1.155,1.79])
  trim.bar(iron,.03,[d*.223,.587,1.708],[d*.46,1.18,1.831])
  // Ceramic-tipped exhausts, with dark open throat.
  trim.bar(0xa38b70,.079,[d*.327,.855,1.358],[d*.377,.934,1.862],14)
  trim.bar(chrome,.084,[d*.372,.929,1.826],[d*.377,.935,1.874],14)
  trim.put(new T.TorusGeometry(.078,.01,7,22),0xcbb9a2,.377*d,.936,1.877,-.143,.077*d)
  k.bar(0x030406,.07,[d*.376,.935,1.871],[d*.378,.937,1.88],22)
 }
 // A thin smoked polycarbonate sheet, with a darker top sun strip.
 const glass=kit()
 panel(glass,0x73949f,[-wide,1.135,-.928],[wide,1.135,-.928],[mid,h-.027,front-.025],[-mid,h-.027,front-.025])
 const screen=glass.finish(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.129,metalness:.05,transparent:true,opacity:.285,depthWrite:false}))
 screen.material.forceSinglePass=true
 screen.material.onBeforeCompile=shader=>{
  reflectDesert(shader,'3.8')
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)
 }
 root.add(screen)
 k.box(0x171c1f,0,h-.092,front-.065,mid*2,.098,.015,.666)
 // Steering column and wheel, harness webbing and brow guard.
 k.bar(black,.034,[-.356,1.036,-.635],[-.356,1.184,-.39])
 k.put(new T.TorusGeometry(.156,.017,7,24),iron,-.356,1.184,-.39,-.395)
 k.bar(iron,.018,[-.498,1.185,-.39],[-.208,1.185,-.39])
 k.box(carbon,0,1.203,-.715,1.323,.127,.163,-.247)
 for(let d of [-1,1]){
  k.bar(0xad381c,.026,[d*.327,1.338,.349],[d*.327,1.105,.577])
  k.box(c,d*.259,.668,-1.877,.103,.037,.062)
  k.box(ink,d*.259,.661,-1.902,.047,.022,.031)
 }
 k.box(black,0,.796,-1.724,.756,.304,.126)
 for(let i=0;i<5;i++)trim.box(iron,0,.695+.052*i,-1.795,.671,.016,.022)
 k.bar(ink,.035,[-.554,.64,-1.821],[.554,.64,-1.821])
 k.bar(ink,.034,[-.399,.83,-1.863],[.399,.83,-1.863])
 k.bar(ink,.035,[-mid,h,front],[mid,h,front])
 k.bar(ink,.032,[-mid,h,back],[mid,h,back])
 k.bar(ink,.032,[-.466,1.177,1.825],[.466,1.177,1.825])
 k.bar(ink,.027,[-.307,.554,1.767],[.307,.554,1.767])
 // Rear fan cooler and chase LEDs under the roof lip.
 for(let d of [-1,1]){
  trim.put(new T.TorusGeometry(.179,.012,5,22),0x87827d,d*.245,1.365,.812)
  for(let i=0;i<8;i++){
   let a=i*PI/4
   k.box(iron,d*.245+.105*cos(a),1.365+.105*sin(a),.801,.131,.052,.023,0,0,a+.29)
  }
  trim.bar(0x2d2e32,.05,[d*.245,1.365,.81],[d*.245,1.365,.837],9)
 }
 k.box(carbon,0,1.362,.659,1.012,.556,.192,.104)
 for(let i=-8;i<=8;i++)trim.box(iron,i*.057,1.356,.77,.01,.478,.018,.104)
 for(let i=-4;i<=4;i++)k.box(black,0,1.36+.051*i,.784+.005*i,.956,.018,.014)
 k.box(ink,0,h-.115,.701,1.285,.102,.061)
 for(let d of [-1,1]){
  k.bar(ink,.026,[mid*d,h,back],[.593*d,h-.106,.701])
  trim.bar(iron,.016,[mid*d,h,back],[.591*d,h-.233,.692])
 }
 k.box(carbon,0,h-.044,(back+.701)/2,1.238,.115,.712-back)
 for(let i=-8;i<=8;i++)trim.box(iron,.065*i,h-.043,.715,.049,.014,.026)
 if(j===2)k.box(ink,0,h-.209,.711,1.129,.128,.036)
 if(low){
  for(let d of [-1,1]){
   led.box(0xff2015,.489*d,h-.11,.737,.214,.065,.021)
   led.box(0xffba61,.283*d,h-.11,.737,.134,.038,.021)
  }
 }else{
  led.box(0xff200d,0,h-.121,.737,1.16,.047,.021)
  for(let i=-9;i<=9;i++)led.box(0xff8d70,i*.059,h-.121,.752,.042,.017,.009)
 }
 // Rear spare. Polaris-style mount sits flatter and farther aft.
 const spare=tire(c),rake=low?.521:.239,sz=low?1.51:1.659
 spare.rotation.set(rake,0,PI/2);spare.position.set(0,1.363,sz);root.add(spare)
 for(let d of [-1,1]){

  // Ratchet and tie-down webbing run over the top of the spare, then
  // wrap behind its shoulder instead of clipping through the rubber.
  const band=j===0?0xe37724:j===2?0xe8aa37:c
  const web=(x,y,z)=>[x*d,1.363+y*cos(rake)-z*sin(rake),sz+y*sin(rake)+z*cos(rake)]
  let prev=[d*.188,1.197,sz-.464]
  for(const next of [web(.185,.118,-.422),web(.185,.168,-.352),web(.185,.168,.351),web(.185,.089,.414),web(.185,-.106,.415),[.185*d,.956,1.806]]){
   const [x,y,z]=prev,[X,Y,Z]=next
   trim.box(band,x,(y+Y)*.5,(z+Z)*.5,.053,.012,Math.hypot(Y-y,Z-z)+.005,Math.atan2(y-Y,Z-z))
   k.box(0x282624,x+d*.013,(y+Y)*.5,(z+Z)*.5,.006,.014,Math.hypot(Y-y,Z-z)+.005,Math.atan2(y-Y,Z-z))
   prev=next
  }
  let lock=web(.183,.183,.221)
  trim.box(iron,...lock,.077,.028,.097,rake)
  for(let z of [.179,.255])trim.box(al,...web(.183,.208,z),.087,.015,.019,rake)
  trim.box(0xd7c2ab,...web(.183,.215,.217),.036,.015,.057,rake)
  trim.bar(iron,.026,[.277*d,1.151,sz-.217],[.277*d,1.171,sz+.221],8)
  trim.bar(iron,.022,[.277*d,1.171,sz+.221],[d*.144,.942,1.791],8)
 }
 // Rear rally ID and vented bumper.
 const id=mapOf(512,214,(ctx,w,h)=>{
  ctx.fillStyle='#191c1c';ctx.fillRect(0,0,w,h);ctx.fillStyle='#f7f1dc';ctx.font='italic 1000 195px sans-serif';ctx.textAlign='center';ctx.fillText('T'+numbers[j],w/2,178,459)
  const mud=ctx.createLinearGradient(0,37,0,h)
  mud.addColorStop(0,'#9b6b3e00');mud.addColorStop(1,'#8e5831ac');ctx.fillStyle=mud;ctx.fillRect(0,0,w,h)
  ctx.fillStyle='#dfab6c80'
  let rnd=191
  for(let i=0;i<1985;i++){rnd=rnd*16807%2147483647;ctx.fillRect(rnd%w,h-(rnd%186)**2/187,1+i%4,2)}
  for(let x of [17,w-17])for(let y of [17,h-17]){
   ctx.fillStyle='#b8b1a7';ctx.beginPath();ctx.arc(x,y,8,0,2*PI);ctx.fill()
  }
 })
 k.box(ink,0,.853,1.787,.495,.223,.085)
 placard(root,id,0,.857,1.834,.472,.197)
 k.box(black,0,h+.004,(front+back)/2,mid*2+.055,.035,back-front+.14)
 k.box(c,0,h+.035,(front+back)/2,mid*2+.033,.029,back-front+.148)
 for(let d of [-1,1]){
  const a=[d*(mid+.016),h+.049,front-.074],b=[d*(mid+.016),h+.049,back+.074]
  const e=[d*(mid+.045),h+.011,front-.068],f=[d*(mid+.045),h+.011,back+.068]
  panel(panels,c,a,b,f,e)
  trim.bar(iron,.01,e,f,7)
  for(let i=0;i<4;i++){
   const z=front+i*(back-front)/3
   trim.bar(al,.01,[d*(mid-.014),h+.049,z],[d*(mid-.014),h+.055,z],6)
  }
 }
 // Roof intake and edged roof rails.
 for(let d of [-1,1]){
  k.box(carbon,d*(mid-.072),h+.051,(front+back)/2,.087,.009,back-front+.145)
  k.box(0xf6e9ce,d*(mid-.133),h+.051,(front+back)/2,.015,.006,back-front+.145)
  panel(panels,ink,[d*.41,h+.053,.453],[d*.29,h+.154,.518],[d*.29,h+.116,-.258],[d*.385,h+.054,-.341])
  panel(panels,iron,[d*.29,h+.154,.518],[d*.29,h+.116,-.258],[0,h+.116,-.258],[0,h+.154,.518])
  k.box(black,d*.49,h-.141,.71,.262,.153,.044)
 }
 k.box(black,0,h+.064,.161,.58,.083,.744)
 k.box(black,0,h+.084,.557,.536,.098,.078)
 for(let i=0;i<4;i++)trim.box(iron,0,h+.061+i*.023,.598,.506,.011,.023,.412)
 k.box(ink,0,h+.104,-.285,.492,.07,.157)
 for(let d of [-1,1]){
  trim.bar(iron,.043,[d*.122,h+.124,.038],[d*.122,h+.124,-.637],10)
  for(let z of [-.573,-.479,-.39])trim.bar(al,.048,[d*.122,h+.124,z],[d*.122,h+.124,z+.031],8)
  k.bar(black,.033,[d*.122,h+.124,-.635],[d*.122,h+.124,-.641],8)
 }
 // Six ganged LED modules with deep bezels and reflector cores.
 k.box(black,0,h-.042,front-.114,1.083,.123,.127)
 trim.bar(iron,.014,[-.557,h+.023,front-.176],[.557,h+.023,front-.176],8)
 for(let m=0;m<6;m++){
  const x=(m-2.5)*.176
  trim.box(iron,x,h-.042,front-.179,.153,.092,.012)
  led.box(j===0?0xff8400:0xaaaeb0,x,h-.042,front-.188,.14,.071,.012)
  for(let i=-1;i<=1;i++)led.box(j===0?0xffe495:white,x+i*.044,h-.042,front-.198,.033,.048,.011)
 }
 k.bar(black,.009,[.581,1.407,.677],[.604,h+.479,.907],5)
 led.bar(0xff6823,.013,[.604,h+.457,.903],[.604,h+.486,.909],5)
 if(j===2){
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.268
   k.bar(black,.131,[x,h+.149,front+.048],[x,h+.149,front-.128],16)
   trim.bar(white,.129,[x,h+.149,front-.129],[x,h+.149,front-.148],16)
   led.bar(0xffebc4,.108,[x,h+.149,front-.148],[x,h+.149,front-.157],16)
  }
  // Rear quarter shields with folded returns, recessed marker lights,
  // a tubular spare cradle and a full-width polished recovery bumper.
  const plating=kit(),steel=0xe7edf2
  for(let d of [-1,1]){
   panel(plating,steel,[d*.477,1.165,1.761],[d*.882,1.075,1.718],[d*.965,1.22,1.667],[d*.752,1.34,1.601],[d*.481,1.315,1.63])
   panel(plating,0xbbc7d2,[d*.965,1.22,1.667],[d*.988,1.258,1.095],[d*.811,1.38,.796],[d*.693,1.43,1.01],[d*.752,1.34,1.601])
   panel(plating,steel,[d*.965,1.22,1.667],[d*.988,1.258,1.095],[d*.823,1.147,.826],[d*.9,1.081,1.533],[d*.882,1.075,1.718])
   panel(plating,al,[d*.477,1.165,1.761],[d*.882,1.075,1.718],[d*.763,1.022,1.65],[d*.524,1.047,1.691])
   k.box(black,d*.699,1.216,1.748,.353,.115,.053,0,0,-d*.103)
   led.box(0xb71b0d,d*.699,1.216,1.778,.32,.062,.025,0,0,-d*.103)
   for(let i=-3;i<=3;i++){
    const x=.699+.043*i
    led.box(0xff6748,d*x,1.216-.0044*i,1.795,.033,.037,.011,0,0,-d*.103)
   }
   for(let z of [1.078,1.337,1.587])trim.bar(iron,.012,[d*.937,1.196,z],[d*.991,1.196,z],6)
   plating.bar(steel,.035,[d*.476,1.16,1.787],[d*.33,.641,1.798],10)
   plating.bar(steel,.037,[d*.332,.628,1.811],[d*.493,.717,1.794],10)
   plating.bar(steel,.033,[d*.49,.714,1.793],[d*.78,1.112,1.717],10)
   plating.bar(steel,.028,[d*.684,h-.083,.71],[d*.541,1.297,1.561],10)
   plating.bar(steel,.034,[d*.692,h+.024,front],[d*.66,h+.036,back+.11],10)
   k.box(0xffb200,d*.244,.579,1.845,.083,.134,.037)
   for(let z of [-1,1])plating.bar(steel,.021,[d*.809,.561,z*.698],[d*.798,1.071,z*.718],8)
  }
  plating.bar(steel,.054,[-.364,.63,1.832],[.364,.63,1.832],14)
  plating.bar(steel,.036,[-.675,h+.027,.677],[.675,h+.027,.677],12)
  plating.box(steel,0,h+.018,.649,1.379,.061,.161)
  attach(root,plating,nickel)
 }
 if(j===4){
  for(const d of [-1,1]){
   trim.bar(iron,.026,[d*.554,1.212,1.131],[d*.643,1.899,1.533],8)
   trim.bar(iron,.021,[d*.552,1.302,1.582],[d*.643,1.887,1.533],7)
   k.box(carbon,d*.974,1.941,1.56,.026,.201,.369,-.176)
   trim.box(c,d*.974,1.944,1.571,.031,.029,.298,-.176)
  }
  k.box(carbon,0,1.923,1.556,1.94,.052,.312,-.163)
  trim.box(c,0,1.956,1.706,1.95,.035,.04,-.163)
 }
 attach(root,k,dusty);attach(root,trim,roadMetal);attach(root,panels,j===2?nickel:dustyPaint);attach(root,led,bulb)
 chassis.set(j,root);return root.clone()
}
// Build the suspension once per finish. The spring, inner rod, outer
// damper and links have separate attachment points. The upper canister
// stays rigid while the piston slides inside it and spring pitch changes.
const template=new Map()
function linkage(c,detail){
 const key=c+(detail?0x1000000:0)
 if(template.has(key))return template.get(key)
 const spring=kit(),lower=kit(),upper=kit(),blade=kit(),sleeve=kit(),points=[]
 const steps=detail?144:72,turns=9
 for(let i=0;i<=steps;i++){
  // Dual-rate winding. The top three turns close up sooner.
  const u=i/steps,t=u+.036*sin(u*PI)-.012*sin(2*PI*u),a=u*turns*2*PI
  points.push(new V(.069*cos(a),.117+.737*t,.069*sin(a)))
 }
 const enamel=new T.Color(c).multiplyScalar(1.47)
 spring.put(new T.TubeGeometry(new T.CatmullRomCurve3(points),steps,.0165,detail?7:5,false),enamel,0,0,0)
 spring.bar(0xe8edf5,.029,[0,0,0],[0,1,0],10)
 spring.bar(0x34383e,.044,[0,.056,0],[0,.27,0],10)
 for(const y of [.075,.846]){
  spring.bar(0x28282a,.088,[0,y,0],[0,y+.047,0],10)
  spring.bar(0xffdcaa,.089,[0,y+.015,0],[0,y+.026,0],10)
 }
 // Local origin of the sleeve sits on the tower. Positive Y points
 // down at the hub. Silver piston is exposed below the gold tube.
 sleeve.bar(0xd69b45,.048,[0,.02,0],[0,.339,0],12)
 for(const y of [.059,.274,.321])sleeve.bar(0x3b3c41,.055,[0,y,0],[0,y+.019,0],10)
 sleeve.bar(al,.03,[-.084,0,0],[.084,0,0],8)
 sleeve.bar(0x28292b,.06,[-.043,0,0],[.043,0,0],10)
 // Piggyback gas bottle points toward the inside of the wheel bay.
 // Mirror it in X independently of the spring's travel axis.
 const pipe=(y,h,r,col)=>sleeve.bar(col,r,[.12,y,0],[.12,y+h,0],10)
 sleeve.bar(0x545252,.032,[0,.087,0],[.12,.087,0],8)
 pipe(.038,.293,.038,enamel)
 pipe(.072,.036,.041,carbon)
 pipe(.131,.124,.0395,0xf3e6cf)
 pipe(.173,.019,.041,al)
 pipe(.292,.034,.042,carbon)
 pipe(.331,.014,.031,al)
 pipe(.345,.021,.015,c)
 sleeve.bar(al,.014,[0,.033,0],[.12,.033,0],8)
 // Lower A arm, CV shaft, knuckle and ribbed inboard rubber boot.
 for(let d of [-1,1]){
  lower.bar(0x838283,.036,[0,0,d*.184],[0,1,0],7)
  lower.bar(al,.039,[0,0,d*.184],[0,.135,d*.159],7)
  upper.bar(0x9b988e,.027,[0,0,d*.156],[0,1,0],7)
  upper.bar(enamel,.034,[0,.72,d*.044],[0,.91,d*.014],7)
 }
 lower.bar(0x676664,.046,[0,.09,0],[0,.998,0],8)
 lower.bar(0x22242a,.086,[0,.89,0],[0,1.082,0],10)
 for(let i=0;i<5;i++)lower.bar(0x28252a,.069,[0,.515+i*.061,0],[0,.569+i*.061,0],8,.045)
 lower.bar(al,.021,[0,.934,-.108],[0,.934,.108],8)
 lower.bar(iron,.042,[0,.84,-.128],[0,.84,.128],8)
 for(let sign of [-1,1])lower.bar(al,.026,[0,.84,.115*sign],[0,.975,.012*sign],7)
 spring.bar(0x3a3935,.043,[-.051,.023,0],[.051,.023,0],8)
 spring.bar(al,.019,[-.063,.023,0],[.063,.023,0],8)
 upper.bar(iron,.045,[0,.943,0],[0,1.054,0],8)
 // A boxed trailing link with two pressed flanges.
 blade.box(0x4d4c4c,0,.496,0,.071,.985,.113)
 for(const sign of [-1,1])blade.box(enamel,.036*sign,.59,0,.004,.46,.036)
 for(const sign of [-1,1])blade.box(0x868279,0,.502,.052*sign,.093,.876,.014)
 for(const y of [.045,.944])blade.bar(iron,.064,[-.056,y,0],[.056,y,0],8)
 const parts=[lower.finish(metal),upper.finish(metal),spring.finish(springFinish),sleeve.finish(springFinish),blade.finish(roadMetal)]
 for(const mesh of parts)mesh.castShadow=true
 template.set(key,parts);return parts
}
// Integrate the two exhaust plumes through small local volumes. Looking
// down the tailpipes shows hot cores; the sides show expanding shock
// cells, drifting cobalt edges and a thinner, turbulent tip. One draw.
function exhaustJets(detail,series){
 const [x,y,z]=series===2?[.133,.805,2.105]:series===3?[.558,.714,2.035]:[.377,.937,1.88]
 const bounds=[-1,1].map(d=>{
  const tube=new T.CylinderGeometry(.282,.282,2.52,16).rotateX(PI/2).translate(d*x,y,z+1.11)
  const side=new Float32Array(tube.attributes.position.count).fill(d)
  tube.setAttribute('sideSign',new T.BufferAttribute(side,1))
  return tube
 })
 const geometry=mergeGeometries(bounds)
 for(const g of bounds)g.dispose()
 const material=new T.ShaderMaterial({
  transparent:true,side:T.FrontSide,depthWrite:false,
  uniforms:{time:{value:0},thrust:{value:1}},
  vertexShader:`
   attribute float sideSign;
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sideSign;
    jet=vec4(position-vec3(${x}*d,${y},${z}),d);
    vec4 mv=modelViewMatrix*vec4(position,1.);
    ray=mv.xyz*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform float time,thrust;
   varying vec4 jet;
   varying vec3 ray;
   const int STEPS=${detail?16:8};
   void main(){
    vec3 dir=-normalize(ray);
    float a=dot(jet.xy,dir.xy),b=max(.00001,dot(dir.xy,dir.xy));
    float radial=(a+sqrt(max(0.,a*a+b*(.079524-dot(jet.xy,jet.xy)))))/b;
    float axial=dir.z>0.?(jet.z+.15)/max(.0001,dir.z):(2.37-jet.z)/max(.0001,-dir.z);
    float ds=min(axial,radial)/float(STEPS);
    float t=time*31.+jet.w*2.77;
    float len=thrust*(1.54+.109*sin(t)+.079*sin(t*1.79));
    vec3 light=vec3(0.);
    for(int i=0;i<STEPS;i++){
     vec3 p=jet.xyz-(float(i)+.5)*ds*dir;
     float u=p.z/len;
     float fade=smoothstep(-.025,.025,p.z)*(1.-smoothstep(.44,1.09,u));
     p.xy-=vec2(.043*jet.w,.026)*p.z;
     p.xy-=u*u*vec2(.027*sin(16.*p.z-t),.04*sin(13.*p.z-t*.84));
     float wave=.5+.5*sin(21.*p.z-t*.4);
     float r=length(p.xy);
     float width=.064+.033*smoothstep(.0,.26,u)+.018*wave-.066*clamp(u,0.,1.);
     float ratio=r/width;
     float cone=exp(-ratio*ratio*1.65)*fade;
     float core=exp(-ratio*ratio*4.)*fade*(1.-smoothstep(.04,.58,u));
     float bloom=exp(-r*r*51.)*fade*(1.-smoothstep(.13,.86,u));
     light+=vec3(.005,.063,1.)*(cone*1.6+.078*bloom)
           +vec3(.087,.82,1.)*cone*(.53+.42*wave)
           +vec3(2.85,2.8,2.)*core;
    }
    vec3 radiance=light*ds;
    float coverage=1.-exp(-radiance.b*13.);
    vec3 rgb=1.-exp(-radiance*vec3(3.7,4.3,13.));
    gl_FragColor=vec4(rgb+vec3(.019,.093,.47),coverage);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(geometry,material)
 mesh.name='twin-exhaust';mesh.renderOrder=3
 return mesh
}
function exhaustDamage(){
 const n=19,positions=new Float32Array(3*n),phases=new Float32Array(n)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
 geo.setAttribute('phase',new T.BufferAttribute(phases,1).setUsage(T.DynamicDrawUsage))
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{pixelScale:{value:720},severity:{value:0}},
  vertexShader:`
  uniform float pixelScale;attribute float phase;varying float age;
  void main(){
   age=phase;
   vec4 mv=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(pixelScale*(.34+phase*1.13)/max(.2,-mv.z),1.,310.);
  }`,
  fragmentShader:`
  uniform float severity;varying float age;
  void main(){
   vec2 p=gl_PointCoord-.5;
   float noise=sin(26.*p.x+age*7.1)*sin(p.y*15.-age*6.);
   float d=length(p)+.017*noise;
   float alpha=(1.-smoothstep(.09,.49,d))*(1.-age)*severity*.61;
   if(alpha<.008)discard;
   vec3 col=mix(vec3(.023,.021,.019),vec3(.17,.16,.147),age);
   gl_FragColor=vec4(col,alpha);
   #include <colorspace_fragment>
  }`})
 let points=new T.Points(geo,mat);points.frustumCulled=false;points.visible=false;points.renderOrder=4
 let elapsed=0,intensity=0
 return {points,update(a,dt){
  const damage=clamp((38-a.hp)/32,0,1)
  intensity+=(damage-intensity)*(1-Math.exp(-dt*10))
  points.visible=intensity>.018
  if(!points.visible)return
  elapsed+=dt
  mat.uniforms.severity.value=intensity
  mat.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85
  for(let i=0;i<n;i++){
   const p=phases[i]=(elapsed*1.12+i/n)%1
   const x=.39+sin(12.39*i)*(.021+p*.35)
   positions[i*3]=x+sin(elapsed*3)*p*.25
   positions[i*3+1]=1.08+p*(1.67+.48*sin(i*35.81))
   positions[i*3+2]=1.85+p*(.55+Math.min(5.3,a.v*.163))
  }
  geo.attributes.position.needsUpdate=geo.attributes.phase.needsUpdate=true
 }}
}
const glass=new T.MeshStandardMaterial({vertexColors:true,metalness:.4,roughness:.136,side:T.DoubleSide})
glass.onBeforeCompile=shader=>reflectDesert(shader,'.65')
// Four amber-edged auxiliary projectors on a common impact rail.
// The castings and lenses share two cached draws across each vehicle family.
const lampsByNose=new Map()
function rallyLamps(series,j){
 const low=!series&&(j===1||j===3)
 const key=low?-1:series
 if(!lampsByNose.has(key)){
  const base=kit(),lit=kit(),rail=new T.Group()
  rail.name='Four-pod rally rail'
  const [y,z]=rallyMount(series,j)
  base.box(ink,0,y-.118,z+.051,.979,.054,.073)
  for(const side of [-1,1]){
   base.bar(iron,.029,[side*.399,y-.118,z+.051],[side*.33,y-.21,z+.44],10)
   for(const index of [0,1]){
    const x=side*(.122+.244*index),h=y+.033*(1-index)
    base.box(black,x,h-.098,z+.043,.075,.097,.069)
    base.bar(black,.078,[x,h,z+.142],[x,h,z],24,.117)
    base.bar(chrome,.115,[x,h,z],[x,h,z-.018],24)
    base.bar(ink,.105,[x,h,z-.018],[x,h,z-.027],24)
    lit.put(new T.TorusGeometry(.09,.012,5,28),0xff8c18,x,h,z-.029)
    lit.bar(0xfff8d3,.067,[x,h,z-.026],[x,h,z-.034],20)
    for(const d of [-1,1])base.box(iron,x+d*.071,h,z-.042,.008,.112,.011)
   }
  }
  attach(rail,base,metal)
  attach(rail,lit,bulb)
  lampsByNose.set(key,rail)
 }
 return lampsByNose.get(key).clone()
}
const coachwork=[body,beetle,apex,raid]
const models=new Map()
function shellFor(series,j){
 if(!series)return body(j)
 const key=series*5+j
 if(!models.has(key)){
  const shell=coachwork[series](j,{kit,metal,paint:dusty,lacquer:dustyPaint,nickel,rubber,bulb,glass,tire})
  models.set(key,shell)
 }
 return models.get(key).clone()
}
export function vehicle(j,ultra=false,shockColor=null,series=0,unarmed=false){
 // Only cache templates for the garage enamels at two detail levels.
 const enamel=damperColors.includes(shockColor)?shockColor:damperColors[factoryCoils[series][j]]
 ensureWear(ultra)
 const group=new T.Group(),shell=shellFor(series,j),tires=[],rams=[],r=.448
 const c=j===2?0xf1f5fb:cars[j].color,half=series===3?raidAxle(j):j===1||j===3?1.37:1.327
 group.add(shell)
 const wear=scars(shell,series,j,kit,glass,bulb)
 shell.add(rallyLamps(series,j))
 for(const d of [-1,1]){
  for(const z of [-half,half]){
   const w=tire(c,ultra,series,j),parts=linkage(enamel,ultra)
   const [lower,upper,spring,sleeve,blade]=parts.slice(0,z<0?4:5).map(x=>x.clone())
   sleeve.scale.x=d
   w.position.set(d*.93,r,z)
   w.rotation.y=d<0?PI:0
   w.name=(z<0?'front':'rear')+(d<0?'-left':'-right')
   spring.name=w.name+'-spring'
   tires.push({w,d,z,lower,upper,spring,sleeve,blade})
   group.add(w,lower,upper,spring,sleeve)
   if(blade)group.add(blade)
  }
  const k=kit()
  k.box(0x646566,0,0,0,.082,.137,1.199)
  k.box(0xab9e8d,.046*d,-.066,0,.048,.033,1.187)
  for(let a of [-1,1])for(let z of [.16,.35,.547])k.bar(al,.012,[.053*d,.048,a*z],[.071*d,.048,a*z],6)
  for(let i=-1;i<=1;i++)k.box(iron,.035*d,0,i*.508,.054,.139,.086)
  k.box(series?enamel:c,.051*d,0,0,.027,.037,.85)
  const head=k.finish(guard),rod=kit();head.castShadow=true
  for(let m of [-1,1])rod.bar(chrome,.027,[0,0,.38*m],[d,0,.38*m])
  const shaft=rod.finish(metal)
  head.position.set(d*.791,.633,0)
  shaft.position.set(d*.544,.635,0);shaft.scale.x=.25
  rams.push({head,shaft,d});shell.add(head,shaft)
 }
 const pods=unarmed?{update(){},dispose(){}}:armament(group,shell,series,kit,dusty,j)
 const flame=exhaustJets(ultra,series)
 if(series===3&&j===2)flame.position.y=.714*(.927-1)
 shell.add(flame)
 flame.visible=false
 // One emitter per damaged car. Positions follow a short decaying
 // ballistic wake instead of staying glued to the moving rear axle.
 const smoke=exhaustDamage()
 group.add(smoke.points)
 const h=j===1||j===3?1.697:j===2?1.894:1.783
 const glow=kit()
 for(let d of [-1,1]){
  glow.bar(0xffffff,.014,[d*.719,.629,1.59],[d*.719,1.202,1.55])
  glow.bar(0xffffff,.018,[d*.738,1.245,.709],[d*.671,h-.038,.605])
  glow.box(0xffffff,.859*d,.62,0,.011,.025,1.002)
 }
 glow.box(0xffffff,0,h-.028,.728,1.305,.033,.016)
 const halo=glow.finish(new T.MeshBasicMaterial({color:0x46dcff,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}))
 if(series===2)halo.scale.set(1.1,.88,1.12)
 halo.visible=false;shell.add(halo)
 const suspension=makeSuspension(shell,tires,r)
 let clock=0,shielded=false,ramTime=1.8,oldRam=0
 return {group,shell,tires,dispose(){
  // Chassis, tires and shock templates are shared between race starts.
  // Only the moving rams and temporary effects are owned per vehicle.
  for(const {head,shaft} of rams){head.geometry.dispose();shaft.geometry.dispose()}
  pods.dispose()
  for(const o of [flame,smoke.points,halo]){o.geometry.dispose();o.material.dispose()}
  group.clear()
 },update(a,dt,time){
  group.position.set(a.x,a.y,-a.s);group.rotation.set(a.pitch,-a.yaw,a.roll,'YXZ')
  clock+=dt
  if(a.shield>1&&!a.out)shielded=true
  if(!a.shield||a.out)shielded=false
  if(a.ram>oldRam+.01)ramTime=a.fury?.72:1.8
  oldRam=a.ram
  halo.visible=!!(shielded||a.fury||a.hit>.28)&&!a.out
  if(halo.visible){
   halo.material.color.setHex(a.hit>.28?0xff9d37:a.fury&&(!shielded||sin(clock*5)>0)?0xff3020:0x1ecaff)
   halo.material.opacity=.76+.21*sin(clock*9.5)
  }
  wear(a.hp,clock,a.v)
  smoke.update(a,dt)
  suspension(a,dt)
  for(const {head,shaft,d} of rams){
   const offset=a.dir===d&&a.ram>ramTime-.46?2.6*sin((ramTime-a.ram)*6.82):0
   head.position.x=d*(.791+offset);shaft.scale.x=.251+offset
  }
  flame.visible=!!a.boost&&!a.out
  if(flame.visible){
   const jets=flame.material.uniforms
   jets.time.value=clock
   jets.thrust.value=.86+.26*clamp(a.v/78,0,1)+(a.nitro>0?.12:0)
  }
  pods.update(a,dt,time)
 }}
}
