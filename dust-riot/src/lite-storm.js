import {stormField} from './storm.js'

// A small animated texture over the distant portion of the depth queue.
// Nearby track, hazards and the player's buggy are drawn on top of the bank.
export function liteStorm(ctx){
 let tile,pen,frame,last
 const w=192,h=108
 const fade=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 return (storm,W,H)=>{
  if(!tile){
   tile=document.createElement('canvas')
   tile.width=w;tile.height=h;pen=tile.getContext('2d')
   frame=pen.createImageData(w,h)
  }
  if(last===storm){ctx.drawImage(tile,0,0,W,H);return}
  last=storm
  const {age,direction,strength}=storm,noise=stormField(),data=frame.data
  const mix=Math.min(1,3.3*strength)
  const sample=(x,y)=>noise[((y&255)<<8)+(x&255)]/255
  for(let y=0,k=0;y<h;y++){
   const v=y/h
   for(let x=0;x<w;x++,k+=4){
    const u=(x/w-.5)*direction
    const roll=sample(256*u-age*42,2*y-age*12)
    const scatter=sample(202*u-age*93,4*y+roll*54+age*17)
    const dust=roll*.63+scatter*.37
    const light=.38+dust*.68-v*.43
    const edge=age-1.09-1.7*u-Math.abs(v-.47)*.66+(dust-.5)*1.1
    data[k]=149+98*light;data[k+1]=87+116*light;data[k+2]=43+102*light
    data[k+3]=(213+40*dust)*mix*fade((edge+.69)/1.30)*fade((7.12-edge)/1.55)
   }
  }
  pen.putImageData(frame,0,0)
  ctx.drawImage(tile,0,0,W,H)
 }
}
