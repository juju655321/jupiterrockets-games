// All distances in metres, t is host simulation time in seconds. A long set,
// oblique breakers and a smaller cross swell move the edge up the beach.
export function swash(s,t){
 return 7+3.55*Math.sin(s*.013-t*.74+.6*Math.sin(s*.021+t*.22))+
  1.36*Math.sin(s*.047+t*1.09+1.1)+.64*Math.cos(s*.103-t*1.63)+.37*Math.sin(s*.28+t*1.52)
}
export const waterY=(s,t)=>-.055*swash(s,t)
export const tideGLSL=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`
const smooth=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x))
// Tire footprint straddles the wash before the body reaches it.
export function beachGrip(q,s,t){
 const edge=swash(s,t),wet=smooth((q+6)/7),depth=.055*Math.max(0,q-edge)
 const wash=smooth((q-edge+1)/3.6),deep=smooth(depth/.48)
 return {depth,wet,wash,drag:.12*(1-wet)+.24*wash+.79*deep,grip:.77+.36*wet-.32*wash-.36*deep}
}
