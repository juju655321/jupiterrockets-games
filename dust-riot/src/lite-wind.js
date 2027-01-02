// Draw in the regular road depth queue so a passing buggy hides debris.
export function liteWind(c,point){
 return o=>{
  const pt=point(o.x,o.y,o.s)
  if(!pt)return
  const [u,v,k]=pt
  if(k>250||u< -k*6||u>c.canvas.width+6*k)return
  const {kind,spin,w,h,base}=o
  c.save()
  c.globalAlpha*=o.alpha
  c.translate(u,v)
  if(kind==='dust'){
   c.scale(w*k,h*k)
   const g=c.createRadialGradient(0,0,.015,0,0,.5)
   g.addColorStop(0,'#ffe3bc');g.addColorStop(.42,'#eeb268aa');g.addColorStop(1,'#d88d3e00')
   c.fillStyle=g
   c.fillRect(-.5,-.5,1,1)
   c.translate(.13*Math.cos(base),.17*Math.sin(base));c.scale(.7,.87)
   c.fillRect(-.5,-.5,1,1)
  }else{
   if(kind!=='tape'){
    c.fillStyle='#34190f55'
    c.beginPath();c.ellipse(0,(o.y-base)*k,w*k,.25*w*k,0,0,Math.PI*2);c.fill()
   }
   c.rotate(kind==='tape'?.45*Math.sin(spin):spin)
   if(kind==='brush'){
    const r=w*k
    c.lineWidth=Math.min(1.9,.68+r*.018)
    for(let m=0;m<2;m++){
     c.strokeStyle=m?'#916036':'#4c2915'
     c.beginPath()
     for(let i=m;i<34;i+=2){
      const a=i*1.85,dx=r*Math.cos(a),dy=r*Math.sin(a)
      c.moveTo(.17*dx,.17*dy);c.lineTo(.64*dx-.21*dy,.64*dy+.21*dx)
      c.lineTo(dx,dy);c.lineTo(.83*dx-.28*dy,.83*dy+.28*dx)
     }
     c.stroke()
    }
   }else{
    c.fillStyle=kind==='can'?'#605249':'#d66819'
    c.fillRect(-w*k*.5,-h*k*.5,w*k,h*k)
    if(kind==='can'){c.fillStyle='#d5ac77';c.fillRect(-w*k*.5,-h*k*.5,w*k,h*k*.21)}
   }
  }
  c.restore()
 }
}
