export const topics = [
 ['Agent Skills','agent-skills','claude-skills'],
 ['UI / UX','ui-components','design-system'],
 ['Web & Visual','data-visualization','diagramming'],
 ['Quality','test-automation','end-to-end-testing'],
 ['MCP','mcp-server','model-context-protocol'],
 ['AI Agents','ai-agents','agent-framework'],
 ['Observability','observability','opentelemetry'],
 ['Deployment','continuous-delivery','infrastructure-as-code'],
 ['Backend & data','database','sql'],
 ['Security','application-security','devsecops']
]

export function shortlist(items, category, tags, now, excluded, limit=30) {
 const candidates = []
 for(const repo of items){
  const name = repo.full_name
  if(!/^[\w-]+\/[\w.-]+$/.test(name) || excluded.has(name.toLowerCase()) ||
   repo.stargazers_count < 100 || /^(awesome-|www\.)/i.test(name.split("/")[1]) || repo.archived || repo.disabled || repo.fork || !repo.description) continue
  const age = (now-Date.parse(repo.pushed_at))/86400000
  if(!(age>=0 && age<=90)) continue
  const matches = tags.filter(tag=>repo.topics?.includes(tag))
  if(!matches.length) continue
  const license = repo.license?.spdx_id
  const stars = repo.stargazers_count || 0
  const score = 40 + (matches.length>1?10:0) + (age<=7?25:age<=30?20:10)
   + (license && license!=='NOASSERTION'?10:0) + Math.min(15,Math.floor(4*Math.log10(1+stars)))
  candidates.push({name,category,description:repo.description,language:repo.language,
   license:license==='NOASSERTION'?null:license,stars,pushed:repo.pushed_at.slice(0,10),matches,score})
 }
 const ranked = candidates.sort((a,b)=>b.score-a.score || b.stars-a.stars || a.name.localeCompare(b.name))
 const picks = []
 for(const item of ranked){
  const key = item.name.toLowerCase()
  if(excluded.has(key)) continue
  excluded.add(key)
  picks.push(item)
  if(picks.length===limit) break
 }
 return picks
}
