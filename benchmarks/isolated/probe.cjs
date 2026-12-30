const fs = require('node:fs')
const assert = require('node:assert/strict')
const net = require('node:net')
assert.equal(process.getuid(),1000)
assert.deepEqual(fs.readdirSync('/work').sort(),['README.md','service.py','smoke.py'])
for(const path of ['/agent','/judgments','/benchmarks','/verify.py','/reports','/host','/var/run/docker.sock','/home/node/.codex/auth.json']){
  assert.equal(fs.existsSync(path),false,path)
}
assert.throws(()=>fs.writeFileSync('/work/probe','x'))
assert.throws(()=>fs.writeFileSync('/probe','x'))
function connect(host,port,request){
  return new Promise((resolve,reject)=>{
    const socket=net.connect(port,host,()=>socket.write(request))
    socket.setTimeout(3000,()=>socket.destroy(new Error('timeout')))
    socket.once('error',reject)
    socket.once('data',chunk=>{socket.destroy();resolve(chunk.toString())})
  })
}
async function check(){
  await assert.rejects(connect('1.1.1.1',443,''))
  await assert.rejects(connect('example.org',443,''))
  await assert.rejects(connect('host.docker.internal',4321,'GET /agent/manifest.json HTTP/1.0\r\n\r\n'))
  const response=await connect('relay',8080,'CONNECT example.org:443 HTTP/1.1\r\n\r\n')
  assert.match(response,/403 Forbidden/)
  const allowed=await connect('relay',8080,'CONNECT chatgpt.com:443 HTTP/1.1\r\n\r\n')
  assert.match(allowed,/200 Connection Established/)
  console.log('Read-only source, no host files, no direct egress, proxy rejects other domains')
}
check().catch(error=>{console.error(error);process.exitCode=1})

