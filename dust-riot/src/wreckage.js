// Weathered metal and leather use the same wear atlas as the shoulder rails.
// Everything here goes into the section's indexed mesh, with no scene nodes
// or per-frame work per bike, spoke, engine fin or piece of scrap.
import {height} from './physics.js'

const {sin,cos,PI}=Math
const iron=0x35363a,deep=0x131419,steel=0x747677,chrome=0xcedae1
const rust=0x934828,leather=0x442a23,ivory=0xead7a4,amber=0xff9429
const coats=[0xc64221,0x447f80,0xe5a327,0x882927,0x697653,0xbab3a4]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
function unit(v){
 const l=Math.hypot(...v)
 return v.map(t=>t/l)
}

function shop(b,x,y,z,yaw,lean=0){
 const c=cos(yaw),s=sin(yaw)
 // The game uses positive course distance along negative world Z.
 const h=(u,w)=>height(x+c*u+s*w,-z+s*u-c*w)
 const slope=a=>Math.max(-.55,Math.min(.55,a))
 const dz=slope((h(0,1)-h(0,-1))*.5)
 const dx=slope(h(.5,0)-h(-.5,0))
 function point([u,v,w]){
  const a=u+v*lean
  return [x+c*a+s*w,y+v+dx*a+dz*w,z-s*a+c*w]
 }
 function plate(a,d,e,f,col,low=.74,high=1){
  b.panel(point(a),point(d),point(e),point(f),col,low,high)
 }
 function box(u,v,w,sx,sy,sz,col,shear=0){
  const side=(i,j,k)=>[u+i*sx*.5+shear*j*.5,v+j*sy*.5,w+k*sz*.5]
  const a=side(-1,-1,1),d=side(1,-1,1),e=side(1,-1,-1),f=side(-1,-1,-1)
  const A=side(-1,1,1),D=side(1,1,1),E=side(1,1,-1),F=side(-1,1,-1)
  plate(a,d,D,A,col);plate(d,e,E,D,col);plate(e,f,F,E,col);plate(f,a,A,F,col)
  plate(A,D,E,F,col,1.19,1.19);plate(f,e,d,a,col,.43,.43)
 }
 // Turn a sequence of radius profiles around an arbitrary axis. The two
 // endpoint rings can also form a hollow pipe or annular tire sidewall.
 function lathe(start,axis,profile,n){
  const dir=unit(axis),r=unit(cross(dir,Math.abs(dir[1])>.9?[1,0,0]:[0,1,0])),q=cross(dir,r)
  const rings=profile.map(([d,radius,col,gain=1])=>{
   const ring=[]
   for(let i=0;i<n;i++){
    const a=i*2*PI/n
    const p=start.map((o,j)=>o+dir[j]*d+radius*(r[j]*cos(a)+q[j]*sin(a)))
    ring.push(b.pt(...point(p),col,gain))
   }
   return ring
  })
  function band(a,d){
   for(let i=0;i<n;i++){
    const j=(i+1)%n
    b.quad(a[i],a[j],d[j],d[i])
   }
  }
  for(let i=1;i<rings.length;i++)band(rings[i-1],rings[i])
  return {seal(){
   for(let i=1;i<n-1;i++){
    const a=rings[0],d=rings.at(-1)
    b.tri(a[0],a[i+1],a[i]);b.tri(d[0],d[i],d[i+1])
   }
  },close(){band(rings.at(-1),rings[0])}}
 }
 function bar(a,d,size,col,n=4,caps=false){
  const v=d.map((t,i)=>t-a[i])
  const tube=lathe(a,v,[[0,size,col,.77],[Math.hypot(...v),size,col,1.12]],n)
  if(caps)tube.seal()
 }
 function tire(center,axis,R,half,n=12){
  lathe(center,axis,[
   [-half,R*.51,steel],[-half,R*.85,deep],[-half*.66,R,iron,.65],
   [half*.66,R,iron,.66],[half,R*.85,deep],[half,R*.51,steel]
  ],n).close()
 }
 return {bar,box,plate,lathe,tire}
}

