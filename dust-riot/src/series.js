// A race uses one class. Slot 0 through 4 retains the same handling role
// in each class, including seeded bot choices and rematches.
export const seriesNames=['Originals','Dune Beetles','Apex','Raid']
export const finishes=[
 ['Riveted steel  ·  Twin recovery hooks','Slotted guards  ·  Cyan plate','Chrome armor  ·  Quad lamps','Twin stripes  ·  Alloy sliders','Rear spoiler  ·  Steel skid plate'],
 ['Mirror chrome  ·  Blue coils','Obsidian  ·  Red coils','Brushed silver  ·  Gold coils','Copper  ·  Black trim','Midnight blue  ·  Ivory graphics'],
 ['Champagne bronze  ·  Gold coils','Black carbon  ·  Blue coils','Polished chrome  ·  Red coils','Scarlet  ·  Gold coils','Pearl white  ·  Ultraviolet coils'],
 ['Gunmetal  ·  Roof cargo and spare','Emerald  ·  Electric rally prototype','White and blue  ·  No. 09','Crimson  ·  Lightweight sprint coupe','Ice white  ·  Electric rally prototype']
]
export const factoryCoils=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]]
export const classId=n=>Number.isInteger(n)&&n>=0&&n<seriesNames.length?n:0
export const carKey=(group,j)=>group*5+j
const variants=[
 [['Quicksilver','Obsidian','Striker','Copperhead','Nightfall'],[0xcfdde8,0x252834,0xb6b8bc,0xd5783b,0x3b5888],-2,1,.5],
 [['Aurum','Carbon','Mercury','Scarlet','Pearl'],[0xcc955b,0x2e3235,0xcaced8,0xd62319,0xedece5],3,-.5,-.3],
 [['Ranger','Circuit','Atlas','Sprint','Glacier'],[0x665f59,0x32c854,0xf3f4ff,0xe1241c,0xdef6ff],1,.4,.1]
]
export function makeGrid(originals){
 return [originals,...variants.map(([names,colors,speed,pickup,bite])=>originals.map((m,i)=>({
  ...m,name:names[i],color:colors[i],top:m.top+speed,acc:m.acc+pickup,grip:m.grip+bite
 })))]
}
