import { afterEach, expect, test, vi } from 'vitest'
import { expand, normalize, parse, rank } from '../../worker/ranking'
import { search } from '../../worker/index'

const repo = {full_name:'org/agent',topics:['agents'],description:'Agent workflow',pushed_at:'2026-01-01'}
const now = Date.parse('2026-01-10')
const request = (query='q=agent')=>new Request('https://example.org/api/github/search?'+query)
const env = {LIMITER:{limit:async()=>({success:true})},GITHUB_TOKEN:'test-secret'}
const context = {waitUntil:vi.fn()}
afterEach(()=>vi.unstubAllGlobals())

test('normalizes qualifiers and expands English and Chinese tasks',()=>{
 expect(normalize('  Ａgent  language:js  ')).toBe('Agent language js')
 expect(expand('浏览器测试','all')).toContain('browser testing')
 expect(expand('agent workflow','frameworks').every(q=>q.includes('framework'))).toBe(true)
})
test('excludes archived and malformed repos and assigns no points for missing evidence',()=>{
 expect(parse({items:[repo,{...repo,archived:true},{full_name:'../x'},null]})).toEqual([repo])
 expect(rank({full_name:'a/b'},['agent'],now,null,null).score).toBe(0)
 const result = rank(repo,['agent'],now,true,'v1')
 expect(result).toEqual(rank(repo,['agent'],now,true,'v1'))
 expect(result.score).toBe(90)
})
test('validates filters and limits before contacting GitHub',async()=>{
 for(const query of ['q=','q=x&page=6','q=x&type=other','q=x&language=a:b','q=x&sort=foo','q='+'a'.repeat(181)]){
  expect((await search(request(query),env,context)).status).toBe(400)
 }
 const limited = {LIMITER:{limit:async()=>({success:false})}}
 expect((await search(request(),limited,context)).status).toBe(429)
})
test('deduplicates results, checks evidence and keeps token out of payload',async()=>{
 const mock = vi.fn(async (url:string)=>{
  if(url.includes('/search/')) return Response.json({items:[repo],total_count:12})
  if(url.endsWith('readme')) return new Response('untrusted')
  return Response.json({tag_name:'v1'})
 })
 vi.stubGlobal('fetch',mock)
 const response = await search(request('q=agent&language=C%2B%2B&page=2'),env,context)
 const data = await response.json()
 expect(data.results).toHaveLength(1)
 expect(data.results[0]).toMatchObject({readme:true,release:'v1'})
 expect(data.more).toBe(true)
 expect(JSON.stringify(data)).not.toContain('test-secret')
 expect(new URL(mock.mock.calls[0][0]).searchParams.get('q')).toContain('language:C++')
})
test('handles GitHub throttling, unavailable services and malformed responses',async()=>{
 for(const [status,response] of [[429,new Response(null,{status:403,headers:{'x-ratelimit-remaining':'0'}})],[502,new Response(null,{status:503})],[502,Response.json({})]] as const){
  vi.stubGlobal('fetch',async()=>response)
  expect((await search(request(),env,context)).status).toBe(status)
 }
})
