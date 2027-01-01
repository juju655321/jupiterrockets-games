import {mkdirSync,cpSync,readdirSync,readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs'
// Keep the stand-alone game export usable as well as the Worker artifact.
const read=p=>readFileSync(p,'utf8')
rmSync('dist/client',{recursive:true,force:true})
for(const dir of ['client','server','.openai'])mkdirSync('dist/'+dir,{recursive:true})
for(const f of readdirSync('dist',{withFileTypes:true})){
 if(f.isFile()||f.name==='fonts')cpSync('dist/'+f.name,'dist/client/'+f.name,{recursive:true})
}
const pages={index:read('dist/index.html'),repair:read('dist/repair.html')}
writeFileSync('dist/server/index.js','const html='+JSON.stringify(pages)+';\n'+read('worker/index.js'))
if(existsSync('.openai/hosting.json'))cpSync('.openai/hosting.json','dist/.openai/hosting.json')
