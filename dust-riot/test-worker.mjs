import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from './worker/index.js'

const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync(new URL('./drizzle/0000_link.sql',import.meta.url),'utf8'))
const DB={
 prepare(statement){
  return {bind(...args){return {run(){
   const results=sql.prepare(statement).all(...args)
   return {results,meta:{changes:sql.prepare('SELECT changes() AS n').get().n}}
  }}}}
 },
 batch(queries){
  sql.exec('BEGIN')
  try{
   const results=queries.map(q=>q.run())
   sql.exec('COMMIT')
   return results
  }catch(e){sql.exec('ROLLBACK');throw e}
 }
}
const clock=Date.now
let now=clock()
Date.now=()=>now
const host={id:'host',code:'1ABCDE',token:'a'.repeat(32),data:{tick:1}}
const guest=i=>({id:String(i).padStart(16,'0'),code:host.code,token:i.toString(16).padStart(32,'0'),data:{steer:i}})
async function send(body,status=200,reason,headers={}){
 const req=new Request('https://game.test/api/room',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)})
 const res=await worker.fetch(req,{DB})
 const data=await res.json()
 assert.equal(res.status,status,JSON.stringify(data))
 assert.match(res.headers.get('Cache-Control'),/no-store/)
 if(reason)assert.equal(data.error,reason)
 return data.peers
}
try{
 await send(guest(1),404,'missing')
 await send(host,404,'missing')
 await send({...guest(1),create:true},400,'invalid')
 await send({...host,create:true},403,'denied',{'Sec-Fetch-Site':'cross-site'})
 assert.deepEqual(await send({...host,create:true}),[])
 const fake={...host,token:'e'.repeat(32)}
 await send({...fake,create:true},409,'taken')
 await send(fake,403,'denied')
 await send({...fake,leave:true},403,'denied')
 await send(host,429,'rate')
 now+=103
 assert.deepEqual(await send(guest(1)),[{id:'host',data:{tick:1},age:103}])
 await send({...guest(1),token:fake.token},403,'denied')
 await send({...guest(1),token:fake.token,leave:true},403,'denied')
 await send({...guest(2),data:{s:'s'.repeat(1024)}},413,'invalid')
 await send({...guest(2),data:{s:'s'.repeat(48*1024)}},400,'invalid')
 await send({...guest(2),id:'bad'},400,'invalid')
 for(let i=2;i<=9;i++)assert.equal((await send(guest(i))).length,1)
 await send(guest(10),409,'full')
 now+=99
 const list=await send({...host,data:{tick:2}})
 assert.deepEqual(list,Array.from({length:9},(_,i)=>({id:guest(i+1).id,data:{steer:i+1},age:99})))
 assert.equal((await send(guest(5)))[0].data.tick,2)
 await send({...guest(9),leave:true,data:undefined})
 await send(guest(10))
 now+=40000
 await send(host)
 now+=5001
 assert.deepEqual(await send(host),[])
 await send(guest(11))
 now+=46000
 await send(guest(11),404,'missing')
 assert.deepEqual(await send({...fake,create:true}),[])
 await send(guest(1))
 await send({...fake,leave:true})
 assert.equal(sql.prepare('SELECT count(*) AS n FROM race_link').get().n,0)
 await send(guest(1),404,'missing')
 const assets=await worker.fetch(new Request('https://game.test/'),{ASSETS:{fetch:()=>new Response('game')}})
 assert.equal(await assets.text(),'game')
 console.log('HTTPS rooms passed: leases, ages, private peer views, full grid, rate, credentials, leave, cleanup and assets.')
}finally{Date.now=clock;sql.close()}
