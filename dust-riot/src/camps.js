import * as T from 'three'
import {roads} from './roadside.js'
import {biker} from './bikers.js'
import {bike,wreckage} from './wreckage.js'
import {height,path,width} from './physics.js'
import {builder} from './terrain.js'

// One batch per small roadside cluster, cached through the approach.
// Dither the outer edge of the haze instead of scaling riders up from zero.
export function camps(scene){
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)
 }
 const cache=new Map()
 let last
 function create(entries){
  const b=builder(),arms=[]
  for(const {s,d,type,q,seed,hostile} of entries){
   const x=path(s)+d*(width(s)+q),y=height(x,s),z=-s
   if(type===3){
    const tint=hostile?0xff3111:0x282326
    b.post(x,y-.23,z,.077,4.24,.077,0x5f5246)
    for(let j=0;j<5;j++){
     const edge=i=>[x+.37*d*i,y+3.99-.048*i,z+.16*Math.sin(i*1.5)]
     const low=i=>{const p=edge(i);p[1]-=.99-.12*i+(i%2)*.16;return p}
     b.panel(low(j),low(j+1),edge(j+1),edge(j),j===1?0xf9e3ab:tint,.55,1.22)
    }
    for(let i=0;i<3;i++)b.post(x,y+i*.32,z,.14,.17,.14,tint)
   }else if(!type){
    const arm=hostile?builder():null
    biker(b,x,y,z,-d*(.71+.27*Math.sin(seed)),seed,arm)
    if(arm){
     const m=arm.finish(mat)
     m.position.fromArray(arm.pivot)
     m.geometry.translate(-m.position.x,-m.position.y,-m.position.z)
     m.userData={d,s}
     arms.push(m)
    }
   }
   else if(type===1)bike(b,x,y,z,-d*1.14,seed)
   else wreckage(b,x,y,z,seed*2.39,seed)
  }
  const mesh=b.finish(mat);for(const arm of arms)mesh.add(arm)
  scene.add(mesh);return mesh
 }
 return (s,beach,sim)=>{
  const n=Math.floor(s/60)
  for(const [i,m] of cache)if(i<n-1||i>n+6||last!==beach){
   if(m){scene.remove(m);m.traverse(o=>o.geometry.dispose())}
   cache.delete(i)
  }
  last=beach
  for(let i=n-1;i<=n+6;i++){
   if(!cache.has(i)){
    const entries=roads[+beach].pieces.filter(e=>Math.floor(e.s/60)===i)
    cache.set(i,entries.length?create(entries):null)
   }
   const mesh=cache.get(i)
   if(mesh){
    mesh.visible=i*60<=s+260
    mesh.castShadow=i*60<s+68
    for(const arm of mesh.children){
     const event=sim.throws?.find(e=>e.s===arm.userData.s+3)
     const age=event?sim.t-event.at:0
     const follow=Math.sin(Math.min(1,Math.max(0,age)/.68)**.65*Math.PI)
     arm.rotation.z=arm.userData.d*follow*1.48
     arm.rotation.x=.45*follow
    }
   }
  }
 }
}
