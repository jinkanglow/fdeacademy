import type { Result } from '../../../worker/ranking'

interface SearchResponse {
 results:Result[]
 verified:string
 phrases:string[]
 more:boolean
 page:number
}

export function runFinder(){
 const zh = document.documentElement.lang === 'zh'
 const t = (en:string,cn:string)=>zh?cn:en
 const byId = (id:string)=>document.getElementById(id)!
 const form = document.querySelector('#finder form') as HTMLFormElement
 const status = document.querySelector<HTMLElement>('#finder [role=status]')!
 const results = byId('results')
 const nav = document.querySelector<HTMLElement>('#finder nav')!
 const previous = byId('previous') as HTMLButtonElement
 const next = byId('next') as HTMLButtonElement
 const template = byId('card') as HTMLTemplateElement
 const chosen = new Map<string,HTMLElement>()
 let parameters = new URLSearchParams()
 let page = 1

 function updateComparison(){
  byId('comparison').hidden = !chosen.size
  byId('selected').replaceChildren(...chosen.values())
  results.querySelectorAll<HTMLInputElement>('input').forEach(box=>{
   box.checked = chosen.has(box.value)
   box.disabled = !box.checked && chosen.size>=3
  })
 }
 byId('clear').onclick = ()=>{
  chosen.clear()
  updateComparison()
  results.querySelector<HTMLInputElement>('input')?.focus()
 }

 function card(result:Result, data:SearchResponse){
  const article = template.content.firstElementChild!.cloneNode(true) as HTMLElement
  const link = article.querySelector('a')!
  link.textContent = result.name+' ↗ · '+result.score+'/100'
  link.href = result.url
  const unknown = t('Unknown','未知')
  const set = (key:string,value:string)=>{article.querySelector('.'+key)!.textContent=value}
  set('description',result.description||t('No description provided','未提供简介'))
  set('fit',t('Matching terms','匹配词')+' · '+(result.matched.join(', ')||t('No direct match','无直接匹配')))
  const risks = []
  if(result.stale) risks.push(t('No push in the past year','过去一年无推送'))
  if(!result.license) risks.push(t('Check license','核对许可'))
  if(result.readme===false) risks.push(t('README missing','缺少 README'))
  risks.push(t('Verify dependencies and integration effort','需验证依赖及集成成本'))
  set('risk',risks.join(' · '))
  set('metadata',[
   result.language||unknown,result.license||unknown,result.topics.join(', '),
   t('Pushed','推送')+' '+(result.pushed?.slice(0,10)||unknown),
   'README '+(result.readme===null?unknown:result.readme?t('Available','可用'):t('Missing','缺失')),
   t('Release','发布')+' '+(result.release||unknown),
   '★ '+(result.stars??unknown)+' · Forks '+(result.forks??unknown),
   t('Checked','核查')+' '+data.verified.slice(0,10)
  ].filter(Boolean).join(' · '))
  const factors = t('Relevance,Capability,Maintenance,README,License,Activity','相关性,能力,维护,README,许可,活跃度').split(',')
  set('points',Object.values(result.points).map((score,i)=>factors[i]+' '+score).join(' · '))
  const box = article.querySelector('input')!
  box.value = result.name
  box.setAttribute('aria-label',t('Compare ','比较 ')+result.name)
  box.onchange = ()=>{
   if(box.checked){
    const copy = article.cloneNode(true) as HTMLElement
    copy.querySelector('.actions')?.remove()
    const remove = document.createElement('button')
    remove.textContent = t('Remove','移除')+' '+result.name
    remove.onclick = ()=>{
     chosen.delete(result.name)
     updateComparison()
     byId('clear').focus()
    }
    copy.append(remove)
    chosen.set(result.name,copy)
   } else chosen.delete(result.name)
   updateComparison()
  }
  article.querySelector('button')!.onclick = ()=>{
   const record = {status:'pending_review',query:data.phrases,verified:data.verified,repository:result}
   const download = document.createElement('a')
   download.download = result.name.replace('/','-')+'.json'
   download.href = URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}))
   download.click()
   setTimeout(()=>URL.revokeObjectURL(download.href),1000)
  }
  return article
 }

 async function load(requested:number){
  const submit = form.querySelector('button')!
  submit.disabled = true
  nav.hidden = true
  results.replaceChildren()
  status.textContent = t('Searching GitHub…','正在搜索 GitHub…')
  parameters.set('page',String(requested))
  try {
   const response = await fetch('/api/github/search?'+parameters,{signal:AbortSignal.timeout(15000)})
   if(!response.ok){
    status.textContent = response.status===429?t('Rate limit reached. Try again later.','请求过多，请稍后再试。'):
     response.status===400?t('Check your search terms and language.','请检查搜索词及语言。'):t('GitHub search unavailable. Try again later.','GitHub 搜索暂不可用，请稍后再试。')
    return
   }
   const data = await response.json() as SearchResponse
   page = data.page
   status.textContent = data.results.length?t('Search phrases','搜索词')+' · '+data.phrases.join(' / '):t('No results. Try fewer keywords.','没有结果，请减少关键词。')
   results.replaceChildren(...data.results.map(result=>card(result,data)))
   updateComparison()
   previous.disabled = page===1
   next.disabled = !data.more
   byId('page').textContent = String(page)
   nav.hidden = page===1 && !data.more
  } catch {
   status.textContent = t('Search unavailable. Try again later.','搜索暂不可用，请稍后再试。')
  } finally {
   submit.disabled = false
  }
 }
 form.onsubmit = event=>{
  event.preventDefault()
  parameters = new URLSearchParams()
  new FormData(form).forEach((value,key)=>parameters.set(key,String(value)))
  void load(1)
 }
 previous.onclick = ()=>load(page-1)
 next.onclick = ()=>load(page+1)
}
