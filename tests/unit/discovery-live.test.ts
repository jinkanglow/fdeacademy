import { expect, test } from 'vitest'
import { search } from '../../worker/index'

test.runIf(process.env.GITHUB_LIVE==='1')('live GitHub search',async()=>{
 const result = await search(new Request('https://example.org/api/github/search?q=langgraph'),{
  LIMITER:{limit:async()=>({success:true})}
 },{waitUntil:()=>{}})
 expect(result.status).toBe(200)
 const json = await result.json()
 expect(json.results.length).toBeGreaterThan(0)
},15000)
