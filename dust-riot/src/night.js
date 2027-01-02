// Roadside drums share one placement list across WebGL and the Lite view.
// Stagger singles and pairs and leave the checkpoint gantries clear.
export function nightMarkers(length){
 const groups=[]
 for(let i=0,s=12;s<length;i++,s+=18+Math.round(3*Math.cos(i*1.39))){
  if(Math.abs(s-Math.round(s/1000)*1000)<10)continue
  groups.push([s,i%2?-1:1,i%4===0?2:1])
  if(i%5===1)groups.push([s,i%2?1:-1,1])
 }
 for(let s=1000;s<=length;s+=1000)for(let d of [-1,1])groups.push([s-4,d,2])
 return groups.sort((a,b)=>a[0]-b[0])
}
