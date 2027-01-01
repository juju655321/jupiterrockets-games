// Air-cooled desert special. Surface stations describe height, body seam and
// shoulder radius along the wheelbase. Both the trim and the windows are
// parametrized on this shell so that they track each curve at grazing angles.
import * as T from 'three'
const {PI,sin,cos,sqrt,abs,min,max}=Math
const stations=[
 [-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],
 [-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],
 [-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],
 [.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],
 [1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],
 [1.53,1.256,1.072,.563]]
function station(z,k){
 let i=0
 while(i<stations.length-2&&stations[i+1][0]<z)i++
 const a=stations[i],b=stations[i+1],p=stations[i-1]||a,n=stations[i+2]||b
 const l=b[0]-a[0],u=max(0,min(1,(z-a[0])/l))
 const m=(b[k]-p[k])/(b[0]-p[0]),t=(n[k]-a[k])/(n[0]-a[0])
 return a[k]+(b[k]-a[k])*u*u*(3-2*u)+l*u*(1-u)*(m*(1-u)-t*u)
}
function surface(n,m,point){
 const p=[],index=[],uv=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  p.push(...point(i/n,j/m));uv.push(i/n,j/m)
  const k=j*(n+1)+i
  if(j&&i)index.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 return g
}
function side(d,z,v,e=0){
 const y=station(z,2),w=station(z,3)
 const x=v>0?w*(1-.112*v)*sqrt(max(0,1-v**5)):w*(1+.13*v**3)
 return [d*(x+e),y+v*(v>0?station(z,1)-y:.746),z]
}
function crown(z,u,e=0){
 const v=cos(u*PI/2),y=station(z,2)
 return [Math.sign(u)*station(z,3)*(1-.112*v)*sqrt(max(0,1-v**5)),y+(station(z,1)-y)*v+e,z]
}
function seq(n,f){return Array.from({length:n+1},(_,i)=>f(i/n))}
function line(k,c,r,points,n=6){
 const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 k.put(new T.TubeGeometry(path,n,r,6,false),c,0,0,0)
}
function oval(k,c,x,y,z,w,h,l,rx=0){
 k.put(new T.SphereGeometry(1,18,10).scale(w,h,l),c,x,y,z,rx)
}
function ring(k,c,x,y,z,w,h,r,rx=0){
 const g=new T.TorusGeometry(w,r,6,32).scale(1,h/w,1)
 k.put(g,c,x,y,z,rx)
}
const steel=0xc0bab2,polish=0xe2e1de,rubber=0x0e1013,graphite=0x232528,gun=0x494847
const finishes=[0xced5dc,0x10131a,0xa4a7ac,0xd96b24,0x132950]
const accent=[0x00b7ff,0xff2520,0xffcb00,0xffbc4c,0xffefcf]
const numbers=['526','71','13','27','88']
export function beetle(j,{kit,metal,paint,lacquer,nickel,bulb,glass}){
 const root=new T.Group(),shell=kit(),trim=kit(),frame=kit(),seal=kit(),glazing=kit(),lit=kit()
 const body=finishes[j],stripe=accent[j],dark=j===1||j===4,axle=j===1||j===3?1.37:1.327
 const sheet=(k,c,n,m,fn)=>k.put(surface(n,m,fn),c,0,0,0)
 sheet(shell,body,32,54,(u,v)=>crown(-1.84+3.37*v,2*u-1))
 // Recessed glass with a continuous polished surround and rubber bedding.
 function pane(f,n,m){
  sheet(glazing,0x18242f,n,m,f)
  for(const edge of [t=>f(t,0),t=>f(t,1),t=>f(0,t),t=>f(1,t)]){
   const pts=seq(12,edge)
   line(frame,rubber,.016,pts,12)
   line(trim,j===1?gun:steel,.007,pts.map(([x,y,z])=>[x*1.01,y+.011,z*1.007]),12)
  }
 }
 for(const r of [-1,1]){
  const rear=r>0
  pane((u,v)=>{
   const a=2*u-1,b=2*v-1
   const z=rear?1.164+.191*b*(1-.23*a**6)-.077*a*a:-.578+.171*b*(1-.14*a**8)+.108*a*a
   return crown(z,a*(rear?.367:.418)*(1-.068*b**6),.014)
  },24,10)
 }
 for(let i=-16;i<=16;i++){
  const t=i/16
  line(frame,rubber,.009,seq(4,v=>crown(1.391-.063*t*t+.095*v,t*.37,.009)),4)
 }
 line(trim,steel,.009,seq(14,t=>crown(-1.836+1.03*t,0,.007)),18)
 frame.box(rubber,0,.606,-.071,1.08,.347,2.95)
 frame.box(graphite,0,.993,.012,1.02,.477,2.87)
 trim.box(gun,0,.419,-.12,.91,.053,2.86)
 // Door graphics are drawn at full resolution on the curved door skin.
 // The curved cowl folds onto the skid plate, enclosing the nose.
 sheet(shell,body,20,6,(u,v)=>{
  const x=2*u-1
  return [x*(.253+.112*v),.908-.068*v+.036*(1-x*x),-1.843+.048*x*x-.026*v]
 })
 frame.box(rubber,0,.869,-1.691,.73,.154,.281)
 trim.bar(steel,.057,[0,.993,-1.828],[0,.996,-1.86],24)
 frame.bar(rubber,.047,[0,.996,-1.859],[0,.998,-1.863],24)
 trim.bar(polish,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8)
 sheet(shell,body,18,5,(u,v)=>{
  const q=crown(1.53,2*u-1)
  return [q[0],q[1]*(1-v)+v*1.083,1.527]
 })
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.fillStyle=dark?'#f7ebd5':'#10151b'
 ctx.translate(519,256);ctx.transform(1,-.035,-.09,1,0,0)
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 484px Title, sans-serif'
 ctx.fillText(numbers[j],0,13,972)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const decal=new T.MeshStandardMaterial({map,side:T.DoubleSide,alphaTest:.47,roughness:.41,metalness:.31})
 for(const d of [-1,1]){
  sheet(shell,body,40,10,(u,v)=>{
   const z=-1.84+3.37*u,t=min(1,max(0,(abs(z)-.61)/.48))
   const p=side(d,z,-v*(1-.74*t))
   p[0]-=d*t*v*.116
   return p
  })
  // Tucked underbody preserves the polished rocker and dark wheel wells.
  frame.box(graphite,d*.548,.773,-.126,.065,.504,2.456)
  line(frame,graphite,.022,seq(10,t=>side(d,-.587+1.15*t,-.97,.003)),11)
  line(trim,steel,.009,seq(10,t=>side(d,-.587+1.15*t,-.915,.003)),11)
  if(j===2||j===3||j===4)for(let k=0;k<4;k++){
   const h=.054*k
   line(frame,rubber,.021,seq(5,t=>side(d,.409+h+(.338-h)*t,-.083-1.66*h,.024)),7)
   line(trim,gun,.008,seq(5,t=>side(d,.409+h+(.338-h)*t,-.055-1.66*h,.025)),7)
  }
  // Fixed rear quarter glass and opening door window.
  pane((u,v)=>{
   const w=.045*(2*v-1)**6
   const z=-.675+.882*u+(.319*v+w)*(1-u)-w*u
   return side(d,z,.064+.768*v-.025*(2*u-1)**8*(2*v-1),.013)
  },16,9)
  pane((u,v)=>{
   const w=.067*(2*v-1)**6
   const z=.276+.698*u+(.048*v+w)*(1-u)-(.212*v*v+w)*u
   return side(d,z,.069+.734*v-.07*u*u*v,.013)
  },16,9)
  // Tapered stripes wrap into the rear haunch.
  const slash=(c,start,len,lo,hi,thick,e)=>sheet(seal,c,24,2,(u,v)=>
   side(d,start+len*u,lo+(hi-lo)*u+thick*(v-.5)*(.2+.8*u),e))
  slash(dark?0xbec3bf:rubber,-.61,1.42,-.895,-.122,.29,.006)
  slash(stripe,-.62,1.465,-.94,-.31,.067,.009)
  slash(dark?gun:graphite,-.448,1.221,-.944,-.458,.086,.006)
  const number=new T.Mesh(surface(14,7,(u,v)=>side(d,-.21-d*(u-.5)*.63,-.525+v*.453,.012)),decal)
  number.receiveShadow=true;root.add(number)
  for(const z of [-.66,.236])line(frame,0x17151a,.006,seq(9,t=>side(d,z,-.964*t,.012)),9)
  line(trim,dark?gun:steel,.009,seq(22,t=>side(d,-1.35+2.537*t,0,.005)),22)
  trim.bar(polish,.018,side(d,.067,-.102,.034),side(d,.19,-.102,.04))
  trim.bar(steel,.014,side(d,-.51,.122),[.945*d,1.464,-.527])
  oval(trim,body,.971*d,1.48,-.527,.078,.061,.043)
  oval(glazing,0x728a92,.971*d,1.48,-.494,.066,.051,.012)
  trim.bar(steel,.043,[d*.73,.512,-.757],[d*.73,.512,.757],12)
  for(const r of [-1,1]){
   // Free-standing swept mudguards, cupped over the suspension bump stops.
   const fender=(u,v)=>{
    const a=(u-.5)*2.52
    const spread=.455+.523*v-.083*(2*u-1)**4
    return [d*spread,.665+(.646-.082*v**4-.055*(1-v)**4)*cos(a),r*(axle+.628*sin(a))]
   }
   sheet(shell,body,26,10,fender)
   line(trim,dark?gun:steel,.012,seq(26,t=>fender(t,1)),26)
   sheet(seal,rubber,21,5,(u,v)=>{
    const p=fender(u,v)
    p[1]-=.021
    return p
   })
   line(trim,gun,.014,seq(18,t=>fender(t,.993)).map(([x,y,z])=>[x,y-.017,z]),18)
   line(frame,rubber,.023,seq(26,t=>fender(t,.02)),26)
   for(const u of [0,1])line(trim,gun,.014,seq(10,t=>fender(u,t)),10)
   trim.bar(gun,.032,[d*.5,.785,r*axle],[d*.62,r<0?1.073:1.178,r*(axle+.119)])
  }
  // Sunken projector, segmented white halo and chrome bucket.
  const x=.737*d
  oval(frame,rubber,x,1.015,-1.718,.14,.133,.158)
  oval(shell,body,x,1.045,-1.802,.193,.193,.193)
  oval(trim,polish,x,1.05,-1.916,.181,.181,.094,.18)
  oval(glazing,0x15171e,x,1.057,-1.955,.153,.153,.071,.18)
  ring(trim,steel,x,1.051,-1.98,.165,.165,.013,.18)
  ring(lit,0xfff8e1,x,1.064,-2.001,.122,.122,.012,.18)
  lit.bar(0xfffaef,.009,[x-.096,1.07,-2.028],[x+.096,1.07,-2.028])
  // Flush vertical tail lamps.
  oval(frame,rubber,x,1.017,1.722,.129,.126,.154,-.45)
  oval(shell,body,x,1.037,1.806,.141,.182,.149,-.45)
  oval(frame,0x380405,x,1.059,1.948,.103,.166,.046,-.45)
  ring(lit,0xff1708,x,1.077,1.987,.072,.117,.012,-.45)
  ring(lit,0xff7144,x,1.08,1.991,.073,.117,.004,-.45)
 }
 // Bent front impact hoop, recessed skid plate vents and fasteners.
 trim.box(0x87827a,0,.68,-1.871,.962,.418,.065,-.59)
 for(let i=-2;i<=2;i++){
  frame.bar(rubber,.045,[i*.152,.727,-1.942],[i*.152,.762,-2.001],14)
  trim.bar(steel,.012,[i*.152,.586,-1.837],[i*.152,.586,-1.886],6)
 }
 line(trim,steel,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20)
 for(const d of [-1,1])line(trim,steel,.034,[[d*.413,.472,-1.314],[d*.448,.497,-1.759],[d*.474,.813,-2.01],[d*.46,1.005,-2.01]],13)
 // Rear-mounted flat-four. The fan housing, filters, headers and guards are
 // independent assemblies so their silhouettes read through the open cage.
 frame.box(graphite,0,.79,1.467,.94,.56,.22)
 trim.box(0x746f66,0,.632,1.607,.614,.396,.263)
 for(let i=-5;i<=5;i++)trim.box(steel,i*.047,.632,1.751,.012,.305,.042)
 const hub=(k,c,r,z,d,n=24)=>k.bar(c,r,[0,.99,z],[0,.99,z+d],n)
 hub(trim,gun,.284,1.47,.236)
 hub(frame,rubber,.257,1.694,.018)
 ring(trim,polish,0,.99,1.71,.27,.27,.014)
 for(let i=0;i<13;i++){
  const a=2*PI*i/13
  trim.box(i%3?0x9e9589:steel,.157*cos(a),.99+.157*sin(a),1.725,.19,.018,.055,.61,0,a+.165)
 }
 hub(trim,0x858078,.094,1.705,.077)
 hub(frame,graphite,.068,1.776,.011)
 hub(trim,polish,.041,1.78,.03,8)
 for(const d of [-1,1]){
  const x=d*.389
  // Fin stacks and retaining lugs on the reduction box and rear brace.
  for(let i=0;i<4;i++){
   const a=PI*(i+.5)/4
   trim.bar(polish,.013,[d*.269*sin(a),.99+.269*cos(a),1.707],[d*.269*sin(a),.99+.269*cos(a),1.734],6)
  }
  for(let i=0;i<2;i++){
   const xo=x+d*.038*i
   line(frame,0x141214,.013,[[xo,.698,1.731],[d*.501,.812,1.668],[d*.509,1.036,1.535],[d*.291,1.091+.025*i,1.511]],10)
  }
  for(let i=0;i<5;i++)trim.box(0x988b7e,.077*d,.427+i*.037,1.748,.138,.012,.088)
  trim.box(0x595554,x,.731,1.595,.226,.245,.22)
  for(let i=0;i<6;i++)trim.box(steel,x,.624+i*.041,1.606,.262,.013,.236)
  frame.bar(rubber,.104,[x,1.034,1.564],[x,1.211,1.564],16)
  for(let i=0;i<16;i++){
   const a=i*PI/8,m=x+.102*sin(a),z=1.564+.102*cos(a)
   trim.bar(0x787064,.008,[m,1.039,z],[m,1.215,z],5)
  }
  for(const y of [1.038,1.215])trim.bar(polish,.115,[x,y,1.564],[x,y+.021,1.564],18)
  for(let i=0;i<2;i++){
   const c=d*(.427-.114*i)
   line(trim,i?0xa17f58:0x977861,.04,[[c,.661,1.523],[c,.48,1.715],[c*.39,.453+.083*i,1.85],[c*.37,.645+.081*i,1.861],[x,.79,1.702],[x,.917,1.65]],22)
  }
  trim.bar(0x73695e,.098,[x,.938,1.532],[d*.377,.937,1.877],20)
  ring(trim,polish,d*.377,.937,1.877,.092,.092,.012)
  frame.bar(rubber,.084,[d*.377,.937,1.86],[d*.377,.937,1.881],20)
  line(trim,steel,.034,[[d*.565,.795,1.345],[d*.531,.684,1.7],[d*.391,.463,1.941],[d*.27,.441,1.958],[0,.441,1.954]],13)
  trim.bar(steel,.035,[d*.48,.503,1.341],[d*.34,.442,1.944])
  line(trim,polish,.028,[[d*.475,.588,1.822],[d*.362,.767,1.913],[d*.281,.79,1.925],[0,.79,1.932]],12)
  trim.bar(gun,.023,[d*.32,.791,1.925],[d*.359,.44,1.944])
  for(let i=0;i<3;i++)trim.bar(steel,.013,[d*.44,.505+i*.11,1.681],[d*.44,.515+i*.11,1.71],6)
 }
 for(const [part,mat] of [[shell,j===0?nickel:lacquer],[trim,metal],[frame,paint],[seal,lacquer],[glazing,glass],[lit,bulb]]){
  const obj=part.finish(mat)
  obj.castShadow=part!==lit&&part!==seal
  root.add(obj)
 }
 return root
}
