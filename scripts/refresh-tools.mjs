import { writeFile, rename } from 'node:fs/promises'
import { topics, shortlist } from './daily-tools.mjs'
import { tools } from '../src/data/tools.ts'

const now = Date.now()
const cutoff = new Date(now-90*86400000).toISOString().slice(0,10)
const excluded = new Set(tools.map(tool=>tool.repo.toLowerCase()))
const results = []
const pools = []

for(const [category,...tags] of topics){
 const q = 'topic:'+tags[0]+' archived:false fork:false pushed:>='+cutoff
 const params = new URLSearchParams({q,sort:'stars',per_page:'100'})
 const get = ()=>fetch('https://api.github.com/search/repositories?'+params,{
  headers:{Accept:'application/vnd.github+json','User-Agent':'FDE-Academy',
   ...(process.env.GITHUB_TOKEN?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{})},
  signal:AbortSignal.timeout(20000)
 })
 let response = await get()
 if([403,429].includes(response.status)){
  const wait = Number(response.headers.get('retry-after')) || Math.ceil(Number(response.headers.get('x-ratelimit-reset'))-Date.now()/1000)
  await new Promise(resolve=>setTimeout(resolve,Math.min(120,Math.max(65,wait+2))*1000))
  response = await get()
 }
 if(!response.ok) throw Error(category+' GitHub HTTP '+response.status)
 const body = await response.json()
 if(body.incomplete_results || !Array.isArray(body.items)) throw Error('Incomplete '+category)
 pools.push([body.items,category,tags])
 const picks = shortlist(body.items,category,tags,now,excluded)
 if(!picks.length) throw Error('No eligible projects for '+category)
 results.push(...picks)
 console.log(category,picks.length)
}
for(const [items,category,tags] of pools){
 if(results.length===300) break
 results.push(...shortlist(items,category,tags,now,excluded,300-results.length))
}
if(results.length !== 300) throw Error("Incomplete daily snapshot: "+results.length)
const file = new URL('../src/data/daily-tools.json',import.meta.url)
const temp = new URL('../src/data/daily-tools.tmp',import.meta.url)
await writeFile(temp,JSON.stringify({updated:new Date(now).toISOString(),results},null,2)+'\n')
await rename(temp,file)
