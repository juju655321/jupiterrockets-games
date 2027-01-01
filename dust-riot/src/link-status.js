// Only the selected ICE pair identifies the route actually used. Never
// display candidates, host addresses, the room key or the full report.
export function routeName(report){
 let pair
 for(const r of report.values()){
  if(r.type==='transport'&&r.selectedCandidatePairId){
   pair=report.get(r.selectedCandidatePairId)
   if(pair)break
  }
  if(r.type==='candidate-pair'&&r.nominated&&r.state==='succeeded')pair=r
 }
 if(!pair)return 'WebRTC'
 const a=report.get(pair.localCandidateId)?.candidateType
 const b=report.get(pair.remoteCandidateId)?.candidateType
 if(a==='relay'||b==='relay')return 'TURN relay'
 if(a==='host'&&b==='host')return 'Direct · host pair'
 return a&&b?'Direct · WebRTC':'WebRTC'
}

export async function checkRoute(link){
 if(!link.conn)return 'Local tab'
 try{return routeName(await link.conn.peerConnection.getStats())}
 catch{return 'WebRTC'}
}
