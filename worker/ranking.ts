export const weights = { relevance:40, capability:25, maintenance:15, documentation:10, license:5, community:5 }
export const types = {all:'',skills:'agent skills',tools:'developer tools',frameworks:'framework',ui:'ui components'}
const intents = [
 [/自动化测试|浏览器测试|browser test|end.to.end|e2e/i,'browser testing','playwright'],
 [/企业|智能体|代理|agent/i,'ai agents','agent orchestration'],
 [/工作流|审批|workflow|approval/i,'workflow orchestration','durable execution'],
 [/无障碍|accessibility/i,'accessibility','a11y'],
 [/组件|界面|components?/i,'ui components','design system'],
 [/搜索|检索|search/i,'full text search','search engine'],
 [/监控|追踪|observability|tracing/i,'observability','tracing'],
 [/技能|skills/i,'agent skills','SKILL.md'],
 [/文档|documentation/i,'documentation','docs'],
 [/安全测试|evaluation|评估/i,'agent evaluation','prompt testing']
] as const

export function normalize(input:string) {
 return input.normalize('NFKC').replace(/[^\p{L}\p{N}+#. -]/gu,' ').trim().replace(/\s+/g,' ')
}
export function expand(q:string, type:keyof typeof types) {
 const matches = intents.filter(([pattern])=>pattern.test(q))
 const words = q.split(' ').filter(word=>!/^(i|need|a|an|for|the|to|with|and|how|can|build|find|want|please|tool|tools|that|is|my|or|not|in)$/i.test(word))
 const phrases = matches.flatMap(([,first,second])=>[first,second])
 const keywords = words.join(' ') || q
 const focus = types[type]
 const queries = [keywords, ...phrases, words.slice(0,2).join(' '), keywords+' toolkit']
 return [...new Set(queries.filter(Boolean).map(value=>{
   const terms = [...new Set((value+' '+focus).toLowerCase().split(' '))]
   return terms.filter(term=>term && !/^(and|or|not)$/i.test(term) && /[\p{L}\p{N}]/u.test(term)).join(' ')
 }))].filter(Boolean).slice(0,3)
}

export interface Repository {
 full_name:string; description?:string|null; topics?:string[]; language?:string|null
 license?:{spdx_id?:string}|null; stargazers_count?:number; forks_count?:number
 pushed_at?:string|null; archived?:boolean; disabled?:boolean
}
export function parse(input:unknown) {
 if(!input || typeof input !== 'object' || !('items' in input) || !Array.isArray(input.items)) throw Error('upstream')
 return input.items.filter((repo):repo is Repository=>typeof repo?.full_name==='string' &&
  /^[\w-]+\/[\w.-]+$/.test(repo.full_name) && !repo.full_name.split('/').includes('..') &&
  !repo.archived && !repo.disabled)
}
export function rank(repo:Repository, phrases:string[], now:number, readme:boolean|null, release:string|null) {
 const name = repo.full_name
 const topics = Array.isArray(repo.topics)?repo.topics.filter(t=>typeof t==='string'):[]
 const description = typeof repo.description==='string'?repo.description:''
 const language = typeof repo.language==='string'?repo.language:null
 const license = repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'?repo.license.spdx_id:null
 const stars = repo.stargazers_count ?? null
 const forks = repo.forks_count ?? null
 const pushed = repo.pushed_at || null
 const age = (now-Date.parse(pushed || ''))/86400000
 const terms = [...new Set(phrases.join(' ').toLowerCase().split(' ').filter(Boolean))]
 const text = [name,description,...topics,language].join(' ').toLowerCase()
 const matched = terms.filter(term=>text.includes(term))
 const capabilities = terms.filter(term=>topics.some(topic=>topic.toLowerCase().includes(term)) || name.toLowerCase().includes(term))
 const points = {
  relevance:Math.round(weights.relevance*matched.length/Math.max(terms.length,1)),
  capability:Math.round(weights.capability*capabilities.length/Math.max(terms.length,1)),
  maintenance: age>=0 && age<=90?15:age>=0 && age<=365?8:0,
  documentation:readme?10:0, license:license?5:0,
  community:Math.min(5,Math.floor(Math.log10(1+Math.max(0,stars??0)+Math.max(0,forks??0))))
 }
 return {name,url:'https://github.com/'+name,topics,description,language,license,stars,forks,pushed,
  archived:repo.archived??null,readme,release,matched,points,stale:age>365,
  score:Object.values(points).reduce((sum,n)=>sum+n,0)}
}
export type Result = ReturnType<typeof rank>
