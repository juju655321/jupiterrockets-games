// Projectors share shell coordinates with the depth-tested glow pass.
const mounts=[[.852,-2.026],[.891,-2.155],[.763,-2.151],[.823,-2.267]]
const low=[.73,-2.026]
export const rallyMount=(series,j)=>!series&&(j===1||j===3)?low:mounts[series]||mounts[0]
