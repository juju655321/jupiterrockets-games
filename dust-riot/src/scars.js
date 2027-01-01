import * as T from 'three'

// Local chassis-space damage. Three channels encode soot, exposed steel
// and cracks. The same mask wraps around the sloping deck and side skins.
let mask
function impacts(){
 if(mask)return mask
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const c=canvas.getContext('2d')
 let seed=794
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 c.fillStyle='#000';c.fillRect(0,0,1024,1024)
 c.globalCompositeOperation='lighter'
 for(let i=0;i<64;i++){
  const cx=rand()*1024,cy=rand()*1024
  for(let j=0;j<3;j++){
   const x=cx+rand()*55,y=cy+rand()*47,r=3+rand()*4.7
   const g=c.createRadialGradient(x,y,0,x,y,5*r)
   g.addColorStop(0,'#ff0000');g.addColorStop(.18,'#ff0000')
   g.addColorStop(.206,'#481100');g.addColorStop(.238,'#460000')
   g.addColorStop(1,'#000')
   c.fillStyle=g;c.fillRect(x-r*5,y-r*5,r*10,r*10)
   c.strokeStyle='#00c400';c.lineWidth=2
   c.beginPath();c.arc(x,y,r*1.15,1.13,2.97);c.stroke()
   for(let l=0;l<8;l++){
    c.strokeStyle='#00a300';c.lineWidth=rand()*2+.8;c.beginPath()
    const a=rand()*6.28,rad=r+rand()*8
    c.moveTo(x+rad*Math.cos(a),y+rad*Math.sin(a))
    c.lineTo(x+(rad+5)*Math.cos(a),y+(rad+3)*Math.sin(a));c.stroke()
   }
  }
  if(i%2)for(let j=0;j<8;j++){
   c.strokeStyle='#005e00';c.lineWidth=rand()*3+.65;c.beginPath()
   const x=cx+rand()*40,y=cy+rand()*26,l=19+rand()*98
   c.moveTo(x,y);c.lineTo(x+l*.3,y-7);c.lineTo(x+l,y-l*.23-1);c.stroke()
  }
 }
 for(let y of [110,368,638,890])for(let x of [105,376,623,911]){
  const cx=x+rand()*47,cy=y+rand()*68
  for(let j=0;j<12;j++){
   let a=j*Math.PI/6
   const len=5+rand()*17
   c.beginPath();c.moveTo(cx,cy)
   c.strokeStyle='#0000a7';c.lineWidth=rand()+1
   for(let k=1;k<6;k++){
    a+=(rand()-.5)*.25
    c.lineTo(cx+k*len*Math.cos(a),cy+k*len*Math.sin(a))
   }
   c.stroke()
  }
  for(let k=0;k<5;k++){
   c.beginPath();c.arc(cx,cy,5+k*6,k*.84,k*.84+1+rand()*2);c.stroke()
  }
 }
 mask=new T.CanvasTexture(canvas)
 mask.wrapS=mask.wrapT=T.RepeatWrapping
 return mask
}