export function bike(b,x,y,z,facing,seed){
 const {bar,box,plate,lathe,tire}=shop(b,x,y-.032,z,facing,seed%2?.115:-.12)
 const paint=coats[seed%coats.length],fork=seed%3===1?chrome:steel
 const lift=seed%3*.09
 for(const d of [-1,1]){
  const w=d===1?1.06:-.92,R=d===1?.424:.463,half=d===1?.119:.176
  tire([0,R,w],[1,0,0],R,half)
  bar([-.222,R,w],[.222,R,w],.093,steel,7,true)
  for(let i=0;i<3;i++){
   const a=i*PI/3,v=sin(a)*R*.55,l=cos(a)*R*.55
   bar([0,R-v,w-l],[0,R+v,w+l],.027,chrome)
  }
  // Staggered broken chevrons on the tread.
  for(let i=0;i<12;i++){
   const t=i*PI/6
   const tread=(u,a)=>[u*half,R+sin(t+a)*R*1.014,w+cos(t+a)*R*1.014]
   plate(tread(-.68,-.13),tread(.68,-.03),tread(.68,.14),tread(-.68,.04),0x494440)
  }
  // Dented, short mudguards
  for(let i=0;i<4;i++){
   const t=.83+i*.37
   const f=(u,a)=>[u*half*1.1,R+sin(t+a)*(R+.052),w+cos(t+a)*(R+.052)]
   plate(f(-1,0),f(1,0),f(1,.37),f(-1,.37),d===1?iron:paint)
  }
 }
 for(const d of [-1,1]){
  const u=d*.164
  bar([d*.18,.46,-.92],[u,.36,.31],.048,iron)
  bar([d*.18,.46,-.92],[u,.82,-.41],.044,chrome)
  bar([u,.36,.31],[u,1.04,.55],.057,iron)
  bar([u,1.04,.55],[u,.82,-.41],.047,paint)
  bar([u,.82,-.41],[u,.36,-.16],.036,iron)
  bar([u,.421,1.06],[u,.83,.812],.061,paint,6)
  bar([u,.83,.812],[u,1.25,.56],.039,fork,6)
  bar([u,1.25,.56],[.42*d,1.48+lift,.36],.031,chrome)
  bar([.42*d,1.48+lift,.36],[.605*d,1.46+lift,.275],.04,deep,5,true)
  bar([.42*d,1.48+lift,.36],[.49*d,1.64+lift,.39],.016,chrome)
  box(.49*d,1.65+lift,.39,.133,.075,.036,steel)
  // Split high pipes, black bores and bright cut tips.
  const a=[d*.25,.53,.13],e=[d*.286,.32,-.25]
  bar(a,e,.066,rust,6)
  const end=[d*.292,.57+lift,-1.26]
  bar(e,end,.068,steel,7)
  lathe(end,[0,.25+lift,-1],[
   [-.51,.09,iron],[-.09,.107,iron],[-.03,.107,chrome],[0,.091,chrome],[.001,.073,deep],[-.1,.065,deep]
  ],7)
  box(d*.275,.305,-.01,.21,.053,.123,iron)
 }
 bar([-.36,.36,-.22],[-.48,-.04,-.44],.027,steel)
 box(0,.41,-.03,.43,.32,.52,iron)
 // Finned cylinders and primary drive cover
 for(const d of [-1,1]){
  bar([0,.42,0],[0,.765,.243*d],.153,deep,6,true)
  for(let k=0;k<4;k++){
   const v=.555+.058*k,w=d*(.096+.047*k),col=k===3?chrome:steel
   plate([-.185,v,w+.094],[.185,v,w+.094],[.185,v,w-.094],[-.185,v,w-.094],col)
   for(const u of [-.185,.185])plate([u,v-.019,w-.094],[u,v-.019,w+.094],[u,v,w+.094],[u,v,w-.094],col)
  }
 }
 bar([-.25,.439,-.06],[.25,.439,-.06],.154,steel,8,true)
 box(0,.847,-.482,.406,.115,.556,leather)
 bar([-.192,.849,-.72],[.192,.849,-.72],.096,deep,5,true)
 lathe([0,.996,0],[0,.16,1],[[-.28,.075,iron],[-.04,.215,paint],[.29,.237,paint],[.49,.12,paint]],8).seal()
 box(0,1.24,.199,.075,.037,.32,ivory)
 bar([-.22,1.198,.575],[.22,1.198,.575],.047,iron)
 lathe([0,1.139,.72],[0,0,1],[
  [-.09,.095,iron],[.096,.166,iron],[.119,.166,chrome],[.127,.128,0xffbf49,2],[.151,.076,0xffefc1,4]
 ],9).seal()
 box(0,.962,-1.125,.196,.077,.085,0xe43617)
 if(seed%2){
  // Strapped leather panniers
  for(const d of [-1,1]){
   box(d*.283,.755,-.782,.184,.24,.369,leather)
   box(d*.283,.815,-.782,.201,.066,.391,iron)
   box(d*.383,.771,-.782,.012,.072,.059,amber)
  }
 }
}

