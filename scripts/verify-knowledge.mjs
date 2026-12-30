import {registry} from '../agent/skills/fde-engineering/runtime.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {search,pack} from '../agent/skills/fde-engineering/knowledge.mjs'

const root = process.env.FDE_DX_OUTPUT || 'dist'
const read = path=>fs.readFileSync(root+'/'+path)
const catalog = JSON.parse(read('agent/knowledge/catalog.json'))
const index = JSON.parse(read('agent/knowledge/search-index.json'))
const sources = JSON.parse(read('agent/judgments/sources/index.json'))
const bySource = new Map(sources.map(row=>[row.id,row]))
assert.equal(bySource.size,catalog.length)
assert.equal(sources.length,catalog.length)
assert.equal(new Set(catalog.map(row=>row.id)).size,catalog.length)
for(const page of catalog){
  const bytes = read(page.id+'.md')
  assert.equal(createHash('sha256').update(bytes).digest('hex'),page.hash)
  const html = read(page.id+'/index.html')
  assert.ok(html.includes(page.markdown),page.id)
  const source = bySource.get(page.id)
  assert.equal(source.url,page.source_judgments)
  const entry = JSON.parse(read(source.url.slice(1)))
  assert.equal(entry.id,page.id)
  assert.equal(entry.content_hash,page.content_hash)
  assert.equal(entry.source,page.canonical_url)
  assert.ok(bytes.includes(source.url),page.id)
  const detail = page.id.replace(/^(en|zh)\//,'$1/judgments/')
  assert.ok(html.includes('/'+detail),page.id)
  const view = read(detail+'/index.html')
  assert.ok(view.includes(source.url),page.id)
  assert.ok(view.includes('/'+page.id),page.id)
  const criteria = entry.sections.flatMap(section=>section.criteria)
  assert.equal(source.criteria,criteria.length)
  assert.ok(criteria.some(item=>item.signals.some(tag=>['decision','verification'].includes(tag))),page.id)
  assert.ok(criteria.every(item=>item.text.trim() && item.signals.length),page.id)
  for(const id of page.judgments) read('agent/judgments/'+id+'.json')
}
for(const language of ['en','zh']){
  read(language+'/use-with-agent/index.html')
  const id = language+'/learn/data-systems/payment-and-wallet-design'
  const input = {task:'payment idempotency',pages:[id],budget:8000}
  const result = pack(input,root,registry())
  assert.equal(result.pages[0].source_judgments,bySource.get(id).url)
  assert.ok(result.judgments.some(rule=>rule.id==='payment-idempotency'))
  assert.ok(result.pages.length)
  assert.ok(Buffer.byteLength(JSON.stringify(result))<=input.budget)
  assert.throws(()=>pack({...input,budget:100},root,registry()))
  assert.ok(search(index,input.task,language).some(row=>row.id==='payment-idempotency'))
}
console.log('Verified',catalog.length,'pages')