// One shared shader for each original finish. The stage belongs to the
// material variant, never to the shared paint or a different driver's car.
const finishes=new WeakMap()
function stages(base,glass,lights){
 if(finishes.has(base))return finishes.get(base)
 const slots=[base],map=impacts()
 for(let i=1;i<=3;i++){
  const m=base.clone()
  m.customProgramCacheKey=()=>base.customProgramCacheKey()+'-impact-2-'+glass+'-'+lights
  m.onBeforeCompile=(shader,renderer)=>{
   base.onBeforeCompile(shader,renderer)
   shader.uniforms.scarMap={value:map}
   shader.uniforms.stage={value:i}
   shader.vertexShader='varying vec3 scarPoint; uniform float stage;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    scarPoint=position;
    float fold=smoothstep(.68,1.52,position.z)*smoothstep(.12,.81,-position.x)*smoothstep(.76,1.22,position.y);
    transformed+=vec3(.053,-.092,-.098)*fold*max(0.,stage-1.);
   `)
   shader.fragmentShader='varying vec3 scarPoint; uniform float stage; uniform sampler2D scarMap;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 pHit=scarPoint;
    float reach=smoothstep(.03,.38,stage*.49-.16-pHit.x*.45+.1*pHit.z);
    vec2 uvHit=vec2(pHit.x+pHit.z*.56,pHit.y-pHit.z*.39)*.353;
    vec3 scar=texture2D(scarMap,uvHit).rgb;
    float burn=clamp(.89-length((pHit-vec3(-.52,1.18,1.62))*vec3(.81,1.14,.89)),0.,1.);
    burn*=.47*stage;
    float pit=smoothstep(.54,.92,scar.r)*reach;
    float soot=clamp((scar.r*.8+.058*stage)*reach+burn,0.,.94);
    outgoingLight=mix(outgoingLight,vec3(.012,.009,.008),soot);
    outgoingLight=mix(outgoingLight,vec3(.54,.455,.34),scar.g*reach);
    outgoingLight=mix(outgoingLight,vec3(.003,.002,.001),pit);
    ${glass?'outgoingLight+=vec3(.72,.8,.82)*scar.b*max(0.,stage-1.)*reach;':''}
    ${lights?'if(stage>1.5 && pHit.x<-.045 && pHit.z>.48)outgoingLight=vec3(.026,.004,.002);':''}
    #include <opaque_fragment>
   `)
  }
  slots.push(m)
 }
 finishes.set(base,slots);return slots
}

let peeled
function loosePanel(kit){
 if(peeled)return peeled.clone()
 const k=kit(),steel=0xa7a098
 // Folded lips, sheared lower edge and exposed steel under the top coat.
 const ribs=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]]
 const face=(a,b,c,d,color)=>{
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3))
  geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
  k.put(geo,color,0,0,0)
 }
 let prev
 for(let i=0;i<ribs.length;i++){
  const [x,y,z]=ribs[i],row=[[x,y+.06,z-.021],[x,y+.044,z],[x+(i===4?.042:0),y-.031,z],[x,y-.049,z-.012]]
  if(prev)for(let j=0;j<3;j++)face(prev[j],row[j],row[j+1],prev[j+1],j===1?(i===4?0x794327:0x474c4e):steel)
  if(i<4)k.bar(steel,.014,[x,y,z],[x,y,z+.016],6)
  if(i===1||i===2)k.bar(0xdea33c,.008,[x+.082,y+.029,z+.003],[x+.038,y-.027,z+.006])
  prev=row
 }
 k.bar(0x605d5b,.035,[.009,.012,-.168],[.009,.012,.03],9)
 peeled=k.finish(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.51,roughness:.41}))
 peeled.castShadow=true;peeled.name='Torn armor'
 return peeled.clone()
}
export function scars(shell,series,j,kit,glass,bulb){
 const parts=[]
 for(const node of shell.children){
  if(!node.isMesh||node.material.map)continue
  parts.push({node,slots:stages(node.material,node.material===glass,node.material===bulb)})
 }
 const flap=loosePanel(kit)
 const [x,y,z]=series===1?[-.304,.776,1.927]:series===2?[-.31,.736,1.942]:series===3?[j===0?-.565:-.375,.83,j===0?2.273:1.973]:[-.306,.689,1.817]
 flap.position.set(x,y,z)
 shell.add(flap);flap.visible=false
 let last=0
 return function update(hp,clock,speed){
  const level=hp<=26?3:hp<=53?2:hp<=80?1:0
  if(level!==last){
   for(let i=0;i<parts.length;i++)parts[i].node.material=parts[i].slots[level]
   flap.visible=level>=2
   last=level
  }
  if(flap.visible){
   const shake=.037*Math.sin(clock*18)+.059*Math.min(1,speed/37)*Math.sin(clock*33)
   flap.rotation.set(-.16+shake,.24+shake,level===3?.92+shake:.26+shake)
  }
 }
}
