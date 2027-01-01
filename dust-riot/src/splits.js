import {LENGTH} from './physics.js'
// Compare elapsed times at the same fixed course markers. A short run can
// still earn a checkpoint record, but never counts as a full stage time.
const km=LENGTH/1000, cache=new Map()
function get(model){
 const key='dr-solo-km-v1-'+model
 if(cache.has(key))return cache.get(key)
 let saved
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 const best=Array.from({length:km},(_,i)=>Number.isFinite(saved?.[i])&&saved[i]>0?saved[i]:null)
 const record={key,best};cache.set(key,record);return record
}
export const stagePB=model=>get(model).best[km-1]
export function splits(model){
 const {key,best}=get(model)
 let next=0,latest=null,improved=0
 return {
  get improved(){return improved},
  get latest(){return latest},
  update(s,t){
   while(next<km&&s>=(next+1)*1000&&t>0){
    const old=best[next],record=!old||t<old
    if(record){
     if(old)improved++
     best[next]=t
     try{localStorage.setItem(key,JSON.stringify(best))}catch{}
    }
    latest={km:++next,at:t,delta:old?t-old:null,record}
   }
  }
 }
}
