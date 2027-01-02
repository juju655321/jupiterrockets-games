// Shed pixel work quickly under sustained pressure. Require several seconds
// of headroom before stepping back up. Never change the CSS or input scale.
export function frameBudget(){
 let level=0,frames=0,elapsed=0,fast=0
 const scales=[1,.84,.7,.59,.53]
 function reset(){level=frames=elapsed=fast=0}
 function sample(dt){
  if(!(dt>.001))return scales[level]
  elapsed+=Math.min(.1,dt)
  frames++
  if(frames>=8){
   const mean=elapsed/frames
   if(mean>.031){
    level=Math.min(scales.length-1,level+(mean>.06?2:1))
    fast=0
   }else{
    fast=mean<.019?fast+elapsed:0
    if(fast>4){level=Math.max(0,level-1);fast=0}
   }
   frames=elapsed=0
  }
  return scales[level]
 }
 return {reset,sample}
}

// Auto can run on software WebGL. Watch real frame gaps, not the capped
// physics delta. Ignore isolated shader stalls and backgrounded tabs.
export function slowRenderer(){
 let severe=0,slow=0
 return (ms,active)=>{
  severe=active&&ms>250?severe+1:0
  slow=active&&ms>105?slow+1:0
  return severe>=4||slow>=22
 }
}
