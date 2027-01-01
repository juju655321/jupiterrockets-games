// Slots are shared by all four chassis series, including AI and friend rooms.
const mounts=['twin','heavy','rocket','twin','heavy']
export const weapon=model=>mounts[model]||'twin'
export const ROCKET_TIME=.32
export const capacity=a=>weapon(a.model)==='rocket'?1:36
export function tier(a){
 if(weapon(a.model)==='rocket')return 1
 return a.mgLevel>=3&&a.fury>0?3:a.mgLevel>=2?2:1
}
export function reload(a){
 if(weapon(a.model)==='rocket')return a.fury>0?2.2:3.2
 return tier(a)===1?1.65:1.15
}
const twin=[0,.108,.073,.038],heavy=[0,.173,.108,.05]
export function discharge(a){
 const level=tier(a)
 a.round++
 if(level<3)a.ammo--
 a.shot=a.ammo?(weapon(a.model)==='heavy'?heavy:twin)[level]:reload(a)
}
export function collectFury(a){
 a.fury=8
 a.ram=0
 if(weapon(a.model)==='rocket'){
  // Speed up the current reload too, without replacing an in-flight shot.
  a.shot=Math.min(a.shot,reload(a))
  return
 }
 a.mgLevel=Math.min(3,a.mgLevel+1)
 a.shot=0
 a.ammo=capacity(a)
}
export function gunDamage(a){
 const level=tier(a)
 const amount=weapon(a.model)==='heavy'?[0,11,13,15]:[0,7,9,11]
 return amount[level]*(a.bot?.7:1)
}
