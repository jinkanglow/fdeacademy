import { expect, test } from 'vitest'
import { shortlist, topics } from '../../scripts/daily-tools.mjs'
import snapshot from '../../src/data/daily-tools.json'
import { categories, tools } from '../../src/data/tools'

test('daily picks exclude stale, archived and reviewed repositories',()=>{
 const now = Date.parse('2026-12-28')
 const repo = {full_name:'org/project',description:'Tool',topics:['ai-agents'],pushed_at:'2026-12-27',stargazers_count:1000}
 const picks = shortlist([repo,{...repo,full_name:'org/old',pushed_at:'2020-01-01'},
  {...repo,full_name:'org/archived',archived:true},{...repo,full_name:'org/reviewed'}],
  'AI Agents',['ai-agents'],now,new Set(['org/reviewed']))
 expect(picks.map(item=>item.name)).toEqual(['org/project'])
})
test('snapshot has distinct projects and valid categories',()=>{
 expect(snapshot.results).toHaveLength(300)
 const names = [...tools.map(tool=>tool.repo),...snapshot.results.map(item=>item.name)]
 expect(new Set(names.map(name=>name.toLowerCase())).size).toBe(names.length)
 expect(topics.map(row=>row[0])).toEqual(categories.slice(0,topics.length))
 for(const [category] of topics){
  const items = snapshot.results.filter(item=>item.category===category)
  expect(items.length).toBeGreaterThan(0)
  expect(items.length).toBeLessThanOrEqual(300)
 }
})
