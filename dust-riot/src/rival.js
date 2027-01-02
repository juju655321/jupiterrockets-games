// Follow a rival's real render group. This changes only the lens. Vehicle
// input, sounds, repair awards and the driver's HUD stay on their own seat.
export function rivalView($,room,touch=()=>false){
 const toggle=$('rivalCam'),info=$('rivalInfo'),name=$('rivalName'),stats=$('rivalState')
 let seat=-1,until=0,previous=-1
 const clear=()=>{
  seat=-1;until=0
  info.hidden=true
  toggle.textContent=touch()?'Rival cam':'Rival cam · T'
  toggle.setAttribute('aria-pressed','false')
 }
 function reset(){
  clear();toggle.hidden=true;previous=-1
 }
 const eligible=(a,p)=>a&&a!==p&&!a.bot&&!a.done&&!a.out&&!a.reboot
 function switchView(sim,p){
  if(seat!==-1){clear();return}
  const rivals=sim.list.filter(a=>eligible(a,p))
  const working=rivals.filter(a=>sim.services[a.i].active)
  const pool=working.length?working:rivals
  const target=pool.find(a=>a.i>previous)||pool[0]
  if(!target)return
  previous=seat=target.i
  until=sim.t+12
  name.textContent=target.name+'  /  '+room.routeFor(seat)
  toggle.textContent=touch()?'Back to car':'Back to car · T'
  toggle.setAttribute('aria-pressed','true')
 }
 const panel=['Left intake','Nose','Right intake']
 function draw(sim,p,world,dt,clean){
  const rival=sim.list[seat]
  if(clean||p.done||p.out||p.reboot||sim.t<0){reset();return false}
  if(seat!==-1&&(!eligible(rival,p)||sim.t>=until))clear()
  toggle.hidden=!sim.list.some(a=>eligible(a,p))
  if(seat===-1)return false
  const s=sim.services[seat],worst=s.damage.indexOf(Math.max(...s.damage))
  const detail=s.active?'42 · '+panel[s.panel]+' · '+s.hits+'/9':s.damage[worst]>=24?panel[worst]+' lost':s.cooldown?'42 charging':'42 ready'
  const line=Math.round(rival.hp)+' ARMOR   /   '+detail
  if(stats.textContent!==line)stats.textContent=line
  info.hidden=false
  const focus=s.active?s.panel:worst
  const offset=(focus-1)*.34
  const dist=Math.max(s.active?4.15:6.65,(s.active?3.55:5.1)*innerHeight/innerWidth)
  world.draw(sim,rival,dt,2,{angle:Math.PI-offset-.12,elev:s.active?.58:.4,dist,crew:true})
  return true
 }
 return {switchView,reset,draw}
}
