import {damperColors} from './paint.js'
// Each buggy has a separate odometer. Count completed runs and eliminations,
// never previews or restarts. Keep the same equipment for everyone online.
export const kits=[
 {name:'Stock',meters:0,absorb:0,loss:0,grip:0},
 {name:'Sport',meters:3000,absorb:.25,loss:.10,grip:.04},
 {name:'Long travel',meters:12000,absorb:.50,loss:.20,grip:.08}
]
export function level(m){return m>=kits[2].meters?2:m>=kits[1].meters?1:0}
export function setup(model,defaultCoil=model){
 const key='dr-suspension-v1-'+model
 let data
 try{data=JSON.parse(localStorage.getItem(key))}catch{}
 let meters=Number.isSafeInteger(data?.meters)&&data.meters>=0?data.meters:0
 let fitted=Number.isInteger(data?.fitted)&&data.fitted>=0&&data.fitted<=level(meters)?data.fitted:level(meters)
 let paint=Number.isInteger(data?.paint)&&damperColors[data.paint]?data.paint:defaultCoil
 function save(){try{localStorage.setItem(key,JSON.stringify({meters,fitted,paint}))}catch{}}
 return {
  get meters(){return meters},get fitted(){return fitted},get unlocked(){return level(meters)},
  get paint(){return paint},
  finish(i){if(Number.isInteger(i)&&damperColors[i]){paint=i;save()}},
  fit(i){if(!kits[i]||!Number.isInteger(i)||i>level(meters))return false;fitted=i;save();return true},
  record(distance){
   const old=level(meters)
   meters+=Number.isFinite(distance)?Math.max(0,Math.floor(distance)):0
   const up=level(meters)>old
   if(up)fitted=level(meters)
   save()
   return up
  }
 }
}
