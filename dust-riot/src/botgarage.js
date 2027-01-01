// Unlocks are earned only from armor restored by 42. Snapshot the equipment
// when the starting grid is created, so leveling up never alters a swing.
export const modules42=[
 {id:'speed',name:'High-speed servos',part:'01',at:24,base:1,boost:1.3,detail:'Crawl and swing 30% faster'},
 {id:'recharge',name:'Spare cell',part:'02',at:60,base:15,boost:10,detail:'Recharge in 10 seconds instead of 15'},
 {id:'armor',name:'Power wrist',part:'03',at:108,base:4,boost:6,detail:'Restore up to 6 armor per strike, up from 4'}
]
const key='dust-riot-42-modules-v1'
export function botGarage(store){
 let restored=0,off=new Set(),persistent=true
 try{
  store??=globalThis.localStorage
  const data=JSON.parse(store.getItem(key)||'{}')
  if(Number.isSafeInteger(data?.restored)&&data.restored>0)restored=data.restored
  if(Array.isArray(data?.off))off=new Set(modules42.filter(m=>m.at<=restored&&data.off.includes(m.id)).map(m=>m.id))
 }catch{persistent=false}
 function save(){
  try{store.setItem(key,JSON.stringify({restored,off:[...off]}));persistent=true}
  catch{persistent=false}
 }
 const active=m=>restored>=m.at&&!off.has(m.id)
 return {
  get restored(){return restored},
  get persistent(){return persistent},
  get next(){return modules42.find(m=>restored<m.at)},
  config(){return Object.fromEntries(modules42.map(m=>[m.id,active(m)?m.boost:m.base]))},
  active,
  toggle(id){
   const m=modules42.find(m=>m.id===id)
   if(!m||restored<m.at)return false
   if(active(m))off.add(id);else off.delete(id)
   save();return true
  },
  credit(amount){
   if(!Number.isSafeInteger(amount)||amount<=0)return []
   const before=restored
   restored=Math.min(Number.MAX_SAFE_INTEGER,restored+amount)
   save()
   return modules42.filter(m=>before<m.at&&m.at<=restored)
  }
 }
}

export function garageMenu(garage,$,show,back){
 const {restored,next}=garage
 const remaining=next?next.at-restored:0
 const hint=next?remaining+' more to unlock '+next.name:'All three upgrades unlocked'
 show(`<div id="botGarage">
  <h3><em></em>42’s workshop</h3>
  <div class="workProgress"><strong>${restored}</strong><span>Armor restored<br><small>${hint}</small></span></div>
  <div class="unlockTrack"><div style="width:${Math.min(100,100*restored/108)}%"></div></div>
  <p>42 earns one point per armor restored. New parts fit automatically for the next race. Tap any unlocked part to switch it on or off.</p>
  ${modules42.map(m=>`<button id="fit42-${m.id}" class="module42" ${restored<m.at?'disabled':'aria-pressed="'+garage.active(m)+'"'}>
   <i>${m.part}</i><span>${m.name}<small>${m.detail}</small></span>
   <b>${restored<m.at?m.at+' pts':garage.active(m)?'Fitted':'Fit'}</b>
  </button>`).join('')}
  <p id="botSave">${garage.persistent?'Saved in this browser':'Session only · Browser storage unavailable'}</p>
  <button id="back42" class="big primary">Back to race</button></div>`,back)
 for(const m of modules42){
  const btn=$('fit42-'+m.id)
  btn.onclick=()=>{
   if(!garage.toggle(m.id))return
   btn.setAttribute('aria-pressed',String(garage.active(m)))
   btn.querySelector('b').textContent=garage.active(m)?'Fitted':'Fit'
   if(!garage.persistent)$('botSave').textContent='Session only · Browser storage unavailable'
  }
 }
 $('back42').onclick=back
 $(modules42.some(m=>m.at<=restored)?'fit42-speed':'back42').focus()
}
