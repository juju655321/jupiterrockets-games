import {litePilot} from './litepilot.js'
import {fallback} from './fallback.js'
import optics from './optics.json' with {type:'json'}

// Keep the same moving course, traffic and repair simulation on software
// renderers. The transparent pose sheets were baked from 42 and Atlas.
export function repairLite(host,stage){
 const road=fallback(host,false),ctx=host.firstElementChild.getContext('2d'),s=stage.state
 const atlas={}
 for(const name of Object.keys(optics)){
  const img=atlas[name]=new Image()
  img.src=name+'.webp?v=17'
 }
 // The same Atlas and 42 rigs rendered in advance. Each crawl and
 // blow is sampled from live progress, so recall stops it immediately.
 // Frame 0 is standby. Each approach is followed by 8 hammer poses.
 // The last seven frames (89–95) cover the completion gesture.
 const approaches=[1,35,62],strikes=[27,54,81]
 const sheets=[]
 let lastPose=0
 function crewView(p){
  if(!sheets.length)for(let i=0;i<8;i++){
   const img=new Image();img.src='crawl-'+i+'.webp?v=17';sheets.push(img)
  }
  const n=s.idx,blink=s.time%1.4,lit=blink<.14||blink>.24&&blink<.35
  let frame=0
  if(s.deployed){
   if(s.done&&s.cheer>.05)frame=89+Math.floor(s.time*11)%7
   else if(s.done)frame=95
   else if(s.moving)frame=approaches[n]+Math.floor(s.travel*(strikes[n]-approaches[n]))
   else frame=strikes[n]+(s.hit>.02?1+Math.round(s.hit*6):lit?0:1)
  }
  if(!sheets[Math.floor(frame/12)]?.naturalWidth)frame=lastPose
  const img=sheets[Math.floor(frame/12)]
  if(!img?.naturalWidth)return
  lastPose=frame
  const W=innerWidth,H=innerHeight
  const h=Math.min(Math.max(H,W*9/16),W*1.22),w=h*16/9
  const ox=(W-w)*.5,oy=H-h+Math.sin(p.s*.47)*H*.003
  ctx.save();ctx.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.height/H,0,0)
  ctx.drawImage(img,frame%3*864,Math.floor(frame%12/3)*486,864,486,ox,oy,w,h)
  ctx.restore()
 }
 const pilot=litePilot(host,s)
 const traffic=stage.sim.list.slice(1)
 let prev=null,fade=1
 function draw(sim,p,dt){
  const eyes=s.mode==='eyes',driving=s.mode==='drive'
  road.draw({...sim,test:true,list:driving?sim.list:traffic},p,dt,driving?0:4)
  if(pilot()){prev=null;return}
  if(s.crew){s.marks=[];prev=null;crewView(p);return}
  if(driving){s.marks=[];prev=null;return}
  const key=(eyes?'visor':'unit')+s.idx
  const img=atlas[key],W=innerWidth,H=innerHeight
  const screenH=Math.max(H,W*9/16),w=screenH*16/9
  const ox=(W-w)*.5-(eyes?s.turn*W*.1:0)
  const oy=(H-screenH)*.5+Math.sin(p.s*.47)*H*.003+(eyes?s.look*H*.9:0)
  s.marks=optics[key].map(([x,y,z])=>[(ox+w*x*.01)*100/W,(oy+screenH*y*.01)*100/H,z])
  if(s.look>.985)return
  ctx.save()
  ctx.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.height/H,0,0)
  if(!img.naturalWidth){
   ctx.fillStyle='#101820';ctx.fillRect(W*.34,H*.4,W*.32,46)
   ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='18px sans-serif'
   ctx.fillText('Loading mechanic…',W/2,H*.4+29);ctx.restore();return
  }
  const frame=Math.round(s.hit*5)
  if(prev!==key){fade=0;prev=key}
  fade=Math.min(1,fade+dt*9)
  ctx.drawImage(img,frame%2*800,Math.floor(frame/2)*450,800,450,ox,oy+H*(1-fade)*.028,w,screenH)
  for(const [i,[u,v]] of s.marks.entries()){
   if(s.fix[i]===3){
    ctx.fillStyle='#0a211d';ctx.strokeStyle='#57f6c8';ctx.lineWidth=2
    ctx.beginPath();ctx.arc(u*W/100,v*H/100,12,0,Math.PI*2);ctx.fill();ctx.stroke()
    ctx.fillStyle='#57f6c8';ctx.textAlign='center';ctx.font='bold 16px sans-serif';ctx.fillText('✓',u*W/100,v*H/100+6)
   }
  }
  ctx.restore()
 }
 return {draw,replay:road.reset,reset:road.reset}
}
