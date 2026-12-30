import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {inspect} from '../agent/skills/fde-engineering/runtime.mjs'

const server = createServer(async (req,res)=>{
  try {
    res.end(await readFile('dist'+req.url))
  } catch {
    res.writeHead(404).end()
  }
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port
async function get(path){
  const response = await fetch(base+path)
  assert.equal(response.status,200,path)
  return response.text()
}
try {
  const manifest=JSON.parse(await get('/agent/manifest.json'))
  const index=JSON.parse(await get(manifest.index))
  const benchmarks = JSON.parse(await get('/agent/benchmarks/index.json'))
  assert.equal(JSON.parse(await get(benchmarks.challenges)).length,6)
  for(const locale of ['en','zh']){
    const html = await get('/'+locale+'/judgments/index.html')
    assert.ok(html.includes(locale==='zh'?'适用条件':'Applicability'))
    assert.ok(html.includes(locale==='zh'?'版本历史':'Version history'))
  }
  for(const path of [manifest.skill,manifest.schema,manifest.results,'/llms.txt','/en/judgments/index.html','/zh/judgments/index.html']){
    assert.ok(await get(path))
  }
  for(const item of index){
    const path = '/agent/judgments/'+item.id
    const evidence = JSON.parse(await get(path+'/evidence.json'))
    assert.equal(evidence.version,item.version)
    assert.equal(JSON.parse(await get(path+'/history.json'))[0].version,item.version)
    assert.ok(!JSON.stringify(evidence).includes('1.1.0'))
    const result=await inspect(base,item.id,'benchmarks/challenges/payment/service.py')
    assert.equal(result.rule.version,item.version)
    assert.equal(result.content_hash.length,64)
  }
  console.log(index.length,'judgments verified over HTTP')
} finally {
  server.close()
}
