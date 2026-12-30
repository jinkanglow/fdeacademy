import { expand, normalize, parse, rank, types } from './ranking'

interface Env {
 GITHUB_TOKEN?: string
 LIMITER: {limit(input:{key:string}):Promise<{success:boolean}>}
}
type Context = {waitUntil(task:Promise<unknown>):void}
const size = 5
const maxPage = 5
function error(code:string,status:number,retry?:string|null) {
 return Response.json({error:{code}}, {status,headers:retry?{'Retry-After':retry}:{}})
}
async function github(path:string, token:string|undefined, signal:AbortSignal) {
 const response = await fetch('https://api.github.com/'+path,{
  signal, redirect:'error', headers:{
   Accept:'application/vnd.github+json','User-Agent':'FDE-Academy',
   'X-GitHub-Api-Version':'2022-11-28',...(token?{Authorization:'Bearer '+token}:{})
  }
 })
 if(response.status===429 || (response.status===403 && (response.headers.get('x-ratelimit-remaining')==='0'||response.headers.has('retry-after')))){
  const reset = Number(response.headers.get('x-ratelimit-reset'))
  throw error('github_limit',429,response.headers.get('retry-after') || String(Math.max(60,Math.ceil(reset-Date.now()/1000))))
 }
 return response
}

export async function search(request:Request, env:Env, context:Context) {
 const url = new URL(request.url)
 if(url.pathname!=='/api/github/search') return error('not_found',404)
 if(request.method!=='GET') return error('method',405)
 const params = url.searchParams
 const raw = params.get('q') || ''
 const q = normalize(raw)
 const type = params.get('type') || 'all'
 const language = params.get('language')?.trim() || ''
 const sort = params.get('sort') || 'relevance'
 const page = Number(params.get('page') ?? '1')
 if(raw.length>180 || !/[\p{L}\p{N}]/u.test(q) || !Object.hasOwn(types,type) ||
  !/^[a-zA-Z0-9+#.-]{0,30}$/.test(language) || !['updated','relevance'].includes(sort) ||
  !Number.isInteger(page) || page<1 || page>maxPage) return error('invalid_input',400)
 const phrases = expand(q,type as keyof typeof types)
 if(!phrases.length) return error('invalid_input',400)
 const controller = new AbortController()
 const timer = setTimeout(()=>controller.abort(),10000)
 try {
  const {success} = await env.LIMITER.limit({key:request.headers.get('CF-Connecting-IP') || 'local'})
  if(!success) return error('rate_limit',429,'60')
  const cache = (globalThis.caches as CacheStorage & {default?:Cache})?.default
  const key = new Request(url.origin+url.pathname+'?'+new URLSearchParams({q,type,language,sort,page:String(page)}))
  const hit = await cache?.match(key)
  if(hit) return hit
  const now = Date.now()
  const candidates = new Map<string,ReturnType<typeof parse>[number]>()
  let more = false
  for(const phrase of phrases){
   const query = new URLSearchParams({q:phrase+' archived:false'+(language?' language:'+language:''),per_page:String(size),page:String(page)})
   if(sort==='updated') query.set('sort','updated')
   const response = await github('search/repositories?'+query,env.GITHUB_TOKEN,controller.signal)
   if(!response.ok) return error('upstream',502)
   const body = await response.json() as {total_count:number}
   more ||= body.total_count>page*size
   for(const repo of parse(body)) candidates.set(repo.full_name.toLowerCase(),repo)
  }
  const results = await Promise.all([...candidates.values()].map(async repo=>{
   const base = 'repos/'+repo.full_name
   const [readme,release] = await Promise.all(['readme','releases/latest'].map(path=>github(base+'/'+path,env.GITHUB_TOKEN,controller.signal)))
   const latest = release.ok ? await release.json() as {tag_name?:string}:null
   return rank(repo,phrases,now,readme.ok?true:readme.status===404?false:null,latest?.tag_name||null)
  }))
  results.sort((a,b)=>(sort==='updated'?(Date.parse(b.pushed||'')||0)-(Date.parse(a.pushed||'')||0):b.score-a.score)||a.name.localeCompare(b.name))
  const response = Response.json({q,phrases,page,more:more && page<maxPage,verified:new Date(now).toISOString(),results},
   {headers:{'Cache-Control':'public, max-age=300'}})
  if(cache) context.waitUntil(cache.put(key,response.clone()))
  return response
 } catch(cause){
  if(cause instanceof Response) return cause
  return controller.signal.aborted?error('timeout',504):error('upstream',502)
 } finally {
  clearTimeout(timer)
  controller.abort()
 }
}
export default {fetch:search}
