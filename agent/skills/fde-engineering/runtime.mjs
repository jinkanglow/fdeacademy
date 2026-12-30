import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import Ajv from 'ajv'
import {fileURLToPath} from 'node:url'

const read = path => JSON.parse(fs.readFileSync(path,'utf8'))
export const schema = read('judgments/schema/judgment.schema.json')
const check = new Ajv().compile(schema)
function validate(rule) {
  if (!check(rule)) throw Error(JSON.stringify(check.errors))
  return rule
}
export function registry() {
  const rules = read('judgments/registry.json').map(validate)
  if (new Set(rules.map(r=>r.id)).size !== rules.length) throw Error('Duplicate ID')
  for (const rule of rules) {
    for (const source of rule.source_lessons) {
      for (const locale of ['en','zh']) {
        fs.accessSync(`src/content/lessons/${locale}/${source}.mdx`)
      }
    }
  }
  return rules.filter(r=>r.review_status==='reviewed')
}
export async function inspect(base,id,file) {
  const lines = fs.readFileSync(file,'utf8').split('\n')
  if (!/^[a-z-]+$/.test(id)) throw Error('Invalid ID')
  const url = new URL('/agent/judgments/'+id+'.json',base)
  const response = await fetch(url,{redirect:'error',signal:AbortSignal.timeout(10000)})
  if (!response.ok) throw Error(String(response.status))
  const bytes = Buffer.from(await response.arrayBuffer())
  const content_hash = createHash('sha256').update(bytes).digest('hex')
  const rule = validate(JSON.parse(bytes.toString('utf8')))
  if (rule.id!==id || rule.review_status!=='reviewed') throw Error('Unexpected judgment')
  const evidence = rule.applicability.predicates.map(term=>{
    const line = lines.findIndex(l=>l.includes(term))
    return {term,file,line:line+1,excerpt:lines[line]}
  })
  return {url,rule,content_hash,evidence,status:evidence.every(e=>e.line)?'requires-review':'insufficient'}
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  if (args[0]==='search' || args[0]==='pack') {
    const {search,pack} = await import('./knowledge.mjs')
    const output = args[0]==='search'
      ? search(read('dist/agent/knowledge/search-index.json'),args[1],args[2])
      : pack(read(args[1]),'dist',registry())
    console.log(JSON.stringify(output))
  } else if (args[0]==='decide') {
    const request = read(args[1])
    const verify = new Ajv().compile(read('judgments/schema/evidence.schema.json'))
    if (!Array.isArray(request.evidence) || !request.evidence.every(item=>verify(item))) throw Error('Invalid evidence')
    const result = execFileSync('python',['benchmarks/policy88.py'],{
      encoding:'utf8',input:JSON.stringify(request),timeout:10000
    })
    console.log(result.trim())
  } else if (args[0]==='select') {
    const result = JSON.parse(execFileSync('python',['benchmarks/m86.py','select',...args.slice(1)],{
      encoding:'utf8',maxBuffer:64*1024*1024,timeout:60000
    }))
    const validateContext = new Ajv().compile(read('judgments/schema/context.schema.json'))
    if (!validateContext(result.context)) throw Error(JSON.stringify(validateContext.errors))
    console.log(JSON.stringify(result,null,2))
  } else console.log(JSON.stringify(args[0]==='validate'?registry().length:await inspect(...args),null,2))
}