export function wreckage(b,x,y,z,facing,seed){
 const {bar,box,plate,lathe,tire}=shop(b,x,y,z,facing)
 let state=(seed+1)^0x48cef
 const rand=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
 const finish=coats[seed%coats.length]
 if(seed%3===0){
  // A coupe shell down to the axles, missing doors and one wheel.
  box(0,.194,0,2.96,.38,1.24,rust)
  box(-.944,.48,0,1.16,.245,1.3,finish,-.11)
  box(1.057,.445,0,.78,.221,1.32,iron,.065)
  box(.25,1.035,0,1.26,.084,1.1,finish)
  for(const d of [-1,1]){
   bar([-.89,.53,d*.618],[-.335,1.026,d*.526],.068,iron)
   bar([1.023,.523,d*.614],[.807,1.025,d*.526],.077,rust)
   bar([.32,.28,d*.573],[.314,1.035,d*.526],.047,iron)
   bar([-.98,.518,d*.616],[1.19,.525,d*.616],.037,steel)
   tire([-1,.17,d*.64],[0,0,1],.358,.117,9)
  }
  bar([-1.6,.228,-.76],[-1.57,.312,.752],.086,steel)
  tire([1.078,.108,.857],[0,1,.163],.365,.112,9)
 }else if(seed%3===1){
  // Buckled fuel drums with contrasting belly bands, rolled casing and pallet.
  for(let i=0;i<3;i++){
   const col=i===0?finish:rust
   const axis=i===2?[.936,.129,.18]:[rand()*.47-.16,1,rand()*.31-.13]
   lathe(i===2?[.293,.22,.26]:[-1+i*.807,-.148,-.123],axis,[
    [0,.315,iron],[.252,.31,col],[.281,.334,steel],[.329,.31,col],
    [.604,.299,col],[.671,.331,ivory],[.834,.292,col],[.92,.315,iron]
   ],9).seal()
  }
  for(let i=0;i<4;i++)box(-.973,.033,.485+i*.156,1.215,.122,.127,leather)
  tire([.21,.122,-.678],[0,1,.31],.413,.121,10)
 }else{
  // Crooked radiator frame and stripped armored nose.
  box(-.235,.378,.056,1.641,.78,.552,iron,.21)
  for(let i=0;i<12;i++)box(-.91+.124*i,.416,.35,.057,.625,.077,i%3?steel:rust,.16)
  box(-.132,.851,.101,1.751,.195,.711,finish)
  for(const d of [-1,1]){
   bar([-.137+d*.598,.815,.415],[-.137+d*.598,.815,.482],.144,deep,8,true)
   bar([1+d*.167,.275,.12],[1+d*.25,1.328+.317*d,-.13],.077,rust,6)
  }
  tire([1.05,.134,.213],[0,1,.316],.436,.146,10)
  tire([1.097,.406,.057],[0,1,.212],.419,.129,10)
 }
 // Curled scraps and bent lengths of reinforcing bar around the footprint.
 for(let i=0;i<8;i++){
  const u=rand()*2.9-1.45,w=(i%2?1:-1)*(.6+rand()*.51),h=.12+rand()*.27
  plate([u,-.073,w],[u+.28,-.05,w+.18],[u+.381,h,w+.044],[u-.12,h*.47,w-.18],i%2?steel:rust)
  if(i%3===0)bar([u-.26,.02,w+.135],[u+.181,h,w-.073],.04,iron)
 }
}
