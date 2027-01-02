import {nightMarkers} from './night.js'
import {liteStorm} from './lite-storm.js'
import {path,width,height,LENGTH,clamp} from './physics.js'

const {sin,PI}=Math
const random=i=>{const seed=sin(i*47.938)*3857.12;return seed-Math.floor(seed)}
export function liteNight(c,point){
 const stars=Array.from({length:360},(_,i)=>[random(i),random(i+412),.4+random(i+920)])
 const markers=nightMarkers(LENGTH).flatMap(([s,d,n])=>Array.from({length:n},(_,i)=>{
  const z=s+i*.91,x=path(z)+d*(width(z)+.5+.37*i)
  return {drum:true,s:z,x,y:height(x,z),seed:3.85*sin(x*17.3+z*.8)}
 })).sort((a,b)=>a.s-b.s)
 function glow(x,y,r,color,middle){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(.4,middle);g.addColorStop(1,middle.slice(0,7)+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function sky(W,H,F,horizon,turn){
  const g=c.createLinearGradient(0,0,0,Math.max(1,horizon))
  g.addColorStop(0,'#050d21');g.addColorStop(.62,'#152740');g.addColorStop(1,'#45617e')
  c.fillStyle=g;c.fillRect(0,0,W,H)
  c.save()
  for(const [x,y,k] of stars){
   c.fillStyle=k>1.2?'#d3eeffa9':'#98bbe567'
   c.fillRect(((x-turn*F/W)%1+1)%1*W,horizon-y*H,k,k)
  }
  const u=W*.5-F*(.205+turn),v=horizon-F*.206,r=F*.032
  glow(u,v,r*7,'#c5eaff99','#8ac1ff22')
  c.fillStyle='#e3f3ff';c.beginPath();c.arc(u,v,r,0,PI*2);c.fill()
  c.restore()
 }
 // Keep lamps in the same depth queue as the road, cars and rolling storm.
 function add(list,near,far){
  for(const item of markers){
   if(item.s>far)break
   if(item.s>=near)list.push(item)
  }
 }
 function drum(o,t,distance,W,H){
  const pos=point(o.x,o.y,o.s)
  if(!pos)return
  const [u,v,k]=pos
  if(u<-4*k||u>W+4*k||v<-k||v>H+6*k)return
  t+=o.seed
  const flicker=.89+.07*sin(t*17)+.04*sin(t*27)
  c.save();c.translate(u,v);c.scale(k,k)
  c.globalAlpha*=clamp((156-distance)/71,0,1)
  c.save();c.scale(1,.24)
  glow(0,-.3,4.4*flicker,'#ffb146dd','#ff691952')
  c.restore()
  c.fillStyle='#221822';c.fillRect(-.34,-1.05,.68,1.08)
  c.fillStyle='#90503e'
  for(const h of [.12,.36,.71,1.03])c.fillRect(-.36,-h,.72,.04)
  c.fillStyle='#ffbf5f'
  for(let i=-2;i<=2;i++)c.fillRect(i*.124-.024,-.93,.044,.044)
  glow(0,-1.34,2.82*flicker,'#ff9c2cc9','#ff4d094a')
  for(let i=0;i<7;i++){
   const x=(i-3)*.095,h=flicker*(1.3-.25*Math.abs(i-3)+.37*sin(i*5+t*13))
   const dx=.21*sin(t*7+i)+.25*h
   c.beginPath();c.moveTo(x-.13,-1.03)
   c.quadraticCurveTo(x-.23,-1.37,x+dx,-1.05-h)
   c.quadraticCurveTo(x+.15,-1.48,x+.14,-1.03)
   c.fillStyle=i%2?'#ff8b18dc':'#ffda4dda';c.fill()
  }
  glow(0,-1.28,.72,'#fffbe6','#fff8acbc')
  for(let i=0;i<9;i++){
   const age=(t+5+i*.387)%1
   c.fillStyle=i%2?'#ffab55':'#ffe496'
   c.fillRect(.86*age*age+.36*sin(i+age*4),-1.22-2.7*age,.024,.078*(1-age))
  }
  c.restore()
 }
 // Tint a low-resolution copy once per frame. Keep the original alpha so
 // the bank still rolls across the sky and stops short of the foreground.
 let tile,ctx,stormLayer,last
 function bank(storm,W,H){
  if(!tile){
   tile=document.createElement('canvas');tile.width=192;tile.height=108
   ctx=tile.getContext('2d');stormLayer=liteStorm(ctx)
  }
  if(last!==storm){
   last=storm
   ctx.clearRect(0,0,192,108);stormLayer(storm,192,108)
   ctx.globalCompositeOperation='source-atop'
   ctx.fillStyle='#06234bcb';ctx.fillRect(0,0,192,108)
   ctx.globalCompositeOperation='source-over'
  }
  c.drawImage(tile,0,0,W,H)
 }
 function profileGlow(){
  glow(2,-1.12,1.15,'#fffef5','#fff6ca61')
  glow(-1.84,-1.17,.79,'#ffad81','#ff140565')
 }
 return {sky,add,drum,bank,profileGlow}
}
