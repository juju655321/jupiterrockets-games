// Chassis coordinates in metres. The front pair seats on each bonnet;
// the centre cassette follows the same angled plane towards the grille.
// Tail = outer x/y/z, centre y/z, width and height multipliers.
const classic=[.521,.772,1.877,.688,1.892,1.33,.68]
const bug=[.353,.624,1.952,.63,1.963,1.01,.79]
const coupe=[.545,1.012,1.95,.842,1.952,1.4,.65]
const electric=[.521,.958,2.062,.937,2.065,1.39,.91]
const cab=[.57,.816,1.963,.665,1.982,1.61,.79]
function profile(size,y,z,angle,roof,tail){
 const c=Math.cos(angle),s=Math.sin(angle)
 const py=y-size*(c*1.123-s*1.48)
 const pz=z+size*(s*1.123+c*1.48)
 const nose=[0,y-size*(.021*c+.279*s),z+size*(.021*s-.279*c)]
 const points=[[-.448*size,y,z],nose,[.448*size,y,z]]
 return {size,offset:[0,py,pz],angle,points,roof,tail}
}
const buggy=profile(.78,1.109,-1.421,.061,2.36,classic)
const sprint=profile(.78,1.041,-1.421,.199,2.21,classic)
const beetle=profile(.69,1.354,-1.423,.222,2.48,bug)
const apex=profile(.815,1.115,-1.501,.143,2.1,coupe)
const ev=profile(.86,1.326,-1.506,.088,2.273,electric)
const raid=profile(.93,1.217,-1.48,.021,2.168,cab)
const cargo=profile(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695])
const atlas=profile(1,1.123,-1.48,0,2.1,cab)
export function deck(series=3,model=2){
 if(series===0)return model===1||model===3?sprint:buggy
 if(series===1)return beetle
 if(series===2)return apex
 return [cargo,ev,atlas,raid,ev][model]
}
