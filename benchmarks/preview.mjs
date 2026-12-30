import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {readdir} from 'node:fs/promises'

const directory='dist/agent/judgments/'
const resources=new Map()
for(const name of await readdir(directory)){
  if (/^[a-z-]+\.json$/.test(name)) {
    resources.set('/agent/judgments/'+name,await readFile(directory+name))
  }
}
const server = createServer(async (req,res)=>{
  if (!resources.has(req.url)) {
    res.writeHead(404).end()
    return
  }
  res.end(resources.get(req.url))
})
server.listen(0,'127.0.0.1',()=>{
  const url = 'http://127.0.0.1:'+server.address().port
  const args = process.argv.slice(2)
  const script = ['m84','m85'].includes(args[0]) ? args.shift() : 'experiment'
  const run = spawn('python',['benchmarks/'+script+'.py','--url',url,...args],{stdio:'inherit'})
  run.on('exit',code=>{
    server.close()
    process.exitCode = code
  })
})
