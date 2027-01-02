import {clamp,height,path} from './physics.js'
import {swash} from './tide.js'

const {abs,cos,sin,floor,max}=Math
const fade=x=>{const a=clamp(x,0,1);return a*a*(3-2*a)}
// Station and race clock alone determine the gust. Replays, guests and
// Lite drivers see the same rolling debris regardless of their frame rate.
export function crosswind(s,t,beach,emit){
 const first=max(0,floor((s-36)/62))
 for(let j=first;j<=first+3;j++){
  const station=28+j*62+9*sin(j*14.8),range=station-s
  if(range>146||range< -24)continue
  const visible=fade((146-range)/52)*fade((range+24)/14)
  const direction=beach||sin(.58*j+1)>0?1:-1
  const velocity=direction*(9.8+2.2*cos(j*7.42))
  const wind=t*velocity+1.25*sin(t*1.83+j)+j*13.17
  for(let k=0;k<20;k++){
   // Dry brush, dented cans and strips of torn race tape tumble in a
   // broken line with a rolling bank of dust and faster ground streamers.
   const seed=39.3*j+k*12.83
   const kind=k<2?'brush':k<4?'can':k<9?'tape':'dust'
   const low=k>=14
   const drift=-10+wind*(low?1.56:kind==='tape'?1.17:1)+k*20.14+4.6*sin(seed+1)
   const q=drift-48*floor((drift+24)/48)
   const z=station+9*sin(seed*7.35)+1.15*sin(seed+t*2.14)
   const edge=beach?swash(z,t):26
   const alpha=visible*fade((23-abs(q))/6)*fade((edge-q)/(kind==='dust'?5:1.5))
   if(alpha<=.002)continue
   const x=path(z)+q,ground=height(x,z)
   const bob=abs(sin(seed+drift*.74))
   const spin=seed-drift*1.83
   if(kind==='dust'){
    const a=low?.29:.5
    emit(kind,x,ground+(low?.10:.42+.41*bob),z,alpha*a,seed,
      (low?12:9.6)+2*sin(seed+t),low?.46:2.5+1.1*bob,seed+t*direction*.68)
   }else if(kind==='brush'){
    const r=.51+.13*cos(seed*5.1)
    emit(kind,x,ground+r*.91+bob*bob*.28,z,alpha,spin,r,r,ground)
   }else if(kind==='can'){
    emit(kind,x,ground+.14+.32*bob,z,alpha,spin*2.72,.14,.3,ground)
   }else{
    emit(kind,x,ground+.14+(1.35+.42*sin(seed))*bob*bob,z,alpha,spin*.48,.33+.12*cos(seed),.074,ground)
   }
  }
 }
}
