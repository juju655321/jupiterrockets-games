// One current sample per seat. The browser that owns "host" runs the race.
// The code lets friends join. Each browser retains a separate write token.
const ttl=45000, interval=84, maxBytes=46*1024
const json=(data,status=200)=>Response.json(data,{status,headers:{
 'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'
}})
const error=(reason,status=400)=>json({error:reason},status)

async function parse(req){
 if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||'')||
    Number(req.headers.get('Content-Length'))>maxBytes||!req.body)return null
 const reader=req.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
 let n=0,body=''
 try{
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   n+=value.byteLength
   if(n>maxBytes){reader.cancel().catch(()=>{});return null}
   body+=decoder.decode(value,{stream:true})
  }
  return JSON.parse(body+decoder.decode())
 }catch{return null}
}

async function exchange(req,db){
 if(req.method!=='POST')return error('invalid',405)
 if(req.headers.get('Sec-Fetch-Site')==='cross-site')return error('denied',403)
 const body=await parse(req)
 if(!body)return error('invalid')
 const {code,id,token,create=false,leave=false,data}=body
 const host=id==='host'
 if(typeof code!=='string'||!/^[A-Z0-9]{6}$/.test(code)||
    typeof id!=='string'||!host&&!/^[A-Z0-9]{16}$/.test(id)||
    typeof token!=='string'||!/^([0-9a-f]{32})$/.test(token)||
    typeof create!=='boolean'||typeof leave!=='boolean'||create&&(!host||leave))return error('invalid')
 const now=Date.now(),cut=now-ttl
 const q=(sql,...args)=>db.prepare(sql).bind(...args)
 if(leave){
  const result=await q(`DELETE FROM race_link WHERE code=? AND (?='host' OR seat=?)
   AND EXISTS(SELECT 1 FROM race_link WHERE code=? AND seat=? AND secret=?)`,
   code,id,id,code,id,token).run()
  return result.meta.changes?json({peers:[]}):error('denied',403)
 }
 if(!data||typeof data!=='object'||Array.isArray(data))return error('invalid')
 const payload=JSON.stringify(data)
 if(new TextEncoder().encode(payload).length>(host?44:1)*1024)return error('invalid',413)

 const batch=[]
 // Expired messages are never served. Bound opportunistic garbage collection
 // so a room creation cannot force a scan of the complete history.
 if(create||Math.random()<.02)batch.push(q(`DELETE FROM race_link WHERE rowid IN
   (SELECT rowid FROM race_link WHERE stamp<=? ORDER BY stamp LIMIT 128)`,cut))
 if(create)batch.push(q(`DELETE FROM race_link WHERE code=? AND NOT EXISTS
   (SELECT 1 FROM race_link WHERE code=? AND seat='host' AND stamp>?)`,code,code,cut))
 // Capacity, host presence and credential checks run in the same transaction
 // as the write. Renewals cannot be blocked by a full grid.
 const live="EXISTS (SELECT 1 FROM race_link WHERE code=? AND seat='host' AND stamp>?)"
 const own="EXISTS (SELECT 1 FROM race_link WHERE code=? AND seat=? AND secret=? AND stamp>?)"
 batch.push(
  q(`INSERT INTO race_link(code,seat,secret,stamp,payload)
     SELECT ?,?,?,?,? WHERE (?=1 OR ${live})
     AND (?='host' OR EXISTS (SELECT 1 FROM race_link WHERE code=? AND seat=? AND stamp>?)
       OR (SELECT count(*) FROM race_link WHERE code=? AND stamp>?)<10)
     ON CONFLICT(code,seat) DO UPDATE SET
      secret=excluded.secret,stamp=excluded.stamp,payload=excluded.payload
     WHERE race_link.stamp<=? OR (race_link.secret=excluded.secret AND race_link.stamp<=?)`,
     code,id,token,now,payload,+create,code,cut,id,code,id,cut,code,cut,cut,now-interval),
  q(`SELECT ${live} AS live, ${own} AS own,
     EXISTS (SELECT 1 FROM race_link WHERE code=? AND seat=? AND stamp>?) AS occupied`,
     code,cut,code,id,token,cut,code,id,cut),
  q(`SELECT seat AS id,payload,stamp FROM race_link WHERE code=? AND stamp>?
     AND ${host?"seat!='host'":"seat='host'"} AND ${own} ORDER BY rowid`,code,cut,code,id,token,cut)
 )
 const [write,status,read]=(await db.batch(batch)).slice(-3)
 const flags=status.results[0]
 if(!flags.live)return error('missing',404)
 if(!flags.occupied)return error('full',409)
 if(!flags.own)return error(create?'taken':'denied',create?409:403)
 if(!write.meta.changes)return error('rate',429)
 return json({peers:read.results.map(({id,payload,stamp})=>({id,data:JSON.parse(payload),age:Math.max(0,now-stamp)}))})
}

export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname
  const page=path==='/'||path==='/index.html'?'index':path==='/repair'||path==='/repair.html'?'repair':null
  if(page&&typeof html!=='undefined')return new Response(request.method==='HEAD'?null:html[page],{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'}})
  if(path!=='/api/room')
   return env.ASSETS?env.ASSETS.fetch(request):new Response('Not found',{status:404})
  try{return await exchange(request,env.DB)}
  catch{return error('unavailable',503)}
 }
}
