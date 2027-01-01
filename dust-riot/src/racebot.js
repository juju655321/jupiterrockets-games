import * as T from 'three'
import {repairBot,hoodHeight} from './repairbot.js'
import {plate} from './plate.js'
import {points} from './rover.js'
import {clamp} from './physics.js'

// Keep 42 and the three vents in the moving suspension frame. Only the
// selected Atlas gets this module, so the other nine rigs stay untouched.
export function raceBot(){
 const local=new T.Group(),bot=repairBot(),pads=points.map((_,i)=>plate(i))
 local.name='Atlas repair deck'
 local.add(bot.group,...pads.map(a=>a.part))
 const stops=[[-.13,-.34],...points.map(([x,z])=>[x-.038,z+.36])]
 let flashes=[]
 function attach(group){
  const shell=group.children[0]
  // Clear the hood for the pilot. The cradle and its recoiling gun are
  // siblings, and must move together without changing their shared meshes.
  const base=shell.getObjectByName('Hood cradle')
  const gun=shell.getObjectByName('Siege launcher'),pivot=gun?.parent
  flashes=gun?.children.filter(o=>o.material?.blending===T.AdditiveBlending)||[]
  if(base&&pivot){
   base.position.set(0,.434,.62)
   pivot.position.set(0,2.1,.62)
  }
  shell.add(local)
  local.visible=false
 }
 function update(service,p){
  local.visible=service.active&&!p.out&&!p.done&&!p.reboot
  if(!local.visible)return
  const {panel,elapsed,travel,hit,hits}=service
  const [x,z]=stops[panel],[tx,tz]=stops[panel+1]
  const dx=tx-x,dz=tz-z,u=travel*travel*(3-2*travel)
  const px=x+dx*u,pz=z+dz*u
  bot.group.position.set(px,hoodHeight(px,pz),pz)
  bot.update(elapsed,hit,false,travel<1?1:0,0,{progress:travel,dx,dz})
  for(let i=0;i<pads.length;i++)pads[i].update(elapsed,clamp(hits-3*i,0,3),i===panel)
 }
 // A forward-facing windshield view leaves the racing line above the hood.
 // Pull the lens back on deployment, then slide with 42 on narrow screens.
 function view(cam,aim,aspect,elapsed){
  // The lens sits under the muzzle. The full chase flash intersects the
  // lens here. Keep the actual point light and the rocket exhaust instead.
  for(const flash of flashes)flash.visible=false
  const narrow=clamp((1.32-aspect)/.9,0,1)
  const start=1-clamp(elapsed/.72,0,1)
  const x=bot.group.position.x*(.06+.94*narrow)+.10*(1-narrow)
  cam.position.set(x,1.78+.04*start,-.25-.18*start)
  aim.set(x,cam.position.y-2.74+.64*start,cam.position.z-10)
  local.localToWorld(cam.position)
  local.localToWorld(aim)
  cam.fov=69+20*narrow+5*start
 }
 return {attach,detach(){local.removeFromParent();flashes=[]},update,view}
}
